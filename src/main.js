import "@fontsource-variable/mona-sans/wdth.css";
import "@fontsource/jetbrains-mono/400.css";
import "./style.css";

import { inject } from "@vercel/analytics";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

// Initialize Vercel Web Analytics
inject();

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
// The Work section stacks all 5 case-study cards at once (unlike the
// hero/pillars scenes, which only ever show one thing at a time), and
// on a phone-width viewport that stack is reliably taller than 100svh.
// A pinned, overflow:hidden stage can't grow to fit it, so it clips
// cards instead of revealing them. Below 700px it gets the same
// un-pinned, naturally-scrolling layout as prefers-reduced-motion.
const isMobile = window.matchMedia("(max-width: 700px)").matches;

/* ------------------------------------------------------------------
   LOADER: simple preloader, hidden once fonts and the hero's first
   frame are ready. Safety timeout so a slow connection never leaves
   it stuck on screen.
------------------------------------------------------------------- */
function hideLoader() {
  const loader = document.getElementById("loader");
  if (!loader || loader.classList.contains("is-hidden")) return;
  loader.classList.add("is-hidden");
  setTimeout(() => loader.remove(), 700);
}
setTimeout(hideLoader, 4000);

/* ------------------------------------------------------------------
   Lenis smooth scroll, driven by the GSAP ticker so ScrollTrigger
   and Lenis share one clock (no double-RAF drift).
------------------------------------------------------------------- */
if (!reduceMotion) {
  const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  window.lenis = lenis;

  // in-page anchors must go through Lenis or it lerps right back.
  // .hero__cta is excluded on desktop: #work is a pinned scroll-scrubbed
  // scene there, and its own top is the start of that scrub, before the
  // cards have revealed. It gets a computed landing target once the work
  // timeline exists (see WORK section below) instead of jumping to the
  // bare top. On mobile the section isn't pinned at all (see isMobile
  // above), so the plain jump-to-top is already correct.
  const anchorSelector = isMobile ? 'a[href^="#"]' : 'a[href^="#"]:not(.hero__cta)';
  document.querySelectorAll(anchorSelector).forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      lenis.scrollTo(a.getAttribute("href"), { offset: 0 });
    });
  });
}

/* ------------------------------------------------------------------
   Outline-trace hover: a hard-edged circle follows the cursor;
   inside it the fill masks away and an outline copy shows through
   (see .trace-* in style.css). Each line gets its original content
   wrapped in .trace-base plus a .trace-outline duplicate.
------------------------------------------------------------------- */
const canHover = window.matchMedia("(hover: hover)").matches;

function initOutlineTrace(target, lines) {
  if (reduceMotion || !canHover || !target || !lines.length) return;
  lines.forEach((line) => {
    line.classList.add("trace-line");
    const base = document.createElement("span");
    base.className = "trace-base";
    while (line.firstChild) base.appendChild(line.firstChild);
    line.appendChild(base);
    const outline = document.createElement("span");
    outline.className = "trace-outline";
    outline.setAttribute("aria-hidden", "true");
    outline.textContent = base.textContent;
    line.appendChild(outline);
  });

  // lens scales with the type size so small links get a small circle
  const radius = () =>
    Math.min(170, Math.max(70, parseFloat(getComputedStyle(lines[0]).fontSize) * 1.2));

  // Lines are block-level and often centered or short relative to
  // their box (the hero name, a narrow case-study title), so the box
  // itself is wider than the glyphs it contains. Without this check
  // the lens stays active over that empty space, and sitting at the
  // box edge it partially overlaps just the nearest letter; ordinary
  // mouse sensor noise then perturbs the mask on that one letter
  // every frame, reading as a shimmer on the trailing character.
  // getClientRects (not getBoundingClientRect) so multi-line content
  // (the finale paragraph) is checked per visual line, not against
  // one bounding box that unions every wrapped line's width; a short
  // line would otherwise inherit a longer line's hit-area.
  const glyphRects = (line) => {
    const base = line.querySelector(".trace-base") || line;
    const range = document.createRange();
    range.selectNodeContents(base);
    return [...range.getClientRects()];
  };
  const overGlyphs = (line, x, y) =>
    glyphRects(line).some((r) => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom);

  // Each line gets its own point/radius state rather than one shared
  // value broadcast to every line. A shared radius meant that as soon
  // as the cursor sat over any one line's glyphs, every other line in
  // the group (e.g. DANIEL and LEGASPI, or two wrapped finale lines)
  // popped its own outline duplicate open too, at whatever local point
  // the same absolute cursor position happened to map to in that
  // line's own box — reading as overlapping, duplicated outlines on
  // neighboring lines instead of one clean circle on the hovered line.
  const lineStates = lines.map((line) => ({ line, r: 0 }));

  const applyPoint = (state, e) => {
    const rect = state.line.getBoundingClientRect();
    state.line.style.setProperty("--trace-x", `${e.clientX - rect.left}px`);
    state.line.style.setProperty("--trace-y", `${e.clientY - rect.top}px`);
  };
  const applyRadius = (state) => state.line.style.setProperty("--trace-r", `${state.r}px`);
  const animateTo = (state, r, duration) => {
    gsap.killTweensOf(state);
    if (r) state.line.classList.add("is-tracing");
    gsap.to(state, {
      r,
      duration: duration ?? (r ? 0.25 : 0.3),
      ease: r ? "power3.out" : "power3.in",
      onUpdate: () => applyRadius(state),
      onComplete: () => {
        if (!r) state.line.classList.remove("is-tracing");
      },
    });
  };

  target.addEventListener("mouseenter", (e) => {
    lineStates.forEach((state) => {
      applyPoint(state, e);
      animateTo(state, overGlyphs(state.line, e.clientX, e.clientY) ? radius() : 0, 0.4);
    });
  });
  target.addEventListener("mousemove", (e) => {
    lineStates.forEach((state) => {
      applyPoint(state, e);
      const wantR = overGlyphs(state.line, e.clientX, e.clientY) ? radius() : 0;
      if (Math.abs(state.r - wantR) > 1) animateTo(state, wantR);
    });
  });
  target.addEventListener("mouseleave", () => {
    lineStates.forEach((state) => animateTo(state, 0));
  });
}

