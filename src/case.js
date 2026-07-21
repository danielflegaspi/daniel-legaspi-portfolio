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

/* LOADER: same simple preloader as the homepage, hidden once fonts
   are ready. No hero canvas on these pages, so fonts alone gate it. */
function hideLoader() {
  const loader = document.getElementById("loader");
  if (!loader || loader.classList.contains("is-hidden")) return;
  loader.classList.add("is-hidden");
  setTimeout(() => loader.remove(), 700);
}
document.fonts.ready.then(hideLoader);
setTimeout(hideLoader, 4000);

if (!reduceMotion) {
  const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  window.lenis = lenis;
}

/* char splitter shared by the title reveal and the outline-trace
   hover. Spaces become non-breaking spaces inside their span so the
   inline-block boxes keep the word gap. */
function splitChars(el) {
  const text = el.textContent;
  el.textContent = "";
  for (const ch of text) {
    const span = document.createElement("span");
    span.className = "char";
    span.style.display = "inline-block";
    span.textContent = ch === " " ? "\u00a0" : ch;
    el.appendChild(span);
  }
  return [...el.querySelectorAll(".char")];
}

/* ------------------------------------------------------------------
   Outline-trace hover: a hard-edged circle follows the cursor;
   inside it the fill masks away and an outline copy shows through
   (see .trace-* in style.css).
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

  const state = { r: 0 };
  // lens scales with the type size so small links get a small circle
  const radius = () =>
    Math.min(170, Math.max(70, parseFloat(getComputedStyle(lines[0]).fontSize) * 1.2));
  const setPoint = (e) =>
    lines.forEach((line) => {
      const rect = line.getBoundingClientRect();
      line.style.setProperty("--trace-x", `${e.clientX - rect.left}px`);
      line.style.setProperty("--trace-y", `${e.clientY - rect.top}px`);
    });
  const setRadius = () =>
    lines.forEach((line) => line.style.setProperty("--trace-r", `${state.r}px`));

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
  const overGlyphs = (x, y) =>
    lines.some((line) =>
      glyphRects(line).some((r) => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom)
    );

  target.addEventListener("mouseenter", (e) => {
    setPoint(e);
    lines.forEach((l) => l.classList.add("is-tracing"));
    gsap.killTweensOf(state);
    const r = overGlyphs(e.clientX, e.clientY) ? radius() : 0;
    gsap.to(state, { r, duration: 0.4, ease: "power3.out", onUpdate: setRadius });
  });
  target.addEventListener("mousemove", (e) => {
    setPoint(e);
    const wantR = overGlyphs(e.clientX, e.clientY) ? radius() : 0;
    if (Math.abs(state.r - wantR) > 1) {
      gsap.killTweensOf(state);
      gsap.to(state, {
        r: wantR,
        duration: wantR ? 0.25 : 0.3,
        ease: wantR ? "power3.out" : "power3.in",
        onUpdate: setRadius,
      });
    }
  });
  target.addEventListener("mouseleave", () => {
    gsap.killTweensOf(state);
    gsap.to(state, {
      r: 0,
      duration: 0.3,
      ease: "power3.in",
      onUpdate: setRadius,
      onComplete: () => lines.forEach((l) => l.classList.remove("is-tracing")),
    });
  });
}

/* title tracks in on load, same letter treatment as the home hero */
const title = document.querySelector(".cs-title");
if (title && !reduceMotion) {
  const chars = [];
  title.querySelectorAll(".cs-title__line").forEach((line) => {
    chars.push(...splitChars(line));
    line.style.display = "block";
    line.style.overflow = "hidden";
  });
  document.fonts.ready.then(() => {
    gsap.fromTo(
      chars,
      { yPercent: 112 },
      { yPercent: 0, duration: 0.9, stagger: 0.035, ease: "power4.out", delay: 0.15 }
    );
  });
  initOutlineTrace(title, [...title.querySelectorAll(".cs-title__line")]);
}

/* sections rise in as they enter */
if (!reduceMotion) {
  gsap.utils.toArray(".cs-section, .cs-stats, .cs-takeaway, .cs-media").forEach((el) => {
    gsap.from(el, {
      y: 36,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
    });
  });
}

/* stat count-ups, same behavior as the home strip */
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
