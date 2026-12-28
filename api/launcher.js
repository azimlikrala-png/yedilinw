// Launcher için giriş API'si: launcher veritabanına bağlanmaz, sadece bu adrese JSON gönderir.
// İstek:  POST /api/launcher   { "action": "login" | "login2" | "login2.resend" | "register" | "session" | "logout", ... }
// Yanıt:  { ok:true, ... }  veya  { ok:false, code:"...", error:"..." }
const A = require("../lib/authme");
const { q } = require("../lib/common");
const { issueCode, verifyCode } = require("../lib/codes");
const { neon } = require("@neondatabase/serverless");

const TOKEN_MINUTES = 60 * 24 * 30; // 30 gün
const send = (res, status, obj) => res.status(status).json(obj);
const fail = (res, status, msg, code) => send(res, status, { ok: false, code: code || "generic", error: msg });

// Deneme sınırı veritabanında tutulur (sunucusuz ortamda bellek sınırı güvenilmez)
let ready = null;
function ensure() {
  if (!ready) {
    ready = q("CREATE TABLE IF NOT EXISTS yn_launcher_rl (k text NOT NULL, t bigint NOT NULL)")
      .then(() => q("CREATE INDEX IF NOT EXISTS yn_launcher_rl_k ON yn_launcher_rl (k, t)"))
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
    // Launcher açık: rozeti 5 dakika uzat (launcher 2 dakikada bir gönderir)
    if (action === "heartbeat") {
      const t = await A.readToken(body.token, "launcher");
      if (!t) return fail(res, 401, "Oturum geçersiz, tekrar giriş yap", "auth");
      await badge(true, t.n || t.u);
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
