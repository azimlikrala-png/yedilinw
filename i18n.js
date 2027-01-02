/* Yedili Network - çeviriler.
   Yeni dil/metin eklemek için bu dosyayı düzenle. Eksik bir anahtar olursa İngilizce, o da yoksa Türkçe gösterilir. */
var LANGS = [
  ["tr", "Türkçe"], ["en-GB", "English (British)"], ["en-US", "English (American)"], ["fr", "Français"], ["de", "Deutsch"],
  ["az", "Azərbaycanca"], ["ru", "Русский"], ["ro", "Română"], ["hi", "हिन्दी"], ["ar", "العربية"]
];

var T = {};
var Q = {};

/* ================= TÜRKÇE ================= */
T["tr"] = {
  home: "Ana Sayfa", staff: "Yetkililer", support: "Destek Talebi", apply: "Yetkili Başvuru", panel: "Yetkili Paneli",
  lead: "Java ve Bedrock oyuncuları birlikte aynı sunucuda oynayabilir. Aşağıdaki bilgilerle hemen bağlan.", version: "Sürüm", howTo: "Nasıl Bağlanılır?",
  address: "Adres", port: "Port", copy: "Adresi Kopyala", copied: "Kopyalandı!",
  dcTitle: "Discord Topluluğumuz", dcText: "Discord sunucumuza katıl, duyuruları kaçırma ve diğer oyuncularla tanış.", dcBtn: "Discord'a Katıl",
  staffTitle: "Yetkililer", roleFounder: "KURUCU", roleAdmin: "ADMİN", roleDev: "GELİŞTİRİCİ",
  bell: "Duyurular", noUpdates: "Henüz duyuru yok.", themeDark: "Koyu tema", themeLight: "Açık tema", langLabel: "Dil",
  login: "Giriş Yap", register: "Kayıt Ol", username: "Kullanıcı adı", password: "Şifre", password2: "Şifre tekrar",
  hintUser: "4-16 karakter; harf, rakam ve _ . Bedrock oyuncuları başa tek nokta (.) koyabilir.",
  hintPass: "Şifre en az 8 karakter olmalı. Oyundaki /login şifren de bu olacak.",
  needLogin: "Bu bölümü kullanmak için oyundaki hesabınla giriş yap veya kayıt ol.",
  wait: "Bekle...", logout: "Çıkış Yap", changePw: "Şifre Değiştir", current: "Mevcut şifre", newPw: "Yeni şifre", newPw2: "Yeni şifre tekrar",
  update: "Şifreyi Güncelle", cancel: "Vazgeç", ok: "Tamam", pwDone: "Şifren değiştirildi. Oyunda yeni şifrenle giriş yapabilirsin.",
  e_bad_creds: "Kullanıcı adı veya şifre hatalı", e_taken: "Bu kullanıcı adı alınmış",
  e_bad_user: "Kullanıcı adı 4-16 karakter olmalı; harf, rakam ve _ kullanılabilir (Bedrock için başta tek nokta)",
  e_short_pw: "Şifre en az 8 karakter olmalı", e_mismatch: "Şifreler eşleşmiyor", e_rate: "Çok fazla deneme yaptın, biraz bekle",
  e_generic: "Bir hata oluştu, tekrar dene", e_bad_current: "Mevcut şifre hatalı", e_closed: "Bu talep kapalı",
  e_too_many_open: "En fazla 3 açık talebin olabilir", e_already: "Bu rol için son 7 günde zaten başvurdun",
  e_bad_input: "Lütfen tüm alanları doğru doldur", e_upload: "Dosya yüklenemedi, tekrar dene",
  e_toobig: "Dosya çok büyük (en fazla 50 MB)", e_type: "Sadece fotoğraf ve video yüklenebilir", e_count: "En fazla 5 dosya ekleyebilirsin",
  newTicket: "Yeni Talep Aç", myTickets: "Taleplerim", noTickets: "Henüz talebin yok.", category: "Konu", description: "Açıklama",
  descHint: "Sorununu ayrıntılı anlat...", files: "Dosya ekle (fotoğraf / video)", filesHint: "En fazla 5 dosya, her biri en fazla 50 MB.",
  send: "Gönder", statusOpen: "Açık", statusClosed: "Kapalı", closedExpired: "24 saat doldu, talep otomatik kapandı.", closedManual: "Talep kapatıldı.",
  timeLeft: "Kalan süre", closeTicket: "Talebi Kapat", reply: "Yanıtla", replyHint: "Yanıtını yaz...", closedNote: "Bu talep kapalı, yanıt yazılamaz.",
  back: "Geri", staffTag: "Yetkili", uploading: "Yükleniyor...", refresh: "Yenile", ticketNo: "Talep",
  ticketSent: "Talebin açıldı. Bir yetkili en kısa sürede yanıt verecek.",
  catAccount: "Hesap / giriş sorunu", catReport: "Oyuncu şikayeti", catBug: "Hata bildirimi", catBan: "Ceza / ban itirazı", catSuggest: "Öneri", catOther: "Diğer",
  chooseRole: "Başvurmak istediğin yetkiyi seç", roleRehber: "Rehber", roleMod: "Moderatör", roleAsistan: "Asistan", qCount: "soru",
  sendApp: "Başvuruyu Gönder", appSent: "Başvurun alındı. Yetkililer inceleyecek.", optionalTag: "(isteğe bağlı)", requiredFill: "Lütfen tüm zorunlu soruları yanıtla"
};
Q["tr"] = {
  name: "İsmin nedir? (Opsiyonel)", age: "Kaç yaşındasın?", mc: "Minecraft kullanıcı adın nedir?", discord: "Discord kullanıcı adın nedir?",
  hours: "Günde kaç saat aktif olabilirsin?", prior: "Daha önce herhangi bir Minecraft sunucusunda yetkili olarak görev yaptın mı?",
  fight: "Sunucuda iki oyuncunun kavga ettiğini görürsen nasıl müdahale edersin?",
  staffargue: "Üst yetkililer arasında bir tartışma veya kavga yaşanırsa nasıl davranırsın?",
  ah: "SMP sunucumuzdaki /ah komutunu sunucuya yeni katılan bir oyuncuya nasıl tanıtırsın?",
  tier: "Tier sistemini sunucuya yeni katılan bir oyuncuya nasıl açıklarsın?",
  welcome: "Sunucumuza yeni katılan oyuncuları nasıl karşılarsın?",
  intro: "Yeni katılan bir oyuncu senden sunucuyu tanıtmanı isterse sunucumuzu nasıl anlatırsın?",
  argue: "İki oyuncu arasında tartışma çıkarsa nasıl müdahale edersin?",
  cheat_see: "Bir oyuncunun hile kullandığını görürsen ne yaparsın?",
  cheat_suspect: "Bir oyuncunun hile kullandığından şüphelenirsen ne yaparsın?",
  insult: "Bir oyuncu sana hakaret ederse nasıl davranırsın?",
  staffviolate: "Bir yetkilinin kuralları ihlal ettiğini görürsen ne yaparsın?",
  contribute: "Yetkili olduğunda sunucuya ne gibi katkılar sağlayabilirsin?",
  friend: "Yakın arkadaşın ya da herhangi biri sunucuda kural ihlali yaptığını görürsen nasıl davranırsın?",
  unfair: "Bir oyuncunun haksız yere cezalandırıldığını düşünürsen nasıl bir yol izlersin?",
  info: "Bir oyuncu sunucu hakkında bilgi almak isterse nasıl yardımcı olursun?",
  unknown: "Bir oyuncu sana bilmediğin bir soru sorarsa ne yaparsın?",
  rules: "Bir oyuncu kuralları bilmiyorsa ona nasıl açıklarsın?",
  harass: "Bir oyuncunun başka bir oyuncuyu rahatsız ettiğini görürsen ne yaparsın?",
  nomod: "Bir moderatörün olmadığı sırada ciddi bir sorun çıkarsa nasıl hareket edersin?",
  abuse: "Yetkilerini kötüye kullanmamak için nelere dikkat edersin?",
  team: "Ekip arkadaşlarınla anlaşmazlık yaşarsan nasıl çözersin?",
  ideas: "Sunucumuzun gelişmesi için ne gibi fikirlerin var?",
  why_role_rehber: "Neden Rehber olmak istiyorsun?", why_role_moderator: "Neden moderatör olmak istiyorsun?", why_role_asistan: "Neden Asistan olmak istiyorsun?",
  why_choose_rehber: "Neden seni Rehber olarak seçmeliyiz?", why_choose_moderator: "Neden seni moderatör olarak seçmeliyiz?", why_choose_asistan: "Neden seni Asistan olarak seçmeliyiz?"
};

/* ================= ENGLISH ================= */
T["en-GB"] = {
  home: "Home", staff: "Staff", support: "Support Ticket", apply: "Staff Application", panel: "Staff Panel",
  lead: "Java and Bedrock players can play together on the same server. Connect with the details below.", version: "Version", howTo: "How to Connect",
  address: "Address", port: "Port", copy: "Copy Address", copied: "Copied!",
  dcTitle: "Our Discord Community", dcText: "Join our Discord server, never miss an announcement and meet other players.", dcBtn: "Join Discord",
  staffTitle: "Staff", roleFounder: "FOUNDER", roleAdmin: "ADMIN", roleDev: "DEVELOPER",
  bell: "Announcements", noUpdates: "No announcements yet.", themeDark: "Dark theme", themeLight: "Light theme", langLabel: "Language",
  login: "Log In", register: "Sign Up", username: "Username", password: "Password", password2: "Repeat password",
  hintUser: "4-16 characters; letters, numbers and _ . Bedrock players may start with a single dot (.).",
  hintPass: "Password must be at least 8 characters. It will also be your in-game /login password.",
  needLogin: "Log in or sign up with your in-game account to use this section.",
  wait: "Please wait...", logout: "Log Out", changePw: "Change Password", current: "Current password", newPw: "New password", newPw2: "Repeat new password",
  update: "Update Password", cancel: "Cancel", ok: "OK", pwDone: "Your password has been changed. You can log in with it in-game.",
  e_bad_creds: "Wrong username or password", e_taken: "This username is already taken",
  e_bad_user: "Username must be 4-16 characters; letters, numbers and _ (a single leading dot for Bedrock)",
  e_short_pw: "Password must be at least 8 characters", e_mismatch: "Passwords do not match", e_rate: "Too many attempts, please wait a bit",
  e_generic: "Something went wrong, please try again", e_bad_current: "Current password is wrong", e_closed: "This ticket is closed",
  e_too_many_open: "You can have at most 3 open tickets", e_already: "You already applied for this role in the last 7 days",
  e_bad_input: "Please fill in all fields correctly", e_upload: "File could not be uploaded, try again",
  e_toobig: "File is too large (max 50 MB)", e_type: "Only photos and videos can be uploaded", e_count: "You can attach at most 5 files",
  newTicket: "Open New Ticket", myTickets: "My Tickets", noTickets: "You have no tickets yet.", category: "Subject", description: "Description",
  descHint: "Describe your problem in detail...", files: "Attach files (photo / video)", filesHint: "Up to 5 files, 50 MB each.",
  send: "Send", statusOpen: "Open", statusClosed: "Closed", closedExpired: "24 hours passed, the ticket was closed automatically.", closedManual: "The ticket was closed.",
  timeLeft: "Time left", closeTicket: "Close Ticket", reply: "Reply", replyHint: "Write your reply...", closedNote: "This ticket is closed, replies are disabled.",
  back: "Back", staffTag: "Staff", uploading: "Uploading...", refresh: "Refresh", ticketNo: "Ticket",
  ticketSent: "Your ticket has been opened. A staff member will reply as soon as possible.",
  catAccount: "Account / login problem", catReport: "Player report", catBug: "Bug report", catBan: "Punishment / ban appeal", catSuggest: "Suggestion", catOther: "Other",
  chooseRole: "Choose the position you want to apply for", roleRehber: "Guide", roleMod: "Moderator", roleAsistan: "Assistant", qCount: "questions",
  sendApp: "Submit Application", appSent: "Your application has been received. The staff will review it.", optionalTag: "(optional)", requiredFill: "Please answer all required questions"
};
Q["en-GB"] = {
  name: "What is your name? (Optional)", age: "How old are you?", mc: "What is your Minecraft username?", discord: "What is your Discord username?",
  hours: "How many hours per day can you be active?", prior: "Have you served as staff on any Minecraft server before?",
  fight: "How would you intervene if you saw two players fighting on the server?",
  staffargue: "How would you act if a dispute or fight broke out among senior staff?",
  ah: "How would you introduce the /ah command on our SMP server to a newly joined player?",
  tier: "How would you explain the tier system to a newly joined player?",
  welcome: "How do you welcome new players who join our server?",
  intro: "If a new player asks you to introduce the server, how would you describe our server?",
  argue: "How would you step in if an argument broke out between two players?",
  cheat_see: "What would you do if you saw a player using hacks?",
  cheat_suspect: "What would you do if you suspected a player of using hacks?",
  insult: "How would you react if a player insulted you?",
  staffviolate: "What would you do if you saw a staff member breaking the rules?",
  contribute: "What contributions could you make to the server as a staff member?",
  friend: "How would you act if you saw a close friend or anyone else breaking the rules on the server?",
  unfair: "If you thought a player was punished unfairly, what path would you follow?",
  info: "How would you help a player who wants information about the server?",
  unknown: "What would you do if a player asked you something you don't know?",
  rules: "How would you explain the rules to a player who doesn't know them?",
  harass: "What would you do if you saw a player bothering another player?",
  nomod: "How would you act if a serious problem occurred while no moderator was online?",
  abuse: "What do you pay attention to so that you don't abuse your permissions?",
  team: "How would you resolve a disagreement with your teammates?",
  ideas: "What ideas do you have for improving our server?",
  why_role_rehber: "Why do you want to be a Guide?", why_role_moderator: "Why do you want to be a Moderator?", why_role_asistan: "Why do you want to be an Assistant?",
  why_choose_rehber: "Why should we choose you as a Guide?", why_choose_moderator: "Why should we choose you as a Moderator?", why_choose_asistan: "Why should we choose you as an Assistant?"
};

