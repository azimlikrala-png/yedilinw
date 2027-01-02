// Launcher için giriş API'si: launcher veritabanına bağlanmaz, sadece bu adrese JSON gönderir.
// İstek:  POST /api/launcher   { "action": "login" | "login2" | "login2.resend" | "register" | "session" | "logout", ... }
// Yanıt:  { ok:true, ... }  veya  { ok:false, code:"...", error:"..." }
const A = require("../lib/authme");
const { q } = require("../lib/common");
const { issueCode, verifyCode } = require("../lib/codes");
const { neon } = require("@neondatabase/serverless");
const crypto = require("node:crypto");
const CATALOG = require("../lib/cosmetics.json");
const ITEMS = new Map(CATALOG.map((i) => [i.id, i]));
const COINS_PER_MIN = 5;
const DAILY_CAP = 3600; // günde en fazla 720 dakika karşılığı

const TOKEN_MINUTES = 60 * 24 * 30; // 30 gün
const send = (res, status, obj) => res.status(status).json(obj);
const fail = (res, status, msg, code) => send(res, status, { ok: false, code: code || "generic", error: msg });

// Deneme sınırı veritabanında tutulur (sunucusuz ortamda bellek sınırı güvenilmez)
let ready = null;
function ensure() {
  if (!ready) {
    ready = q("CREATE TABLE IF NOT EXISTS yn_launcher_rl (k text NOT NULL, t bigint NOT NULL)")
      .then(() => q("CREATE INDEX IF NOT EXISTS yn_launcher_rl_k ON yn_launcher_rl (k, t)"))
      .then(() => q("CREATE TABLE IF NOT EXISTS yn_join_tickets (id bigserial PRIMARY KEY, name text NOT NULL, ip text NOT NULL, exp bigint NOT NULL, used boolean NOT NULL DEFAULT false)"))
      .then(() => q("CREATE INDEX IF NOT EXISTS yn_join_tickets_n ON yn_join_tickets (name, exp)"))
      .then(() => q("CREATE TABLE IF NOT EXISTS yn_wallet (username text PRIMARY KEY, coins bigint NOT NULL DEFAULT 0, last_award bigint NOT NULL DEFAULT 0, day_key text NOT NULL DEFAULT '', day_coins integer NOT NULL DEFAULT 0)"))
      .then(() => q("CREATE TABLE IF NOT EXISTS yn_cos_owned (username text NOT NULL, item text NOT NULL, PRIMARY KEY (username, item))"))
      .then(() => q("CREATE TABLE IF NOT EXISTS yn_cos_equipped (username text NOT NULL, slot text NOT NULL, item text NOT NULL, PRIMARY KEY (username, slot))"))
      .then(() => q("CREATE TABLE IF NOT EXISTS yn_launcher_seen (username text PRIMARY KEY, ts bigint NOT NULL)"))
      .catch((e) => { ready = null; throw e; });
  }
  return ready;
}
async function count(key, windowMs) {
  const r = await q("SELECT count(*) AS n FROM yn_launcher_rl WHERE k = $1 AND t > $2", [key, Date.now() - windowMs]);
  return Number(r[0].n);
}
async function mark(key) {
  await q("INSERT INTO yn_launcher_rl (k, t) VALUES ($1, $2)", [key, Date.now()]);
  if (Math.random() < 0.02) q("DELETE FROM yn_launcher_rl WHERE t < $1", [Date.now() - 24 * 3600000]).catch(() => {});
}

