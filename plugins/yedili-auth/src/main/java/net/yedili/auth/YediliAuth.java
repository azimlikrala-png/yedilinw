package net.yedili.auth;

import com.google.gson.JsonObject;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import java.util.regex.Pattern;
import org.bukkit.Bukkit;
import org.bukkit.Location;
import org.bukkit.World;
import org.bukkit.command.Command;
import org.bukkit.command.CommandSender;
import org.bukkit.entity.Player;
import org.bukkit.event.EventHandler;
import org.bukkit.event.EventPriority;
import org.bukkit.event.Listener;
import org.bukkit.event.block.BlockBreakEvent;
import org.bukkit.event.block.BlockPlaceEvent;
import org.bukkit.event.entity.EntityDamageEvent;
import org.bukkit.event.entity.EntityPickupItemEvent;
import org.bukkit.event.inventory.InventoryClickEvent;
import org.bukkit.event.inventory.InventoryOpenEvent;
import org.bukkit.event.player.AsyncPlayerChatEvent;
import org.bukkit.event.player.PlayerCommandPreprocessEvent;
import org.bukkit.event.player.PlayerDropItemEvent;
import org.bukkit.event.player.PlayerInteractEntityEvent;
import org.bukkit.event.player.PlayerInteractEvent;
import org.bukkit.event.player.PlayerJoinEvent;
import org.bukkit.event.player.PlayerMoveEvent;
import org.bukkit.event.player.PlayerQuitEvent;
import org.bukkit.event.player.PlayerSwapHandItemsEvent;
import org.bukkit.plugin.java.JavaPlugin;
import org.bukkit.scheduler.BukkitTask;

public final class YediliAuth extends JavaPlugin implements Listener {
    private static final Pattern EMAIL = Pattern.compile("^[^\\s@,;<>\"]{1,64}@[^\\s@,;<>\"]+\\.[^\\s@,;<>\"]{2,}$");
    private enum St { LOADING, LOGIN, REGISTER, TWOFA, EMAIL_CODE }

    private static final class S {
        final String name; final String ip; St st = St.LOADING; BukkitTask timeout; boolean newAcc; boolean hasEmail = true; boolean busy;
        S(String n, String ip) { name = n; this.ip = ip; }
    }

    private final Map<UUID, S> pending = new ConcurrentHashMap<>();
    private Api api, launcherApi;
    private boolean dialogs;
    private String site;

    @Override
    public void onEnable() {
        saveDefaultConfig();
        String secret = getConfig().getString("secret", "");
        if (secret.length() < 16) {
            getLogger().severe("config.yml içinde 'secret' boş! Güvenlik için oyuncular GİRİŞ YAPAMAZ. Yedili eklentisinin secret'ını yaz.");
        }
        api = new Api(getConfig().getString("api-url"), secret);
        launcherApi = new Api(getConfig().getString("launcher-api-url"), secret);
        site = getConfig().getString("site-url", "yedili-network.vercel.app");
        dialogs = getConfig().getBoolean("dialogs", true);
        if (dialogs) {
            try { Class.forName("net.yedili.auth.DialogUi"); } catch (Throwable t) { dialogs = false; getLogger().warning("Diyalog API'si yok (Paper 1.21.7+ gerekir), sohbet komutları kullanılacak."); }
        }
        getServer().getPluginManager().registerEvents(this, this);
        for (Player p : Bukkit.getOnlinePlayers()) begin(p); // /reload sonrası
    }

    // ---------------- yardımcılar ----------------
    private static String c(String s) { return s.replace('&', '\u00a7'); }
    private void say(Player p, String msg) { p.sendMessage(c(msg)); }
    private boolean isBedrock(Player p) { return p.getName().startsWith("."); }
    private boolean useDialog(Player p) { return dialogs && !isBedrock(p); }
    private static JsonObject o(String action, S s) {
        JsonObject b = new JsonObject(); b.addProperty("action", action); b.addProperty("name", s.name); b.addProperty("ip", s.ip); return b;
    }
    private void kick(Player p, String msg) { Bukkit.getScheduler().runTask(this, () -> { if (p.isOnline()) p.kickPlayer(c(msg)); }); }
    private void sync(Runnable r) { Bukkit.getScheduler().runTask(this, r); }
    private void async(Runnable r) { Bukkit.getScheduler().runTaskAsynchronously(this, r); }
    private static String mins(long until) { long m = Math.max(1, (until - System.currentTimeMillis() + 59999) / 60000); return m + " dakika"; }