/* ================= FRANÇAIS ================= */
T["fr"] = {
  home: "Accueil", staff: "Équipe", support: "Ticket de support", apply: "Candidature staff", panel: "Panneau du staff",
  lead: "Les joueurs Java et Bedrock peuvent jouer ensemble sur le même serveur. Connecte-toi avec les informations ci-dessous.", version: "Version", howTo: "Comment se connecter ?",
  address: "Adresse", port: "Port", copy: "Copier l'adresse", copied: "Copié !",
  dcTitle: "Notre communauté Discord", dcText: "Rejoins notre serveur Discord, ne rate aucune annonce et rencontre d'autres joueurs.", dcBtn: "Rejoindre Discord",
  staffTitle: "Équipe", roleFounder: "FONDATEUR", roleAdmin: "ADMIN", roleDev: "DÉVELOPPEUR",
  bell: "Annonces", noUpdates: "Aucune annonce pour le moment.", themeDark: "Thème sombre", themeLight: "Thème clair", langLabel: "Langue",
  login: "Connexion", register: "Inscription", username: "Pseudo", password: "Mot de passe", password2: "Répéter le mot de passe",
  hintUser: "4 à 16 caractères ; lettres, chiffres et _ . Les joueurs Bedrock peuvent commencer par un point (.).",
  hintPass: "Le mot de passe doit contenir au moins 8 caractères. Ce sera aussi ton mot de passe /login en jeu.",
  needLogin: "Connecte-toi ou inscris-toi avec ton compte du jeu pour utiliser cette section.",
  wait: "Patiente...", logout: "Déconnexion", changePw: "Changer le mot de passe", current: "Mot de passe actuel", newPw: "Nouveau mot de passe", newPw2: "Répéter le nouveau mot de passe",
  update: "Mettre à jour", cancel: "Annuler", ok: "OK", pwDone: "Ton mot de passe a été changé. Tu peux te connecter avec en jeu.",
  e_bad_creds: "Pseudo ou mot de passe incorrect", e_taken: "Ce pseudo est déjà pris",
  e_bad_user: "Le pseudo doit contenir 4 à 16 caractères ; lettres, chiffres et _ (un point au début pour Bedrock)",
  e_short_pw: "Le mot de passe doit contenir au moins 8 caractères", e_mismatch: "Les mots de passe ne correspondent pas", e_rate: "Trop de tentatives, patiente un peu",
  e_generic: "Une erreur est survenue, réessaie", e_bad_current: "Le mot de passe actuel est incorrect", e_closed: "Ce ticket est fermé",
  e_too_many_open: "Tu peux avoir 3 tickets ouverts au maximum", e_already: "Tu as déjà postulé pour ce rôle ces 7 derniers jours",
  e_bad_input: "Remplis correctement tous les champs", e_upload: "Le fichier n'a pas pu être envoyé, réessaie",
  e_toobig: "Fichier trop volumineux (50 Mo max)", e_type: "Seules les photos et vidéos sont acceptées", e_count: "Tu peux joindre 5 fichiers au maximum",
  newTicket: "Ouvrir un ticket", myTickets: "Mes tickets", noTickets: "Tu n'as pas encore de ticket.", category: "Sujet", description: "Description",
  descHint: "Décris ton problème en détail...", files: "Joindre des fichiers (photo / vidéo)", filesHint: "5 fichiers maximum, 50 Mo chacun.",
  send: "Envoyer", statusOpen: "Ouvert", statusClosed: "Fermé", closedExpired: "24 heures écoulées, le ticket a été fermé automatiquement.", closedManual: "Le ticket a été fermé.",
  timeLeft: "Temps restant", closeTicket: "Fermer le ticket", reply: "Répondre", replyHint: "Écris ta réponse...", closedNote: "Ce ticket est fermé, impossible de répondre.",
  back: "Retour", staffTag: "Staff", uploading: "Envoi en cours...", refresh: "Actualiser", ticketNo: "Ticket",
  ticketSent: "Ton ticket est ouvert. Un membre du staff répondra dès que possible.",
  catAccount: "Problème de compte / connexion", catReport: "Signalement d'un joueur", catBug: "Signalement de bug", catBan: "Contestation de sanction / ban", catSuggest: "Suggestion", catOther: "Autre",
  chooseRole: "Choisis le poste pour lequel tu veux postuler", roleRehber: "Guide", roleMod: "Modérateur", roleAsistan: "Assistant", qCount: "questions",
  sendApp: "Envoyer la candidature", appSent: "Ta candidature a été reçue. Le staff l'examinera.", optionalTag: "(facultatif)", requiredFill: "Réponds à toutes les questions obligatoires"
};
Q["fr"] = {
  name: "Comment t'appelles-tu ? (Facultatif)", age: "Quel âge as-tu ?", mc: "Quel est ton pseudo Minecraft ?", discord: "Quel est ton pseudo Discord ?",
  hours: "Combien d'heures par jour peux-tu être actif ?", prior: "As-tu déjà fait partie du staff d'un serveur Minecraft ?",
  fight: "Comment interviendrais-tu si tu voyais deux joueurs se battre sur le serveur ?",
  staffargue: "Comment te comporterais-tu en cas de dispute ou de bagarre entre des membres du haut staff ?",
  ah: "Comment présenterais-tu la commande /ah de notre serveur SMP à un joueur qui vient d'arriver ?",
  tier: "Comment expliquerais-tu le système de tiers à un nouveau joueur ?",
  welcome: "Comment accueilles-tu les nouveaux joueurs de notre serveur ?",
  intro: "Si un nouveau joueur te demande de présenter le serveur, comment le décrirais-tu ?",
  argue: "Comment interviendrais-tu en cas de dispute entre deux joueurs ?",
  cheat_see: "Que ferais-tu si tu voyais un joueur utiliser des hacks ?",
  cheat_suspect: "Que ferais-tu si tu soupçonnais un joueur d'utiliser des hacks ?",
  insult: "Comment réagirais-tu si un joueur t'insultait ?",
  staffviolate: "Que ferais-tu si tu voyais un membre du staff enfreindre les règles ?",
  contribute: "Quelles contributions pourrais-tu apporter au serveur en tant que staff ?",
  friend: "Comment réagirais-tu si un ami proche ou quelqu'un d'autre enfreignait les règles du serveur ?",
  unfair: "Si tu pensais qu'un joueur a été sanctionné injustement, que ferais-tu ?",
  info: "Comment aiderais-tu un joueur qui veut des informations sur le serveur ?",
  unknown: "Que ferais-tu si un joueur te posait une question dont tu ne connais pas la réponse ?",
  rules: "Comment expliquerais-tu les règles à un joueur qui ne les connaît pas ?",
  harass: "Que ferais-tu si tu voyais un joueur importuner un autre joueur ?",
  nomod: "Comment agirais-tu si un problème grave survenait en l'absence de modérateur ?",
  abuse: "À quoi fais-tu attention pour ne pas abuser de tes permissions ?",
  team: "Comment résoudrais-tu un désaccord avec tes coéquipiers ?",
  ideas: "Quelles idées as-tu pour améliorer notre serveur ?",
  why_role_rehber: "Pourquoi veux-tu devenir Guide ?", why_role_moderator: "Pourquoi veux-tu devenir Modérateur ?", why_role_asistan: "Pourquoi veux-tu devenir Assistant ?",
  why_choose_rehber: "Pourquoi devrions-nous te choisir comme Guide ?", why_choose_moderator: "Pourquoi devrions-nous te choisir comme Modérateur ?", why_choose_asistan: "Pourquoi devrions-nous te choisir comme Assistant ?"
};

/* ================= DEUTSCH ================= */
T["de"] = {
  home: "Startseite", staff: "Team", support: "Support-Ticket", apply: "Team-Bewerbung", panel: "Team-Panel",
  lead: "Java- und Bedrock-Spieler können gemeinsam auf demselben Server spielen. Verbinde dich mit den Angaben unten.", version: "Version", howTo: "So verbindest du dich",
  address: "Adresse", port: "Port", copy: "Adresse kopieren", copied: "Kopiert!",
  dcTitle: "Unsere Discord-Community", dcText: "Tritt unserem Discord-Server bei, verpasse keine Ankündigung und lerne andere Spieler kennen.", dcBtn: "Discord beitreten",
  staffTitle: "Team", roleFounder: "GRÜNDER", roleAdmin: "ADMIN", roleDev: "ENTWICKLER",
  bell: "Ankündigungen", noUpdates: "Noch keine Ankündigungen.", themeDark: "Dunkles Design", themeLight: "Helles Design", langLabel: "Sprache",
  login: "Anmelden", register: "Registrieren", username: "Benutzername", password: "Passwort", password2: "Passwort wiederholen",
  hintUser: "4-16 Zeichen; Buchstaben, Zahlen und _ . Bedrock-Spieler dürfen mit einem Punkt (.) beginnen.",
  hintPass: "Das Passwort muss mindestens 8 Zeichen lang sein. Es ist auch dein /login-Passwort im Spiel.",
  needLogin: "Melde dich mit deinem Spielkonto an oder registriere dich, um diesen Bereich zu nutzen.",
  wait: "Bitte warten...", logout: "Abmelden", changePw: "Passwort ändern", current: "Aktuelles Passwort", newPw: "Neues Passwort", newPw2: "Neues Passwort wiederholen",
  update: "Passwort aktualisieren", cancel: "Abbrechen", ok: "OK", pwDone: "Dein Passwort wurde geändert. Du kannst dich damit im Spiel anmelden.",
  e_bad_creds: "Benutzername oder Passwort falsch", e_taken: "Dieser Benutzername ist bereits vergeben",
  e_bad_user: "Benutzername: 4-16 Zeichen; Buchstaben, Zahlen und _ (bei Bedrock ein Punkt am Anfang)",
  e_short_pw: "Das Passwort muss mindestens 8 Zeichen lang sein", e_mismatch: "Die Passwörter stimmen nicht überein", e_rate: "Zu viele Versuche, bitte warte kurz",
  e_generic: "Es ist ein Fehler aufgetreten, versuche es erneut", e_bad_current: "Das aktuelle Passwort ist falsch", e_closed: "Dieses Ticket ist geschlossen",
  e_too_many_open: "Du kannst höchstens 3 offene Tickets haben", e_already: "Du hast dich in den letzten 7 Tagen schon für diese Rolle beworben",
  e_bad_input: "Bitte fülle alle Felder korrekt aus", e_upload: "Die Datei konnte nicht hochgeladen werden, versuche es erneut",
  e_toobig: "Datei zu groß (max. 50 MB)", e_type: "Es können nur Fotos und Videos hochgeladen werden", e_count: "Du kannst höchstens 5 Dateien anhängen",
  newTicket: "Neues Ticket erstellen", myTickets: "Meine Tickets", noTickets: "Du hast noch keine Tickets.", category: "Thema", description: "Beschreibung",
  descHint: "Beschreibe dein Problem ausführlich...", files: "Dateien anhängen (Foto / Video)", filesHint: "Bis zu 5 Dateien, je max. 50 MB.",
  send: "Senden", statusOpen: "Offen", statusClosed: "Geschlossen", closedExpired: "24 Stunden sind vorbei, das Ticket wurde automatisch geschlossen.", closedManual: "Das Ticket wurde geschlossen.",
  timeLeft: "Verbleibende Zeit", closeTicket: "Ticket schließen", reply: "Antworten", replyHint: "Schreibe deine Antwort...", closedNote: "Dieses Ticket ist geschlossen, Antworten sind nicht möglich.",
  back: "Zurück", staffTag: "Team", uploading: "Wird hochgeladen...", refresh: "Aktualisieren", ticketNo: "Ticket",
  ticketSent: "Dein Ticket wurde erstellt. Ein Teammitglied antwortet so schnell wie möglich.",
  catAccount: "Konto-/Login-Problem", catReport: "Spielermeldung", catBug: "Fehlermeldung", catBan: "Strafe / Ban-Einspruch", catSuggest: "Vorschlag", catOther: "Sonstiges",
  chooseRole: "Wähle die Position, auf die du dich bewerben möchtest", roleRehber: "Guide", roleMod: "Moderator", roleAsistan: "Assistent", qCount: "Fragen",
  sendApp: "Bewerbung senden", appSent: "Deine Bewerbung ist eingegangen. Das Team wird sie prüfen.", optionalTag: "(optional)", requiredFill: "Bitte beantworte alle Pflichtfragen"
};
Q["de"] = {
  name: "Wie heißt du? (Optional)", age: "Wie alt bist du?", mc: "Wie lautet dein Minecraft-Benutzername?", discord: "Wie lautet dein Discord-Benutzername?",
  hours: "Wie viele Stunden pro Tag kannst du aktiv sein?", prior: "Warst du schon einmal Teammitglied auf einem Minecraft-Server?",
  fight: "Wie würdest du eingreifen, wenn du siehst, dass sich zwei Spieler auf dem Server prügeln?",
  staffargue: "Wie würdest du dich verhalten, wenn es unter höheren Teammitgliedern zu einem Streit kommt?",
  ah: "Wie würdest du einem neuen Spieler den Befehl /ah auf unserem SMP-Server vorstellen?",
  tier: "Wie würdest du einem neuen Spieler das Tier-System erklären?",
  welcome: "Wie begrüßt du neue Spieler auf unserem Server?",
  intro: "Wenn ein neuer Spieler dich bittet, den Server vorzustellen, wie würdest du unseren Server beschreiben?",
  argue: "Wie würdest du eingreifen, wenn zwischen zwei Spielern ein Streit entsteht?",
  cheat_see: "Was tust du, wenn du siehst, dass ein Spieler Hacks benutzt?",
  cheat_suspect: "Was tust du, wenn du einen Spieler verdächtigst, Hacks zu benutzen?",
  insult: "Wie reagierst du, wenn ein Spieler dich beleidigt?",
  staffviolate: "Was tust du, wenn du siehst, dass ein Teammitglied gegen die Regeln verstößt?",
  contribute: "Welchen Beitrag könntest du als Teammitglied für den Server leisten?",
  friend: "Wie verhältst du dich, wenn ein enger Freund oder jemand anderes gegen die Serverregeln verstößt?",
  unfair: "Welchen Weg gehst du, wenn du glaubst, dass ein Spieler zu Unrecht bestraft wurde?",
  info: "Wie hilfst du einem Spieler, der Informationen über den Server möchte?",
  unknown: "Was tust du, wenn ein Spieler dir eine Frage stellt, die du nicht beantworten kannst?",
  rules: "Wie erklärst du einem Spieler die Regeln, wenn er sie nicht kennt?",
  harass: "Was tust du, wenn du siehst, dass ein Spieler einen anderen belästigt?",
  nomod: "Wie handelst du, wenn ein ernstes Problem auftritt, während kein Moderator da ist?",
  abuse: "Worauf achtest du, um deine Rechte nicht zu missbrauchen?",
  team: "Wie löst du einen Konflikt mit deinen Teamkollegen?",
  ideas: "Welche Ideen hast du, um unseren Server weiterzuentwickeln?",
  why_role_rehber: "Warum möchtest du Guide werden?", why_role_moderator: "Warum möchtest du Moderator werden?", why_role_asistan: "Warum möchtest du Assistent werden?",
  why_choose_rehber: "Warum sollten wir dich als Guide auswählen?", why_choose_moderator: "Warum sollten wir dich als Moderator auswählen?", why_choose_asistan: "Warum sollten wir dich als Assistent auswählen?"
};

