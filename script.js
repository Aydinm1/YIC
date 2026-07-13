const root = document.documentElement;

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const state = {
  targetScroll: 0,
  scroll: 0,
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

function pulse(start, peak, end, value) {
  return smoothstep(start, peak, value) * (1 - smoothstep(peak, end, value));
}

function setVar(name, value) {
  root.style.setProperty(name, String(value));
}

function updateScrollTarget() {
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  state.targetScroll = clamp(window.scrollY / maxScroll);
}

function updateSceneVariables() {
  const s = reduceMotion ? 1 : state.scroll;
  const doorOpen = smoothstep(0.055, 0.24, s);
  const cameraPush = smoothstep(0.16, 0.42, s);
  const sanctuaryReveal = smoothstep(0.12, 0.34, s);
  const armFlex = smoothstep(0.28, 0.47, s);
  const armWave = pulse(0.46, 0.58, 0.74, s);
  const droneCare = smoothstep(0.36, 0.68, s);
  const bookFocus = smoothstep(0.62, 0.86, s);
  const settle = smoothstep(0.68, 0.92, s);
  const lifeA = reduceMotion ? 0 : Math.sin(state.time * 0.0011);
  const lifeB = reduceMotion ? 0 : Math.cos(state.time * 0.0016);
  const printerScan = reduceMotion ? 52 : 52 + Math.sin(state.time * 0.0024) * 34;

  setVar("--door-open", doorOpen.toFixed(4));
  setVar("--camera-push", cameraPush.toFixed(4));
  setVar("--sanctuary-reveal", sanctuaryReveal.toFixed(4));
  setVar("--arm-flex", armFlex.toFixed(4));
  setVar("--arm-wave", armWave.toFixed(4));
  setVar("--drone-care", droneCare.toFixed(4));
  setVar("--book-focus", bookFocus.toFixed(4));
  setVar("--settle", settle.toFixed(4));
  setVar("--life-a", px(lifeA * 18));
  setVar("--life-b", px(lifeB * 22));
  setVar("--rotor-spin", deg(state.time * 1.2));
  setVar("--printer-scan", px(printerScan));
}

function render(now = 0) {
  state.time = now;
  state.scroll = lerp(state.scroll, state.targetScroll, reduceMotion ? 1 : 0.085);
  updateSceneVariables();
  requestAnimationFrame(render);
}

window.addEventListener("scroll", updateScrollTarget, { passive: true });
window.addEventListener("resize", updateScrollTarget);

updateScrollTarget();
requestAnimationFrame(render);
