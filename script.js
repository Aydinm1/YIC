const root = document.documentElement;
const body = document.body;
const tokens = Array.from(document.querySelectorAll(".idea-token"));
const seam = document.querySelector(".hidden-seam");

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const state = {
  targetScroll: 0,
  scroll: 0,
  targetMouseX: 0,
  targetMouseY: 0,
  mouseX: 0,
  mouseY: 0,
  seamProximity: 0,
  discovery: 0,
  time: 0,
};

const clamp = (value, min = 0, max = 1) => Math.min(Math.max(value, min), max);
const lerp = (from, to, amount) => from + (to - from) * amount;
const px = (value) => `${value.toFixed(2)}px`;
const pct = (value) => `${value.toFixed(2)}%`;
const vh = (value) => `${value.toFixed(2)}vh`;
const vw = (value) => `${value.toFixed(2)}vw`;
const deg = (value) => `${value.toFixed(2)}deg`;
const smoothstep = (edge0, edge1, value) => {
  const x = clamp((value - edge0) / (edge1 - edge0));
  return x * x * (3 - 2 * x);
};
const phase = (start, end, value = state.scroll) => smoothstep(start, end, value);

function setVar(name, value) {
  root.style.setProperty(name, String(value));
}

function updateScrollTarget() {
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  state.targetScroll = clamp(window.scrollY / maxScroll);
}

function updateMouseTarget(event) {
  state.targetMouseX = event.clientX / window.innerWidth - 0.5;
  state.targetMouseY = event.clientY / window.innerHeight - 0.5;

  if (!seam) {
    state.seamProximity = 0;
    return;
  }

  const rect = seam.getBoundingClientRect();
  const seamX = rect.left + rect.width * 0.5;
  const seamY = rect.top + rect.height * 0.5;
  const distance = Math.hypot(event.clientX - seamX, event.clientY - seamY);
  state.seamProximity = clamp(1 - distance / 220);
}

function tokenPresence(index, depth) {
  const stagger = index * 0.012;
  return phase(0.64 + stagger, 0.86 + stagger) * (0.42 + depth * 0.58);
}

function updateTokens() {
  const threshold = phase(0.64, 0.78);
  const whirl = phase(0.78, 0.92);
  const invitation = phase(0.9, 1);
  const hardLeft = phase(0.28, 0.46) * (1 - phase(0.5, 0.62));
  const dive = phase(0.4, 0.58) * (1 - phase(0.66, 0.78));
  const snapRight = phase(0.52, 0.7) * (1 - phase(0.76, 0.88));
  const leftReturn = phase(0.68, 0.82) * (1 - phase(0.88, 0.96));
  const rideX = -1.95 * hardLeft + 1.62 * snapRight - 0.74 * leftReturn;
  const rideY = 0.16 * hardLeft + 1.24 * dive - 0.38 * snapRight - 0.28 * leftReturn;

  tokens.forEach((token, index) => {
    const depth = Number(token.dataset.depth || 0.5);
    const targetX = Number(token.dataset.x || 50);
    const targetY = Number(token.dataset.y || 50);
    const pairPulse = Math.sin(state.time * (0.001 + index * 0.00003) + index * 1.7) * whirl;
    const mousePull = reduceMotion ? 0 : phase(0.62, 0.92) * (1 - depth) * 46;
    const parting = reduceMotion ? 0 : invitation * (index % 2 === 0 ? -1 : 1) * (22 + depth * 46);
    const orbitX = reduceMotion ? 0 : Math.cos(state.time * 0.00045 + index) * whirl * (10 + depth * 28);
    const orbitY = reduceMotion ? 0 : Math.sin(state.time * 0.00055 + index * 1.4) * whirl * (8 + depth * 18);
    const cursorX = state.mouseX * mousePull;
    const cursorY = state.mouseY * mousePull;
    const glow = 0.12 + threshold * 0.42 + whirl * 0.4 + Math.max(0, pairPulse) * 0.18;
    const x = ((targetX - 50) / 100) * window.innerWidth * threshold + rideX * (index % 2 === 0 ? 165 : -132);
    const y = ((targetY - 50) / 100) * window.innerHeight * threshold + rideY * 150 + (hardLeft - snapRight + leftReturn) * Math.sin(index) * 62;
    const z = -1300 + depth * 880 + threshold * 430 + whirl * 260 + dive * 260;
    const scale = 0.12 + threshold * (0.36 + depth * 0.72) + whirl * (0.18 + depth * 0.24);
    const rotate = threshold * 160 + whirl * 280 + rideX * 110 + dive * 50 + index * 11;

    token.style.opacity = tokenPresence(index, depth).toFixed(3);
    token.style.setProperty("--depth", depth.toString());
    token.style.transform = `translate3d(calc(-50% + ${px(x + parting + orbitX - cursorX)}), calc(-50% + ${px(y + orbitY - cursorY)}), ${px(z)}) rotate(${deg(rotate)}) scale(${scale.toFixed(3)})`;
    token.style.filter = `drop-shadow(0 0 ${12 + glow * 38}px color-mix(in srgb, var(--color), transparent ${Math.round(72 - glow * 30)}%))`;
  });
}

