package net.yedili.autologin;

import java.lang.reflect.Method;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.logging.Level;
import java.util.regex.Pattern;

import org.bukkit.Bukkit;
import org.bukkit.ChatColor;
import org.bukkit.entity.Player;
import org.bukkit.event.EventHandler;
import org.bukkit.event.Listener;
import org.bukkit.event.player.PlayerJoinEvent;
import org.bukkit.plugin.java.JavaPlugin;

/**
 * Oyuncu Yedili Launcher'dan girdiyse (site, o IP'den son 2 dakikada alınmış tek kullanımlık bir bilet gösteriyorsa)
 * AuthMe'de otomatik giriş yaptırır. Aynı ismi başka biri kullanırsa bilet olmaz, normal /login istenir.
 */
public final class AutoLogin extends JavaPlugin implements Listener {
    private static final Pattern NAME = Pattern.compile("^[A-Za-z0-9_]{3,16}$");
    private HttpClient http;
    private Object authMe;
    private Method forceLogin;
    private Method isAuthenticated;

    @Override
    public void onEnable() {
        saveDefaultConfig();
        http = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(5)).build();
        try {
            Class<?> api = Class.forName("fr.xephi.authme.api.v3.AuthMeApi");
            authMe = api.getMethod("getInstance").invoke(null);
            forceLogin = api.getMethod("forceLogin", Player.class);
            isAuthenticated = api.getMethod("isAuthenticated", Player.class);
            getServer().getPluginManager().registerEvents(this, this);
        } catch (Throwable t) {
            getLogger().info("AuthMe bulunamadı: otomatik giriş kapalı, sadece oyun süresi jetonu çalışır.");
        }
        if (getConfig().getString("secret", "").length() < 16) {
            getLogger().warning("config.yml içinde 'secret' boş. Eklenti çalışmaz.");
            return;
        }
        if (getConfig().getBoolean("playtime", true)) {
            // Her dakika çevrimiçi oyuncu adlarını siteye gönder (launcher açık olanlara +5 jeton)
            Bukkit.getScheduler().runTaskTimer(this, this::tick, 1200L, 1200L);
        }
    }

    @EventHandler
    public void onJoin(PlayerJoinEvent e) {
        final Player p = e.getPlayer();
        if (!NAME.matcher(p.getName()).matches() || p.getAddress() == null) return; // Bedrock (noktalı) adlar launcher kullanamaz
        final String secret = getConfig().getString("secret", "");
        if (secret.length() < 16) return;
        final String ip = p.getAddress().getAddress().getHostAddress();
        final String body = "{\"action\":\"join.check\",\"secret\":\"" + esc(secret) + "\",\"name\":\"" + esc(p.getName()) + "\",\"ip\":\"" + esc(ip) + "\"}";
        final HttpRequest req = HttpRequest.newBuilder(URI.create(getConfig().getString("api-url")))
                .timeout(Duration.ofSeconds(8)).header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(body)).build();
        Bukkit.getScheduler().runTaskAsynchronously(this, () -> {
            try {
                HttpResponse<String> r = http.send(req, HttpResponse.BodyHandlers.ofString());
                if (r.statusCode() != 200 || !r.body().replace(" ", "").contains("\"allow\":true")) return;
                Bukkit.getScheduler().runTask(this, () -> {
                    if (!p.isOnline()) return;
                    try {
                        if ((Boolean) isAuthenticated.invoke(authMe, p)) return;
                        forceLogin.invoke(authMe, p);
                        String m = getConfig().getString("message", "");
                        if (!m.isEmpty()) p.sendMessage(ChatColor.translateAlternateColorCodes('&', m));
                    } catch (Throwable t) {
                        getLogger().log(Level.WARNING, "Otomatik giriş yapılamadı: " + p.getName(), t);
                    }
                });
            } catch (Exception ex) {
                getLogger().log(Level.WARNING, "Site ile konuşulamadı, normal giriş istenecek: " + ex.getMessage());
            }
        });
    }

    private void tick() {
        StringBuilder names = new StringBuilder();
        for (Player p : Bukkit.getOnlinePlayers()) {
            if (!NAME.matcher(p.getName()).matches()) continue;
            if (names.length() > 0) names.append(',');
            names.append('"').append(esc(p.getName())).append('"');
        }
        if (names.length() == 0) return;
        final String body = "{\"action\":\"play.tick\",\"secret\":\"" + esc(getConfig().getString("secret", "")) + "\",\"names\":[" + names + "]}";
        final HttpRequest req = HttpRequest.newBuilder(URI.create(getConfig().getString("api-url")))
                .timeout(Duration.ofSeconds(8)).header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(body)).build();
        Bukkit.getScheduler().runTaskAsynchronously(this, () -> {
            try { http.send(req, HttpResponse.BodyHandlers.discarding()); }
            catch (Exception ex) { getLogger().log(Level.FINE, "Oyun süresi bildirilemedi: " + ex.getMessage()); }
        });
    }

    private static String esc(String s) {
        return s.replace("\\", "\\\\").replace("\"", "\\\"");
    }
}
