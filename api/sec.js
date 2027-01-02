// Hesap güvenliği: ayarlar, kilit/dondurma, bildirimler, "kod ile giriş" ve oyun eklentisinin (YediliAuth) kullandığı uçlar
const crypto = require("node:crypto");
const { q, readSession, send, fail, limited } = require("../lib/common");
const A = require("../lib/authme");
const captcha = require("../lib/captcha");
const { issueCode, verifyCode } = require("../lib/codes");

const ipOf = (req) => String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || req.headers["x-real-ip"] || "0.0.0.0";
const QC_SECONDS = 90;          // hızlı giriş kodunun ömrü
const QC_COOLDOWN = 30000;      // aynı kullanıcıya iki kod arası
const NAME_RE = /^\.?[a-z0-9_]{3,16}$/;

const MSG = {
  captcha: "İnsan doğrulaması başarısız", rate: "Çok fazla deneme, biraz bekle", bad_input: "Geçersiz istek", auth: "Önce giriş yapmalısın",
  not_online: "Bu oyuncu şu an oyunda değil", qc_off: "Bu oyuncu için kod gönderimi devre dışı", qc_wait: "Biraz bekleyip tekrar dene",
  bad_code: "Kod hatalı ya da süresi doldu", frozen: "Hesap dondurulmuş", generic: "Bir hata oluştu, tekrar dene",
};
const bad = (res, code, status) => fail(res, status || 400, code, MSG[code] || MSG.generic);

let ready = null;
function init() {
  if (!ready) {
    ready = q("CREATE TABLE IF NOT EXISTS yn_sec2 (username text PRIMARY KEY, max_fails integer NOT NULL DEFAULT 3, lock_min integer NOT NULL DEFAULT 30, freeze boolean NOT NULL DEFAULT false, remember boolean NOT NULL DEFAULT false, ips text NOT NULL DEFAULT '', last_ip text NOT NULL DEFAULT '', code_login boolean NOT NULL DEFAULT true, notif boolean NOT NULL DEFAULT true, ann boolean NOT NULL DEFAULT true, updated_at bigint NOT NULL DEFAULT 0)")
      .then(() => q("CREATE TABLE IF NOT EXISTS yn_locks (username text PRIMARY KEY, fails integer NOT NULL DEFAULT 0, until bigint NOT NULL DEFAULT 0)"))
      .then(() => q("CREATE TABLE IF NOT EXISTS yn_sec_notes (id bigserial PRIMARY KEY, owner text NOT NULL, kind text NOT NULL, title text NOT NULL, body text NOT NULL, created_at bigint NOT NULL, is_read boolean NOT NULL DEFAULT false)"))
      .then(() => q("CREATE TABLE IF NOT EXISTS yn_qcodes (id bigserial PRIMARY KEY, username text NOT NULL, code_hash text NOT NULL, plain text NOT NULL DEFAULT '', expires_at bigint NOT NULL, created_at bigint NOT NULL, delivered boolean NOT NULL DEFAULT false, used boolean NOT NULL DEFAULT false, attempts integer NOT NULL DEFAULT 0)"))
      .then(() => q("CREATE TABLE IF NOT EXISTS yn_online (username text PRIMARY KEY, ts bigint NOT NULL)"))
      .catch((e) => { ready = null; throw e; });
  }
  return ready;
}

