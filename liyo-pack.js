<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Liyo Chat</title>

  <!-- إعدادات PWA لـ GitHub Pages -->
  <link rel="manifest" href="./manifest.json" />
  <meta name="theme-color" content="#0b0f19" />
  <meta name="mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <meta name="apple-mobile-web-app-title" content="Liyo Chat" />
  <link rel="apple-touch-icon" href="./icon-192.png" />

  <style>
    :root {
      color-scheme: dark;
      --bg: #0b0f19;
      --surface: #111827;
      --surface-2: #172033;
      --border: #1f2937;
      --text: #f3f4f6;
      --muted: #9ca3af;
      --accent: #2563eb;
      --accent-border: #3b82f6;
      --mine-bg: #1d3557;
      --mine-border: #2b4c7e;
      --banner-bg: linear-gradient(135deg, #2b215a, #17253a);
      --danger: #dc2626;
    }
    body.theme-red {
      --bg: #19070b;
      --surface: #260b12;
      --surface-2: #38101a;
      --border: #561827;
      --text: #fff1f2;
      --muted: #fda4af;
      --accent: #e11d48;
      --accent-border: #fb7185;
      --mine-bg: #4c0d1d;
      --mine-border: #881337;
      --banner-bg: linear-gradient(135deg, #7f1d1d, #3b0a14);
    }
    * {
      box-sizing: border-box;
    }
    body {
      margin: 0;
      font-family: system-ui, -apple-system, sans-serif;
      background: var(--bg);
      color: var(--text);
      padding-bottom: 84px;
    }
    .topbar {
      position: sticky;
      top: 0;
      z-index: 10;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      padding: 12px 16px;
      background: color-mix(in srgb, var(--bg) 92%, transparent);
      backdrop-filter: blur(8px);
      border-bottom: 1px solid var(--border);
    }
    .view {
      display: none;
      padding: 14px 16px;
    }
    .view.active {
      display: block;
    }
    .banner {
      background: var(--banner-bg);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 16px;
      margin-bottom: 14px;
      font-weight: 700;
      cursor: pointer;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
    }
    .banner-sub {
      font-size: 12px;
      font-weight: 400;
      opacity: 0.9;
      margin-top: 4px;
    }
    .room-card {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 12px 14px;
      margin-bottom: 10px;
      cursor: pointer;
    }
    .room-meta {
      font-size: 12px;
      color: var(--muted);
      margin-top: 4px;
    }
    .badge {
      background: var(--surface-2);
      color: var(--text);
      font-size: 12px;
      padding: 4px 10px;
      border-radius: 999px;
      white-space: nowrap;
      border: 1px solid var(--border);
    }
    .controls {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-bottom: 12px;
    }
    .row {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    input, button {
      border-radius: 10px;
      border: 1px solid var(--border);
      padding: 10px 12px;
      background: var(--surface);
      color: var(--text);
      font-family: inherit;
    }
    button {
      cursor: pointer;
      font-weight: 600;
    }
    button.primary {
      background: var(--accent);
      border-color: var(--accent-border);
      color: #fff;
    }
    button.danger {
      background: color-mix(in srgb, var(--danger) 22%, var(--surface));
      border-color: var(--danger);
      color: #fecdd3;
    }
    button.mini-btn {
      padding: 2px 8px;
      font-size: 11px;
      border-radius: 999px;
      background: var(--surface-2);
    }
    .messages {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .bubble {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 10px 12px;
      max-width: 82%;
      min-width: 110px;
      align-self: flex-start;
      word-break: break-word;
    }
    .bubble.mine {
      background: var(--mine-bg);
      border-color: var(--mine-border);
      align-self: flex-end;
    }
    .bubble .meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 6px;
      font-size: 11px;
      color: var(--muted);
      margin-bottom: 4px;
    }
    .meta-actions {
      display: flex;
      gap: 4px;
    }
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 14px;
      margin-bottom: 12px;
    }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
      text-align: center;
      margin-top: 12px;
    }
    .stat-box {
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 10px 6px;
    }
    .quick-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      margin-bottom: 12px;
    }
    .quick-btn {
      background: var(--surface-2);
      border: 1px solid var(--border);
      padding: 12px 8px;
      font-size: 13px;
    }
    .dm-list {
      display: flex;
      gap: 8px;
      overflow-x: auto;
      padding-bottom: 6px;
      margin-bottom: 10px;
    }
    .dm-chip {
      background: var(--surface-2);
      border: 1px solid var(--border);
      border-radius: 999px;
      padding: 6px 12px;
      font-size: 12px;
      white-space: nowrap;
    }
    .dm-chip.active {
      background: var(--accent);
      border-color: var(--accent-border);
      color: #fff;
    }
    .setting-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      padding: 10px 0;
      border-bottom: 1px solid var(--border);
    }
    .setting-item:last-child {
      border-bottom: 0;
    }
    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 40;
      background: rgba(0, 0, 0, 0.72);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }
    .modal-backdrop.open {
      display: flex;
    }
    .modal-box {
      width: 100%;
      max-width: 420px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 16px;
      max-height: 82vh;
      overflow-y: auto;
    }
    .bottom-nav {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      z-index: 20;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      background: var(--bg);
      border-top: 1px solid var(--border);
      padding: 8px 0 env(safe-area-inset-bottom, 8px);
    }
    .bottom-nav button {
      background: none;
      border: 0;
      color: var(--muted);
      padding: 6px;
      font-size: 14px;
    }
    .bottom-nav button.active {
      color: var(--text);
      font-weight: 700;
    }
    .status-note {
      font-size: 12px;
      color: var(--muted);
      margin-top: 6px;
    }
    .liyo-toast {
      position: fixed;
      bottom: 84px;
      left: 50%;
      transform: translateX(-50%) translateY(12px);
      background: #1f2937;
      color: #fff;
      border: 1px solid #374151;
      padding: 10px 16px;
      border-radius: 12px;
      font-size: 13px;
      z-index: 20000;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.2s ease, transform 0.2s ease;
      max-width: 90vw;
      text-align: center;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
    }
    .liyo-toast.show {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }
    .presence-pill {
      font-size: 12px;
      font-weight: 700;
      padding: 3px 10px;
      border-radius: 999px;
      border: 1px solid #374151;
      background: #111827;
      color: #fca5a5;
    }
    .presence-pill.online {
      color: #86efac;
      border-color: #166534;
      background: #052e16;
    }
  </style>