    // ---------------- giriş akışı ----------------
    @EventHandler(priority = EventPriority.LOWEST)
    public void onJoin(PlayerJoinEvent e) { begin(e.getPlayer()); }

    private void begin(Player p) {
        if (p.getAddress() == null) return;
        final S s = new S(p.getName().toLowerCase(), p.getAddress().getAddress().getHostAddress());
        pending.put(p.getUniqueId(), s);
        p.setInvulnerable(true);
        int t = getConfig().getInt("login-timeout", 90);
        s.timeout = Bukkit.getScheduler().runTaskLater(this, () -> { if (pending.containsKey(p.getUniqueId())) p.kickPlayer(c("&cGiriş süresi doldu. Tekrar bağlan.")); }, t * 20L);
        say(p, "&eYediliNETWORK'e hoş geldin! Hesabın kontrol ediliyor…");
        async(() -> {
            JsonObject r = api.post(o("mc.state", s));
            if (r == null) { kick(p, "&cGiriş sistemi şu an yanıt vermiyor. Biraz sonra tekrar dene."); return; }
            final boolean reg = r.get("registered").getAsBoolean();
            if (reg && r.get("frozen").getAsBoolean()) { kick(p, "&cBu hesap dondurulmuş.\n&7Tekrar girmek için sitemizden (" + site + ") Ayarlar'dan dondurmayı kapat."); return; }
            if (reg && r.get("locked").getAsBoolean()) { kick(p, "&cBu hesap geçici olarak kilitli.\n&7Kalan süre: " + mins(r.get("lockedUntil").getAsLong())); return; }
            s.hasEmail = reg && r.get("hasEmail").getAsBoolean();
            if (reg && r.get("auto").getAsBoolean()) {
                JsonObject a = api.post(o("mc.auto", s));
                if (a != null && a.get("allow").getAsBoolean()) { sync(() -> success(p, s, "&a(Beni hatırla) Otomatik giriş yapıldı.")); return; }
            }
            if (reg) {
                JsonObject b = new JsonObject(); b.addProperty("action", "join.check"); b.addProperty("name", p.getName()); b.addProperty("ip", s.ip);
                JsonObject lc = launcherApi.post(b);
                if (lc != null && lc.has("allow") && lc.get("allow").getAsBoolean()) { sync(() -> success(p, s, "&aYediliNETWORK Launcher ile otomatik giriş yapıldı.")); return; }
            }
            sync(() -> { if (!p.isOnline()) return; if (reg) { s.st = St.LOGIN; promptLogin(p, s, ""); } else { s.st = St.REGISTER; promptRegister(p, s, ""); } });
        });
    }

    private void promptLogin(Player p, S s, String note) {
        say(p, "&eGiriş yapmak için &f/login <şifre> &eyaz." + (note.isEmpty() ? "" : " " + note));
        if (useDialog(p)) {
            try { DialogUi.login(p, note.isEmpty() ? "Hesabın kayıtlı. Şifreni gir." : c(note), pw -> doLogin(p, s, pw), () -> p.kickPlayer(c("&cGiriş iptal edildi."))); } catch (Throwable t) { dialogs = false; }
        }
    }
    private void promptRegister(Player p, S s, String note) {
        say(p, "&eKayıt olmak için &f/register <şifre> <şifre tekrar> [e-posta] &eyaz." + (note.isEmpty() ? "" : " " + note));
        if (useDialog(p)) {
            try { DialogUi.register(p, note.isEmpty() ? "Bir şifre belirle. E-posta isteğe bağlı." : c(note), a -> doRegister(p, s, a[0], a[1], a[2], false), () -> p.kickPlayer(c("&cKayıt iptal edildi."))); } catch (Throwable t) { dialogs = false; }
        }
    }
    private void promptCode(Player p, S s, String note) {
        boolean two = s.st == St.TWOFA;
        say(p, "&e" + (two ? "E-postana gelen 6 haneli kodu " : "E-postana gönderilen 6 haneli kodu ") + "&f/kod <kod> &eile gir. " + note);
        if (useDialog(p)) {
            try { DialogUi.code(p, two ? "2 adımlı doğrulama" : "E-postanı onayla", note.isEmpty() ? "E-postana 6 haneli bir kod gönderdik." : c(note), code -> doCode(p, s, code), () -> resend(p, s)); } catch (Throwable t) { dialogs = false; }
        }
    }

