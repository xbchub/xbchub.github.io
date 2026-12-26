const root = document.querySelector("#interactive-lab");
const tabs = [...root.querySelectorAll("[role=tab]")];
const playback = root.querySelector(".lab-playback");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const scenes = new Map();
const loading = new Set();
const modules = {
  stack: "./interactive-stack.js?v=20261226-5",
  cim: "./lab-cim.js?v=20261226-5",
  design: "./lab-design.js?v=20261226-10",
  solver: "./lab-solver.js?v=20261226-5",
  map: "./lab-map.js?v=20261226-5"
};
const threeUrl = "https://cdn.jsdelivr.net/npm/three@0.161.0/build/three.module.js";
function preloadModule(url) {
  if (document.querySelector(`link[rel="modulepreload"][href="${new URL(url, location.href).href}"]`)) return;
  const link = document.createElement("link");
  link.rel = "modulepreload";
  link.href = url;
  if (new URL(url, location.href).origin !== location.origin) link.crossOrigin = "anonymous";
  document.head.append(link);
}
function preloadAll() {
  const connection = navigator.connection;
  if (connection?.saveData || ["slow-2g", "2g"].includes(connection?.effectiveType)) return;
  for (const url of [...Object.values(modules), threeUrl]) preloadModule(url);
}
function schedulePreload() {
  const start = () => preloadAll();
  if ("requestIdleCallback" in window) requestIdleCallback(start, { timeout: 1800 });
  else setTimeout(start, 1200);
}
let selected = "stack";
let language = document.documentElement.lang.startsWith("zh") ? "zh" : "en";
let visible = false;
let paused = motion.matches;

function sync() {
  for (const [name, scene] of scenes) {
    scene.setActive(name === selected && visible && !document.hidden && !paused);
  }
  playback.disabled = !scenes.has(selected);
  playback.dataset.paused = String(paused);
  playback.title = language === "zh" ? (paused ? "播放动画" : "暂停动画") : (paused ? "Play animation" : "Pause animation");
  playback.setAttribute("aria-label", playback.title);
}

async function showScene(name) {
  if (loading.has(name) || scenes.has(name)) return;
  const host = document.querySelector(`#lab-${name} .lab-scene`);
  loading.add(name);
  host.setAttribute("aria-busy", "true");
  try {
    const needsGL = name === "stack" || name === "solver";
    const [module, three] = await Promise.all([import(modules[name]), needsGL ? import(threeUrl) : null]);
    if (name !== selected) return;
    host.replaceChildren();
    scenes.set(name, module.mount(host, language, three));
  } catch (error) {
    console.error(error);
    const problem = document.createElement("p");
    problem.className = "scene-error";
    problem.textContent = language === "zh" ? "画面加载失败，请检查网络或浏览器的图形支持。" : "Scene unavailable. Check your connection or browser graphics support.";
    host.replaceChildren(problem);
  } finally {
    host.removeAttribute("aria-busy");
    loading.delete(name);
    sync();
  }
}

function select(tab) {
  selected = tab.dataset.lab;
  for (const item of tabs) {
    const on = item === tab;
    item.tabIndex = on ? 0 : -1;
    item.setAttribute("aria-selected", String(on));
    document.getElementById(item.getAttribute("aria-controls")).hidden = !on;
  }
  sync();
  showScene(selected);
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => select(tab));
  tab.addEventListener("keydown", event => {
    const next = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const target = tabs[(next + tabs.length) % tabs.length];
    target.focus({ preventScroll: true });
    select(target);
  });
});
playback.addEventListener("click", () => { paused = !paused; sync(); });
motion.addEventListener("change", () => { paused = motion.matches; sync(); });
document.addEventListener("visibilitychange", sync);
document.addEventListener("homepage:language-change", event => {
  language = event.detail.lang;
  for (const scene of scenes.values()) scene.setLanguage(language);
  sync();
});

new IntersectionObserver(([entry], observer) => {
  if (!entry.isIntersecting) return;
  observer.disconnect();
  showScene(selected);
}, {rootMargin: "450px"}).observe(root);
new IntersectionObserver(([entry], observer) => {
  if (!entry.isIntersecting) return;
  observer.disconnect();
  preloadAll();
}, {rootMargin: "2800px"}).observe(root);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  sync();
}).observe(root);
window.addEventListener("load", schedulePreload, { once: true });
document.addEventListener("scrollend", () => {
  if (motion.matches) return;
  const margin = parseFloat(getComputedStyle(root).scrollMarginTop);
  const distance = root.getBoundingClientRect().top - margin;
  if (distance > 2 && distance < (innerHeight - margin) * .35) {
    root.scrollIntoView({ behavior: "smooth" });
  }
});
if (location.hash === "#interactive-lab") {
  document.fonts.ready.then(() => {
    if (location.hash === "#interactive-lab" && Math.abs(root.getBoundingClientRect().top) < innerHeight) {
      root.scrollIntoView({ behavior: "instant" });
    }
  });
}
sync();
