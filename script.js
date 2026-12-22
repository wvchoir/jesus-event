/* ==========================================================
   JESUS 특별 이벤트 랜딩페이지 — script.js
   ▼▼▼ 자주 바꾸는 값은 여기(CONFIG)만 수정하세요 ▼▼▼
   ========================================================== */
const CONFIG = {
  // 구글폼 신청서 주소 — 폼을 만든 뒤 아래 따옴표 안에 붙여넣으세요.
  // 예) "https://forms.gle/xxxxxxxxxxxx"
  formUrl: "https://forms.gle/d7T58Lt5fQEddvRX7",

  // 포스터 이미지 경로 (images 폴더 안의 파일)
  posterPath: "images/poster.jpg",

  // 유튜브 영상 (Shorts, 세로 9:16)
  videoId: "iAytY9vSdFY",
  videoWatchUrl: "https://youtube.com/shorts/iAytY9vSdFY?feature=share", // 재생이 안 될 때 이동할 원본 주소

  // 응모 기간 (한국 시간 KST, +09:00 고정 — 방문자의 기기 시간대와 관계없이 한국 시간 기준)
  // ※ 화면에 보이는 날짜 문구(2026.12.22 ~ 12.29 등)는 index.html 에서 따로 수정합니다.
  // 응모 시작 시각: 비워 두면("") 접속 즉시 응모할 수 있습니다. 시작 전 잠금이 필요하면 예) "2026-12-22T00:00:00+09:00"
  applyStart: "",
  applyEnd:   "2026-12-29T23:59:59+09:00",

  // 기간 밖에서 버튼·카운트다운 영역에 표시되는 문구
  messageBefore: "12월 22일부터 응모하실 수 있습니다",
  messageClosed: "이벤트가 마감되었습니다",
};
/* ▲▲▲ 여기까지 ▲▲▲ ===================================== */

