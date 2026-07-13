const root = document.documentElement;

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const state = {
  targetScroll: 0,
  scroll: 0,
};

const clamp = (value, min = 0, max = 1) => Math.min(Math.max(value, min), max);
const lerp = (from, to, amount) => from + (to - from) * amount;
const px = (value) => `${value.toFixed(2)}px`;

function smoothstep(edge0, edge1, value) {
  const x = clamp((value - edge0) / (edge1 - edge0));
  return x * x * (3 - 2 * x);
}

function setVar(name, value) {
  root.style.setProperty(name, String(value));
}

function updateScrollTarget() {
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  state.targetScroll = clamp(window.scrollY / maxScroll);
}

function updateSceneVariables() {
  const s = state.scroll;
  const pageMetrics = getPageMetrics(s);
  const pageScroll = smoothstep(0.02, 0.9, s);
  const reachableStop = Math.max(0, pageMetrics.stop - pageMetrics.unreachableGap);
  const pageY = -1 * pageScroll * reachableStop;

  setVar("--phase", s.toFixed(4));
  setVar("--page-scroll", pageScroll.toFixed(3));
  setVar("--page-height", px(pageMetrics.height));
  setVar("--page-y", px(pageY));
}

function getPageMetrics(scrollProgress) {
  const viewport = window.innerHeight;
  const isCompact = window.innerWidth <= 760;
  const baseHeight = Math.max(viewport * (isCompact ? 1.35 : 1.45), isCompact ? 840 : 980);
  const growthProgress = smoothstep(0.42, 0.92, scrollProgress);
  const growth = growthProgress * Math.max(viewport * (isCompact ? 0.78 : 0.95), isCompact ? 520 : 760);
  const unreachableGap = growthProgress * clamp(viewport * 0.26, 150, 280);
  const height = baseHeight + growth;

  return {
    height,
    stop: Math.max(0, height - viewport),
    unreachableGap,
  };
}

function render() {
  state.scroll = lerp(state.scroll, state.targetScroll, reduceMotion ? 0.22 : 0.075);
  updateSceneVariables();
  requestAnimationFrame(render);
}

window.addEventListener("scroll", updateScrollTarget, { passive: true });
window.addEventListener("resize", updateScrollTarget);

updateScrollTarget();
requestAnimationFrame(render);