    private void doLogin(Player p, S s, String pw) {
        if (s.st != St.LOGIN || s.busy || pw == null || pw.isEmpty()) { if (pw == null || pw.isEmpty()) promptLogin(p, s, "&cŞifreyi yaz."); return; }
        s.busy = true;
        async(() -> {
            JsonObject b = o("mc.login", s); b.addProperty("password", pw);
            JsonObject r = api.post(b);
            sync(() -> { s.busy = false; if (!p.isOnline()) return; loginResult(p, s, r, false); });
        });
    }
    private void loginResult(Player p, S s, JsonObject r, boolean second) {
        if (r == null) { promptLogin(p, s, "&cSistem yanıt vermedi, tekrar dene."); return; }
        String st = r.get("status").getAsString();
        switch (st) {
            case "ok": success(p, s, "&aGiriş başarılı!"); break;
            case "need2fa": s.st = St.TWOFA; promptCode(p, s, "(" + r.get("to").getAsString() + ")"); break;
            case "bad": { int rem = r.get("remaining").getAsInt(); if (s.st == St.TWOFA) promptCode(p, s, "&cKod yanlış! Kalan hakkın: " + rem); else promptLogin(p, s, "&cŞifre yanlış! Kalan hakkın: " + rem); break; }
            case "kick": p.kickPlayer(c("&cÇok fazla yanlış deneme.\n&7" + (r.get("until").getAsLong() > 0 ? "Hesap " + mins(r.get("until").getAsLong()) + " kilitlendi." : "Tekrar dene."))); break;
            case "locked": p.kickPlayer(c("&cBu hesap geçici olarak kilitli.\n&7Kalan süre: " + mins(r.get("until").getAsLong()))); break;
            case "frozen": p.kickPlayer(c("&cBu hesap dondurulmuş.\n&7Sitemizden Ayarlar'dan açabilirsin.")); break;
            case "mailfail": promptLogin(p, s, "&cDoğrulama e-postası gönderilemedi, biraz sonra tekrar dene."); break;
            case "expired": s.st = St.LOGIN; promptLogin(p, s, "&cKodun süresi doldu, şifreni tekrar gir."); break;
            default: promptLogin(p, s, "&cGiriş yapılamadı."); break;
        }
    }

    private void doRegister(Player p, S s, String pw, String pw2, String mail, boolean warned) {
        if (s.st != St.REGISTER || s.busy) return;
        pw = pw == null ? "" : pw; pw2 = pw2 == null ? "" : pw2; mail = mail == null ? "" : mail.trim();
        if (pw.length() < 5 || pw.length() > 30) { promptRegister(p, s, "&cŞifre 5-30 karakter olmalı."); return; }
        if (!pw.equals(pw2)) { promptRegister(p, s, "&cŞifreler eşleşmiyor."); return; }
        if (!mail.isEmpty() && !EMAIL.matcher(mail).matches()) { promptRegister(p, s, "&cE-posta geçersiz."); return; }
        if (mail.isEmpty() && !warned) { // e-posta yok: uyar
            final String fpw = pw, fpw2 = pw2;
            String[] lines = { "E-posta girmezsen şifreni unuttuğunda ya da hesabın çalındığında", "hesabını kurtaramayız ve bundan biz sorumlu değiliz.", "2 adımlı doğrulama da e-posta olmadan açılamaz.", "E-postayı sonradan da ekleyebilirsin." };
            say(p, "&c" + String.join(" ", lines));
            say(p, "&eE-posta eklemek için tekrar &f/register <şifre> <şifre> <e-posta> &eyaz; devam etmek için &f/register <şifre> <şifre> devam &eyaz.");
            if (useDialog(p)) {
                try { DialogUi.choice(p, "E-posta eklemeden devam edilsin mi?", List.of(lines), "E-posta ekle", () -> promptRegister(p, s, "&eE-posta adresini yaz."), "Yine de devam et", () -> doRegister(p, s, fpw, fpw2, "", true)); } catch (Throwable t) { dialogs = false; }
            }
            return;
        }
        s.busy = true;
        final String fpw = pw, fmail = mail;
        async(() -> {
            JsonObject b = o("mc.register", s); b.addProperty("password", fpw); b.addProperty("realName", p.getName()); if (!fmail.isEmpty()) b.addProperty("email", fmail);
            JsonObject r = api.post(b);
            sync(() -> {
                s.busy = false; if (!p.isOnline()) return;
                if (r == null) { promptRegister(p, s, "&cSistem yanıt vermedi, tekrar dene."); return; }
                switch (r.get("status").getAsString()) {
                    case "ok":
                        s.newAcc = true; s.hasEmail = false;
                        if ("sent".equals(r.get("mail").getAsString())) { s.st = St.EMAIL_CODE; promptCode(p, s, "(" + r.get("to").getAsString() + ")"); }
                        else { if ("fail".equals(r.get("mail").getAsString())) say(p, "&cE-posta gönderilemedi; sonra /eposta ile ekleyebilirsin."); success(p, s, "&aKayıt başarılı!"); }
                        break;
                    case "taken": promptRegister(p, s, "&cBu kullanıcı adı zaten kayıtlı."); break;
                    case "email_taken": promptRegister(p, s, "&cBu e-posta başka hesapta kullanılıyor."); break;
                    case "bad_pw": promptRegister(p, s, "&cŞifre 5-30 karakter olmalı."); break;
                    case "bad_email": promptRegister(p, s, "&cE-posta geçersiz."); break;
                    case "rate": p.kickPlayer(c("&cBu IP'den çok fazla kayıt denendi. Sonra tekrar dene.")); break;
                    default: promptRegister(p, s, "&cKayıt yapılamadı."); break;
                }
            });
        });
    }