(function () {
  "use strict";

  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const startMs = CONFIG.applyStart ? Date.parse(CONFIG.applyStart) : -Infinity;   // 비어 있으면 접속 즉시 응모 가능
  const endMs = Date.parse(CONFIG.applyEnd);

  /* ---------- 포스터 경로 적용 ---------- */
  $$("[data-poster]").forEach((img) => { img.src = CONFIG.posterPath; });

  /* ---------- 안내 메시지(토스트) ---------- */
  let toastTimer;
  function notify(msg) {
    let t = $("#toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "toast";
      t.className = "toast";
      t.setAttribute("role", "status");
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-on"), 3200);
  }

  /* ---------- 신청 버튼 연결 ---------- */
  const applyButtons = $$("[data-apply]");
  const originalLabels = new Map(applyButtons.map((b) => [b, b.textContent]));

  // 응모 단계: "before"(시작 전) → "open"(응모 중) → "closed"(마감 후)
  let phase = null;

  // 응모 중이 아니면 클릭을 막고, 구글폼 주소가 비어 있으면 안내만 표시
  applyButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      if (phase !== "open") { e.preventDefault(); return; }
      if (!CONFIG.formUrl) { e.preventDefault(); notify("이벤트 신청서 링크가 아직 등록되지 않았습니다."); }
    });
  });
  if (!CONFIG.formUrl) console.warn("[JESUS 이벤트] script.js 상단 CONFIG.formUrl 에 구글폼 주소를 입력해 주세요.");

  const cdLabel = $(".countdown__label");
  const cdGrid = $("#countdown-grid");
  const cdMsg = $("#countdown-closed");

  function setPhase(next) {
    if (next === phase) return;
    phase = next;
    const root = document.documentElement;
    root.classList.toggle("is-before", phase === "before");
    root.classList.toggle("is-closed", phase === "closed");

    const open = phase === "open";
    cdLabel.hidden = !open;
    cdGrid.hidden = !open;
    cdMsg.hidden = open;
    if (!open) cdMsg.textContent = phase === "before" ? CONFIG.messageBefore : CONFIG.messageClosed;

    applyButtons.forEach((btn) => {
      if (open) {
        btn.removeAttribute("aria-disabled");
        btn.textContent = originalLabels.get(btn);
        btn.tabIndex = 0; // 하단 고정 버튼의 탭 이동 여부는 updateSticky 가 다시 정합니다
        if (CONFIG.formUrl) {
          btn.href = CONFIG.formUrl;
          btn.target = "_blank";
          btn.rel = "noopener noreferrer";
        }
      } else {
        btn.setAttribute("aria-disabled", "true");
        btn.removeAttribute("href");
        btn.removeAttribute("target");
        btn.tabIndex = -1;
        btn.textContent = phase === "before" ? CONFIG.messageBefore : CONFIG.messageClosed;
      }
    });
    updateSticky();
  }

  /* ---------- 응모 단계 판정 + 카운트다운 (한국 시간 기준 절대 시각 비교) ---------- */
  const cd = {
    days: $('[data-cd="days"]'), hours: $('[data-cd="hours"]'),
    minutes: $('[data-cd="minutes"]'), seconds: $('[data-cd="seconds"]'),
  };
  const pad = (n) => String(n).padStart(2, "0");

  function tick() {
    const now = Date.now();
    if (now >= endMs)   { setPhase("closed"); return false; }  // 마감 후: 타이머 종료
    if (now < startMs)  { setPhase("before"); return true; }   // 시작 전
    setPhase("open");
    const s = Math.floor((endMs - now) / 1000);
    cd.days.textContent    = pad(Math.floor(s / 86400));
    cd.hours.textContent   = pad(Math.floor((s % 86400) / 3600));
    cd.minutes.textContent = pad(Math.floor((s % 3600) / 60));
    cd.seconds.textContent = pad(s % 60);
    return true;
  }

  /* ---------- 모바일 하단 고정 버튼 표시 제어 ---------- */
  const sticky = $("#sticky-cta");
  const stickyBtn = $("a", sticky);
  const seen = { hero: true, final: false };
  function updateSticky() {
    // 히어로의 응모 버튼이나 하단 신청 영역이 화면에 보이면 숨김
    const show = !seen.hero && !seen.final;
    sticky.classList.toggle("is-visible", show);
    sticky.setAttribute("aria-hidden", String(!show));
    stickyBtn.tabIndex = show && phase === "open" ? 0 : -1;
  }
  if ("IntersectionObserver" in window) {
    const heroCta = $("[data-hero-cta]");
    const finalCta = $("[data-final-cta]");
    new IntersectionObserver(([e]) => { seen.hero = e.isIntersecting; updateSticky(); }).observe(heroCta);
    new IntersectionObserver(([e]) => { seen.final = e.isIntersecting; updateSticky(); }).observe(finalCta);
  }

  /* ---------- 스크롤 등장 애니메이션 ---------- */
  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-in"));
  }

  /* ---------- 유튜브 영상: 접속 즉시 자동 재생 (팝업 없음) ---------- */
  // 브라우저 정책상 자동 재생은 음소거 상태로만 가능합니다. 소리는 플레이어의 음소거 해제 버튼으로 켭니다.
  const player = $("#video-player");
  if (player) {
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${CONFIG.videoId}?autoplay=1&mute=1&loop=1&playlist=${CONFIG.videoId}&playsinline=1&rel=0&enablejsapi=1`;
    iframe.title = "사랑의 이야기 영상";
    iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    player.appendChild(iframe);

    // 소리 켜기: 브라우저는 사용자 동작 없이는 소리 있는 자동 재생을 막습니다.
    // 그래서 음소거로 먼저 재생하고, 방문자가 처음 터치·클릭·키 입력을 하는 순간 소리를 켭니다.
    const ytCmd = (func, args) => {
      try { iframe.contentWindow.postMessage(JSON.stringify({ event: "command", func, args: args || [] }), "*"); } catch (e) {}
    };
    const unmute = () => {
      ytCmd("unMute"); ytCmd("setVolume", [100]); ytCmd("playVideo");
      ["pointerdown", "touchstart", "keydown", "click"].forEach((t) => document.removeEventListener(t, unmute, true));
      const note = $(".player__note"); if (note) note.hidden = true;
    };
    ["pointerdown", "touchstart", "keydown", "click"].forEach((t) => document.addEventListener(t, unmute, true));
  }
  $$("[data-video-link]").forEach((a) => { a.href = CONFIG.videoWatchUrl; });

  /* ---------- 반 단체 사진: 카드를 누르면 아래에 표시 ---------- */
  const cView = $("#class-view");
  const cPhoto = $("#class-photo");
  const cCap = $("#class-cap");
  const cBtns = $$("[data-class-photo]");
  cBtns.forEach((btn) => btn.addEventListener("click", () => {
    if (btn.getAttribute("aria-expanded") === "true") return;   // 이미 선택된 반
    cBtns.forEach((b) => { b.setAttribute("aria-expanded", "false"); b.parentElement.classList.remove("is-active"); });
    btn.setAttribute("aria-expanded", "true");
    btn.parentElement.classList.add("is-active");
    cPhoto.src = btn.dataset.classPhoto;
    cPhoto.alt = `${btn.dataset.className} 단체 사진`;
    cCap.textContent = btn.dataset.className;
    const fig = cView.firstElementChild;       // 전환 애니메이션 다시 재생
    fig.style.animation = "none"; void fig.offsetWidth; fig.style.animation = "";
  }));

  /* ---------- 시작 ---------- */
  if (tick()) {
    const timer = setInterval(() => { if (!tick()) clearInterval(timer); }, 1000);
  }
})();