</head>
<body>
  <header class="topbar">
    <strong id="topbarTitle">Liyo Chat</strong>
    <div class="row">
      <button id="blockedBtn" type="button">المحظورون</button>
      <button id="openSettingsBtn" type="button">الإعدادات</button>
    </div>
  </header>

  <!-- تبويب 1: الغرف -->
  <section id="view-rooms" class="view active">
    <div id="livePartyBanner" class="banner" role="button" tabindex="0">
      <div>
        <div>Liyo Party Rooms — غرف الدردشة المباشرة</div>
        <div class="banner-sub">اضغط للانضمام فوراً إلى البث المباشر</div>
      </div>
      <span class="badge">انضمام</span>
    </div>

    <div class="card">
      <div class="row">
        <input id="newRoomInput" type="text" placeholder="اسم غرفة جديدة..." style="flex: 1;" />
        <button id="createRoomBtn" class="primary" type="button">إنشاء</button>
      </div>
      <div id="roomsStatus" class="status-note">جاري تحميل الغرف...</div>
    </div>

    <div id="rooms-list"></div>
  </section>

  <!-- تبويب 2: الرسائل -->
  <section id="view-chat" class="view">
    <div class="row" style="align-items: center; margin-bottom: 10px;">
      <button id="backToRoomsBtn" type="button">← الغرف</button>
      <strong id="currentRoomTitle" style="flex: 1;">غرفة الدردشة العامة</strong>
      <span id="roomIdBadge" class="badge">general</span>
    </div>

    <div id="dmChips" class="dm-list" aria-label="المحادثات الخاصة"></div>

    <div class="controls">
      <input id="nameInput" type="text" placeholder="اسمك" maxlength="40" />
      <div class="row">
        <input id="msgInput" type="text" placeholder="اكتب رسالة..." maxlength="500" style="flex: 1;" />
        <button id="sendBtn" class="primary" type="button">إرسال</button>
      </div>
    </div>

    <section id="messages" class="messages"></section>
  </section>

  <!-- تبويب 3: أنا -->
  <section id="view-profile" class="view">
    <div class="card">
      <div class="row" style="justify-content: space-between; align-items: center;">
        <strong id="profileName" style="font-size: 18px;">مجهول</strong>
        <span id="premiumBadge" class="badge">عادي</span>
      </div>
      <div id="profileUid" class="room-meta">ID: جاري الربط...</div>

      <div class="stats-grid">
        <div class="stat-box"><strong id="statFriends">0</strong><div class="room-meta">أصدقاء</div></div>
        <div class="stat-box"><strong id="statFollowing">0</strong><div class="room-meta">متابعة</div></div>
        <div class="stat-box"><strong id="statFans">0</strong><div class="room-meta">مشجعون</div></div>
        <div class="stat-box"><strong id="statVisitors">0</strong><div class="room-meta">الزوار</div></div>
      </div>
    </div>

    <div class="card">
      <div class="room-meta">المحفظة (عملات تجريبية)</div>
      <div class="row" style="justify-content: space-between; align-items: center; margin-top: 4px;">
        <strong id="walletCoins" style="font-size: 20px;">0</strong>
        <button id="claimDailyCoinsBtn" type="button">مكافأة يومية (+50)</button>
      </div>

      <input
        id="profileNameInput"
        type="text"
        placeholder="اكتب اسمك هنا..."
        maxlength="40"
        style="width: 100%; margin-top: 12px;"
      />

      <div class="row" style="margin-top: 10px;">
        <button id="saveProfileBtn" class="primary" type="button" style="flex: 1;">حفظ الاسم في ملفي</button>
      </div>
      <div id="profileStatus" class="status-note"></div>
    </div>

    <div class="card">
      <div class="row" style="justify-content: space-between; align-items: center;">
        <div>
          <strong>تفعيل Premium</strong>
          <div class="room-meta">يتطلب ربط بوابة دفع/Webhook للتحقق الفعلي من الدفع</div>
        </div>
        <button id="openPremiumBtn" class="primary" type="button">الخطط</button>
      </div>
    </div>

    <div class="quick-grid">
      <button id="levelQuickBtn" class="quick-btn" type="button">المستوى</button>
      <button id="badgesQuickBtn" class="quick-btn" type="button">أوسمتي</button>
      <button id="bagQuickBtn" class="quick-btn" type="button">حقيبتي</button>
    </div>
  </section>

  <!-- نافذة الإعدادات / المحظورون / Premium / الأصدقاء -->
  <div id="modalBackdrop" class="modal-backdrop" role="dialog" aria-modal="true">
    <div class="modal-box">
      <div class="row" style="justify-content: space-between; align-items: center; margin-bottom: 12px;">
        <strong id="modalTitle">الإعدادات</strong>
        <button id="closeModalBtn" type="button">إغلاق</button>
      </div>
      <div id="modalBody"></div>
    </div>
  </div>

  <!-- الشريط السفلي -->
  <nav class="bottom-nav" aria-label="التنقل الرئيسي">
    <button type="button" data-tab="rooms" class="active">الغرف</button>
    <button type="button" data-tab="chat">الرسائل</button>
    <button type="button" data-tab="profile">أنا</button>
  </nav>

  <div id="liyoToast" class="liyo-toast" role="status" aria-live="polite"></div>

  <script>
    function showToast(msg) {
      const el = document.getElementById("liyoToast");
      if (!el) return;
      el.textContent = String(msg || "");
      el.classList.add("show");
      clearTimeout(showToast._timer);
      showToast._timer = setTimeout(() => el.classList.remove("show"), 2600);
    }
    window.showToast = showToast;

    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker
          .register("./sw.js", { scope: "./" })
          .catch((err) => console.error("SW registration failed:", err));
      });
    }
  </script>

  <script type="module">
    import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
    import {
      getAuth,
      signInAnonymously,
      signOut,
      onAuthStateChanged
    } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
    import {
      getDatabase,
      ref,
      set,
      update,
      push,
      remove,
      onValue,
      onChildAdded,
      onDisconnect,
      off
    } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

    const firebaseConfig = {
      apiKey: "AIzaSyDFK5-13KZBVZ7fYTBi35EZBBQDPvH68ZQ",
      authDomain: "liyo-chat-demo.firebaseapp.com",
      databaseURL: "https://liyo-chat-demo-default-rtdb.firebaseio.com",
      projectId: "liyo-chat-demo",
      storageBucket: "liyo-chat-demo.firebasestorage.app",
      messagingSenderId: "827311891733",
      appId: "1:827311891733:web:ead14c039a72d7016c751c",
      measurementId: "G-QE49GS22ZG"
    };

    const app = initializeApp(firebaseConfig);
    const auth = getAuth(app);
    const db = getDatabase(app);

    const STORAGE_NAME_KEY = "liyo_user_name";
    const STORAGE_THEME_KEY = "liyo_theme";
    const STORAGE_SOUND_KEY = "liyo_sound_enabled";
    const STORAGE_DAILY_KEY = "liyo_last_daily_claim";

    const roomsRootRef = ref(db, "rooms");
    const defaultRooms = [
      { id: "live_party", title: "البث المباشر — Liyo Party", online: 1 },
      { id: "general", title: "غرفة الدردشة العامة", online: 1 },
      { id: "party", title: "غرفة السهرة والترحيب", online: 1 }
    ];

    const roomsListEl = document.getElementById("rooms-list");
    const roomsStatusEl = document.getElementById("roomsStatus");
    const newRoomInput = document.getElementById("newRoomInput");
    const createRoomBtn = document.getElementById("createRoomBtn");
    const livePartyBanner = document.getElementById("livePartyBanner");

    const currentRoomTitleEl = document.getElementById("currentRoomTitle");
    const roomIdBadgeEl = document.getElementById("roomIdBadge");
    const backToRoomsBtn = document.getElementById("backToRoomsBtn");
    const dmChipsEl = document.getElementById("dmChips");

    const nameInput = document.getElementById("nameInput");
    const profileNameInput = document.getElementById("profileNameInput");
    const msgInput = document.getElementById("msgInput");
    const sendBtn = document.getElementById("sendBtn");
    const chatBox = document.getElementById("messages");

    const profileNameEl = document.getElementById("profileName");
    const profileUidEl = document.getElementById("profileUid");
    const premiumBadgeEl = document.getElementById("premiumBadge");
    const walletCoinsEl = document.getElementById("walletCoins");
    const claimDailyCoinsBtn = document.getElementById("claimDailyCoinsBtn");
    const saveProfileBtn = document.getElementById("saveProfileBtn");
    const profileStatusEl = document.getElementById("profileStatus");

    const blockedBtn = document.getElementById("blockedBtn");
    const openSettingsBtn = document.getElementById("openSettingsBtn");
    const openPremiumBtn = document.getElementById("openPremiumBtn");
    const modalBackdrop = document.getElementById("modalBackdrop");
    const modalTitleEl = document.getElementById("modalTitle");
    const modalBodyEl = document.getElementById("modalBody");
    const closeModalBtn = document.getElementById("closeModalBtn");

    let chatMode = "room";
    let currentRoomId = "general";
    let activeDmChatId = null;
    let activeDmTarget = null;
    let activeChatRef = null;
    let activeUserRef = null;
    let activeUserChatsRef = null;
    let activeBlockedRef = null;
    let activePresenceRef = null;
    let activeFriendsRef = null;
    let activeFriendRequestsRef = null;
    let currentUserUid = null;
    let currentUserData = {};
    let userChatsMap = {};
    let blockedMap = {};
    let friendsMap = {};
    let friendRequestsMap = {};
    let soundEnabled = localStorage.getItem(STORAGE_SOUND_KEY) !== "false";
    let isInitialLoad = true;
    let activeCallId = null;

    function setPeerStatusUI(isOnline, label) {
      const el = document.getElementById("liyo-peer-status");
      if (!el) return;
      el.textContent = label || (isOnline ? "متصل" : "غير متصل");
      el.classList.toggle("presence-pill", true);
      el.classList.toggle("online", !!isOnline);
    }

    function applyTheme(theme) {
      const isRed = theme === "red";
      document.body.classList.toggle("theme-red", isRed);
      localStorage.setItem(STORAGE_THEME_KEY, isRed ? "red" : "dark");
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) metaTheme.setAttribute("content", isRed ? "#19070b" : "#0b0f19");
    }
    applyTheme(localStorage.getItem(STORAGE_THEME_KEY) || "dark");

    function playMessageTone() {
      if (!soundEnabled) return;
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = 740;
        gain.gain.value = 0.04;
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.11);
      } catch {}
    }

    function openModal(title, html) {
      modalTitleEl.textContent = title;
      modalBodyEl.innerHTML = html;
      modalBackdrop.classList.add("open");
    }
    function closeModal() {
      modalBackdrop.classList.remove("open");
    }
    closeModalBtn?.addEventListener("click", closeModal);
    modalBackdrop?.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });

    document.getElementById("levelQuickBtn")?.addEventListener("click", () => {
      const coins = Number(currentUserData?.coins || 0);
      const level = Math.max(1, Math.floor(coins / 100) + 1);
      openModal("المستوى", `<div class="card"><strong>المستوى الحالي: ${level}</strong><div class="room-meta">النقاط/العملات: ${coins}</div></div>`);
    });

    document.getElementById("badgesQuickBtn")?.addEventListener("click", () => {
      const badges = Array.isArray(currentUserData?.badges) && currentUserData.badges.length
        ? currentUserData.badges.map(b => `<span class="badge">${escapeHtml(b)}</span>`).join(" ")
        : `<div class="room-meta">لا توجد أوسمة بعد — شارك في الغرف والمكافآت اليومية.</div>`;
      openModal("أوسمتي", `<div class="row">${badges}</div>`);
    });

    document.getElementById("bagQuickBtn")?.addEventListener("click", () => {
      openModal("حقيبتي", `<div class="room-meta">الحقيبة فارغة حالياً.</div>`);
    });

    function getCurrentName() {
      return (
        (profileNameInput?.value || "").trim() ||
        (nameInput?.value || "").trim() ||
        localStorage.getItem(STORAGE_NAME_KEY) ||
        "مجهول"
      );
    }

    function syncNameUI(name) {
      const clean = (name || "").trim();
      if (profileNameInput && profileNameInput.value !== clean) profileNameInput.value = clean;
      if (nameInput && nameInput.value !== clean) nameInput.value = clean;
      profileNameEl.textContent = clean || "مجهول";
    }

    const cachedName = localStorage.getItem(STORAGE_NAME_KEY);
    if (cachedName) syncNameUI(cachedName);

    nameInput?.addEventListener("input", () => {
      if (profileNameInput) profileNameInput.value = nameInput.value;
    });
    profileNameInput?.addEventListener("input", () => {
      if (nameInput) nameInput.value = profileNameInput.value;
    });

    function switchTab(tab) {
      document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
      document.querySelectorAll(".bottom-nav button").forEach((b) => b.classList.remove("active"));
      document.getElementById(`view-${tab}`)?.classList.add("active");
      document.querySelector(`.bottom-nav button[data-tab="${tab}"]`)?.classList.add("active");
    }

    document.querySelectorAll(".bottom-nav button").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    backToRoomsBtn?.addEventListener("click", () => switchTab("rooms"));

    livePartyBanner?.addEventListener("click", async () => {
      if (currentUserUid) {
        try {
          await update(ref(db, "rooms/live_party"), {
            title: "البث المباشر — Liyo Party",
            updatedAt: Date.now()
          });
        } catch {}
      }
      openRoom("live_party", "البث المباشر — Liyo Party");
    });

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function renderRoomsList(roomsMap) {
      const entries = [];
      const seen = new Set();
      if (roomsMap && typeof roomsMap === "object") {
        for (const [id, data] of Object.entries(roomsMap)) {
          entries.push({ id, title: data?.title || id, online: Number(data?.online || 1) });
          seen.add(id);
        }
      }
      for (const r of defaultRooms) {
        if (!seen.has(r.id)) entries.push(r);
      }
      roomsListEl.innerHTML = "";
      entries.forEach((room) => {
        const card = document.createElement("div");
        card.className = "room-card";
        card.innerHTML = `
          <div>
            <strong>${escapeHtml(room.title)}</strong>
            <div class="room-meta">ID: ${escapeHtml(room.id)}</div>
          </div>
          <span class="badge">${room.online} متصل</span>
        `;
        card.addEventListener("click", () => openRoom(room.id, room.title));
        roomsListEl.appendChild(card);
      });
    }

    function renderDmChips() {
      const entries = Object.entries(userChatsMap || {}).sort(
        (a, b) => (b[1]?.updatedAt || 0) - (a[1]?.updatedAt || 0)
      );
      dmChipsEl.innerHTML = "";

      const roomChip = document.createElement("button");
      roomChip.type = "button";
      roomChip.className = `dm-chip ${chatMode === "room" ? "active" : ""}`;
      roomChip.textContent = "الغرفة العامة";
      roomChip.addEventListener("click", () => openRoom(currentRoomId, currentRoomTitleEl.textContent));
      dmChipsEl.appendChild(roomChip);

      entries.forEach(([chatId, info]) => {
        if (info?.withUid && blockedMap[info.withUid]) return;
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = `dm-chip ${chatMode === "dm" && activeDmChatId === chatId ? "active" : ""}`;
        chip.textContent = `خاص: ${info?.withName || "مستخدم"}`;
        chip.addEventListener("click", () => openPrivateChat(info.withUid, info.withName || "مستخدم"));
        dmChipsEl.appendChild(chip);
      });
    }

    async function blockUser(targetUid, targetName) {
      if (!currentUserUid || !targetUid || currentUserUid === targetUid) return;
      try {
        await set(ref(db, `users/${currentUserUid}/blocked/${targetUid}`), {
          name: targetName || "مستخدم",
          blockedAt: Date.now()
        });
        showToast(`تم حظر ${targetName || "المستخدم"}`);
        if (chatMode === "room") listenRoomMessages(currentRoomId);
      } catch {
        showToast("تعذر الحظر، راجع قواعد Firebase");
      }
    }

    async function sendFriendRequest(targetUid, targetName = "مستخدم") {
      if (!currentUserUid || !targetUid || currentUserUid === targetUid) return;
      if (blockedMap[targetUid]) {
        showToast("هذا المستخدم محظور لديك");
        return;
      }
      if (friendsMap[targetUid]) {
        showToast("هذا المستخدم في قائمة أصدقائك بالفعل");
        return;
      }
      try {
        await set(ref(db, `friendRequests/${targetUid}/${currentUserUid}`), {
          fromUid: currentUserUid,
          fromName: getCurrentName(),
          createdAt: Date.now()
        });
        showToast(`تم إرسال طلب صداقة إلى ${targetName}`);
      } catch {
        showToast("تعذر إرسال طلب الصداقة، راجع Rules");
      }
    }

    async function approveFriendRequest(requesterUid, requesterName = "مستخدم") {
      if (!currentUserUid || !requesterUid) return;
      const now = Date.now();
      try {
        await Promise.all([
          set(ref(db, `friends/${currentUserUid}/${requesterUid}`), {
            name: requesterName,
            since: now
          }),
          set(ref(db, `friends/${requesterUid}/${currentUserUid}`), {
            name: getCurrentName(),
            since: now
          }),
          remove(ref(db, `friendRequests/${currentUserUid}/${requesterUid}`))
        ]);
        showToast(`تمت إضافة ${requesterName} إلى الأصدقاء`);
        renderFriendsModal();
      } catch {
        showToast("تعذر قبول الطلب، راجع Rules");
      }
    }

    async function rejectFriendRequest(requesterUid) {
      if (!currentUserUid || !requesterUid) return;
      try {
        await remove(ref(db, `friendRequests/${currentUserUid}/${requesterUid}`));
        showToast("تم رفض طلب الصداقة");
        renderFriendsModal();
      } catch {
        showToast("تعذر رفض الطلب");
      }
    }

    function renderFriendsModal() {
      const reqEntries = Object.entries(friendRequestsMap || {});
      const friendEntries = Object.entries(friendsMap || {});

      const requestsHtml = reqEntries.length
        ? reqEntries.map(([uid, info]) => `
            <div class="setting-item">
              <span>${escapeHtml(info?.fromName || uid)}</span>
              <div class="row">
                <button type="button" class="primary mini-btn" data-approve-uid="${escapeHtml(uid)}" data-approve-name="${escapeHtml(info?.fromName || "مستخدم")}">قبول</button>
                <button type="button" class="danger mini-btn" data-reject-uid="${escapeHtml(uid)}">رفض</button>
              </div>
            </div>
          `).join("")
        : `<div class="room-meta">لا توجد طلبات صداقة واردة</div>`;

      const friendsHtml = friendEntries.length
        ? friendEntries.map(([uid, info]) => `
            <div class="setting-item">
              <span>${escapeHtml(info?.name || uid)}</span>
              <button type="button" class="mini-btn" data-dm-uid="${escapeHtml(uid)}" data-dm-name="${escapeHtml(info?.name || "مستخدم")}">مراسلة</button>
            </div>
          `).join("")
        : `<div class="room-meta">لا يوجد أصدقاء بعد</div>`;

      openModal(
        "الأصدقاء وطلبات الصداقة",
        `
          <div style="margin-bottom:12px;">
            <strong>طلبات الصداقة (${reqEntries.length})</strong>
            ${requestsHtml}
          </div>
          <div>
            <strong>قائمة الأصدقاء (${friendEntries.length})</strong>
            ${friendsHtml}
          </div>
        `
      );

      modalBodyEl.querySelectorAll("[data-approve-uid]").forEach((btn) => {
        btn.addEventListener("click", () => approveFriendRequest(btn.dataset.approveUid, btn.dataset.approveName));
      });
      modalBodyEl.querySelectorAll("[data-reject-uid]").forEach((btn) => {
        btn.addEventListener("click", () => rejectFriendRequest(btn.dataset.rejectUid));
      });
      modalBodyEl.querySelectorAll("[data-dm-uid]").forEach((btn) => {
        btn.addEventListener("click", () => {
          closeModal();
          openPrivateChat(btn.dataset.dmUid, btn.dataset.dmName);
        });
      });
    }

    function appendMessageBubble(m, showPrivateBtn) {
      if (m?.uid && blockedMap[m.uid]) return;

      const item = document.createElement("div");
      const isMine = currentUserUid && m.uid === currentUserUid;
      item.className = isMine ? "bubble mine" : "bubble";

      const meta = document.createElement("div");
      meta.className = "meta";

      const senderSpan = document.createElement("span");
      senderSpan.textContent = m.user || "مجهول";
      meta.appendChild(senderSpan);

      if (showPrivateBtn && m.uid && m.uid !== currentUserUid) {
        const actions = document.createElement("div");
        actions.className = "meta-actions";

        const dmBtn = document.createElement("button");
        dmBtn.type = "button";
        dmBtn.className = "mini-btn";
        dmBtn.textContent = "خاص";
        dmBtn.addEventListener("click", () => openPrivateChat(m.uid, m.user || "مجهول"));

        const frBtn = document.createElement("button");
        frBtn.type = "button";
        frBtn.className = "mini-btn";
        frBtn.textContent = friendsMap[m.uid] ? "صديق" : "إضافة";
        frBtn.addEventListener("click", () => sendFriendRequest(m.uid, m.user || "مجهول"));

        const blkBtn = document.createElement("button");
        blkBtn.type = "button";
        blkBtn.className = "mini-btn";
        blkBtn.textContent = "حظر";
        blkBtn.addEventListener("click", () => blockUser(m.uid, m.user || "مجهول"));

        actions.appendChild(dmBtn);
        actions.appendChild(frBtn);
        actions.appendChild(blkBtn);
        meta.appendChild(actions);
      }

      const body = document.createElement("div");
      body.textContent = m.text || "";

      item.appendChild(meta);
      item.appendChild(body);

      const menu = document.getElementById("liyo-msg-menu");
      item.addEventListener("contextmenu", (e) => {
        e.preventDefault();
        if (!menu || !window.LiyoPack) return;
        window.LiyoPack.selectedMsg = m;
        menu.style.display = "flex";
      });

      chatBox.appendChild(item);
      chatBox.scrollTop = chatBox.scrollHeight;

      if (!isMine && !isInitialLoad) playMessageTone();
    }

    function listenRoomMessages(roomId) {
      if (activeChatRef) off(activeChatRef);
      chatBox.innerHTML = "";
      isInitialLoad = true;
      activeChatRef = ref(db, `rooms/${roomId}/messages`);

      onChildAdded(activeChatRef, (snap) => {
        const m = snap.val();
        if (m) appendMessageBubble(m, true);
      });
      setTimeout(() => { isInitialLoad = false; }, 600);
    }

    function makeChatId(uidA, uidB) {
      return [uidA, uidB].sort().join("_");
    }

    async function openPrivateChat(targetUid, targetName = "مستخدم") {
      if (!currentUserUid || !targetUid || currentUserUid === targetUid) return;
      if (blockedMap[targetUid]) {
        showToast("هذا المستخدم محظور لديك.");
        return;
      }

      chatMode = "dm";
      activeDmTarget = { uid: targetUid, name: targetName };
      activeDmChatId = makeChatId(currentUserUid, targetUid);

      currentRoomTitleEl.textContent = `محادثة خاصة: ${targetName}`;
      roomIdBadgeEl.textContent = "خاص";
      renderDmChips();
      switchTab("chat");

      const now = Date.now();
      const myName = getCurrentName();
      try {
        await Promise.all([
          update(ref(db, `userChats/${currentUserUid}/${activeDmChatId}`), {
            withUid: targetUid,
            withName: targetName,
            updatedAt: now
          }),
          update(ref(db, `userChats/${targetUid}/${activeDmChatId}`), {
            withUid: currentUserUid,
            withName: myName,
            updatedAt: now
          })
        ]);
      } catch (err) {
        console.error("DM index error:", err);
      }

      if (activeChatRef) off(activeChatRef);
      chatBox.innerHTML = "";
      isInitialLoad = true;
      activeChatRef = ref(db, `directChats/${activeDmChatId}/messages`);

      onChildAdded(
        activeChatRef,
        (snap) => {
          const m = snap.val();
          if (m) appendMessageBubble(m, false);
        },
        (err) => {
          console.error("DM read error:", err);
          chatBox.innerHTML = `<div class="status-note">تعذر فتح الرسائل الخاصة (راجع Rules)</div>`;
        }
      );
      setTimeout(() => { isInitialLoad = false; }, 600);
    }

    function openRoom(roomId, title) {
      chatMode = "room";
      activeDmChatId = null;
      activeDmTarget = null;
      currentRoomId = roomId;
      currentRoomTitleEl.textContent = title || roomId;
      roomIdBadgeEl.textContent = roomId;
      renderDmChips();
      switchTab("chat");
      if (currentUserUid) listenRoomMessages(currentRoomId);
    }

    async function ensureDefaultRooms() {
      for (const room of defaultRooms) {
        try {
          await set(ref(db, `rooms/${room.id}/title`), room.title);
        } catch {}
      }
    }

    createRoomBtn?.addEventListener("click", async () => {
      const title = (newRoomInput?.value || "").trim();
      if (!title || !currentUserUid) return;
      const id = `room_${Date.now().toString(36)}`;
      try {
        await set(ref(db, `rooms/${id}`), {
          title,
          createdBy: currentUserUid,
          createdAt: Date.now(),
          online: 1
        });
        newRoomInput.value = "";
        openRoom(id, title);
      } catch {
        showToast("تعذر إنشاء الغرفة، تحقق من قواعد Firebase");
      }
    });

    sendBtn?.addEventListener("click", async () => {
      const uid = auth.currentUser?.uid;
      const text = (msgInput?.value || "").trim();
      const user = getCurrentName();
      if (!uid || !text || text.length > 500) return;

      try {
        if (chatMode === "dm" && activeDmChatId) {
          await push(ref(db, `directChats/${activeDmChatId}/messages`), {
            user,
            text,
            time: Date.now(),
            uid
          });
        } else {
          await push(ref(db, `rooms/${currentRoomId}/messages`), {
            user,
            text,
            time: Date.now(),
            uid
          });
        }
        if (msgInput) msgInput.value = "";
      } catch {
        showToast("تعذر الإرسال، تحقق من الصلاحيات أو الاتصال");
      }
    });

    saveProfileBtn?.addEventListener("click", async () => {
      const displayName = getCurrentName() || "مجهول";
      localStorage.setItem(STORAGE_NAME_KEY, displayName);
      syncNameUI(displayName);
      if (!currentUserUid) return;
      try {
        await update(ref(db, `users/${currentUserUid}`), {
          name: displayName,
          updatedAt: Date.now()
        });
        profileStatusEl.textContent = "تم حفظ الاسم";
        showToast("تم حفظ الاسم");
      } catch {
        profileStatusEl.textContent = "تعذر الحفظ، تحقق من القواعد";
        showToast("تعذر الحفظ، تحقق من القواعد");
      }
    });

    claimDailyCoinsBtn?.addEventListener("click", async () => {
      if (!currentUserUid) return;
      const today = new Date().toISOString().slice(0, 10);
      if (localStorage.getItem(STORAGE_DAILY_KEY) === today) {
        showToast("لقد استلمت مكافأة اليوم بالفعل.");
        return;
      }
      const nextCoins = Number(currentUserData?.coins || 0) + 50;
      try {
        await update(ref(db, `users/${currentUserUid}`), { coins: nextCoins });
        localStorage.setItem(STORAGE_DAILY_KEY, today);
        showToast("تمت إضافة 50 عملة تجريبية.");
      } catch {
        showToast("تعذر تحديث العملات (قد تكون محمية في Rules).");
      }
    });

    openPremiumBtn?.addEventListener("click", () => {
      openModal(
        "ترقية Premium",
        `
          <p class="room-meta">
            التفعيل الحقيقي للدفع يجب أن يتم عبر بوابة دفع + Webhook يحدّث <code>users/{uid}/isPremium</code> من الخادم لمنع التلاعب.
          </p>
          <div class="card">
            <strong>باقة Liyo VIP الشهرية</strong>
            <div class="room-meta">شارة VIP + أولوية في الغرف + تخصيص إضافي</div>
          </div>
          <button id="demoPremiumBtn" class="primary" type="button" style="width:100%;">معاينة شارة VIP محلياً (تجريبي)</button>
        `
      );
      document.getElementById("demoPremiumBtn")?.addEventListener("click", () => {
        premiumBadgeEl.textContent = "VIP (معاينة)";
        closeModal();
        showToast("تم تفعيل معاينة VIP");
      });
    });

    blockedBtn?.addEventListener("click", () => {
      const list = Object.entries(blockedMap || {});
      const rows = list.length
        ? list.map(([uid, info]) => `
            <div class="setting-item">
              <span>${escapeHtml(info?.name || uid)}</span>
              <button type="button" data-unblock="${escapeHtml(uid)}">إلغاء الحظر</button>
            </div>
          `).join("")
        : `<div class="room-meta">قائمة المحظورين فارغة حالياً</div>`;

      openModal("المحظورون", rows);
      modalBodyEl.querySelectorAll("[data-unblock]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const targetUid = btn.dataset.unblock;
          if (!currentUserUid || !targetUid) return;
          await remove(ref(db, `users/${currentUserUid}/blocked/${targetUid}`));
          closeModal();
          showToast("تم إلغاء الحظر");
          if (chatMode === "room") listenRoomMessages(currentRoomId);
        });
      });
    });

    openSettingsBtn?.addEventListener("click", () => {
      const isRed = document.body.classList.contains("theme-red");
      openModal(
        "الإعدادات",
        `
          <div class="setting-item">
            <div>
              <strong>الثيم الأحمر</strong>
              <div class="room-meta">تبديل خلفية التطبيق إلى الأحمر</div>
            </div>
            <button id="toggleRedThemeBtn" type="button">${isRed ? "الداكن" : "تفعيل الأحمر"}</button>
          </div>
          <div class="setting-item">
            <div>
              <strong>صوت الرسائل</strong>
              <div class="room-meta">تنبيه صوتي عند وصول رسالة</div>
            </div>
            <button id="toggleSoundBtn" type="button">${soundEnabled ? "إيقاف" : "تشغيل"}</button>
          </div>
          <div class="setting-item">
            <div>
              <strong>تسجيل الخروج</strong>
              <div class="room-meta">إنهاء الجلسة الحالية وفتح جلسة جديدة</div>
            </div>
            <button id="logoutBtn" type="button">خروج</button>
          </div>
          <div class="setting-item">
            <div>
              <strong>حذف الحساب والبيانات</strong>
              <div class="room-meta">مسح بياناتك من قاعدة البيانات والمتصفح</div>
            </div>
            <button id="deleteAccountBtn" class="danger" type="button">حذف</button>
          </div>
        `
      );

      document.getElementById("toggleRedThemeBtn")?.addEventListener("click", () => {
        applyTheme(document.body.classList.contains("theme-red") ? "dark" : "red");
        closeModal();
      });

      document.getElementById("toggleSoundBtn")?.addEventListener("click", () => {
        soundEnabled = !soundEnabled;
        localStorage.setItem(STORAGE_SOUND_KEY, String(soundEnabled));
        const btn = document.getElementById("liyo-sound-toggle-btn");
        if (btn) btn.textContent = soundEnabled ? "الصوت: مفعل" : "الصوت: مكتوم";
        closeModal();
      });

      document.getElementById("logoutBtn")?.addEventListener("click", async () => {
        await signOut(auth);
        closeModal();
        await signInAnonymously(auth);
      });

      document.getElementById("deleteAccountBtn")?.addEventListener("click", async () => {
        if (!currentUserUid) return;
        const ok = confirm("هل أنت متأكد من حذف بيانات حسابك نهائياً؟");
        if (!ok) return;
        try {
          await Promise.all([
            remove(ref(db, `users/${currentUserUid}`)),
            remove(ref(db, `userChats/${currentUserUid}`)),
            remove(ref(db, `presence/${currentUserUid}`)),
            remove(ref(db, `friends/${currentUserUid}`)),
            remove(ref(db, `friendRequests/${currentUserUid}`))
          ]);
        } catch {}
        localStorage.removeItem(STORAGE_NAME_KEY);
        localStorage.removeItem(STORAGE_DAILY_KEY);
        await signOut(auth);
        closeModal();
        await signInAnonymously(auth);
      });
    });

    // مزامنة زر الصوت في شريط LiyoPack
    const soundToggleBtn = document.getElementById("liyo-sound-toggle-btn");
    if (soundToggleBtn) {
      soundToggleBtn.textContent = soundEnabled ? "الصوت: مفعل" : "الصوت: مكتوم";
      soundToggleBtn.addEventListener("click", () => {
        soundEnabled = !soundEnabled;
        localStorage.setItem(STORAGE_SOUND_KEY, String(soundEnabled));
        if (window.LiyoPack) window.LiyoPack.soundEnabled = soundEnabled;
        soundToggleBtn.textContent = soundEnabled ? "الصوت: مفعل" : "الصوت: مكتوم";
        showToast(soundEnabled ? "تم تفعيل الصوت" : "تم كتم الصوت");
      });
    }

    // ربط تبويبات LiyoPack (خاص / الأصدقاء / غير مقروءة / العائلة)
    window.addEventListener("liyo:tab", (e) => {
      const filter = e.detail;
      if (filter === "private") {
        switchTab("chat");
        renderDmChips();
      } else if (filter === "friends") {
        renderFriendsModal();
      } else if (filter === "unread") {
        const reqCount = Object.keys(friendRequestsMap || {}).length;
        const chatCount = Object.keys(userChatsMap || {}).length;
        openModal(
          "غير مقروءة",
          `
            <div class="setting-item"><span>طلبات صداقة واردة</span><strong>${reqCount}</strong></div>
            <div class="setting-item"><span>المحادثات الخاصة النشطة</span><strong>${chatCount}</strong></div>
            ${reqCount ? `<button type="button" class="primary" id="openReqFromUnreadBtn" style="width:100%;margin-top:8px;">عرض طلبات الصداقة</button>` : ""}
          `
        );
        document.getElementById("openReqFromUnreadBtn")?.addEventListener("click", renderFriendsModal);
      } else if (filter === "family") {
        openModal("العائلة", `<div class="room-meta">ميزة العائلة قيد التجهيز — يمكنك إنشاء غرفة عائلية من تبويب الغرف.</div>`);
      }
    });

    // ربط إجراءات قائمة الرسالة
    window.addEventListener("liyo:msg-action", (e) => {
      const { act, msg } = e.detail || {};
      if (!msg?.uid) return;
      if (act === "friend") sendFriendRequest(msg.uid, msg.user || "مستخدم");
      if (act === "approve") approveFriendRequest(msg.uid, msg.user || "مستخدم");
      if (act === "block") blockUser(msg.uid, msg.user || "مجهول");
      if (act === "forward" && msgInput) {
        msgInput.value = msg.text || "";
        switchTab("chat");
        showToast("تم نسخ الرسالة للإعادة");
      }
    });

    // ربط أحداث الاتصال الصوتي والمرئي من LiyoPack
    window.addEventListener("liyo:call", async (e) => {
      if (!currentUserUid) {
        showToast("انتظر اكتمال تسجيل الدخول");
        return;
      }
      const withVideo = !!e.detail?.video;
      const targetId = chatMode === "dm" && activeDmChatId ? activeDmChatId : `room_${currentRoomId}`;
      activeCallId = targetId;
      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          showToast("المتصفح لا يدعم الوصول للميكروفون/الكاميرا");
          return;
        }
        await window.LiyoPack?.startCall(db, activeCallId, currentUserUid, withVideo);
      } catch (err) {
        console.error("Call error:", err);
        if (err?.name === "NotAllowedError") {
          showToast("تم رفض إذن الميكروفون أو الكاميرا من المتصفح");
        } else if (err?.name === "NotFoundError") {
          showToast("لا يوجد ميكروفون أو كاميرا متاحة على الجهاز");
        } else {
          showToast("تعذر بدء الاتصال، تحقق من الصلاحيات والشبكة");
        }
      }
    });

    window.addEventListener("liyo:hangup", () => {
      window.LiyoPack?.hangup(db, activeCallId);
      activeCallId = null;
      showToast("تم إنهاء المكالمة");
    });

    signInAnonymously(auth).catch((err) => {
      console.error("Auth error:", err);
      roomsStatusEl.textContent = "تعذر تسجيل الدخول المجهول";
      setPeerStatusUI(false, "غير متصل");
    });

    onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        setPeerStatusUI(false, "غير متصل");
        return;
      }
      currentUserUid = currentUser.uid;
      profileUidEl.textContent = `ID: ${currentUser.uid}`;

      if (activePresenceRef) off(activePresenceRef);
      activePresenceRef = ref(db, `presence/${currentUser.uid}`);
      try {
        await set(activePresenceRef, { online: true, lastSeen: Date.now() });
        await onDisconnect(activePresenceRef).set({ online: false, lastSeen: Date.now() });
      } catch (err) {
        console.error("Presence set error:", err);
      }
      onValue(activePresenceRef, (snap) => {
        const val = snap.val();
        const isOnline = val ? !!val.online : true;
        setPeerStatusUI(isOnline, isOnline ? "متصل" : "غير متصل");
      });

      if (activeUserRef) off(activeUserRef);
      activeUserRef = ref(db, `users/${currentUser.uid}`);
      onValue(activeUserRef, (snap) => {
        const u = snap.val() || {};
        currentUserData = u;
        const savedName = u?.name || localStorage.getItem(STORAGE_NAME_KEY) || "مجهول";
        syncNameUI(savedName);
        document.getElementById("statFollowing").textContent = u?.following ?? 0;
        document.getElementById("statFans").textContent = u?.fans ?? 0;
        document.getElementById("statVisitors").textContent = u?.visitors ?? 0;
        walletCoinsEl.textContent = u?.coins ?? 0;
        premiumBadgeEl.textContent = u?.isPremium ? "VIP" : "عادي";
      });

      if (activeFriendsRef) off(activeFriendsRef);
      activeFriendsRef = ref(db, `friends/${currentUser.uid}`);
      onValue(activeFriendsRef, (snap) => {
        friendsMap = snap.val() || {};
        document.getElementById("statFriends").textContent = Object.keys(friendsMap).length;
      });

      if (activeFriendRequestsRef) off(activeFriendRequestsRef);
      activeFriendRequestsRef = ref(db, `friendRequests/${currentUser.uid}`);
      onValue(activeFriendRequestsRef, (snap) => {
        friendRequestsMap = snap.val() || {};
        const badge = document.getElementById("liyo-unread-count");
        if (badge) badge.textContent = String(Object.keys(friendRequestsMap).length);
      });

      if (activeBlockedRef) off(activeBlockedRef);
      activeBlockedRef = ref(db, `users/${currentUser.uid}/blocked`);
      onValue(activeBlockedRef, (snap) => {
        blockedMap = snap.val() || {};
        renderDmChips();
      });

      if (activeUserChatsRef) off(activeUserChatsRef);
      activeUserChatsRef = ref(db, `userChats/${currentUser.uid}`);
      onValue(activeUserChatsRef, (snap) => {
        userChatsMap = snap.val() || {};
        renderDmChips();
      });

      await ensureDefaultRooms();

      onValue(
        roomsRootRef,
        (snap) => {
          roomsStatusEl.textContent = "متصل بقاعدة الغرف";
          renderRoomsList(snap.val());
        },
        () => {
          roomsStatusEl.textContent = "تعذر قراءة الغرف (راجع Rules)";
          renderRoomsList(null);
        }
      );

      if (chatMode === "room") listenRoomMessages(currentRoomId);
    });
  </script>
<script src="./liyo-pack.js"></script>
</body>
</html>