/* ================= AZƏRBAYCANCA ================= */
T["az"] = {
  home: "Ana səhifə", staff: "Yetkililər", support: "Dəstək sorğusu", apply: "Yetkili müraciəti", panel: "Yetkili paneli",
  lead: "Java və Bedrock oyunçuları eyni serverdə birlikdə oynaya bilər. Aşağıdakı məlumatlarla qoşul.", version: "Versiya", howTo: "Necə qoşulmaq olar?",
  address: "Ünvan", port: "Port", copy: "Ünvanı kopyala", copied: "Kopyalandı!",
  dcTitle: "Discord icmamız", dcText: "Discord serverimizə qoşul, elanları qaçırma və digər oyunçularla tanış ol.", dcBtn: "Discord-a qoşul",
  staffTitle: "Yetkililər", roleFounder: "QURUCU", roleAdmin: "ADMİN", roleDev: "PROQRAMÇI",
  bell: "Elanlar", noUpdates: "Hələ elan yoxdur.", themeDark: "Tünd tema", themeLight: "Açıq tema", langLabel: "Dil",
  login: "Giriş", register: "Qeydiyyat", username: "İstifadəçi adı", password: "Şifrə", password2: "Şifrəni təkrarla",
  hintUser: "4-16 simvol; hərf, rəqəm və _ . Bedrock oyunçuları başa bir nöqtə (.) qoya bilər.",
  hintPass: "Şifrə ən azı 8 simvol olmalıdır. Oyundakı /login şifrən də bu olacaq.",
  needLogin: "Bu bölməni istifadə etmək üçün oyundakı hesabınla daxil ol və ya qeydiyyatdan keç.",
  wait: "Gözlə...", logout: "Çıxış", changePw: "Şifrəni dəyiş", current: "Cari şifrə", newPw: "Yeni şifrə", newPw2: "Yeni şifrəni təkrarla",
  update: "Şifrəni yenilə", cancel: "Ləğv et", ok: "Tamam", pwDone: "Şifrən dəyişdirildi. Oyunda yeni şifrənlə daxil ola bilərsən.",
  e_bad_creds: "İstifadəçi adı və ya şifrə yanlışdır", e_taken: "Bu istifadəçi adı artıq tutulub",
  e_bad_user: "İstifadəçi adı 4-16 simvol olmalıdır; hərf, rəqəm və _ (Bedrock üçün başda bir nöqtə)",
  e_short_pw: "Şifrə ən azı 8 simvol olmalıdır", e_mismatch: "Şifrələr uyğun gəlmir", e_rate: "Çox cəhd etdin, bir az gözlə",
  e_generic: "Xəta baş verdi, yenidən cəhd et", e_bad_current: "Cari şifrə yanlışdır", e_closed: "Bu sorğu bağlıdır",
  e_too_many_open: "Ən çox 3 açıq sorğun ola bilər", e_already: "Bu vəzifə üçün son 7 gündə artıq müraciət etmisən",
  e_bad_input: "Bütün xanaları düzgün doldur", e_upload: "Fayl yüklənmədi, yenidən cəhd et",
  e_toobig: "Fayl çox böyükdür (maksimum 50 MB)", e_type: "Yalnız foto və video yükləmək olar", e_count: "Ən çox 5 fayl əlavə edə bilərsən",
  newTicket: "Yeni sorğu aç", myTickets: "Sorğularım", noTickets: "Hələ sorğun yoxdur.", category: "Mövzu", description: "Açıqlama",
  descHint: "Problemini ətraflı yaz...", files: "Fayl əlavə et (foto / video)", filesHint: "Ən çox 5 fayl, hər biri maksimum 50 MB.",
  send: "Göndər", statusOpen: "Açıq", statusClosed: "Bağlı", closedExpired: "24 saat doldu, sorğu avtomatik bağlandı.", closedManual: "Sorğu bağlandı.",
  timeLeft: "Qalan vaxt", closeTicket: "Sorğunu bağla", reply: "Cavabla", replyHint: "Cavabını yaz...", closedNote: "Bu sorğu bağlıdır, cavab yazmaq olmaz.",
  back: "Geri", staffTag: "Yetkili", uploading: "Yüklənir...", refresh: "Yenilə", ticketNo: "Sorğu",
  ticketSent: "Sorğun açıldı. Yetkili ən qısa zamanda cavab verəcək.",
  catAccount: "Hesab / giriş problemi", catReport: "Oyunçu şikayəti", catBug: "Xəta bildirişi", catBan: "Cəza / ban etirazı", catSuggest: "Təklif", catOther: "Digər",
  chooseRole: "Müraciət etmək istədiyin vəzifəni seç", roleRehber: "Bələdçi", roleMod: "Moderator", roleAsistan: "Assistent", qCount: "sual",
  sendApp: "Müraciəti göndər", appSent: "Müraciətin qəbul edildi. Yetkililər nəzərdən keçirəcək.", optionalTag: "(istəyə bağlı)", requiredFill: "Bütün məcburi suallara cavab ver"
};
Q["az"] = {
  name: "Adın nədir? (İstəyə bağlı)", age: "Neçə yaşın var?", mc: "Minecraft istifadəçi adın nədir?", discord: "Discord istifadəçi adın nədir?",
  hours: "Gündə neçə saat aktiv ola bilərsən?", prior: "Əvvəllər hər hansı Minecraft serverində yetkili kimi çalışmısan?",
  fight: "Serverdə iki oyunçunun dava etdiyini görsən necə müdaxilə edərsən?",
  staffargue: "Yuxarı yetkililər arasında mübahisə və ya dava olarsa necə davranarsan?",
  ah: "SMP serverimizdəki /ah komandasını yeni qoşulan oyunçuya necə təqdim edərsən?",
  tier: "Tier sistemini yeni qoşulan oyunçuya necə izah edərsən?",
  welcome: "Serverimizə yeni qoşulan oyunçuları necə qarşılayırsan?",
  intro: "Yeni qoşulan oyunçu səndən serveri tanıtmağı istəsə, serverimizi necə izah edərsən?",
  argue: "İki oyunçu arasında mübahisə yaranarsa necə müdaxilə edərsən?",
  cheat_see: "Bir oyunçunun hack işlətdiyini görsən nə edərsən?",
  cheat_suspect: "Bir oyunçunun hack işlətdiyindən şübhələnsən nə edərsən?",
  insult: "Bir oyunçu sənə təhqir edərsə necə davranarsan?",
  staffviolate: "Bir yetkilinin qaydaları pozduğunu görsən nə edərsən?",
  contribute: "Yetkili olduqda servera hansı töhfələri verə bilərsən?",
  friend: "Yaxın dostun və ya hər hansı biri serverdə qayda pozuntusu etsə necə davranarsan?",
  unfair: "Bir oyunçunun haqsız yerə cəzalandırıldığını düşünsən hansı yol tutarsan?",
  info: "Bir oyunçu server haqqında məlumat almaq istəsə necə kömək edərsən?",
  unknown: "Bir oyunçu sənə bilmədiyin sual versə nə edərsən?",
  rules: "Bir oyunçu qaydaları bilmirsə ona necə izah edərsən?",
  harass: "Bir oyunçunun başqa oyunçunu narahat etdiyini görsən nə edərsən?",
  nomod: "Moderator olmayan vaxt ciddi problem yaranarsa necə hərəkət edərsən?",
  abuse: "Səlahiyyətlərindən sui-istifadə etməmək üçün nələrə diqqət edirsən?",
  team: "Komanda yoldaşlarınla anlaşmazlıq yaşasan necə həll edərsən?",
  ideas: "Serverimizin inkişafı üçün hansı fikirlərin var?",
  why_role_rehber: "Niyə Bələdçi olmaq istəyirsən?", why_role_moderator: "Niyə Moderator olmaq istəyirsən?", why_role_asistan: "Niyə Assistent olmaq istəyirsən?",
  why_choose_rehber: "Niyə səni Bələdçi seçməliyik?", why_choose_moderator: "Niyə səni Moderator seçməliyik?", why_choose_asistan: "Niyə səni Assistent seçməliyik?"
};

/* ================= РУССКИЙ ================= */
T["ru"] = {
  home: "Главная", staff: "Команда", support: "Обращение в поддержку", apply: "Заявка в персонал", panel: "Панель персонала",
  lead: "Игроки Java и Bedrock могут играть вместе на одном сервере. Подключайся по данным ниже.", version: "Версия", howTo: "Как подключиться?",
  address: "Адрес", port: "Порт", copy: "Скопировать адрес", copied: "Скопировано!",
  dcTitle: "Наше сообщество в Discord", dcText: "Присоединяйся к нашему Discord-серверу, не пропускай объявления и знакомься с игроками.", dcBtn: "Войти в Discord",
  staffTitle: "Команда", roleFounder: "ОСНОВАТЕЛЬ", roleAdmin: "АДМИН", roleDev: "РАЗРАБОТЧИК",
  bell: "Объявления", noUpdates: "Пока нет объявлений.", themeDark: "Тёмная тема", themeLight: "Светлая тема", langLabel: "Язык",
  login: "Войти", register: "Регистрация", username: "Имя пользователя", password: "Пароль", password2: "Повтори пароль",
  hintUser: "4-16 символов; буквы, цифры и _ . Игроки Bedrock могут начинать с точки (.).",
  hintPass: "Пароль должен быть не короче 8 символов. Это же будет твой пароль /login в игре.",
  needLogin: "Чтобы пользоваться этим разделом, войди или зарегистрируйся с игровым аккаунтом.",
  wait: "Подожди...", logout: "Выйти", changePw: "Сменить пароль", current: "Текущий пароль", newPw: "Новый пароль", newPw2: "Повтори новый пароль",
  update: "Обновить пароль", cancel: "Отмена", ok: "ОК", pwDone: "Пароль изменён. Теперь им можно войти в игре.",
  e_bad_creds: "Неверное имя пользователя или пароль", e_taken: "Это имя пользователя уже занято",
  e_bad_user: "Имя: 4-16 символов; буквы, цифры и _ (для Bedrock точка в начале)",
  e_short_pw: "Пароль должен быть не короче 8 символов", e_mismatch: "Пароли не совпадают", e_rate: "Слишком много попыток, подожди немного",
  e_generic: "Произошла ошибка, попробуй ещё раз", e_bad_current: "Текущий пароль неверен", e_closed: "Это обращение закрыто",
  e_too_many_open: "Можно иметь не более 3 открытых обращений", e_already: "Ты уже подавал заявку на эту роль за последние 7 дней",
  e_bad_input: "Заполни все поля правильно", e_upload: "Не удалось загрузить файл, попробуй ещё раз",
  e_toobig: "Файл слишком большой (макс. 50 МБ)", e_type: "Можно загружать только фото и видео", e_count: "Можно прикрепить не более 5 файлов",
  newTicket: "Создать обращение", myTickets: "Мои обращения", noTickets: "У тебя пока нет обращений.", category: "Тема", description: "Описание",
  descHint: "Опиши проблему подробно...", files: "Прикрепить файлы (фото / видео)", filesHint: "До 5 файлов, каждый до 50 МБ.",
  send: "Отправить", statusOpen: "Открыто", statusClosed: "Закрыто", closedExpired: "Прошло 24 часа, обращение закрыто автоматически.", closedManual: "Обращение закрыто.",
  timeLeft: "Осталось времени", closeTicket: "Закрыть обращение", reply: "Ответить", replyHint: "Напиши ответ...", closedNote: "Обращение закрыто, отвечать нельзя.",
  back: "Назад", staffTag: "Персонал", uploading: "Загрузка...", refresh: "Обновить", ticketNo: "Обращение",
  ticketSent: "Обращение создано. Сотрудник ответит как можно скорее.",
  catAccount: "Проблема с аккаунтом / входом", catReport: "Жалоба на игрока", catBug: "Сообщение об ошибке", catBan: "Обжалование наказания / бана", catSuggest: "Предложение", catOther: "Другое",
  chooseRole: "Выбери должность, на которую хочешь подать заявку", roleRehber: "Гид", roleMod: "Модератор", roleAsistan: "Ассистент", qCount: "вопросов",
  sendApp: "Отправить заявку", appSent: "Твоя заявка получена. Персонал её рассмотрит.", optionalTag: "(необязательно)", requiredFill: "Ответь на все обязательные вопросы"
};
Q["ru"] = {
  name: "Как тебя зовут? (необязательно)", age: "Сколько тебе лет?", mc: "Какой у тебя ник в Minecraft?", discord: "Какой у тебя ник в Discord?",
  hours: "Сколько часов в день ты можешь быть активен?", prior: "Был ли ты раньше сотрудником на каком-либо сервере Minecraft?",
  fight: "Как ты поступишь, если увидишь драку двух игроков на сервере?",
  staffargue: "Как ты поступишь, если между старшими сотрудниками возникнет спор или конфликт?",
  ah: "Как ты представишь новому игроку команду /ah на нашем SMP-сервере?",
  tier: "Как ты объяснишь новому игроку систему тиров?",
  welcome: "Как ты встречаешь новых игроков на нашем сервере?",
  intro: "Если новый игрок попросит тебя рассказать о сервере, как ты опишешь наш сервер?",
  argue: "Как ты вмешаешься, если между двумя игроками возникнет спор?",
  cheat_see: "Что ты сделаешь, если увидишь, что игрок использует читы?",
  cheat_suspect: "Что ты сделаешь, если заподозришь игрока в использовании читов?",
  insult: "Как ты поступишь, если игрок тебя оскорбит?",
  staffviolate: "Что ты сделаешь, если увидишь, что сотрудник нарушает правила?",
  contribute: "Какой вклад ты сможешь внести в сервер, став сотрудником?",
  friend: "Как ты поступишь, если близкий друг или кто-то другой нарушит правила сервера?",
  unfair: "Как ты поступишь, если решишь, что игрока наказали несправедливо?",
  info: "Как ты поможешь игроку, который хочет узнать о сервере?",
  unknown: "Что ты сделаешь, если игрок задаст вопрос, на который ты не знаешь ответа?",
  rules: "Как ты объяснишь правила игроку, который их не знает?",
  harass: "Что ты сделаешь, если увидишь, что один игрок донимает другого?",
  nomod: "Как ты поступишь, если серьёзная проблема возникнет, когда нет модератора?",
  abuse: "На что ты обращаешь внимание, чтобы не злоупотреблять своими полномочиями?",
  team: "Как ты решишь разногласие с товарищами по команде?",
  ideas: "Какие у тебя есть идеи для развития нашего сервера?",
  why_role_rehber: "Почему ты хочешь стать Гидом?", why_role_moderator: "Почему ты хочешь стать Модератором?", why_role_asistan: "Почему ты хочешь стать Ассистентом?",
  why_choose_rehber: "Почему мы должны выбрать тебя Гидом?", why_choose_moderator: "Почему мы должны выбрать тебя Модератором?", why_choose_asistan: "Почему мы должны выбрать тебя Ассистентом?"
};

