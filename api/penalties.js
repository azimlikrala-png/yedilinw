// Ceza Duyuruları: YediliNETWORK Guard eklentisinin ayrı veritabanındaki herkese açık görünümü (yg_public_records) okunur.
const { readSession, send, fail, limited } = require("../lib/common");

let _sql = null;
function gq(text, params) {
  if (!_sql) {
    if (!process.env.GUARD_DATABASE_URL) throw new Error("GUARD_DATABASE_URL tanımlı değil");
    _sql = require("@neondatabase/serverless").neon(process.env.GUARD_DATABASE_URL);
  }
  return _sql.query(text, params);
}

const TYPES = ["warn", "mute", "ban", "kick", "ipwarn", "ipmute", "ipban"];
const COLS = "id, type, player_name, actor, reason, category, duration, permanent, created_at, expires_at, is_active, removed_by, removed_at";
const strip = (n) => String(n || "").replace(/^\./, "").toLowerCase();

function row(r) {
  const exp = r.expires_at ? new Date(r.expires_at).getTime() : null;
  const live = !!r.is_active && !r.removed_at && (r.permanent || exp === null || exp > Date.now());
  return {
    id: Number(r.id), type: r.type, player: r.player_name, actor: r.actor, reason: r.reason, category: r.category || "",
    duration: r.duration || "", permanent: !!r.permanent, at: new Date(r.created_at).getTime(), expires: exp,
    active: live && (r.type === "ban" || r.type === "mute" || r.type === "ipban" || r.type === "ipmute" || r.type === "warn" || r.type === "ipwarn"),
    removedBy: r.removed_by || "", removed: !!r.removed_at,
  };
}

module.exports = async (req, res) => {
  if (req.method !== "POST") return fail(res, 405, "method", "Yöntem desteklenmiyor");
  try {
    let b = req.body;
    if (typeof b === "string") { try { b = JSON.parse(b); } catch (e) { b = {}; } }
    b = b || {};
    const action = String(b.action || "");
    const ip = String((req.headers["x-forwarded-for"] || "").split(",")[0] || "x").trim();
    if (limited("pen:" + ip, 60, 60 * 1000)) return fail(res, 429, "rate", "Çok fazla istek");

    if (action === "list") {
      // "ban" IP banlarını da kapsar; "ipban" sadece IP banlar
      const GROUPS = { warn: ["warn", "ipwarn"], mute: ["mute", "ipmute"], ban: ["ban", "ipban"] };
      const type = GROUPS[b.type] || (TYPES.includes(b.type) ? [b.type] : null);
      const before = Math.max(0, parseInt(b.before, 10) || 0); // sayfalama: bu id'den eskiler
      const rows = await gq(
        "SELECT " + COLS + " FROM yg_public_records WHERE ($1::text[] IS NULL OR type = ANY($1::text[])) AND ($2::bigint = 0 OR id < $2) ORDER BY id DESC LIMIT 51",
        [type, before]
      );
      return send(res, 200, { ok: true, items: rows.slice(0, 50).map(row), more: rows.length > 50 });
    }

    if (action === "stats") {
      const sum = (rows) => {
        const o = { warn: 0, mute: 0, ban: 0, kick: 0, total: 0 };
        rows.forEach((r) => { if (o[r.t] !== undefined) { o[r.t] += Number(r.n); o.total += Number(r.n); } });
        return o;
      };
      const all = await gq("SELECT replace(type, 'ip', '') AS t, count(*) AS n FROM yg_public_records GROUP BY 1");
      const out = { ok: true, all: sum(all) };
      const s = await readSession(req);
      if (s) {
        const m = await gq("SELECT replace(type, 'ip', '') AS t, count(*) AS n FROM yg_public_records WHERE lower(regexp_replace(player_name, '^\\.', '')) = $1 GROUP BY 1", [strip(s.realname)]);
        out.mine = sum(m);
      }
      return send(res, 200, out);
    }

    if (action === "mine") {
      const s = await readSession(req);
      if (!s) return fail(res, 401, "auth", "Giriş yapmalısın");
      const rows = await gq(
        "SELECT " + COLS + " FROM yg_public_records WHERE lower(regexp_replace(player_name, '^\\.', '')) = $1 ORDER BY id DESC LIMIT 100",
        [strip(s.realname)]
      );
      return send(res, 200, { ok: true, items: rows.map(row) });
    }

    return fail(res, 400, "bad_input", "Geçersiz istek");
  } catch (e) {
    console.error("[penalties]", e && e.message ? e.message : "hata");
    return fail(res, 500, "generic", "Bir hata oluştu");
  }
};