    private void doCode(Player p, S s, String code) {
        if ((s.st != St.TWOFA && s.st != St.EMAIL_CODE) || s.busy) return;
        code = code == null ? "" : code.replaceAll("\\s", "");
        if (!code.matches("\\d{6}")) { promptCode(p, s, "&c6 haneli kodu yaz."); return; }
        s.busy = true;
        final String fc = code; final boolean two = s.st == St.TWOFA;
        async(() -> {
            JsonObject b = o(two ? "mc.login2" : "mc.email.verify", s); b.addProperty("code", fc);
            JsonObject r = api.post(b);
            sync(() -> {
                s.busy = false; if (!p.isOnline()) return;
                if (r == null) { promptCode(p, s, "&cSistem yanıt vermedi."); return; }
                String st = r.get("status").getAsString();
                if (two) { loginResult(p, s, r, true); return; }
                switch (st) {
                    case "ok": s.hasEmail = true; success(p, s, "&aE-postan onaylandı, kayıt tamam!"); break;
                    case "bad_code": promptCode(p, s, "&cKod hatalı."); break;
                    default: promptCode(p, s, "&cKodun süresi doldu; yeniden gönder."); break;
                }
            });
        });
    }
    private void resend(Player p, S s) {
        async(() -> {
            JsonObject r = api.post(o("mc.resend2", s));
            sync(() -> say(p, r != null && r.get("sent").getAsBoolean() ? "&aKod tekrar gönderildi." : "&eBiraz bekleyip tekrar dene (60 sn)."));
        });
        if (s.st == St.TWOFA) promptCode(p, s, "");
    }

    private void success(Player p, S s, String msg) {
        pending.remove(p.getUniqueId());
        if (s.timeout != null) s.timeout.cancel();
        p.setInvulnerable(false);
        try { p.closeInventory(); } catch (Throwable ignored) { }
        say(p, msg);
        String w = getConfig().getString("spawn.world", "");
        if (!w.isEmpty()) {
            World world = Bukkit.getWorld(w);
            if (world != null) p.teleport(new Location(world, getConfig().getDouble("spawn.x"), getConfig().getDouble("spawn.y"), getConfig().getDouble("spawn.z"), (float) getConfig().getDouble("spawn.yaw"), (float) getConfig().getDouble("spawn.pitch")));
        }
        if (s.newAcc) {
            say(p, "&6Sitemiz: &f" + site + " &7— aynı kullanıcı adı ve şifreyle giriş yapabilirsin.");
            say(p, "&7Sitede hesabın için &f2 adımlı doğrulama &7ve diğer güvenlik ayarlarını açabilirsin (E-posta gerekir).");
        }
        if (!s.hasEmail) {
            say(p, "&c⚠ Hesabında e-posta yok! Şifreni unutursan ya da hesabın çalınırsa kurtaramayız, sorumluluk kabul etmiyoruz. &f/eposta <adres> &cile ekle.");
            if (useDialog(p) && !s.newAcc) {
                try {
                    DialogUi.choice(p, "⚠ Hesabında e-posta yok", List.of("Şifreni unutursan ya da hesabın çalınırsa hesabını kurtaramayız", "ve bundan biz sorumlu değiliz.", "E-posta eklemeni öneririz."), "E-posta ekle", () -> askEmail(p, s), "Devam et", () -> { });
                } catch (Throwable t) { dialogs = false; }
            }
        }
    }