/* ================= ROMÂNĂ ================= */
T["ro"] = {
  home: "Acasă", staff: "Echipa", support: "Tichet de suport", apply: "Aplicație staff", panel: "Panou staff",
  lead: "Jucătorii Java și Bedrock pot juca împreună pe același server. Conectează-te cu datele de mai jos.", version: "Versiune", howTo: "Cum te conectezi?",
  address: "Adresă", port: "Port", copy: "Copiază adresa", copied: "Copiat!",
  dcTitle: "Comunitatea noastră Discord", dcText: "Intră pe serverul nostru de Discord, nu rata anunțurile și cunoaște alți jucători.", dcBtn: "Intră pe Discord",
  staffTitle: "Echipa", roleFounder: "FONDATOR", roleAdmin: "ADMIN", roleDev: "DEZVOLTATOR",
  bell: "Anunțuri", noUpdates: "Niciun anunț deocamdată.", themeDark: "Temă întunecată", themeLight: "Temă luminoasă", langLabel: "Limbă",
  login: "Autentificare", register: "Înregistrare", username: "Nume de utilizator", password: "Parolă", password2: "Repetă parola",
  hintUser: "4-16 caractere; litere, cifre și _ . Jucătorii Bedrock pot începe cu un punct (.).",
  hintPass: "Parola trebuie să aibă cel puțin 8 caractere. Va fi și parola ta /login din joc.",
  needLogin: "Autentifică-te sau înregistrează-te cu contul din joc pentru a folosi această secțiune.",
  wait: "Așteaptă...", logout: "Deconectare", changePw: "Schimbă parola", current: "Parola actuală", newPw: "Parola nouă", newPw2: "Repetă parola nouă",
  update: "Actualizează parola", cancel: "Anulează", ok: "OK", pwDone: "Parola ta a fost schimbată. Te poți autentifica cu ea în joc.",
  e_bad_creds: "Nume de utilizator sau parolă greșită", e_taken: "Acest nume de utilizator este deja luat",
  e_bad_user: "Numele trebuie să aibă 4-16 caractere; litere, cifre și _ (un punct la început pentru Bedrock)",
  e_short_pw: "Parola trebuie să aibă cel puțin 8 caractere", e_mismatch: "Parolele nu se potrivesc", e_rate: "Prea multe încercări, așteaptă puțin",
  e_generic: "A apărut o eroare, încearcă din nou", e_bad_current: "Parola actuală este greșită", e_closed: "Acest tichet este închis",
  e_too_many_open: "Poți avea maximum 3 tichete deschise", e_already: "Ai aplicat deja pentru acest rol în ultimele 7 zile",
  e_bad_input: "Completează corect toate câmpurile", e_upload: "Fișierul nu a putut fi încărcat, încearcă din nou",
  e_toobig: "Fișier prea mare (maximum 50 MB)", e_type: "Se pot încărca doar fotografii și videoclipuri", e_count: "Poți atașa cel mult 5 fișiere",
  newTicket: "Deschide un tichet", myTickets: "Tichetele mele", noTickets: "Nu ai încă niciun tichet.", category: "Subiect", description: "Descriere",
  descHint: "Descrie problema în detaliu...", files: "Atașează fișiere (foto / video)", filesHint: "Maximum 5 fișiere, fiecare până la 50 MB.",
  send: "Trimite", statusOpen: "Deschis", statusClosed: "Închis", closedExpired: "Au trecut 24 de ore, tichetul a fost închis automat.", closedManual: "Tichetul a fost închis.",
  timeLeft: "Timp rămas", closeTicket: "Închide tichetul", reply: "Răspunde", replyHint: "Scrie răspunsul tău...", closedNote: "Acest tichet este închis, nu se mai poate răspunde.",
  back: "Înapoi", staffTag: "Staff", uploading: "Se încarcă...", refresh: "Reîmprospătează", ticketNo: "Tichet",
  ticketSent: "Tichetul tău a fost deschis. Un membru staff va răspunde cât mai curând.",
  catAccount: "Problemă cont / autentificare", catReport: "Raportare jucător", catBug: "Raportare bug", catBan: "Contestare sancțiune / ban", catSuggest: "Sugestie", catOther: "Altele",
  chooseRole: "Alege funcția pentru care vrei să aplici", roleRehber: "Ghid", roleMod: "Moderator", roleAsistan: "Asistent", qCount: "întrebări",
  sendApp: "Trimite aplicația", appSent: "Aplicația ta a fost primită. Staff-ul o va analiza.", optionalTag: "(opțional)", requiredFill: "Răspunde la toate întrebările obligatorii"
};
Q["ro"] = {
  name: "Cum te cheamă? (Opțional)", age: "Câți ani ai?", mc: "Care este numele tău de utilizator Minecraft?", discord: "Care este numele tău de utilizator Discord?",
  hours: "Câte ore pe zi poți fi activ?", prior: "Ai mai fost staff pe vreun server de Minecraft?",
  fight: "Cum ai interveni dacă ai vedea doi jucători bătându-se pe server?",
  staffargue: "Cum te-ai comporta dacă ar apărea o ceartă între membrii staff-ului superior?",
  ah: "Cum ai prezenta comanda /ah de pe serverul nostru SMP unui jucător nou?",
  tier: "Cum ai explica sistemul de tier-uri unui jucător nou?",
  welcome: "Cum întâmpini jucătorii noi care intră pe serverul nostru?",
  intro: "Dacă un jucător nou îți cere să prezinți serverul, cum ai descrie serverul nostru?",
  argue: "Cum ai interveni dacă ar izbucni o ceartă între doi jucători?",
  cheat_see: "Ce ai face dacă ai vedea un jucător folosind hack-uri?",
  cheat_suspect: "Ce ai face dacă ai suspecta un jucător că folosește hack-uri?",
  insult: "Cum ai reacționa dacă un jucător te-ar insulta?",
  staffviolate: "Ce ai face dacă ai vedea un membru staff încălcând regulile?",
  contribute: "Ce contribuții ai putea aduce serverului ca membru staff?",
  friend: "Cum te-ai comporta dacă un prieten apropiat sau altcineva ar încălca regulile serverului?",
  unfair: "Ce ai face dacă ai crede că un jucător a fost sancționat pe nedrept?",
  info: "Cum ai ajuta un jucător care vrea informații despre server?",
  unknown: "Ce ai face dacă un jucător ți-ar pune o întrebare la care nu știi răspunsul?",
  rules: "Cum ai explica regulile unui jucător care nu le cunoaște?",
  harass: "Ce ai face dacă ai vedea un jucător deranjând alt jucător?",
  nomod: "Cum ai acționa dacă ar apărea o problemă gravă când nu este niciun moderator?",
  abuse: "La ce ești atent pentru a nu abuza de permisiunile tale?",
  team: "Cum ai rezolva un dezacord cu colegii de echipă?",
  ideas: "Ce idei ai pentru dezvoltarea serverului nostru?",
  why_role_rehber: "De ce vrei să fii Ghid?", why_role_moderator: "De ce vrei să fii Moderator?", why_role_asistan: "De ce vrei să fii Asistent?",
  why_choose_rehber: "De ce ar trebui să te alegem ca Ghid?", why_choose_moderator: "De ce ar trebui să te alegem ca Moderator?", why_choose_asistan: "De ce ar trebui să te alegem ca Asistent?"
};

/* ================= हिन्दी ================= */
T["hi"] = {
  home: "होम", staff: "स्टाफ", support: "सपोर्ट टिकट", apply: "स्टाफ आवेदन", panel: "स्टाफ पैनल",
  lead: "Java और Bedrock खिलाड़ी एक ही सर्वर पर साथ खेल सकते हैं। नीचे दी गई जानकारी से जुड़ें।", version: "संस्करण", howTo: "कैसे जुड़ें?",
  address: "पता", port: "पोर्ट", copy: "पता कॉपी करें", copied: "कॉपी हो गया!",
  dcTitle: "हमारी Discord कम्युनिटी", dcText: "हमारे Discord सर्वर से जुड़ें, कोई घोषणा न चूकें और दूसरे खिलाड़ियों से मिलें।", dcBtn: "Discord से जुड़ें",
  staffTitle: "स्टाफ", roleFounder: "संस्थापक", roleAdmin: "एडमिन", roleDev: "डेवलपर",
  bell: "घोषणाएँ", noUpdates: "अभी कोई घोषणा नहीं है।", themeDark: "डार्क थीम", themeLight: "लाइट थीम", langLabel: "भाषा",
  login: "लॉग इन", register: "रजिस्टर", username: "यूज़रनेम", password: "पासवर्ड", password2: "पासवर्ड दोबारा",
  hintUser: "4-16 अक्षर; अक्षर, अंक और _ । Bedrock खिलाड़ी शुरुआत में एक बिंदु (.) लगा सकते हैं।",
  hintPass: "पासवर्ड कम से कम 8 अक्षरों का होना चाहिए। गेम में यही आपका /login पासवर्ड होगा।",
  needLogin: "इस सेक्शन का उपयोग करने के लिए अपने गेम अकाउंट से लॉग इन या रजिस्टर करें।",
  wait: "प्रतीक्षा करें...", logout: "लॉग आउट", changePw: "पासवर्ड बदलें", current: "वर्तमान पासवर्ड", newPw: "नया पासवर्ड", newPw2: "नया पासवर्ड दोबारा",
  update: "पासवर्ड अपडेट करें", cancel: "रद्द करें", ok: "ठीक है", pwDone: "आपका पासवर्ड बदल दिया गया है। आप इसे गेम में इस्तेमाल कर सकते हैं।",
  e_bad_creds: "यूज़रनेम या पासवर्ड गलत है", e_taken: "यह यूज़रनेम पहले से लिया जा चुका है",
  e_bad_user: "यूज़रनेम 4-16 अक्षरों का होना चाहिए; अक्षर, अंक और _ (Bedrock के लिए शुरुआत में एक बिंदु)",
  e_short_pw: "पासवर्ड कम से कम 8 अक्षरों का होना चाहिए", e_mismatch: "पासवर्ड मेल नहीं खाते", e_rate: "बहुत ज़्यादा प्रयास हुए, थोड़ी देर रुकें",
  e_generic: "कोई त्रुटि हुई, फिर से कोशिश करें", e_bad_current: "वर्तमान पासवर्ड गलत है", e_closed: "यह टिकट बंद है",
  e_too_many_open: "आपके अधिकतम 3 खुले टिकट हो सकते हैं", e_already: "आप पिछले 7 दिनों में इस पद के लिए पहले ही आवेदन कर चुके हैं",
  e_bad_input: "कृपया सभी फ़ील्ड सही से भरें", e_upload: "फ़ाइल अपलोड नहीं हो सकी, फिर से कोशिश करें",
  e_toobig: "फ़ाइल बहुत बड़ी है (अधिकतम 50 MB)", e_type: "केवल फ़ोटो और वीडियो अपलोड किए जा सकते हैं", e_count: "आप अधिकतम 5 फ़ाइलें जोड़ सकते हैं",
  newTicket: "नया टिकट खोलें", myTickets: "मेरे टिकट", noTickets: "अभी आपका कोई टिकट नहीं है।", category: "विषय", description: "विवरण",
  descHint: "अपनी समस्या विस्तार से बताएँ...", files: "फ़ाइलें जोड़ें (फ़ोटो / वीडियो)", filesHint: "अधिकतम 5 फ़ाइलें, हर एक 50 MB तक।",
  send: "भेजें", statusOpen: "खुला", statusClosed: "बंद", closedExpired: "24 घंटे पूरे हो गए, टिकट अपने आप बंद हो गया।", closedManual: "टिकट बंद कर दिया गया।",
  timeLeft: "बचा हुआ समय", closeTicket: "टिकट बंद करें", reply: "जवाब दें", replyHint: "अपना जवाब लिखें...", closedNote: "यह टिकट बंद है, जवाब नहीं लिखा जा सकता।",
  back: "वापस", staffTag: "स्टाफ", uploading: "अपलोड हो रहा है...", refresh: "रीफ़्रेश", ticketNo: "टिकट",
  ticketSent: "आपका टिकट खुल गया है। कोई स्टाफ सदस्य जल्द ही जवाब देगा।",
  catAccount: "अकाउंट / लॉगिन समस्या", catReport: "खिलाड़ी की शिकायत", catBug: "बग रिपोर्ट", catBan: "सज़ा / बैन की अपील", catSuggest: "सुझाव", catOther: "अन्य",
  chooseRole: "जिस पद के लिए आवेदन करना चाहते हैं उसे चुनें", roleRehber: "गाइड", roleMod: "मॉडरेटर", roleAsistan: "असिस्टेंट", qCount: "प्रश्न",
  sendApp: "आवेदन भेजें", appSent: "आपका आवेदन मिल गया है। स्टाफ इसकी समीक्षा करेगा।", optionalTag: "(वैकल्पिक)", requiredFill: "कृपया सभी ज़रूरी प्रश्नों के उत्तर दें"
};
Q["hi"] = {
  name: "आपका नाम क्या है? (वैकल्पिक)", age: "आपकी उम्र क्या है?", mc: "आपका Minecraft यूज़रनेम क्या है?", discord: "आपका Discord यूज़रनेम क्या है?",
  hours: "आप दिन में कितने घंटे सक्रिय रह सकते हैं?", prior: "क्या आपने पहले किसी Minecraft सर्वर पर स्टाफ़ के रूप में काम किया है?",
  fight: "अगर आप सर्वर पर दो खिलाड़ियों को झगड़ते देखें तो आप कैसे हस्तक्षेप करेंगे?",
  staffargue: "अगर वरिष्ठ स्टाफ़ के बीच बहस या झगड़ा हो जाए तो आप कैसे व्यवहार करेंगे?",
  ah: "हमारे SMP सर्वर की /ah कमांड को आप किसी नए खिलाड़ी को कैसे समझाएँगे?",
  tier: "आप किसी नए खिलाड़ी को टियर सिस्टम कैसे समझाएँगे?",
  welcome: "आप हमारे सर्वर पर आने वाले नए खिलाड़ियों का स्वागत कैसे करते हैं?",
  intro: "अगर कोई नया खिलाड़ी आपसे सर्वर का परिचय देने को कहे तो आप हमारे सर्वर के बारे में क्या बताएँगे?",
  argue: "अगर दो खिलाड़ियों के बीच बहस हो जाए तो आप कैसे हस्तक्षेप करेंगे?",
  cheat_see: "अगर आप किसी खिलाड़ी को हैक इस्तेमाल करते देखें तो आप क्या करेंगे?",
  cheat_suspect: "अगर आपको किसी खिलाड़ी पर हैक इस्तेमाल करने का शक हो तो आप क्या करेंगे?",
  insult: "अगर कोई खिलाड़ी आपका अपमान करे तो आप कैसे प्रतिक्रिया देंगे?",
  staffviolate: "अगर आप किसी स्टाफ़ सदस्य को नियम तोड़ते देखें तो आप क्या करेंगे?",
  contribute: "स्टाफ़ बनने पर आप सर्वर में क्या योगदान दे सकते हैं?",
  friend: "अगर आपका कोई करीबी दोस्त या कोई और सर्वर के नियम तोड़े तो आप कैसे व्यवहार करेंगे?",
  unfair: "अगर आपको लगे कि किसी खिलाड़ी को गलत तरीके से सज़ा मिली है तो आप क्या रास्ता अपनाएँगे?",
  info: "अगर कोई खिलाड़ी सर्वर के बारे में जानकारी चाहे तो आप उसकी कैसे मदद करेंगे?",
  unknown: "अगर कोई खिलाड़ी आपसे ऐसा सवाल पूछे जिसका जवाब आपको नहीं पता तो आप क्या करेंगे?",
  rules: "अगर किसी खिलाड़ी को नियम नहीं पता हों तो आप उसे कैसे समझाएँगे?",
  harass: "अगर आप किसी खिलाड़ी को दूसरे खिलाड़ी को परेशान करते देखें तो आप क्या करेंगे?",
  nomod: "जब कोई मॉडरेटर मौजूद न हो और कोई गंभीर समस्या आ जाए तो आप कैसे कदम उठाएँगे?",
  abuse: "अपने अधिकारों का दुरुपयोग न करने के लिए आप किन बातों का ध्यान रखते हैं?",
  team: "टीम के साथियों से असहमति हो जाए तो आप उसे कैसे सुलझाएँगे?",
  ideas: "हमारे सर्वर को बेहतर बनाने के लिए आपके पास क्या विचार हैं?",
  why_role_rehber: "आप गाइड क्यों बनना चाहते हैं?", why_role_moderator: "आप मॉडरेटर क्यों बनना चाहते हैं?", why_role_asistan: "आप असिस्टेंट क्यों बनना चाहते हैं?",
  why_choose_rehber: "हमें आपको गाइड क्यों चुनना चाहिए?", why_choose_moderator: "हमें आपको मॉडरेटर क्यों चुनना चाहिए?", why_choose_asistan: "हमें आपको असिस्टेंट क्यों चुनना चाहिए?"
};

