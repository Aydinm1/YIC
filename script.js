const root = document.documentElement;
const body = document.body;

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const state = {
  targetScroll: 0,
  scroll: 0,
  targetMouseX: 0,
  targetMouseY: 0,
  mouseX: 0,
  mouseY: 0,
  time: 0,
};

const clamp = (value, min = 0, max = 1) => Math.min(Math.max(value, min), max);
const lerp = (from, to, amount) => from + (to - from) * amount;
const px = (value) => `${value.toFixed(2)}px`;
const deg = (value) => `${value.toFixed(2)}deg`;

function smoothstep(edge0, edge1, value) {
  const x = clamp((value - edge0) / (edge1 - edge0));
  return x * x * (3 - 2 * x);
}

function phase(start, peak, end, value = state.scroll) {
  return smoothstep(start, peak, value) * (1 - smoothstep(peak, end, value));
}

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
}

function updateSceneVariables() {
  const s = state.scroll;
  const pulse = Math.sin(state.time * 0.001);
  const shimmer = Math.sin(state.time * 0.0019);

  const threshold = 1 - smoothstep(0.06, 0.2, s);
  const door = smoothstep(0.025, 0.16, s);
  const entry = phase(0.06, 0.18, 0.34, s);
  const breach = smoothstep(0.12, 0.28, s);
  const fold = phase(0.18, 0.34, 0.52, s);
  const hardLeft = phase(0.3, 0.46, 0.62, s);
  const dive = phase(0.45, 0.61, 0.76, s);
  const snapRight = phase(0.6, 0.74, 0.89, s);
  const orbit = phase(0.62, 0.77, 0.93, s);
  const glimpse = smoothstep(0.78, 0.95, s);
  const question = smoothstep(0.9, 0.995, s);

  const rideX = -160 * entry - 980 * hardLeft + 820 * snapRight - 360 * orbit + state.mouseX * 42;
  const rideY = -90 * door - 180 * entry + 620 * dive - 180 * snapRight - 90 * orbit + state.mouseY * 28;
  const rideZ = 520 * door + 1180 * entry - 860 * breach - 1120 * dive - 1680 * glimpse;
  const yaw = -8 * entry - 38 * hardLeft + 34 * snapRight - 16 * orbit + state.mouseX * 5;
  const pitch = 8 * door - 12 * entry + 22 * dive - 8 * snapRight + state.mouseY * -4;
  const roll = -5 * entry - 17 * hardLeft + 15 * snapRight - 7 * orbit;

  setVar("--phase", s.toFixed(4));
  setVar("--mouse-x", state.mouseX.toFixed(4));
  setVar("--mouse-y", state.mouseY.toFixed(4));
  setVar("--threshold", threshold.toFixed(3));
  setVar("--door", door.toFixed(3));
  setVar("--entry", entry.toFixed(3));
  setVar("--breach", breach.toFixed(3));
  setVar("--fold", fold.toFixed(3));
  setVar("--hard-left", hardLeft.toFixed(3));
  setVar("--dive", dive.toFixed(3));
  setVar("--snap-right", snapRight.toFixed(3));
  setVar("--orbit", orbit.toFixed(3));
  setVar("--glimpse", glimpse.toFixed(3));
  setVar("--question", question.toFixed(3));

  setVar("--camera-x", px(rideX));
  setVar("--camera-y", px(rideY));
  setVar("--camera-z", px(rideZ));
  setVar("--camera-yaw", deg(yaw));
  setVar("--camera-pitch", deg(pitch));
  setVar("--camera-roll", deg(roll));

  setVar("--slit-scale", (0.08 + door * 1.3 + entry * 7.8 + breach * 18).toFixed(3));
  setVar("--slit-opacity", (1 - breach * 0.62).toFixed(3));
  setVar("--threshold-z", px(220 + door * 260 - entry * 760 - breach * 980));
  setVar("--threshold-rotate", deg(entry * 22 - breach * 12));
  setVar("--vortex-scale", (0.36 + door * 0.72 + entry * 2.6 + breach * 3.8).toFixed(3));
  setVar("--vortex-opacity", (door * (1 - question) * 0.92).toFixed(3));
  setVar("--vortex-spin", deg(s * 360 + pulse * 12));
  setVar("--vortex-spin-neg", deg((s * 360 + pulse * 12) * -1));
  setVar("--ring-opacity", (entry * 0.62 + breach * 0.28).toFixed(3));
  setVar("--ring-spread", px(70 + entry * 260 + breach * 620));
  setVar("--ring-spread-neg", px((70 + entry * 260 + breach * 620) * -1));
  setVar("--ring-spread-neg2", px((70 + entry * 260 + breach * 620) * -2));
  setVar("--ring-spread-neg3", px((70 + entry * 260 + breach * 620) * -3));
  setVar("--fold-angle", deg(-8 - fold * 76 + glimpse * 34));
  setVar("--fold-fan", deg(14 + fold * 42));
  setVar("--fold-fan-neg", deg((14 + fold * 42) * -1));
  setVar("--fold-fan-half", deg((14 + fold * 42) * 0.5));
  setVar("--idea-drift", px(pulse * 22));
  setVar("--idea-shimmer", px(shimmer * 16));
  setVar("--idea-shimmer-neg", px(shimmer * -16));
  setVar("--idea-drift-neg60", px(pulse * -13.2));
  setVar("--idea-shimmer80", px(shimmer * 12.8));
  setVar("--idea-drift140", px(pulse * 30.8));
  setVar("--idea-tilt", deg(pulse * 5 + orbit * 22));
  setVar("--idea-tilt-neg", deg((pulse * 5 + orbit * 22) * -1));
  setVar("--idea-tilt-half", deg((pulse * 5 + orbit * 22) * 0.5));
  setVar("--idea-tilt-plus22", deg(pulse * 5 + orbit * 22 + 22));
  setVar("--idea-tilt-minus34", deg(pulse * 5 + orbit * 22 - 34));
  setVar("--idea-tilt-plus70", deg(pulse * 5 + orbit * 22 + 70));
  setVar("--idea-needle-opacity", (0.24 + entry * 0.72).toFixed(3));
  setVar("--idea-orbiter-opacity", (0.18 + entry * 0.68).toFixed(3));
  setVar("--aperture-spin", deg(s * 190 + pulse * 6));
  setVar("--flyby-a", px(900 - s * 2300));
  setVar("--flyby-b", px(-760 + s * 2100));
  setVar("--flyby-c", px(980 - s * 1800));
  setVar("--normal-y", px(door * -70 - entry * 90));
  setVar("--normal-rx", deg(door * 10 + entry * 18));
  setVar("--normal-z", px(120 - entry * 620));
  setVar("--normal-scale", (1 - door * 0.08 - entry * 0.18).toFixed(3));
  setVar("--back-opacity", (0.18 + breach * 0.16 + glimpse * 0.38).toFixed(3));
  setVar("--machine-opacity", (0.18 + breach * 0.28 + glimpse * 0.46).toFixed(3));
  setVar("--foreground-opacity", (0.08 + entry * 0.22 + glimpse * 0.22).toFixed(3));
  setVar("--beyond-scale", (0.72 + glimpse * 0.42).toFixed(3));
  setVar("--prompt-y", px(46 - question * 46));
  setVar("--prompt-scale", (0.9 + question * 0.1).toFixed(3));
  setVar("--prompt-opacity", question.toFixed(3));
  setVar("--cta-opacity", smoothstep(0.96, 1, s).toFixed(3));
  setVar("--cta-y", px(28 - smoothstep(0.96, 1, s) * 56));
}

function render(now = 0) {
  state.time = now;
  state.scroll = lerp(state.scroll, state.targetScroll, reduceMotion ? 0.22 : 0.075);
  state.mouseX = lerp(state.mouseX, state.targetMouseX, reduceMotion ? 0.24 : 0.07);
  state.mouseY = lerp(state.mouseY, state.targetMouseY, reduceMotion ? 0.24 : 0.07);

  updateSceneVariables();
  body.classList.toggle("is-invited", state.scroll > 0.965);

  requestAnimationFrame(render);
}

window.addEventListener("scroll", updateScrollTarget, { passive: true });
window.addEventListener("resize", updateScrollTarget);
window.addEventListener("pointermove", updateMouseTarget, { passive: true });
window.addEventListener("pointerleave", () => {
  state.targetMouseX = 0;
  state.targetMouseY = 0;
});

updateScrollTarget();
requestAnimationFrame(render);
