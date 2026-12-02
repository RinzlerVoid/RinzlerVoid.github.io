(() => {
  "use strict";

  // Keep the verification screen styled even if the host/CDN serves a stale or missing CSS asset.
  const AUTH_FEEDBACK_STYLES = "/* NEKRONEX Social email-verification page — native site and Launcher identity */\nbody.nx-auth-feedback-active{overflow:hidden!important}\nbody.nx-auth-feedback-active:before{opacity:.72;z-index:0;background-image:linear-gradient(rgba(255,255,255,.022) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.022) 1px,transparent 1px);background-size:48px 48px;mask-image:radial-gradient(ellipse at 50% 45%,#000 0%,rgba(0,0,0,.85) 44%,transparent 100%)}\n.nx-auth-feedback{--nx-gold:#d4af37;--nx-gold-soft:#e4cf88;--nx-silver:#dce2ea;--nx-muted:#9ca3b5;position:fixed;z-index:9999;inset:0;min-height:100vh;min-height:100dvh;overflow:auto;isolation:isolate;color:#f7f8fb;background:radial-gradient(ellipse at 76% 44%,rgba(35,93,151,.16),transparent 33%),radial-gradient(ellipse at 14% 88%,rgba(212,175,55,.065),transparent 32%),linear-gradient(145deg,#07080c 0%,#0a0c12 54%,#07080c 100%);font-family:var(--font,'Manrope','Segoe UI',sans-serif);-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;animation:nx-auth-enter .55s cubic-bezier(.2,.75,.25,1) both}\n.nx-auth-feedback *{box-sizing:border-box}\n.nx-auth-feedback:before{content:\"\";position:absolute;z-index:-1;inset:0;pointer-events:none;background:linear-gradient(90deg,transparent 0%,rgba(255,255,255,.018) 49.9%,transparent 50.1%),radial-gradient(ellipse at 78% 46%,rgba(111,159,214,.11),transparent 28%);opacity:.8}\n.nx-auth-feedback:after{content:\"\";position:absolute;z-index:-1;left:0;right:0;bottom:0;height:34vh;pointer-events:none;background:linear-gradient(0deg,rgba(0,0,0,.46),transparent)}\n.nx-auth-feedback-shell{width:min(1320px,calc(100% - 96px));min-height:100vh;min-height:100dvh;margin:0 auto;display:flex;flex-direction:column;padding:28px 0 22px}\n.nx-auth-header{height:62px;display:flex;align-items:center;justify-content:space-between;gap:24px;border-bottom:1px solid rgba(255,255,255,.105)}\n.nx-auth-brand{display:inline-flex;align-items:center;gap:12px;color:#f7f8fb;text-decoration:none}\n.nx-auth-brand-symbol{width:34px;height:34px;object-fit:contain;filter:drop-shadow(0 0 12px rgba(82,156,239,.22))}\n.nx-auth-brand-name{font-size:14px;font-weight:900;letter-spacing:.2em}\n.nx-auth-brand-product{margin-left:2px;padding-left:12px;border-left:1px solid rgba(255,255,255,.17);color:#aab1bf;font-size:9px;font-weight:800;letter-spacing:.19em}\n.nx-auth-header-status{display:inline-flex;align-items:center;gap:10px;color:#aab3c2;font-size:9px;font-weight:850;letter-spacing:.17em;text-transform:uppercase}\n.nx-auth-status-dot{width:7px;height:7px;border-radius:50%;background:#86d8ac;box-shadow:0 0 13px rgba(134,216,172,.7)}\n.nx-auth-feedback.is-error .nx-auth-status-dot{background:#d5a760;box-shadow:0 0 13px rgba(213,167,96,.55)}\n.nx-auth-content{flex:1;min-height:520px;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(360px,.9fr);align-items:center;gap:clamp(30px,6vw,100px);padding:58px 0 45px}\n.nx-auth-copy{position:relative;z-index:2;max-width:690px;padding:12px 0}\n.nx-auth-eyebrow{display:flex;align-items:center;gap:12px;margin:0 0 26px;color:#d3b75f;font-size:10px;font-weight:900;letter-spacing:.2em;line-height:1.6;text-transform:uppercase}\n.nx-auth-eyebrow:before{content:\"\";display:block;width:34px;height:1px;background:linear-gradient(90deg,var(--nx-gold),rgba(212,175,55,.15))}\n.nx-auth-title{max-width:760px;margin:0;color:#f5f6f8;font-family:var(--display,'Manrope','Segoe UI',sans-serif);font-size:clamp(46px,6.5vw,88px);font-weight:850;line-height:.99;letter-spacing:-.065em;text-wrap:balance}\n.nx-auth-feedback.is-success .nx-auth-title{background:linear-gradient(112deg,#fff 5%,#e9e4d5 47%,#d7bd69 88%);-webkit-background-clip:text;background-clip:text;color:transparent}\n.nx-auth-feedback.is-error .nx-auth-title{color:#f2eee5}\n.nx-auth-description{max-width:570px;margin:25px 0 0;color:#aeb6c4;font-size:clamp(15px,1.35vw,18px);line-height:1.85;font-weight:450}\n.nx-auth-next{display:flex;align-items:flex-start;gap:18px;max-width:570px;margin-top:36px;padding-top:23px;border-top:1px solid rgba(255,255,255,.13)}\n.nx-auth-next-rule{flex:none;width:2px;height:58px;background:linear-gradient(180deg,var(--nx-gold),rgba(212,175,55,.12))}\n.nx-auth-next-copy strong{display:block;margin:0 0 8px;color:#f2f2ef;font-size:13px;font-weight:850;letter-spacing:.015em}\n.nx-auth-next-copy p{margin:0;color:#9da6b5;font-size:13px;line-height:1.8}\n.nx-auth-action{display:inline-flex;align-items:center;justify-content:center;gap:13px;min-height:48px;margin-top:31px;padding:0 20px;border:1px solid rgba(212,175,55,.66);border-radius:7px;background:linear-gradient(115deg,#d8bb62,#b58f2d);box-shadow:0 8px 28px rgba(190,151,52,.14),inset 0 1px rgba(255,255,255,.3);color:#11100c;text-decoration:none;font-size:11px;font-weight:950;letter-spacing:.055em;transition:transform .2s ease,filter .2s ease,box-shadow .2s ease}\n.nx-auth-action:hover{transform:translateY(-2px);filter:brightness(1.07);box-shadow:0 12px 34px rgba(190,151,52,.22),inset 0 1px rgba(255,255,255,.34)}\n.nx-auth-action:focus-visible{outline:2px solid #f0d985;outline-offset:4px}\n.nx-auth-action>span:first-child{font-size:17px;line-height:1}\n.nx-auth-visual{position:relative;min-height:420px;display:grid;place-items:center;isolation:isolate}\n.nx-auth-visual:before{content:\"\";position:absolute;z-index:-2;width:min(35vw,450px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,rgba(43,111,185,.15),rgba(15,30,51,.05) 48%,transparent 72%);filter:blur(8px)}\n.nx-auth-orbit{position:absolute;z-index:-1;left:50%;top:50%;border:1px solid rgba(172,190,210,.15);border-radius:50%;transform:translate(-50%,-50%) rotate(-16deg)}\n.nx-auth-orbit-outer{width:min(37vw,470px);height:min(29vw,350px);box-shadow:0 0 55px rgba(85,136,191,.035) inset}\n.nx-auth-orbit-inner{width:min(29vw,370px);height:min(22vw,270px);transform:translate(-50%,-50%) rotate(31deg);border-color:rgba(212,175,55,.19)}\n.nx-auth-emblem{position:relative;width:clamp(220px,25vw,330px);aspect-ratio:1;display:grid;place-items:center}\n.nx-auth-emblem:before{content:\"\";position:absolute;inset:9%;border:1px solid rgba(210,220,232,.3);border-radius:50%;box-shadow:0 0 0 11px rgba(255,255,255,.012),0 0 56px rgba(70,133,198,.12)}\n.nx-auth-emblem:after{content:\"\";position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 205deg,transparent 0deg,rgba(212,175,55,.5) 42deg,transparent 78deg,transparent 180deg,rgba(122,176,224,.45) 246deg,transparent 286deg);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 1px),#000 calc(100% - .5px));mask:radial-gradient(farthest-side,transparent calc(100% - 1px),#000 calc(100% - .5px));opacity:.8}\n.nx-auth-emblem-image{position:relative;width:79%;height:79%;object-fit:contain;filter:drop-shadow(0 18px 38px rgba(0,0,0,.56)) drop-shadow(0 0 18px rgba(56,127,198,.24))}\n.nx-auth-visual-label{position:absolute;left:50%;bottom:3px;display:flex;align-items:center;gap:13px;white-space:nowrap;transform:translateX(-50%);border-top:1px solid rgba(255,255,255,.14);padding-top:12px}\n.nx-auth-visual-index{color:#b3bdcc;font-size:8px;font-weight:900;letter-spacing:.18em}\n.nx-auth-visual-name{color:#f0eee8;font-size:10px;font-weight:900;letter-spacing:.24em}\n.nx-auth-progress{display:flex;align-items:center;gap:18px;padding:22px 0;border-top:1px solid rgba(255,255,255,.12);border-bottom:1px solid rgba(255,255,255,.12)}\n.nx-auth-stage{min-width:0;display:grid;grid-template-columns:30px minmax(0,1fr);grid-template-rows:auto auto;column-gap:11px;align-items:center;flex:1}\n.nx-auth-stage-index{grid-column:1;grid-row:1/3;color:#6f7785;font-size:9px;font-weight:850;letter-spacing:.1em}\n.nx-auth-stage-indicator{grid-column:2;grid-row:1;display:grid;place-items:center;width:24px;height:24px;margin-bottom:7px;border:1px solid rgba(255,255,255,.22);border-radius:50%;color:#7e8795;font-size:12px}\n.nx-auth-stage-text{grid-column:2;grid-row:2;color:#8d96a5;font-size:11px;font-weight:750;letter-spacing:.015em}\n.nx-auth-stage.is-done .nx-auth-stage-indicator{border-color:rgba(212,175,55,.7);background:rgba(212,175,55,.11);color:#e6ca77}\n.nx-auth-stage.is-done .nx-auth-stage-text{color:#e6e3d9}\n.nx-auth-stage.is-error .nx-auth-stage-indicator{border-color:rgba(213,167,96,.75);background:rgba(213,167,96,.1);color:#e1b56a}\n.nx-auth-stage.is-error .nx-auth-stage-text{color:#d8bc85}\n.nx-auth-stage.is-pending .nx-auth-stage-indicator{border-style:dashed}\n.nx-auth-progress-connector{flex:none;width:clamp(24px,5vw,76px);height:1px;background:rgba(255,255,255,.13)}\n.nx-auth-progress-connector.is-complete{background:linear-gradient(90deg,rgba(212,175,55,.25),rgba(212,175,55,.75))}\n.nx-auth-footer{display:flex;align-items:center;justify-content:space-between;gap:18px;padding-top:18px;color:#697383}\n.nx-auth-footer-brand{color:#9ca6b5;font-size:9px;font-weight:900;letter-spacing:.17em}\n.nx-auth-footer-copy{font-size:8px;font-weight:800;letter-spacing:.16em;text-align:right}\n@keyframes nx-auth-enter{from{opacity:0;transform:translateY(9px)}to{opacity:1;transform:none}}\n@media(min-width:1500px){.nx-auth-feedback-shell{width:min(1400px,calc(100% - 140px))}.nx-auth-content{gap:100px}.nx-auth-visual{min-height:500px}}\n@media(max-width:900px){.nx-auth-feedback-shell{width:calc(100% - 56px)}.nx-auth-content{grid-template-columns:minmax(0,1.1fr) minmax(240px,.8fr);gap:18px}.nx-auth-visual{min-height:350px}.nx-auth-emblem{width:clamp(190px,28vw,270px)}.nx-auth-orbit-outer{width:35vw;height:28vw}.nx-auth-orbit-inner{width:28vw;height:22vw}.nx-auth-title{font-size:clamp(44px,7vw,68px)}}\n@media(max-width:640px){.nx-auth-feedback-shell{width:calc(100% - 38px);min-height:100dvh;padding:16px 0 16px}.nx-auth-header{height:54px}.nx-auth-brand-symbol{width:29px;height:29px}.nx-auth-brand-name{font-size:12px}.nx-auth-brand-product{font-size:8px;padding-left:9px}.nx-auth-header-status{font-size:7px;letter-spacing:.1em;gap:7px}.nx-auth-content{min-height:0;grid-template-columns:1fr;gap:8px;padding:42px 0 30px}.nx-auth-copy{order:1}.nx-auth-visual{order:0;min-height:200px;margin-bottom:10px}.nx-auth-emblem{width:175px}.nx-auth-orbit-outer{width:220px;height:168px}.nx-auth-orbit-inner{width:174px;height:130px}.nx-auth-visual-label{bottom:-2px;padding-top:7px}.nx-auth-eyebrow{font-size:8px;margin-bottom:18px;letter-spacing:.15em}.nx-auth-title{font-size:clamp(39px,11.5vw,58px);line-height:1.02}.nx-auth-description{font-size:14px;line-height:1.75;margin-top:17px}.nx-auth-next{margin-top:25px;padding-top:18px;gap:13px}.nx-auth-next-copy p{font-size:12px;line-height:1.75}.nx-auth-action{margin-top:24px;min-height:46px}.nx-auth-progress{gap:8px;padding:17px 0}.nx-auth-progress-connector{width:13px}.nx-auth-stage{grid-template-columns:21px minmax(0,1fr);column-gap:6px}.nx-auth-stage-index{font-size:8px}.nx-auth-stage-indicator{width:21px;height:21px;font-size:10px}.nx-auth-stage-text{font-size:9px;line-height:1.35}.nx-auth-footer{padding-top:14px}.nx-auth-footer-brand{font-size:8px}.nx-auth-footer-copy{font-size:7px;letter-spacing:.1em}}\n@media(max-width:380px){.nx-auth-feedback-shell{width:calc(100% - 30px)}.nx-auth-header-status{max-width:126px;text-align:right;line-height:1.45}.nx-auth-brand-product{display:none}.nx-auth-stage{grid-template-columns:1fr;row-gap:5px}.nx-auth-stage-index{grid-row:1;grid-column:1}.nx-auth-stage-indicator{grid-row:2;grid-column:1;margin-bottom:0}.nx-auth-stage-text{grid-row:3;grid-column:1}.nx-auth-progress-connector{align-self:center}}\n@media(prefers-reduced-motion:reduce){.nx-auth-feedback{animation:none}.nx-auth-action{transition:none}}\n";
  if (!document.getElementById("nx-auth-feedback-inline-styles")) {
    const authStyle = document.createElement("style");
    authStyle.id = "nx-auth-feedback-inline-styles";
    authStyle.textContent = AUTH_FEEDBACK_STYLES;
    (document.head || document.documentElement).appendChild(authStyle);
  }

  const LANGUAGES = ["es", "en", "pt", "de", "fr", "id"];
  const MESSAGES = {
    es: {
      product: "LAUNCHER · SOCIAL",
      secure: "IDENTIDAD NEKRONEX",
      successStatus: "VERIFICACIÓN COMPLETADA",
      errorStatus: "ENLACE NO DISPONIBLE",
      successEyebrow: "NEKRONEX SOCIAL / VERIFICACIÓN DE CORREO",
      successTitle: "Correo confirmado.",
      successBody: "Tu dirección de correo está verificada. Tu cuenta NEKRONEX está lista para usar.",
      successNext: "Tu siguiente paso",
      successInstructions: "Abre NEKRONEX Launcher y entra en Amigos → NEKRONEX → Iniciar sesión con el correo y la contraseña que elegiste al registrarte.",
      successAction: "Volver a NEKRONEX",
      errorEyebrow: "NEKRONEX SOCIAL / ESTADO DEL ENLACE",
      errorTitle: "Este enlace ya no está disponible.",
      errorBody: "El enlace pudo caducar o haberse utilizado anteriormente. Por seguridad, los enlaces de confirmación son de un solo uso.",
      errorNext: "Qué puedes hacer",
      errorInstructions: "Vuelve a NEKRONEX Launcher e intenta iniciar sesión. Si tu cuenta todavía no está verificada, solicita un nuevo correo y abre el mensaje más reciente.",
      errorAction: "Volver a NEKRONEX",
      stepOne: "Correo recibido",
      stepTwoSuccess: "Dirección verificada",
      stepThreeSuccess: "Acceso disponible",
      stepTwoError: "Enlace sin validar",
      stepThreeError: "Revisar cuenta",
      footer: "NEKRONEX SOCIAL · IDENTIDAD Y ACCESO",
      languageLabel: "Idioma"
    },
    en: {
      product: "LAUNCHER · SOCIAL",
      secure: "NEKRONEX IDENTITY",
      successStatus: "VERIFICATION COMPLETE",
      errorStatus: "LINK UNAVAILABLE",
      successEyebrow: "NEKRONEX SOCIAL / EMAIL VERIFICATION",
      successTitle: "Email confirmed.",
      successBody: "Your email address is verified. Your NEKRONEX account is ready to use.",
      successNext: "Your next step",
      successInstructions: "Open NEKRONEX Launcher, go to Friends → NEKRONEX → Sign in, and use the email address and password you chose during registration.",
      successAction: "Return to NEKRONEX",
      errorEyebrow: "NEKRONEX SOCIAL / LINK STATUS",
      errorTitle: "This link is no longer available.",
      errorBody: "The link may have expired or already been used. For your security, confirmation links can only be used once.",
      errorNext: "What you can do",
      errorInstructions: "Return to NEKRONEX Launcher and try to sign in. If your account is not verified yet, request a new email and open the most recent message.",
      errorAction: "Return to NEKRONEX",
      stepOne: "Email received",
      stepTwoSuccess: "Address verified",
      stepThreeSuccess: "Access available",
      stepTwoError: "Link not verified",
      stepThreeError: "Check account",
      footer: "NEKRONEX SOCIAL · IDENTITY AND ACCESS",
      languageLabel: "Language"
    },
    pt: {
      product: "LAUNCHER · SOCIAL",
      secure: "IDENTIDADE NEKRONEX",
      successStatus: "VERIFICAÇÃO CONCLUÍDA",
      errorStatus: "LINK INDISPONÍVEL",
      successEyebrow: "NEKRONEX SOCIAL / VERIFICAÇÃO DE E-MAIL",
      successTitle: "E-mail confirmado.",
      successBody: "Seu endereço de e-mail foi verificado. Sua conta NEKRONEX está pronta para uso.",
      successNext: "Seu próximo passo",
      successInstructions: "Abra o NEKRONEX Launcher, acesse Amigos → NEKRONEX → Iniciar sessão e use o e-mail e a senha escolhidos no cadastro.",
      successAction: "Voltar ao NEKRONEX",
      errorEyebrow: "NEKRONEX SOCIAL / STATUS DO LINK",
      errorTitle: "Este link não está mais disponível.",
      errorBody: "O link pode ter expirado ou já ter sido utilizado. Por segurança, os links de confirmação só podem ser usados uma vez.",
      errorNext: "O que você pode fazer",
      errorInstructions: "Volte ao NEKRONEX Launcher e tente entrar. Se sua conta ainda não estiver verificada, solicite um novo e-mail e abra a mensagem mais recente.",
      errorAction: "Voltar ao NEKRONEX",
      stepOne: "E-mail recebido",
      stepTwoSuccess: "Endereço verificado",
      stepThreeSuccess: "Acesso disponível",
      stepTwoError: "Link não verificado",
      stepThreeError: "Verificar conta",
      footer: "NEKRONEX SOCIAL · IDENTIDADE E ACESSO",
      languageLabel: "Idioma"
    },
    de: {
      product: "LAUNCHER · SOCIAL",
      secure: "NEKRONEX IDENTITÄT",
      successStatus: "VERIFIZIERUNG ABGESCHLOSSEN",
      errorStatus: "LINK NICHT VERFÜGBAR",
      successEyebrow: "NEKRONEX SOCIAL / E-MAIL-VERIFIZIERUNG",
      successTitle: "E-Mail bestätigt.",
      successBody: "Deine E-Mail-Adresse wurde bestätigt. Dein NEKRONEX-Konto ist jetzt einsatzbereit.",
      successNext: "Dein nächster Schritt",
      successInstructions: "Öffne NEKRONEX Launcher und gehe zu Freunde → NEKRONEX → Anmelden. Verwende die E-Mail-Adresse und das Passwort aus deiner Registrierung.",
      successAction: "Zurück zu NEKRONEX",
      errorEyebrow: "NEKRONEX SOCIAL / LINK-STATUS",
      errorTitle: "Dieser Link ist nicht mehr verfügbar.",
      errorBody: "Der Link ist möglicherweise abgelaufen oder wurde bereits verwendet. Bestätigungslinks können aus Sicherheitsgründen nur einmal verwendet werden.",
      errorNext: "Das kannst du tun",
      errorInstructions: "Kehre zu NEKRONEX Launcher zurück und versuche, dich anzumelden. Falls dein Konto noch nicht bestätigt ist, fordere eine neue E-Mail an und öffne die neueste Nachricht.",
      errorAction: "Zurück zu NEKRONEX",
      stepOne: "E-Mail erhalten",
      stepTwoSuccess: "Adresse bestätigt",
      stepThreeSuccess: "Zugriff verfügbar",
      stepTwoError: "Link nicht bestätigt",
      stepThreeError: "Konto prüfen",
      footer: "NEKRONEX SOCIAL · IDENTITÄT UND ZUGRIFF",
      languageLabel: "Sprache"
    },
    fr: {
      product: "LAUNCHER · SOCIAL",
      secure: "IDENTITÉ NEKRONEX",
      successStatus: "VÉRIFICATION TERMINÉE",
      errorStatus: "LIEN INDISPONIBLE",
      successEyebrow: "NEKRONEX SOCIAL / VÉRIFICATION DE L’E-MAIL",
      successTitle: "E-mail confirmé.",
      successBody: "Votre adresse e-mail est vérifiée. Votre compte NEKRONEX est prêt à être utilisé.",
      successNext: "Votre prochaine étape",
      successInstructions: "Ouvrez NEKRONEX Launcher, accédez à Amis → NEKRONEX → Connexion et utilisez l’adresse e-mail et le mot de passe choisis lors de l’inscription.",
      successAction: "Retourner sur NEKRONEX",
      errorEyebrow: "NEKRONEX SOCIAL / ÉTAT DU LIEN",
      errorTitle: "Ce lien n’est plus disponible.",
      errorBody: "Le lien a peut-être expiré ou a déjà été utilisé. Pour votre sécurité, les liens de confirmation ne peuvent être utilisés qu’une seule fois.",
      errorNext: "Que pouvez-vous faire ?",
      errorInstructions: "Retournez dans NEKRONEX Launcher et essayez de vous connecter. Si votre compte n’est pas encore vérifié, demandez un nouvel e-mail et ouvrez le message le plus récent.",
      errorAction: "Retourner sur NEKRONEX",
      stepOne: "E-mail reçu",
      stepTwoSuccess: "Adresse vérifiée",
      stepThreeSuccess: "Accès disponible",
      stepTwoError: "Lien non vérifié",
      stepThreeError: "Vérifier le compte",
      footer: "NEKRONEX SOCIAL · IDENTITÉ ET ACCÈS",
      languageLabel: "Langue"
    },
    id: {
      product: "LAUNCHER · SOCIAL",
      secure: "IDENTITAS NEKRONEX",
      successStatus: "VERIFIKASI SELESAI",
      errorStatus: "TAUTAN TIDAK TERSEDIA",
      successEyebrow: "NEKRONEX SOCIAL / VERIFIKASI EMAIL",
      successTitle: "Email dikonfirmasi.",
      successBody: "Alamat email Anda telah diverifikasi. Akun NEKRONEX Anda siap digunakan.",
      successNext: "Langkah berikutnya",
      successInstructions: "Buka NEKRONEX Launcher, masuk ke Teman → NEKRONEX → Masuk, lalu gunakan email dan kata sandi yang Anda pilih saat mendaftar.",
      successAction: "Kembali ke NEKRONEX",
      errorEyebrow: "NEKRONEX SOCIAL / STATUS TAUTAN",
      errorTitle: "Tautan ini tidak lagi tersedia.",
      errorBody: "Tautan mungkin telah kedaluwarsa atau sudah digunakan. Demi keamanan, tautan konfirmasi hanya dapat digunakan satu kali.",
      errorNext: "Yang dapat Anda lakukan",
      errorInstructions: "Kembali ke NEKRONEX Launcher dan coba masuk. Jika akun Anda belum diverifikasi, minta email baru dan buka pesan terbaru.",
      errorAction: "Kembali ke NEKRONEX",
      stepOne: "Email diterima",
      stepTwoSuccess: "Alamat terverifikasi",
      stepThreeSuccess: "Akses tersedia",
      stepTwoError: "Tautan belum diverifikasi",
      stepThreeError: "Periksa akun",
      footer: "NEKRONEX SOCIAL · IDENTITAS DAN AKSES",
      languageLabel: "Bahasa"
    }
  };

  const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  const queryParams = new URLSearchParams(window.location.search);
  const readAuthParam = (name) => hashParams.get(name) || queryParams.get(name) || "";
  const errorCode = readAuthParam("error_code") || readAuthParam("error");
  const errorDescription = readAuthParam("error_description");
  const signupType = readAuthParam("type");
  const hasImplicitSignupSession = signupType === "signup" &&
    (Boolean(readAuthParam("access_token")) || readAuthParam("token_type").toLowerCase() === "bearer");
  const hasSuccessfulPkceCallback = Boolean(queryParams.get("code")) &&
    (!signupType || signupType === "signup");
  const isError = Boolean(errorCode || errorDescription);
  const isSuccess = !isError && (hasImplicitSignupSession || hasSuccessfulPkceCallback);

  if (!isError && !isSuccess) return;

  // Remove temporary Auth material from the address bar without persisting tokens or codes.
  const authKeys = [
    "access_token", "refresh_token", "token_type", "expires_in", "expires_at",
    "provider_token", "provider_refresh_token", "code", "type", "error",
    "error_code", "error_description"
  ];
  const hasAuthMaterial = authKeys.some((key) => hashParams.has(key) || queryParams.has(key));
  if (hasAuthMaterial) {
    try {
      const cleanUrl = new URL(window.location.href);
      authKeys.forEach((key) => {
        cleanUrl.searchParams.delete(key);
        hashParams.delete(key);
      });
      cleanUrl.hash = hashParams.toString() ? `#${hashParams.toString()}` : "";
      window.history.replaceState(window.history.state, document.title,
        `${cleanUrl.pathname}${cleanUrl.search}${cleanUrl.hash}`);
    } catch (error) {
      // No token or authorization code is copied to storage if cleanup fails.
    }
  }

  function getLanguage() {
    try {
      const selected = localStorage.getItem("nekronex-language-v3") ||
        localStorage.getItem("nyvex-language") || "es";
      return LANGUAGES.includes(selected) ? selected : "es";
    } catch (error) {
      return "es";
    }
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function showFeedback() {
    if (document.querySelector(".nx-auth-feedback")) return;
    const success = isSuccess;
    document.body.classList.add("nx-auth-feedback-active");

    const page = el("main", `nx-auth-feedback ${success ? "is-success" : "is-error"}`);
    page.setAttribute("aria-live", "polite");
    page.setAttribute("aria-label", success ? "NEKRONEX email verification complete" : "NEKRONEX email verification link status");

    const shell = el("div", "nx-auth-feedback-shell");
    const header = el("header", "nx-auth-header");
    const brand = el("a", "nx-auth-brand");
    brand.href = "/";
    brand.setAttribute("aria-label", "NEKRONEX home");
    const logo = el("img", "nx-auth-brand-symbol");
    logo.src = "/assets/brand/favicon-48.png";
    logo.alt = "";
    logo.width = 36;
    logo.height = 36;
    const brandText = el("span", "nx-auth-brand-name", "NEKRONEX");
    brand.append(logo, brandText, el("span", "nx-auth-brand-product", "SOCIAL"));

    const headerStatus = el("div", "nx-auth-header-status");
    const statusDot = el("span", "nx-auth-status-dot");
    const statusLabel = el("span", "");
    statusLabel.setAttribute("data-auth-copy", success ? "successStatus" : "errorStatus");
    headerStatus.append(statusDot, statusLabel);
    header.append(brand, headerStatus);

    const content = el("section", "nx-auth-content");
    const copy = el("div", "nx-auth-copy");
    const eyebrow = el("p", "nx-auth-eyebrow");
    eyebrow.setAttribute("data-auth-copy", success ? "successEyebrow" : "errorEyebrow");
    const title = el("h1", "nx-auth-title");
    title.setAttribute("data-auth-copy", success ? "successTitle" : "errorTitle");
    const body = el("p", "nx-auth-description");
    body.setAttribute("data-auth-copy", success ? "successBody" : "errorBody");

    const next = el("div", "nx-auth-next");
    const nextRule = el("span", "nx-auth-next-rule");
    const nextTitle = el("strong", "");
    nextTitle.setAttribute("data-auth-copy", success ? "successNext" : "errorNext");
    const nextText = el("p", "");
    nextText.setAttribute("data-auth-copy", success ? "successInstructions" : "errorInstructions");
    next.append(nextRule, el("div", "nx-auth-next-copy"));
    next.querySelector(".nx-auth-next-copy").append(nextTitle, nextText);

    const action = el("a", "nx-auth-action");
    action.href = "/";
    action.append(el("span", ""), el("span", "nx-auth-action-label"));
    action.querySelector(".nx-auth-action-label").setAttribute("data-auth-copy", success ? "successAction" : "errorAction");
    action.querySelector("span:first-child").textContent = "↗";

    copy.append(eyebrow, title, body, next, action);

    const visual = el("aside", "nx-auth-visual");
    visual.setAttribute("aria-hidden", "true");
    const orbit = el("div", "nx-auth-orbit nx-auth-orbit-outer");
    const orbitInner = el("div", "nx-auth-orbit nx-auth-orbit-inner");
    const emblem = el("div", "nx-auth-emblem");
    const emblemImage = el("img", "nx-auth-emblem-image");
    emblemImage.src = "/assets/brand/icon-192.png";
    emblemImage.alt = "";
    emblemImage.width = 192;
    emblemImage.height = 192;
    emblem.appendChild(emblemImage);
    const visualLabel = el("div", "nx-auth-visual-label");
    visualLabel.append(el("span", "nx-auth-visual-index", success ? "01 / VERIFIED" : "01 / ACTION REQUIRED"));
    visualLabel.append(el("span", "nx-auth-visual-name", "NEKRONEX"));
    visual.append(orbit, orbitInner, emblem, visualLabel);

    content.append(copy, visual);

    const progress = el("section", "nx-auth-progress");
    progress.setAttribute("aria-label", "Verification stages");
    const stages = [
      { index: "01", successKey: "stepOne", errorKey: "stepOne", state: "done" },
      { index: "02", successKey: "stepTwoSuccess", errorKey: "stepTwoError", state: success ? "done" : "error" },
      { index: "03", successKey: "stepThreeSuccess", errorKey: "stepThreeError", state: success ? "done" : "pending" }
    ];
    stages.forEach((stage, index) => {
      if (index) progress.appendChild(el("span", `nx-auth-progress-connector ${success || index === 1 ? "is-complete" : ""}`));
      const item = el("div", `nx-auth-stage is-${stage.state}`);
      item.append(el("span", "nx-auth-stage-index", stage.index));
      item.append(el("span", "nx-auth-stage-indicator", stage.state === "done" ? "✓" : stage.state === "error" ? "!" : "—"));
      const stageText = el("span", "nx-auth-stage-text");
      stageText.setAttribute("data-auth-copy", stage.successKey);
      stageText.dataset.errorCopy = stage.errorKey;
      item.appendChild(stageText);
      progress.appendChild(item);
    });

    const footer = el("footer", "nx-auth-footer");
    const footerBrand = el("span", "nx-auth-footer-brand", "N / NEKRONEX");
    const footerText = el("span", "nx-auth-footer-copy");
    footerText.setAttribute("data-auth-copy", "footer");
    footer.append(footerBrand, footerText);

    shell.append(header, content, progress, footer);
    page.appendChild(shell);
    document.body.appendChild(page);

    function render(language) {
      const selected = MESSAGES[LANGUAGES.includes(language) ? language : "es"] || MESSAGES.es;
      page.querySelectorAll("[data-auth-copy]").forEach((node) => {
        const key = node.getAttribute("data-auth-copy");
        node.textContent = selected[key] || "";
      });
      page.querySelectorAll("[data-error-copy]").forEach((node) => {
        if (!success) node.textContent = selected[node.dataset.errorCopy] || "";
      });
    }

    window.addEventListener("nekronex:language", (event) => {
      render(event.detail?.lang || getLanguage());
    });
    render(getLanguage());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", showFeedback, { once: true });
  } else {
    showFeedback();
  }
})();