function splitWords(el) {
  const words = el.textContent.trim().split(/\s+/);
  el.textContent = "";
  words.forEach((w, i) => {
    const span = document.createElement("span");
    span.className = "word";
    span.textContent = w;
    el.appendChild(span);
    if (i < words.length - 1) el.appendChild(document.createTextNode(" "));
  });
  return el.querySelectorAll(".word");
}

/* ------------------------------------------------------------------
   Scroll-scrubbed canvas frame sequences (hero orbit + builder).
   Frames live in /frames/<name>/frame_XXXX.jpg, count in manifest.json.
------------------------------------------------------------------- */
async function createSequence(canvas, dir, trigger) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  const sizeCanvas = () => {
    canvas.width = canvas.clientWidth * dpr;
    canvas.height = canvas.clientHeight * dpr;
  };
  sizeCanvas();

  const drawCover = (img) => {
    if (!img) return;
    const cw = canvas.width;
    const ch = canvas.height;
    const ir = img.width / img.height;
    const cr = cw / ch;
    let dw, dh;
    if (ir > cr) {
      dh = ch;
      dw = ch * ir;
    } else {
      dw = cw;
      dh = cw / ir;
    }
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
  };

  let count = 0;
  try {
    const res = await fetch(`${dir}/manifest.json`);
    if (res.ok) count = (await res.json()).count;
  } catch {
    /* no frames: canvas stays ink-black, layout still works */
  }
  if (!count) return;

  const pad = (n) => String(n).padStart(4, "0");
  const src = (i) => `${dir}/frame_${pad(i + 1)}.jpg`;
  const images = new Array(count).fill(null);
  const seq = { frame: 0 };
  let lastDrawn = -1;

  const render = () => {
    // nearest loaded frame at or below target, so scrubbing never blanks
    let idx = Math.round(seq.frame);
    while (idx > 0 && !images[idx]) idx--;
    if (images[idx] && idx !== lastDrawn) {
      drawCover(images[idx]);
      lastDrawn = idx;
    }
  };

  const load = (i) =>
    new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        images[i] = img;
        resolve(img);
      };
      img.onerror = resolve;
      img.src = src(i);
    });

  await load(0);
  render();

  // Load the rest: coarse pass first (every 8th) so early scrubs have
  // keyframes everywhere, then fill in the gaps.
  (async () => {
    const order = [];
    for (let step of [8, 4, 2, 1]) {
      for (let i = 0; i < count; i += step) {
        if (!order.includes(i)) order.push(i);
      }
    }
    const POOL = 6;
    let cursor = 0;
    await Promise.all(
      Array.from({ length: POOL }, async () => {
        while (cursor < order.length) {
          const i = order[cursor++];
          if (!images[i]) await load(i);
        }
      })
    );
    lastDrawn = -1;
    render();
  })();

  if (reduceMotion) {
    // static mid-sequence frame, no scrub
    load(Math.floor(count / 2)).then((img) => drawCover(img));
    return;
  }

  gsap.to(seq, {
    frame: count - 1,
    ease: "none",
    scrollTrigger: {
      trigger,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.35,
    },
    onUpdate: render,
  });

  window.addEventListener("resize", () => {
    sizeCanvas();
    lastDrawn = -1;
    render();
  });
}

