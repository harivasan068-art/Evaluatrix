(function () {
  "use strict";

  const QUESTIONS = window.__EVALUATRIX_BANK__ || [];
  const DOJO = window.__METROPOLIS_DATA__ || {
    fractions: [],
    ejoty: [],
    districts: [],
    questionHints: {}
  };
  const DISTRICTS = DOJO.districts || [];

  const METROPOLIS_PROFILES_KEY = "evaluatrix_metropolis_profiles_v1";
  const ACTIVE_EMAIL_KEY = "evaluatrix_metropolis_active_gmail_v1";

  const MAX_HEARTS = 3;
  const PASS_CORRECT = 5; // >= 50% (5 of 10) unlocks the next highway
  const QUIZ_SECONDS = 600; // 10:00 per district
  const DRILL_SECONDS = 30;
  const OPTION_KEYS = ["A", "B", "C", "D"];

  const RANKS = [
    { minXp: 0, title: "Apprentice Explorer" },
    { minXp: 150, title: "Plaza Navigator" },
    { minXp: 350, title: "Cipher Runner" },
    { minXp: 600, title: "Logic Architect" },
    { minXp: 900, title: "Algorithm Sentinel" },
    { minXp: 1300, title: "Metropolis Grandmaster" }
  ];

  // -------------------- State --------------------
  const state = {
    profile: null,
    currentView: "auth",
    activeDistrictIdx: 0, // 0..5
    activeQuiz: false,
    isShielded: false,
    lastViolationAt: 0,
    toastTimerId: null,

    // Page 4: 30s Micro-Drill Modal
    activeDrillTrickId: null,
    drillSecondsLeft: DRILL_SECONDS,
    drillTimerId: null,
    drillSolvedThisOpen: false,

    // Page 5: Cipher Gate
    cipherSlots: [], // array of { letter, tileIdx } | null
    cipherTiles: [], // array of { letter, used }

    // Page 6: District Quiz Arena
    quizIdx: 0, // 0..9 within district
    quizSelectedOpt: null,
    quizChecked: false,
    quizSecondsLeft: QUIZ_SECONDS,
    quizTimerId: null,
    quizSessionCorrect: 0,
    quizSessionAnswered: 0,
    quizSessionXp: 0,
    quizSessionOutcomes: Array(10).fill(null),
    levelHearts: MAX_HEARTS,
    hintVisible: false,

    // Page 7: Victory summary
    lastVictoryResult: null,

    // Solutions archive
    solutionsFilter: "all",

    // Web Audio
    audioCtx: null
  };

  // -------------------- DOM References --------------------
  const $ = (id) => document.getElementById(id);

  const dom = {
    appShell: $("app-shell"),
    pages: {
      auth: $("page-auth"),
      dashboard: $("page-dashboard"),
      city: $("page-city"),
      dojo: $("page-dojo"),
      cipher: $("page-cipher"),
      quiz: $("page-quiz"),
      victory: $("page-victory"),
      solutions: $("page-solutions")
    },

    // Page 1: Auth
    authForm: $("auth-form"),
    authName: $("auth-name"),
    authRoll: $("auth-roll"),
    authGmail: $("auth-gmail"),
    authStatusNote: $("auth-status-note"),
    authError: $("auth-error"),
    authSubmitBtn: $("auth-submit-btn"),

    // Page 2: Dashboard
    dashHeaderRank: $("dash-header-rank"),
    dashHeaderXp: $("dash-header-xp"),
    dashHeaderStreak: $("dash-header-streak"),
    openSolutionsBtn: $("open-solutions-btn"),
    signOutBtn: $("sign-out-btn"),
    dashHeroGreeting: $("dash-hero-greeting"),
    dashRankProgressText: $("dash-rank-progress-text"),
    dashRankProgressFill: $("dash-rank-progress-fill"),
    dashBadgesRow: $("dash-badges-row"),
    dashQuickDojoBtn: $("dash-quick-dojo-btn"),
    profileAvatar: $("profile-avatar"),
    profileRankPill: $("profile-rank-pill"),
    profileName: $("profile-name"),
    profileGmail: $("profile-gmail"),
    profileRoll: $("profile-roll"),
    focusShieldStatus: $("focus-shield-status"),
    statTotalXp: $("stat-total-xp"),
    statAccuracy: $("stat-accuracy"),
    statDistricts: $("stat-districts"),
    statCiphers: $("stat-ciphers"),
    statStreak: $("stat-streak"),
    topicMasteryBars: $("topic-mastery-bars"),
    dashNextDistrictNote: $("dash-next-district-note"),
    enterCityBtn: $("enter-city-btn"),

    // Page 3: City Map
    cityToDashBtn: $("city-to-dash-btn"),
    cityCipherChip: $("city-cipher-chip"),
    cityClearedChip: $("city-cleared-chip"),
    cityMapSvg: $("city-map-svg"),
    cityCardsGrid: $("city-cards-grid"),

    // Page 4: Dojo
    dojoToCityBtn: $("dojo-to-city-btn"),
    dojoHeaderTitle: $("dojo-header-title"),
    dojoXpChip: $("dojo-xp-chip"),
    dojoProgressChip: $("dojo-progress-chip"),
    dojoDistrictBadge: $("dojo-district-badge"),
    dojoDistrictName: $("dojo-district-name"),
    dojoDistrictSub: $("dojo-district-sub"),
    dojoSealCount: $("dojo-seal-count"),
    dojoInventoryTray: $("dojo-inventory-tray"),
    cheatFractionsRow: $("cheat-fractions-row"),
    cheatEjotyRow: $("cheat-ejoty-row"),
    dojoTricksGrid: $("dojo-tricks-grid"),
    dojoGateStatusTitle: $("dojo-gate-status-title"),
    dojoGateStatusSub: $("dojo-gate-status-sub"),
    dojoToCipherBtn: $("dojo-to-cipher-btn"),

    // Page 5: Cipher Gate
    cipherToDojoBtn: $("cipher-to-dojo-btn"),
    cipherDistrictChip: $("cipher-district-chip"),
    cipherTitle: $("cipher-title"),
    cipherRiddle: $("cipher-riddle"),
    cipherSlots: $("cipher-slots"),
    cipherTiles: $("cipher-tiles"),
    cipherFeedback: $("cipher-feedback"),
    cipherClearBtn: $("cipher-clear-btn"),
    cipherShuffleBtn: $("cipher-shuffle-btn"),
    cipherUnlockBtn: $("cipher-unlock-btn"),

    // Page 6: Quiz Arena
    backToCityBtn: $("back-to-city-btn"),
    arenaStageLabel: $("arena-stage-label"),
    arenaCorrectLabel: $("arena-correct-label"),
    arenaProgressFill: $("arena-progress-fill"),
    arenaTimerVal: $("arena-timer-val"),
    arenaStreakVal: $("arena-streak-val"),
    arenaXpVal: $("arena-xp-val"),
    arenaHeartsIcons: $("arena-hearts-icons"),
    arenaQBadge: $("arena-q-badge"),
    arenaCatBadge: $("arena-cat-badge"),
    trickHintBtn: $("trick-hint-btn"),
    arenaStageStep: $("arena-stage-step"),
    trickHintBox: $("trick-hint-box"),
    trickHintText: $("trick-hint-text"),
    canvasWrapper: $("canvas-wrapper"),
    canvas: $("question-canvas"),
    optionsContainer: $("options-container"),
    stageDots: $("stage-dots"),
    checkAnswerBtn: $("check-answer-btn"),
    feedbackPanel: $("feedback-panel"),
    feedbackIdle: $("feedback-idle"),
    feedbackIdleText: $("feedback-idle-text"),
    feedbackResult: $("feedback-result"),
    feedbackIcon: $("feedback-icon"),
    feedbackTitle: $("feedback-title"),
    feedbackSubtitle: $("feedback-subtitle"),
    feedbackXpBanner: $("feedback-xp-banner"),
    feedbackSteps: $("feedback-steps"),
    feedbackContinueBtn: $("feedback-continue-btn"),

    // Page 7: Victory
    victoryToDashBtn: $("victory-to-dash-btn"),
    victoryToCityBtn: $("victory-to-city-btn"),
    victoryStars: $("victory-stars"),
    victoryStatusPill: $("victory-status-pill"),
    victoryTitle: $("victory-title"),
    victorySummary: $("victory-summary"),
    victoryMetrics: $("victory-metrics"),
    victoryHighwayLabel: $("victory-highway-label"),
    victoryHighwaySvg: $("victory-highway-svg"),
    victoryReviewBtn: $("victory-review-btn"),
    victoryRetryBtn: $("victory-retry-btn"),
    victoryNextBtn: $("victory-next-btn"),

    // Solutions
    solutionsBackBtn: $("solutions-back-btn"),
    solStudentChip: $("sol-student-chip"),
    solSummarySub: $("sol-summary-sub"),
    solutionsList: $("solutions-list"),
    filterPills: document.querySelectorAll(".filter-pill"),

    // Modals & Shield
    drillModal: $("drill-modal"),
    drillCatBadge: $("drill-cat-badge"),
    drillTimerText: $("drill-timer-text"),
    drillTimerFill: $("drill-timer-fill"),
    drillTitle: $("drill-title"),
    drillFormulaPill: $("drill-formula-pill"),
    drillPrompt: $("drill-prompt"),
    drillOptions: $("drill-options"),
    drillFeedback: $("drill-feedback"),
    drillCloseBtn: $("drill-close-btn"),

    securityOverlay: $("security-overlay"),
    securityTitle: $("security-title"),
    securityMessage: $("security-message"),
    overlayHeartsIcons: $("overlay-hearts-icons"),
    overlayHeartsText: $("overlay-hearts-text"),
    resumeQuizBtn: $("resume-quiz-btn"),
    securityToast: $("security-toast")
  };

  // -------------------- Utilities & Persistence --------------------
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function uiIcon(name) {
    const paths = {
      lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 5v2"/>',
      unlock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 7.7-1.5m-3.7 9.5v2"/>',
      star: '<path d="m12 2 3 6.2 6.8 1-4.9 4.8 1.2 6.8-6.1-3.2-6.1 3.2 1.2-6.8-4.9-4.8 6.8-1z"/>',
      starOff: '<path d="m12 2 3 6.2 6.8 1-4.9 4.8 1.2 6.8-6.1-3.2-6.1 3.2 1.2-6.8-4.9-4.8 6.8-1z"/>',
      check: '<path d="m5 12 4.5 4.5L19 7"/>',
      cross: '<path d="m6 6 12 12M18 6 6 18"/>',
      bolt: '<path d="m13 2-9 12h7l-1 8 10-12h-7z"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
      hint: '<path d="M9 18h6m-5 4h4m-2-20a7 7 0 0 0-4 12c1 1 1 2 1 4h6c0-2 0-3 1-4a7 7 0 0 0-4-12z"/>',
      heart: '<path d="M20.8 8.6c0 5.5-8.8 11-8.8 11s-8.8-5.5-8.8-11A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 8.8 2.6Z"/>',
      academy: '<path d="M3 21V9l9-6 9 6v12H3Zm5 0v-7h8v7M7 9h.1M12 9h.1M17 9h.1"/>',
      book: '<path d="M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15"/>',
      telescope: '<circle cx="12" cy="8" r="5"/><path d="m15.5 11.5 4 4-2.5 2.5-4-4M12 14l-3 7m6-4 2 4"/>',
      laptop: '<rect x="4" y="4" width="16" height="12" rx="1.5"/><path d="M2 20h20l-2-4H4l-2 4Z"/>',
      anchor: '<circle cx="12" cy="5" r="3"/><path d="M12 8v13m-7-7a7 7 0 0 0 14 0M5 14H2m20 0h-3"/>',
      citadel: '<path d="M3 21V7l3-3 3 3 3-3 3 3 3-3 3 3v14H3Zm5 0v-6h8v6M7 10h.1M12 10h.1M17 10h.1"/>'
    };
    return `<svg class="quest-ui-icon quest-ui-icon-${name}" aria-hidden="true" viewBox="0 0 24 24">${paths[name]||paths.check}</svg>`;
  }

  function normalizeGmail(email) {
    return String(email || "").trim().toLowerCase();
  }

  function isValidGmail(email) {
    return /^[a-z0-9._%+-]+@gmail\.com$/.test(normalizeGmail(email));
  }

  let readOnlyProfiles = false;
  function profileWarning() {
    readOnlyProfiles = true;
    document.getElementById("profile-warning").hidden = false;
  }
  function loadAllProfiles() {
    try {
      const raw = localStorage.getItem(METROPOLIS_PROFILES_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed) ||
          Object.values(parsed).some(p => !p || typeof p !== "object" || Array.isArray(p))) {
        throw Error("Invalid local profiles");
      }
      return parsed;
    } catch (_) {
      profileWarning();
      return {};
    }
  }

  function saveAllProfiles(profiles) {
    if (readOnlyProfiles) return;
    try {
      localStorage.setItem(METROPOLIS_PROFILES_KEY, JSON.stringify(profiles));
    } catch (_) { profileWarning(); }
  }

  function createDefaultProfile(name, gmail, roll, photoUrl) {
    return {
      name: String(name || "").trim(),
      gmail: normalizeGmail(gmail),
      roll: String(roll || "").trim(),
      photoUrl: photoUrl || "",
      xp: 0,
      streak: 0,
      bestStreak: 0,
      unlockedDistrict: 1,
      completedDistricts: Array(DISTRICTS.length || 6).fill(false),
      testedDistricts: Array(DISTRICTS.length || 6).fill(false),
      districtStars: Array(DISTRICTS.length || 6).fill(0),
      districtBestCorrect: Array(DISTRICTS.length || 6).fill(0),
      answers: Array(QUESTIONS.length || 60).fill(null),
      rewardedCorrect: Array(QUESTIONS.length || 60).fill(false),
      completedTricks: {},
      unlockedCipherGates: {}
    };
  }

  function sanitizeProfile(raw) {
    const base = createDefaultProfile(
      raw.name || "Student",
      raw.gmail || "student@gmail.com",
      raw.roll || "FRESHER",
      raw.photoUrl || ""
    );
    base.xp = Number(raw.xp) || 0;
    base.streak = Number(raw.streak) || 0;
    base.bestStreak = Number(raw.bestStreak) || 0;
    base.unlockedDistrict = Math.min(
      DISTRICTS.length || 6,
      Math.max(1, Number(raw.unlockedDistrict) || 1)
    );
    if (Array.isArray(raw.completedDistricts)) {
      base.completedDistricts = base.completedDistricts.map((_, i) =>
        Boolean(raw.completedDistricts[i])
      );
    }
    base.testedDistricts = base.testedDistricts.map((_, i) =>
      Boolean((Array.isArray(raw.testedDistricts) && raw.testedDistricts[i]) || base.completedDistricts[i])
    );
    if (Array.isArray(raw.districtStars)) {
      base.districtStars = base.districtStars.map((_, i) =>
        Math.min(3, Math.max(0, Number(raw.districtStars[i]) || 0))
      );
    }
    if (Array.isArray(raw.districtBestCorrect)) {
      base.districtBestCorrect = base.districtBestCorrect.map((_, i) =>
        Math.min(10, Math.max(0, Number(raw.districtBestCorrect[i]) || 0))
      );
    }
    if (Array.isArray(raw.answers)) {
      base.answers = base.answers.map((_, i) =>
        raw.answers[i] === undefined ? null : raw.answers[i]
      );
    }
    if (Array.isArray(raw.rewardedCorrect)) {
      base.rewardedCorrect = base.rewardedCorrect.map((_, i) =>
        Boolean(raw.rewardedCorrect[i])
      );
    }
    if (raw.completedTricks && typeof raw.completedTricks === "object") {
      base.completedTricks = { ...raw.completedTricks };
    }
    if (raw.unlockedCipherGates && typeof raw.unlockedCipherGates === "object") {
      base.unlockedCipherGates = { ...raw.unlockedCipherGates };
    }
    return base;
  }

  function saveCurrentProfile() {
    if (!state.profile) return;
    const profiles = loadAllProfiles();
    profiles[state.profile.gmail] = state.profile;
    saveAllProfiles(profiles);
    if (readOnlyProfiles) return;
    try {
      localStorage.setItem(ACTIVE_EMAIL_KEY, state.profile.gmail);
    } catch (_) {}
  }

  function getRankTitle(xp) {
    let rank = RANKS[0].title;
    for (const r of RANKS) {
      if (xp >= r.minXp) rank = r.title;
    }
    return rank;
  }

  function getRankProgress(xp) {
    let currIdx = 0;
    for (let i = 0; i < RANKS.length; i++) {
      if (xp >= RANKS[i].minXp) currIdx = i;
    }
    const curr = RANKS[currIdx];
    const next = RANKS[currIdx + 1];
    if (!next) {
      return { pct: 100, label: `Max Rank Unlocked (${xp} XP)` };
    }
    const span = Math.max(1, next.minXp - curr.minXp);
    const pct = Math.min(100, Math.max(0, Math.round(((xp - curr.minXp) / span) * 100)));
    return {
      pct,
      label: `${xp} / ${next.minXp} XP to ${next.title}`
    };
  }

  function getInitials(name) {
    const parts = String(name || "S").trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return String(parts[0] || "S").slice(0, 2).toUpperCase();
  }

  function formatMMSS(sec) {
    const clamped = Math.max(0, Math.floor(sec));
    const m = Math.floor(clamped / 60);
    const s = clamped % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function getTotalSealsEarned(p) {
    if (!p) return 0;
    let count = 0;
    DISTRICTS.forEach((d) => {
      d.tricks.forEach((t) => {
        if (p.completedTricks && p.completedTricks[t.id]) count += 1;
      });
    });
    return count;
  }

  function getDistrictSeals(p, district) {
    if (!p || !district) return 0;
    return district.tricks.filter((t) => p.completedTricks && p.completedTricks[t.id]).length;
  }

  function isDistrictDojoComplete(p, district) {
    return district && getDistrictSeals(p, district) === district.tricks.length;
  }

  function computeRangeStats(p, startQ, endQ) {
    let answered = 0;
    let correct = 0;
    for (let id = startQ; id <= endQ; id++) {
      const idx = id - 1;
      const q = QUESTIONS[idx];
      if (!q) continue;
      const ans = p.answers[idx];
      if (ans !== null && ans !== undefined) {
        answered += 1;
        if (ans === q.correct) correct += 1;
      }
    }
    const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    return { answered, correct, total: endQ - startQ + 1, accuracy };
  }

  // -------------------- View Switching --------------------
  function showView(viewName) {
    if (state.currentView === "quiz" && viewName !== "quiz") {
      stopQuizTimer();
      state.activeQuiz = false;
      state.isShielded = false;
      dom.appShell.classList.remove("is-blurred");
      dom.securityOverlay.classList.add("hidden");
    }

    state.currentView = viewName;
    Object.entries(dom.pages).forEach(([key, el]) => {
      if (!el) return;
      el.classList.toggle("active", key === viewName);
    });
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  // -------------------- Page 1: Auth Flow --------------------
  function completeLogin(name, gmail, roll, photoUrl) {
    const cleanEmail = normalizeGmail(gmail);
    const profiles = loadAllProfiles();
    let profile;

    if (profiles[cleanEmail]) {
      profile = sanitizeProfile(profiles[cleanEmail]);
      if (name && name.trim()) profile.name = name.trim();
      if (roll && roll.trim()) profile.roll = roll.trim();
      if (photoUrl) profile.photoUrl = photoUrl;
    } else {
      profile = createDefaultProfile(name, cleanEmail, roll, photoUrl);
    }

    state.profile = profile;
    saveCurrentProfile();
    renderDashboard();
    showView("dashboard");
  }

  function showAuthError(msg) {
    if (!msg) {
      dom.authError.textContent = "";
      dom.authError.classList.add("hidden");
    } else {
      dom.authError.textContent = msg;
      dom.authError.classList.remove("hidden");
    }
  }

  function handleAuthSubmit(e) {
    e.preventDefault();
    showAuthError("");
    const name = dom.authName.value.trim();
    const roll = dom.authRoll.value.trim();
    const gmail = normalizeGmail(dom.authGmail.value);

    if (name.length < 2) {
      showAuthError("Enter a nickname with at least two characters.");
      dom.authName.focus();
      return;
    }
    if (roll.length < 2) {
      showAuthError("Enter a group nickname with at least two characters.");
      dom.authRoll.focus();
      return;
    }
    if (!isValidGmail(gmail)) {
      showAuthError("Use a local profile key ending in @gmail.com.");
      dom.authGmail.focus();
      return;
    }

    completeLogin(name, gmail, roll, "");
  }

  function signOutStudent() {
    stopQuizTimer();
    closeDrillModal();
    state.activeQuiz = false;
    state.profile = null;
    try {
      localStorage.removeItem(ACTIVE_EMAIL_KEY);
    } catch (_) {}
    dom.authForm.reset();
    showAuthError("");
    showView("auth");
  }

  // -------------------- Page 2: Student Home Dashboard --------------------
  function renderDashboard() {
    const p = state.profile;
    if (!p) return;

    const rankTitle = getRankTitle(p.xp);
    const rankProg = getRankProgress(p.xp);
    const overallStats = computeRangeStats(p, 1, QUESTIONS.length || 60);
    const clearedCount = p.completedDistricts.filter(Boolean).length;
    const testedCount = p.testedDistricts.filter(Boolean).length;
    const totalSeals = getTotalSealsEarned(p);
    const totalPossibleSeals = DISTRICTS.reduce((sum, d) => sum + d.tricks.length, 0) || 18;
    const firstName = String(p.name || "Citizen").trim().split(/\s+/)[0];

    dom.dashHeaderRank.textContent = rankTitle;
    dom.dashHeaderXp.textContent = String(p.xp);
    dom.dashHeaderStreak.textContent = String(p.streak);

    // Study Solutions strictly locked until at least 1 district test round is completed
    if (testedCount === 0) {
      dom.openSolutionsBtn.disabled = true;
      dom.openSolutionsBtn.textContent = "Solutions (After Test)";
      dom.openSolutionsBtn.title = "Complete a district test round first to unlock Study Solutions.";
    } else {
      dom.openSolutionsBtn.disabled = false;
      dom.openSolutionsBtn.textContent = `Study Solutions (${testedCount * 10} Qs)`;
      dom.openSolutionsBtn.title = "Review step-by-step solutions for tested districts.";
    }

    dom.profileAvatar.textContent = getInitials(p.name);

    dom.profileRankPill.textContent = rankTitle;
    dom.profileName.textContent = p.name;
    dom.profileGmail.textContent = p.gmail;
    dom.profileRoll.textContent = p.roll;
    dom.focusShieldStatus.textContent = `Active • ${MAX_HEARTS}/${MAX_HEARTS} Hearts`;

    dom.dashRankProgressText.textContent = rankProg.label;
    dom.dashRankProgressFill.style.width = `${rankProg.pct}%`;

    // District Badge Shields (D1..D6)
    dom.dashBadgesRow.innerHTML = DISTRICTS.map((d, idx) => {
      const cleared = Boolean(p.completedDistricts[idx]);
      const unlocked = d.id <= p.unlockedDistrict;
      const cls = cleared ? "is-cleared" : unlocked ? "is-active" : "";
      const mark = uiIcon(cleared ? "star" : unlocked ? "check" : "lock");
      return `<div class="dash-badge-chip ${cls}" title="${escapeHtml(d.name)}">${mark} D${d.id}</div>`;
    }).join("");

    dom.statTotalXp.textContent = String(p.xp);
    dom.statAccuracy.textContent = `${overallStats.accuracy}%`;
    dom.statDistricts.textContent = `${clearedCount} / ${DISTRICTS.length}`;
    dom.statCiphers.textContent = `${totalSeals} / ${totalPossibleSeals}`;
    dom.statStreak.textContent = String(p.streak);

    // 3 Topic Mastery Progress Bars
    const tracks = [
      {
        label: "Quantitative Aptitude (Q1–Q10)",
        stats: computeRangeStats(p, 1, 10),
        fillClass: ""
      },
      {
        label: "Logical & Verbal Reasoning (Q11–Q30)",
        stats: computeRangeStats(p, 11, 30),
        fillClass: "fill-gold"
      },
      {
        label: "Python & Algorithms (Q31–Q60)",
        stats: computeRangeStats(p, 31, 60),
        fillClass: "fill-teal"
      }
    ];

    dom.topicMasteryBars.innerHTML = tracks
      .map(
        (t) => `
      <div class="mastery-row">
        <div class="mastery-row-head">
          <span>${escapeHtml(t.label)}</span>
          <span class="mastery-pct">${t.stats.accuracy}% (${t.stats.correct}/${t.stats.total})</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill ${t.fillClass}" style="width: ${t.stats.accuracy}%;"></div>
        </div>
      </div>`
      )
      .join("");

    const activeIdx = Math.min(DISTRICTS.length - 1, p.unlockedDistrict - 1);
    const activeD = DISTRICTS[activeIdx];
    if (clearedCount === DISTRICTS.length) {
      dom.dashHeroGreeting.textContent = `Welcome back, Grandmaster ${firstName}!`;
      dom.dashNextDistrictNote.textContent =
        "All 6 Metropolis Districts cleared! Revisit any district on the City Map or review full Study Solutions.";
      dom.dashQuickDojoBtn.querySelector("#dash-quick-dojo-label").textContent = "Revisit Final Citadel Dojo";
    } else if (activeD) {
      dom.dashHeroGreeting.textContent = `Welcome back, ${firstName}! Next Stop: ${activeD.name}`;
      dom.dashNextDistrictNote.textContent = `District ${activeD.id} (Q${activeD.start + 1}–Q${activeD.end}): Complete its 3 Speed-Tricks, crack the Cipher Gate, and score ≥50% in the Quiz Arena to unlock the next highway!`;
      dom.dashQuickDojoBtn.querySelector("#dash-quick-dojo-label").textContent = `Jump to D${activeD.id}: ${activeD.name}`;
    }
  }

  // -------------------- Page 3: 2.5D Isometric AI Technology City Map --------------------
  function createSvgEl(tag, attrs) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    if (attrs) {
      Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
    }
    return el;
  }

  // Isometric projection onto 920x500 SVG viewport (2:1 diamond ratio)
  function isoPt(u, v, z = 0) {
    const OX = 490;
    const OY = 56;
    const TW = 56;
    const TH = 28;
    return {
      x: Math.round((OX + (u - v) * TW) * 10) / 10,
      y: Math.round((OY + (u + v) * TH - z) * 10) / 10
    };
  }

  function isoPolyStr(pts) {
    return pts.map((p) => `${p.x},${p.y}`).join(" ");
  }

  function drawIsoPrism(parent, u, v, du, dv, h, topCol, leftCol, rightCol, strokeCol) {
    const sc = strokeCol || "rgba(15, 23, 42, 0.45)";
    const b0 = isoPt(u, v, 0);
    const b1 = isoPt(u + du, v, 0);
    const b2 = isoPt(u + du, v + dv, 0);
    const b3 = isoPt(u, v + dv, 0);

    const t0 = isoPt(u, v, h);
    const t1 = isoPt(u + du, v, h);
    const t2 = isoPt(u + du, v + dv, h);
    const t3 = isoPt(u, v + dv, h);

    // Left visible face (u .. u+du at v+dv)
    parent.appendChild(
      createSvgEl("polygon", {
        points: isoPolyStr([b3, b2, t2, t3]),
        fill: leftCol,
        stroke: sc,
        "stroke-width": 1
      })
    );
    // Right visible face (v .. v+dv at u+du)
    parent.appendChild(
      createSvgEl("polygon", {
        points: isoPolyStr([b2, b1, t1, t2]),
        fill: rightCol,
        stroke: sc,
        "stroke-width": 1
      })
    );
    // Top roof face
    parent.appendChild(
      createSvgEl("polygon", {
        points: isoPolyStr([t0, t1, t2, t3]),
        fill: topCol,
        stroke: sc,
        "stroke-width": 1
      })
    );
  }

  function drawIsoTree(parent, u, v, scale = 1) {
    const p = isoPt(u, v, 0);
    parent.appendChild(
      createSvgEl("ellipse", {
        cx: p.x + 2,
        cy: p.y + 1,
        rx: 7 * scale,
        ry: 4 * scale,
        fill: "rgba(15, 23, 42, 0.28)"
      })
    );
    parent.appendChild(
      createSvgEl("rect", {
        x: p.x - 1.5,
        y: p.y - 6 * scale,
        width: 3,
        height: 6 * scale,
        fill: "#78350F"
      })
    );
    parent.appendChild(
      createSvgEl("circle", {
        cx: p.x,
        cy: p.y - 10 * scale,
        r: 6.5 * scale,
        fill: "#0F766E",
        stroke: "#115E59",
        "stroke-width": 1
      })
    );
    parent.appendChild(
      createSvgEl("circle", {
        cx: p.x - 1.8 * scale,
        cy: p.y - 11.8 * scale,
        r: 4 * scale,
        fill: "#14B8A6"
      })
    );
  }

  function drawFillerTechBlock(parent, c, r) {
    const kind = (c * 7 + r * 11) % 6;
    if (kind === 0) {
      // Twin AI Server Data Center Pods
      drawIsoPrism(parent, c + 0.22, r + 0.22, 0.56, 0.56, 22, "#334155", "#1E293B", "#0F172A");
      drawIsoPrism(parent, c + 0.3, r + 0.3, 0.4, 0.4, 28, "#4F46E5", "#3730A3", "#312E81");
      const topC = isoPt(c + 0.5, r + 0.5, 28);
      parent.appendChild(createSvgEl("circle", { cx: topC.x, cy: topC.y, r: 4, fill: "#5EEAD4" }));
    } else if (kind === 1) {
      // Modern Glass Corporate R&D Block + Helipad
      drawIsoPrism(parent, c + 0.2, r + 0.24, 0.6, 0.52, 26, "#E2E8F0", "#64748B", "#475569");
      const hC = isoPt(c + 0.5, r + 0.5, 26);
      parent.appendChild(createSvgEl("ellipse", { cx: hC.x, cy: hC.y, rx: 9, ry: 4.5, fill: "#1E1B4B", stroke: "#F59E0B", "stroke-width": 1.2 }));
    } else if (kind === 2) {
      // Eco-Botanical Tech Park with Trees
      drawIsoTree(parent, c + 0.32, r + 0.35, 0.95);
      drawIsoTree(parent, c + 0.66, r + 0.38, 1.05);
      drawIsoTree(parent, c + 0.48, r + 0.68, 0.95);
    } else if (kind === 3) {
      // Solar Microgrid & Quantum Relay Tower
      drawIsoPrism(parent, c + 0.24, r + 0.24, 0.52, 0.22, 10, "#0284C7", "#0369A1", "#075985");
      drawIsoPrism(parent, c + 0.24, r + 0.54, 0.52, 0.22, 10, "#0D9488", "#115E59", "#134E4A");
    } else if (kind === 4) {
      // Tall Indigo Tech Residence Tower
      drawIsoPrism(parent, c + 0.28, r + 0.28, 0.44, 0.44, 34, "#C7D2FE", "#4338CA", "#312E81");
      drawIsoPrism(parent, c + 0.36, r + 0.36, 0.28, 0.28, 40, "#F59E0B", "#B45309", "#92400E");
    } else {
      // Cyber Bio-Dome & Trees
      drawIsoPrism(parent, c + 0.22, r + 0.22, 0.42, 0.42, 14, "#CCFBF1", "#14B8A6", "#0D9488");
      drawIsoTree(parent, c + 0.72, r + 0.7, 0.9);
    }
  }

  function renderDistrictIsoBuilding(parent, d, c, r, unlocked, cleared) {
    const topCol = cleared ? "#5EEAD4" : unlocked ? "#818CF8" : "#CBD5E1";
    const leftCol = cleared ? "#0D9488" : unlocked ? "#4F46E5" : "#94A3B8";
    const rightCol = cleared ? "#115E59" : unlocked ? "#312E81" : "#64748B";
    const glowCol = cleared ? "#5EEAD4" : unlocked ? "#F59E0B" : "#94A3B8";

    // Glowing Cyber Base Pad
    const p0 = isoPt(c + 0.14, r + 0.14, 1);
    const p1 = isoPt(c + 0.86, r + 0.14, 1);
    const p2 = isoPt(c + 0.86, r + 0.86, 1);
    const p3 = isoPt(c + 0.14, r + 0.86, 1);
    parent.appendChild(
      createSvgEl("polygon", {
        points: isoPolyStr([p0, p1, p2, p3]),
        fill: cleared ? "#134E4A" : unlocked ? "#1E1B4B" : "#334155",
        stroke: glowCol,
        "stroke-width": unlocked ? 2.4 : 1.4
      })
    );

    if (d.id === 1) {
      // D1 Commerce Square: Stepped FinTech Exchange Tower + Gold Neural Ring
      drawIsoPrism(parent, c + 0.2, r + 0.2, 0.6, 0.6, 22, topCol, leftCol, rightCol);
      drawIsoPrism(parent, c + 0.3, r + 0.3, 0.4, 0.4, 42, "#FFFFFF", leftCol, rightCol);
      drawIsoPrism(parent, c + 0.4, r + 0.4, 0.2, 0.2, 54, "#FDE68A", "#F59E0B", "#B45309");
    } else if (d.id === 2) {
      // D2 Lexicon Library: Twin Knowledge Vaults + Central Dome
      drawIsoPrism(parent, c + 0.18, r + 0.22, 0.64, 0.56, 20, "#FFFFFF", leftCol, rightCol);
      drawIsoPrism(parent, c + 0.3, r + 0.3, 0.4, 0.4, 34, topCol, leftCol, rightCol);
      const dome = isoPt(c + 0.5, r + 0.5, 36);
      parent.appendChild(createSvgEl("ellipse", { cx: dome.x, cy: dome.y, rx: 14, ry: 9, fill: glowCol, stroke: "#1E1B4B", "stroke-width": 1.6 }));
    } else if (d.id === 3) {
      // D3 Logic Observatory: Quantum AI Radar Observatory
      drawIsoPrism(parent, c + 0.2, r + 0.2, 0.6, 0.6, 24, topCol, leftCol, rightCol);
      const dishBase = isoPt(c + 0.5, r + 0.5, 34);
      parent.appendChild(createSvgEl("circle", { cx: dishBase.x, cy: dishBase.y + 4, r: 14, fill: "#FFFFFF", stroke: rightCol, "stroke-width": 2 }));
      parent.appendChild(createSvgEl("line", { x1: dishBase.x, y1: dishBase.y + 2, x2: dishBase.x + 14, y2: dishBase.y - 12, stroke: "#F59E0B", "stroke-width": 3.5, "stroke-linecap": "round" }));
      parent.appendChild(createSvgEl("circle", { cx: dishBase.x + 15, cy: dishBase.y - 13, r: 3.5, fill: "#5EEAD4" }));
    } else if (d.id === 4) {
      // D4 Syntax Tech Park: Twin AI Skyscraper Cluster + Skybridge
      drawIsoPrism(parent, c + 0.18, r + 0.22, 0.28, 0.3, 46, topCol, leftCol, rightCol);
      drawIsoPrism(parent, c + 0.54, r + 0.48, 0.28, 0.3, 56, "#E0E7FF", "#1E1B4B", "#0F172A");
      const aTop = isoPt(c + 0.68, r + 0.63, 56);
      parent.appendChild(createSvgEl("line", { x1: aTop.x, y1: aTop.y, x2: aTop.x, y2: aTop.y - 14, stroke: "#F59E0B", "stroke-width": 2.5 }));
      parent.appendChild(createSvgEl("circle", { cx: aTop.x, cy: aTop.y - 15, r: 3.5, fill: "#E11D48" }));
    } else if (d.id === 5) {
      // D5 Algorithm Harbour: Robotics Port Crane + Data Containers + Beacon
      drawIsoPrism(parent, c + 0.18, r + 0.2, 0.3, 0.26, 16, "#E11D48", "#9F1239", "#881337");
      drawIsoPrism(parent, c + 0.5, r + 0.22, 0.28, 0.24, 14, "#F59E0B", "#D97706", "#B45309");
      drawIsoPrism(parent, c + 0.28, r + 0.52, 0.26, 0.26, 42, "#FFFFFF", leftCol, rightCol);
      const bTop = isoPt(c + 0.41, r + 0.65, 44);
      parent.appendChild(createSvgEl("circle", { cx: bTop.x, cy: bTop.y, r: 5, fill: "#F59E0B" }));
    } else {
      // D6 Mainframe Citadel: Armored AI Core Fortress + Levitating Crystal
      drawIsoPrism(parent, c + 0.16, r + 0.16, 0.68, 0.68, 18, rightCol, "#1E1B4B", "#0F172A");
      drawIsoPrism(parent, c + 0.3, r + 0.3, 0.4, 0.4, 44, topCol, leftCol, rightCol);
      const core = isoPt(c + 0.5, r + 0.5, 58);
      parent.appendChild(createSvgEl("polygon", { points: `${core.x},${core.y - 10} ${core.x + 8},${core.y} ${core.x},${core.y + 10} ${core.x - 8},${core.y}`, fill: "#F59E0B", stroke: "#FFFFFF", "stroke-width": 1.5 }));
    }
  }

  function renderCityMap() {
    const p = state.profile;
    if (!p) return;

    const totalSeals = getTotalSealsEarned(p);
    const totalPossibleSeals = DISTRICTS.reduce((sum, d) => sum + d.tricks.length, 0) || 18;
    const clearedCount = p.completedDistricts.filter(Boolean).length;

    dom.cityCipherChip.textContent = `${totalSeals} / ${totalPossibleSeals}`;
    dom.cityClearedChip.textContent = `${clearedCount} / ${DISTRICTS.length}`;
    dom.cityMapSvg.innerHTML = "";

    // Isometric parcel assignments for Districts 1..6 across a 6x6 AI Tech Peninsula
    const DISTRICT_GRID = [
      { id: 1, c: 1, r: 1, zPin: 66 },
      { id: 2, c: 3, r: 0, zPin: 48 },
      { id: 3, c: 5, r: 2, zPin: 50 },
      { id: 4, c: 4, r: 5, zPin: 72 },
      { id: 5, c: 1, r: 5, zPin: 56 },
      { id: 6, c: 1, r: 3, zPin: 68 }
    ];
    const heroLookup = new Map(DISTRICT_GRID.map((g) => [`${g.c},${g.r}`, g]));

    // Defs for water & glow
    const defs = createSvgEl("defs");
    defs.innerHTML = `
      <linearGradient id="isoWaterGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#0284C7" />
        <stop offset="55%" stop-color="#0E7490" />
        <stop offset="100%" stop-color="#0F172A" />
      </linearGradient>
      <radialGradient id="isoMistGrad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="rgba(241,245,249,0.9)" />
        <stop offset="60%" stop-color="rgba(224,242,254,0.45)" />
        <stop offset="100%" stop-color="rgba(224,242,254,0)" />
      </radialGradient>
    `;
    dom.cityMapSvg.appendChild(defs);

    // Layer 1: Sapphire Ocean / Tech River Backdrop
    dom.cityMapSvg.appendChild(
      createSvgEl("rect", { x: 0, y: 0, width: 920, height: 500, rx: 16, fill: "url(#isoWaterGrad)" })
    );

    // Subtle ocean waves
    [
      "M 45 140 Q 95 125, 145 148",
      "M 80 265 Q 130 248, 175 275",
      "M 215 390 Q 275 375, 330 398",
      "M 760 415 Q 825 398, 880 422"
    ].forEach((wd) => {
      dom.cityMapSvg.appendChild(
        createSvgEl("path", { d: wd, fill: "none", stroke: "rgba(186, 230, 253, 0.38)", "stroke-width": 2.2, "stroke-linecap": "round" })
      );
    });

    // Top-left opposite green/teal farmland riverbank (like reference screenshot)
    dom.cityMapSvg.appendChild(
      createSvgEl("polygon", {
        points: "0,0 285,0 82,102 0,68",
        fill: "#115E59",
        stroke: "#5EEAD4",
        "stroke-width": 2.5
      })
    );
    dom.cityMapSvg.appendChild(
      createSvgEl("polygon", { points: "0,68 82,102 82,114 0,80", fill: "#334155" })
    );

    // Cargo Vessel cruising down the left river channel
    const ship = createSvgEl("g", { transform: "translate(175, 86) rotate(26)" });
    ship.appendChild(createSvgEl("polygon", { points: "-28,-6 24,-6 34,0 24,6 -28,6", fill: "#1E293B", stroke: "#CBD5E1", "stroke-width": 1.2 }));
    ship.appendChild(createSvgEl("rect", { x: -16, y: -4, width: 12, height: 8, rx: 1, fill: "#E11D48" }));
    ship.appendChild(createSvgEl("rect", { x: -2, y: -4, width: 12, height: 8, rx: 1, fill: "#F59E0B" }));
    ship.appendChild(createSvgEl("rect", { x: 12, y: -4, width: 10, height: 8, rx: 1, fill: "#0D9488" }));
    dom.cityMapSvg.appendChild(ship);

    // Layer 2: 3D Extruded Peninsula Base & Asphalt Avenue Grid (6 x 6 blocks)
    const iTop = isoPt(0, 0, 0);
    const iRight = isoPt(6, 0, 0);
    const iBottom = isoPt(6, 6, 0);
    const iLeft = isoPt(0, 6, 0);

    const cBottom = isoPt(6, 6, -20);
    const cLeft = isoPt(0, 6, -20);
    const cRight = isoPt(6, 0, -20);

    // Shoreline foam halo
    const sTop = isoPt(-0.18, -0.18, -6);
    const sRight = isoPt(6.18, -0.18, -6);
    const sBottom = isoPt(6.18, 6.18, -6);
    const sLeft = isoPt(-0.18, 6.18, -6);
    dom.cityMapSvg.appendChild(
      createSvgEl("polygon", {
        points: isoPolyStr([sTop, sRight, sBottom, sLeft]),
        fill: "rgba(94, 234, 212, 0.25)",
        stroke: "rgba(165, 243, 252, 0.6)",
        "stroke-width": 2
      })
    );

    // Seawall cliff sides
    dom.cityMapSvg.appendChild(
      createSvgEl("polygon", { points: isoPolyStr([iLeft, iBottom, cBottom, cLeft]), fill: "#334155", stroke: "#0F172A", "stroke-width": 1.5 })
    );
    dom.cityMapSvg.appendChild(
      createSvgEl("polygon", { points: isoPolyStr([iBottom, iRight, cRight, cBottom]), fill: "#1E293B", stroke: "#0F172A", "stroke-width": 1.5 })
    );

    // Paved Dark-Slate Asphalt Grid Surface
    dom.cityMapSvg.appendChild(
      createSvgEl("polygon", { points: isoPolyStr([iTop, iRight, iBottom, iLeft]), fill: "#1E293B", stroke: "#475569", "stroke-width": 2 })
    );

    // Dashed Avenue Lane Markings (u = 0..6, v = 0..6)
    for (let k = 1; k < 6; k++) {
      const a0 = isoPt(k, 0, 0);
      const a1 = isoPt(k, 6, 0);
      dom.cityMapSvg.appendChild(
        createSvgEl("line", { x1: a0.x, y1: a0.y, x2: a1.x, y2: a1.y, stroke: "rgba(148, 163, 184, 0.45)", "stroke-width": 1.2, "stroke-dasharray": "6 6" })
      );
      const b0 = isoPt(0, k, 0);
      const b1 = isoPt(6, k, 0);
      dom.cityMapSvg.appendChild(
        createSvgEl("line", { x1: b0.x, y1: b0.y, x2: b1.x, y2: b1.y, stroke: "rgba(148, 163, 184, 0.45)", "stroke-width": 1.2, "stroke-dasharray": "6 6" })
      );
    }

    // Layer 3: Glowing Fiber-Optic Cyber Highway Conduits Along Grid Avenues (D1..D6)
    const conduitPaths = [
      [isoPt(1.5, 1.0), isoPt(3.0, 1.0), isoPt(3.0, 0.5)], // D1 -> D2
      [isoPt(4.0, 0.5), isoPt(5.0, 0.5), isoPt(5.0, 2.5)], // D2 -> D3
      [isoPt(5.5, 3.0), isoPt(5.5, 5.0), isoPt(5.0, 5.0)], // D3 -> D4
      [isoPt(4.0, 5.5), isoPt(2.0, 5.5)],                  // D4 -> D5
      [isoPt(1.0, 5.0), isoPt(1.0, 3.5)]                   // D5 -> D6
    ];
    conduitPaths.forEach((pts, i) => {
      const nextD = DISTRICTS[i + 1];
      const lit = p.completedDistricts[i] || (nextD && p.unlockedDistrict >= nextD.id);
      const dStr = pts.map((pt, idx) => `${idx === 0 ? "M" : "L"} ${pt.x} ${pt.y}`).join(" ");
      dom.cityMapSvg.appendChild(
        createSvgEl("path", {
          d: dStr,
          fill: "none",
          stroke: lit ? "#4F46E5" : "#475569",
          "stroke-width": 7,
          "stroke-linecap": "round",
          "stroke-linejoin": "round"
        })
      );
      dom.cityMapSvg.appendChild(
        createSvgEl("path", {
          d: dStr,
          fill: "none",
          stroke: lit ? "#FDE68A" : "#94A3B8",
          "stroke-width": 2.2,
          "stroke-dasharray": lit ? "7 6" : "4 7",
          "stroke-linecap": "round",
          "stroke-linejoin": "round"
        })
      );
    });

    // Tiny Autonomous Tech Shuttles along streets
    [
      { u: 2.3, v: 1.0, col: "#F59E0B" },
      { u: 4.0, v: 2.0, col: "#E11D48" },
      { u: 3.0, v: 4.0, col: "#FFFFFF" },
      { u: 2.0, v: 3.0, col: "#5EEAD4" }
    ].forEach((car) => {
      const cp = isoPt(car.u, car.v, 1);
      dom.cityMapSvg.appendChild(createSvgEl("circle", { cx: cp.x, cy: cp.y, r: 3.6, fill: car.col, stroke: "#0F172A", "stroke-width": 1 }));
    });

    // Layer 4: Back-to-Front Painter's Algorithm (sum = c + r = 0..10)
    // Draws beveled turf parcels + 3D buildings so foreground roofs naturally overlap rear ones!
    const cityLayer = createSvgEl("g");
    const overlayBadges = [];

    for (let sum = 0; sum <= 10; sum++) {
      for (let c = 0; c < 6; c++) {
        const r = sum - c;
        if (r < 0 || r >= 6) continue;

        // Inset Cyber Turf Parcel with Sidewalk Curb
        const pad = 0.1;
        const g0 = isoPt(c + pad, r + pad, 0);
        const g1 = isoPt(c + 1 - pad, r + pad, 0);
        const g2 = isoPt(c + 1 - pad, r + 1 - pad, 0);
        const g3 = isoPt(c + pad, r + 1 - pad, 0);

        const hero = heroLookup.get(`${c},${r}`);
        const turfFill = hero ? "#0F766E" : (c + r) % 2 === 0 ? "#115E59" : "#134E4A";
        cityLayer.appendChild(
          createSvgEl("polygon", {
            points: isoPolyStr([g0, g1, g2, g3]),
            fill: turfFill,
            stroke: "#94A3B8",
            "stroke-width": 1.6
          })
        );

        if (hero) {
          const dIdx = hero.id - 1;
          const d = DISTRICTS[dIdx];
          if (d) {
            const unlocked = d.id <= p.unlockedDistrict;
            const cleared = Boolean(p.completedDistricts[dIdx]);
            const stars = p.districtStars[dIdx] || 0;

            const dg = createSvgEl("g", {
              class: `city-svg-node ${unlocked ? "is-unlocked" : "is-locked"} ${cleared ? "is-cleared" : ""}`
            });
            if (unlocked) {
              dg.setAttribute("role", "button");
              dg.setAttribute("tabindex", "0");
              dg.addEventListener("click", () => openDistrictDojo(dIdx));
              dg.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openDistrictDojo(dIdx);
                }
              });
            }

            renderDistrictIsoBuilding(dg, d, c, r, unlocked, cleared);
            cityLayer.appendChild(dg);

            const anchor = isoPt(c + 0.5, r + 0.5, hero.zPin);
            overlayBadges.push({ d, dIdx, unlocked, cleared, stars, anchor });
          }
        } else {
          drawFillerTechBlock(cityLayer, c, r);
        }
      }
    }
    dom.cityMapSvg.appendChild(cityLayer);

    // Layer 5: Floating Interactive District Beacons & Street Signboards (Always Unoccluded)
    overlayBadges.forEach(({ d, dIdx, unlocked, cleared, stars, anchor }) => {
      const bg = createSvgEl("g", {
        class: `city-svg-node ${unlocked ? "is-unlocked" : "is-locked"} ${cleared ? "is-cleared" : ""}`,
        transform: `translate(${anchor.x}, ${anchor.y})`
      });
      if (unlocked) {
        bg.setAttribute("role", "button");
        bg.setAttribute("tabindex", "0");
        bg.addEventListener("click", () => openDistrictDojo(dIdx));
      }

      const pinColor = cleared ? "#0D9488" : unlocked ? "#4F46E5" : "#475569";
      const borderColor = cleared ? "#5EEAD4" : unlocked ? "#FDE68A" : "#94A3B8";

      // Drop pointer line to rooftop
      bg.appendChild(createSvgEl("line", { x1: 0, y1: 14, x2: 0, y2: 26, stroke: borderColor, "stroke-width": 2 }));

      // Pill card
      bg.appendChild(
        createSvgEl("rect", {
          x: -66,
          y: -22,
          width: 132,
          height: 36,
          rx: 10,
          fill: pinColor,
          stroke: "#FFFFFF",
          "stroke-width": 2
        })
      );

      const titleTxt = createSvgEl("text", {
        x: 0,
        y: -7,
        "text-anchor": "middle",
        fill: "#FFFFFF",
        "font-family": "'Plus Jakarta Sans', sans-serif",
        "font-weight": "900",
        "font-size": "10.5"
      });
      titleTxt.textContent = d.name;
      bg.appendChild(titleTxt);

      const subTxt = createSvgEl("text", {
        x: 0,
        y: 8,
        "text-anchor": "middle",
        fill: "#FDE68A",
        "font-family": "'JetBrains Mono', monospace",
        "font-weight": "800",
        "font-size": "9.5"
      });
      subTxt.textContent = `D${d.id} / Q${d.start + 1}-${d.end}`;
      bg.appendChild(subTxt);

      dom.cityMapSvg.appendChild(bg);
    });

    // Layer 6: Atmospheric Coastal Cloud Wisps (Bottom-Left River Edge) + Compass HUD
    [
      { cx: 65, cy: 410, rx: 95, ry: 48 },
      { cx: 145, cy: 452, rx: 110, ry: 50 },
      { cx: 25, cy: 465, rx: 85, ry: 45 }
    ].forEach((m) => {
      dom.cityMapSvg.appendChild(createSvgEl("ellipse", { cx: m.cx, cy: m.cy, rx: m.rx, ry: m.ry, fill: "url(#isoMistGrad)", "pointer-events": "none" }));
    });

    const compass = createSvgEl("g", { transform: "translate(868, 44)" });
    compass.appendChild(createSvgEl("circle", { r: 22, fill: "rgba(15, 23, 42, 0.78)", stroke: "#5EEAD4", "stroke-width": 1.8 }));
    compass.appendChild(createSvgEl("polygon", { points: "0,-15 4,-3 0,-5 -4,-3", fill: "#E11D48" }));
    compass.appendChild(createSvgEl("polygon", { points: "0,15 4,3 0,5 -4,3", fill: "#818CF8" }));
    const nTxt = createSvgEl("text", { x: 0, y: -25, "text-anchor": "middle", fill: "#E0E7FF", "font-weight": "900", "font-size": "10" });
    nTxt.textContent = "N";
    compass.appendChild(nTxt);
    dom.cityMapSvg.appendChild(compass);

    // District Directory Cards below the SVG Map
    dom.cityCardsGrid.innerHTML = "";
    DISTRICTS.forEach((d, idx) => {
      const unlocked = d.id <= p.unlockedDistrict;
      const cleared = Boolean(p.completedDistricts[idx]);
      const seals = getDistrictSeals(p, d);
      const cipherSolved = Boolean(p.unlockedCipherGates[d.id]);
      const stars = p.districtStars[idx] || 0;
      const best = p.districtBestCorrect[idx] || 0;

      const card = document.createElement("article");
      card.className =
        "tactile-card city-district-card" +
        (cleared ? " is-cleared" : "") +
        (!unlocked ? " is-locked" : "");

      const statusBadgeClass = cleared ? "pill-teal" : unlocked ? "pill-indigo" : "pill-crimson";
      const statusText = cleared ? "Cleared" : unlocked ? "Unlocked" : "Locked Highway";




      card.innerHTML = `
        <div>
          <div class="city-card-head">
            <div>
              <span class="pill-tag ${statusBadgeClass}">${uiIcon(cleared?"star":unlocked?"check":"lock")} District ${d.id} / Q${d.start + 1}-Q${d.end}</span>
              <h3>${escapeHtml(d.name)}</h3>
            </div>
            <div class="city-card-icon" aria-hidden="true">${uiIcon(["academy","book","telescope","laptop","anchor","citadel"][idx]||"academy")}</div>
          </div>
          <p class="city-district-sub">${escapeHtml(d.subtitle)} — ${escapeHtml(d.landmark)}</p>
        </div>

        <div>
          <div class="city-card-status-row" style="margin-bottom: 10px;">
            <span>Dojo Seals: ${seals}/${d.tricks.length}</span>
            <span>Cipher: ${cipherSolved ? `${uiIcon("check")} Solved` : `${uiIcon("lock")} Locked`}</span>
            <span>Best: ${best}/10</span>
          </div>
          <button type="button" class="btn-3d ${
            cleared ? "btn-teal" : unlocked ? "btn-indigo" : "btn-white"
          } btn-block" ${unlocked ? "" : "disabled"}>
            ${
              unlocked
                ? cleared
                  ? "Revisit Dojo & Arena →"
                  : "Enter District Dojo →"
                : `Clear District ${d.id - 1} (≥50%) to Unlock`
            }
          </button>
        </div>
      `;

      const btn = card.querySelector("button");
      if (unlocked && btn) {
        btn.addEventListener("click", () => openDistrictDojo(idx));
      }
      dom.cityCardsGrid.appendChild(card);
    });
  }

  // -------------------- Page 4: Mandatory District Dojo --------------------
  function openDistrictDojo(districtIdx) {
    state.activeDistrictIdx = districtIdx;
    renderDojoPage();
    showView("dojo");
  }

  function renderDojoPage() {
    const p = state.profile;
    const d = DISTRICTS[state.activeDistrictIdx];
    if (!p || !d) return;

    const sealsEarned = getDistrictSeals(p, d);
    const allSealsEarned = sealsEarned === d.tricks.length;

    dom.dojoHeaderTitle.textContent = `District ${d.id}: ${d.name} Learning`;
    dom.dojoXpChip.textContent = String(p.xp);
    dom.dojoProgressChip.textContent = `${sealsEarned} / ${d.tricks.length} Done`;

    dom.dojoDistrictBadge.textContent = `DISTRICT ${d.id} • LEARN FIRST`;
    dom.dojoDistrictName.textContent = `${d.name}`;
    dom.dojoDistrictSub.textContent = `${d.subtitle} — Read these ${d.tricks.length} easy tricks and pass each 30-second quick quiz to unlock the test.`;
    dom.dojoSealCount.textContent = `${sealsEarned} / ${d.tricks.length}`;

    // Render Collected Key Letters Tray
    dom.dojoInventoryTray.innerHTML = d.tricks
      .map((t, i) => {
        const earned = Boolean(p.completedTricks[t.id]);
        const dropText = earned ? t.letterDrops.join(" • ") : `Key #${i + 1}`;
        return `<div class="cipher-seal-slot ${earned ? "is-earned" : ""}">${
          `${uiIcon(earned ? "star" : "lock")} ${escapeHtml(dropText)}`
        }</div>`;
      })
      .join("");

    // Render Cheat Sheet Strips
    dom.cheatFractionsRow.innerHTML = DOJO.fractions
      .map(
        (f) => `<div class="cheat-frac-chip"><strong>${escapeHtml(f.frac)}</strong><span>${escapeHtml(f.pct)}</span></div>`
      )
      .join("");

    dom.cheatEjotyRow.innerHTML = DOJO.ejoty
      .map(
        (e) => `<div class="ejoty-tile"><strong>${escapeHtml(e.letter)}</strong><span>${escapeHtml(String(e.pos))}</span></div>`
      )
      .join("");

    // Render 3 District Tricks
    dom.dojoTricksGrid.innerHTML = "";
    d.tricks.forEach((trick) => {
      const done = Boolean(p.completedTricks[trick.id]);
      const card = document.createElement("article");
      card.className = "tactile-card trick-card" + (done ? " is-mastered" : "");
      card.innerHTML = `
        <div>
          <div class="trick-card-top">
            <span class="pill-tag ${done ? "pill-teal" : "pill-indigo"}">${escapeHtml(trick.badge)}</span>
            <span class="pill-tag pill-gold">Gives Letters: ${escapeHtml(trick.letterDrops.join(", "))}</span>
          </div>
          <h3>${escapeHtml(trick.title)}</h3>
        </div>
        <div class="trick-formula-chip">${escapeHtml(trick.formula)}</div>
        <p class="trick-summary">${escapeHtml(trick.summary)}</p>
        <div class="trick-example-box"><strong>Example:</strong> ${escapeHtml(trick.example)}</div>
        <button type="button" class="btn-3d ${done ? "btn-teal" : "btn-indigo"} btn-block">
          ${done ? `${uiIcon("check")} Done · Practice Again (30s)` : `Try 30s Quick Quiz (+25 XP)`}
        </button>
      `;
      card.querySelector("button").addEventListener("click", () => openDrillModal(trick));
      dom.dojoTricksGrid.appendChild(card);
    });

    // Gate Footer
    if (allSealsEarned) {
      dom.dojoGateStatusTitle.textContent = `Ready! You Collected All ${d.tricks.length} Key Sets`;
      dom.dojoGateStatusSub.textContent = `Put your letters (${d.scrambled.join(", ")}) in the right order to open the District ${d.id} test.`;
      dom.dojoToCipherBtn.disabled = false;
      dom.dojoToCipherBtn.innerHTML = `${uiIcon(p.unlockedCipherGates[d.id] ? "unlock" : "lock")} <span>${p.unlockedCipherGates[d.id] ? "Open Word Lock / Start Test" : "Open Word Puzzle"} &rarr;</span>`;
    } else {
      dom.dojoGateStatusTitle.textContent = `Test Locked — Finish All ${d.tricks.length} Quick Quizzes First`;
      dom.dojoGateStatusSub.textContent = `Finish the remaining ${d.tricks.length - sealsEarned} quick quiz(zes) above to collect your key letters.`;
      dom.dojoToCipherBtn.disabled = true;
      dom.dojoToCipherBtn.innerHTML = `${uiIcon("lock")} <span>Open Word Puzzle (${sealsEarned}/${d.tricks.length})</span>`;
    }
  }

  // -------------------- 30s Micro-Drill Modal --------------------
  function stopDrillTimer() {
    if (state.drillTimerId) {
      clearInterval(state.drillTimerId);
      state.drillTimerId = null;
    }
  }

  function openDrillModal(trick) {
    stopDrillTimer();
    state.activeDrillTrickId = trick.id;
    state.drillSecondsLeft = DRILL_SECONDS;
    state.drillSolvedThisOpen = false;

    dom.drillCatBadge.textContent = trick.category;
    dom.drillTitle.textContent = trick.title;
    dom.drillFormulaPill.textContent = trick.formula;
    dom.drillPrompt.textContent = trick.drill.prompt;
    dom.drillFeedback.className = "learn-pq-feedback hidden";
    dom.drillFeedback.textContent = "";

    updateDrillTimerUI();
    renderDrillOptions(trick);
    dom.drillModal.classList.remove("hidden");

    state.drillTimerId = setInterval(() => {
      state.drillSecondsLeft = Math.max(0, state.drillSecondsLeft - 1);
      updateDrillTimerUI();
      if (state.drillSecondsLeft <= 0) {
        stopDrillTimer();
        if (!state.drillSolvedThisOpen) {
          dom.drillFeedback.className = "learn-pq-feedback bad";
          dom.drillFeedback.textContent = `Time is up! Check the tip above and try again: ${trick.drill.explanation}`;
        }
      }
    }, 1000);
  }

  function updateDrillTimerUI() {
    dom.drillTimerText.textContent = `${state.drillSecondsLeft}s`;
    const pct = Math.max(0, Math.round((state.drillSecondsLeft / DRILL_SECONDS) * 100));
    dom.drillTimerFill.style.width = `${pct}%`;
  }

  function renderDrillOptions(trick) {
    dom.drillOptions.innerHTML = "";
    trick.drill.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "opt-card-btn";
      btn.innerHTML = `<span class="opt-badge">${OPTION_KEYS[idx]}</span><span class="opt-label">${escapeHtml(optText)}</span>`;
      btn.addEventListener("click", () => handleDrillPick(trick, idx, btn));
      dom.drillOptions.appendChild(btn);
    });
  }

  function handleDrillPick(trick, pickedIdx, btnEl) {
    if (state.drillSolvedThisOpen) return;
    const p = state.profile;
    const allBtns = dom.drillOptions.querySelectorAll(".opt-card-btn");

    if (pickedIdx === trick.drill.correct) {
      stopDrillTimer();
      state.drillSolvedThisOpen = true;
      allBtns.forEach((b) => (b.disabled = true));
      btnEl.classList.add("is-correct-locked");
      playSound("correct");

      let bonusMsg = "Already done! Good quick practice.";
      if (p && !p.completedTricks[trick.id]) {
        p.completedTricks[trick.id] = true;
        p.xp += 25;
        saveCurrentProfile();
        bonusMsg = `+25 Bonus XP! You got key letter(s): ${trick.letterDrops.join(", ")}!`;
      }

      dom.drillFeedback.className = "learn-pq-feedback ok";
      dom.drillFeedback.textContent = `${bonusMsg} ${trick.drill.explanation}`;
      renderDojoPage();
      renderDashboard();
    } else {
      btnEl.classList.add("is-wrong-locked");
      btnEl.disabled = true;
      playSound("wrong");
      dom.drillFeedback.className = "learn-pq-feedback bad";
      dom.drillFeedback.textContent = "Not quite right — check the easy rule above and try another choice!";
    }
  }

  function closeDrillModal() {
    stopDrillTimer();
    dom.drillModal.classList.add("hidden");
    state.activeDrillTrickId = null;
  }

  // -------------------- Page 5: Cipher Letter Puzzle Gate --------------------
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function openCipherGate() {
    const p = state.profile;
    const d = DISTRICTS[state.activeDistrictIdx];
    if (!p || !d) return;

    if (!isDistrictDojoComplete(p, d)) {
      showToast("Finish all 3 quick quizzes first!");
      return;
    }

    initCipherPuzzleState(d);
    renderCipherPage();
    showView("cipher");
  }

  function initCipherPuzzleState(d) {
    const p = state.profile;
    const alreadySolved = Boolean(p && p.unlockedCipherGates[d.id]);
    if (alreadySolved) {
      const chars = d.keyword.split("");
      state.cipherTiles = chars.map((ch) => ({ letter: ch, used: true }));
      state.cipherSlots = chars.map((ch, i) => ({ letter: ch, tileIdx: i }));
    } else {
      let shuffled = shuffleArray(d.scrambled);
      if (shuffled.join("") === d.keyword) {
        shuffled = d.scrambled.slice().reverse();
      }
      state.cipherTiles = shuffled.map((ch) => ({ letter: ch, used: false }));
      state.cipherSlots = Array(d.keyword.length).fill(null);
    }
  }

  function renderCipherPage() {
    const p = state.profile;
    const d = DISTRICTS[state.activeDistrictIdx];
    if (!p || !d) return;

    const currentWord = state.cipherSlots.map((s) => (s ? s.letter : "")).join("");
    const isFull = state.cipherSlots.every(Boolean);
    const isSolved = currentWord === d.keyword;
    const alreadyUnlocked = Boolean(p.unlockedCipherGates[d.id]);

    dom.cipherDistrictChip.textContent = `District ${d.id} • Q${d.start + 1}–Q${d.end}`;
    dom.cipherTitle.textContent = `Open ${d.name} Test`;
    dom.cipherRiddle.textContent = `Hint: ${d.cipherRiddle}`;

    dom.cipherSlots.innerHTML = "";
    state.cipherSlots.forEach((slotObj, slotIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className =
        "cipher-slot-btn" +
        (slotObj ? " is-filled" : "") +
        (isSolved ? " is-solved" : "");
      btn.textContent = slotObj ? slotObj.letter : "_";
      btn.setAttribute("aria-label", `Cipher slot ${slotIdx + 1}`);
      btn.addEventListener("click", () => {
        if (!slotObj) return;
        state.cipherTiles[slotObj.tileIdx].used = false;
        state.cipherSlots[slotIdx] = null;
        renderCipherPage();
      });
      dom.cipherSlots.appendChild(btn);
    });

    dom.cipherTiles.innerHTML = "";
    state.cipherTiles.forEach((tile, tileIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cipher-tile-btn";
      btn.textContent = tile.letter;
      btn.disabled = tile.used;
      btn.addEventListener("click", () => {
        const emptyIdx = state.cipherSlots.findIndex((s) => s === null);
        if (emptyIdx === -1 || tile.used) return;
        tile.used = true;
        state.cipherSlots[emptyIdx] = { letter: tile.letter, tileIdx };
        renderCipherPage();
      });
      dom.cipherTiles.appendChild(btn);
    });

    if (isSolved) {
      if (!alreadyUnlocked) {
        p.unlockedCipherGates[d.id] = true;
        saveCurrentProfile();
        playSound("victory");
      }
      dom.cipherFeedback.className = "cipher-feedback ok";
      dom.cipherFeedback.textContent = `Great job! "${d.keyword}" is right — the District ${d.id} test is now open!`;
      dom.cipherUnlockBtn.disabled = false;
    } else if (isFull) {
      playSound("wrong");
      dom.cipherFeedback.className = "cipher-feedback err";
      dom.cipherFeedback.textContent = `"${currentWord}" is not the right word. Tap a letter box to remove it, or click Clear.`;
      dom.cipherUnlockBtn.disabled = !alreadyUnlocked;
    } else {
      dom.cipherFeedback.className = "cipher-feedback";
      dom.cipherFeedback.textContent = alreadyUnlocked
        ? `Already unlocked (${d.keyword}) — tap below to start the test!`
        : "";
      dom.cipherUnlockBtn.disabled = !alreadyUnlocked;
    }
  }

  // -------------------- Page 6: Locked-Down District Quiz Arena --------------------
  function startDistrictQuiz(districtIdx) {
    const p = state.profile;
    const d = DISTRICTS[districtIdx];
    if (!p || !d) return;

    if (!isDistrictDojoComplete(p, d) || !p.unlockedCipherGates[d.id]) {
      showToast("Complete the Dojo drills and Cipher Gate before entering the Arena!");
      return;
    }

    state.activeDistrictIdx = districtIdx;
    state.activeQuiz = true;
    state.isShielded = false;
    state.quizIdx = 0;
    state.quizSelectedOpt = null;
    state.quizChecked = false;
    state.quizSecondsLeft = QUIZ_SECONDS;
    state.quizSessionCorrect = 0;
    state.quizSessionAnswered = 0;
    state.quizSessionXp = 0;
    state.quizSessionOutcomes = Array(10).fill(null);
    state.levelHearts = MAX_HEARTS;
    state.hintVisible = false;

    showView("quiz");
    startQuizTimer();
    renderArenaQuestion();
  }

  function startQuizTimer() {
    stopQuizTimer();
    updateArenaTimerUI();
    state.quizTimerId = setInterval(() => {
      if (!state.activeQuiz) return;
      state.quizSecondsLeft = Math.max(0, state.quizSecondsLeft - 1);
      updateArenaTimerUI();
      if (state.quizSecondsLeft <= 0) {
        stopQuizTimer();
        finishDistrictQuiz(false, "Time expired!");
      }
    }, 1000);
  }

  function stopQuizTimer() {
    if (state.quizTimerId) {
      clearInterval(state.quizTimerId);
      state.quizTimerId = null;
    }
  }

  function updateArenaTimerUI() {
    dom.arenaTimerVal.textContent = formatMMSS(state.quizSecondsLeft);
  }

  function renderLevelHearts() {
    const buildHearts = () =>
      Array.from({ length: MAX_HEARTS }, (_, i) => {
        const lost = i >= state.levelHearts;
    return `<span class="heart-unit ${lost ? "lost" : ""}" aria-hidden="true">${uiIcon("heart")}</span>`;
      }).join("");

    dom.arenaHeartsIcons.innerHTML = buildHearts();
    dom.overlayHeartsIcons.innerHTML = buildHearts();
  }

  function formatStreakBadge(streak) {
    const mult = (1 + Math.min(20, streak * 5) / 20).toFixed(1);
    return `${streak} (${mult}x)`;
  }

  function renderArenaQuestion() {
    const p = state.profile;
    const d = DISTRICTS[state.activeDistrictIdx];
    if (!p || !d) return;

    const globalIdx = d.start + state.quizIdx;
    const q = QUESTIONS[globalIdx];
    if (!q) return;

    dom.arenaStageLabel.textContent = `District ${d.id}: ${d.name}`;
    dom.arenaCorrectLabel.textContent = `${state.quizSessionCorrect} / 10 Correct`;
    dom.arenaProgressFill.style.width = `${Math.round(((state.quizIdx + (state.quizChecked ? 1 : 0)) / 10) * 100)}%`;
    dom.arenaStreakVal.textContent = formatStreakBadge(p.streak);
    dom.arenaXpVal.textContent = `+${state.quizSessionXp}`;
    renderLevelHearts();

    dom.arenaQBadge.textContent = `Question ${q.id} of ${QUESTIONS.length}`;
    dom.arenaCatBadge.textContent = q.category;
    dom.arenaStageStep.textContent = `Step ${state.quizIdx + 1} / 10`;

    // Hint box reset per question
    state.hintVisible = false;
    dom.trickHintBox.classList.add("hidden");
    const hintText = DOJO.questionHints[q.id] || "Break the problem into small ratios or trace step-by-step.";
    dom.trickHintText.textContent = hintText;

    // Render Question & Code strictly inside watermarked <canvas>
    renderQuestionCanvas(q, d);

    // Options
    dom.optionsContainer.innerHTML = "";
    q.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "opt-card-btn";
      if (state.quizSelectedOpt === idx) btn.classList.add("selected");
      btn.innerHTML = `<span class="opt-badge">${OPTION_KEYS[idx]}</span><span class="opt-label">${escapeHtml(optText)}</span>`;
      btn.addEventListener("click", () => {
        if (state.quizChecked) return;
        state.quizSelectedOpt = idx;
        dom.optionsContainer.querySelectorAll(".opt-card-btn").forEach((b, bIdx) => {
          b.classList.toggle("selected", bIdx === idx);
        });
        dom.checkAnswerBtn.disabled = false;
      });
      dom.optionsContainer.appendChild(btn);
    });

    // Stage dots
    renderStageDots();

    // Reset feedback panel & check button
    state.quizSelectedOpt = null;
    state.quizChecked = false;
    dom.checkAnswerBtn.disabled = true;
    dom.checkAnswerBtn.classList.remove("hidden");

    dom.feedbackPanel.className = "feedback-panel tactile-card is-idle";
    dom.feedbackIdle.classList.remove("hidden");
    dom.feedbackIdleText.textContent =
      "Select an option (A–D) and click Check Answer to verify your logic and unlock the step-by-step breakdown.";
    dom.feedbackResult.classList.add("hidden");
  }

  function renderStageDots() {
    dom.stageDots.innerHTML = "";
    for (let i = 0; i < 10; i++) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "stage-dot";
      dot.textContent = String(i + 1);
      dot.disabled = true;
      const outcome = state.quizSessionOutcomes[i];
      if (outcome === "correct") dot.classList.add("dot-correct");
      else if (outcome === "wrong") dot.classList.add("dot-wrong");
      if (i === state.quizIdx) dot.classList.add("current");
      dom.stageDots.appendChild(dot);
    }
  }

  function handleCheckAnswer() {
    if (state.quizChecked || state.quizSelectedOpt === null) return;
    const p = state.profile;
    const d = DISTRICTS[state.activeDistrictIdx];
    const globalIdx = d.start + state.quizIdx;
    const q = QUESTIONS[globalIdx];
    if (!p || !q) return;

    state.quizChecked = true;
    state.quizSessionAnswered += 1;
    const isCorrect = state.quizSelectedOpt === q.correct;
    state.quizSessionOutcomes[state.quizIdx] = isCorrect ? "correct" : "wrong";

    p.answers[globalIdx] = state.quizSelectedOpt;
    let gainedXp = 0;

    if (isCorrect) {
      state.quizSessionCorrect += 1;
      p.streak += 1;
      p.bestStreak = Math.max(p.bestStreak, p.streak);
      const streakBonus = Math.min(20, (p.streak - 1) * 5);
      gainedXp = p.rewardedCorrect[globalIdx] ? 0 : 20 + streakBonus;
      p.rewardedCorrect[globalIdx] = true;
      p.xp += gainedXp;
      state.quizSessionXp += gainedXp;
      playSound("correct");
    } else {
      p.streak = 0;
      playSound("wrong");
    }

    saveCurrentProfile();

    // Style option buttons
    const btns = dom.optionsContainer.querySelectorAll(".opt-card-btn");
    btns.forEach((b, idx) => {
      b.disabled = true;
      b.classList.remove("selected");
      if (idx === q.correct) b.classList.add("is-correct-locked");
      else if (idx === state.quizSelectedOpt && !isCorrect) b.classList.add("is-wrong-locked");
    });

    renderStageDots();
    dom.checkAnswerBtn.classList.add("hidden");
    dom.arenaCorrectLabel.textContent = `${state.quizSessionCorrect} / 10 Correct`;
    dom.arenaProgressFill.style.width = `${Math.round(((state.quizIdx + 1) / 10) * 100)}%`;
    dom.arenaStreakVal.textContent = formatStreakBadge(p.streak);
    dom.arenaXpVal.textContent = `+${state.quizSessionXp}`;

    // Populate "Why It Works" feedback panel
    dom.feedbackPanel.className = `feedback-panel tactile-card ${
      isCorrect ? "is-correct" : "is-wrong"
    }`;
    dom.feedbackIdle.classList.add("hidden");
    dom.feedbackResult.classList.remove("hidden");

    dom.feedbackIcon.innerHTML = uiIcon(isCorrect ? "check" : "cross");
    dom.feedbackTitle.textContent = isCorrect ? "Correct Answer!" : "Not Quite!";
    dom.feedbackSubtitle.textContent = isCorrect
      ? `Great reasoning! Correct option: ${OPTION_KEYS[q.correct]}`
      : `Correct answer is ${OPTION_KEYS[q.correct]}. ${q.options[q.correct]}`;
    dom.feedbackXpBanner.textContent = isCorrect
      ? `+${gainedXp} XP Earned • Streak: ${p.streak}`
      : "Streak reset to 0 — review the steps below!";

    dom.feedbackSteps.innerHTML = q.steps
      .map((s) => `<li>${escapeHtml(s)}</li>`)
      .join("");

    dom.feedbackContinueBtn.textContent =
      state.quizIdx >= 9 ? "Finish District & View Results →" : "Continue →";
  }

  function handleQuizContinue() {
    if (!state.quizChecked) return;
    if (state.quizIdx >= 9) {
      finishDistrictQuiz(false, "");
    } else {
      state.quizIdx += 1;
      renderArenaQuestion();
    }
  }

  function failCurrentLevelByShield() {
    stopQuizTimer();
    state.isShielded = false;
    dom.appShell.classList.remove("is-blurred");
    dom.securityOverlay.classList.add("hidden");
    finishDistrictQuiz(true, "All 3 Focus Hearts were lost due to Focus Shield violations.");
  }

  function finishDistrictQuiz(shieldFailed, reasonNote) {
    stopQuizTimer();
    state.activeQuiz = false;
    const p = state.profile;
    const idx = state.activeDistrictIdx;
    const d = DISTRICTS[idx];
    if (!p || !d) return;

    const correct = state.quizSessionCorrect;
    const accuracy = Math.round((correct / 10) * 100);
    const timeUsed = QUIZ_SECONDS - state.quizSecondsLeft;
    const passed = !shieldFailed && correct >= PASS_CORRECT;
    const stars = passed ? (correct >= 8 ? 3 : 2) : 0;

    let newlyUnlockedDistrict = null;
    p.testedDistricts[idx] = true;

    if (passed) {
      p.completedDistricts[idx] = true;
      p.districtStars[idx] = Math.max(p.districtStars[idx] || 0, stars);
      p.districtBestCorrect[idx] = Math.max(p.districtBestCorrect[idx] || 0, correct);
      if (p.unlockedDistrict === d.id && d.id < DISTRICTS.length) {
        p.unlockedDistrict = d.id + 1;
        newlyUnlockedDistrict = DISTRICTS[d.id];
      }
      playSound("victory");
    } else {
      p.districtBestCorrect[idx] = Math.max(p.districtBestCorrect[idx] || 0, correct);
      playSound("fail");
    }

    saveCurrentProfile();

    state.lastVictoryResult = {
      district: d,
      districtIdx: idx,
      correct,
      accuracy,
      xpEarned: state.quizSessionXp,
      timeUsed,
      passed,
      stars,
      shieldFailed,
      reasonNote,
      newlyUnlockedDistrict
    };

    renderVictoryPage();
    showView("victory");
  }

  // -------------------- Page 7: District Victory & Highway Unlock --------------------
  function renderVictoryPage() {
    const res = state.lastVictoryResult;
    if (!res) return;

    const d = res.district;
    dom.victoryStars.innerHTML = Array.from({length:3},(_,i)=>uiIcon(i<res.stars?"star":"starOff")).join("");

    if (res.passed) {
      dom.victoryStatusPill.className = "pill-tag pill-teal";
      dom.victoryStatusPill.textContent = `District ${d.id} Cleared!`;
      dom.victoryTitle.textContent =
        d.id === DISTRICTS.length
          ? "Metropolis Mainframe Conquered!"
          : `${d.name} Highway Unlocked!`;
      dom.victorySummary.textContent =
        res.newlyUnlockedDistrict
          ? `Outstanding! With ${res.accuracy}% accuracy, the skyway to District ${res.newlyUnlockedDistrict.id} (${res.newlyUnlockedDistrict.name}) is now open.`
          : `Well done! You scored ${res.correct}/10 (${res.accuracy}%) in ${d.name}.`;
    } else {
      dom.victoryStatusPill.className = "pill-tag pill-crimson";
      dom.victoryStatusPill.textContent = res.shieldFailed ? "Focus Shield Terminated" : "Threshold Not Met (<50%)";
      dom.victoryTitle.textContent = `${d.name} Needs Another Run`;
      dom.victorySummary.textContent =
        res.reasonNote ||
        `You scored ${res.correct}/10 (${res.accuracy}%). Score at least 5/10 (50%) with Focus Hearts intact to unlock the next district highway.`;
    }

    dom.victoryMetrics.innerHTML = `
      <div class="stat-tile">
        <div class="stat-tile-val">${res.correct} / 10</div>
        <div class="stat-tile-lbl">Score</div>
      </div>
      <div class="stat-tile">
        <div class="stat-tile-val">${res.accuracy}%</div>
        <div class="stat-tile-lbl">Accuracy</div>
      </div>
      <div class="stat-tile">
        <div class="stat-tile-val">+${res.xpEarned}</div>
        <div class="stat-tile-lbl">Arena XP</div>
      </div>
      <div class="stat-tile">
        <div class="stat-tile-val">${formatMMSS(res.timeUsed)}</div>
        <div class="stat-tile-lbl">Time Used</div>
      </div>
    `;

    // Render SVG Highway Connection Animation
    const nextD = DISTRICTS[res.districtIdx + 1];
    dom.victoryHighwayLabel.textContent = nextD
      ? res.passed
        ? `Highway Bridge Active: District ${d.id} → District ${nextD.id} (${nextD.name})`
        : `Highway Locked: Score ≥ 50% in District ${d.id} to open District ${nextD.id}`
      : res.passed
      ? "All 6 Evaluatrix Metropolis Highways Illuminated!"
      : "Final Citadel Requires ≥ 50% Score";

    const litColor = res.passed ? "#0D9488" : "#94A3B8";
    const litDark = res.passed ? "#095e56" : "#64748B";
    const roadColor = res.passed ? "#2864d8" : "#CBD5E1";
    const roadEdge = res.passed ? "#143880" : "#94A3B8";
    const rightTitle = nextD ? `D${nextD.id}: ${nextD.name}` : "METROPOLIS CROWN";

    dom.victoryHighwaySvg.innerHTML = `
      <defs>
        <linearGradient id="vh-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f4f8ff"/>
          <stop offset="100%" stop-color="#e3ecfb"/>
        </linearGradient>
        <linearGradient id="vh-node-left" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#14b8a6"/><stop offset="100%" stop-color="#0d9488"/>
        </linearGradient>
        <linearGradient id="vh-node-right" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${res.passed ? "#14b8a6" : "#cbd5e1"}"/><stop offset="100%" stop-color="${litColor}"/>
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="600" height="120" rx="14" fill="url(#vh-bg)" stroke="#c7d6ec" stroke-width="1.5"/>
      <line x1="115" y1="61" x2="485" y2="61" stroke="${roadEdge}" stroke-width="18" stroke-linecap="round" opacity=".55"/>
      <line x1="115" y1="56" x2="485" y2="56" stroke="${roadColor}" stroke-width="14" stroke-linecap="round"/>
      <line x1="115" y1="56" x2="485" y2="56" stroke="${res.passed ? "#FDE68A" : "#F8FAFC"}" stroke-width="3" stroke-dasharray="10 8" stroke-linecap="round"/>
      <circle cx="115" cy="61" r="28" fill="#095e56" opacity=".4"/>
      <circle cx="115" cy="56" r="28" fill="url(#vh-node-left)" stroke="#FFFFFF" stroke-width="3"/>
      <text x="115" y="61" text-anchor="middle" fill="#FFFFFF" font-family="'Plus Jakarta Sans', sans-serif" font-weight="900" font-size="14">D${d.id}</text>
      <circle cx="485" cy="61" r="28" fill="${litDark}" opacity=".4"/>
      <circle cx="485" cy="56" r="28" fill="url(#vh-node-right)" stroke="#FFFFFF" stroke-width="3"/>
      <text x="485" y="61" text-anchor="middle" fill="#FFFFFF" font-family="'Plus Jakarta Sans', sans-serif" font-weight="900" font-size="13">${nextD ? `D${nextD.id}` : "CROWN"}</text>
      <text x="115" y="106" text-anchor="middle" fill="#172b4d" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="11">${escapeHtml(d.name)}</text>
      <text x="485" y="106" text-anchor="middle" fill="#172b4d" font-family="'Plus Jakarta Sans', sans-serif" font-weight="800" font-size="11">${escapeHtml(rightTitle)}</text>
    `;

    if (nextD && res.passed) {
      dom.victoryNextBtn.textContent = `Enter District ${nextD.id} Dojo →`;
    } else {
      dom.victoryNextBtn.textContent = "Back to City Map →";
    }
  }

  // -------------------- Solutions Archive (Unlocked Only After Test Round) --------------------
  function renderSolutionsArchive() {
    const p = state.profile;
    if (!p) return;

    dom.solStudentChip.textContent = `${p.name} (${p.gmail})`;
    const testedIndices = [];
    DISTRICTS.forEach((d, dIdx) => {
      if (p.testedDistricts && p.testedDistricts[dIdx]) testedIndices.push(dIdx);
    });

    const unlockedItems = [];
    testedIndices.forEach((dIdx) => {
      const d = DISTRICTS[dIdx];
      for (let i = d.start; i < d.end; i++) {
        if (QUESTIONS[i]) unlockedItems.push({ q: QUESTIONS[i], idx: i });
      }
    });

    let counts = { all: 0, correct: 0, incorrect: 0, unanswered: 0 };
    unlockedItems.forEach(({ q, idx }) => {
      const userAns = p.answers[idx];
      counts.all += 1;
      if (userAns === null || userAns === undefined) counts.unanswered += 1;
      else if (userAns === q.correct) counts.correct += 1;
      else counts.incorrect += 1;
    });

    dom.solSummarySub.textContent =
      testedIndices.length === 0
        ? "Solutions unlock strictly after you complete a district test round."
        : `Unlocked for ${testedIndices.length} tested district(s) (${unlockedItems.length} of ${QUESTIONS.length} questions). Complete additional test rounds to unlock more.`;

    dom.filterPills.forEach((pill) => {
      const f = pill.dataset.filter;
      pill.classList.toggle("active", f === state.solutionsFilter);
      if (f === "all") pill.textContent = `All (${counts.all})`;
      if (f === "incorrect") pill.textContent = `Incorrect (${counts.incorrect})`;
      if (f === "correct") pill.textContent = `Correct (${counts.correct})`;
      if (f === "unanswered") pill.textContent = `Unanswered (${counts.unanswered})`;
    });

    dom.solutionsList.innerHTML = "";
    if (unlockedItems.length === 0) {
      const lockedCard = document.createElement("div");
      lockedCard.className = "solution-card";
      lockedCard.textContent =
        "Study Solutions are locked until you complete at least one district test round.";
      dom.solutionsList.appendChild(lockedCard);
      return;
    }

    let rendered = 0;

    unlockedItems.forEach(({ q, idx }) => {
      const userAns = p.answers[idx];
      const status =
        userAns === null || userAns === undefined
          ? "unanswered"
          : userAns === q.correct
          ? "correct"
          : "incorrect";

      if (state.solutionsFilter !== "all" && state.solutionsFilter !== status) return;

      rendered += 1;
      const card = document.createElement("article");
      card.className = `solution-card is-${status}`;

      const header = document.createElement("div");
      header.className = "sol-header";
      header.innerHTML = `
        <div class="sol-q-label">
          <span>Question ${q.id}</span>
          <span class="pill-tag pill-indigo">${escapeHtml(q.category)}</span>
        </div>
        <span class="sol-status ${status}">
          ${status === "correct" ? "Correct" : status === "incorrect" ? "Incorrect" : "Unanswered"}
        </span>
      `;
      card.appendChild(header);

      const qText = document.createElement("p");
      qText.className = "sol-question-text";
      qText.textContent = q.prompt;
      card.appendChild(qText);

      if (Array.isArray(q.code) && q.code.length > 0) {
        const pre = document.createElement("pre");
        pre.className = "sol-code";
        pre.textContent = q.code.join("\n");
        card.appendChild(pre);
      }

      const optsDiv = document.createElement("div");
      optsDiv.className = "sol-options";
      q.options.forEach((optText, optIdx) => {
        const optEl = document.createElement("div");
        optEl.className = "sol-opt";
        const isCorrect = optIdx === q.correct;
        const isUserPick = optIdx === userAns;
        if (isCorrect) optEl.classList.add("correct-opt");
        else if (isUserPick) optEl.classList.add("wrong-opt");

        const span = document.createElement("span");
        span.textContent = `${OPTION_KEYS[optIdx]}. ${optText}`;
        optEl.appendChild(span);

        if (isCorrect && isUserPick) {
          optEl.insertAdjacentHTML("beforeend", `<span class="sol-tag">Your Pick • Correct</span>`);
        } else if (isCorrect) {
          optEl.insertAdjacentHTML("beforeend", `<span class="sol-tag">Correct</span>`);
        } else if (isUserPick) {
          optEl.insertAdjacentHTML("beforeend", `<span class="sol-tag">Your Pick</span>`);
        }
        optsDiv.appendChild(optEl);
      });
      card.appendChild(optsDiv);

      const methodBox = document.createElement("div");
      methodBox.className = "method-box";
      methodBox.innerHTML = `<div class="method-title">Why It Works</div>`;
      const ol = document.createElement("ol");
      ol.className = "method-steps";
      q.steps.forEach((s) => {
        const li = document.createElement("li");
        li.textContent = s;
        ol.appendChild(li);
      });
      methodBox.appendChild(ol);
      card.appendChild(methodBox);

      dom.solutionsList.appendChild(card);
    });
    // Close unlockedItems.forEach — check empty filter result below
    if (rendered === 0) {
      const empty = document.createElement("div");
      empty.className = "solution-card";
      empty.textContent = "No questions match this filter.";
      dom.solutionsList.appendChild(empty);
    }
  }

  // -------------------- Web Audio SFX --------------------
  function ensureAudioContext() {
    if (!state.audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        state.audioCtx = new AudioCtx();
      }
    }
    if (state.audioCtx && state.audioCtx.state === "suspended") {
      state.audioCtx.resume().catch(() => {});
    }
    return state.audioCtx;
  }

  function playSound(kind) {
    try {
      const ctx = ensureAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      let notes = [];
      let type = "triangle";
      let step = 0.07;

      if (kind === "correct") {
        notes = [523.25, 659.25, 783.99];
        type = "triangle";
        step = 0.065;
      } else if (kind === "wrong") {
        notes = [220, 175];
        type = "sawtooth";
        step = 0.11;
      } else if (kind === "victory") {
        notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
        type = "triangle";
        step = 0.085;
      } else {
        notes = [293.66, 220, 164.81];
        type = "sawtooth";
        step = 0.12;
      }

      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now + idx * step);

        const peak = type === "sawtooth" ? 0.055 : 0.12;
        gain.gain.setValueAtTime(0.001, now + idx * step);
        gain.gain.exponentialRampToValueAtTime(peak, now + idx * step + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * step + 0.24);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * step);
        osc.stop(now + idx * step + 0.26);
      });
    } catch (_) {}
  }

  // -------------------- Security: Anti-Copy & Focus Shield --------------------
  function showToast(message) {
    dom.securityToast.textContent = message;
    dom.securityToast.classList.remove("hidden");
    if (state.toastTimerId) clearTimeout(state.toastTimerId);
    state.toastTimerId = setTimeout(() => {
      dom.securityToast.classList.add("hidden");
    }, 2400);
  }

  function installSecurityGuards() {
    // Keep the established in-quiz focus mechanic. Browser shortcuts and
    // clipboard actions remain available for normal study and assistive use.
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && state.activeQuiz) {
        triggerFocusShield("You switched tabs or minimized the browser window.");
      }
    });

    window.addEventListener("blur", () => {
      if (state.activeQuiz) {
        triggerFocusShield("The assessment window lost focus.");
      }
    });
  }

  function triggerFocusShield(reasonText) {
    if (!state.activeQuiz) return;

    const now = Date.now();
    if (state.isShielded || now - state.lastViolationAt < 900) {
      blankCanvas();
      dom.appShell.classList.add("is-blurred");
      return;
    }

    state.lastViolationAt = now;
    state.levelHearts = Math.max(0, state.levelHearts - 1);
    renderLevelHearts();

    if (state.levelHearts <= 0) {
      failCurrentLevelByShield();
      return;
    }

    state.isShielded = true;
    blankCanvas();
    dom.appShell.classList.add("is-blurred");
    dom.securityTitle.textContent = "Focus Shield Triggered!";
    dom.securityMessage.textContent =
      reasonText + " The question canvas has been obscured.";
    dom.overlayHeartsText.textContent = `${state.levelHearts} of ${MAX_HEARTS} Focus Hearts remaining`;
    dom.securityOverlay.classList.remove("hidden");
  }

  // -------------------- Canvas-Only Question & Python Renderer --------------------
  function blankCanvas() {
    const ctx = dom.canvas.getContext("2d");
    if (ctx) ctx.clearRect(0, 0, dom.canvas.width, dom.canvas.height);
  }

  function wrapCanvasText(ctx, text, maxWidth) {
    const paragraphs = String(text).split(/\r?\n/);
    const lines = [];

    paragraphs.forEach((para) => {
      const trimmed = para.trim();
      if (!trimmed) {
        lines.push("");
        return;
      }
      const words = trimmed.split(/\s+/);
      let currentLine = "";

      for (const word of words) {
        const candidate = currentLine ? currentLine + " " + word : word;
        if (ctx.measureText(candidate).width <= maxWidth) {
          currentLine = candidate;
        } else {
          if (currentLine) {
            lines.push(currentLine);
            currentLine = word;
          } else {
            let slice = "";
            for (const ch of word) {
              if (ctx.measureText(slice + ch).width > maxWidth) {
                lines.push(slice);
                slice = ch;
              } else {
                slice += ch;
              }
            }
            currentLine = slice;
          }
        }
      }
      if (currentLine) lines.push(currentLine);
    });
    return lines;
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  const PY_KEYWORDS = new Set([
    "class", "def", "return", "pass", "with", "try", "except",
    "else", "finally", "import", "from", "del", "lambda", "as",
    "in", "if", "for", "while"
  ]);

  const PY_BUILTINS = new Set([
    "print", "list", "len", "range", "bin", "round", "super",
    "type", "Exception", "UnboundLocalError"
  ]);

  function tokenizePythonLine(line) {
    const tokens = [];
    const regex = /('[^']*'|"[^"]*"|\b[A-Za-z_][A-Za-z0-9_]*\b|\b\d+\b|\s+|.)/g;
    let match;
    while ((match = regex.exec(line)) !== null) {
      const value = match[0];
      let color = "#E2E8F0";
      if (value.startsWith("'") || value.startsWith('"')) color = "#86EFAC";
      else if (PY_KEYWORDS.has(value)) color = "#C084FC";
      else if (PY_BUILTINS.has(value)) color = "#60A5FA";
      else if (/^\d+$/.test(value)) color = "#FBBF24";
      else if (/^[()[\]{}:.,=+\-*/&|^~<>]+$/.test(value)) color = "#94A3B8";
      tokens.push({ value, color });
    }
    return tokens;
  }

  function drawTiledWatermark(ctx, width, height, text, color) {
    ctx.save();
    ctx.font = '700 11.5px "Plus Jakarta Sans", "Segoe UI", sans-serif';
    ctx.fillStyle = color;
    ctx.textBaseline = "middle";

    const angle = (-24 * Math.PI) / 180;
    const stepX = 290;
    const stepY = 104;

    for (let y = -height; y < height * 1.8; y += stepY) {
      for (let x = -width; x < width * 1.8; x += stepX) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        ctx.fillText(text, 0, 0);
        ctx.restore();
      }
    }
    ctx.restore();
  }

  function renderQuestionCanvas(question, district) {
    const p = state.profile;
    if (!p || !question) return;

    const canvas = dom.canvas;
    const ctx = canvas.getContext("2d");
    const wrapperWidth = Math.max(300, dom.canvasWrapper.clientWidth || 680);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const padX = 20;
    const padY = 18;
    const contentWidth = wrapperWidth - padX * 2;
    const promptFontSize = wrapperWidth < 460 ? 15 : 16.5;
    const promptLineHeight = Math.round(promptFontSize * 1.52);

    ctx.font = `800 ${promptFontSize}px "Plus Jakarta Sans", "Segoe UI", sans-serif`;
    const promptLines = wrapCanvasText(ctx, question.prompt, contentWidth);

    const hasCode = Array.isArray(question.code) && question.code.length > 0;
    const codeFontSize = wrapperWidth < 460 ? 12.2 : 13.4;
    const codeLineHeight = Math.round(codeFontSize * 1.58);
    const codeHeaderH = 30;
    const codePadY = 12;
    const codeBoxHeight = hasCode
      ? codeHeaderH + codePadY * 2 + question.code.length * codeLineHeight
      : 0;

    const totalHeight = Math.max(
      140,
      padY * 2 +
        promptLines.length * promptLineHeight +
        (hasCode ? 16 + codeBoxHeight : 0)
    );

    canvas.width = Math.round(wrapperWidth * dpr);
    canvas.height = Math.round(totalHeight * dpr);
    canvas.style.width = wrapperWidth + "px";
    canvas.style.height = totalHeight + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, wrapperWidth, totalHeight);

    // Light Slate Card Backdrop
    ctx.fillStyle = "#F8FAFC";
    ctx.fillRect(0, 0, wrapperWidth, totalHeight);

    const watermarkText = `${p.name} • ${p.gmail} • D${district ? district.id : 1} Q${question.id}`;
    drawTiledWatermark(ctx, wrapperWidth, totalHeight, watermarkText, "rgba(79, 70, 229, 0.065)");

    // Prompt Lines
    ctx.font = `800 ${promptFontSize}px "Plus Jakarta Sans", "Segoe UI", sans-serif`;
    ctx.fillStyle = "#1E1B4B";
    ctx.textBaseline = "top";

    let cursorY = padY;
    promptLines.forEach((line) => {
      ctx.fillText(line, padX, cursorY);
      cursorY += promptLineHeight;
    });

    // Python Syntax-Highlighted IDE Box
    if (hasCode) {
      const boxX = padX;
      const boxY = cursorY + 14;
      const boxW = contentWidth;

      ctx.save();
      drawRoundedRect(ctx, boxX, boxY, boxW, codeBoxHeight, 14);
      ctx.fillStyle = "#0F172A";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#334155";
      ctx.stroke();

      // Code Header Strip
      ctx.fillStyle = "#1E293B";
      drawRoundedRect(ctx, boxX, boxY, boxW, codeHeaderH, 12);
      ctx.fill();

      // Traffic dots (Indigo, Gold, Teal)
      const dots = ["#E11D48", "#F59E0B", "#0D9488"];
      dots.forEach((c, idx) => {
        ctx.beginPath();
        ctx.arc(boxX + 16 + idx * 16, boxY + codeHeaderH / 2, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = c;
        ctx.fill();
      });

      ctx.font = '700 11px "JetBrains Mono", "Consolas", monospace';
      ctx.fillStyle = "#94A3B8";
      ctx.textBaseline = "middle";
      ctx.fillText("Python 3", boxX + 66, boxY + codeHeaderH / 2);

      drawTiledWatermark(ctx, wrapperWidth, totalHeight, watermarkText, "rgba(248, 250, 252, 0.045)");

      ctx.font = `${codeFontSize}px "JetBrains Mono", "Consolas", monospace`;
      ctx.textBaseline = "top";

      const lineNumWidth = 34;
      const codeStartX = boxX + lineNumWidth + 10;
      let codeY = boxY + codeHeaderH + codePadY;

      question.code.forEach((rawLine, lineIdx) => {
        ctx.fillStyle = "#475569";
        ctx.fillText(String(lineIdx + 1).padStart(2, " "), boxX + 10, codeY);

        let tokenX = codeStartX;
        const tokens = tokenizePythonLine(rawLine);
        for (const tok of tokens) {
          ctx.fillStyle = tok.color;
          ctx.fillText(tok.value, tokenX, codeY);
          tokenX += ctx.measureText(tok.value).width;
        }
        codeY += codeLineHeight;
      });

      ctx.restore();
    }
  }

  // -------------------- Event Bindings & Init --------------------
  function bindEvents() {
    // Page 1: Auth
    $("guest").addEventListener("click", () => completeLogin("Guest", "guest@local.invalid", "Practice", ""));
    dom.authForm.addEventListener("submit", handleAuthSubmit);

    // Page 2: Dashboard
    dom.signOutBtn.addEventListener("click", signOutStudent);
    dom.openSolutionsBtn.addEventListener("click", () => {
      const testedCount =
        state.profile && Array.isArray(state.profile.testedDistricts)
          ? state.profile.testedDistricts.filter(Boolean).length
          : 0;
      if (testedCount === 0) {
        showToast("Complete a district test round first to unlock Study Solutions!");
        return;
      }
      renderSolutionsArchive();
      showView("solutions");
    });
    dom.enterCityBtn.addEventListener("click", () => {
      renderCityMap();
      showView("city");
    });
    dom.dashQuickDojoBtn.addEventListener("click", () => {
      if (!state.profile) return;
      const activeIdx = Math.min(DISTRICTS.length - 1, state.profile.unlockedDistrict - 1);
      openDistrictDojo(activeIdx);
    });

    // Page 3: City Map
    dom.cityToDashBtn.addEventListener("click", () => {
      renderDashboard();
      showView("dashboard");
    });

    // Page 4: Dojo
    dom.dojoToCityBtn.addEventListener("click", () => {
      renderCityMap();
      showView("city");
    });
    dom.dojoToCipherBtn.addEventListener("click", openCipherGate);
    dom.drillCloseBtn.addEventListener("click", closeDrillModal);

    // Page 5: Cipher Gate
    dom.cipherToDojoBtn.addEventListener("click", () => {
      renderDojoPage();
      showView("dojo");
    });
    dom.cipherClearBtn.addEventListener("click", () => {
      state.cipherSlots.forEach((slotObj, i) => {
        if (slotObj) state.cipherTiles[slotObj.tileIdx].used = false;
        state.cipherSlots[i] = null;
      });
      renderCipherPage();
    });
    dom.cipherShuffleBtn.addEventListener("click", () => {
      const d = DISTRICTS[state.activeDistrictIdx];
      if (!d) return;
      const shuffled = shuffleArray(d.scrambled);
      state.cipherTiles = shuffled.map((ch) => ({ letter: ch, used: false }));
      state.cipherSlots = Array(d.keyword.length).fill(null);
      renderCipherPage();
    });
    dom.cipherUnlockBtn.addEventListener("click", () => {
      startDistrictQuiz(state.activeDistrictIdx);
    });

    // Page 6: Quiz Arena
    dom.backToCityBtn.addEventListener("click", () => {
      renderCityMap();
      showView("city");
    });
    dom.trickHintBtn.addEventListener("click", () => {
      state.hintVisible = !state.hintVisible;
      dom.trickHintBox.classList.toggle("hidden", !state.hintVisible);
    });
    dom.checkAnswerBtn.addEventListener("click", handleCheckAnswer);
    dom.feedbackContinueBtn.addEventListener("click", handleQuizContinue);

    dom.resumeQuizBtn.addEventListener("click", () => {
      state.isShielded = false;
      dom.appShell.classList.remove("is-blurred");
      dom.securityOverlay.classList.add("hidden");
      if (state.activeQuiz) {
        const d = DISTRICTS[state.activeDistrictIdx];
        const q = QUESTIONS[d.start + state.quizIdx];
        renderQuestionCanvas(q, d);
      }
    });

    // Page 7: Victory
    dom.victoryToDashBtn.addEventListener("click", () => {
      renderDashboard();
      showView("dashboard");
    });
    dom.victoryToCityBtn.addEventListener("click", () => {
      renderCityMap();
      showView("city");
    });
    dom.victoryReviewBtn.addEventListener("click", () => {
      renderSolutionsArchive();
      showView("solutions");
    });
    dom.victoryRetryBtn.addEventListener("click", () => {
      startDistrictQuiz(state.activeDistrictIdx);
    });
    dom.victoryNextBtn.addEventListener("click", () => {
      const res = state.lastVictoryResult;
      if (res && res.passed && res.districtIdx + 1 < DISTRICTS.length) {
        openDistrictDojo(res.districtIdx + 1);
      } else {
        renderCityMap();
        showView("city");
      }
    });

    // Solutions Archive
    dom.solutionsBackBtn.addEventListener("click", () => {
      renderDashboard();
      showView("dashboard");
    });
    dom.filterPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        state.solutionsFilter = pill.dataset.filter || "all";
        renderSolutionsArchive();
      });
    });

    // Re-render canvas cleanly on viewport resize while in Arena
    window.addEventListener("resize", () => {
      if (state.currentView === "quiz" && state.activeQuiz && !state.isShielded) {
        const d = DISTRICTS[state.activeDistrictIdx];
        const q = QUESTIONS[d.start + state.quizIdx];
        if (q) renderQuestionCanvas(q, d);
      }
    });
  }

  function init() {
    installSecurityGuards();
    bindEvents();

    // Auto-resume existing student session if present
    let activeEmail = "";
    try {
      activeEmail = normalizeGmail(localStorage.getItem(ACTIVE_EMAIL_KEY));
    } catch (_) {}

    if (activeEmail && (isValidGmail(activeEmail) || activeEmail === "guest@local.invalid")) {
      const profiles = loadAllProfiles();
      if (profiles[activeEmail]) {
        state.profile = sanitizeProfile(profiles[activeEmail]);
        renderDashboard();
        showView("dashboard");
        return;
      }
    }
    showView("auth");
  }

  init();
})();