function secretOk(given) {
  const want = process.env.LAUNCHER_JOIN_SECRET || "";
  if (want.length < 16) return false;
  const a = Buffer.from(String(given || "")), b = Buffer.from(want);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
const normIp = (v) => { const s = String(v || "").trim(); return /^[0-9a-fA-F:.]{3,45}$/.test(s) ? s : ""; };
const hashQ = (u, c) => crypto.createHmac("sha256", process.env.SESSION_SECRET).update("qc:" + u + ":" + c).digest("hex");

async function settings(u) {
  await q("INSERT INTO yn_sec2 (username) VALUES ($1) ON CONFLICT DO NOTHING", [u]);
  const r = (await q("SELECT * FROM yn_sec2 WHERE username = $1", [u]))[0];
  return {
    maxFails: Number(r.max_fails), lockMin: Number(r.lock_min), freeze: r.freeze, remember: r.remember,
    ips: r.ips ? r.ips.split(",").filter(Boolean) : [], lastIp: r.last_ip, codeLogin: r.code_login, notif: r.notif, ann: r.ann,
  };
}
async function note(owner, kind, title, body) {
  const s = (await q("SELECT notif FROM yn_sec2 WHERE username = $1", [owner]))[0];
  if (s && !s.notif) return;
  await q("INSERT INTO yn_sec_notes (owner, kind, title, body, created_at) VALUES ($1, $2, $3, $4, $5)", [owner, kind, title, body, Date.now()]);
  if (Math.random() < 0.05) q("DELETE FROM yn_sec_notes WHERE created_at < $1", [Date.now() - 30 * 86400000]).catch(() => {});
}
async function lockState(u) {
  const r = await q("SELECT fails, until FROM yn_locks WHERE username = $1", [u]);
  return r.length ? { fails: Number(r[0].fails), until: Number(r[0].until) } : { fails: 0, until: 0 };
}
async function trusted(u, s, ip) {
  return !!(s.remember && ip && (s.lastIp === ip || s.ips.includes(ip)));
}
// Yanlış şifre: sayacı artır, sınıra gelince kilitle
async function registerFail(u, s, ip) {
  const st = await lockState(u);
  const fails = st.fails + 1;
  if (fails >= s.maxFails) {
    const until = s.lockMin > 0 ? Date.now() + s.lockMin * 60000 : 0;
    await q("INSERT INTO yn_locks (username, fails, until) VALUES ($1, 0, $2) ON CONFLICT (username) DO UPDATE SET fails = 0, until = $2", [u, until]);
    await note(u, "lock", s.lockMin > 0 ? "Hesabın kilitlendi" : "Yanlış şifre denemesi",
      "IP " + ip + " adresinden hesabına çok kez yanlış şifre girildi." + (s.lockMin > 0 ? " Hesabın " + s.lockMin + " dakika kilitlendi. Bu sen değilsen şifreni değiştir ve 2 adımlı doğrulamayı aç." : " Bu sen değilsen şifreni değiştir."));
    return { kick: true, until, remaining: 0 };
  }
  await q("INSERT INTO yn_locks (username, fails, until) VALUES ($1, $2, 0) ON CONFLICT (username) DO UPDATE SET fails = $2", [u, fails]);
  return { kick: false, remaining: s.maxFails - fails };
}
async function markOk(u, s, ip) {
  await q("UPDATE yn_locks SET fails = 0, until = 0 WHERE username = $1", [u]);
  if (s.remember && ip && s.lastIp !== ip) await q("UPDATE yn_sec2 SET last_ip = $2 WHERE username = $1", [u, ip]);
  if (!s.remember) await q("UPDATE yn_sec2 SET last_ip = $2 WHERE username = $1", [u, ip || ""]);
  await note(u, "login", "Hesabına giriş yapıldı", "IP " + ip + " adresinden oyun sunucusuna giriş yapıldı. Bu sen değilsen hemen şifreni değiştir.");
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  try {
    if (req.method !== "POST") return bad(res, "bad_input", 405);
    const b = req.body && typeof req.body === "object" ? req.body : {};
    const action = String(b.action || "");
    const ip = ipOf(req);
    await init();

    // ================= Oyun eklentisi (gizli anahtarlı) =================
    if (action.startsWith("mc.")) {
      if (!secretOk(b.secret)) return fail(res, 403, "forbidden", "Yetkisiz");
      const name = String(b.name || "").toLowerCase();
      const pip = normIp(b.ip);

      // Her birkaç saniyede: çevrimiçi oyuncuları bildir, bekleyen hızlı giriş kodlarını al
      if (action === "mc.poll") {
        const names = [...new Set((Array.isArray(b.names) ? b.names : []).slice(0, 400).map((n) => String(n).toLowerCase()).filter((n) => NAME_RE.test(n)))];
        const now = Date.now();
        if (names.length) {
          await q("INSERT INTO yn_online (username, ts) SELECT x, $2 FROM unnest($1::text[]) x ON CONFLICT (username) DO UPDATE SET ts = $2", [names, now]);
        }
        if (Math.random() < 0.05) q("DELETE FROM yn_online WHERE ts < $1", [now - 600000]).catch(() => {});
        const rows = names.length
          ? await q("UPDATE yn_qcodes SET delivered = true WHERE id IN (SELECT id FROM yn_qcodes WHERE delivered = false AND used = false AND expires_at > $2 AND username = ANY($1::text[])) RETURNING username, plain, expires_at", [names, now])
          : [];
        // teslim edilen kodun düz metni bellekten silinir (sadece özeti kalır)
        if (rows.length) await q("UPDATE yn_qcodes SET plain = '' WHERE delivered = true AND plain <> ''");
        return send(res, 200, { ok: true, codes: rows.map((r) => ({ name: r.username, code: r.plain, secs: Math.max(1, Math.round((Number(r.expires_at) - now) / 1000)) })) });
      }

      if (!NAME_RE.test(name)) return bad(res, "bad_input");

      // Oyuncu girince: hesap durumu
      if (action === "mc.state") {
        const acc = await A.getAccount(name);
        if (!acc) return send(res, 200, { ok: true, registered: false });
        const s = await settings(name), l = await lockState(name);
        const sec = await q("SELECT twofa FROM yn_security WHERE username = $1", [name]);
        const locked = l.until > Date.now();
        return send(res, 200, {
          ok: true, registered: true, hasEmail: !!acc.email, twofa: !!(sec.length && sec[0].twofa), frozen: s.freeze, locked, lockedUntil: locked ? l.until : 0,
          maxFails: s.maxFails, auto: !s.freeze && !locked && (await trusted(name, s, pip)), codeLogin: s.codeLogin,
        });
      }
      // Otomatik giriş başarılı sayıldı (güvenilir IP)
      if (action === "mc.auto") {
        const acc = await A.getAccount(name); if (!acc) return bad(res, "bad_input");
        const s = await settings(name), l = await lockState(name);
        if (s.freeze || l.until > Date.now() || !(await trusted(name, s, pip))) return send(res, 200, { ok: true, allow: false });
        await note(name, "login", "Hesabına giriş yapıldı", "IP " + pip + " adresinden (Beni hatırla ile) otomatik giriş yapıldı.");
        return send(res, 200, { ok: true, allow: true });
      }
      // Şifre ile giriş. Dönüş: status = ok | need2fa | bad | kick | frozen | locked | noacct
      if (action === "mc.login") {
        if (limited("mcl:" + name, 30, 600000)) return send(res, 200, { ok: true, status: "locked", until: Date.now() + 600000 });
        const acc = await A.getAccount(name);
        if (!acc) return send(res, 200, { ok: true, status: "noacct" });
        const s = await settings(name), l = await lockState(name);
        if (s.freeze) {
          await note(name, "frozen", "Dondurulmuş hesaba giriş denemesi", "IP " + pip + " adresinden oyunda girişe çalışıldı ama hesabın dondurulmuş. Sen değilsen endişelenme, giriş engellendi.");
          return send(res, 200, { ok: true, status: "frozen" });
        }
        if (l.until > Date.now()) return send(res, 200, { ok: true, status: "locked", until: l.until });
        const u = await A.loginByIdentifier(name, String(b.password || "").slice(0, 128));
        if (!u) {
          const f = await registerFail(name, s, pip);
          return send(res, 200, { ok: true, status: f.kick ? "kick" : "bad", remaining: f.remaining, until: f.until || 0 });
        }
        const sec = await q("SELECT twofa FROM yn_security WHERE username = $1", [name]);
        if (acc.email && sec.length && sec[0].twofa) {
          const r = await issueCode({ owner: name, purpose: "login2", email: acc.email, lang: "tr" });
          if (!r.ok && r.error !== "wait") return send(res, 200, { ok: true, status: "mailfail" });
          return send(res, 200, { ok: true, status: "need2fa", to: A.maskEmail(acc.email) });
        }
        await markOk(name, s, pip);
        return send(res, 200, { ok: true, status: "ok" });
      }
      // 2 adımlı doğrulama kodu
      if (action === "mc.login2") {
        if (limited("mcl2:" + name, 20, 600000)) return send(res, 200, { ok: true, status: "locked", until: Date.now() + 600000 });
        const s = await settings(name), l = await lockState(name);
        if (s.freeze) return send(res, 200, { ok: true, status: "frozen" });
        if (l.until > Date.now()) return send(res, 200, { ok: true, status: "locked", until: l.until });
        const v = await verifyCode(name, "login2", b.code);
        if (!v.ok) {
          if (v.error === "bad_code" || v.error === "attempts") {
            const f = await registerFail(name, s, pip);
            return send(res, 200, { ok: true, status: f.kick ? "kick" : "bad", remaining: f.remaining, until: f.until || 0 });
          }
          return send(res, 200, { ok: true, status: "expired" });
        }
        await markOk(name, s, pip);
        return send(res, 200, { ok: true, status: "ok" });
      }
      if (action === "mc.resend2") {
        const acc = await A.getAccount(name);
        if (!acc || !acc.email) return bad(res, "bad_input");
        const r = await issueCode({ owner: name, purpose: "login2", email: acc.email, lang: "tr" });
        return send(res, 200, { ok: true, sent: !!r.ok, wait: r.error === "wait" });
      }
      // Oyunda kayıt: şifre (+ isteğe bağlı e-posta)
      if (action === "mc.register") {
        if (limited("mcr:" + pip, 8, 3600000)) return send(res, 200, { ok: true, status: "rate" });
        const pw = String(b.password || "");
        if (pw.length < 5 || pw.length > 30) return send(res, 200, { ok: true, status: "bad_pw" });
        const email = b.email ? A.cleanEmail(b.email) : null;
        if (b.email && !email) return send(res, 200, { ok: true, status: "bad_email" });
        if (email && (await A.emailInUse(email, name))) return send(res, 200, { ok: true, status: "email_taken" });
        const real = /^[A-Za-z0-9_.]{3,16}$/.test(String(b.realName || "")) && String(b.realName).toLowerCase() === name ? String(b.realName) : name;
        const r = await A.registerUser(real, pw, pip, null);
        if (!r.ok) return send(res, 200, { ok: true, status: "taken" });
        await settings(name);
        let mail = "none";
        if (email) {
          const c = await issueCode({ owner: name, purpose: "emailadd", email, lang: "tr" });
          mail = c.ok ? "sent" : "fail";
        }
        return send(res, 200, { ok: true, status: "ok", mail, to: email ? A.maskEmail(email) : "" });
      }
      // Giriş yapmış oyuncu e-posta ekliyor (oyunda): kod gönder / doğrula
      if (action === "mc.email.start") {
        const acc = await A.getAccount(name); if (!acc) return bad(res, "bad_input");
        if (acc.email) return send(res, 200, { ok: true, status: "has_email" });
        const email = A.cleanEmail(b.email);
        if (!email) return send(res, 200, { ok: true, status: "bad_email" });
        if (await A.emailInUse(email, name)) return send(res, 200, { ok: true, status: "email_taken" });
        const c = await issueCode({ owner: name, purpose: "emailadd", email, lang: "tr" });
        return send(res, 200, { ok: true, status: c.ok ? "sent" : (c.error === "wait" ? "wait" : "fail"), to: A.maskEmail(email) });
      }
      if (action === "mc.email.verify") {
        const v = await verifyCode(name, "emailadd", b.code);
        if (!v.ok) return send(res, 200, { ok: true, status: v.error === "bad_code" ? "bad_code" : "expired" });
        if (await A.emailInUse(v.email, name)) return send(res, 200, { ok: true, status: "email_taken" });
        await A.setEmail(name, v.email);
        await note(name, "email", "E-postan onaylandı", "Hesabına e-posta eklendi. Sitede 2 adımlı doğrulamayı ve diğer güvenlik ayarlarını açabilirsin.");
        return send(res, 200, { ok: true, status: "ok" });
      }
      // /kodkapat, /kodaktif
      if (action === "mc.codetoggle") {
        await settings(name);
        await q("UPDATE yn_sec2 SET code_login = $2, updated_at = $3 WHERE username = $1", [name, !!b.on, Date.now()]);
        return send(res, 200, { ok: true });
      }
      return bad(res, "bad_input");
    }

    // ================= Herkese açık: kod ile giriş =================
    if (action === "qc.send") {
      if (limited("qcs:" + ip, 6, 600000)) return bad(res, "rate", 429);
      if (!(await captcha.verify(b.cap, ip))) return bad(res, "captcha");
      const name = String(b.username || "").trim().toLowerCase();
      if (!NAME_RE.test(name)) return bad(res, "not_online");
      const acc = await A.getAccount(name);
      const on = acc ? await q("SELECT 1 FROM yn_online WHERE username = $1 AND ts > $2", [name, Date.now() - 20000]) : [];
      if (!acc || !on.length) return bad(res, "not_online");
      const s = await settings(name);
      if (!s.codeLogin) return bad(res, "qc_off");
      if (s.freeze) return bad(res, "frozen", 403);
      const last = await q("SELECT created_at FROM yn_qcodes WHERE username = $1 ORDER BY id DESC LIMIT 1", [name]);
      if (last.length && Date.now() - Number(last[0].created_at) < QC_COOLDOWN) return bad(res, "qc_wait", 429);
      const day = await q("SELECT count(*) AS n FROM yn_qcodes WHERE username = $1 AND created_at > $2", [name, Date.now() - 3600000]);
      if (Number(day[0].n) >= 10) return bad(res, "rate", 429);
      const code = String(crypto.randomInt(0, 100000000)).padStart(8, "0");
      await q("DELETE FROM yn_qcodes WHERE username = $1", [name]);
      await q("INSERT INTO yn_qcodes (username, code_hash, plain, expires_at, created_at) VALUES ($1, $2, $3, $4, $5)", [name, hashQ(name, code), code, Date.now() + QC_SECONDS * 1000, Date.now()]);
      return send(res, 200, { ok: true, secs: QC_SECONDS });
    }
    if (action === "qc.verify") {
      if (limited("qcv:" + ip, 20, 600000)) return bad(res, "rate", 429);
      const name = String(b.username || "").trim().toLowerCase();
      const code = String(b.code || "").replace(/\s/g, "");
      if (!NAME_RE.test(name) || !/^\d{8}$/.test(code)) return bad(res, "bad_code");
      const rows = await q("SELECT id, code_hash, expires_at, attempts FROM yn_qcodes WHERE username = $1 AND used = false ORDER BY id DESC LIMIT 1", [name]);
      if (!rows.length || Number(rows[0].expires_at) < Date.now() || Number(rows[0].attempts) >= 5) return bad(res, "bad_code");
      const good = Buffer.from(rows[0].code_hash), got = Buffer.from(hashQ(name, code));
      if (good.length !== got.length || !crypto.timingSafeEqual(good, got)) {
        await q("UPDATE yn_qcodes SET attempts = attempts + 1 WHERE id = $1", [rows[0].id]);
        return bad(res, "bad_code");
      }
      const okk = await q("UPDATE yn_qcodes SET used = true WHERE id = $1 AND used = false RETURNING id", [rows[0].id]);
      if (!okk.length) return bad(res, "bad_code");
      const acc = await A.getAccount(name);
      const s = await settings(name);
      if (!acc || s.freeze) return bad(res, "frozen", 403);
      await A.setSession(res, { username: String(acc.username).toLowerCase(), realname: acc.realname });
      await note(name, "login", "Siteye kodla giriş yapıldı", "IP " + ip + " adresinden, oyundan gelen kodla siteye giriş yapıldı.");
      return send(res, 200, { ok: true });
    }

    // ================= Oturum gerektiren: ayarlar ve bildirimler =================
    const sess = await readSession(req);
    if (!sess) return bad(res, "auth", 401);
    const u = sess.username;

    if (action === "set.get") {
      const s = await settings(u), l = await lockState(u);
      return send(res, 200, { ok: true, s, locked: l.until > Date.now() ? l.until : 0, yourIp: ip });
    }
    if (action === "set.save") {
      const cur = await settings(u);
      const int = (v, lo, hi, d) => { const n = parseInt(v, 10); return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : d; };
      const ips = [...new Set((Array.isArray(b.ips) ? b.ips : []).map(normIp).filter(Boolean))].slice(0, 5);
      const n = {
        maxFails: int(b.maxFails, 1, 10, cur.maxFails), lockMin: int(b.lockMin, 0, 1440, cur.lockMin),
        freeze: b.freeze === undefined ? cur.freeze : !!b.freeze, remember: b.remember === undefined ? cur.remember : !!b.remember,
        codeLogin: b.codeLogin === undefined ? cur.codeLogin : !!b.codeLogin, notif: b.notif === undefined ? cur.notif : !!b.notif, ann: b.ann === undefined ? cur.ann : !!b.ann,
      };
      await q("UPDATE yn_sec2 SET max_fails = $2, lock_min = $3, freeze = $4, remember = $5, ips = $6, code_login = $7, notif = $8, ann = $9, updated_at = $10 WHERE username = $1",
        [u, n.maxFails, n.lockMin, n.freeze, n.remember, (b.ips === undefined ? cur.ips : ips).join(","), n.codeLogin, n.notif, n.ann, Date.now()]);
      if (n.freeze !== cur.freeze) await note(u, "frozen", n.freeze ? "Hesabın donduruldu" : "Hesabın tekrar açıldı", n.freeze ? "Hesabın dondurulduğu için oyundan girilemez. Açmak için sitede Ayarlar sayfasından dondurmayı kapat." : "Dondurma kapatıldı, hesabına oyundan tekrar girilebilir.");
      return send(res, 200, { ok: true });
    }
    // Kilidi siteden kaldır
    if (action === "set.unlock") {
      await q("UPDATE yn_locks SET fails = 0, until = 0 WHERE username = $1", [u]);
      return send(res, 200, { ok: true });
    }
    if (action === "notes.list") {
      const s = await settings(u);
      const notes = await q("SELECT id, kind, title, body, created_at, is_read FROM yn_sec_notes WHERE owner = $1 ORDER BY id DESC LIMIT 30", [u]);
      const ann = s.ann ? await q("SELECT id, author_name, title, body, created_at FROM yn_announcements ORDER BY id DESC LIMIT 20") : [];
      return send(res, 200, {
        ok: true,
        notes: notes.map((r) => ({ id: Number(r.id), kind: r.kind, title: r.title, body: r.body, at: Number(r.created_at), read: r.is_read })),
        ann: ann.map((r) => ({ id: Number(r.id), author: r.author_name, title: r.title, body: r.body, at: Number(r.created_at) })),
      });
    }
    if (action === "notes.read") {
      await q("UPDATE yn_sec_notes SET is_read = true WHERE owner = $1 AND is_read = false", [u]);
      return send(res, 200, { ok: true });
    }
    if (action === "notes.clear") {
      await q("DELETE FROM yn_sec_notes WHERE owner = $1", [u]);
      return send(res, 200, { ok: true });
    }
    return bad(res, "bad_input");
  } catch (e) {
    console.error("[sec]", e && e.message ? e.message : "bilinmeyen hata");
    return fail(res, 500, "generic", "Bir hata oluştu, tekrar dene");
  }
};