function updateSceneVariables() {
  const wrongness = phase(0.12, 0.3);
  const pageBreak = phase(0.3, 0.48);
  const hardLeft = phase(0.28, 0.46) * (1 - phase(0.5, 0.62));
  const dive = phase(0.4, 0.58) * (1 - phase(0.66, 0.78));
  const snapRight = phase(0.52, 0.7) * (1 - phase(0.76, 0.88));
  const leftReturn = phase(0.68, 0.82) * (1 - phase(0.88, 0.96));
  const turn = phase(0.48, 0.64);
  const threshold = phase(0.64, 0.78);
  const whirl = phase(0.78, 0.9);
  const invitation = phase(0.9, 1);
  const uneasyPulse = Math.sin(state.time * 0.0018) * wrongness;
  const rideX = -1.95 * hardLeft + 1.62 * snapRight - 0.74 * leftReturn;
  const rideY = 0.16 * hardLeft + 1.24 * dive - 0.38 * snapRight - 0.28 * leftReturn;
  const yaw = -42 * hardLeft + 36 * snapRight - 18 * leftReturn + invitation * 5;
  const pitch = 7 * pageBreak + 18 * dive - 7 * snapRight - 5 * threshold;
  const roll = -18 * hardLeft + 15 * snapRight - 8 * leftReturn;
  const rush = clamp(hardLeft * 0.42 + dive * 0.88 + snapRight * 0.52 + threshold * 0.18);
  const cta = invitation;
  const micro = phase(0.34, 0.6) * (1 - phase(0.72, 0.84) * 0.45);
  const constellation = phase(0.8, 0.94);
  const earlyGlint = phase(0.18, 0.36) * (1 - phase(0.58, 0.72)) * 0.82;
  const seamFound = state.discovery;
  const hiddenThreshold = phase(0.16, 0.34);
  const thresholdPeek = clamp(0.2 + seamFound * 0.42 + hiddenThreshold * 0.28);
  const thresholdOpen = clamp(0.16 + seamFound * 0.34 + phase(0.24, 0.54) * 0.5 + invitation * 0.18);
  const inhabitance = clamp(0.16 + seamFound * 0.28 + phase(0.18, 0.62) * 0.34 + phase(0.62, 0.9) * 0.28);
  const ecosystem = clamp(0.18 + seamFound * 0.68 + phase(0.36, 0.78) * 0.82);
  const habitatOpen = clamp(0.18 + seamFound * 0.42 + phase(0.12, 0.42) * 0.2 + threshold * 0.2);
  const creatureNotice = clamp(state.seamProximity * 0.8 + phase(0.18, 0.48) * 0.32 + Math.abs(state.mouseX) * 0.16);
  const creatureShy = clamp(state.seamProximity * 0.9 + state.mouseX * -0.16 + phase(0.2, 0.42) * 0.18);
  const scrapCombine = clamp(phase(0.18, 0.56) * 0.72 + creatureNotice * 0.22 + whirl * 0.18);
  const perception = clamp(phase(0.08, 0.36) * 0.5 + seamFound * 0.5 + phase(0.36, 0.68) * 0.26);
  const connectionFocus = clamp(perception * 0.62 + state.seamProximity * 0.42 + phase(0.42, 0.72) * 0.24);
  const nearMiss = clamp(phase(0.24, 0.5) * (1 - phase(0.68, 0.82)) + state.seamProximity * 0.28);
  const relicOpacity = clamp(0.14 + ecosystem * 0.66 + phase(0.62, 0.86) * 0.22);
  const whisperOpacity = clamp(seamFound * phase(0.28, 0.5) * 0.5 + phase(0.62, 0.82) * 0.44);
  const leftReveal = clamp(inhabitance * 0.2 + phase(0.24, 0.42) * (1 - phase(0.56, 0.7)) + leftReturn * 0.44);
  const rightReveal = clamp(inhabitance * 0.18 + phase(0.48, 0.66) * (1 - phase(0.76, 0.88)) + whirl * 0.22);
  const returnReveal = clamp(inhabitance * 0.2 + phase(0.62, 0.82) * (1 - invitation * 0.22));
  const beingClarity = clamp(phase(0.7, 0.9) + invitation * 0.36);

  setVar("--scroll", state.scroll.toFixed(4));
  setVar("--bg-cyan-y", pct(54 - threshold * 10 + rideY * 12));
  setVar("--bg-cyan-alpha", (0.018 + hiddenThreshold * 0.012 + pageBreak * 0.025 + threshold * 0.045 + whirl * 0.045).toFixed(3));
  setVar("--bg-magenta-x", pct(22 + state.mouseX * 8 + rideX * 18));
  setVar("--bg-magenta-y", pct(28 + state.mouseY * 8 + rideY * 18 + turn * 8));
  setVar("--bg-magenta-alpha", (0.014 + wrongness * 0.016 + whirl * 0.075).toFixed(3));
  setVar("--vignette-opacity", (0.82 - threshold * 0.16 - whirl * 0.12).toFixed(3));
  setVar("--grid-opacity", (pageBreak * 0.12 + relicOpacity * 0.1 + threshold * 0.16 + whirl * 0.08).toFixed(3));
  setVar("--grid-rotate", deg(pageBreak * 18 + yaw * 1.8 - invitation * 18));
  setVar("--grid-y", vh(pageBreak * 8 + dive * 36 + threshold * 18));
  setVar("--grid-scale", (1 + pageBreak * 0.54 + dive * 1.1 + threshold * 1.2 + whirl * 0.55).toFixed(3));
  setVar("--gold-alpha", (wrongness * 0.025 + whirl * 0.12).toFixed(3));
  setVar("--horizon-opacity", (threshold * 0.42 + whirl * 0.34 + invitation * 0.2).toFixed(3));
  setVar("--portal-panel-opacity", (0.18 - habitatOpen * 0.08 + threshold * 0.08).toFixed(3));
  setVar("--portal-horizon-opacity", (threshold * 0.16 + whirl * 0.16 + invitation * 0.08).toFixed(3));
  setVar("--portal-plane-opacity", (pageBreak * 0.08 + threshold * 0.12 + whirl * 0.08).toFixed(3));
  setVar("--portal-ring-opacity", (threshold * 0.08 + whirl * 0.18 + invitation * 0.12).toFixed(3));
  setVar("--horizon-y", `calc(-42% + ${vh((threshold + whirl) * -7 + rideY * 16)})`);
  setVar("--horizon-scale", (0.16 + dive * 0.76 + threshold * 1.2 + whirl * 0.86 + invitation * 0.36).toFixed(3));
  setVar("--plane-opacity", (pageBreak * 0.22 + threshold * 0.32 + whirl * 0.22).toFixed(3));
  setVar("--plane-a-rot", deg(pageBreak * 24 + yaw * 3.4 + whirl * 24));
  setVar("--plane-a-scale", (0.2 + pageBreak * 0.62 + dive * 0.52 + threshold * 1.45 + whirl * 0.9).toFixed(3));
  setVar("--plane-b-rot", deg(-28 - pageBreak * 26 - yaw * 2.2 + whirl * 12));
  setVar("--plane-b-scale", (0.16 + pageBreak * 0.48 + dive * 0.42 + threshold * 1.24 + whirl * 0.82).toFixed(3));
  setVar("--plane-c-rot", deg(19 + pageBreak * 18 + yaw * 2.1 + whirl * 22));
  setVar("--plane-c-scale", (0.08 + pageBreak * 0.34 + threshold * 1.08 + whirl * 0.64).toFixed(3));
  setVar("--ring-opacity", (threshold * 0.26 + whirl * 0.5 + invitation * 0.28).toFixed(3));
  setVar("--ring-one-scale", (0.16 + threshold * 1.28 + whirl * 0.62 + invitation * 0.24).toFixed(3));
  setVar("--ring-two-rot", deg(yaw * -1.2 - whirl * 30));
  setVar("--ring-two-scale", (0.1 + threshold * 1.32 + whirl * 0.76 + invitation * 0.24).toFixed(3));
  setVar("--prompt-x", vw(-22 + pageBreak * -2 + rideX * 7 + threshold * 9 + invitation * 16));
  setVar("--prompt-y", vh(3 + pageBreak * -2.5 + rideY * 20 - threshold * 7 - invitation * 2));
  setVar("--prompt-z", px(-90 + pageBreak * -80 + turn * -140 + dive * -360 + threshold * -180));
  setVar("--prompt-scale", (0.88 + wrongness * 0.018 + dive * 0.08 - threshold * 0.12 - invitation * 0.06).toFixed(3));
  setVar("--prompt-opacity", (0.92 - dive * 0.12 - threshold * 0.14 - invitation * 0.12).toFixed(3));
  setVar("--prompt-blur", px(pageBreak * 0.25 + dive * 0.8 + threshold * 0.34));
  setVar("--h1-x", px(uneasyPulse * 8 + rideX * 58 + invitation * 18));
  setVar("--h1-y", px(Math.sin(state.time * 0.0012) * wrongness * 3 + rideY * 42 - threshold * 8));
  setVar("--h1-skew", deg(uneasyPulse * 1.4 + pageBreak * -2.2 + roll * 0.9));
  setVar("--h1-scale-x", (1 + wrongness * 0.012 + pageBreak * 0.024 - invitation * 0.018).toFixed(3));
  setVar("--micro-opacity", Math.max(micro, seamFound * 0.42).toFixed(3));
  setVar("--micro-y", px(18 - pageBreak * 14 - threshold * 8));
  setVar("--h1-glow-a", px(wrongness * 8 + pageBreak * 18 + whirl * 42));
  setVar("--h1-glow-b", px(wrongness * 10 + threshold * 42 + whirl * 74));
  setVar("--cursor-shadow", px(8 + state.seamProximity * 22 + wrongness * 16 + pageBreak * 10 + whirl * 34));
  setVar("--cursor-opacity", (0.92 - threshold * 0.22 - invitation * 0.2).toFixed(3));
  setVar("--cursor-height", `clamp(${(2.4 + wrongness * 0.8 + pageBreak * 2.1).toFixed(2)}rem, ${(5.6 + pageBreak * 3.4).toFixed(2)}vw, ${(5.4 + pageBreak * 4.6).toFixed(2)}rem)`);
  setVar("--cursor-x", px(uneasyPulse * -14 + pageBreak * 28 + rideX * 76));
  setVar("--cursor-y", px(wrongness * 8 + pageBreak * 42 + dive * 88 - threshold * 18));
  setVar("--cursor-rotate", deg(pageBreak * -7 + roll * 4.4));
  setVar("--seam-proximity", state.seamProximity.toFixed(3));
  setVar("--discovery", seamFound.toFixed(3));
  setVar("--ecosystem-opacity", ecosystem.toFixed(3));
  setVar("--relic-opacity", relicOpacity.toFixed(3));
  setVar("--whisper-opacity", whisperOpacity.toFixed(3));
  setVar("--seam-x", px(state.mouseX * state.seamProximity * -18));
  setVar("--seam-y", px(state.mouseY * state.seamProximity * -18));
  setVar("--seam-opacity", clamp(0.18 + state.seamProximity * 0.76 + seamFound * 0.42).toFixed(3));
  setVar("--seam-rotate", deg(-8 + state.seamProximity * 18));
  setVar("--seam-scale", (0.72 + state.seamProximity * 0.42 + seamFound * 0.18).toFixed(3));
  setVar("--seam-gold-alpha", (0.16 + state.seamProximity * 0.5).toFixed(3));
  setVar("--seam-cyan-alpha", (seamFound * 0.32).toFixed(3));
  setVar("--seam-cross-opacity", (0.1 + state.seamProximity * 0.86).toFixed(3));
  setVar("--threshold-open", thresholdOpen.toFixed(3));
  setVar("--threshold-peek", thresholdPeek.toFixed(3));
  setVar("--inhabitance", inhabitance.toFixed(3));
  setVar("--habitat-open", habitatOpen.toFixed(3));
  setVar("--habitat-light", (0.22 + habitatOpen * 0.56 + whirl * 0.18).toFixed(3));
  setVar("--habitat-shadow-alpha", (0.04 + habitatOpen * 0.12).toFixed(3));
  setVar("--surface-seam-opacity", (0.52 + habitatOpen * 0.34).toFixed(3));
  setVar("--perception", perception.toFixed(3));
  setVar("--connection-opacity", (perception * 0.72 + connectionFocus * 0.18).toFixed(3));
  setVar("--connection-focus", connectionFocus.toFixed(3));
  setVar("--connection-scale", (0.42 + connectionFocus * 0.58).toFixed(3));
  setVar("--node-scale", (0.72 + connectionFocus * 0.48).toFixed(3));
  setVar("--fragment-opacity", (0.12 + perception * 0.56 + connectionFocus * 0.18).toFixed(3));
  setVar("--fragment-shift-x", px(state.mouseX * connectionFocus * 22 + rideX * 7));
  setVar("--fragment-shift-y", px(state.mouseY * connectionFocus * 16 + rideY * 8));
  setVar("--line-drift", px(Math.sin(state.time * 0.0011) * (2 + connectionFocus * 8) + rideY * 5));
  setVar("--near-miss-opacity", (nearMiss * 0.72).toFixed(3));
  setVar("--workshop-opacity", (0.08 + ecosystem * 0.24).toFixed(3));
  setVar("--creature-opacity", (0.06 + inhabitance * 0.16 + state.seamProximity * 0.08).toFixed(3));
  setVar("--creature-notice", creatureNotice.toFixed(3));
  setVar("--creature-shy", creatureShy.toFixed(3));
  setVar("--creature-shy-x", vw(creatureShy * -6));
  setVar("--creature-follow-x", px(state.mouseX * creatureNotice * -18 + invitation * 10));
  setVar("--creature-follow-y", px(state.mouseY * creatureNotice * -12 + dive * 8));
  setVar("--scrap-combine", scrapCombine.toFixed(3));
  setVar("--scrap-combine-x", vw(scrapCombine * -8));
  setVar("--scrap-combine-y", vh(scrapCombine * -8));
  setVar("--surface-lift", px((pageBreak + threshold) * -10 + rideY * 9));
  setVar("--surface-peel", deg(-1 - habitatOpen * 4 + yaw * 0.08));
  setVar("--surface-path-x", vw(rideX * -2.9));
  setVar("--eye-x", px(state.mouseX * 7));
  setVar("--eye-y", px(state.mouseY * 5));
  setVar("--threshold-panel-opacity", (0.92 - thresholdOpen * 0.46).toFixed(3));
  setVar("--threshold-grid-opacity", (0.08 + thresholdPeek * 0.16).toFixed(3));
  setVar("--threshold-left-transform", `translate3d(${vw(-3 - thresholdOpen * 18 + rideX * 1.6)}, 0, 120px) rotateY(${deg(-8 - thresholdOpen * 18 + yaw * 0.08)}) rotateZ(${deg(roll * -0.18)})`);
  setVar("--threshold-right-transform", `translate3d(${vw(3 + thresholdOpen * 15 + rideX * 1.2)}, 0, 80px) rotateY(${deg(7 + thresholdOpen * 13 + yaw * 0.06)}) rotateZ(${deg(roll * 0.16)})`);
  setVar("--threshold-glow-opacity", (0.1 + thresholdPeek * 0.55).toFixed(3));
  setVar("--threshold-glow-scale", (0.34 + thresholdOpen * 0.9).toFixed(3));
  setVar("--path-x", vw(rideX * 18));
  setVar("--camera-z", px(dive * 520 - threshold * 140));
  setVar("--scene-x", vw(state.mouseX * -2 + invitation * 2));
  setVar("--scene-y", vh(state.mouseY * -2 + rideY * 28 - threshold * 2));
  setVar("--scene-rx", deg(state.mouseY * 2.8 + pitch));
  setVar("--scene-ry", deg(state.mouseX * -3.4 + yaw));
  setVar("--scene-roll", deg(roll));
  setVar("--rush-opacity", rush.toFixed(3));
  setVar("--left-reveal", leftReveal.toFixed(3));
  setVar("--right-reveal", rightReveal.toFixed(3));
  setVar("--return-reveal", returnReveal.toFixed(3));
  setVar("--being-clarity", beingClarity.toFixed(3));
  setVar("--being-blur", px((1 - beingClarity) * 2.2));
  setVar("--being-ring-opacity", (beingClarity * 0.68).toFixed(3));
  setVar("--being-beam-opacity", (beingClarity * 0.52).toFixed(3));
  setVar("--signal-opacity", (leftReveal * 0.9).toFixed(3));
  setVar("--mirror-opacity", (rightReveal * 0.86).toFixed(3));
  setVar("--tide-opacity", (rightReveal * 0.72).toFixed(3));
  setVar("--spark-opacity", (returnReveal * 0.84).toFixed(3));
  setVar("--orbit-opacity", (returnReveal * 0.68 + beingClarity * 0.16).toFixed(3));
  setVar("--door-opacity", (beingClarity * 0.72).toFixed(3));
  setVar("--glint-opacity", earlyGlint.toFixed(3));
  setVar("--token-ring-opacity", (threshold * 0.34 + whirl * 0.5).toFixed(3));
  setVar("--token-ring-low-opacity", (threshold * 0.02 + whirl * 0.04).toFixed(3));
  setVar("--constellation-opacity", constellation.toFixed(3));
  setVar("--constellation-scale", (0.72 + whirl * 0.28 + invitation * 0.12).toFixed(3));
  setVar("--cta-opacity", cta.toFixed(3));
  setVar("--cta-y", px(26 - invitation * 58));
  setVar("--cta-ring-opacity", (invitation * 0.82).toFixed(3));
  setVar("--cta-glint-opacity", (invitation * 0.8).toFixed(3));
  setVar("--mouse-x", state.mouseX.toFixed(4));
  setVar("--mouse-y", state.mouseY.toFixed(4));
}

function render(now = 0) {
  state.time = now;
  state.scroll = lerp(state.scroll, state.targetScroll, reduceMotion ? 0.18 : 0.075);
  state.mouseX = lerp(state.mouseX, state.targetMouseX, reduceMotion ? 0.2 : 0.065);
  state.mouseY = lerp(state.mouseY, state.targetMouseY, reduceMotion ? 0.2 : 0.065);
  state.discovery = Math.max(
    state.discovery * 0.995,
    state.seamProximity,
    phase(0.34, 0.56) * 0.62,
  );

  const invited = state.scroll > 0.91;

  updateSceneVariables();

  body.classList.toggle("is-deep", state.scroll > 0.58);
  body.classList.toggle("is-invited", invited);

  updateTokens();
  requestAnimationFrame(render);
}

window.addEventListener("scroll", updateScrollTarget, { passive: true });
window.addEventListener("resize", updateScrollTarget);
window.addEventListener("pointermove", updateMouseTarget, { passive: true });
window.addEventListener("pointerleave", () => {
  state.targetMouseX = 0;
  state.targetMouseY = 0;
  state.seamProximity = 0;
});

updateScrollTarget();
requestAnimationFrame(render);
