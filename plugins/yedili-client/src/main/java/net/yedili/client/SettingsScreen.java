package net.yedili.client;

import java.util.function.BooleanSupplier;
import java.util.function.Consumer;
import net.minecraft.client.CloudStatus;
import net.minecraft.client.Minecraft;
import net.minecraft.client.gui.GuiGraphics;
import net.minecraft.client.gui.components.AbstractSliderButton;
import net.minecraft.client.gui.components.Button;
import net.minecraft.client.gui.screens.Screen;
import net.minecraft.network.chat.Component;

/** YediliClient ayar ekranı (Sağ Shift ile açılır). */
public final class SettingsScreen extends Screen {
    private final Screen parent;

    public SettingsScreen(Screen parent) {
        super(Component.literal("YediliClient Ayarları"));
        this.parent = parent;
    }

    private static Component onOff(String label, boolean v) {
        return Component.literal(label + ": " + (v ? "AÇIK" : "KAPALI"));
    }

    private Button toggle(int x, int y, String label, BooleanSupplier get, Consumer<Boolean> set) {
        return Button.builder(onOff(label, get.getAsBoolean()), b -> {
            set.accept(!get.getAsBoolean());
            b.setMessage(onOff(label, get.getAsBoolean()));
            YediliClient.cfg.save();
            Minecraft.getInstance().options.save();
        }).bounds(x, y, 150, 20).build();
    }

    private static final class IntSlider extends AbstractSliderButton {
        private final String label;
        private final int min, max;
        private final Consumer<Integer> set;

        IntSlider(int x, int y, String label, int min, int max, int current, Consumer<Integer> set) {
            super(x, y, 150, 20, Component.empty(), (double) (current - min) / (max - min));
            this.label = label; this.min = min; this.max = max; this.set = set;
            updateMessage();
        }

        private int val() { return min + (int) Math.round(this.value * (max - min)); }

        @Override protected void updateMessage() { setMessage(Component.literal(label + ": " + val())); }

        @Override protected void applyValue() {
            set.accept(val());
            YediliClient.cfg.save();
            Minecraft.getInstance().options.save();
        }
    }

    @Override
    protected void init() {
        Minecraft mc = Minecraft.getInstance();
        Config c = YediliClient.cfg;
        int lx = this.width / 2 - 155, rx = this.width / 2 + 5;
        int y = 40, step = 24;

        addRenderableWidget(toggle(lx, y, "Koordinat", () -> c.showCoords, v -> c.showCoords = v));
        addRenderableWidget(toggle(rx, y, "FPS göstergesi", () -> c.showFps, v -> c.showFps = v));
        y += step;
        addRenderableWidget(toggle(lx, y, "Yön", () -> c.showDirection, v -> c.showDirection = v));
        addRenderableWidget(toggle(rx, y, "Saat", () -> c.showClock, v -> c.showClock = v));
        y += step;
        addRenderableWidget(new IntSlider(lx, y, "FOV", 30, 110, mc.options.fov().get(), v -> mc.options.fov().set(v)));
        addRenderableWidget(new IntSlider(rx, y, "Zoom FOV", 10, 60, c.zoomFov, v -> c.zoomFov = v));
        y += step;
        addRenderableWidget(new IntSlider(lx, y, "Render mesafesi", 2, 32, mc.options.renderDistance().get(), v -> mc.options.renderDistance().set(v)));
        addRenderableWidget(new IntSlider(rx, y, "Maks FPS (260 = sınırsız)", 30, 260, mc.options.framerateLimit().get(), v -> mc.options.framerateLimit().set(v)));
        y += step;
        addRenderableWidget(toggle(lx, y, "VSync", () -> mc.options.enableVsync().get(), v -> mc.options.enableVsync().set(v)));
        addRenderableWidget(toggle(rx, y, "Yürürken sallanma", () -> mc.options.bobView().get(), v -> mc.options.bobView().set(v)));
        y += step;
        addRenderableWidget(toggle(lx, y, "Bulutlar", () -> mc.options.cloudStatus().get() != CloudStatus.OFF,
            v -> mc.options.cloudStatus().set(v ? CloudStatus.FANCY : CloudStatus.OFF)));
        addRenderableWidget(toggle(rx, y, "Sürekli koşma (toggle sprint)", () -> mc.options.toggleSprint().get(), v -> mc.options.toggleSprint().set(v)));
        y += step;
        addRenderableWidget(toggle(lx, y, "Kamera sallanması (hasar)", () -> mc.options.damageTiltStrength().get() > 0.0, v -> mc.options.damageTiltStrength().set(v ? 1.0 : 0.0)));
        addRenderableWidget(toggle(rx, y, "Ekran efekti sallanması", () -> mc.options.screenEffectScale().get() > 0.0, v -> mc.options.screenEffectScale().set(v ? 1.0 : 0.0)));

        addRenderableWidget(Button.builder(Component.literal("Bitti"), b -> onClose()).bounds(this.width / 2 - 100, this.height - 32, 200, 20).build());
    }

    @Override
    public void render(GuiGraphics g, int mouseX, int mouseY, float delta) {
        super.render(g, mouseX, mouseY, delta);
        g.drawCenteredString(this.font, this.title, this.width / 2, 16, 0xFF7FD6FF);
    }

    @Override
    public void onClose() {
        Minecraft.getInstance().setScreen(parent);
    }
}
