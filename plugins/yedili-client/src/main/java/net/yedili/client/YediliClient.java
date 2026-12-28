package net.yedili.client;

import com.mojang.blaze3d.platform.InputConstants;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import net.fabricmc.api.ClientModInitializer;
import net.fabricmc.fabric.api.client.event.lifecycle.v1.ClientTickEvents;
import net.fabricmc.fabric.api.client.keybinding.v1.KeyBindingHelper;
import net.fabricmc.fabric.api.client.rendering.v1.hud.HudElementRegistry;
import net.fabricmc.fabric.api.client.rendering.v1.hud.VanillaHudElements;
import net.minecraft.client.KeyMapping;
import net.minecraft.client.Minecraft;
import net.minecraft.client.gui.GuiGraphics;
import net.minecraft.resources.Identifier;
import org.lwjgl.glfw.GLFW;

public final class YediliClient implements ClientModInitializer {
    public static Config cfg;
    private static KeyMapping menuKey;
    private static KeyMapping zoomKey;
    private static boolean zooming = false;
    private static int savedFov = 70;

    @Override
    public void onInitializeClient() {
        cfg = Config.load();
        Cosmetics.init();
        KeyMapping.Category cat = KeyMapping.Category.register(Identifier.fromNamespaceAndPath("yediliclient", "main"));
        menuKey = KeyBindingHelper.registerKeyBinding(new KeyMapping("key.yediliclient.menu", InputConstants.Type.KEYSYM, GLFW.GLFW_KEY_RIGHT_SHIFT, cat));
        zoomKey = KeyBindingHelper.registerKeyBinding(new KeyMapping("key.yediliclient.zoom", InputConstants.Type.KEYSYM, GLFW.GLFW_KEY_C, cat));

        ClientTickEvents.END_CLIENT_TICK.register(YediliClient::tick);
        ClientTickEvents.END_CLIENT_TICK.register(Cosmetics::onTick);
        HudElementRegistry.attachElementBefore(VanillaHudElements.CHAT, Identifier.fromNamespaceAndPath("yediliclient", "hud"),
            (graphics, tickCounter) -> renderHud(graphics));
    }

    private static void tick(Minecraft mc) {
        while (menuKey.consumeClick()) {
            if (mc.screen == null) mc.setScreen(new SettingsScreen(null));
        }
        boolean down = zoomKey.isDown() && mc.screen == null;
        if (down && !zooming) {
            savedFov = mc.options.fov().get();
            zooming = true;
        }
        if (down) {
            if (mc.options.fov().get() != cfg.zoomFov) mc.options.fov().set(cfg.zoomFov);
        } else if (zooming) {
            mc.options.fov().set(savedFov);
            zooming = false;
        }
    }

    private static void renderHud(GuiGraphics g) {
        Minecraft mc = Minecraft.getInstance();
        if (mc.player == null || mc.options.hideGui) return;
        int y = 4;
        int color = 0xFFFFFFFF;
        if (cfg.showCoords) {
            String s = String.format("XYZ: %.1f / %.1f / %.1f", mc.player.getX(), mc.player.getY(), mc.player.getZ());
            g.drawString(mc.font, s, 4, y, color, true);
            y += 10;
        }
        if (cfg.showDirection) {
            g.drawString(mc.font, "Yön: " + mc.player.getDirection().getName(), 4, y, color, true);
            y += 10;
        }
        if (cfg.showFps) {
            g.drawString(mc.font, mc.getFps() + " FPS", 4, y, color, true);
            y += 10;
        }
        if (cfg.showClock) {
            g.drawString(mc.font, LocalTime.now().format(DateTimeFormatter.ofPattern("HH:mm")), 4, y, color, true);
        }
    }
}