// Hero is above the fold: init immediately. The other two sequences
// are ~10-12MB each; starting all three downloads at once on load
// would compete with the hero for bandwidth and hurt LCP. Defer them
// until their section is about one viewport away from scrolling in.
const heroReady = createSequence(document.querySelector(".hero__canvas"), "/frames/orbit", ".hero");
Promise.all([document.fonts.ready, heroReady]).then(hideLoader);

function lazyInitSequence(canvasSelector, dir, trigger) {
  const canvas = document.querySelector(canvasSelector);
  if (!canvas) return;
  ScrollTrigger.create({
    trigger,
    start: "top bottom+=600",
    once: true,
    onEnter: () => createSequence(canvas, dir, trigger),
  });
}
lazyInitSequence(".pillars__canvas", "/frames/builder", ".pillars");
lazyInitSequence(".work__canvas", "/frames/closer", ".work");

/* ------------------------------------------------------------------
   HERO: the name fades in with the start of the orbit, line by
   line, then the subtitle follows. All scrubbed. A plain fade (no
   per-letter slide) keeps the base text stationary from the first
   visible frame, so it lines up with the outline-trace duplicate,
   which is always rendered in its final resting position.
------------------------------------------------------------------- */
if (!reduceMotion) {
  const lines = [...document.querySelectorAll("[data-split]")];

  const heroTl = gsap.timeline({
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "40% bottom",
      scrub: 0.5,
    },
  });

  heroTl.fromTo(
    lines,
    { opacity: 0 },
    { opacity: 1, duration: 1, stagger: 0.4, ease: "none" },
    0
  );
  heroTl.fromTo(
    ".hero__sub, .hero__cta",
    { opacity: 0, y: 24 },
    { opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: "none" },
    1.1
  );

  initOutlineTrace(document.querySelector(".hero__title"), lines);
}

/* ------------------------------------------------------------------
   HERO SCROLL HINT: thin progress track at the base of the hero,
   filled in step with the orbit scrub (same top top / bottom bottom
   range as its canvas sequence). Skipped under reduced motion, where
   the hero collapses to a single static viewport with no scrub
   runway to report progress against (see CSS reduced-motion block).
------------------------------------------------------------------- */
const scrollHint = document.querySelector(".hero__scrollhint");
if (scrollHint && !reduceMotion) {
  const fill = scrollHint.querySelector(".hero__scrollhint-fill");
  ScrollTrigger.create({
    trigger: ".hero",
    start: "top top",
    end: "bottom bottom",
    scrub: true,
    onUpdate: (self) => {
      fill.style.setProperty("--scroll-progress", self.progress);
      if (self.progress > 0.03) scrollHint.classList.add("is-scrolled");
    },
  });
}

/* ------------------------------------------------------------------
   STATS: count up once when the strip enters
------------------------------------------------------------------- */
document.querySelectorAll(".stat__num").forEach((el) => {
  const target = Number(el.dataset.count);
  const prefix = el.dataset.prefix || "";
  const suffix = el.dataset.suffix || "";
  // preserve whatever decimal precision the markup declares (5.5 stays
  // 5.5 through the count-up instead of rounding to 6 at the end)
  const decimals = (el.dataset.count.split(".")[1] || "").length;
  const obj = { v: 0 };
  const print = () => (el.textContent = `${prefix}${obj.v.toFixed(decimals)}${suffix}`);

  if (reduceMotion) {
    obj.v = target;
    print();
    return;
  }
  print();
  gsap.to(obj, {
    v: target,
    duration: 1.6,
    ease: "power2.out",
    onUpdate: print,
    scrollTrigger: { trigger: el, start: "top 85%", once: true },
  });
});

/* ------------------------------------------------------------------
   PILLARS: pinned over the scrubbed builder sequence; each pillar
   rises into center focus one at a time, previous falls back.
------------------------------------------------------------------- */
const pillars = gsap.utils.toArray(".pillar");
if (!reduceMotion && pillars.length) {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".pillars",
      start: "top top",
      end: "bottom bottom",
      scrub: 0.5,
    },
  });
  // title-card cycle: each pillar fades in, holds center stage alone,
  // then fades out before the next one enters - except the last,
  // which stays put instead of exiting since nothing follows it
  pillars.forEach((p, i) => {
    const isLast = i === pillars.length - 1;
    tl.fromTo(
      p,
      { opacity: 0, y: 56 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "none",
        onStart: () => p.classList.add("is-active"),
        onReverseComplete: () => p.classList.remove("is-active"),
      },
      i === 0 ? 0.25 : "+=0.2"
    );
    if (!isLast) {
      tl.to(
        p,
        {
          opacity: 0,
          y: -56,
          duration: 1,
          ease: "none",
          onComplete: () => p.classList.remove("is-active"),
          onReverseComplete: () => p.classList.add("is-active"),
        },
        "+=1.3"
      );
    }
  });
  // brief tail so the last pillar holds before the stage unpins
  tl.to({}, { duration: 0.3 });
} else {
  pillars.forEach((p) => p.classList.add("is-active"));
}

