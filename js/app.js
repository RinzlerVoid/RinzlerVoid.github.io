(() => {
  "use strict";

  const LANG_KEY = "nekronex-language-v3";
  const COOKIE_KEY = "nekronex-cookie-consent-v3";
  // Only a one-use, tab-local transfer when the visitor chooses a language
  // that needs a new document. Never put form content in a URL.
  const DRAFT_HANDOFF_KEY = "nekronex-support-language-handoff-v1";
  const DRAFT_HANDOFF_TTL = 120000;
  const supportTransferCopy = {
    es: { notice: "Al cambiar hacia o desde el sueco, el borrador se conserva temporalmente en esta pestaña y se elimina del almacenamiento al recuperarlo.", blocked: "No se puede conservar tu borrador al cambiar de idioma. ¿Cambiar de todos modos y descartar el borrador?" },
    en: { notice: "When switching to or from Swedish, the draft is held temporarily in this tab and removed from storage when restored.", blocked: "Your draft cannot be kept during this language change. Switch anyway and discard the draft?" },
    pt: { notice: "Ao mudar para o sueco ou sair dele, o rascunho fica temporariamente nesta aba e é removido do armazenamento ao ser restaurado.", blocked: "Não foi possível conservar seu rascunho ao mudar de idioma. Trocar mesmo assim e descartar o rascunho?" },
    de: { notice: "Beim Wechsel zu oder von Schwedisch bleibt der Entwurf vorübergehend in diesem Tab und wird beim Wiederherstellen aus dem Speicher gelöscht.", blocked: "Dein Entwurf kann beim Sprachwechsel nicht erhalten bleiben. Trotzdem wechseln und den Entwurf verwerfen?" },
    fr: { notice: "Lors du passage au suédois ou depuis le suédois, le brouillon est conservé temporairement dans cet onglet puis retiré du stockage lors de sa restauration.", blocked: "Votre brouillon ne peut pas être conservé lors du changement de langue. Changer quand même et supprimer le brouillon ?" },
    id: { notice: "Saat beralih ke atau dari bahasa Swedia, draf disimpan sementara di tab ini dan dihapus dari penyimpanan setelah dipulihkan.", blocked: "Draf Anda tidak dapat dipertahankan saat mengganti bahasa. Tetap ganti dan buang draf?" },
    sv: { notice: "När du byter till eller från svenska sparas utkastet tillfälligt i den här fliken och tas bort från lagringen när det återställs.", blocked: "Utkastet kan inte bevaras vid språkbytet. Vill du ändå byta språk och kasta utkastet?" }
  };
  const supportDraftNotice = {
    es: "El aviso de privacidad se abre en otra pestaña. Si recargas o abandonas esta página con un borrador, tu navegador puede pedirte confirmación. No se guarda permanentemente.",
    en: "The privacy notice opens in another tab. If you reload or leave this page with an unfinished draft, your browser may ask you to confirm. It is not permanently saved.",
    pt: "O aviso de privacidade abre em outra aba. Ao recarregar ou sair desta página com um rascunho, seu navegador pode pedir confirmação. Ele não é salvo permanentemente.",
    de: "Der Datenschutzhinweis öffnet sich in einem anderen Tab. Wenn du diese Seite mit einem Entwurf neu lädst oder verlässt, kann dein Browser um Bestätigung bitten. Er wird nicht dauerhaft gespeichert.",
    fr: "L’avis de confidentialité s’ouvre dans un autre onglet. Si vous rechargez ou quittez cette page avec un brouillon, votre navigateur peut demander une confirmation. Il n’est pas enregistré de façon permanente.",
    id: "Pemberitahuan privasi terbuka di tab lain. Jika Anda memuat ulang atau meninggalkan halaman ini dengan draf, browser dapat meminta konfirmasi. Draf tidak disimpan secara permanen.",
    sv: "Integritetsmeddelandet öppnas i en annan flik. Om du laddar om eller lämnar sidan med ett utkast kan webbläsaren be om bekräftelse. Utkastet sparas inte permanent."
  };
  // Keep essential support copy available even when the route catalog and recovery both fail.
  const supportEssentialCopy = {"es":{"privacy":"Política de privacidad","nx_sp_invalid":"Revisa los campos obligatorios y la dirección de correo.","nx_sp_privacy":"No incluyas contraseñas, tokens ni datos sensibles.","nx_sp_channel":"Contacto por correo electrónico","nx_sp_delivery":"Al continuar se abrirá tu aplicación de correo; podrás revisar y enviar el mensaje.","nx_sp_launcher":"NEKRONEX Launcher","nx_sp_launcher_template":"Tengo problemas al instalar el Launcher.","nx_sp_launcher_account":"Necesito ayuda con mi cuenta del Launcher.","nx_sp_launcher_game":"Minecraft no se inicia correctamente.","nx_sp_launcher_mods":"Tengo un problema con una instancia o un modpack.","nx_sp_contact_about":"Consulta sobre","nx_sp_partner_message":"Hola, quisiera consultar sobre el catálogo de {product}.\n\nReferencia o categoría de interés:","nx_sp_details":"Datos de la solicitud","nx_sp_email_action":"Preparar correo"},"en":{"privacy":"Privacy policy","nx_sp_invalid":"Check the required fields and email address.","nx_sp_privacy":"Do not include passwords, tokens or sensitive data.","nx_sp_channel":"Email support","nx_sp_delivery":"Continuing opens your email application so you can review and send the message.","nx_sp_launcher":"NEKRONEX Launcher","nx_sp_launcher_template":"I have trouble installing the Launcher.","nx_sp_launcher_account":"I need help with my Launcher account.","nx_sp_launcher_game":"Minecraft does not start correctly.","nx_sp_launcher_mods":"I have a problem with an instance or modpack.","nx_sp_contact_about":"Inquiry about","nx_sp_partner_message":"Hello, I would like to ask about the {product} catalog.\n\nReference or category of interest:","nx_sp_details":"Request details","nx_sp_email_action":"Prepare email"},"pt":{"privacy":"Política de privacidade","nx_sp_invalid":"Confira os campos obrigatórios e o endereço de e-mail.","nx_sp_privacy":"Não inclua senhas, tokens nem dados sensíveis.","nx_sp_channel":"Suporte por e-mail","nx_sp_delivery":"Ao continuar, seu aplicativo de e-mail será aberto para revisar e enviar a mensagem.","nx_sp_launcher":"NEKRONEX Launcher","nx_sp_launcher_template":"Tenho problemas ao instalar o Launcher.","nx_sp_launcher_account":"Preciso de ajuda com minha conta do Launcher.","nx_sp_launcher_game":"O Minecraft não inicia corretamente.","nx_sp_launcher_mods":"Tenho um problema com uma instância ou modpack.","nx_sp_contact_about":"Consulta sobre","nx_sp_partner_message":"Olá, gostaria de consultar o catálogo de {product}.\n\nReferência ou categoria de interesse:","nx_sp_details":"Dados da solicitação","nx_sp_email_action":"Preparar e-mail"},"de":{"privacy":"Datenschutz","nx_sp_invalid":"Prüfe die Pflichtfelder und die E-Mail-Adresse.","nx_sp_privacy":"Gib keine Passwörter, Tokens oder sensiblen Daten an.","nx_sp_channel":"Kontakt per E-Mail","nx_sp_delivery":"Beim Fortfahren öffnet sich dein E-Mail-Programm, damit du die Nachricht prüfen und senden kannst.","nx_sp_launcher":"NEKRONEX Launcher","nx_sp_launcher_template":"Ich habe Probleme bei der Installation des Launchers.","nx_sp_launcher_account":"Ich brauche Hilfe mit meinem Launcher-Konto.","nx_sp_launcher_game":"Minecraft startet nicht richtig.","nx_sp_launcher_mods":"Ich habe ein Problem mit einer Instanz oder einem Modpack.","nx_sp_contact_about":"Anfrage zu","nx_sp_partner_message":"Hallo, ich möchte mich zum Katalog von {product} erkundigen.\n\nReferenz oder gewünschte Kategorie:","nx_sp_details":"Angaben zur Anfrage","nx_sp_email_action":"E-Mail vorbereiten"},"fr":{"privacy":"Politique de confidentialité","nx_sp_invalid":"Vérifiez les champs obligatoires et l’adresse e-mail.","nx_sp_privacy":"N’indiquez aucun mot de passe, jeton ou donnée sensible.","nx_sp_channel":"Assistance par e-mail","nx_sp_delivery":"Votre application de messagerie s’ouvrira pour vous permettre de vérifier et d’envoyer le message.","nx_sp_launcher":"NEKRONEX Launcher","nx_sp_launcher_template":"J’ai des difficultés à installer le Launcher.","nx_sp_launcher_account":"J’ai besoin d’aide avec mon compte Launcher.","nx_sp_launcher_game":"Minecraft ne démarre pas correctement.","nx_sp_launcher_mods":"J’ai un problème avec une instance ou un modpack.","nx_sp_contact_about":"Demande concernant","nx_sp_partner_message":"Bonjour, je souhaite obtenir des renseignements sur le catalogue de {product}.\n\nRéférence ou catégorie souhaitée :","nx_sp_details":"Détails de la demande","nx_sp_email_action":"Préparer l’e-mail"},"id":{"privacy":"Kebijakan privasi","nx_sp_invalid":"Periksa kolom wajib dan alamat email.","nx_sp_privacy":"Jangan sertakan kata sandi, token, atau data sensitif.","nx_sp_channel":"Dukungan melalui email","nx_sp_delivery":"Aplikasi email Anda akan dibuka agar Anda dapat meninjau dan mengirim pesan.","nx_sp_launcher":"NEKRONEX Launcher","nx_sp_launcher_template":"Saya mengalami masalah saat memasang Launcher.","nx_sp_launcher_account":"Saya memerlukan bantuan dengan akun Launcher.","nx_sp_launcher_game":"Minecraft tidak dapat dimulai dengan benar.","nx_sp_launcher_mods":"Saya mengalami masalah dengan instans atau modpack.","nx_sp_contact_about":"Pertanyaan tentang","nx_sp_partner_message":"Halo, saya ingin bertanya tentang katalog {product}.\n\nReferensi atau kategori yang diminati:","nx_sp_details":"Detail permintaan","nx_sp_email_action":"Siapkan email"},"sv":{"privacy":"Integritetspolicy","nx_sp_invalid":"Kontrollera de obligatoriska fälten och e-postadressen.","nx_sp_privacy":"Skicka inte lösenord, åtkomsttoken eller känsliga uppgifter.","nx_sp_channel":"Support via e-post","nx_sp_delivery":"När du fortsätter öppnas ditt e-postprogram, där du kan läsa igenom och skicka meddelandet.","nx_sp_launcher":"NEKRONEX Launcher","nx_sp_launcher_template":"Jag har problem med att installera Launcher.","nx_sp_launcher_account":"Jag behöver hjälp med mitt Launcher-konto.","nx_sp_launcher_game":"Minecraft startar inte som det ska.","nx_sp_launcher_mods":"Jag har problem med en instans eller ett moddpaket.","nx_sp_contact_about":"Förfrågan om","nx_sp_partner_message":"Hej! Jag har en fråga om katalogen för {product}.\n\nExempel eller kategori som intresserar mig:","nx_sp_details":"Uppgifter om förfrågan","nx_sp_email_action":"Förbered e-postmeddelande"}};
  const supportActionsCopy = {"es":{"replace":"Esta plantilla reemplazará el mensaje que escribiste. ¿Quieres continuar?","required":"Escribe un texto que no esté compuesto solo por espacios."},"en":{"replace":"This template will replace the message you wrote. Do you want to continue?","required":"Enter text that is not just spaces."},"pt":{"replace":"Este modelo substituirá a mensagem que você escreveu. Deseja continuar?","required":"Digite um texto que não contenha apenas espaços."},"de":{"replace":"Diese Vorlage ersetzt deine bereits geschriebene Nachricht. Möchtest du fortfahren?","required":"Gib einen Text ein, der nicht nur aus Leerzeichen besteht."},"fr":{"replace":"Ce modèle remplacera le message que vous avez écrit. Voulez-vous continuer ?","required":"Saisissez un texte qui ne contient pas uniquement des espaces."},"id":{"replace":"Templat ini akan mengganti pesan yang telah Anda tulis. Lanjutkan?","required":"Masukkan teks yang tidak hanya berisi spasi."},"sv":{"replace":"Den här mallen ersätter meddelandet du har skrivit. Vill du fortsätta?","required":"Skriv en text som inte bara består av blanksteg."}};
  const supportCopy = lang => Object.assign({}, supportEssentialCopy[lang] || supportEssentialCopy.es, window.translations?.[lang] || {});
  const supportPrivacy = {
    "es": {
      "purpose": "Los datos que incluyás se usan para atender tu consulta. Esta web no envía el formulario: prepara un borrador en tu aplicación de correo.",
      "name": "Nombre (opcional)",
      "email": "Correo alternativo (opcional)"
    },
    "en": {
      "purpose": "The details you include are used to handle your request. This site doesn’t submit the form; it opens a draft in your email app.",
      "name": "Name (optional)",
      "email": "Alternative reply email (optional)"
    },
    "pt": {
      "purpose": "Os dados que você incluir serão usados para atender à sua solicitação. O site não envia o formulário: ele abre um rascunho no seu aplicativo de e-mail.",
      "name": "Nome (opcional)",
      "email": "E-mail alternativo (opcional)"
    },
    "de": {
      "purpose": "Deine Angaben werden zur Bearbeitung deiner Anfrage verwendet. Die Website sendet das Formular nicht ab, sondern öffnet einen Entwurf in deiner E-Mail-App.",
      "name": "Name (optional)",
      "email": "Alternative E-Mail-Adresse (optional)"
    },
    "fr": {
      "purpose": "Les informations saisies servent à traiter votre demande. Ce site n’envoie pas le formulaire : il ouvre un brouillon dans votre application de messagerie.",
      "name": "Nom (facultatif)",
      "email": "Adresse de réponse secondaire (facultative)"
    },
    "id": {
      "purpose": "Data yang Anda sertakan digunakan untuk menangani permintaan Anda. Situs ini tidak mengirim formulir; situs membuka draf di aplikasi email Anda.",
      "name": "Nama (opsional)",
      "email": "Email balasan alternatif (opsional)"
    },
    "sv": {
      "purpose": "Uppgifterna du anger används för att hantera din förfrågan. Webbplatsen skickar inte formuläret utan öppnar ett utkast i din e-postapp.",
      "name": "Namn (valfritt)",
      "email": "Alternativ e-postadress (valfritt)"
    }
  };
  const langLabels = {
    es: { flag: "es", name: "Español" },
    en: { flag: "en", name: "English" },
    pt: { flag: "pt", name: "Português Brasileiro" },
    de: { flag: "de", name: "Deutsch" },
    fr: { flag: "fr", name: "Français" },
    id: { flag: "id", name: "Indonesia" },
    sv: { flag: "sv", name: "Svenska" }
  };
  // Windows doesn't render flag emoji as pictures (it falls back to
  // showing the raw two-letter code, e.g. "ES"), so the flag is a real
  // SVG image instead of relying on emoji font support.
  // Absolute asset paths keep the active language flag working on every clean route.
  const flagPath = (code) => `/assets/flags/${code}.svg`;

  const partnerSupportTemplates = {
    es: { urban: ["Consulta sobre chalecos de Urban Studio", "Consulta sobre vehículos personalizados", "Consulta sobre ropa y accesorios", "Consulta sobre scripts o recursos"], mellis: ["Consulta sobre vehículos de Melli’s Store", "Consulta sobre cadenas y joyería", "Consulta sobre accesorios del catálogo", "Consulta sobre disponibilidad de productos"] },
    en: { urban: ["Urban Studio vest inquiry", "Custom vehicle inquiry", "Clothing and accessory inquiry", "Scripts or resources inquiry"], mellis: ["Melli’s Store vehicle inquiry", "Chains and jewelry inquiry", "Catalog accessories inquiry", "Product availability inquiry"] },
    pt: { urban: ["Consulta sobre coletes da Urban Studio", "Consulta sobre veículos personalizados", "Consulta sobre roupas e acessórios", "Consulta sobre scripts e recursos"], mellis: ["Consulta sobre veículos da Melli’s Store", "Consulta sobre correntes e joias", "Consulta sobre acessórios do catálogo", "Consulta sobre disponibilidade"] },
    de: { urban: ["Anfrage zu Westen von Urban Studio", "Anfrage zu Fahrzeugdesigns", "Anfrage zu Kleidung und Accessoires", "Anfrage zu Skripten und Ressourcen"], mellis: ["Anfrage zu Fahrzeugen von Melli’s Store", "Anfrage zu Ketten und Schmuck", "Anfrage zu Katalog-Accessoires", "Anfrage zur Verfügbarkeit"] },
    fr: { urban: ["Demande sur les gilets Urban Studio", "Demande sur les véhicules personnalisés", "Demande sur les vêtements et accessoires", "Demande sur les scripts et ressources"], mellis: ["Demande sur les véhicules Melli’s Store", "Demande sur les chaînes et bijoux", "Demande sur les accessoires du catalogue", "Demande de disponibilité"] },
    id: { urban: ["Pertanyaan tentang rompi Urban Studio", "Pertanyaan tentang kendaraan kustom", "Pertanyaan tentang pakaian dan aksesori", "Pertanyaan tentang skrip dan sumber daya"], mellis: ["Pertanyaan tentang kendaraan Melli’s Store", "Pertanyaan tentang rantai dan perhiasan", "Pertanyaan tentang aksesori katalog", "Pertanyaan ketersediaan produk"] }
  };
  const uiText = {
    es: { support: "Soporte", response: "Respuesta habitual en 24 horas", category: "Categoría", technical: "Soporte técnico", bug: "Reportar un error", general: "Consulta general", other: "Otro", urban: "Urban Studio", mellis: "Melli’s Store", templates: "Plantillas rápidas", name: "Nombre", email: "Email", subject: "Asunto", message: "Mensaje", back: "Cerrar", send: "Enviar solicitud", sending: "Enviando…", sent: "Solicitud preparada. Se abrirá tu correo para enviarla.", missing: "Completa los campos obligatorios.", placeholderName: "Tu nombre", placeholderEmail: "tu@email.com", placeholderSubject: "Resume brevemente tu problema", placeholderMessage: "Cuéntanos qué ocurre y qué esperabas que ocurriera…", audioOn: "Sonido activado", audioOff: "Sonido desactivado", audio: "Sonido" },
    en: { support: "Support", response: "Typical response within 24 hours", category: "Category", technical: "Technical support", bug: "Report a bug", general: "General inquiry", other: "Other", urban: "Urban Studio", mellis: "Melli’s Store", templates: "Quick templates", name: "Name", email: "Email", subject: "Subject", message: "Message", back: "Close", send: "Send request", sending: "Sending…", sent: "Request prepared. Your email client will open to send it.", missing: "Complete the required fields.", placeholderName: "Your name", placeholderEmail: "you@email.com", placeholderSubject: "Briefly summarize the issue", placeholderMessage: "Tell us what happened and what you expected…", audioOn: "Audio enabled", audioOff: "Audio disabled", audio: "Audio" },
    pt: { support: "Suporte", response: "Resposta habitual em 24 horas", category: "Categoria", technical: "Suporte técnico", bug: "Relatar um erro", general: "Consulta geral", other: "Outro", urban: "Urban Studio", mellis: "Melli’s Store", templates: "Modelos rápidos", name: "Nome", email: "E-mail", subject: "Assunto", message: "Mensagem", back: "Fechar", send: "Enviar solicitação", sending: "Enviando…", sent: "Solicitação preparada. Seu e-mail será aberto para envio.", missing: "Preencha os campos obrigatórios.", placeholderName: "Seu nome", placeholderEmail: "voce@email.com", placeholderSubject: "Resuma brevemente o problema", placeholderMessage: "Conte o que aconteceu e o que esperava…", audioOn: "Áudio ativado", audioOff: "Áudio desativado", audio: "Áudio" },
    de: { support: "Support", response: "Übliche Antwort innerhalb von 24 Stunden", category: "Kategorie", technical: "Technischer Support", bug: "Fehler melden", general: "Allgemeine Anfrage", other: "Andere", urban: "Urban Studio", mellis: "Melli’s Store", templates: "Schnellvorlagen", name: "Name", email: "E-Mail", subject: "Betreff", message: "Nachricht", back: "Schließen", send: "Anfrage senden", sending: "Wird gesendet…", sent: "Anfrage vorbereitet. Dein E-Mail-Programm wird zum Senden geöffnet.", missing: "Fülle die Pflichtfelder aus.", placeholderName: "Dein Name", placeholderEmail: "du@email.com", placeholderSubject: "Problem kurz zusammenfassen", placeholderMessage: "Beschreibe, was passiert ist und was du erwartet hast…", audioOn: "Audio aktiviert", audioOff: "Audio deaktiviert", audio: "Audio" },
    fr: { support: "Support", response: "Réponse habituelle sous 24 heures", category: "Catégorie", technical: "Support technique", bug: "Signaler un bug", general: "Demande générale", other: "Autre", urban: "Urban Studio", mellis: "Melli’s Store", templates: "Modèles rapides", name: "Nom", email: "E-mail", subject: "Objet", message: "Message", back: "Fermer", send: "Envoyer la demande", sending: "Envoi…", sent: "Demande préparée. Votre client e-mail va s’ouvrir pour l’envoyer.", missing: "Complétez les champs obligatoires.", placeholderName: "Votre nom", placeholderEmail: "vous@email.com", placeholderSubject: "Résumez brièvement le problème", placeholderMessage: "Expliquez ce qui se passe et ce que vous attendiez…", audioOn: "Audio activé", audioOff: "Audio désactivé", audio: "Audio" },
    id: { support: "Dukungan", response: "Waktu respons biasanya dalam 24 jam", category: "Kategori", technical: "Dukungan teknis", bug: "Laporkan bug", general: "Pertanyaan umum", other: "Lainnya", urban: "Urban Studio", mellis: "Melli’s Store", templates: "Template cepat", name: "Nama", email: "Email", subject: "Subjek", message: "Pesan", back: "Tutup", send: "Kirim permintaan", sending: "Mengirim…", sent: "Permintaan sudah disiapkan. Aplikasi email akan dibuka untuk mengirimnya.", missing: "Lengkapi kolom wajib.", placeholderName: "Nama Anda", placeholderEmail: "anda@email.com", placeholderSubject: "Ringkas masalahnya", placeholderMessage: "Jelaskan apa yang terjadi dan apa yang Anda harapkan…", audioOn: "Audio aktif", audioOff: "Audio nonaktif", audio: "Audio" }
  };

  const storage = {
    get(key, fallback = null) {
      try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, value); } catch {}
    },
    remove(key) {
      try { localStorage.removeItem(key); } catch {}
    }
  };

  const templates = {
    es: [
      "Uno de los bots no responde en mi servidor.",
      "No puedo configurar correctamente el Dashboard.",
      "Un comando no funciona como debería.",
      "Necesito ayuda para invitar un bot a mi servidor."
    ],
    en: [
      "One of the bots is not responding in my server.",
      "I cannot configure the Dashboard correctly.",
      "A command is not working as expected.",
      "I need help inviting a bot to my server."
    ],
    pt: [
      "Um dos bots não responde no meu servidor.",
      "Não consigo configurar o Dashboard corretamente.",
      "Um comando não funciona como deveria.",
      "Preciso de ajuda para convidar um bot para meu servidor."
    ],
    de: [
      "Einer der Bots antwortet nicht auf meinem Server.",
      "Ich kann das Dashboard nicht richtig konfigurieren.",
      "Ein Befehl funktioniert nicht wie erwartet.",
      "Ich brauche Hilfe beim Einladen eines Bots auf meinen Server."
    ],
    fr: [
      "L’un des bots ne répond pas sur mon serveur.",
      "Je n’arrive pas à configurer correctement le Dashboard.",
      "Une commande ne fonctionne pas comme prévu.",
      "J’ai besoin d’aide pour inviter un bot sur mon serveur."
    ],
    id: [
      "Salah satu bot tidak merespons di server saya.",
      "Saya tidak bisa mengonfigurasi Dashboard dengan benar.",
      "Sebuah perintah tidak bekerja seperti yang diharapkan.",
      "Saya butuh bantuan mengundang bot ke server saya."
    ]
  };

  uiText.sv = {"support":"Support","response":"Vanligtvis svar inom 24 timmar","category":"Kategori","technical":"Teknisk support","bug":"Rapportera ett fel","general":"Allmän fråga","other":"Övrigt","urban":"Urban Studio","mellis":"Melli’s Store","templates":"Snabbmallar","name":"Namn","email":"E-post","subject":"Ämne","message":"Meddelande","back":"Stäng","send":"Skicka förfrågan","sending":"Skickar…","sent":"Förfrågan är klar. Ditt e-postprogram öppnas för att skicka den.","missing":"Fyll i de obligatoriska fälten.","placeholderName":"Ditt namn","placeholderEmail":"du@exempel.se","placeholderSubject":"Beskriv problemet kort","placeholderMessage":"Berätta vad som hände och vad du förväntade dig…","audioOn":"Ljud på","audioOff":"Ljud av","audio":"Ljud"};
  templates.sv = ["En av botarna svarar inte på min server.","Jag kan inte konfigurera kontrollpanelen.","Ett kommando fungerar inte som förväntat.","Jag behöver hjälp med att bjuda in en bot till min server."];
  partnerSupportTemplates.sv = {"urban":["Fråga om västar från Urban Studio","Fråga om anpassade fordon","Fråga om kläder och tillbehör","Fråga om skript eller resurser"],"mellis":["Fråga om fordon från Melli’s Store","Fråga om kedjor och smycken","Fråga om katalogens tillbehör","Fråga om tillgänglighet"]};
  const swedishRoute = /^\/sv(?:\/|$)/.test(location.pathname);
  const staticLang = swedishRoute ? "sv" : "es";
  let requestedLang = swedishRoute ? "sv" : (window.nxLocaleNavigation?.initialLanguage || storage.get(LANG_KEY) || storage.get("nyvex-language") || "es");
  if (!uiText[requestedLang] || (!swedishRoute && requestedLang === "sv")) requestedLang = staticLang;
  const catalogAvailable = lang => window.nxCatalogComplete !== false && !!window.translations?.[lang];
  const missingAtBoot = !catalogAvailable(requestedLang);
  let currentLang = missingAtBoot ? staticLang : requestedLang;
  const localeSelectorLabels = {es:"Seleccionar idioma",en:"Select language",pt:"Selecionar idioma",de:"Sprache auswählen",fr:"Choisir la langue",id:"Pilih bahasa",sv:"Välj språk"};
  function catalogNotice(unavailable) {
    let notice = document.querySelector(".nx-catalog-notice");
    if (!unavailable) { notice?.remove(); return; }
    if (!notice) {
      notice = document.createElement("div");
      notice.className = "nx-catalog-notice";
      notice.setAttribute("role","status");
      (document.querySelector("main") || document.body).prepend(notice);
    }
    notice.textContent = staticLang === "sv"
      ? "Språket kunde inte läsas in. Din språkinställning har sparats; ladda om när anslutningen fungerar."
      : "No se pudieron cargar las traducciones. Conservamos tu preferencia de idioma; recarga cuando se restablezca la conexión.";
  }

  function dict() {
    return (window.translations && window.translations[currentLang]) || {};
  }

  function text(key, fallback = "") {
    const value = dict()[key];
    return value !== undefined && value !== null && value !== "" ? value : fallback;
  }

  function getTranslationCatalog() {
    return window.translations || globalThis.translations || {};
  }

  function translatePage(lang, options = {}) {
    const catalog = getTranslationCatalog();
    if (options.setRequested !== false && uiText[lang]) requestedLang = lang;
    const available = catalogAvailable(lang);
    if (!available) lang = staticLang;
    currentLang = lang;
    document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
    // A failed download must not overwrite the static localized page or preference.
    const d = available ? Object.assign({}, catalog.es || {}, catalog[lang] || {}) : {};

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key || d[key] == null) return;
      const value = String(d[key]);
      if (el.hasAttribute("data-i18n-html")) el.innerHTML = value;
      else el.textContent = value;
    });

    // Localized metadata and accessible labels (including legal documents).
    for (const attribute of ["content", "aria-label"]) {
      document.querySelectorAll(`[data-i18n-${attribute}]`).forEach((el) => {
        const key = el.getAttribute(`data-i18n-${attribute}`);
        if (key && d[key] != null) el.setAttribute(attribute, String(d[key]));
      });
    }

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key && d[key] != null) el.setAttribute("placeholder", String(d[key]));
    });

    document.querySelectorAll("[data-current-language]").forEach((el) => {
      const code = langLabels[lang]?.flag || "es";
      el.innerHTML = `<img class="nx-flag-icon" src="${flagPath(code)}" alt="" width="18" height="13">`;
      el.setAttribute("aria-label", langLabels[lang]?.name || "Español");
    });

    document.querySelectorAll("[data-lang-code]").forEach((el) => {
      el.textContent = lang.toUpperCase();
    });

    document.querySelectorAll("[data-lang-toggle], .lang-btn").forEach(el => {
      el.setAttribute("aria-label", localeSelectorLabels[lang] + ": " + (langLabels[lang]?.name || lang.toUpperCase()));
    });

    document.querySelectorAll("[data-language]").forEach((el) => {
      el.setAttribute("aria-current", el.getAttribute("data-language") === lang ? "true" : "false");
    });

    if (available && options.remember !== false) {
      storage.set(LANG_KEY, lang);
      storage.set("nyvex-language", lang);
      window.nxLocaleNavigation?.markLanguage(lang);
    }
    catalogNotice(!available);
    window.dispatchEvent(new CustomEvent("nekronex:language", { detail: { lang } }));
    try { document.querySelector(".nx-support-widget")?._render?.(); } catch {}
    try { renderPrivacyLinkLanguage(); } catch {}
  }
  // Header popovers share one visible interaction surface. Closing a peer
  // also clears its ARIA state, without moving focus away from the new trigger.
  function closeDesktopMenus(except = null) {
    document.querySelectorAll(".nav-menu-group").forEach(group => {
      if (group === except) return;
      group.classList.remove("open");
      group.querySelector(".nav-menu-trigger")?.setAttribute("aria-expanded", "false");
    });
  }

  function closeMobileMenus() {
    document.querySelectorAll(".mobile-menu, #mobile-menu").forEach(menu => menu.classList.remove("open", "active"));
    document.querySelectorAll(".mobile-toggle, #mobile-menu-button").forEach(button => button.setAttribute("aria-expanded", "false"));
  }

  function setupLanguage() {
    const wraps = [...document.querySelectorAll(".lang")];
    if (!wraps.length) return;

    const closeAll = () => {
      wraps.forEach((wrap) => {
        wrap.classList.remove("open");
        wrap.querySelector("[data-lang-toggle], .lang-btn")?.setAttribute("aria-expanded", "false");
      });
    };

    // Use one document-level capture handler. This survives duplicated component
    // markup and prevents the generic document click handlers from closing the menu
    // in the same event cycle.
    document.addEventListener("click", (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;

      const languageOption = target.closest("[data-language]");
      if (languageOption) {
        event.preventDefault();
        event.stopImmediatePropagation();
        const lang = languageOption.getAttribute("data-language");
        if (lang) {
          const errorPage = document.body.dataset.prism === "error";
          const langLink = errorPage && !swedishRoute
            ? "/sv" + location.pathname : languageOption.getAttribute("data-sv-href");
          const carryDraft = (path) => {
            const target = new URL(path, location.href);
            if (target.origin !== location.origin) return false;
            target.search = location.search;
            const widget = document.querySelector(".nx-support-widget");
            return !widget?._prepareLocaleDraft || widget._prepareLocaleDraft(target, lang);
          };
          if (lang === "sv" && langLink && !swedishRoute) {
            if (!carryDraft(langLink)) return;
            if (window.nxLocaleNavigation?.go(langLink, lang, currentLang)) return;
            location.assign(langLink + location.search + location.hash);
            return;
          }
          if (swedishRoute && lang !== "sv") {
            const neutral = location.pathname.replace(/^\/sv(?=\/|$)/, "") || "/";
            if (!carryDraft(neutral)) return;
            storage.set(LANG_KEY, lang);
            storage.set("nyvex-language", lang);
            if (window.nxLocaleNavigation?.go(neutral, lang, currentLang)) return;
            location.assign(neutral + location.search + location.hash);
            return;
          }
          translatePage(lang);
          const wrap = languageOption.closest(".lang");
          wrap?.classList.remove("open");
          const languageToggle = wrap?.querySelector("[data-lang-toggle], .lang-btn");
          languageToggle?.setAttribute("aria-expanded", "false");
          languageToggle?.focus({preventScroll:true});

        }
        return;
      }

      const toggle = target.closest("[data-lang-toggle], .lang-btn");
      if (toggle) {
        const wrap = toggle.closest(".lang");
        if (!wrap) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        const opening = !wrap.classList.contains("open");
        closeAll();
        if (opening) {
          closeDesktopMenus();
          closeMobileMenus();
          wrap.classList.add("open");
          toggle.setAttribute("aria-expanded", "true");
        }
        return;
      }

      if (!target.closest(".lang")) closeAll();
    }, true);

    // Close when keyboard focus leaves the popover, without stealing the new focus.
    document.addEventListener("focusin", (event) => {
      if (event.target instanceof Element && !wraps.some(w => w.contains(event.target))) closeAll();
    });

    // Keyboard accessibility.
    wraps.forEach((wrap) => {
      const toggle = wrap.querySelector("[data-lang-toggle], .lang-btn");
      toggle?.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggle.click();
        }
        if (event.key === "Escape" && wrap.classList.contains("open")) {
          event.preventDefault();
          closeAll();
          toggle.focus({preventScroll:true});
        }
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      const wrap = wraps.find(w => w.classList.contains("open") && w.contains(document.activeElement));
      if (!wrap) return;
      event.preventDefault();
      closeAll();
      wrap.querySelector("[data-lang-toggle], .lang-btn")?.focus({preventScroll:true});
    });

    window.NekroNexLanguage = {
      get: () => currentLang,
      set: (lang) => translatePage(lang),
      close: closeAll
    };
  }
  function setupNavMenus() {
    const groups = [...document.querySelectorAll(".nav-menu-group")];
    groups.forEach((group) => {
      const trigger = group.querySelector(".nav-menu-trigger");
      if (!trigger) return;
      trigger.setAttribute("aria-expanded", "false");
      trigger.addEventListener("click", (event) => {
        event.stopPropagation();
        const open = !group.classList.contains("open");
        closeDesktopMenus(group);
        if (open) closeMobileMenus();
        group.classList.toggle("open", open);
        trigger.setAttribute("aria-expanded", String(open));

      });
    });
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      const group = groups.find(g => g.classList.contains("open") && g.contains(document.activeElement));
      if (!group) return;
      event.preventDefault();
      group.classList.remove("open");
      const trigger = group.querySelector(".nav-menu-trigger");
      trigger?.setAttribute("aria-expanded", "false");
      trigger?.focus({preventScroll:true});
    });
    document.addEventListener("click", (event) => {
      if (event.target.closest(".nav-menu-group")) return;
      closeDesktopMenus();
    });
    document.addEventListener("focusin", (event) => {
      if (event.target instanceof Element) closeDesktopMenus(event.target.closest(".nav-menu-group"));
    });
  }

  function setupMobile() {
    document.querySelectorAll(".mobile-toggle, #mobile-menu-button").forEach((button) => {
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        const menu = document.querySelector(".mobile-menu, #mobile-menu");
        if (!menu) return;
        const open = !menu.classList.contains("open") && !menu.classList.contains("active");
        if (open) closeDesktopMenus();
        closeMobileMenus();
        menu.classList.toggle("open", open);
        menu.classList.toggle("active", open);
        button.setAttribute("aria-expanded", String(open));
        if (open) {
          // The language toggle is between this trigger and its menu in DOM order.
          // Move into the opened menu so Tab can traverse its links before it closes.
          menu.scrollTop = 0;
          menu.querySelector("a[href]")?.focus({preventScroll:true});
        }
      });
    });
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      const menu = document.querySelector(".mobile-menu, #mobile-menu");
      const button = [...document.querySelectorAll(".mobile-toggle, #mobile-menu-button")]
        .find(b => b.getAttribute("aria-expanded") === "true");
      if (!menu || !button || !(menu.classList.contains("open") || menu.classList.contains("active")) ||
          !(menu.contains(document.activeElement) || button === document.activeElement)) return;
      event.preventDefault();
      closeMobileMenus();
      button.focus({preventScroll:true});
    });
    document.addEventListener("focusin", (event) => {
      const target = event.target;
      if (target instanceof Element && !target.closest(".mobile-menu, #mobile-menu, .mobile-toggle, #mobile-menu-button")) closeMobileMenus();
    });
    document.querySelectorAll(".mobile-menu a").forEach((link) => {
      link.addEventListener("click", closeMobileMenus);
    });
  }

  function setupFaq() {
    document.querySelectorAll(".faq-q").forEach((question) => {
      question.setAttribute("aria-expanded", "false");
      question.addEventListener("click", () => {
        const item = question.closest(".faq-item");
        const opening = !item?.classList.contains("open");
        item?.classList.toggle("open", opening);
        question.setAttribute("aria-expanded", String(opening));

      });
    });
  }

  // Native hash navigation preserves deep links, history and browser accessibility.
  function setupSmoothAnchors() { /* CSS handles scroll positioning. */ }

  function createSupportWidget() {
    if (document.querySelector(".nx-support-widget")) return;
    const widget = document.createElement("aside");
    widget.className = "nx-support-widget";
    const supportGlyph = '<svg class="nx-support-glyph" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-1a8 8 0 0 1 16 0v1M16 19a2 2 0 0 1-2 2h-2"/><rect x="3" y="12" width="4" height="6" rx="1.5"/><rect x="17" y="12" width="4" height="6" rx="1.5"/></svg>';
    const launcherGlyph = '<svg class="nx-support-glyph" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4.25l2.1 4.65L18.75 11l-4.65 2.1L12 17.75l-2.1-4.65L5.25 11l4.65-2.1L12 4.25Z"/><path d="M17.2 6.8h2.05M4.75 17.25h2.05M17.9 17.15l1.45 1.45M4.65 4.6l1.45 1.45"/></svg>';
    widget.innerHTML = `
      <div class="nx-support-backdrop" data-support-close></div>
      <section class="nx-support-panel" id="nx-support-dialog" role="dialog" aria-modal="true" aria-labelledby="nx-support-title" aria-hidden="true" inert>
        <div class="nx-support-glow"></div>
        <div class="nx-support-head">
          <div class="nx-support-brand">
            <div class="nx-support-orb">${supportGlyph}</div>
            <div><span class="nx-support-eyebrow">NEKRONEX // SUPPORT</span><strong id="nx-support-title" data-support-ui="support"></strong><small data-support-ui="channel"></small></div>
          </div>
          <button class="nx-support-close" type="button" aria-label="Close" data-support-close><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true" focusable="false" style="display:block;margin:auto"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
        </div>
        <div class="nx-support-status"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg><span data-support-ui="delivery"></span></div>
        <form class="nx-support-form" novalidate>
          <div class="nx-support-section-title"><span>01</span><span id="nx-support-category-title" data-support-ui="category"></span></div>
          <div class="nx-support-categories" role="group" aria-labelledby="nx-support-category-title">
            <button type="button" class="nx-support-category active" data-category="tecnico">🛠️ <span data-support-ui="technical"></span></button>
            <button type="button" class="nx-support-category" data-category="bug">◈ <span data-support-ui="bug"></span></button>
            <button type="button" class="nx-support-category" data-category="general">✦ <span data-support-ui="general"></span></button>
            <button type="button" class="nx-support-category" data-category="otro">＋ <span data-support-ui="other"></span></button>
            <button type="button" class="nx-support-category" data-category="urban">◈ <span data-support-ui="urban"></span></button>
            <button type="button" class="nx-support-category" data-category="mellis">◇ <span data-support-ui="mellis"></span></button>
            <button type="button" class="nx-support-category nx-support-category-launcher" data-category="launcher">${launcherGlyph}<span data-support-ui="launcher"></span></button>
          </div>
          <input type="hidden" name="category" value="tecnico">
          <div class="nx-support-section-title"><span>02</span><span data-support-ui="templates"></span></div>
          <div class="nx-support-templates"></div>
          <div class="nx-support-section-title"><span>03</span><span data-support-ui="details"></span></div><div class="nx-support-fields">
            <label><span data-support-ui="name"></span><input name="name" autocomplete="name"></label>
            <label><span data-support-ui="email"></span><input type="email" name="email" autocomplete="email"></label>
            <label class="wide"><span data-support-ui="subject"></span><input name="subject" required></label>
            <label class="wide"><span data-support-ui="message"></span><textarea name="message" rows="5" required></textarea></label>
          </div>
          <p class="nx-support-privacy-note" data-support-ui="purpose"></p><p class="nx-support-privacy-note" data-support-ui="privacy"></p><p class="nx-support-privacy-note" data-support-ui="draft_transfer"></p><a class="nx-support-privacy-link" target="_blank" rel="noopener noreferrer" href="${swedishRoute ? "/sv/legal/privacy/" : "/legal/privacy/"}" data-i18n="privacy"></a><p class="nx-support-status-msg" id="nx-support-status-message" role="status" aria-live="polite" data-support-status hidden></p>
          <div class="nx-support-actions"><button type="button" class="nx-support-secondary" data-support-close></button><button type="submit" class="nx-support-primary"><span data-support-ui="email_action"></span><span>↗</span></button></div>
        </form>
      </section>
      <button class="nx-support-launcher" type="button" aria-label="Open support" aria-expanded="false" aria-controls="nx-support-dialog"><span class="nx-support-launcher-ring"></span><span class="nx-support-launcher-icon">${supportGlyph}</span><span class="nx-support-launcher-label" data-support-ui="support"></span></button>`;
    document.body.appendChild(widget);

    const panel = widget.querySelector(".nx-support-panel");
    const launcher = widget.querySelector(".nx-support-launcher");
    const form = widget.querySelector(".nx-support-form");
    const status = widget.querySelector("[data-support-status]");
    const categoryInput = form.querySelector('[name="category"]');
    const templatesBox = widget.querySelector(".nx-support-templates");
    const subjectField = form.querySelector('[name="subject"]');
    const messageField = form.querySelector('[name="message"]');
    const draftFields = ["name", "email", "subject", "message"];
    const categoryButtons = [...widget.querySelectorAll(".nx-support-category")];
    const categories = new Set(categoryButtons.map(button => button.dataset.category));
    let statusKind = null;
    let draftTouched = false;
    let allowDraftDeparture = false;
    let draftDepartureTimer = 0;
    const hasDraft = () => draftFields.some(key => !!form.elements[key].value.trim());
    const warnDraftDeparture = (event) => {
      if (allowDraftDeparture || !draftTouched || !hasDraft()) return;
      event.preventDefault();
      event.returnValue = "";
    };
    function syncDraftGuard() {
      window.removeEventListener("beforeunload", warnDraftDeparture);
      if (draftTouched && hasDraft()) window.addEventListener("beforeunload", warnDraftDeparture);
    }
    function permitOneDeparture() {
      allowDraftDeparture = true;
      clearTimeout(draftDepartureTimer);
      draftDepartureTimer = setTimeout(() => { allowDraftDeparture = false; }, 2000);
      return true;
    }
    function renderSupportStatus() {
      status.hidden = statusKind === null;
      status.className = "nx-support-status-msg" + (statusKind === "invalid" ? " error" : statusKind === "prepared" ? " success" : "");
      const copy = uiText[currentLang] || uiText.es;
      status.textContent = statusKind === "invalid"
        ? (supportCopy(currentLang).nx_sp_invalid || copy.missing)
        : statusKind === "prepared" ? copy.sent : "";
    }
    const validationFields = [form.elements.email, subjectField, messageField];
    function clearValidation() {
      for (const field of validationFields) {
        field.setCustomValidity("");
        field.removeAttribute("aria-invalid");
        field.removeAttribute("aria-describedby");
      }
    }
    function updateStatus(kind) {
      if (kind !== "invalid") clearValidation();
      statusKind = kind;
      renderSupportStatus();
    }
    function validateSupport() {
      clearValidation();
      const requiredCopy = (supportActionsCopy[currentLang] || supportActionsCopy.es).required;
      for (const field of [subjectField, messageField]) {
        if (field.value && !field.value.trim()) field.setCustomValidity(requiredCopy);
      }
      const invalid = validationFields.filter(field => !field.validity.valid);
      if (!invalid.length) return true;
      for (const field of invalid) {
        field.setAttribute("aria-invalid", "true");
        field.setAttribute("aria-describedby", "nx-support-status-message");
      }
      updateStatus("invalid");
      invalid[0].focus();
      form.reportValidity();
      // Native validation can scroll again, including when the field already has focus.
      requestAnimationFrame(() => {
        revealSupportFocus();
        requestAnimationFrame(revealSupportFocus);
      });
      return false;
    }
    for (const name of draftFields) form.elements[name].addEventListener("input", () => {
      draftTouched = true;
      syncDraftGuard();
      updateStatus(null);
    });
    // Separate automatically generated copy from the visitor's own draft.
    const generated = new Map();
    for (const field of [subjectField, messageField]) field.addEventListener('input', () => generated.delete(field));
    const generatedValue = field => {
      const prior = generated.get(field);
      return prior && field.value === prior.value ? prior : null;
    };
    const canGenerate = field => !field.value.trim() || !!generatedValue(field);
    function writeGenerated(field, value, source, category, index = -1) {
      field.value = value;
      generated.set(field, {value, source, category, index});
    }
    function clearGenerated(field) {
      if (generatedValue(field)) field.value = "";
      generated.delete(field);
    }
    const partnerTitle = category => category === "urban" ? "Urban Studio" : category === "mellis" ? "Melli\u2019s Store" : "";
    function readHandoff() {
      try {
        const raw = sessionStorage.getItem(DRAFT_HANDOFF_KEY);
        sessionStorage.removeItem(DRAFT_HANDOFF_KEY);
        if (!raw || raw.length > 131072) return null;
        const draft = JSON.parse(raw);
        const age = Date.now() - draft.time;
        // Locale navigation temporarily hides fragments while restoring scroll.
        if (draft.target !== location.pathname + location.search || draft.lang !== currentLang ||
            !Number.isFinite(age) || age < 0 || age > DRAFT_HANDOFF_TTL ||
            !categories.has(draft.category) || !draft.fields ||
            !draftFields.every(key => typeof draft.fields[key] === "string") ||
            !Array.isArray(draft.generated) || draft.generated.length !== 2) return null;
        return draft;
      } catch { return null; }
    }
    widget._prepareLocaleDraft = (target, lang) => {
      if (target.origin !== location.origin) return false;
      const fields = Object.fromEntries(draftFields.map(key => [key, form.elements[key].value]));
      if (!draftTouched && !Object.values(fields).some(Boolean) && categoryInput.value === "tecnico") {
        try { sessionStorage.removeItem(DRAFT_HANDOFF_KEY); } catch {}
        return true;
      }
      const draft = {
        target: target.pathname + target.search, lang, time: Date.now(), category: categoryInput.value,
        fields, touched: draftTouched,
        generated: [subjectField, messageField].map(field => {
          const prior = generatedValue(field);
          return prior ? { source: prior.source, category: prior.category, index: prior.index } : null;
        })
      };
      try {
        const raw = JSON.stringify(draft);
        if (raw.length <= 131072) {
          sessionStorage.setItem(DRAFT_HANDOFF_KEY, raw);
          if (sessionStorage.getItem(DRAFT_HANDOFF_KEY) === raw) {
            setTimeout(() => {
              try {
                if (sessionStorage.getItem(DRAFT_HANDOFF_KEY) === raw) sessionStorage.removeItem(DRAFT_HANDOFF_KEY);
              } catch {}
            }, DRAFT_HANDOFF_TTL);
            return permitOneDeparture();
          }
        }
      } catch {}
      try { sessionStorage.removeItem(DRAFT_HANDOFF_KEY); } catch {}
      return window.confirm((supportTransferCopy[currentLang] || supportTransferCopy.es).blocked) ? permitOneDeparture() : false;
    };
    function restoreHandoff(draft) {
      categoryInput.value = draft.category;
      categoryButtons.forEach(button => button.classList.toggle("active", button.dataset.category === draft.category));
      generated.clear();
      for (const key of draftFields) form.elements[key].value = draft.fields[key];
      for (const [index, field] of [subjectField, messageField].entries()) {
        const prior = draft.generated[index];
        if (prior && prior.category === draft.category &&
            (prior.source === "partner" && partnerTitle(prior.category) ||
             prior.source === "template" && Number.isInteger(prior.index) && prior.index >= 0 && prior.index < 4)) {
          generated.set(field, { value: field.value, source: prior.source, category: prior.category, index: prior.index });
        }
      }
      draftTouched = Boolean(draft.touched);
      syncDraftGuard();
    }
    const incomingDraft = readHandoff();
    function partnerDraft(category, field) {
      const title = partnerTitle(category), d = supportCopy(currentLang);
      return field === subjectField
        ? (d.nx_sp_contact_about || "Consulta sobre") + " " + title
        : (d.nx_sp_partner_message || "Hola, quisiera consultar sobre el cat\u00e1logo de {product}.").replace("{product}", title);
    }


    let previousFocus = null;
    const inerted = new Set();
    function setOpen(open) {
      if (open === widget.classList.contains("is-open")) return;
      if (open) previousFocus = document.activeElement;
      widget.classList.toggle("is-open", open);
      panel.inert = !open;
      panel.setAttribute("aria-hidden", String(!open));
      launcher.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("nx-support-open", open);
      if (open) {
        for (const el of document.body.children) {
          if (el !== widget && !el.inert && !["SCRIPT", "STYLE", "LINK"].includes(el.tagName)) { el.inert = true; inerted.add(el); }
        }
        launcher.inert = true;
        panel.scrollTop = 0;
        panel.querySelector(".nx-support-close").focus({preventScroll:true});
      } else {
        for (const el of inerted) el.inert = false;
        inerted.clear(); launcher.inert = false;
        (previousFocus?.isConnected && previousFocus !== document.body ? previousFocus : launcher).focus({preventScroll:true});
      }
    }
    // Native focus scrolling does not account for overlapping sticky bars.
    // Keep the focused form control inside the unobscured panel viewport.
    const supportHead = panel.querySelector(".nx-support-head");
    const supportActions = panel.querySelector(".nx-support-actions");
    function revealSupportFocus() {
      const target = document.activeElement;
      if (!widget.classList.contains("is-open") || !target || !panel.contains(target)
        || supportHead.contains(target) || supportActions.contains(target)) return;
      const box = panel.getBoundingClientRect();
      const head = supportHead.getBoundingClientRect();
      const actions = supportActions.getBoundingClientRect();
      const stickyHead = getComputedStyle(supportHead).position === "sticky";
      const stickyActions = getComputedStyle(supportActions).position === "sticky";
      const top = Math.max(box.top + panel.clientTop, stickyHead ? head.bottom : box.top) + 6;
      const bottom = Math.min(box.top + panel.clientTop + panel.clientHeight,
        stickyActions ? actions.top : box.bottom) - 6;
      if (bottom <= top) return;
      const rect = target.getBoundingClientRect();
      const delta = rect.height > bottom - top || rect.top < top
        ? rect.top - top : rect.bottom > bottom ? rect.bottom - bottom : 0;
      if (Math.abs(delta) > 0.5) panel.scrollBy({ top: delta, behavior: "instant" });
    }
    panel.addEventListener("focusin", () => requestAnimationFrame(revealSupportFocus));
    launcher.addEventListener("click", () => setOpen(true));
    document.querySelectorAll("[data-open-support]").forEach(el => {
      // The native fragment link reaches the public support contacts if this module fails.
      el.setAttribute("role", "button");
      el.setAttribute("aria-haspopup", "dialog");
      el.addEventListener("click", event => {
        if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        setOpen(true);
        if (widget.classList.contains("is-open")) event.preventDefault();
      });
      el.addEventListener("keydown", event => {
        if (event.key === " " && !event.ctrlKey && !event.metaKey && !event.altKey) {
          event.preventDefault();
          el.click();
        }
      });
    });
    widget.querySelectorAll("[data-support-close]").forEach((el) => el.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", event => {
      if (!widget.classList.contains("is-open")) return;
      if (event.key === "Escape") { event.preventDefault(); setOpen(false); return; }
      if (event.key !== "Tab") return;
      const items = [...panel.querySelectorAll('button:not([disabled]), a[href], input:not([type="hidden"]), textarea')].filter(el => el.getClientRects().length);
      const first = items[0], last = items.at(-1);
      if (event.shiftKey && (document.activeElement === first || !panel.contains(document.activeElement))) {event.preventDefault(); last?.focus();}
      else if (!event.shiftKey && (document.activeElement === last || !panel.contains(document.activeElement))) {event.preventDefault(); first?.focus();}
    });

    widget.querySelectorAll(".nx-support-category").forEach((button) => {
      button.addEventListener("click", () => {
        widget.querySelectorAll(".nx-support-category").forEach((b) => b.classList.remove("active"));
        button.classList.add("active");
        const priorCategory = categoryInput.value;
        const category = button.dataset.category || "tecnico";
        categoryInput.value = category;
        if (category !== priorCategory) {
          draftTouched = true;
          updateStatus(null);
          if (partnerTitle(category) && canGenerate(subjectField)) {
            writeGenerated(subjectField, partnerDraft(category, subjectField), "partner", category);
          } else if (!partnerTitle(category)) clearGenerated(subjectField);
          const priorMessage = generatedValue(messageField);
          if (priorMessage && priorMessage.source === "partner" && partnerTitle(category)) {
            writeGenerated(messageField, partnerDraft(category, messageField), "partner", category);
          } else if (priorMessage) clearGenerated(messageField);
        }
        renderSupportLanguage();
        syncDraftGuard();
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const copy = uiText[currentLang] || uiText.es;
      if (!validateSupport()) return;
      const data = new FormData(form);
      updateStatus("prepared");

      const subject = encodeURIComponent(`[NEKRONEX Support] ${data.get("subject")}`);
      const details = [["name", copy.name], ["email", copy.email]]
        .map(([key, label]) => [label, String(data.get(key) || "").trim()])
        .filter(([, value]) => value)
        .map(([label, value]) => `${label}: ${value}\n`).join("");
      // Keep the internal category ID in the form; the email uses its localized label.
      const categoryLabel = categoryButtons.find(button => button.dataset.category === data.get("category"))
        ?.querySelector("[data-support-ui]")?.textContent.trim() || String(data.get("category") || "");
      const body = encodeURIComponent(`${details}${copy.category}: ${categoryLabel}\n\n${data.get("message")}`);
      window.location.href = `mailto:support@nekronex.com?subject=${subject}&body=${body}`;
    });

    window.NekroSupport = { open: () => setOpen(true), close: () => setOpen(false) };
    widget._render = renderSupportLanguage;

    function renderSupportLanguage() {
      const copy = uiText[currentLang] || uiText.es;
      const extra = supportCopy(currentLang);
      launcher.setAttribute("aria-label", copy.support);
      panel.querySelector(".nx-support-close").setAttribute("aria-label", copy.back);
      widget.querySelectorAll(".nx-support-category").forEach(b => b.setAttribute("aria-pressed", String(b.classList.contains("active"))));
      widget.querySelectorAll("[data-support-ui]").forEach((el) => {
        const key = el.getAttribute("data-support-ui");
        el.textContent = key === "draft_transfer" ? (supportTransferCopy[currentLang] || supportTransferCopy.es).notice + " " + (supportDraftNotice[currentLang] || supportDraftNotice.es)
          : (supportPrivacy[currentLang] || supportPrivacy.es)[key] || extra["nx_sp_" + key] || copy[key] || key;
      });
      widget.querySelector(".nx-support-privacy-link").textContent = extra.privacy;
      if (statusKind === "invalid") {
        const requiredCopy = (supportActionsCopy[currentLang] || supportActionsCopy.es).required;
        for (const field of [subjectField, messageField]) {
          if (field.validity.customError && field.value && !field.value.trim()) field.setCustomValidity(requiredCopy);
        }
      }
      renderSupportStatus();
      widget.querySelectorAll("input, textarea").forEach((el) => {
        const key = el.name === "name" ? "placeholderName" : el.name === "email" ? "placeholderEmail" : el.name === "subject" ? "placeholderSubject" : el.name === "message" ? "placeholderMessage" : "";
        if (key) el.placeholder = copy[key];
      });
      widget.querySelector(".nx-support-secondary").textContent = copy.back;
      templatesBox.innerHTML = "";
      const chosenPartnerTemplates = (partnerSupportTemplates[currentLang] || partnerSupportTemplates.es)[categoryInput.value];
      const launcherTemplates = categoryInput.value === "launcher" ? ["launcher_template","launcher_account","launcher_game","launcher_mods"].map(key => extra["nx_sp_"+key]) : null;
      const choices = launcherTemplates || chosenPartnerTemplates || templates[currentLang] || templates.es;
      // Re-localize only generated text that remains unedited.
      for (const field of [subjectField, messageField]) {
        const state = generatedValue(field);
        if (!state || state.category !== categoryInput.value) continue;
        if (state.source === "partner" && partnerTitle(state.category)) {
          writeGenerated(field, partnerDraft(state.category, field), "partner", state.category);
        } else if (state.source === "template" && typeof choices[state.index] === "string") {
          writeGenerated(field, choices[state.index], "template", state.category, state.index);
        }
      }
      choices.forEach((value, index) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "nx-support-template";
        btn.textContent = value;
        btn.addEventListener("click", () => {
          if (!canGenerate(messageField) && !window.confirm((supportActionsCopy[currentLang] || supportActionsCopy.es).replace)) return;
          draftTouched = true;
          updateStatus(null);
          writeGenerated(messageField, value, "template", categoryInput.value, index);
          if (canGenerate(subjectField)) writeGenerated(subjectField, value, "template", categoryInput.value, index);
          syncDraftGuard();
          messageField.focus();

        });
        templatesBox.appendChild(btn);
      });
    }

    renderSupportLanguage();
    const partnerParam = new URLSearchParams(window.location.search).get("partner");
    if (incomingDraft) {
      restoreHandoff(incomingDraft);
      renderSupportLanguage();
      if (partnerParam === "urban" || partnerParam === "mellis") setOpen(true);
    } else if (partnerParam === "urban" || partnerParam === "mellis") {
      const button = widget.querySelector(`[data-category="${partnerParam}"]`);
      if (button) {
        widget.querySelectorAll(".nx-support-category").forEach((item) => item.classList.toggle("active", item === button));
        categoryInput.value = partnerParam;
        writeGenerated(subjectField, partnerDraft(partnerParam, subjectField), "partner", partnerParam);
        writeGenerated(messageField, partnerDraft(partnerParam, messageField), "partner", partnerParam);
        renderSupportLanguage();
        setOpen(true);
      }
    }
  }

  function renderPrivacyLinkLanguage() {
    const label = getTranslationCatalog()[currentLang]?.nx_legal_cookies_h0
      || ({ es: "Cookies y almacenamiento local", en: "Cookies and local storage", pt: "Cookies e armazenamento local",
        de: "Cookies und lokaler Speicher", fr: "Cookies et stockage local", id: "Cookie dan penyimpanan lokal",
        sv: "Kakor och lokal lagring" })[currentLang];
    document.querySelectorAll("[data-nx-storage-link]").forEach(link => { link.textContent = label; });
  }

  function setupStorageNotice() {
    // The previous banner stored an answer but enabled no optional services.
    // Do not carry that answer forward as consent for a future integration.
    storage.remove(COOKIE_KEY);
    const policy = document.querySelector('footer a[href="/legal/privacy/"], footer a[href="/sv/legal/privacy/"]');
    if (!policy || policy.parentElement.querySelector("[data-nx-storage-link]")) return;
    const link = document.createElement("a");
    link.href = swedishRoute ? "/sv/legal/cookies/" : "/legal/cookies/";
    link.dataset.nxStorageLink = "";
    policy.after(link);
    renderPrivacyLinkLanguage();
  }

  // Only small compositor-friendly lights move. No canvas, pointer or scroll loop.
  function setupPortalLights() {
    const portal = document.querySelector("[data-prism-portal]");
    if (!portal || !("IntersectionObserver" in window) || !window.matchMedia) return;
    if (navigator.connection?.saveData) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    const sync = () => portal.classList.toggle("prism-portal-live", inView && !document.hidden && !preference.matches);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio >= 0.14;
      sync();
    }, { threshold: [0, 0.14] });
    observer.observe(portal);
    document.addEventListener("visibilitychange", sync);
    preference.addEventListener?.("change", sync);
  }

  function boot() {
    if (window.__nxAuthFeedbackActive) return;
    // Run each essential step in isolation so one failing
    // module (say, the cookie panel or support widget) can never block
    // translatePage() from running — that's what was leaving the
    // language flag and other data-i18n text un-translated.
    const safe = (name, fn) => { try { fn(); return true; } catch (err) { console.error(`[NekroApp] "${name}" failed, continuing:`, err); } };
    safe("error locale navigation", () => {
      if (!swedishRoute || document.body.dataset.prism !== "error") return;
      document.querySelectorAll('a[href^="/"]').forEach(link => {
        if (link.hasAttribute("data-nx-static-locale")) return;
        const href = link.getAttribute("href");
        if (href && !href.startsWith("//") && !/^\/sv(?:\/|$)/.test(href))
          link.setAttribute("href", "/sv" + href);
      });
    });
    const languageReady = safe("language", setupLanguage);
    const menusReady = safe("nav-menus", setupNavMenus);
    const mobileReady = safe("mobile", setupMobile);
    if (languageReady && menusReady && mobileReady) {
      document.documentElement.classList.add("nx-nav-ready");
      document.querySelectorAll(".nx-static-nav").forEach(nav => { nav.hidden = true; });
    }
    safe("faq", setupFaq);
    safe("portal-lights", setupPortalLights);
    safe("smooth-anchors", setupSmoothAnchors);
    safe("storage notice", setupStorageNotice);
    safe("support-widget", createSupportWidget);
    safe("translate", () => translatePage(currentLang, {setRequested:false, remember:!missingAtBoot}));
    if (missingAtBoot && window.nxCatalogReady) {
      window.nxCatalogReady.then(ok => {
        if (ok) safe("recovered catalog", () => translatePage(requestedLang, {setRequested:false}));
        else catalogNotice(true);
      });
    }
    window.dispatchEvent(new CustomEvent("nekronex:ready"));
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot, { once: true });
  else boot();
})();