    // oyun içinden e-posta ekleme (giriş yaptıktan sonra)
    private void askEmail(Player p, S s) {
        if (useDialog(p)) {
            try { DialogUi.email(p, "Adresine 6 haneli bir kod göndereceğiz.", mail -> startEmail(p, s, mail), () -> { }); } catch (Throwable t) { dialogs = false; }
        } else say(p, "&f/eposta <adres> &eyaz.");
    }
    private void startEmail(Player p, S s, String mail) {
        final String m = mail == null ? "" : mail.trim();
        if (!EMAIL.matcher(m).matches()) { say(p, "&cE-posta geçersiz."); askEmail(p, s); return; }
        async(() -> {
            JsonObject b = o("mc.email.start", s); b.addProperty("email", m);
            JsonObject r = api.post(b);
            sync(() -> {
                if (!p.isOnline()) return;
                String st = r == null ? "fail" : r.get("status").getAsString();
                switch (st) {
                    case "sent": s.st = St.EMAIL_CODE; verifying.put(p.getUniqueId(), s); say(p, "&aKod gönderildi (" + r.get("to").getAsString() + "). &f/kod <kod> &ayaz."); promptEmailCode(p, s); break;
                    case "has_email": say(p, "&eHesabında zaten e-posta var."); break;
                    case "email_taken": say(p, "&cBu e-posta başka hesapta kullanılıyor."); break;
                    case "wait": say(p, "&eBiraz bekleyip tekrar dene."); break;
                    default: say(p, "&cKod gönderilemedi."); break;
                }
            });
        });
    }
    private final Map<UUID, S> verifying = new ConcurrentHashMap<>();
    private void promptEmailCode(Player p, S s) {
        if (!useDialog(p)) return;
        try { DialogUi.code(p, "E-postanı onayla", "E-postana gelen 6 haneli kodu gir.", code -> verifyLater(p, s, code), () -> startEmail(p, s, lastMail.getOrDefault(p.getUniqueId(), ""))); } catch (Throwable t) { dialogs = false; }
    }
    private final Map<UUID, String> lastMail = new ConcurrentHashMap<>();
    private void verifyLater(Player p, S s, String code) {
        final String fc = code == null ? "" : code.replaceAll("\\s", "");
        async(() -> {
            JsonObject b = o("mc.email.verify", s); b.addProperty("code", fc);
            JsonObject r = api.post(b);
            sync(() -> {
                if (!p.isOnline()) return;
                String st = r == null ? "fail" : r.get("status").getAsString();
                if ("ok".equals(st)) { verifying.remove(p.getUniqueId()); say(p, "&aE-postan onaylandı! Sitede 2 adımlı doğrulamayı açabilirsin: &f" + site); }
                else { say(p, "&cKod hatalı ya da süresi doldu."); promptEmailCode(p, s); }
            });
        });
    }

    // ---------------- komutlar ----------------
    @Override
    public boolean onCommand(CommandSender sender, Command cmd, String label, String[] a) {
        if (!(sender instanceof Player p)) return true;
        S s = pending.get(p.getUniqueId());
        String n = cmd.getName();
        if (n.equals("login")) {
            if (s == null) { say(p, "&eZaten giriş yaptın."); return true; }
            if (s.st == St.LOADING) { say(p, "&eBir saniye, hesabın kontrol ediliyor."); return true; }
            if (s.st != St.LOGIN) { if (s.st == St.REGISTER) promptRegister(p, s, ""); return true; }
            if (a.length < 1) { promptLogin(p, s, ""); return true; }
            doLogin(p, s, a[0]); return true;
        }
        if (n.equals("register")) {
            if (s == null) { say(p, "&eZaten giriş yaptın."); return true; }
            if (s.st == St.LOADING) { say(p, "&eBir saniye, hesabın kontrol ediliyor."); return true; }
            if (s.st != St.REGISTER) { if (s.st == St.LOGIN) promptLogin(p, s, "&eBu hesap zaten kayıtlı."); return true; }
            if (a.length < 2) { promptRegister(p, s, ""); return true; }
            boolean skip = a.length >= 3 && a[2].equalsIgnoreCase("devam");
            doRegister(p, s, a[0], a[1], skip || a.length < 3 ? "" : a[2], skip); return true;
        }
        if (n.equals("kod")) {
            if (a.length < 1) { say(p, "&eKullanım: /kod <kod>"); return true; }
            if (s != null && (s.st == St.TWOFA || s.st == St.EMAIL_CODE)) { doCode(p, s, a[0]); return true; }
            S v = verifying.get(p.getUniqueId());
            if (s == null && v != null) { verifyLater(p, v, a[0]); return true; }
            say(p, "&eŞu an girilecek bir kod yok."); return true;
        }
        if (n.equals("eposta")) {
            if (s != null) { say(p, "&eÖnce giriş yapmalısın."); return true; }
            if (a.length < 1) { say(p, "&eKullanım: /eposta <adres>"); return true; }
            lastMail.put(p.getUniqueId(), a[0]);
            S fresh = new S(p.getName().toLowerCase(), p.getAddress().getAddress().getHostAddress());
            startEmail(p, fresh, a[0]); return true;
        }
        return true;
    }