/* ------------------------------------------------------------------
   WORK: pinned over the scrubbed closer walk; the heading tracks in
   first, then the case cards land one after another. Desktop/tablet
   only (see isMobile above) - on mobile the 5-card stack is taller
   than one screen, so it gets a plain, un-pinned, naturally-scrolling
   layout instead (same CSS path as prefers-reduced-motion).
------------------------------------------------------------------- */
if (!reduceMotion && !isMobile) {
  const workStageEl = document.querySelector(".work__stage");
  const workInnerEl = document.querySelector(".work__inner");

  const workTl = gsap.timeline({
    scrollTrigger: {
      trigger: ".work",
      start: "top top",
      end: "bottom bottom",
      scrub: 0.5,
      invalidateOnRefresh: true,
    },
  });
  workTl.fromTo(
    ".work__reveal",
    { yPercent: 110 },
    { yPercent: 0, duration: 0.8, ease: "none" },
    0.15
  );
  let lastCardEnd = 0;
  gsap.utils.toArray(".card").forEach((card, i) => {
    const start = 1.1 + i * 0.55;
    const duration = 0.7;
    workTl.fromTo(
      card,
      { y: 72, opacity: 0 },
      { y: 0, opacity: 1, duration, ease: "none" },
      start
    );
    lastCardEnd = Math.max(lastCardEnd, start + duration);
  });

  // The heading + 2-row card grid can be taller than one viewport at
  // common desktop window heights (the stage stays pinned and
  // overflow:hidden, centered via flex). Rather than clipping
  // whatever spills past the bottom edge, pan the whole stack up
  // just enough to bring it fully into view as the scrub continues,
  // ending with a little clearance above the stage's bottom edge. A
  // no-op (0) when everything already fits. The stage's top padding
  // (nav clearance) offsets the flex-centered rest position, so it
  // has to factor into how far "flush with the bottom" actually is -
  // clientHeight/offsetHeight alone assume symmetric padding.
  const bottomClearance = 24;
  const panDuration = 0.5;
  workTl.to(
    workInnerEl,
    {
      y: () => {
        const stageStyle = getComputedStyle(workStageEl);
        const padTop = parseFloat(stageStyle.paddingTop) || 0;
        const padBottom = parseFloat(stageStyle.paddingBottom) || 0;
        const overshoot =
          (workStageEl.clientHeight - workInnerEl.offsetHeight + (padBottom - padTop)) / 2;
        return Math.min(0, overshoot - bottomClearance);
      },
      duration: panDuration,
      ease: "none",
    },
    lastCardEnd
  );
  // small idle cushion so the CTA below can land with room to spare
  // before the section releases, same as the original hold buffer
  workTl.to({}, { duration: 0.2 });

  // "View my work" jumps past the scrub-in, landing just after the
  // last card has fully revealed and the stack has finished panning
  // into view, not at the section's bare top where nothing is
  // visible yet (or mid-pan with the last card half-clipped).
  const heroCta = document.querySelector(".hero__cta");
  if (heroCta) {
    heroCta.addEventListener("click", (e) => {
      e.preventDefault();
      const st = workTl.scrollTrigger;
      const landAt = lastCardEnd + panDuration + 0.05;
      const target = st.start + (landAt / workTl.duration()) * (st.end - st.start);
      window.lenis.scrollTo(target, { offset: 0 });
    });
  }
}

const workReveal = document.querySelector(".work__reveal");
if (workReveal) {
  initOutlineTrace(document.querySelector(".work__heading"), [workReveal]);
}

/* ------------------------------------------------------------------
   FINALE: copy resolves word by word on scroll
------------------------------------------------------------------- */
const finaleCopy = document.querySelector("[data-split-words]");
if (finaleCopy) {
  const words = splitWords(finaleCopy);
  if (!reduceMotion) {
    gsap.to(words, {
      opacity: 1,
      stagger: 0.06,
      ease: "none",
      scrollTrigger: {
        trigger: ".finale",
        start: "top 75%",
        end: "top 30%",
        scrub: 0.4,
      },
    });
    initOutlineTrace(finaleCopy, [finaleCopy]);
  } else {
    gsap.set(words, { opacity: 1 });
  }
}
