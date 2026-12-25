const THREE_URL = "https://cdn.jsdelivr.net/npm/three@0.161.0/build/three.module.js";
const noop = () => {};
const noOpApi = { setPreset: noop, setExplode: noop, setFocus: noop, follow: noop, destroy: noop };

export async function mountStack(container) {
  if (!container?.appendChild || typeof window === "undefined") return noOpApi;

  const fallback = container.parentElement?.querySelector(".stack-fallback");
  const originalStyle = container.getAttribute("style");
  const originalFallbackHidden = fallback?.hidden;
  const geometries = new Set();
  const materials = new Set();
  let renderer;
  let scene;
  let camera;
  let packet;
  let packetMaterial;
  let curve;
  let draw;
  let updateCurve;
  let updateLayout;
  let applyFocus;
  let preset = "tensor";
  let focus = "all";
  let explosion = 0.24;
  let phase = 0;
  const centers = {};
  try {
    const THREE = await import(THREE_URL);
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0xf2f3f0, 0);

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(34, 1, 0.1, 40);
    camera.position.set(4.3, 3.2, 5.3);
    camera.lookAt(0, 0, 0);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x7c8582, 2.2));
    const key = new THREE.DirectionalLight(0xffffff, 2.5);
    key.position.set(-3, 5, 4);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xb9d6d0, 1.1);
    fill.position.set(4, 1, -3);
    scene.add(fill);

    const geometry = (value) => (geometries.add(value), value);
    const material = (color, emissive = 0x000000) => {
      const value = new THREE.MeshStandardMaterial({ color, emissive, roughness: 0.48, metalness: 0.08, transparent: true });
      materials.add(value);
      return value;
    };
    const box = (parent, size, color) => {
      const mesh = new THREE.Mesh(geometry(new THREE.BoxGeometry(...size)), material(color));
      parent.add(mesh);
      return mesh;
    };

    const stack = new THREE.Group();
    scene.add(stack);
    const interposer = new THREE.Group();
    const logic = new THREE.Group();
    const memory = new THREE.Group();
    const links = new THREE.Group();
    stack.add(interposer, logic, memory, links);

    box(interposer, [3.25, 0.14, 2.05], 0xc0ae86);
    box(logic, [2.48, 0.24, 1.58], 0xb85e50);
    for (const x of [-0.62, 0, 0.62]) box(logic, [0.38, 0.035, 0.4], 0xd58b72).position.set(x, 0.14, 0);

    const layerGroups = [new THREE.Group(), new THREE.Group(), new THREE.Group()];
    const layerColors = [0x4e756b, 0x5d857b, 0x6e9489];
    const bankGeometry = geometry(new THREE.BoxGeometry(0.42, 0.022, 0.29));
    layerGroups.forEach((layer, index) => {
      memory.add(layer);
      box(layer, [2.62, 0.17, 1.72], layerColors[index]);
      const banks = material(index === 1 ? 0x9db4a9 : 0x87a399);
      for (const x of [-0.78, -0.26, 0.26, 0.78]) {
        for (const z of [-0.43, 0, 0.43]) layer.add(new THREE.Mesh(bankGeometry, banks)).position.set(x, 0.1, z);
      }
    });

    const viaGeometry = geometry(new THREE.CylinderGeometry(0.024, 0.024, 1, 8));
    const viaMaterial = material(0x227d86, 0x0d3539);
    const levels = ["interposer", "logic", "memory1", "memory2", "memory3"];
    const segments = [];
    for (let level = 0; level < levels.length - 1; level++) {
      for (const x of [-0.78, 0, 0.78]) {
        for (const z of [-0.48, 0.48]) {
          const via = new THREE.Mesh(viaGeometry, viaMaterial);
          links.add(via);
          segments.push({ from: levels[level], to: levels[level + 1], x, z, via });
        }
      }
    }

    packetMaterial = material(0x238e9a, 0x12636d);
    packet = new THREE.Mesh(geometry(new THREE.BoxGeometry(0.16, 0.1, 0.16)), packetMaterial);
    stack.add(packet);
    const position = new THREE.Vector3();

    updateCurve = function updateCurve() {
      const point = (level, x, z, offset = 0.09) => new THREE.Vector3(x, centers[level] + offset, z);
      const routes = {
        tensor: [point("logic", -0.48, 0.25), point("memory2", 0.48, -0.25), point("logic", 0.48, -0.25)],
        attention: [point("logic", 0, 0), point("memory1", -0.42, 0), point("memory2", 0.42, 0), point("memory3", 0, 0), point("memory2", -0.42, 0), point("logic", 0, 0)],
        memory: [point("interposer", 0, 0), point("memory3", 0, 0), point("interposer", 0, 0)]
      };
      curve = new THREE.CatmullRomCurve3(routes[preset], false, "centripetal");
    }

    updateLayout = function updateLayout() {
      Object.assign(centers, {
        interposer: -0.96 - explosion * 0.08,
        logic: -0.61 - explosion * 0.1,
        memory1: -0.13 + explosion * 0.08,
        memory2: 0.33 + explosion * 0.18,
        memory3: 0.79 + explosion * 0.28
      });
      interposer.position.y = centers.interposer;
      logic.position.y = centers.logic;
      layerGroups.forEach((layer, index) => { layer.position.y = centers[`memory${index + 1}`]; });
      for (const segment of segments) {
        const low = centers[segment.from];
        const high = centers[segment.to];
        segment.via.position.set(segment.x, (low + high) / 2, segment.z);
        segment.via.scale.y = Math.abs(high - low);
      }
      updateCurve();
    }

    applyFocus = function applyFocus() {
      const groups = [
        { group: memory, kind: "memory" },
        { group: logic, kind: "logic" },
        { group: interposer, kind: "logic" },
        { group: links, kind: "interconnect" }
      ];
      for (const { group, kind } of groups) {
        const opacity = focus === "all" || focus === kind ? 1 : 0.18;
        group.traverse((object) => {
          if (object.material) object.material.opacity = opacity;
        });
      }
    }

    draw = (progress = phase, following = false) => {
      packet.position.copy(curve.getPointAt(Math.max(0, Math.min(1, progress)), position));
      packet.scale.setScalar(following ? 1.45 : 1);
      renderer.render(scene, camera);
    };

    updateLayout();
    applyFocus();
    const rect = container.getBoundingClientRect();
    if (rect.height < 1) {
      container.style.aspectRatio = "16 / 10";
      container.style.minHeight = "260px";
      container.style.maxHeight = "420px";
    }
    container.style.overflow = "hidden";
    renderer.domElement.setAttribute("role", "img");
    renderer.domElement.setAttribute("aria-label", "Conceptual 3D stack with memory slabs, logic, an interposer, vertical links, and a data tile");
    Object.assign(renderer.domElement.style, { position: "absolute", inset: "0", width: "100%", height: "100%", display: "block" });
    container.appendChild(renderer.domElement);
    if (fallback) fallback.hidden = true;

    const { width, height } = container.getBoundingClientRect();
    const w = Math.max(1, width);
    const h = Math.max(1, height);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    draw();
  } catch {
    renderer?.domElement.remove();
    renderer?.dispose();
    for (const value of geometries) value.dispose();
    for (const value of materials) value.dispose();
    if (originalStyle === null) container.removeAttribute("style");
    else container.setAttribute("style", originalStyle);
    if (fallback) fallback.hidden = originalFallbackHidden;
    return noOpApi;
  }

  const panel = container.closest('[data-lab-panel="stack"]') || container.parentElement;
  const caption = panel?.querySelector("[data-stack-caption]");
  const presetButtons = [...(panel?.querySelectorAll("[data-stack-preset]") || [])];
  const focusButtons = [...(panel?.querySelectorAll("[data-stack-layer]") || [])];
  const explodeInput = panel?.querySelector("[data-stack-explode]");
  const explodeOutput = panel?.querySelector("[data-stack-explode-value]");
  const followButton = panel?.querySelector("[data-stack-play]");
  const listeners = [];
  const listen = (target, type, handler) => {
    target?.addEventListener(type, handler);
    if (target) listeners.push(() => target.removeEventListener(type, handler));
  };
  const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
  let reduce = Boolean(reducedMotion?.matches);
  let visible = !("IntersectionObserver" in window);
  let destroyed = false;
  let frame = 0;
  let lastFrame = 0;
  let followStarted = 0;
  let followEnds = 0;
  let followPhase = 0;
  const followDuration = 1700;

  const active = () => !destroyed && visible && document.visibilityState !== "hidden";
  const shouldAnimate = (now = performance.now()) => active() && (!reduce || now < followEnds);
  const stopFrame = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    lastFrame = 0;
  };
  const animate = (now) => {
    frame = 0;
    if (!active()) { lastFrame = 0; return; }
    const dt = lastFrame ? Math.min((now - lastFrame) / 1000, 0.05) : 0;
    lastFrame = now;
    const following = now < followEnds;
    if (following) phase = (followPhase + (now - followStarted) / followDuration) % 1;
    else if (!reduce) phase = (phase + dt * 0.08) % 1;
    draw(phase, following);
    if (shouldAnimate(now)) frame = requestAnimationFrame(animate);
    else lastFrame = 0;
  };
  const syncAnimation = () => {
    if (shouldAnimate()) {
      if (!frame) frame = requestAnimationFrame(animate);
    } else stopFrame();
  };

  function setPreset(name) {
    if (!["tensor", "attention", "memory"].includes(name)) return;
    preset = name;
    packetMaterial.color.set(name === "attention" ? 0xc76d49 : name === "memory" ? 0x357e9a : 0x238e9a);
    packetMaterial.emissive.set(name === "attention" ? 0x67331f : name === "memory" ? 0x153e4b : 0x12636d);
    updateCurve();
    for (const button of presetButtons) button.classList.toggle("is-active", button.dataset.stackPreset === name);
    if (caption) caption.textContent = ({ tensor: "Tensor tile · near-memory path", attention: "Attention / KV · shared data path", memory: "Memory access · vertical path" })[name];
    draw();
  }

  function setExplode(value) {
    const amount = Number(value);
    if (!Number.isFinite(amount)) return;
    const normalized = Math.max(0, Math.min(100, amount));
    explosion = normalized / 100;
    if (explodeInput) explodeInput.value = String(normalized);
    if (explodeOutput) explodeOutput.value = `${Math.round(normalized)}%`;
    updateLayout();
    draw();
  }

  function setFocus(name) {
    if (!["all", "memory", "logic", "interconnect"].includes(name)) return;
    focus = name;
    applyFocus();
    for (const button of focusButtons) button.classList.toggle("is-active", button.dataset.stackLayer === name);
    draw();
  }

  function follow() {
    followStarted = performance.now();
    followEnds = followStarted + followDuration;
    followPhase = phase;
    syncAnimation();
  }

  for (const button of presetButtons) listen(button, "click", () => setPreset(button.dataset.stackPreset));
  for (const button of focusButtons) listen(button, "click", () => setFocus(button.dataset.stackLayer));
  listen(explodeInput, "input", () => setExplode(explodeInput.value));
  listen(followButton, "click", follow);
  listen(document, "visibilitychange", syncAnimation);
  if (reducedMotion?.addEventListener) listen(reducedMotion, "change", (event) => { reduce = event.matches; syncAnimation(); });

  const resize = () => {
    const { width, height } = container.getBoundingClientRect();
    const w = Math.max(1, width);
    const h = Math.max(1, height);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    draw();
  };
  const resizeObserver = "ResizeObserver" in window ? new ResizeObserver(resize) : null;
  if (resizeObserver) resizeObserver.observe(container);
  else listen(window, "resize", resize);

  const intersectionObserver = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
    visible = entries.some((entry) => entry.isIntersecting);
    syncAnimation();
  }, { threshold: 0.01 }) : null;
  intersectionObserver?.observe(container);
  setPreset(preset);
  setFocus(focus);
  setExplode(explodeInput?.value ?? 24);
  syncAnimation();

  return {
    setPreset,
    setExplode,
    setFocus,
    follow,
    destroy() {
      if (destroyed) return;
      destroyed = true;
      stopFrame();
      intersectionObserver?.disconnect();
      resizeObserver?.disconnect();
      for (const remove of listeners) remove();
      renderer.domElement.remove();
      renderer.dispose();
      for (const value of geometries) value.dispose();
      for (const value of materials) value.dispose();
      if (originalStyle === null) container.removeAttribute("style");
      else container.setAttribute("style", originalStyle);
      if (fallback) fallback.hidden = originalFallbackHidden;
    }
  };
}