    // ---------------- kısıtlamalar (giriş yapana kadar) ----------------
    private boolean locked(Player p) { return pending.containsKey(p.getUniqueId()); }

    @EventHandler public void onQuit(PlayerQuitEvent e) {
        S s = pending.remove(e.getPlayer().getUniqueId());
        if (s != null && s.timeout != null) s.timeout.cancel();
        verifying.remove(e.getPlayer().getUniqueId()); lastMail.remove(e.getPlayer().getUniqueId());
        e.getPlayer().setInvulnerable(false);
    }
    @EventHandler(ignoreCancelled = true) public void onMove(PlayerMoveEvent e) {
        if (!locked(e.getPlayer())) return;
        Location f = e.getFrom(), t = e.getTo();
        if (t != null && (f.getX() != t.getX() || f.getY() != t.getY() || f.getZ() != t.getZ())) { Location k = f.clone(); k.setYaw(t.getYaw()); k.setPitch(t.getPitch()); e.setTo(k); }
    }
    @EventHandler public void onChat(AsyncPlayerChatEvent e) { if (locked(e.getPlayer())) { e.setCancelled(true); sync(() -> say(e.getPlayer(), "&cÖnce giriş yapmalısın.")); } }
    @EventHandler public void onCmd(PlayerCommandPreprocessEvent e) {
        if (!locked(e.getPlayer())) return;
        String m = e.getMessage().toLowerCase();
        int sp = m.indexOf(' '); String c0 = (sp < 0 ? m : m.substring(0, sp)).replaceFirst("^/", "");
        if (c0.contains(":")) c0 = c0.substring(c0.indexOf(':') + 1);
        if (List.of("login", "l", "giris", "register", "reg", "kayit", "kod", "code").contains(c0)) return;
        e.setCancelled(true);
    }
    @EventHandler public void onInteract(PlayerInteractEvent e) { if (locked(e.getPlayer())) e.setCancelled(true); }
    @EventHandler public void onInteractEnt(PlayerInteractEntityEvent e) { if (locked(e.getPlayer())) e.setCancelled(true); }
    @EventHandler public void onBreak(BlockBreakEvent e) { if (locked(e.getPlayer())) e.setCancelled(true); }
    @EventHandler public void onPlace(BlockPlaceEvent e) { if (locked(e.getPlayer())) e.setCancelled(true); }
    @EventHandler public void onDrop(PlayerDropItemEvent e) { if (locked(e.getPlayer())) e.setCancelled(true); }
    @EventHandler public void onSwap(PlayerSwapHandItemsEvent e) { if (locked(e.getPlayer())) e.setCancelled(true); }
    @EventHandler public void onPickup(EntityPickupItemEvent e) { if (e.getEntity() instanceof Player p && locked(p)) e.setCancelled(true); }
    @EventHandler public void onInvClick(InventoryClickEvent e) { if (e.getWhoClicked() instanceof Player p && locked(p)) e.setCancelled(true); }
    @EventHandler public void onInvOpen(InventoryOpenEvent e) { if (e.getPlayer() instanceof Player p && locked(p)) e.setCancelled(true); }
    @EventHandler public void onDamage(EntityDamageEvent e) { if (e.getEntity() instanceof Player p && locked(p)) e.setCancelled(true); }
}