/* ================= العربية ================= */
T["ar"] = {
  home: "الرئيسية", staff: "الطاقم", support: "تذكرة دعم", apply: "التقديم على الإدارة", panel: "لوحة الإدارة",
  lead: "يمكن للاعبي Java وBedrock اللعب معًا على نفس الخادم. اتصل باستخدام المعلومات أدناه.", version: "الإصدار", howTo: "كيف تتصل؟",
  address: "العنوان", port: "المنفذ", copy: "نسخ العنوان", copied: "تم النسخ!",
  dcTitle: "مجتمعنا على Discord", dcText: "انضم إلى خادم Discord الخاص بنا ولا تفوّت أي إعلان وتعرّف على اللاعبين.", dcBtn: "انضم إلى Discord",
  staffTitle: "الطاقم", roleFounder: "المؤسس", roleAdmin: "الأدمن", roleDev: "المطوّر",
  bell: "الإعلانات", noUpdates: "لا توجد إعلانات بعد.", themeDark: "الوضع الداكن", themeLight: "الوضع الفاتح", langLabel: "اللغة",
  login: "تسجيل الدخول", register: "إنشاء حساب", username: "اسم المستخدم", password: "كلمة المرور", password2: "أعد كتابة كلمة المرور",
  hintUser: "من 4 إلى 16 حرفًا؛ حروف وأرقام و _ . يمكن للاعبي Bedrock البدء بنقطة (.).",
  hintPass: "يجب ألا تقل كلمة المرور عن 8 أحرف. وستكون أيضًا كلمة مرور /login داخل اللعبة.",
  needLogin: "سجّل الدخول أو أنشئ حسابًا بحسابك داخل اللعبة لاستخدام هذا القسم.",
  wait: "يرجى الانتظار...", logout: "تسجيل الخروج", changePw: "تغيير كلمة المرور", current: "كلمة المرور الحالية", newPw: "كلمة المرور الجديدة", newPw2: "أعد كتابة كلمة المرور الجديدة",
  update: "تحديث كلمة المرور", cancel: "إلغاء", ok: "حسنًا", pwDone: "تم تغيير كلمة المرور. يمكنك استخدامها للدخول داخل اللعبة.",
  e_bad_creds: "اسم المستخدم أو كلمة المرور غير صحيحة", e_taken: "اسم المستخدم هذا مستخدم بالفعل",
  e_bad_user: "يجب أن يكون الاسم من 4 إلى 16 حرفًا؛ حروف وأرقام و _ (نقطة واحدة في البداية للاعبي Bedrock)",
  e_short_pw: "يجب ألا تقل كلمة المرور عن 8 أحرف", e_mismatch: "كلمتا المرور غير متطابقتين", e_rate: "محاولات كثيرة، انتظر قليلًا",
  e_generic: "حدث خطأ، حاول مرة أخرى", e_bad_current: "كلمة المرور الحالية غير صحيحة", e_closed: "هذه التذكرة مغلقة",
  e_too_many_open: "يمكنك امتلاك 3 تذاكر مفتوحة كحد أقصى", e_already: "لقد قدّمت على هذه الرتبة خلال آخر 7 أيام",
  e_bad_input: "يرجى ملء جميع الحقول بشكل صحيح", e_upload: "تعذّر رفع الملف، حاول مرة أخرى",
  e_toobig: "الملف كبير جدًا (الحد الأقصى 50 ميغابايت)", e_type: "يمكن رفع الصور ومقاطع الفيديو فقط", e_count: "يمكنك إرفاق 5 ملفات كحد أقصى",
  newTicket: "فتح تذكرة جديدة", myTickets: "تذاكري", noTickets: "ليس لديك تذاكر بعد.", category: "الموضوع", description: "الوصف",
  descHint: "اشرح مشكلتك بالتفصيل...", files: "إرفاق ملفات (صورة / فيديو)", filesHint: "حتى 5 ملفات، كل ملف حتى 50 ميغابايت.",
  send: "إرسال", statusOpen: "مفتوحة", statusClosed: "مغلقة", closedExpired: "انقضت 24 ساعة وأُغلقت التذكرة تلقائيًا.", closedManual: "تم إغلاق التذكرة.",
  timeLeft: "الوقت المتبقي", closeTicket: "إغلاق التذكرة", reply: "رد", replyHint: "اكتب ردك...", closedNote: "هذه التذكرة مغلقة، لا يمكن كتابة ردود.",
  back: "رجوع", staffTag: "الإدارة", uploading: "جارٍ الرفع...", refresh: "تحديث", ticketNo: "تذكرة",
  ticketSent: "تم فتح تذكرتك. سيرد أحد أعضاء الإدارة في أقرب وقت.",
  catAccount: "مشكلة في الحساب / الدخول", catReport: "بلاغ عن لاعب", catBug: "الإبلاغ عن خطأ", catBan: "اعتراض على عقوبة / حظر", catSuggest: "اقتراح", catOther: "أخرى",
  chooseRole: "اختر الرتبة التي تريد التقديم عليها", roleRehber: "مرشد", roleMod: "مشرف", roleAsistan: "مساعد", qCount: "سؤالًا",
  sendApp: "إرسال الطلب", appSent: "تم استلام طلبك. ستراجعه الإدارة.", optionalTag: "(اختياري)", requiredFill: "يرجى الإجابة عن جميع الأسئلة المطلوبة"
};
Q["ar"] = {
  name: "ما اسمك؟ (اختياري)", age: "كم عمرك؟", mc: "ما اسم المستخدم الخاص بك في ماينكرافت؟", discord: "ما اسم المستخدم الخاص بك في ديسكورد؟",
  hours: "كم ساعة يوميًا يمكنك أن تكون نشطًا؟", prior: "هل عملت سابقًا كإداري في أي خادم ماينكرافت؟",
  fight: "كيف ستتدخل إذا رأيت لاعبين يتشاجران على الخادم؟",
  staffargue: "كيف ستتصرف إذا حدث خلاف أو شجار بين كبار الإداريين؟",
  ah: "كيف ستعرّف لاعبًا جديدًا بأمر /ah في خادم SMP الخاص بنا؟",
  tier: "كيف ستشرح نظام التير للاعب جديد انضم إلى الخادم؟",
  welcome: "كيف تستقبل اللاعبين الجدد الذين ينضمون إلى خادمنا؟",
  intro: "إذا طلب منك لاعب جديد التعريف بالخادم، فكيف ستصف خادمنا؟",
  argue: "كيف ستتدخل إذا نشب خلاف بين لاعبين؟",
  cheat_see: "ماذا ستفعل إذا رأيت لاعبًا يستخدم الهاكات؟",
  cheat_suspect: "ماذا ستفعل إذا شككت في أن لاعبًا يستخدم الهاكات؟",
  insult: "كيف ستتصرف إذا أهانك لاعب؟",
  staffviolate: "ماذا ستفعل إذا رأيت أحد الإداريين ينتهك القواعد؟",
  contribute: "ما المساهمات التي يمكنك تقديمها للخادم عندما تصبح إداريًا؟",
  friend: "كيف ستتصرف إذا رأيت صديقًا مقربًا أو أي شخص آخر ينتهك قواعد الخادم؟",
  unfair: "ما الطريقة التي ستتبعها إذا رأيت أن لاعبًا عوقب بغير حق؟",
  info: "كيف ستساعد لاعبًا يريد معلومات عن الخادم؟",
  unknown: "ماذا ستفعل إذا سألك لاعب سؤالًا لا تعرف إجابته؟",
  rules: "كيف ستشرح القواعد للاعب لا يعرفها؟",
  harass: "ماذا ستفعل إذا رأيت لاعبًا يضايق لاعبًا آخر؟",
  nomod: "كيف ستتصرف إذا حدثت مشكلة خطيرة في غياب أي مشرف؟",
  abuse: "ما الأمور التي تنتبه إليها لكي لا تسيء استخدام صلاحياتك؟",
  team: "كيف ستحل خلافًا مع زملائك في الفريق؟",
  ideas: "ما الأفكار التي لديك لتطوير خادمنا؟",
  why_role_rehber: "لماذا تريد أن تصبح مرشدًا؟", why_role_moderator: "لماذا تريد أن تصبح مشرفًا؟", why_role_asistan: "لماذا تريد أن تصبح مساعدًا؟",
  why_choose_rehber: "لماذا يجب أن نختارك مرشدًا؟", why_choose_moderator: "لماذا يجب أن نختارك مشرفًا؟", why_choose_asistan: "لماذا يجب أن نختارك مساعدًا؟"
};

/* İngilizce (ABD) = İngilizce (İngiltere) metinleri */
T["en-US"] = T["en-GB"];
Q["en-US"] = Q["en-GB"];

/* Başvuru formları: her rolün soru sırası */
var FORMS = {
  rehber: ["name", "age", "mc", "discord", "prior", "why_role_rehber", "hours", "fight", "staffargue", "ah", "tier", "welcome", "intro", "why_choose_rehber", "device"],
  moderator: ["name", "age", "mc", "discord", "hours", "prior", "why_role_moderator", "cheat_see", "argue", "insult", "staffviolate", "contribute", "why_choose_moderator", "friend", "unfair", "device"],
  asistan: ["name", "age", "mc", "discord", "hours", "prior", "why_role_asistan", "welcome", "info", "unknown", "argue", "cheat_suspect", "insult", "rules", "harass", "nomod", "abuse", "team", "ideas", "why_choose_asistan", "device"]
};

/* Aktif oyuncu sayacı */
(function () {
  var P = {
    "tr": ["Aktif oyuncu", "Sunucu kapalı", "Durum alınamadı"],
    "en-GB": ["Players online", "Server offline", "Status unavailable"],
    "fr": ["Joueurs en ligne", "Serveur hors ligne", "Statut indisponible"],
    "de": ["Spieler online", "Server offline", "Status nicht verfügbar"],
    "az": ["Aktiv oyunçu", "Server bağlıdır", "Status alınmadı"],
    "ru": ["Игроков онлайн", "Сервер выключен", "Статус недоступен"],
    "ro": ["Jucători activi", "Server oprit", "Stare indisponibilă"],
    "hi": ["ऑनलाइन खिलाड़ी", "सर्वर बंद है", "स्थिति उपलब्ध नहीं"],
    "ar": ["اللاعبون المتصلون", "الخادم متوقف", "الحالة غير متاحة"]
  };
  Object.keys(P).forEach(function (l) { T[l].playersOnline = P[l][0]; T[l].serverOffline = P[l][1]; T[l].statusFail = P[l][2]; });
})();

/* Sunucu modları başlığı */
(function () {
  var M = { "tr": "Sunucu Modlarımız", "en-GB": "Our Game Modes", "fr": "Nos modes de jeu", "de": "Unsere Spielmodi", "az": "Server rejimlərimiz", "ru": "Наши режимы", "ro": "Modurile noastre de joc", "hi": "हमारे गेम मोड", "ar": "أوضاع اللعب لدينا" };
  Object.keys(M).forEach(function (l) { T[l].modes = M[l]; });
})();

/* ================= ITALIANO ================= */
T["it"] = {
  home: "Home", staff: "Staff", support: "Ticket di supporto", apply: "Candidatura staff", panel: "Pannello Staff",
  lead: "I giocatori Java e Bedrock possono giocare insieme sullo stesso server. Connettiti con i dati qui sotto.", version: "Versione", howTo: "Come connettersi",
  address: "Indirizzo", port: "Porta", copy: "Copia indirizzo", copied: "Copiato!",
  dcTitle: "La nostra community Discord", dcText: "Entra nel nostro server Discord, non perdere gli annunci e conosci altri giocatori.", dcBtn: "Entra su Discord",
  staffTitle: "Staff", roleFounder: "FONDATORE", roleAdmin: "ADMIN", roleDev: "SVILUPPATORE",
  bell: "Annunci", noUpdates: "Ancora nessun annuncio.", themeDark: "Tema scuro", themeLight: "Tema chiaro", langLabel: "Lingua",
  login: "Accedi", register: "Registrati", username: "Nome utente", password: "Password", password2: "Ripeti password",
  hintUser: "4-16 caratteri; lettere, numeri e _ . I giocatori Bedrock possono iniziare con un solo punto (.).",
  hintPass: "La password deve avere almeno 8 caratteri. Sarà anche la tua password /login in gioco.",
  needLogin: "Accedi o registrati con il tuo account di gioco per usare questa sezione.",
  wait: "Attendi...", logout: "Esci", changePw: "Cambia password", current: "Password attuale", newPw: "Nuova password", newPw2: "Ripeti nuova password",
  update: "Aggiorna password", cancel: "Annulla", ok: "OK", pwDone: "La password è stata cambiata. Puoi accedere in gioco con quella nuova.",
  e_bad_creds: "Nome utente o password errati", e_taken: "Questo nome utente è già in uso",
  e_bad_user: "Il nome utente deve avere 4-16 caratteri; lettere, numeri e _ (un solo punto iniziale per Bedrock)",
  e_short_pw: "La password deve avere almeno 8 caratteri", e_mismatch: "Le password non coincidono", e_rate: "Troppi tentativi, attendi un po'",
  e_generic: "Qualcosa è andato storto, riprova", e_bad_current: "La password attuale è errata", e_closed: "Questo ticket è chiuso",
  e_too_many_open: "Puoi avere al massimo 3 ticket aperti", e_already: "Hai già inviato la candidatura per questo ruolo negli ultimi 7 giorni",
  e_bad_input: "Compila correttamente tutti i campi", e_upload: "Impossibile caricare il file, riprova",
  e_toobig: "File troppo grande (max 50 MB)", e_type: "Si possono caricare solo foto e video", e_count: "Puoi allegare al massimo 5 file",
  newTicket: "Apri nuovo ticket", myTickets: "I miei ticket", noTickets: "Non hai ancora ticket.", category: "Argomento", description: "Descrizione",
  descHint: "Descrivi il tuo problema nel dettaglio...", files: "Allega file (foto / video)", filesHint: "Fino a 5 file, 50 MB ciascuno.",
  send: "Invia", statusOpen: "Aperto", statusClosed: "Chiuso", closedExpired: "Sono passate 24 ore, il ticket è stato chiuso automaticamente.", closedManual: "Il ticket è stato chiuso.",
  timeLeft: "Tempo rimasto", closeTicket: "Chiudi ticket", reply: "Rispondi", replyHint: "Scrivi la tua risposta...", closedNote: "Questo ticket è chiuso, non si può rispondere.",
  back: "Indietro", staffTag: "Staff", uploading: "Caricamento...", refresh: "Aggiorna", ticketNo: "Ticket",
  ticketSent: "Il tuo ticket è stato aperto. Un membro dello staff risponderà il prima possibile.",
  catAccount: "Problema account / accesso", catReport: "Segnalazione giocatore", catBug: "Segnalazione bug", catBan: "Punizione / ricorso al ban", catSuggest: "Suggerimento", catOther: "Altro",
  chooseRole: "Scegli la posizione per cui candidarti", roleRehber: "Guida", roleMod: "Moderatore", roleAsistan: "Assistente", qCount: "domande",
  sendApp: "Invia candidatura", appSent: "La tua candidatura è stata ricevuta. Lo staff la esaminerà.", optionalTag: "(facoltativo)", requiredFill: "Rispondi a tutte le domande obbligatorie",
  playersOnline: "Giocatori online", serverOffline: "Server offline", statusFail: "Stato non disponibile", modes: "Le nostre modalità"
};
Q["it"] = {
  name: "Come ti chiami? (Facoltativo)", age: "Quanti anni hai?", mc: "Qual è il tuo nome utente Minecraft?", discord: "Qual è il tuo nome utente Discord?",
  hours: "Quante ore al giorno puoi essere attivo?", prior: "Hai già fatto parte dello staff di un altro server Minecraft?",
  fight: "Come interverresti se vedessi due giocatori litigare sul server?",
  staffargue: "Come ti comporteresti se scoppiasse una lite o una discussione tra membri dello staff senior?",
  ah: "Come presenteresti il comando /ah sul nostro server SMP a un giocatore appena arrivato?",
  tier: "Come spiegheresti il sistema dei tier a un giocatore appena arrivato?",
  welcome: "Come accogli i nuovi giocatori che entrano nel nostro server?",
  intro: "Se un nuovo giocatore ti chiede di presentare il server, come descriveresti il nostro server?",
  argue: "Come interverresti se scoppiasse una discussione tra due giocatori?",
  cheat_see: "Cosa faresti se vedessi un giocatore usare hack?",
  cheat_suspect: "Cosa faresti se sospettassi che un giocatore usi hack?",
  insult: "Come reagiresti se un giocatore ti insultasse?",
  staffviolate: "Cosa faresti se vedessi un membro dello staff violare le regole?",
  contribute: "Che contributo potresti dare al server come membro dello staff?",
  friend: "Come ti comporteresti se vedessi un caro amico o chiunque altro violare le regole sul server?",
  unfair: "Se pensassi che un giocatore sia stato punito ingiustamente, quale strada seguiresti?",
  info: "Come aiuteresti un giocatore che vuole informazioni sul server?",
  unknown: "Cosa faresti se un giocatore ti chiedesse qualcosa che non sai?",
  rules: "Come spiegheresti le regole a un giocatore che non le conosce?",
  harass: "Cosa faresti se vedessi un giocatore infastidire un altro giocatore?",
  nomod: "Come ti comporteresti se accadesse un problema grave mentre nessun moderatore è online?",
  abuse: "A cosa fai attenzione per non abusare dei tuoi permessi?",
  team: "Come risolveresti un disaccordo con i tuoi colleghi dello staff?",
  ideas: "Che idee hai per migliorare il nostro server?",
  why_role_rehber: "Perché vuoi diventare Guida?", why_role_moderator: "Perché vuoi diventare Moderatore?", why_role_asistan: "Perché vuoi diventare Assistente?",
  why_choose_rehber: "Perché dovremmo scegliere te come Guida?", why_choose_moderator: "Perché dovremmo scegliere te come Moderatore?", why_choose_asistan: "Perché dovremmo scegliere te come Assistente?"
};