async function makeToken(u) {
  return A.signToken({ k: "launcher", u: u.username, n: u.realname }, TOKEN_MINUTES);
}
// Rozet: launcher açıkken LuckPerms'e kısa süreli "yedili.launcher" izni yazılır (TAB'da logo göstermek için).
// Site yalnızca iki fonksiyonu çalıştırabilen kısıtlı bir veritabanı rolü kullanır.
const BADGE_SECONDS = 300;
let _lp = null;
async function badge(on, realname) {
  try {
    if (!process.env.LUCKPERMS_DATABASE_URL || !realname || String(realname).startsWith(".")) return false; // Bedrock adları rozet almaz
    if (!_lp) _lp = neon(process.env.LUCKPERMS_DATABASE_URL);
    if (on) await _lp.query("SELECT yn_launcher_beat($1, $2)", [String(realname), Math.floor(Date.now() / 1000) + BADGE_SECONDS]);
    else await _lp.query("SELECT yn_launcher_off($1)", [String(realname)]);
    return true;
  } catch (e) {
    console.error("[launcher-badge]", e && e.message ? e.message : "hata");
    return false;
  }
}
const normIp = (ip) => String(ip || "").trim().toLowerCase().replace(/^::ffff:/, "");
const TICKET_SECONDS = 120;
function secretOk(given) {
  const want = process.env.LAUNCHER_JOIN_SECRET || "";
  if (want.length < 16) return false;
  const a = Buffer.from(String(given || "")), b = Buffer.from(want);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
const userOut = (u) => ({ username: u.username, realname: u.realname });

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Access-Control-Allow-Origin", "*"); // çerez kullanılmıyor, anahtar (token) ile çalışır
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(204).end();
  try {
    if (req.method !== "POST") return fail(res, 405, "Geçersiz istek", "bad_input");
    const body = req.body && typeof req.body === "object" ? req.body : {};
    const action = String(body.action || "");
    const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || req.headers["x-real-ip"] || "0.0.0.0";
    await ensure();

    // Anahtarla oturum kontrolü
    if (action === "session") {
      const t = await A.readToken(body.token, "launcher");
      if (!t) return fail(res, 401, "Oturum geçersiz, tekrar giriş yap", "auth");
      const acc = await A.getAccount(t.u);
      if (!acc) return fail(res, 401, "Hesap bulunamadı", "auth");
      return send(res, 200, { ok: true, user: userOut({ username: String(acc.username).toLowerCase(), realname: acc.realname }) });
    }
    // Sunucu eklentisi: "bu oyuncu bu IP'den launcher ile mi giriyor?" (bilet tek kullanımlık, 2 dakika geçerli)
    if (action === "join.check") {
      if (!secretOk(body.secret)) return fail(res, 403, "Yetkisiz", "forbidden");
      const name = String(body.name || "").toLowerCase();
      const ip = normIp(body.ip);
      if (!/^\.?[a-z0-9_]{3,16}$/.test(name) || !ip) return send(res, 200, { ok: true, allow: false });
      const r = await q("UPDATE yn_join_tickets SET used = true WHERE id = (SELECT id FROM yn_join_tickets WHERE name = $1 AND ip = $2 AND used = false AND exp > $3 ORDER BY id DESC LIMIT 1) AND used = false RETURNING id", [name, ip, Date.now()]);
      if (r.length !== 1) return send(res, 200, { ok: true, allow: false });
      // Dondurulmuş veya kilitli hesaba otomatik giriş yok
      try {
        const fz = await q("SELECT 1 FROM yn_sec2 WHERE username = $1 AND freeze = true", [name]);
        const lk = await q("SELECT 1 FROM yn_locks WHERE username = $1 AND until > $2", [name, Date.now()]);
        if (fz.length || lk.length) return send(res, 200, { ok: true, allow: false });
      } catch (e) { /* tablolar henüz yok: kısıtlama da yok */ }
      return send(res, 200, { ok: true, allow: true });
    }
    // Launcher, Yedili sunucusuna girmeden hemen önce bilet alır
    if (action === "join.ticket") {
      const t = await A.readToken(body.token, "launcher");
      if (!t) return fail(res, 401, "Oturum geçersiz, tekrar giriş yap", "auth");
      const mc = String(body.mcName || "").toLowerCase();
      if (mc !== String(t.u).toLowerCase()) return fail(res, 409, "Minecraft adın Yedili hesabınla aynı değil, otomatik giriş yapılamaz", "name_mismatch");
      await q("DELETE FROM yn_join_tickets WHERE exp < $1", [Date.now() - 600000]);
      await q("INSERT INTO yn_join_tickets (name, ip, exp) VALUES ($1, $2, $3)", [mc, normIp(ip), Date.now() + TICKET_SECONDS * 1000]);
      return send(res, 200, { ok: true });
    }
    // Sunucu eklentisi her dakika çevrimiçi oyuncu adlarını gönderir; launcher'ı açık olanlara +5 jeton
    if (action === "play.tick") {
      if (!secretOk(body.secret)) return fail(res, 403, "Yetkisiz", "forbidden");
      const names = [...new Set((Array.isArray(body.names) ? body.names : []).slice(0, 300).map((n) => String(n).toLowerCase()).filter((n) => /^[a-z0-9_]{3,16}$/.test(n)))];
      if (!names.length) return send(res, 200, { ok: true, awarded: 0 });
      const now = Date.now();
      const day = new Date(now + 3 * 3600000).toISOString().slice(0, 10);
      await q("INSERT INTO yn_wallet (username) SELECT username FROM yn_launcher_seen WHERE username = ANY($1::text[]) AND ts > $2 ON CONFLICT DO NOTHING", [names, now - 360000]);
      const r = await q(
        "UPDATE yn_wallet w SET coins = w.coins + $1, last_award = $2, day_key = $3, day_coins = CASE WHEN w.day_key = $3 THEN w.day_coins + $1 ELSE $1 END " +
        "FROM yn_launcher_seen s WHERE w.username = s.username AND w.username = ANY($4::text[]) AND s.ts > $5 AND w.last_award < $6 AND (w.day_key <> $3 OR w.day_coins + $1 <= $7) RETURNING w.username",
        [COINS_PER_MIN, now, day, names, now - 360000, now - 50000, DAILY_CAP]);
      return send(res, 200, { ok: true, awarded: r.length });
    }
    // Kozmetik: oyuncuların taktığı eşyalar (herkese açık; YediliClient modu çağırır)
    if (action === "cos.equipped") {
      if ((await count("cos:" + ip, 600000)) >= 120) return fail(res, 429, "Çok fazla istek", "rate");
      await mark("cos:" + ip);
      const names = [...new Set((Array.isArray(body.names) ? body.names : []).slice(0, 60).map((n) => String(n).toLowerCase()).filter((n) => /^[a-z0-9_]{3,16}$/.test(n)))];
      const out = {};
      if (names.length) {
        const rows = await q("SELECT username, slot, item FROM yn_cos_equipped WHERE username = ANY($1::text[])", [names]);
        for (const r of rows) if (ITEMS.has(r.item)) (out[r.username] = out[r.username] || {})[r.slot] = r.item;
      }
      return send(res, 200, { ok: true, players: out });
    }
    // Kozmetik: cüzdan, envanter ve mağaza (launcher)
    if (action === "cos.state" || action === "cos.buy" || action === "cos.equip") {
      const t = await A.readToken(body.token, "launcher");
      if (!t) return fail(res, 401, "Oturum geçersiz, tekrar giriş yap", "auth");
      const u = String(t.u).toLowerCase();
      await q("INSERT INTO yn_wallet (username) VALUES ($1) ON CONFLICT DO NOTHING", [u]);
      const owned = async () => new Set((await q("SELECT item FROM yn_cos_owned WHERE username = $1", [u])).map((r) => r.item));
      if (action === "cos.buy") {
        const it = ITEMS.get(String(body.item || ""));
        if (!it) return fail(res, 400, "Eşya bulunamadı", "bad_item");
        if (it.free || (await owned()).has(it.id)) return fail(res, 409, "Bu eşya zaten senin", "owned");
        const w = await q("UPDATE yn_wallet SET coins = coins - $2 WHERE username = $1 AND coins >= $2 RETURNING coins", [u, it.price]);
        if (!w.length) return fail(res, 402, "Yeterli jetonun yok", "no_coins");
        await q("INSERT INTO yn_cos_owned (username, item) VALUES ($1, $2) ON CONFLICT DO NOTHING", [u, it.id]);
      }
      if (action === "cos.equip") {
        const it = ITEMS.get(String(body.item || ""));
        if (!it) {
          const slot = String(body.slot || "");
          if (!["head", "back", "feet", "body"].includes(slot)) return fail(res, 400, "Eşya bulunamadı", "bad_item");
          await q("DELETE FROM yn_cos_equipped WHERE username = $1 AND slot = $2", [u, slot]); // takılı olanı çıkar
        } else {
          if (!it.free && !(await owned()).has(it.id)) return fail(res, 403, "Bu eşyaya sahip değilsin", "not_owned");
          await q("INSERT INTO yn_cos_equipped (username, slot, item) VALUES ($1, $2, $3) ON CONFLICT (username, slot) DO UPDATE SET item = EXCLUDED.item", [u, it.slot, it.id]);
        }
      }
      const w = await q("SELECT coins, day_coins, day_key FROM yn_wallet WHERE username = $1", [u]);
      const day = new Date(Date.now() + 3 * 3600000).toISOString().slice(0, 10);
      const eq = {};
      for (const r of await q("SELECT slot, item FROM yn_cos_equipped WHERE username = $1", [u])) eq[r.slot] = r.item;
      return send(res, 200, {
        ok: true, coins: Number(w[0].coins), perMinute: COINS_PER_MIN,
        todayLeft: Math.max(0, DAILY_CAP - (w[0].day_key === day ? Number(w[0].day_coins) : 0)),
        owned: [...(await owned())], equipped: eq, catalog: CATALOG
      });
    }
    // Launcher açık: rozeti 5 dakika uzat (launcher 2 dakikada bir gönderir)
    if (action === "heartbeat") {
      const t = await A.readToken(body.token, "launcher");
      if (!t) return fail(res, 401, "Oturum geçersiz, tekrar giriş yap", "auth");
      await badge(true, t.n || t.u);
      await q("INSERT INTO yn_launcher_seen (username, ts) VALUES ($1, $2) ON CONFLICT (username) DO UPDATE SET ts = EXCLUDED.ts", [String(t.u).toLowerCase(), Date.now()]);
      return send(res, 200, { ok: true });
    }
    // Çıkış: anahtar sunucuda tutulmaz, launcher kendi kopyasını siler; rozet hemen kalkar
    if (action === "logout") {
      const t = await A.readToken(body.token, "launcher");
      if (t) await badge(false, t.n || t.u);
      return send(res, 200, { ok: true });
    }

    if ((await count("ip:" + ip, 600000)) >= 40) return fail(res, 429, "Çok fazla deneme yaptın, biraz bekle", "rate");
    await mark("ip:" + ip);

    const password = String(body.password || "");
    if (password.length > 128) return fail(res, 400, "Şifre çok uzun", "bad_input");

    if (action === "login") {
      const identifier = String(body.username || "").trim();
      if (!identifier || identifier.length > 100 || !password) return fail(res, 401, "Kullanıcı adı veya şifre hatalı", "bad_creds");
      if (!identifier.includes("@") && !A.USERNAME_RE.test(identifier)) return fail(res, 401, "Kullanıcı adı veya şifre hatalı", "bad_creds");
      const fk = "fail:" + identifier.toLowerCase();
      if ((await count(fk, 600000)) >= 8) return fail(res, 429, "Çok fazla hatalı deneme, 10 dakika bekle", "rate");
      const u = await A.loginByIdentifier(identifier, password);
      if (!u) {
        await mark(fk);
        return fail(res, 401, "Kullanıcı adı veya şifre hatalı", "bad_creds");
      }
      const acc = await A.getAccount(u.username);
      const sec = await q("SELECT twofa FROM yn_security WHERE username = $1", [u.username]);
      if (acc && acc.email && sec.length && sec[0].twofa) {
        const r = await issueCode({ owner: u.username, purpose: "login2", email: acc.email, lang: String(body.lang || "tr").slice(0, 8) });
        if (r.error && r.error !== "wait") return fail(res, r.error === "rate" ? 429 : 503, "Kod gönderilemedi", r.error === "rate" ? "rate" : "mail_fail");
        const ticket = await A.signToken({ k: "login2", u: u.username }, 10);
        return send(res, 200, { ok: true, need2fa: true, ticket, to: A.maskEmail(acc.email) });
      }
      return send(res, 200, { ok: true, token: await makeToken(u), user: userOut(u) });
    }

    // 2 adımlı doğrulaması açık hesaplar: e-postaya gelen 6 haneli kod
    if (action === "login2") {
      const t = await A.readToken(body.ticket, "login2");
      if (!t) return fail(res, 401, "Süre doldu, tekrar giriş yap", "expired");
      const acc = await A.getAccount(t.u);
      if (!acc) return fail(res, 401, "Hesap bulunamadı", "auth");
      const v = await verifyCode(acc.username, "login2", body.code);
      if (!v.ok) return fail(res, 401, "Kod hatalı veya süresi dolmuş", v.error || "bad_code");
      const u = { username: String(acc.username).toLowerCase(), realname: acc.realname };
      return send(res, 200, { ok: true, token: await makeToken(u), user: userOut(u) });
    }

    // Kod gelmediyse yeniden gönder (60 saniyede bir)
    if (action === "login2.resend") {
      const t = await A.readToken(body.ticket, "login2");
      if (!t) return fail(res, 401, "Süre doldu, tekrar giriş yap", "expired");
      const acc = await A.getAccount(t.u);
      if (!acc || !acc.email) return fail(res, 401, "Hesap bulunamadı", "auth");
      const r = await issueCode({ owner: acc.username, purpose: "login2", email: acc.email, lang: String(body.lang || "tr").slice(0, 8) });
      if (r.error === "wait") return fail(res, 429, "Yeni kod için biraz bekle", "wait");
      if (r.error) return fail(res, r.error === "rate" ? 429 : 503, "Kod gönderilemedi", r.error === "rate" ? "rate" : "mail_fail");
      return send(res, 200, { ok: true, to: A.maskEmail(acc.email) });
    }

    if (action === "register") {
      const username = String(body.username || "").trim();
      if (!/^[A-Za-z0-9_]{4,16}$/.test(username)) return fail(res, 400, "Kullanıcı adı 4-16 karakter olmalı; harf, rakam ve _ kullanılabilir (launcher sadece Java içindir)", "bad_user");
      const email = A.cleanEmail(body.email);
      if (!email) return fail(res, 400, "Geçerli bir e-posta yaz", "bad_email");
      if (password.length < 8) return fail(res, 400, "Şifre en az 8 karakter olmalı", "short_pw");
      if (password !== String(body.password2 || "")) return fail(res, 400, "Şifreler eşleşmiyor", "mismatch");
      // İnsan doğrulaması yok; yerine IP başına saatte en fazla 3 kayıt
      if ((await count("reg:" + ip, 3600000)) >= 3) return fail(res, 429, "Bu bağlantıdan çok fazla kayıt yapıldı, daha sonra dene", "rate");
      if (await A.emailInUse(email, "")) return fail(res, 409, "Bu e-posta başka bir hesapta kullanılıyor", "email_taken");
      const r = await A.registerUser(username, password, ip, email);
      if (!r.ok) return fail(res, 409, "Bu kullanıcı adı alınmış", "taken");
      await mark("reg:" + ip);
      return send(res, 200, { ok: true, token: await makeToken(r.user), user: userOut(r.user) });
    }

    return fail(res, 400, "Geçersiz istek", "bad_input");
  } catch (e) {
    console.error("[launcher]", e && e.message ? e.message : "bilinmeyen hata");
    return fail(res, 500, "Bir hata oluştu, tekrar dene", "generic");
  }
};
