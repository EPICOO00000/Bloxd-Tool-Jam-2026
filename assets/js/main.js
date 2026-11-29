/* ============================================================
   BLOXD TOOL JAM 2026 — interactions
   ============================================================ */
"use strict";

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const IS_TOUCH = window.matchMedia("(hover: none), (pointer: coarse)").matches;

/* ---------------- Footer year ---------------- */
$("#year").textContent = new Date().getFullYear();

/* ---------------- Header: scroll state + progress bar ---------------- */
const header = $("#siteHeader");
const scrollbar = $("#scrollbar");
const doc = document.documentElement;

function onScroll() {
  const y = window.scrollY || doc.scrollTop;
  header.classList.toggle("scrolled", y > 40);
  const max = doc.scrollHeight - doc.clientHeight;
  scrollbar.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
  spyNav(y);
}

/* ---------------- Scroll-spy for nav links ---------------- */
const spyTargets = $$("[data-spy]").map((a) => ({
  link: a,
  section: document.getElementById(a.dataset.spy),
}));

function spyNav(y) {
  let current = null;
  for (const { section } of spyTargets) {
    if (!section) continue;
    if (section.offsetTop - 120 <= y) current = section.id;
  }
  for (const { link, section } of spyTargets) {
    link.classList.toggle("active", !!section && section.id === current);
  }
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------------- Mobile menu ---------------- */
const hamburger = $("#hamburger");
const mobileMenu = $("#mobileMenu");

function closeMobileMenu() {
  mobileMenu.hidden = true;
  hamburger.setAttribute("aria-expanded", "false");
}
hamburger.addEventListener("click", () => {
  const open = hamburger.getAttribute("aria-expanded") === "true";
  hamburger.setAttribute("aria-expanded", String(!open));
  mobileMenu.hidden = open;
});
$$("a", mobileMenu).forEach((a) => a.addEventListener("click", closeMobileMenu));
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMobileMenu();
});

/* ---------------- Countdown to Jan 1, 2027 ---------------- */
const DEADLINE = new Date(2027, 0, 1, 0, 0, 0); // local time
const cd = {
  days: $("#cd-days"),
  hours: $("#cd-hours"),
  mins: $("#cd-mins"),
  secs: $("#cd-secs"),
};
const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

function tickCountdown() {
  let delta = Math.floor((DEADLINE - Date.now()) / 1000);
  if (delta <= 0) {
    cd.days.textContent = "00";
    cd.hours.textContent = "00";
    cd.mins.textContent = "00";
    cd.secs.textContent = "00";
    const label = $(".countdown-label");
    if (label) label.textContent = "Submissions closed — see you at the showcase";
    return;
  }
  const days = Math.floor(delta / 86400); delta -= days * 86400;
  const hours = Math.floor(delta / 3600); delta -= hours * 3600;
  const mins = Math.floor(delta / 60); delta -= mins * 60;
  cd.days.textContent = pad(days);
  cd.hours.textContent = pad(hours);
  cd.mins.textContent = pad(mins);
  cd.secs.textContent = pad(delta);
}
setInterval(tickCountdown, 1000);
tickCountdown();

/* ---------------- Reveal on scroll ---------------- */
const revealEls = $$(".reveal");
if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("in"));
}