/* ================= ESPAÑOL ================= */
T["es"] = {
  home: "Inicio", staff: "Equipo", support: "Ticket de soporte", apply: "Solicitud de staff", panel: "Panel del Staff",
  lead: "Los jugadores de Java y Bedrock pueden jugar juntos en el mismo servidor. Conéctate con los datos de abajo.", version: "Versión", howTo: "Cómo conectarse",
  address: "Dirección", port: "Puerto", copy: "Copiar dirección", copied: "¡Copiado!",
  dcTitle: "Nuestra comunidad de Discord", dcText: "Únete a nuestro servidor de Discord, no te pierdas ningún anuncio y conoce a otros jugadores.", dcBtn: "Unirse a Discord",
  staffTitle: "Equipo", roleFounder: "FUNDADOR", roleAdmin: "ADMIN", roleDev: "DESARROLLADOR",
  bell: "Anuncios", noUpdates: "Aún no hay anuncios.", themeDark: "Tema oscuro", themeLight: "Tema claro", langLabel: "Idioma",
  login: "Iniciar sesión", register: "Registrarse", username: "Nombre de usuario", password: "Contraseña", password2: "Repite la contraseña",
  hintUser: "4-16 caracteres; letras, números y _ . Los jugadores de Bedrock pueden empezar con un solo punto (.).",
  hintPass: "La contraseña debe tener al menos 8 caracteres. También será tu contraseña /login en el juego.",
  needLogin: "Inicia sesión o regístrate con tu cuenta del juego para usar esta sección.",
  wait: "Espera...", logout: "Cerrar sesión", changePw: "Cambiar contraseña", current: "Contraseña actual", newPw: "Nueva contraseña", newPw2: "Repite la nueva contraseña",
  update: "Actualizar contraseña", cancel: "Cancelar", ok: "Aceptar", pwDone: "Tu contraseña ha sido cambiada. Puedes iniciar sesión en el juego con ella.",
  e_bad_creds: "Usuario o contraseña incorrectos", e_taken: "Este nombre de usuario ya está en uso",
  e_bad_user: "El usuario debe tener 4-16 caracteres; letras, números y _ (un solo punto inicial para Bedrock)",
  e_short_pw: "La contraseña debe tener al menos 8 caracteres", e_mismatch: "Las contraseñas no coinciden", e_rate: "Demasiados intentos, espera un poco",
  e_generic: "Algo salió mal, inténtalo de nuevo", e_bad_current: "La contraseña actual es incorrecta", e_closed: "Este ticket está cerrado",
  e_too_many_open: "Puedes tener como máximo 3 tickets abiertos", e_already: "Ya te postulaste a este rol en los últimos 7 días",
  e_bad_input: "Rellena todos los campos correctamente", e_upload: "No se pudo subir el archivo, inténtalo de nuevo",
  e_toobig: "El archivo es demasiado grande (máx. 50 MB)", e_type: "Solo se pueden subir fotos y vídeos", e_count: "Puedes adjuntar como máximo 5 archivos",
  newTicket: "Abrir nuevo ticket", myTickets: "Mis tickets", noTickets: "Todavía no tienes tickets.", category: "Asunto", description: "Descripción",
  descHint: "Describe tu problema con detalle...", files: "Adjuntar archivos (foto / vídeo)", filesHint: "Hasta 5 archivos, 50 MB cada uno.",
  send: "Enviar", statusOpen: "Abierto", statusClosed: "Cerrado", closedExpired: "Pasaron 24 horas, el ticket se cerró automáticamente.", closedManual: "El ticket fue cerrado.",
  timeLeft: "Tiempo restante", closeTicket: "Cerrar ticket", reply: "Responder", replyHint: "Escribe tu respuesta...", closedNote: "Este ticket está cerrado, no se puede responder.",
  back: "Volver", staffTag: "Staff", uploading: "Subiendo...", refresh: "Actualizar", ticketNo: "Ticket",
  ticketSent: "Tu ticket ha sido abierto. Un miembro del staff responderá lo antes posible.",
  catAccount: "Problema de cuenta / inicio de sesión", catReport: "Denuncia de jugador", catBug: "Reporte de error", catBan: "Sanción / apelación de ban", catSuggest: "Sugerencia", catOther: "Otro",
  chooseRole: "Elige el puesto al que quieres postularte", roleRehber: "Guía", roleMod: "Moderador", roleAsistan: "Asistente", qCount: "preguntas",
  sendApp: "Enviar solicitud", appSent: "Tu solicitud ha sido recibida. El staff la revisará.", optionalTag: "(opcional)", requiredFill: "Responde todas las preguntas obligatorias",
  playersOnline: "Jugadores en línea", serverOffline: "Servidor apagado", statusFail: "Estado no disponible", modes: "Nuestros modos de juego"
};
Q["es"] = {
  name: "¿Cómo te llamas? (Opcional)", age: "¿Cuántos años tienes?", mc: "¿Cuál es tu nombre de usuario de Minecraft?", discord: "¿Cuál es tu nombre de usuario de Discord?",
  hours: "¿Cuántas horas al día puedes estar activo?", prior: "¿Has sido staff en algún otro servidor de Minecraft antes?",
  fight: "¿Cómo intervendrías si vieras a dos jugadores peleando en el servidor?",
  staffargue: "¿Cómo actuarías si surgiera una discusión o pelea entre miembros veteranos del staff?",
  ah: "¿Cómo presentarías el comando /ah de nuestro servidor SMP a un jugador recién llegado?",
  tier: "¿Cómo le explicarías el sistema de tiers a un jugador recién llegado?",
  welcome: "¿Cómo das la bienvenida a los nuevos jugadores que entran a nuestro servidor?",
  intro: "Si un jugador nuevo te pide que presentes el servidor, ¿cómo describirías nuestro servidor?",
  argue: "¿Cómo intervendrías si surgiera una discusión entre dos jugadores?",
  cheat_see: "¿Qué harías si vieras a un jugador usando hacks?",
  cheat_suspect: "¿Qué harías si sospecharas que un jugador usa hacks?",
  insult: "¿Cómo reaccionarías si un jugador te insultara?",
  staffviolate: "¿Qué harías si vieras a un miembro del staff incumpliendo las reglas?",
  contribute: "¿Qué aportes podrías hacer al servidor como miembro del staff?",
  friend: "¿Cómo actuarías si vieras a un amigo cercano o a cualquier otra persona incumpliendo las reglas en el servidor?",
  unfair: "Si pensaras que un jugador fue sancionado injustamente, ¿qué camino seguirías?",
  info: "¿Cómo ayudarías a un jugador que quiere información sobre el servidor?",
  unknown: "¿Qué harías si un jugador te preguntara algo que no sabes?",
  rules: "¿Cómo explicarías las reglas a un jugador que no las conoce?",
  harass: "¿Qué harías si vieras a un jugador molestando a otro jugador?",
  nomod: "¿Cómo actuarías si ocurriera un problema grave y no hubiera ningún moderador conectado?",
  abuse: "¿A qué prestas atención para no abusar de tus permisos?",
  team: "¿Cómo resolverías un desacuerdo con tus compañeros del equipo?",
  ideas: "¿Qué ideas tienes para mejorar nuestro servidor?",
  why_role_rehber: "¿Por qué quieres ser Guía?", why_role_moderator: "¿Por qué quieres ser Moderador?", why_role_asistan: "¿Por qué quieres ser Asistente?",
  why_choose_rehber: "¿Por qué deberíamos elegirte como Guía?", why_choose_moderator: "¿Por qué deberíamos elegirte como Moderador?", why_choose_asistan: "¿Por qué deberíamos elegirte como Asistente?"
};

/* ================= PORTUGUÊS ================= */
T["pt"] = {
  home: "Início", staff: "Equipe", support: "Ticket de suporte", apply: "Candidatura à staff", panel: "Painel da Staff",
  lead: "Jogadores de Java e Bedrock podem jogar juntos no mesmo servidor. Conecte-se com as informações abaixo.", version: "Versão", howTo: "Como se conectar",
  address: "Endereço", port: "Porta", copy: "Copiar endereço", copied: "Copiado!",
  dcTitle: "Nossa comunidade no Discord", dcText: "Entre no nosso servidor do Discord, não perca nenhum anúncio e conheça outros jogadores.", dcBtn: "Entrar no Discord",
  staffTitle: "Equipe", roleFounder: "FUNDADOR", roleAdmin: "ADMIN", roleDev: "DESENVOLVEDOR",
  bell: "Anúncios", noUpdates: "Ainda não há anúncios.", themeDark: "Tema escuro", themeLight: "Tema claro", langLabel: "Idioma",
  login: "Entrar", register: "Cadastrar-se", username: "Nome de usuário", password: "Senha", password2: "Repita a senha",
  hintUser: "4-16 caracteres; letras, números e _ . Jogadores de Bedrock podem começar com um único ponto (.).",
  hintPass: "A senha deve ter pelo menos 8 caracteres. Ela também será sua senha /login no jogo.",
  needLogin: "Entre ou cadastre-se com sua conta do jogo para usar esta seção.",
  wait: "Aguarde...", logout: "Sair", changePw: "Alterar senha", current: "Senha atual", newPw: "Nova senha", newPw2: "Repita a nova senha",
  update: "Atualizar senha", cancel: "Cancelar", ok: "OK", pwDone: "Sua senha foi alterada. Você pode entrar no jogo com ela.",
  e_bad_creds: "Usuário ou senha incorretos", e_taken: "Este nome de usuário já está em uso",
  e_bad_user: "O usuário deve ter 4-16 caracteres; letras, números e _ (um único ponto inicial para Bedrock)",
  e_short_pw: "A senha deve ter pelo menos 8 caracteres", e_mismatch: "As senhas não coincidem", e_rate: "Muitas tentativas, aguarde um pouco",
  e_generic: "Algo deu errado, tente novamente", e_bad_current: "A senha atual está incorreta", e_closed: "Este ticket está fechado",
  e_too_many_open: "Você pode ter no máximo 3 tickets abertos", e_already: "Você já se candidatou a este cargo nos últimos 7 dias",
  e_bad_input: "Preencha todos os campos corretamente", e_upload: "Não foi possível enviar o arquivo, tente novamente",
  e_toobig: "O arquivo é grande demais (máx. 50 MB)", e_type: "Só é possível enviar fotos e vídeos", e_count: "Você pode anexar no máximo 5 arquivos",
  newTicket: "Abrir novo ticket", myTickets: "Meus tickets", noTickets: "Você ainda não tem tickets.", category: "Assunto", description: "Descrição",
  descHint: "Descreva seu problema em detalhes...", files: "Anexar arquivos (foto / vídeo)", filesHint: "Até 5 arquivos, 50 MB cada.",
  send: "Enviar", statusOpen: "Aberto", statusClosed: "Fechado", closedExpired: "Passaram-se 24 horas, o ticket foi fechado automaticamente.", closedManual: "O ticket foi fechado.",
  timeLeft: "Tempo restante", closeTicket: "Fechar ticket", reply: "Responder", replyHint: "Escreva sua resposta...", closedNote: "Este ticket está fechado, não é possível responder.",
  back: "Voltar", staffTag: "Staff", uploading: "Enviando...", refresh: "Atualizar", ticketNo: "Ticket",
  ticketSent: "Seu ticket foi aberto. Um membro da staff responderá o mais rápido possível.",
  catAccount: "Problema de conta / login", catReport: "Denúncia de jogador", catBug: "Relato de bug", catBan: "Punição / apelação de ban", catSuggest: "Sugestão", catOther: "Outro",
  chooseRole: "Escolha o cargo para o qual quer se candidatar", roleRehber: "Guia", roleMod: "Moderador", roleAsistan: "Assistente", qCount: "perguntas",
  sendApp: "Enviar candidatura", appSent: "Sua candidatura foi recebida. A staff vai analisá-la.", optionalTag: "(opcional)", requiredFill: "Responda a todas as perguntas obrigatórias",
  playersOnline: "Jogadores online", serverOffline: "Servidor offline", statusFail: "Status indisponível", modes: "Nossos modos de jogo"
};
Q["pt"] = {
  name: "Qual é o seu nome? (Opcional)", age: "Quantos anos você tem?", mc: "Qual é o seu nome de usuário no Minecraft?", discord: "Qual é o seu nome de usuário no Discord?",
  hours: "Quantas horas por dia você pode ficar ativo?", prior: "Você já foi staff em algum outro servidor de Minecraft?",
  fight: "Como você interviria se visse dois jogadores brigando no servidor?",
  staffargue: "Como você agiria se surgisse uma discussão ou briga entre membros seniores da staff?",
  ah: "Como você apresentaria o comando /ah do nosso servidor SMP a um jogador recém-chegado?",
  tier: "Como você explicaria o sistema de tiers a um jogador recém-chegado?",
  welcome: "Como você dá as boas-vindas aos novos jogadores que entram no nosso servidor?",
  intro: "Se um novo jogador pedir que você apresente o servidor, como você descreveria o nosso servidor?",
  argue: "Como você interviria se surgisse uma discussão entre dois jogadores?",
  cheat_see: "O que você faria se visse um jogador usando hacks?",
  cheat_suspect: "O que você faria se suspeitasse que um jogador está usando hacks?",
  insult: "Como você reagiria se um jogador o insultasse?",
  staffviolate: "O que você faria se visse um membro da staff quebrando as regras?",
  contribute: "Que contribuições você poderia dar ao servidor como membro da staff?",
  friend: "Como você agiria se visse um amigo próximo ou qualquer outra pessoa quebrando as regras no servidor?",
  unfair: "Se você achasse que um jogador foi punido injustamente, que caminho seguiria?",
  info: "Como você ajudaria um jogador que quer informações sobre o servidor?",
  unknown: "O que você faria se um jogador lhe perguntasse algo que você não sabe?",
  rules: "Como você explicaria as regras a um jogador que não as conhece?",
  harass: "O que você faria se visse um jogador incomodando outro jogador?",
  nomod: "Como você agiria se ocorresse um problema sério enquanto nenhum moderador estivesse online?",
  abuse: "A que você presta atenção para não abusar das suas permissões?",
  team: "Como você resolveria um desentendimento com os colegas da equipe?",
  ideas: "Que ideias você tem para melhorar o nosso servidor?",
  why_role_rehber: "Por que você quer ser Guia?", why_role_moderator: "Por que você quer ser Moderador?", why_role_asistan: "Por que você quer ser Assistente?",
  why_choose_rehber: "Por que deveríamos escolher você como Guia?", why_choose_moderator: "Por que deveríamos escolher você como Moderador?", why_choose_asistan: "Por que deveríamos escolher você como Assistente?"
};

