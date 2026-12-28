package net.yedili.client;

import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import net.fabricmc.loader.api.FabricLoader;

/** Ayarlar config/yediliclient.json dosyasında saklanır. */
public final class Config {
    private static final Gson GSON = new GsonBuilder().setPrettyPrinting().create();
    private static final Path FILE = FabricLoader.getInstance().getConfigDir().resolve("yediliclient.json");

    public boolean showCoords = true;
    public boolean showFps = true;
    public boolean showClock = false;
    public boolean showDirection = true;
    public int zoomFov = 30;

    public static Config load() {
        try {
            if (Files.exists(FILE)) {
                Config c = GSON.fromJson(Files.readString(FILE), Config.class);
                if (c != null) return c;
            }
        } catch (Exception ignored) { }
        return new Config();
    }

    public void save() {
        try { Files.writeString(FILE, GSON.toJson(this)); } catch (IOException ignored) { }
    }
}