/* ---------------- FAQ accordion (rendered from data) ---------------- */
const FAQ = [
  {
    q: "Is there a theme?",
    a: "<strong>No.</strong> The blank canvas is deliberate. Survival maps need economy tools, PvP crews need stat trackers, builders need editors and converters. The best theme is the thing you personally wish existed — build that.",
  },
  {
    q: "Is it free?",
    a: "<strong>Yes, completely.</strong> No entry fee, no ticket, no premium tier, no “supporter” badge. If you have the idea and the honesty to build it yourself, you’re in.",
  },
  {
    q: "Is there a prize?",
    a: "<strong>No prize.</strong> Not coins, not cosmetics, not a winner role. What you get instead: a finished tool you’re allowed to say “I built this” about, real feedback from people who actually play Bloxd, and a showcase slot the whole community sees.",
  },
  {
    q: "Can I use AI to help me build?",
    a: "<strong>Yes — as a tool, never as a ghostwriter.</strong> Learning docs, Rubber-ducking bugs, reviewing your own code, generating boilerplate you then read and own, test ideas, refactoring help: all fine. Pasting the whole problem in and committing what comes out without understanding it: that’s vibe coding, and it’s the one thing this jam won’t tolerate. If you can’t explain your tool, it doesn’t ship.",
  },
  {
    q: "What counts as a “tool”?",
    a: "Anything that makes Bloxd better for other people: map editors, mod packs, overlays and HUDs, asset pipelines, wikis and documentation sites, Discord bots, server utilities, stat trackers, price checkers, performance tools, accessibility helpers, utility websites — code or carefully curated content both count. If in doubt, DM epicoo00000 and we’ll tell you straight.",
  },
  {
    q: "Who can join? Solo? Teams?",
    a: "<strong>Anyone.</strong> Solo builders, duos, whole guilds — all welcome. Experience level doesn’t matter; being able to explain your work does. First-time builders are genuinely encouraged — that’s what a jam is for.",
  },
  {
    q: "How do I submit?",
    a: "When you’re ready, <strong>DM epicoo00000 on Discord before 2027-01-01</strong> — all the info means:<br>① a link to the tool (repo, download or live URL),<br>② what it is and what it does, in a sentence or two,<br>③ screenshots or a short clip,<br>④ a “how it works” note — the Explain Test,<br>⑤ team members and how you’d like credited.<br>If the DM doesn’t go through, join the Bloxd Discord first and try again. Late entries are welcome — there’s no prize to miss — but the countdown is real.",
  },
  {
    q: "Is this official — are you Bloxdio?",
    a: "<strong>No.</strong> The Bloxd Tool Jam is community-run by Bloxd players, for Bloxd players. We are not affiliated with, endorsed by, or sponsored by Bloxdio. Bloxd itself belongs to its creators — we just like building for it.",
  },
];

const faqList = $("#faqList");
FAQ.forEach((item, i) => {
  const id = `faq-panel-${i}`;
  const btnId = `faq-button-${i}`;
  const wrapper = document.createElement("div");
  wrapper.className = "faq-item" + (i === 0 ? " open" : "");
  wrapper.innerHTML = `
    <button class="faq-q" id="${btnId}" aria-expanded="${i === 0 ? "true" : "false"}" aria-controls="${id}">
      <span>${item.q}</span>
      <span class="faq-chev" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
      </span>
    </button>
    <div class="faq-a" id="${id}" role="region" aria-labelledby="${btnId}">
      <div class="faq-a-inner">${item.a}</div>
    </div>`;
  faqList.appendChild(wrapper);
});

function setFaqHeights() {
  $$(".faq-item").forEach((item) => {
    const panel = $(".faq-a", item);
    panel.style.maxHeight = item.classList.contains("open")
      ? panel.scrollHeight + "px"
      : "0px";
  });
}
$$(".faq-item").forEach((item) => {
  $(".faq-q", item).addEventListener("click", () => {
    $$(".faq-item.open").forEach((openItem) => {
      if (openItem !== item) {
        openItem.classList.remove("open");
        $(".faq-q", openItem).setAttribute("aria-expanded", "false");
      }
    });
    item.classList.toggle("open");
    $(".faq-q", item).setAttribute(
      "aria-expanded",
      String(item.classList.contains("open"))
    );
    setFaqHeights();
  });
});
window.addEventListener("resize", setFaqHeights);
setFaqHeights();

/* ---------------- Rule cards: subtle 3D tilt ---------------- */
if (!IS_TOUCH && !prefersReducedMotion) {
  $$(".tilt").forEach((card) => {
    let raf = null;
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        card.style.transform = `perspective(900px) rotateY(${px * 7}deg) rotateX(${-py * 7}deg) translateY(-4px)`;
      });
    });
    card.addEventListener("mouseleave", () => {
      if (raf) cancelAnimationFrame(raf);
      card.style.transform = "";
    });
  });
}

/* ---------------- Ticker: duplicate content for a seamless loop ---------------- */
const tickerTrack = $("#tickerTrack");
if (tickerTrack) {
  tickerTrack.innerHTML += tickerTrack.innerHTML;
}

/* ---------------- Toast ---------------- */
const toast = $("#toast");
let toastTimer = null;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3400);
}

/* ---------------- Share / copy helpers ---------------- */
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.cssText = "position:fixed;opacity:0;top:0;left:0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      return true;
    } catch {
      return false;
    }
  }
}