LANGS.push(["it", "Italiano"], ["es", "Español"], ["pt", "Português"]);

/* Son giren / çıkan oyuncular */
(function () {
  var R = {
    "tr": ["Son Giren / Çıkan Oyuncular", "Son giren oyuncular", "Son çıkan oyuncular", "Henüz kayıt yok."],
    "en-GB": ["Recent Players", "Recently joined", "Recently left", "Nothing recorded yet."],
    "fr": ["Joueurs récents", "Dernières connexions", "Dernières déconnexions", "Rien d'enregistré pour le moment."],
    "de": ["Letzte Spieler", "Zuletzt beigetreten", "Zuletzt gegangen", "Noch nichts aufgezeichnet."],
    "az": ["Son oyunçular", "Son daxil olanlar", "Son çıxanlar", "Hələ qeyd yoxdur."],
    "ru": ["Недавние игроки", "Недавно зашли", "Недавно вышли", "Пока нет записей."],
    "ro": ["Jucători recenți", "Intrați recent", "Ieșiți recent", "Încă nu există înregistrări."],
    "hi": ["हाल के खिलाड़ी", "हाल में जुड़े", "हाल में निकले", "अभी कोई रिकॉर्ड नहीं।"],
    "ar": ["أحدث اللاعبين", "دخلوا مؤخرًا", "خرجوا مؤخرًا", "لا توجد سجلات بعد."],
    "it": ["Giocatori recenti", "Entrati di recente", "Usciti di recente", "Ancora nessuna registrazione."],
    "es": ["Jugadores recientes", "Entraron recientemente", "Salieron recientemente", "Aún no hay registros."],
    "pt": ["Jogadores recentes", "Entraram recentemente", "Saíram recentemente", "Ainda não há registros."]
  };
  Object.keys(R).forEach(function (l) { T[l].recentTitle = R[l][0]; T[l].recentJoin = R[l][1]; T[l].recentLeave = R[l][2]; T[l].noPlayers = R[l][3]; });
})();

/* E-posta, güvenlik sistemi, insan doğrulaması (Türkçe + İngilizce; diğer diller şimdilik İngilizce görünür) */
T["tr"].recentJoin = "Son Giren Oyuncular";
Object.assign(T["tr"], {
  identifier: "Kullanıcı adı veya e-posta", emailLabel: "E-posta", yourEmail: "E-posta adresin", forgot: "Şifremi unuttum", backLogin: "Girişe dön",
  humanCheck: "Ben robot değilim", humanWorking: "Doğrulanıyor...", humanOk: "Doğrulandı", humanNeed: "Önce insan doğrulamasını tamamla",
  emailAdd: "E-posta ekle", emailAddInfo: "Hesabına e-posta ekle. Yazdığın adrese 6 haneli bir doğrulama kodu göndereceğiz.",
  emailChange: "E-posta değiştir", emailChangeInfo: "Güvenlik için önce hesabındaki mevcut e-postaya 6 haneli kod göndereceğiz. Sonra yeni e-postanı yazıp ona da kod göndereceğiz.",
  newEmail: "Yeni e-posta", sendNewCode: "Yeni e-postaya kod gönder", noEmailYet: "E-posta eklenmemiş",
  secOn: "Güvenlik sistemini aktif et", secOff: "Güvenlik sistemini kapat",
  secInfo: "Güvenlik sistemi (2 adımlı doğrulama) nedir?\n\nAçıkken hesabına giriş yaparken kullanıcı adı ve şifrenin yanında e-postana gönderilen 6 haneli kodu da girmen gerekir. Şifren başkasının eline geçse bile hesabına giremez. İstediğin zaman kapatabilirsin.\n\nAktif etmek için e-postana bir kod göndereceğiz.",
  secOffInfo: "Güvenlik sistemini kapatırsan giriş yaparken kod istenmeyecek. Kapatmak için e-postana bir kod göndereceğiz.",
  secEnabledDone: "Güvenlik sistemi aktif edildi. Artık girişte e-postana gelen kod istenecek.", secDisabledDone: "Güvenlik sistemi kapatıldı. Girişte kod istenmeyecek.",
  sendCode: "Kod Gönder", codeSentTo: "6 haneli kod gönderildi:", codeLabel: "6 haneli kod", confirm: "Onayla", resend: "Kodu tekrar gönder", code2fa: "Güvenlik kodu",
  emailAdded: "E-posta adresin hesabına eklendi.", emailChanged: "E-posta adresin değiştirildi.",
  resetTitle: "Şifreni sıfırla", resetEmailHint: "Hesabına kayıtlı e-posta adresini yaz.", resetSent: "Bu e-posta bir hesapta kayıtlıysa 6 haneli kod gönderildi.",
  usernameFull: "Hesabının tam kullanıcı adı", newPwSet: "Yeni şifreyi kaydet", resetDone: "Şifren değiştirildi. Artık yeni şifrenle giriş yapabilirsin.",
  e_captcha: "İnsan doğrulaması başarısız, tekrar dene", e_bad_email: "Geçerli bir e-posta adresi yaz", e_email_taken: "Bu e-posta başka bir hesapta kullanılıyor",
  e_no_email: "Önce hesabına e-posta eklemelisin", e_has_email: "Hesabında zaten e-posta var", e_bad_code: "Kod hatalı", e_expired: "Kodun süresi doldu, yeni kod iste",
  e_attempts: "Çok fazla yanlış kod girdin, yeni kod iste", e_wait: "Biraz bekleyip tekrar dene", e_mail_off: "E-posta sistemi henüz kurulmadı", e_mail_fail: "E-posta gönderilemedi, sonra tekrar dene",
  e_state: "Bu işlem şu an yapılamaz", e_bad_user_email: "Bu kullanıcı adı bu e-postaya ait değil"
});
Object.assign(T["en-GB"], {
  recentJoin: "Recently Joined Players",
  identifier: "Username or email", emailLabel: "Email", yourEmail: "Your email address", forgot: "Forgot password", backLogin: "Back to login",
  humanCheck: "I'm not a robot", humanWorking: "Verifying...", humanOk: "Verified", humanNeed: "Please complete the human check first",
  emailAdd: "Add email", emailAddInfo: "Add an email to your account. We will send a 6-digit verification code to that address.",
  emailChange: "Change email", emailChangeInfo: "For security we will first send a 6-digit code to your current email. Then you enter the new email and we send a code to it as well.",
  newEmail: "New email", sendNewCode: "Send code to new email", noEmailYet: "No email added",
  secOn: "Enable security system", secOff: "Disable security system",
  secInfo: "What is the security system (2-step verification)?\n\nWhen it is on, logging in requires the 6-digit code sent to your email in addition to your username and password. Even if someone gets your password, they cannot enter your account. You can turn it off at any time.\n\nTo enable it we will send a code to your email.",
  secOffInfo: "If you disable the security system, no code will be asked at login. To disable it we will send a code to your email.",
  secEnabledDone: "Security system enabled. Login will now ask for the code sent to your email.", secDisabledDone: "Security system disabled. Login will not ask for a code.",
  sendCode: "Send Code", codeSentTo: "6-digit code sent:", codeLabel: "6-digit code", confirm: "Confirm", resend: "Resend code", code2fa: "Security code",
  emailAdded: "Your email was added to your account.", emailChanged: "Your email was changed.",
  resetTitle: "Reset your password", resetEmailHint: "Enter the email address registered to your account.", resetSent: "If this email is registered to an account, a 6-digit code has been sent.",
  usernameFull: "Full username of your account", newPwSet: "Save new password", resetDone: "Your password was changed. You can now log in with the new password.",
  e_captcha: "Human check failed, try again", e_bad_email: "Enter a valid email address", e_email_taken: "This email is used by another account",
  e_no_email: "You must add an email to your account first", e_has_email: "Your account already has an email", e_bad_code: "Wrong code", e_expired: "The code expired, request a new one",
  e_attempts: "Too many wrong codes, request a new one", e_wait: "Please wait a bit and try again", e_mail_off: "The email system is not set up yet", e_mail_fail: "The email could not be sent, try again later",
  e_state: "This action is not possible right now", e_bad_user_email: "This username does not belong to this email"
});
Object.assign(T["tr"], {
  myApps: "Başvurularım", newApp: "Yeni Başvuru", noApps: "Henüz başvurun yok.", appNo: "Başvuru",
  stPending: "Beklemede", stAccepted: "Kabul edildi", stRejected: "Reddedildi", stCancelled: "İptal edildi",
  cancelApp: "Başvuruyu iptal et", cancelAppAsk: "Başvurun iptal edilsin mi?", noReplies: "Henüz yetkili yanıtı yok.", staffReplies: "Yetkili yanıtları",
  deleteIn: "Otomatik silinmeye kalan", deleteTicket: "Talebi sil", deleteTicketAsk: "Bu talep kalıcı olarak silinsin mi?",
  notifTicket: "Talebinize yanıt geldi", notifApp: "Başvurunuza yanıt geldi", notifAccepted: "Başvurunuz kabul edildi", notifRejected: "Başvurunuz reddedildi",
  yourAnswers: "Cevapların", e_already: "Bu rol için son 7 günde zaten başvurdun"
});
Object.assign(T["en-GB"], {
  myApps: "My applications", newApp: "New application", noApps: "You have no applications yet.", appNo: "Application",
  stPending: "Pending", stAccepted: "Accepted", stRejected: "Rejected", stCancelled: "Cancelled",
  cancelApp: "Cancel application", cancelAppAsk: "Cancel your application?", noReplies: "No staff reply yet.", staffReplies: "Staff replies",
  deleteIn: "Time until automatic deletion", deleteTicket: "Delete ticket", deleteTicketAsk: "Delete this ticket permanently?",
  notifTicket: "Your ticket has a reply", notifApp: "Your application has a reply", notifAccepted: "Your application was accepted", notifRejected: "Your application was rejected",
  yourAnswers: "Your answers", e_already: "You already applied for this role in the last 7 days"
});
Object.assign(T["tr"], {
  penalties: "Ceza Duyuruları", penAll: "Tümü", pnWarn: "Uyarı", pnMute: "Mute", pnBan: "Ban", pnKick: "Kick", pnIpwarn: "IP Uyarı", pnIpmute: "IP Mute", pnIpban: "IP Ban",
  penRecent: "Son Cezalar", penMine: "Benim Cezalarım", penNone: "Henüz kayıt yok.", penMineNone: "Hesabında uyarı, mute, ban veya kick kaydı yok. 🎉", penMineLogin: "Kendi cezalarını görmek için giriş yap.",
  penReason: "Sebep", penBy: "Yetkili", penDur: "Süre", penActive: "Aktif", penEnded: "Bitti", penMore: "Daha fazla göster", penPerm: "Kalıcı", penLoadErr: "Ceza kayıtları şu an yüklenemedi."
});
Object.assign(T["en-GB"], {
  penalties: "Punishments", penAll: "All", pnWarn: "Warning", pnMute: "Mute", pnBan: "Ban", pnKick: "Kick", pnIpwarn: "IP Warning", pnIpmute: "IP Mute", pnIpban: "IP Ban",
  penRecent: "Recent Punishments", penMine: "My Punishments", penNone: "No records yet.", penMineNone: "Your account has no warnings, mutes, bans or kicks. 🎉", penMineLogin: "Log in to see your own punishments.",
  penReason: "Reason", penBy: "Staff", penDur: "Duration", penActive: "Active", penEnded: "Ended", penMore: "Show more", penPerm: "Permanent", penLoadErr: "Punishment records could not be loaded right now."
});
Object.assign(T["tr"], { penStats: "Genel İstatistik", penTotal: "Toplam ceza", penEnded: "Süresi doldu", penRemoved: "Kaldırıldı" });
Object.assign(T["en-GB"], { penStats: "Overall Statistics", penTotal: "Total punishments", penEnded: "Expired", penRemoved: "Removed" });
Object.assign(T["tr"], { logoutAsk: "Gerçekten hesabından çıkış yapmak istiyor musun?", logoutYes: "Evet, Çıkış Yap", cancelBtn: "İptal Et" });
Object.assign(T["en-GB"], { logoutAsk: "Do you really want to log out of your account?", logoutYes: "Yes, Log Out", cancelBtn: "Cancel" });

