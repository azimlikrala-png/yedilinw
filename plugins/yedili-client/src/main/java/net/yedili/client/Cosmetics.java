package net.yedili.client;

import com.google.gson.Gson;
import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import java.io.InputStreamReader;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import net.minecraft.client.Minecraft;
import net.minecraft.client.player.AbstractClientPlayer;
import net.minecraft.core.particles.DustParticleOptions;
import net.minecraft.core.particles.ParticleOptions;
import net.minecraft.core.particles.ParticleType;
import net.minecraft.core.registries.BuiltInRegistries;
import net.minecraft.resources.Identifier;
import net.minecraft.world.phys.Vec3;

/**
 * Kozmetik eşyaları parçacık efekti olarak çizer. Eşya listesi cosmetics.json içindedir (siteyle aynı).
 * Oyuncuların taktığı eşyalar siteden alınır; modu kullanan herkes birbirinin efektini görür.
 */
public final class Cosmetics {
    private static final String API = "https://yedili-network.vercel.app/api/launcher";
    private static final HttpClient HTTP = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(5)).build();

    private record Item(String id, String slot, String shape, ParticleOptions particle) { }

    private static final Map<String, Item> ITEMS = new HashMap<>();
    /** oyuncu adı (küçük harf) -> takılı eşyalar */
    private static final Map<String, List<Item>> EQUIPPED = new ConcurrentHashMap<>();
    private static volatile boolean fetching = false;
    private static int tick = 0;

    private Cosmetics() { }

    public static void init() {
        try (var in = Cosmetics.class.getResourceAsStream("/cosmetics.json")) {
            if (in == null) return;
            JsonArray arr = JsonParser.parseReader(new InputStreamReader(in, StandardCharsets.UTF_8)).getAsJsonArray();
            for (JsonElement e : arr) {
                JsonObject o = e.getAsJsonObject();
                ParticleOptions p = parseParticle(o.get("particle").getAsString());
                if (p == null) continue;
                ITEMS.put(o.get("id").getAsString(), new Item(o.get("id").getAsString(), o.get("slot").getAsString(), o.get("shape").getAsString(), p));
            }
        } catch (Exception ignored) { }
    }

    private static ParticleOptions parseParticle(String s) {
        if (s.startsWith("dust:")) {
            return new DustParticleOptions(Integer.parseInt(s.substring(5), 16), 1.0f);
        }
        ParticleType<?> t = BuiltInRegistries.PARTICLE_TYPE.getValue(Identifier.parse(s));
        return t instanceof ParticleOptions po ? po : null;
    }

    public static void onTick(Minecraft mc) {
        if (mc.level == null || mc.player == null) { EQUIPPED.clear(); return; }
        tick++;
        if (tick % 300 == 1) fetch(mc);
        if (tick % 2 != 0) return;
        for (AbstractClientPlayer p : mc.level.players()) {
            List<Item> list = EQUIPPED.get(p.getGameProfile().name().toLowerCase(Locale.ROOT));
            if (list == null || list.isEmpty() || p.isInvisible() || p.isSpectator()) continue;
            if (p == mc.player && mc.options.getCameraType().isFirstPerson()) continue;
            if (mc.player.distanceToSqr(p) > 48 * 48) continue;
            for (Item it : list) draw(mc, p, it);
        }
    }

    private static void fetch(Minecraft mc) {
        if (fetching) return;
        StringBuilder names = new StringBuilder();
        for (AbstractClientPlayer p : mc.level.players()) {
            String n = p.getGameProfile().name();
            if (!n.matches("[A-Za-z0-9_]{3,16}")) continue;
            if (names.length() > 0) names.append(',');
            names.append('"').append(n).append('"');
            if (names.length() > 1500) break;
        }
        if (names.length() == 0) return;
        fetching = true;
        HttpRequest req = HttpRequest.newBuilder(URI.create(API)).timeout(Duration.ofSeconds(8))
            .header("Content-Type", "application/json")
            .POST(HttpRequest.BodyPublishers.ofString("{\"action\":\"cos.equipped\",\"names\":[" + names + "]}")).build();
        HTTP.sendAsync(req, HttpResponse.BodyHandlers.ofString()).whenComplete((r, err) -> {
            fetching = false;
            if (err != null || r.statusCode() != 200) return;
            try {
                JsonObject players = JsonParser.parseString(r.body()).getAsJsonObject().getAsJsonObject("players");
                Map<String, List<Item>> next = new HashMap<>();
                for (var en : players.entrySet()) {
                    List<Item> l = new ArrayList<>();
                    for (var slot : en.getValue().getAsJsonObject().entrySet()) {
                        Item it = ITEMS.get(slot.getValue().getAsString());
                        if (it != null) l.add(it);
                    }
                    next.put(en.getKey(), l);
                }
                EQUIPPED.clear();
                EQUIPPED.putAll(next);
            } catch (Exception ignored) { }
        });
    }

    // ---------- şekiller ----------
    private static void add(Minecraft mc, ParticleOptions p, double x, double y, double z, double vx, double vy, double vz) {
        mc.level.addParticle(p, x, y, z, vx, vy, vz);
    }

    private static void draw(Minecraft mc, AbstractClientPlayer pl, Item it) {
        ParticleOptions p = it.particle();
        double x = pl.getX(), y = pl.getY(), z = pl.getZ();
        double h = pl.getBbHeight();
        double t = (pl.tickCount + mc.getDeltaTracker().getGameTimeDeltaPartialTick(false)) * 0.15;
        double yaw = Math.toRadians(pl.yBodyRot);
        var rnd = mc.level.getRandom();
        switch (it.shape()) {
            case "halo" -> {
                for (int i = 0; i < 3; i++) {
                    double a = t * 2 + i * (Math.PI * 2 / 3);
                    add(mc, p, x + Math.cos(a) * 0.38, y + h + 0.3, z + Math.sin(a) * 0.38, 0, 0, 0);
                }
            }
            case "crown" -> {
                for (int i = 0; i < 5; i++) {
                    double a = i * (Math.PI * 2 / 5) + t * 0.3;
                    double up = (i % 2 == 0) ? 0.32 : 0.15;
                    add(mc, p, x + Math.cos(a) * 0.3, y + h + up, z + Math.sin(a) * 0.3, 0, 0, 0);
                }
            }
            case "cloud" -> {
                for (int i = 0; i < 2; i++) {
                    add(mc, p, x + (rnd.nextDouble() - 0.5) * 0.9, y + h + 0.7, z + (rnd.nextDouble() - 0.5) * 0.9, 0, -0.05, 0);
                }
            }
            case "wings" -> {
                double bx = -Math.sin(yaw) * 0, bz = 0;
                double backX = Math.sin(yaw), backZ = -Math.cos(yaw); // gövdenin arkası
                double sideX = Math.cos(yaw), sideZ = Math.sin(yaw);
                double flap = Math.sin(t * 1.5) * 0.12;
                for (int side = -1; side <= 1; side += 2) {
                    for (int k = 1; k <= 4; k++) {
                        double f = k * 0.28;
                        double wy = y + h * 0.75 + Math.sin(f * 2.2) * 0.35 + flap * k;
                        add(mc, p, x + backX * (0.28 + f * 0.35) + sideX * side * (0.2 + f), wy, z + backZ * (0.28 + f * 0.35) + sideZ * side * (0.2 + f), 0, 0, 0);
                    }
                }
            }
            case "trail" -> {
                Vec3 v = pl.getDeltaMovement();
                if (v.x * v.x + v.z * v.z > 0.0009) {
                    for (int i = 0; i < 2; i++) add(mc, p, x + (rnd.nextDouble() - 0.5) * 0.4, y + 0.1, z + (rnd.nextDouble() - 0.5) * 0.4, 0, 0.01, 0);
                }
            }
            case "ring" -> {
                for (int i = 0; i < 3; i++) {
                    double a = -t * 2 + i * (Math.PI * 2 / 3);
                    add(mc, p, x + Math.cos(a) * 0.65, y + 0.08, z + Math.sin(a) * 0.65, 0, 0, 0);
                }
            }
            case "aura" -> {
                for (int i = 0; i < 2; i++) {
                    double a = rnd.nextDouble() * Math.PI * 2;
                    add(mc, p, x + Math.cos(a) * 0.55, y + rnd.nextDouble() * h, z + Math.sin(a) * 0.55, 0, 0.02, 0);
                }
            }
            case "orbit" -> {
                for (int i = 0; i < 3; i++) {
                    double a = t * 1.6 + i * (Math.PI * 2 / 3);
                    add(mc, p, x + Math.cos(a) * 0.85, y + h * 0.55 + Math.sin(t + i) * 0.25, z + Math.sin(a) * 0.85, 0, 0, 0);
                }
            }
            case "helix" -> {
                for (int i = 0; i < 2; i++) {
                    double a = t * 2 + i * Math.PI;
                    double hy = ((t * 0.4) % 1.0) * h;
                    add(mc, p, x + Math.cos(a) * 0.5, y + hy, z + Math.sin(a) * 0.5, 0, 0, 0);
                }
            }
            case "shoulder" -> {
                double sideX = Math.cos(yaw), sideZ = Math.sin(yaw);
                for (int side = -1; side <= 1; side += 2) {
                    add(mc, p, x + sideX * side * 0.4 + (rnd.nextDouble() - 0.5) * 0.15, y + h * 0.85 + rnd.nextDouble() * 0.2, z + sideZ * side * 0.4 + (rnd.nextDouble() - 0.5) * 0.15, 0, 0.01, 0);
                }
            }
            default -> { }
        }
    }
}