const JAM_RULES_TEXT = [
  "Bloxd Tool Jam 2026",
  "— A community-run tool jam for bloxd.io. Not affiliated with Bloxdio.",
  "— No theme. Free entry. No prize.",
  "— Deadline: DM epicoo00000 on Discord before Jan 1, 2027, with all the info (link, screenshots, how it works).",
  "— NO VIBE CODING. AI is allowed as a tool (learning, review, boilerplate you own),",
  "  never as a ghostwriter. If you can't explain your tool, it doesn't ship.",
].join("\n");

const shareBtn = $("#shareBtn");
if (shareBtn) {
  shareBtn.addEventListener("click", async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: "Bloxd Tool Jam 2026", text: "Build tools, not vibe code — Bloxd Tool Jam 2026", url });
        return;
      } catch {
        /* user cancelled or unsupported — fall back to clipboard */
      }
    }
    showToast((await copyText(url)) ? "Link copied — spread the jam." : "Couldn't copy the link, sorry.");
  });
}

const copyRulesBtn = $("#copyRulesBtn");
if (copyRulesBtn) {
  copyRulesBtn.addEventListener("click", async () => {
    showToast((await copyText(JAM_RULES_TEXT)) ? "Rules copied as text." : "Couldn't copy the rules, sorry.");
  });
}

/* ============================================================
   PIXEL PETAL + LEAF ENGINE
   Pixel-art leaves and cosmos petals fall from the top.
   The cursor pushes the wind; clicking bursts a shower.
   ============================================================ */
const canvas = $("#fx");
const ctx = canvas.getContext("2d");

const PALETTE = {
  leafLight: "#86d95e",
  leafMid: "#4e9e4f",
  leafDark: "#2f6b3a",
  stem: "#4a2f17",
  pink: "#f08bb0",
  pinkCore: "#ffd3e2",
  white: "#f3efe2",
  amber: "#f2b544",
};

/* 5×5 pixel leaf maps. '.' = transparent */
const LEAF_MAPS = [
  ["..l..", ".lll.", "llMll", ".lMl.", "..s.."],
  [".l.l.", ".lll.", "llMll", ".lll.", "..s.."],
  ["..d..", ".ddd.", "ddMdd", ".dMd.", "..s.."],
];
const LEAF_COLORS = { l: PALETTE.leafLight, d: PALETTE.leafMid, M: PALETTE.leafDark, s: PALETTE.stem };

let W = 0, H = 0, dpr = 1;
let particles = [];
let wind = 0;         // global horizontal wind, pushed by the cursor
let lastFrame = performance.now();
let running = true;

