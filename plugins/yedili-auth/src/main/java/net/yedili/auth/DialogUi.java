package net.yedili.auth;

import io.papermc.paper.dialog.Dialog;
import io.papermc.paper.registry.data.dialog.ActionButton;
import io.papermc.paper.registry.data.dialog.DialogBase;
import io.papermc.paper.registry.data.dialog.action.DialogAction;
import io.papermc.paper.registry.data.dialog.body.DialogBody;
import io.papermc.paper.registry.data.dialog.input.DialogInput;
import io.papermc.paper.registry.data.dialog.type.DialogType;
import java.time.Duration;
import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;
import net.kyori.adventure.text.Component;
import net.kyori.adventure.text.event.ClickCallback;
import net.kyori.adventure.text.format.NamedTextColor;
import org.bukkit.entity.Player;

/**
 * Paper 1.21.7+ diyalog ekranları. Bu sınıf sadece try/catch içinden kullanılır:
 * sunucu eskiyse sınıf yüklenemez ve oyuncu sohbet komutlarına yönlendirilir.
 */
final class DialogUi {
    private DialogUi() { }

    private static final ClickCallback.Options OPTS = ClickCallback.Options.builder().uses(ClickCallback.UNLIMITED_USES).lifetime(Duration.ofMinutes(10)).build();

    private static ActionButton button(String label, NamedTextColor color, Consumer<io.papermc.paper.dialog.DialogResponseView> fn) {
        return ActionButton.create(Component.text(label, color), null, 150, DialogAction.customClick((view, audience) -> fn.accept(view), OPTS));
    }

    private static Dialog make(String title, List<String> lines, List<DialogInput> inputs, ActionButton yes, ActionButton no) {
        List<DialogBody> body = new ArrayList<>();
        for (String l : lines) body.add(DialogBody.plainMessage(Component.text(l), 260));
        DialogBase base = DialogBase.builder(Component.text(title)).canCloseWithEscape(false).body(body).inputs(inputs).build();
        return Dialog.create(b -> b.empty().base(base).type(DialogType.confirmation(yes, no)));
    }

    private static DialogInput in(String key, String label, int max) {
        return DialogInput.text(key, Component.text(label)).maxLength(max).build();
    }

    static void login(Player p, String info, Consumer<String> submit, Runnable cancel) {
        Dialog d = make("Giriş yap", List.of(info), List.of(in("pw", "Şifre", 64)),
            button("Giriş yap", NamedTextColor.GREEN, v -> submit.accept(v.getText("pw"))),
            button("İptal", NamedTextColor.RED, v -> cancel.run()));
        p.showDialog(d);
    }

    static void register(Player p, String info, Consumer<String[]> submit, Runnable cancel) {
        Dialog d = make("Kayıt ol", List.of(info), List.of(in("pw", "Şifre (5-30 karakter)", 30), in("pw2", "Şifre tekrar", 30), in("mail", "E-posta (isteğe bağlı)", 100)),
            button("Kayıt ol", NamedTextColor.GREEN, v -> submit.accept(new String[] { v.getText("pw"), v.getText("pw2"), v.getText("mail") })),
            button("İptal", NamedTextColor.RED, v -> cancel.run()));
        p.showDialog(d);
    }

    static void code(Player p, String title, String info, Consumer<String> submit, Runnable resend) {
        Dialog d = make(title, List.of(info), List.of(in("code", "Kod", 8)),
            button("Onayla", NamedTextColor.GREEN, v -> submit.accept(v.getText("code"))),
            button("Kodu tekrar gönder", NamedTextColor.YELLOW, v -> resend.run()));
        p.showDialog(d);
    }

    static void email(Player p, String info, Consumer<String> submit, Runnable later) {
        Dialog d = make("E-posta ekle", List.of(info), List.of(in("mail", "E-posta", 100)),
            button("Kod gönder", NamedTextColor.GREEN, v -> submit.accept(v.getText("mail"))),
            button("Şimdi değil", NamedTextColor.GRAY, v -> later.run()));
        p.showDialog(d);
    }

    /** yes = birincil buton, no = ikincil buton */
    static void choice(Player p, String title, List<String> lines, String yesLabel, Runnable yes, String noLabel, Runnable no) {
        Dialog d = make(title, lines, List.of(), button(yesLabel, NamedTextColor.GREEN, v -> yes.run()), button(noLabel, NamedTextColor.YELLOW, v -> no.run()));
        p.showDialog(d);
    }
}