Q["tr"].device = "Oyunu hangi cihazdan oynuyorsun? (PC, telefon, tablet, konsol...)";
Q["en-GB"].device = "Which device do you play on? (PC, phone, tablet, console...)";
Q["fr"].device = "Sur quel appareil joues-tu ? (PC, téléphone, tablette, console...)";
Q["de"].device = "Auf welchem Gerät spielst du? (PC, Handy, Tablet, Konsole...)";
Q["az"].device = "Oyunu hansı cihazdan oynayırsan? (PC, telefon, planşet, konsol...)";
Q["ru"].device = "На каком устройстве ты играешь? (ПК, телефон, планшет, консоль...)";
Q["ro"].device = "Pe ce dispozitiv joci? (PC, telefon, tabletă, consolă...)";
Q["hi"].device = "आप किस डिवाइस से खेलते हैं? (पीसी, फोन, टैबलेट, कंसोल...)";
Q["ar"].device = "على أي جهاز تلعب؟ (كمبيوتر، هاتف، جهاز لوحي، منصة ألعاب...)";
Q["it"].device = "Da quale dispositivo giochi? (PC, telefono, tablet, console...)";
Q["es"].device = "¿Desde qué dispositivo juegas? (PC, móvil, tableta, consola...)";
Q["pt"].device = "Em que dispositivo você joga? (PC, celular, tablet, console...)";
Object.assign(T["tr"], { liveMap: "Canlı Harita" });
Object.assign(T["en-GB"], { liveMap: "Live Map" });
Object.assign(T["tr"], { liveMap: "Towny Canlı Harita", dcRequired: "DİSCORD GEREKLİ! Discord hesabın yoksa başvurun kabul edilmez." });
Object.assign(T["en-GB"], { liveMap: "Towny Live Map", dcRequired: "DISCORD REQUIRED! Applications without a Discord account will not be accepted." });
(function () {
  var M = {
    fr: ["Carte en direct Towny", "DISCORD OBLIGATOIRE ! Sans compte Discord, ta candidature ne sera pas acceptée."],
    de: ["Towny Live-Karte", "DISCORD ERFORDERLICH! Ohne Discord-Konto wird deine Bewerbung nicht akzeptiert."],
    az: ["Towny Canlı Xəritə", "DISCORD LAZIMDIR! Discord hesabın yoxdursa müraciətin qəbul edilməyəcək."],
    ru: ["Живая карта Towny", "НУЖЕН DISCORD! Без аккаунта Discord заявка не будет принята."],
    ro: ["Hartă live Towny", "DISCORD OBLIGATORIU! Fără cont Discord, aplicația ta nu va fi acceptată."],
    hi: ["Towny लाइव मैप", "डिस्कॉर्ड ज़रूरी है! डिस्कॉर्ड अकाउंट के बिना आपका आवेदन स्वीकार नहीं किया जाएगा।"],
    ar: ["خريطة Towny المباشرة", "ديسكورد مطلوب! لن يتم قبول طلبك بدون حساب ديسكورد."],
    it: ["Mappa live Towny", "DISCORD OBBLIGATORIO! Senza un account Discord la tua candidatura non verrà accettata."],
    es: ["Mapa en vivo Towny", "¡DISCORD OBLIGATORIO! Sin cuenta de Discord tu solicitud no será aceptada."],
    pt: ["Mapa ao vivo Towny", "DISCORD OBRIGATÓRIO! Sem conta do Discord sua candidatura não será aceita."]
  };
  Object.keys(M).forEach(function (l) { if (T[l]) { T[l].liveMap = M[l][0]; T[l].dcRequired = M[l][1]; } });
})();
Object.assign(T["tr"], { wantedLbl: "Aranan", applicantsLbl: "Başvuran kişi", roleClosed: "Şu an bu yetki için başvurular kapalı.", e_role_closed: "Şu an bu yetki için başvurular kapalı." });
Object.assign(T["en-GB"], { wantedLbl: "Wanted", applicantsLbl: "Applicants", roleClosed: "Applications for this role are currently closed.", e_role_closed: "Applications for this role are currently closed." });
Object.assign(T["tr"], { modeMini: "Bedwars, Skywars ve OneBlock oyun modları burada.", modePvp: "Kendini PVP'de geliştirmek istiyorsan PVPBOT sunucusuna gir." });
Object.assign(T["en-GB"], { modeMini: "Bedwars, Skywars and OneBlock game modes live here.", modePvp: "Want to improve your PVP skills? Join the PVPBOT server." });

/* Güvenlik ayarları, kod ile giriş, SSS */
Object.assign(T.tr, {"bell": "Bildirimler / Duyurular", "noUpdates": "Henüz bildirim ya da duyuru yok.", "secSettings": "⚙ Ayarlar", "save": "Kaydet", "saved": "Kaydedildi.", "setSecTitle": "Giriş güvenliği", "setMaxFails": "Şifre deneme hakkı", "setMaxFailsHint": "Oyunda art arda bu kadar yanlış şifre girilirse oyuncu sunucudan atılır. 1 yaparsan tek yanlışta atılır.", "setLockMin": "Kilit süresi (dakika)", "setLockMinHint": "Deneme hakkı bitince hesap bu kadar dakika kilitlenir. 0 yazarsan sadece oyundan atılır, kilitlenmez.", "setFreeze": "Hesabı dondur", "setFreezeHint": "Açıksa hesabına Minecraft üzerinden hiç girilemez. Tekrar girebilmek için buradan kapatman gerekir.", "setLockedNow": "Hesabın şu an kilitli. Bitiş:", "setUnlock": "Kilidi kaldır", "setConv": "Kolaylıklar", "setRemember": "Beni hatırla", "setRememberHint": "Açıksa en son girdiğin IP ile girince /login sorulmaz. Başka IP için şifre sorulur.", "setIps": "Güvenilen IP adresleri", "setIpsHint": "Virgülle ayır, en fazla 5 tane. Bu IP'lerden girince /login sorulmaz (Beni hatırla açık olmalı). Şu anki IP'in:", "setCodeLogin": "Kod ile giriş", "setCodeLoginHint": "Oyundayken siteye girişte \"Kod gönder\" ile 8 haneli kod alabilirsin. Kapatırsan kimse sana kod gönderemez. Oyunda /kodkapat ve /kodaktif da aynısını yapar.", "setNotifTitle": "Bildirimler", "setNotif": "Güvenlik bildirimleri", "setNotifHint": "Giriş, kilit ve şüpheli deneme bildirimlerini zilde göster.", "setAnn": "Duyurular", "setAnnHint": "Yetkililerin duyurularını zilde göster.", "qcLink": "Oyundayım, şifre yerine kod gönder", "qcTitle": "Kodla giriş", "qcInfo": "Şu an oyundaysan kullanıcı adını yaz; oyunda sana 8 haneli bir kod gelir. Kodu buraya girince şifresiz giriş yaparsın.", "qcSend": "Kod gönder", "qcSent": "Kod oyuna gönderildi. Oyundaki sohbete bak.", "qcCode": "8 haneli kod", "qcLeft": "Kalan süre:", "e_not_online": "Bu oyuncu şu an oyunda değil.", "e_qc_off": "Kod gönderimi bu oyuncuda devre dışı.", "e_qc_wait": "Biraz bekleyip tekrar dene.", "e_frozen": "Bu hesap dondurulmuş.", "faqTitle": "Bilgilendirme", "faqQ1": "Siteye nasıl giriş yapılır?", "faqA1": "Sağ üstteki 👤 simgesine bas. Oyundaki kullanıcı adın ve şifrenle giriş yap. Hesabın yoksa Kayıt sekmesinden oluştur ya da önce oyunda /register ile kayıt ol.", "faqQ2": "2FA (2 adımlı doğrulama) ne demek?", "faqA2": "Şifre bilinse bile giriş için e-postana gelen 6 haneli kodu da istemesidir. E-posta eklediysen profil menüsünden açabilirsin. Açıkken oyuna başkası senin şifrenle girmeye çalışırsa e-postana kod gider, kodu bilmeden giremez.", "faqQ3": "\"Kod gönder\" ne işe yarar?", "faqA3": "Oyundaysan ve şifreni yazmaya üşeniyorsan: giriş ekranında \"Kod gönder\"e bas, kullanıcı adını yaz. Oyunda sana 8 haneli bir kod gelir (1 dk 30 sn geçerli). Kodu siteye yazınca şifresiz giriş yaparsın.", "faqQ4": "Biri bana sürekli kod gönderiyorsa ne yapmalıyım?", "faqA4": "Oyunda /kodkapat yaz ya da Ayarlar > Kod ile giriş seçeneğini kapat. Geri açmak için /kodaktif yaz. Varsayılan olarak açıktır.", "faqQ5": "Oyunda lobiye nasıl dönerim?", "faqA5": "Herhangi bir sunucudayken /lobi yaz.", "faqQ6": "E-posta eklemezsem ne olur?", "faqA6": "E-posta zorunlu değil ama şifreni unutursan ya da hesabın çalınırsa kurtarma imkânımız olmaz; bundan biz sorumlu değiliz. 2FA da e-posta olmadan açılamaz.", "faqQ7": "Hesabımı nasıl güvene alırım?", "faqA7": "1) E-posta ekle ve doğrula. 2) 2FA aç. 3) Ayarlar'dan deneme hakkını ve kilit süresini belirle. 4) Şifreni kimseyle paylaşma, başka sitelerde kullandığın şifreyi kullanma.", "faqQ8": "Deneme hakkı ve kilit nedir?", "faqA8": "Oyunda şifreyi art arda yanlış girersen sunucudan atılırsın. Hakkın bitince hesap seçtiğin süre kadar kilitlenir, bu sürede o hesaba girilemez. İkisini de Ayarlar'dan değiştirebilirsin.", "faqQ9": "Hesabı dondur ne demek?", "faqA9": "Açıkken hesabına Minecraft üzerinden girilemez. Girmek istediğinde sitede Ayarlar'dan dondurmayı kapatman gerekir. Uzun süre oynamayacaksan ya da şüphelendiysen işe yarar.", "faqQ10": "\"Beni hatırla\" ne yapar?", "faqA10": "En son girdiğin IP adresini kaydeder. Aynı IP ile girince /login sorulmaz. İstersen Ayarlar'dan güvenilen IP adreslerini kendin de yazabilirsin. Ortak bilgisayar ya da ortak internette açma.", "faqQ11": "Bildirimleri ve duyuruları kapatabilir miyim?", "faqA11": "Evet. Ayarlar'dan güvenlik bildirimlerini ve yetkili duyurularını ayrı ayrı kapatabilirsin. Bildirimler ve duyurular sadece giriş yapmış hesaplara gösterilir.", "faqQ12": "Şifremi unuttum, ne yapmalıyım?", "faqA12": "Giriş ekranında \"Şifremi unuttum\"a bas, hesabındaki e-postayı yaz, gelen kodla yeni şifre belirle. E-postan yoksa Discord'dan yetkililere ulaş.", "faqQ13": "Bedrock oyuncuları nasıl giriş yapar?", "faqA13": "Bedrock kullanıcı adının başında \".\" olur (örnek: .Ahmet). Oyunda aynı giriş ekranı çıkar; site girişi de aynı kullanıcı adıyla yapılır.", "faqQ14": "Launcher ile girersem /login sorulur mu?", "faqA14": "YediliNETWORK Launcher ile (sadece kendi hesabınla) girersen /login sorulmaz. Hesabın dondurulmuşsa ya da kilitliyse launcher da giremez."});
Object.assign(T["en-GB"], {"bell": "Notifications / Announcements", "noUpdates": "No notifications or announcements yet.", "secSettings": "⚙ Settings", "save": "Save", "saved": "Saved.", "setSecTitle": "Login security", "setMaxFails": "Password attempts", "setMaxFailsHint": "If this many wrong passwords are entered in a row in-game, the player is kicked. Set 1 to kick on the first mistake.", "setLockMin": "Lock time (minutes)", "setLockMinHint": "When attempts run out the account is locked for this long. 0 = only kick, no lock.", "setFreeze": "Freeze account", "setFreezeHint": "When on, nobody can join with this account in Minecraft. Turn it off here to play again.", "setLockedNow": "Your account is locked now. Until:", "setUnlock": "Remove lock", "setConv": "Convenience", "setRemember": "Remember me", "setRememberHint": "When on, joining from your last IP skips /login. Other IPs still ask for the password.", "setIps": "Trusted IP addresses", "setIpsHint": "Comma separated, up to 5. Joining from these skips /login (Remember me must be on). Your IP now:", "setCodeLogin": "Login by code", "setCodeLoginHint": "While in-game you can get an 8-digit code via \"Send code\" on the site. Turn off so nobody can send you codes. /kodkapat and /kodaktif in-game do the same.", "setNotifTitle": "Notifications", "setNotif": "Security notifications", "setNotifHint": "Show login, lock and suspicious attempt notifications in the bell.", "setAnn": "Announcements", "setAnnHint": "Show staff announcements in the bell.", "qcLink": "I am in-game, send a code instead", "qcTitle": "Login by code", "qcInfo": "If you are in-game now, type your username; an 8-digit code arrives in-game. Enter it here to log in without a password.", "qcSend": "Send code", "qcSent": "Code sent in-game. Check the chat.", "qcCode": "8-digit code", "qcLeft": "Time left:", "e_not_online": "This player is not in-game right now.", "e_qc_off": "Code sending is disabled for this player.", "e_qc_wait": "Wait a moment and try again.", "e_frozen": "This account is frozen.", "faqTitle": "Information", "faqQ1": "How do I log in to the site?", "faqA1": "Tap the 👤 icon at the top right and log in with your in-game username and password. If you have no account, register there or use /register in-game first.", "faqQ2": "What is 2FA?", "faqA2": "Even if someone knows your password, a 6-digit code emailed to you is also required. You need an email on the account; turn it on from the profile menu.", "faqQ3": "What does \"Send code\" do?", "faqA3": "If you are in-game, tap \"Send code\" on the login screen and type your username. An 8-digit code arrives in-game (valid 1 min 30 s). Enter it on the site to log in without a password.", "faqQ4": "Someone keeps sending me codes. What now?", "faqA4": "Type /kodkapat in-game or turn off Login by code in Settings. /kodaktif turns it back on. It is on by default.", "faqQ5": "How do I return to the lobby?", "faqA5": "Type /lobi on any server.", "faqQ6": "What if I do not add an email?", "faqA6": "Email is optional, but if you forget your password or the account is stolen we cannot recover it and we are not responsible. 2FA also needs an email.", "faqQ7": "How do I secure my account?", "faqA7": "1) Add and verify an email. 2) Turn on 2FA. 3) Set attempts and lock time in Settings. 4) Never share your password or reuse one from other sites.", "faqQ8": "What are attempts and lock?", "faqA8": "Too many wrong passwords in a row kick you from the server. When attempts run out the account is locked for the time you chose. Change both in Settings.", "faqQ9": "What does Freeze account mean?", "faqA9": "While on, the account cannot join from Minecraft. Turn it off in Settings on the site to play again. Useful when away or if you suspect something.", "faqQ10": "What does \"Remember me\" do?", "faqA10": "It saves the IP you last joined from. Joining from it skips /login. You can also enter trusted IPs in Settings. Do not enable on shared networks.", "faqQ11": "Can I turn off notifications and announcements?", "faqA11": "Yes, separately in Settings. They are only shown to logged-in accounts.", "faqQ12": "I forgot my password.", "faqA12": "Tap \"Forgot password\" on the login screen, enter your account email, and set a new password with the code. No email? Contact staff on Discord.", "faqQ13": "How do Bedrock players log in?", "faqA13": "Bedrock names start with \".\" (e.g. .Ahmet). The same login screen appears in-game and the site login uses the same name.", "faqQ14": "Does the launcher ask for /login?", "faqA14": "Joining with the YediliNETWORK Launcher (your own account) skips /login. A frozen or locked account cannot auto-login either."});
