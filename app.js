/* =========================================================
   Untukmu — Interactive Letter, Cat Effects & Smooth Transitions
   ========================================================= */

(() => {
  "use strict";

  // Credentials requested by user
  const VALID_USER = "sayangku";
  const VALID_PASS = "101112";

  // Exact verbatim paragraphs of the letter
  const LETTER_PARAGRAPHS = [
    "aku mau ngomong secara serius sama kamu, dan aku harap kamu bisa membaca ini pelan-pelan sampai selesai, bukan untuk merasa disalahkan, tapi supaya kamu bisa memahami apa yang selama ini aku rasakan.",
    "selama inii aku merasa kalau hubungan kita sedikit melonggar. dari sudut pandang aku sendiri, belakangan perhatian dan usaha kita untuk saling memahami terasa sedikit berkurang. selama ini aku selalu berusaha memahami ketika kamu lelah, punya masalah, atau sedang tidak ingin bercerita karena aku khawatir dan peduli sama kamu. tapi belakangan aku juga mulai memahami diriku sendiri, ternyata selama ini aku terlalu sering mengesampingkan perasaanku sendiri. padahal aku juga butuh diperhatikan, dipahami, dan diyakinkan oleh kamu.",
    "memang hubungan ini bukan perlombaan tentang siapa yang paling bisa mengerti siapa. tapi yang aku harapkan sebenarnya sederhana, kita berdua sama-sama mau belajar memahami satu sama lain. bukan hanya aku yang berusaha mengerti keadaan kamu, atau hanya kamu yang berusaha mengerti keadaan aku, melainkan kita saling mengusahakan itu bersama-sama.",
    "aku juga sadar kamu nggak harus selalu menceritakan semua masalah kamu ke aku. mungkin cara kamu menghadapi masalah memang berbeda dengan aku. ada orang yang lebih nyaman menyendiri dahulu sebelum bercerita, dan aku berusaha memahami itu. tapi aku juga ingin kamu memahami bahwa ketika kamu terus menutup diri tanpa memberikan sedikit penjelasan, terkadang aku merasa seperti dijauhkan dari kehidupan kamu.",
    "aku bukan meminta kamu untuk selalu bercerita atau memaksakan diri untuk terbuka ketika kamu belum siap. aku hanya berharap kita bisa menemukan jalan tengah. misalnya, kamu cukup bilang, \"aku lagi ada masalah, mungkin aku butuh waktu sendiri dulu, tapi bukan berarti aku menjauh dari kamu.\" sesederhana itu sebenarnya sudah cukup membuat aku merasa lebih tenang dan aman. karena setidaknya aku tahu keadaan kamu dan nggak harus terus menebak-nebak apa yang sedang terjadi.",
    "selama ini aku memahami bahwa kamu juga butuh tempat untuk pulang, dan aku ada di sini untuk menjadi tempat itu karena memang itu keinginan tulus aku sendiri. aku ingin kamu merasa aman ketika bersamaku, bisa bercerita tanpa takut dihakimi, bisa menunjukkan sisi lelahmu tanpa harus berpura-pura baik-baik saja. tapi aku juga manusia yang membutuhkan tempat pulang. aku juga ingin sesekali dicari, ditanyakan kabarnya, didengarkan ceritanya, dan diyakinkan bahwa keberadaanku juga berarti buat kamu.",
    "aku mau memperjuangkan hubungan ini, tapi aku nggak ingin perjuangan itu hanya terasa berasal dari satu pihak. aku nggak ingin selalu menjadi orang yang memulai percakapan, mencari kabar, mengusahakan kedekatan, atau mencari cara supaya hubungan ini tetap terasa hangat. sesekali aku juga ingin merasakan bahwa kamu melakukan semua itu karena memang kamu ingin, bukan karena aku meminta atau mengingatkan kamu berkali-kali.",
    "aku juga ingin merasa bahwa aku benar-benar menjadi seseorang yang kamu pilih dengan keinginan hati kamu sendiri. bukan karena kasihan, bukan karena terpaksa, bukan karena takut menyakiti perasaanku, dan bukan sekadar karena sudah terbiasa ada aku. aku ingin tahu bahwa kamu memang masih menginginkan aku berada di kehidupan kamu, sama seperti aku yang masih ingin kamu ada di kehidupanku.",
    "aku nggak mempermasalahkan sifat kamu yang ramah kepada orang lain. aku tahu itu bagian dari diri kamu dan aku nggak ingin mengubah kepribadian kamu. hanya saja, aku berharap kita bisa sama-sama memahami batasan dalam menjaga hubungan ini. aku ingin ada hal-hal yang membuat hubungan kita terasa istimewa, bukan karena kita harus membatasi pertemanan masing-masing, tetapi karena kita sama-sama tahu bagaimana menjaga perasaan pasangan. aku juga akan berusaha melakukan hal yang sama untuk kamu.",
    "dan kalau ada sesuatu dari diriku yang membuat kamu kurang nyaman, kalau ada sikapku yang pernah menyakiti kamu, atau ada hal yang selama ini kamu pendam, tolong ceritakan. aku nggak mau kamu harus berpura-pura baik-baik saja hanya supaya aku nggak merasa sedih. aku lebih memilih mendengar kejujuran yang mungkin terasa berat daripada terus menjalani hubungan dengan banyak pertanyaan yang nggak pernah terjawab.",
    "aku juga nggak mau kita hanya saling menjanjikan perubahan ketika sedang membicarakan masalah, lalu semuanya kembali seperti semula setelah beberapa hari. aku ingin ada perkembangan kecil yang benar-benar kita usahakan. nggak harus langsung sempurna, nggak harus berubah dalam satu malam, tapi setidaknya kita sama-sama menunjukkan bahwa hubungan ini memang ingin kita perbaiki.",
    "aku tahu aku juga punya kekurangan. aku nggak menganggap diriku sudah menjadi pasangan yang sempurna. mungkin ada sikapku yang belum bisa memahami kamu, mungkin ada perkataanku yang pernah membuat kamu kecewa, atau mungkin ada hal yang tanpa sadar membuat kamu merasa nggak nyaman. aku terbuka untuk mendengar semuanya. aku mau mengevaluasi diriku sendiri, bukan hanya meminta kamu mengevaluasi dirimu.",
    "aku ingin kita menjadi dua orang yang bisa saling mengingatkan tanpa merasa diserang, saling memperbaiki tanpa merasa direndahkan, dan saling memahami tanpa harus menunggu salah satunya merasa terluka terlebih dahulu.",
    "jujur, belakangan aku sering mempertanyakan posisiku sendiri di kehidupan kamu. bukan karena aku ingin terus-menerus diyakinkan, tetapi karena terkadang aku merasa kesepian meskipun sedang menjalani hubungan dengan seseorang yang aku sayangi. aku nggak ingin terus menebak apakah aku masih menjadi seseorang yang kamu inginkan, apakah kamu masih nyaman bersamaku, atau apakah sebenarnya ada sesuatu yang berubah tetapi belum kamu ceritakan.",
    "aku hanya ingin hubungan yang membuat kita sama-sama merasa aman. hubungan yang nggak membuat salah satunya harus terus menebak-nebak, terus meminta perhatian, atau terus mempertanyakan ketulusan pasangannya. aku ingin kita punya inisiatif untuk saling menjaga, bahkan tanpa harus selalu diminta. karena menurutku, memahami pasangan bukan hanya tentang mendengarkan ketika dia mengeluh, tetapi juga belajar mengenali apa yang membuatnya merasa dicintai.",
    "jadi, aku mau meminta kamu untuk jujur sama aku. apakah kamu masih ingin menjalani hubungan ini dan memperjuangkannya bersamaku? apakah masih ada keinginan dari hati kamu untuk membangun sesuatu yang lebih baik denganku? kalau ada hal yang berubah, ceritakan. kalau ada yang kurang, sampaikan. kalau kamu butuh waktu, aku akan berusaha menghargainya. aku nggak ingin mendapatkan jawaban hanya karena kamu merasa nggak enak kepadaku. aku ingin jawaban yang benar-benar berasal dari hati kamu sendiri.",
    "aku menyampaikan semua ini bukan karena ingin membuat kamu merasa bersalah, bukan juga karena ingin menuntut kamu menjadi seseorang yang berbeda. aku hanya ingin kamu mengetahui bahwa di balik sikapku yang mungkin selama ini terlihat baik-baik saja, ada perasaan yang juga ingin didengarkan dan dipahami.",
    "aku masih ingin belajar memahami kamu, masih ingin tumbuh bersama kamu, dan masih ingin menjadi seseorang yang bisa kamu andalkan. tapi aku juga berharap kamu mau melakukan hal yang sama untukku. aku nggak meminta hubungan yang selalu sempurna, aku hanya meminta hubungan yang kedua orang di dalamnya sama-sama mau berusaha ketika ada sesuatu yang perlu diperbaiki.",
    "setelah kamu membaca ini, aku nggak meminta kamu untuk langsung menjawab semuanya sekarang. ambil waktu secukupnya untuk memikirkan apa yang benar-benar kamu rasakan dan inginkan. aku lebih menghargai jawaban yang jujur setelah kamu memikirkannya dengan tenang daripada jawaban cepat yang hanya bertujuan menenangkan aku.",
    "dan satu hal yang ingin aku kamu tahu, aku nggak ingin kamu berubah hanya karena takut kehilangan aku. aku ingin kita memperbaiki semuanya karena memang kita sama-sama ingin mempertahankan dan membangun hubungan ini. aku pun akan melakukan bagian itu, bukan hanya meminta kamu melakukannya.",
    "aku masih di sini dengan keinginan untuk memperbaiki semuanya bersama kamu. tapi kali ini aku juga ingin kita sama-sama hadir, bukan hanya satu orang yang terus berusaha meraih sementara yang lain tanpa sadar semakin menjauh.",
    "aku sayang sama kamu, dan justru karena itu aku ingin kita membicarakan semuanya dengan baik-baik. aku ingin hubungan ini menjadi tempat yang nyaman untuk kita berdua, tempat kita bisa menjadi diri sendiri, saling bercerita, saling menguatkan, dan saling memilih setiap harinya.",
    "aku nggak ingin kita hanya bertahan karena sudah terlanjur berjalan sejauh ini. aku ingin kita tetap bersama karena memang masih ada ketulusan dan keinginan dari hati masing-masing untuk berjalan lebih jauh lagi."
  ];

  // Cozy cat messages matching the gentle tone of the letter
  const CORNER_MESSAGES = [
    "meong~ baca pelan-pelan ya",
    "nggak perlu buru-buru jawab",
    "tarik napas dulu, nggak apa-apa",
    "purr... aku di sini nemenin kamu",
    "terima kasih sudah mau membaca sampai sini",
    "minum air dulu kalau haus ya",
    "meong lembut~ peluk hangat",
    "baca dengan tenang ya"
  ];

  const LOGIN_PET_MESSAGES = [
    "purr~ geli tau!",
    "meong~ kangen kamu",
    "masukin kodenya pelan-pelan ya",
    "aku merem pas kamu ketik password kok!"
  ];

  const ENV_CAT_MESSAGES = [
    "buka pelan-pelan ya~",
    "meong! suratnya sudah siap",
    "purr... ketuk segelnya!",
    "aku jagain amplopnya nih"
  ];

  const PAW_SVG = `<svg viewBox="0 0 24 24" fill="currentColor" width="100%" height="100%"><circle cx="6.5" cy="9.5" r="2"></circle><circle cx="10.2" cy="6.2" r="2"></circle><circle cx="14.4" cy="6.2" r="2"></circle><circle cx="17.8" cy="9.5" r="2"></circle><path d="M12 11.2c-3.1 0-5.4 2.3-5.4 4.7 0 1.7 1.4 2.9 3.1 2.9.9 0 1.6-.4 2.3-.4s1.4.4 2.3.4c1.7 0 3.1-1.2 3.1-2.9 0-2.4-2.3-4.7-5.4-4.7Z"></path></svg>`;

  // Elements
  const body = document.body;
  const loginScreen = document.getElementById("login-screen");
  const envelopeScreen = document.getElementById("envelope-screen");
  const letterScreen = document.getElementById("letter-screen");
  const questionScreen = document.getElementById("question-screen");
  const resultScreen = document.getElementById("result-screen");
  const transitionVeil = document.getElementById("transition-veil");

  const loginForm = document.getElementById("login-form");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const togglePasswordBtn = document.getElementById("toggle-password");
  const eyeIcon = document.getElementById("eye-icon");
  const loginError = document.getElementById("login-error");
  const loginCard = document.getElementById("login-card");

  const loginCatStage = document.getElementById("login-cat-stage");
  const loginCat = document.getElementById("login-cat");
  const loginCatBubble = document.getElementById("login-cat-bubble");
  const pupilLeft = document.getElementById("pupil-left");
  const pupilRight = document.getElementById("pupil-right");

  const envelopeWrapper = document.getElementById("envelope-wrapper");
  const envelopeCatWrap = document.getElementById("envelope-cat-wrap");
  const envCatBubble = document.getElementById("env-cat-bubble");
  const envelopeHint = document.getElementById("envelope-hint");
  const envelopeLogout = document.getElementById("envelope-logout");

  const letterBody = document.getElementById("letter-body");
  const progressFill = document.getElementById("progress-fill");
  const progressCat = document.getElementById("progress-cat");
  const refoldBtn = document.getElementById("refold-btn");
  const footerRefoldBtn = document.getElementById("footer-refold-btn");
  const letterLogout = document.getElementById("letter-logout");
  const fontDecBtn = document.getElementById("font-dec");
  const fontIncBtn = document.getElementById("font-inc");
  const themeToggleBtn = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-label");
  const effectsToggleBtn = document.getElementById("effects-toggle");

  const sleepingCatWrap = document.getElementById("sleeping-cat-wrap");
  const closingCatsWrap = document.getElementById("closing-cats-wrap");
  const petCatsBtn = document.getElementById("pet-cats-btn");
  const purrCounterEl = document.getElementById("purr-counter");

  const sidePeekLeft = document.getElementById("side-peek-left");
  const sidePeekRight = document.getElementById("side-peek-right");

  const cornerCatBtn = document.getElementById("corner-cat-btn");
  const cornerBubble = document.getElementById("corner-bubble");

  // Screen 4 & 5 elements
  const finishReadingBtn = document.getElementById("finish-reading-btn");
  const questionBackBtn = document.getElementById("question-back-btn");
  const questionLogout = document.getElementById("question-logout");
  const royalCatWrap = document.getElementById("royal-cat-wrap");
  const answerForm = document.getElementById("answer-form");
  const choiceCards = Array.from(document.querySelectorAll(".choice-card"));
  const answerMessage = document.getElementById("answer-message");
  const answerError = document.getElementById("answer-error");

  const resultTitle = document.getElementById("result-title");
  const resultSubtitle = document.getElementById("result-subtitle");
  const resultBadge = document.getElementById("result-badge");
  const resultMessageText = document.getElementById("result-message-text");
  const resultDate = document.getElementById("result-date");
  const editAnswerBtn = document.getElementById("edit-answer-btn");
  const resultToLetterBtn = document.getElementById("result-to-letter-btn");
  const resultLogoutBtn = document.getElementById("result-logout-btn");

  const particlesLayer = document.getElementById("particles-layer");
  const pawTrailLayer = document.getElementById("paw-trail-layer");
  const fxLayer = document.getElementById("fx-layer");

  // State
  let effectsEnabled = true;
  let currentThemeIndex = 0;
  const themes = [
    { className: "theme-cream", label: "Krem" },
    { className: "theme-butter", label: "Kuning" },
    { className: "theme-night", label: "Malam" }
  ];
  let fontSize = 1.09; // rem
  let purrCount = 0;
  let cornerMsgIdx = 0;
  let loginBubbleTimer = null;
  let cornerBubbleTimer = null;
  let pawSideToggle = false;
  let envelopeOpened = false;
  let paragraphObserver = null;
  let questionObserver = null;
  let selectedChoice = null;
  let selectedTone = "yes";

  // ==================== Helpers ====================

  function showBubble(el, text, duration = 2600, timerRefSetter = null) {
    if (!el) return;
    el.textContent = text;
    el.classList.add("show");
    if (timerRefSetter) {
      timerRefSetter(
        setTimeout(() => {
          el.classList.remove("show");
        }, duration)
      );
    }
  }

  function spawnSparkles(x, y, count = 12) {
    if (!effectsEnabled) return;
    for (let i = 0; i < count; i++) {
      const s = document.createElement("span");
      s.className = "click-sparkle";
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const dist = 36 + Math.random() * 58;
      s.style.left = `${x}px`;
      s.style.top = `${y}px`;
      s.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
      s.style.setProperty("--ty", `${Math.sin(angle) * dist}px`);
      s.style.width = `${6 + Math.random() * 5}px`;
      s.style.height = s.style.width;
      s.style.background = i % 2 === 0 ? "#ffd454" : "#fff4c2";
      fxLayer.appendChild(s);
      setTimeout(() => s.remove(), 1000);
    }
  }

  function spawnHearts(x, y, count = 5) {
    if (!effectsEnabled) return;
    const symbols = ["💛", "🐾", "✨"];
    for (let i = 0; i < count; i++) {
      const h = document.createElement("span");
      h.className = "click-heart";
      h.textContent = symbols[i % symbols.length];
      h.style.left = `${x + (Math.random() - 0.5) * 44}px`;
      h.style.top = `${y + (Math.random() - 0.5) * 16}px`;
      h.style.fontSize = `${14 + Math.random() * 10}px`;
      h.style.setProperty("--dx", `${(Math.random() - 0.5) * 70}px`);
      h.style.animationDelay = `${i * 0.06}s`;
      fxLayer.appendChild(h);
      setTimeout(() => h.remove(), 1600);
    }
  }

  function spawnClickPaw(x, y) {
    if (!effectsEnabled) return;
    const p = document.createElement("span");
    p.className = "click-paw";
    pawSideToggle = !pawSideToggle;
    const rot = pawSideToggle ? -18 + Math.random() * 8 : 14 + Math.random() * 8;
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    p.style.setProperty("--rot", `${rot}deg`);
    p.innerHTML = PAW_SVG;
    fxLayer.appendChild(p);
    setTimeout(() => p.remove(), 1700);
  }

  function triggerBounce(el, cls = "purr-bounce", duration = 560) {
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    setTimeout(() => el.classList.remove(cls), duration);
  }

  // ==================== Ambient Particles & Paw Trails ====================

  function createAmbientParticles() {
    particlesLayer.innerHTML = "";
    // Golden dust motes
    for (let i = 0; i < 24; i++) {
      const m = document.createElement("span");
      m.className = "mote";
      const size = 4 + Math.random() * 9;
      m.style.width = `${size}px`;
      m.style.height = `${size}px`;
      m.style.left = `${Math.random() * 100}%`;
      m.style.animationDuration = `${11 + Math.random() * 14}s`;
      m.style.animationDelay = `${-Math.random() * 20}s`;
      particlesLayer.appendChild(m);
    }
    // Delicate drifting yellow petals
    for (let i = 0; i < 10; i++) {
      const p = document.createElement("span");
      p.className = "petal";
      const scale = 0.7 + Math.random() * 0.7;
      p.style.left = `${Math.random() * 95}%`;
      p.style.transform = `scale(${scale})`;
      p.style.animationDuration = `${14 + Math.random() * 13}s`;
      p.style.animationDelay = `${-Math.random() * 18}s`;
      particlesLayer.appendChild(p);
    }
  }

  function spawnBackgroundPawWalk() {
    if (!effectsEnabled || document.hidden) return;
    const startY = 18 + Math.random() * 68;
    const fromLeft = Math.random() > 0.5;
    const steps = 6;
    const startX = fromLeft ? -4 : 104;
    const dir = fromLeft ? 1 : -1;

    for (let i = 0; i < steps; i++) {
      setTimeout(() => {
        if (!effectsEnabled) return;
        const paw = document.createElement("span");
        paw.className = "trail-paw";
        const x = startX + dir * (i * 5.2 + Math.random() * 0.8);
        const y = startY + (i % 2 === 0 ? -1.4 : 1.4);
        paw.style.left = `${x}vw`;
        paw.style.top = `${y}vh`;
        paw.style.setProperty("--rot", `${fromLeft ? 82 + (i % 2 ? 12 : -8) : -82 + (i % 2 ? -12 : 8)}deg`);
        paw.innerHTML = PAW_SVG;
        pawTrailLayer.appendChild(paw);
        setTimeout(() => paw.remove(), 5000);
      }, i * 380);
    }
  }

  // Global gentle paw-print on background click
  document.addEventListener("pointerdown", (e) => {
    if (!effectsEnabled) return;
    const interactive = e.target.closest("button, input, a, label, .login-cat-stage, .envelope-cat-wrap, .sleeping-cat-wrap, .closing-cats-wrap, .corner-cat");
    if (interactive) return;
    // Avoid spamming paw prints directly on top of letter text
    if (e.target.closest("#letter-body")) return;
    spawnClickPaw(e.clientX, e.clientY);
  });

  // ==================== Screen Transitions ====================

  function switchScreen(fromScreen, toScreen, afterCallback) {
    transitionVeil.classList.add("active");
    fromScreen.classList.add("screen-leaving");

    setTimeout(() => {
      fromScreen.classList.remove("screen-active", "screen-leaving");
      toScreen.classList.add("screen-active");
      window.scrollTo({ top: 0, behavior: "instant" });
      if (typeof afterCallback === "function") afterCallback();

      setTimeout(() => {
        transitionVeil.classList.remove("active");
      }, 120);
    }, 460);
  }

  // ==================== Screen 1: Login & Interactive Cat ====================

  // Greeting bubble shortly after load
  setTimeout(() => {
    showBubble(loginCatBubble, "meong~ halo!", 3200, (t) => { loginBubbleTimer = t; });
  }, 600);

  // Pupils follow cursor softly on login screen
  document.addEventListener("pointermove", (e) => {
    if (!loginScreen.classList.contains("screen-active")) return;
    if (loginCat.classList.contains("cover-eyes")) return;

    const rect = loginCat.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height * 0.6;
    const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / 260));
    const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / 220));
    const tx = (dx * 3.2).toFixed(2);
    const ty = (dy * 2.4).toFixed(2);

    pupilLeft.style.transform = `translate(${tx}px, ${ty}px)`;
    pupilRight.style.transform = `translate(${tx}px, ${ty}px)`;
  });

  // Typing username shifts cat gaze playfully
  usernameInput.addEventListener("input", () => {
    const len = Math.min(usernameInput.value.length, 16);
    const tx = (-2.6 + (len / 16) * 5.2).toFixed(2);
    pupilLeft.style.transform = `translate(${tx}px, 2.2px)`;
    pupilRight.style.transform = `translate(${tx}px, 2.2px)`;
    loginError.textContent = "";
    loginCat.classList.remove("is-sad");
  });

  function updateCatPasswordState() {
    const isFocused = document.activeElement === passwordInput;
    const isVisible = passwordInput.type === "text";

    if (isFocused && !isVisible) {
      loginCat.classList.add("cover-eyes");
      loginCat.classList.remove("peek-eyes");
    } else if (isFocused && isVisible) {
      loginCat.classList.remove("cover-eyes");
      loginCat.classList.add("peek-eyes");
    } else {
      loginCat.classList.remove("cover-eyes", "peek-eyes");
    }
  }

  passwordInput.addEventListener("focus", () => {
    loginError.textContent = "";
    loginCat.classList.remove("is-sad");
    updateCatPasswordState();
    clearTimeout(loginBubbleTimer);
    showBubble(
      loginCatBubble,
      passwordInput.type === "text" ? "aku ngintip dikit~" : "aku tutup mata ya~",
      2000,
      (t) => { loginBubbleTimer = t; }
    );
  });

  passwordInput.addEventListener("blur", () => {
    setTimeout(updateCatPasswordState, 120);
  });

  togglePasswordBtn.addEventListener("click", () => {
    const showing = passwordInput.type === "text";
    passwordInput.type = showing ? "password" : "text";
    togglePasswordBtn.setAttribute(
      "aria-label",
      showing ? "Tampilkan password" : "Sembunyikan password"
    );
    eyeIcon.innerHTML = showing
      ? `<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle>`
      : `<path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-6.5 0-10-7-10-7a18.5 18.5 0 0 1 5.06-5.94"></path><path d="M9.9 4.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19"></path><line x1="1" y1="1" x2="23" y2="23"></line>`;
    passwordInput.focus();
    updateCatPasswordState();
  });

  // Petting the login cat
  loginCatStage.addEventListener("click", (e) => {
    loginCat.classList.add("is-happy");
    triggerBounce(loginCat);
    clearTimeout(loginBubbleTimer);
    const msg = LOGIN_PET_MESSAGES[Math.floor(Math.random() * LOGIN_PET_MESSAGES.length)];
    showBubble(loginCatBubble, msg, 2400, (t) => { loginBubbleTimer = t; });
    spawnHearts(e.clientX, e.clientY - 12, 4);
    setTimeout(() => loginCat.classList.remove("is-happy"), 1200);
  });

  // Login submit validation
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const userVal = usernameInput.value.trim().toLowerCase();
    const passVal = passwordInput.value.trim();

    if (userVal === VALID_USER && passVal === VALID_PASS) {
      loginError.textContent = "";
      loginCat.classList.remove("cover-eyes", "peek-eyes", "is-sad");
      loginCat.classList.add("is-happy");
      triggerBounce(loginCat);
      clearTimeout(loginBubbleTimer);
      showBubble(loginCatBubble, "yeay! masuk sayangku~", 1600, (t) => { loginBubbleTimer = t; });

      const btnRect = loginForm.getBoundingClientRect();
      spawnSparkles(btnRect.left + btnRect.width / 2, btnRect.top + btnRect.height / 2, 16);
      spawnHearts(btnRect.left + btnRect.width / 2, btnRect.top, 6);

      setTimeout(() => {
        resetEnvelopeState();
        switchScreen(loginScreen, envelopeScreen, () => {
          spawnHearts(window.innerWidth / 2, window.innerHeight * 0.35, 5);
        });
      }, 650);
    } else {
      loginCat.classList.remove("cover-eyes", "peek-eyes", "is-happy");
      loginCat.classList.add("is-sad");
      loginCard.classList.remove("shake");
      void loginCard.offsetWidth;
      loginCard.classList.add("shake");
      loginError.textContent = "Hmm, username atau password belum pas. Coba pelan-pelan lagi ya.";
      clearTimeout(loginBubbleTimer);
      showBubble(loginCatBubble, "eh... belum pas nih?", 2600, (t) => { loginBubbleTimer = t; });
      setTimeout(() => loginCat.classList.remove("is-sad"), 2200);
    }
  });

  // ==================== Screen 2: Envelope Interactions ====================

  function resetEnvelopeState() {
    envelopeOpened = false;
    envelopeWrapper.classList.remove("opening", "flap-open", "letter-rise");
    envelopeHint.style.opacity = "1";
    envCatBubble.textContent = "buka pelan-pelan ya~";
  }

  envelopeWrapper.addEventListener("mouseenter", () => {
    if (!envelopeOpened) {
      envelopeCatWrap.classList.add("excited");
    }
  });

  envelopeWrapper.addEventListener("mouseleave", () => {
    envelopeCatWrap.classList.remove("excited");
  });

  envelopeCatWrap.addEventListener("click", (e) => {
    envelopeCatWrap.classList.add("excited");
    triggerBounce(envelopeCatWrap);
    envCatBubble.textContent = ENV_CAT_MESSAGES[Math.floor(Math.random() * ENV_CAT_MESSAGES.length)];
    spawnHearts(e.clientX, e.clientY - 12, 4);
    setTimeout(() => envelopeCatWrap.classList.remove("excited"), 1300);
  });

  envelopeWrapper.addEventListener("click", () => {
    if (envelopeOpened) return;
    envelopeOpened = true;
    envelopeHint.style.opacity = "0";
    envelopeCatWrap.classList.add("excited");
    envCatBubble.textContent = "yay! selamat membaca~";

    const rect = envelopeWrapper.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    // Stage 1: Pop seal + burst sparkles & hearts
    envelopeWrapper.classList.add("opening");
    spawnSparkles(cx, cy, 18);
    spawnHearts(cx, cy - 10, 7);

    // Stage 2: Flip open 3D top flap
    setTimeout(() => {
      envelopeWrapper.classList.add("flap-open");
    }, 240);

    // Stage 3: Slide paper smoothly up out of envelope
    setTimeout(() => {
      envelopeWrapper.classList.add("letter-rise");
      spawnSparkles(cx, cy - 60, 12);
    }, 760);

    // Stage 4: Smoothly transition into full comfortable reading view
    setTimeout(() => {
      switchScreen(envelopeScreen, letterScreen, () => {
        revealVisibleParagraphs();
        updateReadingProgress();
        setTimeout(() => {
          showBubble(cornerBubble, "meong~ baca pelan-pelan ya", 3600, (t) => {
            cornerBubbleTimer = t;
          });
        }, 800);
      });
    }, 1580);
  });

  // ==================== Screen 3: Paper Reading View ====================

  function buildLetterContent() {
    letterBody.innerHTML = "";
    LETTER_PARAGRAPHS.forEach((text) => {
      const p = document.createElement("p");
      p.className = "letter-paragraph";
      p.textContent = text;
      letterBody.appendChild(p);
    });

    // Subtle faint ink paw watermarks scattered along paper margins
    const wmContainer = document.querySelector(".paper-watermark-paws");
    if (wmContainer) {
      wmContainer.innerHTML = "";
      const positions = [
        { top: "8%", left: "92%", rot: -20 },
        { top: "24%", left: "2%", rot: 18 },
        { top: "42%", left: "93%", rot: -12 },
        { top: "59%", left: "3%", rot: 22 },
        { top: "76%", left: "91%", rot: -15 },
        { top: "91%", left: "4%", rot: 14 }
      ];
      positions.forEach((pos) => {
        const el = document.createElement("span");
        el.className = "watermark-paw";
        el.style.top = pos.top;
        el.style.left = pos.left;
        el.style.transform = `rotate(${pos.rot}deg)`;
        el.innerHTML = PAW_SVG;
        wmContainer.appendChild(el);
      });
    }

    setupParagraphObserver();
  }

  function setupParagraphObserver() {
    if (paragraphObserver) paragraphObserver.disconnect();
    paragraphObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            paragraphObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    letterBody.querySelectorAll(".letter-paragraph").forEach((p) => {
      paragraphObserver.observe(p);
    });
  }

  function revealVisibleParagraphs() {
    const viewH = window.innerHeight;
    letterBody.querySelectorAll(".letter-paragraph").forEach((p, idx) => {
      const rect = p.getBoundingClientRect();
      if (rect.top < viewH + 40 || idx < 2) {
        setTimeout(() => p.classList.add("visible"), Math.min(idx * 90, 420));
      }
    });
  }

  function updateReadingProgress() {
    if (!letterScreen.classList.contains("screen-active")) return;
    const scrollTop = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.max(0, Math.min(100, (scrollTop / maxScroll) * 100));

    progressFill.style.width = `${pct}%`;
    progressCat.style.left = `${Math.max(2, Math.min(98, pct))}%`;

    // Side peeking cats appear gently at emotional midpoints
    if (effectsEnabled) {
      sidePeekLeft.classList.toggle("visible", pct >= 22 && pct <= 56);
      sidePeekRight.classList.toggle("visible", pct >= 58 && pct <= 92);
    } else {
      sidePeekLeft.classList.remove("visible");
      sidePeekRight.classList.remove("visible");
    }
  }

  window.addEventListener("scroll", updateReadingProgress, { passive: true });
  window.addEventListener("resize", updateReadingProgress, { passive: true });

  // Toolbar controls
  function updateFontSize(delta) {
    fontSize = Math.max(0.92, Math.min(1.42, +(fontSize + delta).toFixed(2)));
    document.documentElement.style.setProperty("--letter-font-size", `${fontSize}rem`);
    updateReadingProgress();
  }

  fontDecBtn.addEventListener("click", () => updateFontSize(-0.07));
  fontIncBtn.addEventListener("click", () => updateFontSize(0.07));

  themeToggleBtn.addEventListener("click", () => {
    body.classList.remove(themes[currentThemeIndex].className);
    currentThemeIndex = (currentThemeIndex + 1) % themes.length;
    body.classList.add(themes[currentThemeIndex].className);
    themeLabel.textContent = themes[currentThemeIndex].label;
  });

  effectsToggleBtn.addEventListener("click", () => {
    effectsEnabled = !effectsEnabled;
    effectsToggleBtn.classList.toggle("active", effectsEnabled);
    body.classList.toggle("effects-on", effectsEnabled);
    body.classList.toggle("effects-off", !effectsEnabled);
    updateReadingProgress();
  });

  // Refold back to envelope
  function refoldToEnvelope() {
    sidePeekLeft.classList.remove("visible");
    sidePeekRight.classList.remove("visible");
    resetEnvelopeState();
    switchScreen(letterScreen, envelopeScreen);
  }

  refoldBtn.addEventListener("click", refoldToEnvelope);
  footerRefoldBtn.addEventListener("click", refoldToEnvelope);

  function resetEyeIcon() {
    eyeIcon.innerHTML = `<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle>`;
    togglePasswordBtn.setAttribute("aria-label", "Tampilkan password");
  }

  // Logout back to login screen
  function performLogout(currentScreen) {
    sidePeekLeft.classList.remove("visible");
    sidePeekRight.classList.remove("visible");
    usernameInput.value = "";
    passwordInput.value = "";
    passwordInput.type = "password";
    resetEyeIcon();
    loginError.textContent = "";
    answerError.textContent = "";
    answerMessage.value = "";
    selectedChoice = null;
    selectedTone = "yes";
    choiceCards.forEach((c) => {
      c.classList.remove("selected");
      c.setAttribute("aria-checked", "false");
    });
    loginCat.classList.remove("cover-eyes", "peek-eyes", "is-happy", "is-sad");
    resetEnvelopeState();
    switchScreen(currentScreen, loginScreen, () => {
      clearTimeout(loginBubbleTimer);
      showBubble(loginCatBubble, "sampai ketemu lagi ya~", 2800, (t) => { loginBubbleTimer = t; });
    });
  }

  envelopeLogout.addEventListener("click", () => performLogout(envelopeScreen));
  letterLogout.addEventListener("click", () => performLogout(letterScreen));
  questionLogout.addEventListener("click", () => performLogout(questionScreen));
  resultLogoutBtn.addEventListener("click", () => performLogout(resultScreen));

  // ==================== Screen 4: Special Question Page ====================

  function setupQuestionObserver() {
    if (questionObserver) questionObserver.disconnect();
    questionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            questionObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" }
    );

    questionScreen.querySelectorAll(".q-para").forEach((el) => {
      questionObserver.observe(el);
    });
  }

  function revealVisibleQuestionItems() {
    const viewH = window.innerHeight;
    questionScreen.querySelectorAll(".q-para").forEach((el, idx) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < viewH + 40 || idx < 2) {
        setTimeout(() => el.classList.add("visible"), Math.min(idx * 90, 420));
      }
    });
  }

  finishReadingBtn.addEventListener("click", (e) => {
    sidePeekLeft.classList.remove("visible");
    sidePeekRight.classList.remove("visible");
    spawnHearts(e.clientX, e.clientY - 12, 6);
    spawnSparkles(e.clientX, e.clientY, 12);
    switchScreen(letterScreen, questionScreen, () => {
      setupQuestionObserver();
      revealVisibleQuestionItems();
      spawnHearts(window.innerWidth / 2, window.innerHeight * 0.25, 5);
    });
  });

  questionBackBtn.addEventListener("click", () => {
    switchScreen(questionScreen, letterScreen, () => {
      revealVisibleParagraphs();
      updateReadingProgress();
    });
  });

  royalCatWrap.addEventListener("click", (e) => {
    triggerBounce(royalCatWrap);
    spawnHearts(e.clientX, e.clientY - 10, 6);
    spawnSparkles(e.clientX, e.clientY, 10);
  });

  choiceCards.forEach((card) => {
    card.addEventListener("click", (e) => {
      choiceCards.forEach((c) => {
        c.classList.remove("selected");
        c.setAttribute("aria-checked", "false");
      });
      card.classList.add("selected");
      card.setAttribute("aria-checked", "true");
      selectedChoice = card.dataset.choice;
      selectedTone = card.dataset.tone || "yes";
      answerError.textContent = "";
      spawnHearts(e.clientX, e.clientY - 10, 4);
    });
  });

  function formatIndonesianDate(date) {
    return date.toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }

  function populateResultCard() {
    const trimmed = answerMessage.value.trim();
    const displayChoice = selectedChoice || "Jawaban dari Hatiku";
    resultBadge.textContent = displayChoice;
    resultBadge.classList.remove("tone-yes", "tone-time", "tone-talk");
    resultBadge.classList.add(`tone-${selectedTone}`);

    if (selectedTone === "yes") {
      resultTitle.textContent = "Terima Kasih, Ratunyaa 🤍";
      resultSubtitle.textContent = "Mari kita jaga dan bangun awal yang lebih baik ini bersama-sama.";
    } else if (selectedTone === "time") {
      resultTitle.textContent = "Terima Kasih Sudah Jujur 🤍";
      resultSubtitle.textContent = "Ambil waktu sebanyak yang kamu butuhkan. Nggak perlu terburu-buru ya.";
    } else {
      resultTitle.textContent = "Terima Kasih Sudah Terbuka 🤍";
      resultSubtitle.textContent = "Aku menghargai setiap kejujuranmu dan siap mendengarkan dengan tenang.";
    }

    resultMessageText.textContent = trimmed || "Aku memilih dengan sadar dan ingin menyampaikannya langsung kepadamu 🤍";
    resultDate.textContent = formatIndonesianDate(new Date());
  }

  answerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const trimmed = answerMessage.value.trim();
    if (!selectedChoice && !trimmed) {
      answerError.textContent = "Pilih salah satu jawaban atau tulis pesan dari hatimu dulu ya.";
      answerForm.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    answerError.textContent = "";
    populateResultCard();

    const btnRect = e.submitter ? e.submitter.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
    spawnSparkles(btnRect.left + btnRect.width / 2, btnRect.top + btnRect.height / 2, 18);
    spawnHearts(btnRect.left + btnRect.width / 2, btnRect.top, 8);

    switchScreen(questionScreen, resultScreen, () => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight * 0.3;
      if (selectedTone === "yes") {
        spawnSparkles(cx - 80, cy, 12);
        spawnSparkles(cx + 80, cy, 12);
        spawnHearts(cx, cy, 9);
      } else {
        spawnHearts(cx, cy, 5);
      }
    });
  });

  // Screen 5 navigation
  editAnswerBtn.addEventListener("click", () => {
    switchScreen(resultScreen, questionScreen, () => {
      setupQuestionObserver();
      revealVisibleQuestionItems();
      setTimeout(() => {
        document.getElementById("answer-section").scrollIntoView({ behavior: "smooth", block: "start" });
      }, 250);
    });
  });

  resultToLetterBtn.addEventListener("click", () => {
    switchScreen(resultScreen, letterScreen, () => {
      revealVisibleParagraphs();
      updateReadingProgress();
    });
  });

  // ==================== Cute Reading Cats Interactions ====================

  function incrementPurr(x, y, bubbleText = null) {
    purrCount += 1;
    purrCounterEl.textContent = `sudah dielus ${purrCount}x — purr... terima kasih 💛`;
    spawnHearts(x, y - 10, 6);
    spawnSparkles(x, y, 8);
    if (bubbleText) {
      clearTimeout(cornerBubbleTimer);
      showBubble(cornerBubble, bubbleText, 3000, (t) => { cornerBubbleTimer = t; });
    }
  }

  sleepingCatWrap.addEventListener("click", (e) => {
    triggerBounce(sleepingCatWrap, "woke-purr", 580);
    incrementPurr(e.clientX, e.clientY, "purr... enak banget dielus~");
  });

  closingCatsWrap.addEventListener("click", (e) => {
    triggerBounce(closingCatsWrap);
    incrementPurr(e.clientX, e.clientY, "purr~ kami berdua senang!");
  });

  petCatsBtn.addEventListener("click", () => {
    const rect = closingCatsWrap.getBoundingClientRect();
    triggerBounce(closingCatsWrap);
    incrementPurr(rect.left + rect.width / 2, rect.top + rect.height / 2, "meong lembut~ peluk hangat");
  });

  cornerCatBtn.addEventListener("click", (e) => {
    cornerCatBtn.classList.add("happy");
    triggerBounce(cornerCatBtn);
    const msg = CORNER_MESSAGES[cornerMsgIdx % CORNER_MESSAGES.length];
    cornerMsgIdx += 1;
    clearTimeout(cornerBubbleTimer);
    showBubble(cornerBubble, msg, 3200, (t) => { cornerBubbleTimer = t; });
    spawnHearts(e.clientX, e.clientY - 18, 5);
    setTimeout(() => cornerCatBtn.classList.remove("happy"), 1200);
  });

  // ==================== Initialize ====================

  createAmbientParticles();
  buildLetterContent();

  // Gentle wandering background paw walk every ~20s
  setTimeout(spawnBackgroundPawWalk, 4500);
  setInterval(spawnBackgroundPawWalk, 19000);
})();