function resizeCanvas() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  W = window.innerWidth;
  H = window.innerHeight;
  canvas.width = Math.floor(W * dpr);
  canvas.height = Math.floor(H * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.imageSmoothingEnabled = false;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function rand(min, max) { return min + Math.random() * (max - min); }
function pick(arr) { return arr[(Math.random() * arr.length) | 0]; }

function spawnParticle(fromTop = true, burstX = 0, burstY = 0) {
  const kindRoll = Math.random();
  const kind = kindRoll < 0.62 ? "leaf" : kindRoll < 0.9 ? "petal" : "daisy";
  const size = kind === "leaf" ? rand(2.4, 4.6) : rand(2.6, 4.2); // pixel unit px
  const p = {
    kind,
    unit: size,
    x: fromTop ? rand(-30, W + 30) : burstX,
    y: fromTop ? rand(-H * 0.25, -20) : burstY,
    vx: fromTop ? rand(-12, 12) : rand(-150, 150),
    vy: fromTop ? rand(26, 58) : rand(-120, 60),
    swayAmp: rand(18, 46),
    swayFreq: rand(0.5, 1.15),
    phase: rand(0, Math.PI * 2),
    rot: rand(0, Math.PI * 2),
    rotSpeed: rand(-1.4, 1.4),
    map: pick(LEAF_MAPS),
    petal: pick([PALETTE.pink, PALETTE.white, PALETTE.amber]),
    age: 0,
    life: rand(16, 26),
    burst: !fromTop,
  };
  particles.push(p);
}

function burst(x, y, count = 16) {
  for (let i = 0; i < count; i++) spawnParticle(false, x, y);
}

function targetCount() {
  return Math.round(Math.min(84, Math.max(34, (W * H) / 26000)));
}

function drawLeaf(p) {
  const u = p.unit;
  const map = p.map;
  for (let row = 0; row < map.length; row++) {
    const line = map[row];
    for (let col = 0; col < line.length; col++) {
      const ch = line[col];
      if (ch === ".") continue;
      ctx.fillStyle = LEAF_COLORS[ch] || PALETTE.leafMid;
      ctx.fillRect((col - 2) * u, (row - 2) * u, u, u);
    }
  }
}

function drawPetal(p) {
  const u = p.unit;
  ctx.fillStyle = p.petal;
  // 4 pixel petals around a core — reads as a cosmos at small sizes
  ctx.fillRect(-0.5 * u, -1.6 * u, u, u);
  ctx.fillRect(-0.5 * u, 0.6 * u, u, u);
  ctx.fillRect(-1.6 * u, -0.5 * u, u, u);
  ctx.fillRect(0.6 * u, -0.5 * u, u, u);
  ctx.fillStyle = p.petal === PALETTE.amber ? "#fff2c9" : PALETTE.pinkCore;
  ctx.fillRect(-0.5 * u, -0.5 * u, u, u);
}

function drawDaisy(p) {
  const u = p.unit * 0.85;
  ctx.fillStyle = PALETTE.white;
  ctx.fillRect(-0.5 * u, -2 * u, u, u);
  ctx.fillRect(-0.5 * u, u, u, u);
  ctx.fillRect(-2 * u, -0.5 * u, u, u);
  ctx.fillRect(u, -0.5 * u, u, u);
  ctx.fillStyle = PALETTE.amber;
  ctx.fillRect(-0.5 * u, -0.5 * u, u, u);
}

function step(dt, now) {
  ctx.clearRect(0, 0, W, H);

  // keep population topped up
  const want = targetCount();
  if (particles.length < want && Math.random() < 0.35) spawnParticle(true);

  // ease the wind back toward calm
  wind *= 0.94;

  const t = now / 1000;
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.age += dt;

    if (p.burst) {
      p.vy += 210 * dt; // gravity for burst petals
      p.vx *= 0.985;
      p.swayAmp = 8;
    } else {
      p.vx += Math.sin(t * p.swayFreq * 2 + p.phase) * 9 * dt;
    }

    p.x += (p.vx + wind) * dt + Math.sin(t * p.swayFreq + p.phase) * p.swayAmp * dt;
    p.y += p.vy * dt;
    p.rot += p.rotSpeed * dt;

    if (p.y > H + 40 || p.x < -60 || p.x > W + 60 || p.age > p.life) {
      particles.splice(i, 1);
      continue;
    }

    const fadeIn = Math.min(1, p.age / 0.8);
    const fadeOut = Math.min(1, (p.life - p.age) / 1.5);
    ctx.globalAlpha = 0.92 * Math.min(fadeIn, fadeOut);

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot + (p.kind !== "leaf" ? Math.sin(t * 3 + p.phase) * 0.5 : 0));
    if (p.kind === "leaf") drawLeaf(p);
    else if (p.kind === "petal") drawPetal(p);
    else drawDaisy(p);
    ctx.restore();
    ctx.globalAlpha = 1;
  }
}

function frame(now) {
  if (!running) return;
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  step(dt, now);
  requestAnimationFrame(frame);
}

if (!prefersReducedMotion) {
  // seed an initial fall so the page never starts empty
  for (let i = 0; i < targetCount(); i++) {
    spawnParticle(true);
    particles[particles.length - 1].y = rand(-H, H * 0.6); // pre-scatter
    particles[particles.length - 1].age = rand(0, 4);
  }
  requestAnimationFrame(frame);

  // cursor wind
  let lastMouseX = null;
  window.addEventListener("mousemove", (e) => {
    if (lastMouseX !== null) {
      wind += (e.clientX - lastMouseX) * 0.55;
      wind = Math.max(-260, Math.min(260, wind));
    }
    lastMouseX = e.clientX;
  }, { passive: true });

  // click / tap bursts
  window.addEventListener("pointerdown", (e) => {
    burst(e.clientX, e.clientY, e.pointerType === "touch" ? 12 : 17);
  }, { passive: true });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      running = false;
    } else {
      running = true;
      lastFrame = performance.now();
      requestAnimationFrame(frame);
    }
  });
} else {
  // static, calm sprinkle for reduced motion
  for (let i = 0; i < 24; i++) spawnParticle(true);
  particles.forEach((p) => { p.y = rand(0, H); });
  step(0.016, performance.now());
}

/* ---------------- Lucky grass block ---------------- */
const cubeScene = $("#cubeScene");
if (cubeScene) {
  cubeScene.addEventListener("click", () => {
    const rect = cubeScene.getBoundingClientRect();
    burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 22);
    showToast("Lucky block found. No prize though — you know the rules.");
  });
}
