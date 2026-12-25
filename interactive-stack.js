const THREE_URL = "https://cdn.jsdelivr.net/npm/three@0.161.0/build/three.module.js";

export async function mountStack(container) {
  const THREE = await import(THREE_URL);
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-4, 4, 3, -3, 0.1, 40);
  camera.position.set(4.8, 4.4, 8);
  camera.lookAt(0, 0, 0);
  scene.add(new THREE.HemisphereLight(0xe4faff, 0x7a889f, 2.1));
  const key = new THREE.DirectionalLight(0xfff7db, 2.6);
  key.position.set(-3, 6, 3);
  scene.add(key);
  const stack = new THREE.Group();
  scene.add(stack);
  const slab = new THREE.BoxGeometry();
  const tiers = [];
  const links = new THREE.Group();
  stack.add(links);

  // Repeated features on a die share one draw call per material.
  function blocks(parent, color, size, positions) {
    const surface = new THREE.MeshStandardMaterial({ color, roughness: 0.44, metalness: 0.22 });
    const mesh = new THREE.InstancedMesh(slab, surface, positions.length);
    positions.forEach(([x, y, z], i) => mesh.setMatrixAt(i, new THREE.Matrix4().makeScale(...size).setPosition(x, y, z)));
    parent.add(mesh);
    return mesh;
  }
  const grid = (nx, nz, dx, dz, height) => Array.from({ length: nx * nz }, (_, i) => [
    (i % nx - (nx - 1) / 2) * dx, height, (Math.floor(i / nx) - (nz - 1) / 2) * dz
  ]);
  const contacts = grid(13, 2, .27, .1, 0).map(([x, y, z]) => [x, y, Math.sign(z) * 1.19]);
  for (let i = 0; i < 5; i++) {
    const tier = new THREE.Group();
    tiers.push(tier);
    stack.add(tier);
    const substrate = i === 0;
    const isLogic = i === 1;
    const [w, d] = substrate ? [4.55, 3.1] : isLogic ? [3.98, 2.78] : [3.68, 2.48];
    blocks(tier, [0x24374a, 0x934a30, 0x174951, 0x175765, 0x1c6573][i], [w, .17, d], [[0, 0, 0]]);
    blocks(tier, [0xaf9265, 0xf6a96c, 0x62cfbc, 0x65d5c9, 0x8ce3d5][i], [w + .02, .026, d + .02], [[0, .069, 0]]);
    blocks(tier, 0x101e29, [w - .06, .025, d - .06], [[0, -.096, 0]]);
    if (substrate) {
      blocks(tier, 0xeab774, [.105, .085, .105], grid(18, 12, .245, .25, -.146));
      blocks(tier, 0xad8d61, [.017, .014, 2.99], grid(29, 1, .15, 0, .091));
      blocks(tier, 0xd3b474, [4.43, .016, .014], grid(1, 15, 0, .19, .098));
    } else {
      blocks(tier, 0xe9bd7f, [.15, .028, .07], contacts.map(([x,,z]) => [x, .098, z]));
      const banks = grid(4, 3, .84, .72, .116);
      blocks(tier, isLogic ? 0xf9b580 : 0x73c8b5, [.785, .058, .656], banks);
      blocks(tier, isLogic ? 0x923c25 : 0x143942, [.748, .027, .617], banks.map(([x,,z]) => [x, .148, z]));
      blocks(tier, isLogic ? 0xf5a060 : 0x38918e, [.065, .01, .555], banks.flatMap(([x,,z]) =>
        Array.from({ length: 8 }, (_, k) => [x + (k - 3.5) * .087, .166, z])));
      blocks(tier, isLogic ? 0xffca93 : 0x9afbe2, [.025, .055, .018], grid(32, 1, .109, 0, 0).map(([x]) => [x, -.015, d / 2]));
    }
  }
  blocks(links, 0xdeac6a, [.036, 1, .036], contacts);
  blocks(links, 0xa1f1ec, [.035, 1, .035], grid(2, 8, 3.47, .27, 0));

  const route = new THREE.Group();
  stack.add(route);
  const ink = new THREE.MeshBasicMaterial({ transparent: true, depthTest: false, depthWrite: false, opacity: .94 });
  const glow = ink.clone();
  glow.opacity = .18;
  const white = ink.clone();
  white.color.set(0xffffff);
  const beads = Array.from({ length: 7 }, (_, i) => {
    const bead = new THREE.Mesh(slab, i === 0 ? white : ink);
    bead.scale.setScalar(i === 0 ? .122 : .083 - i * .009);
    bead.renderOrder = 5;
    stack.add(bead);
    return bead;
  });
  const halo = new THREE.Mesh(slab, glow);
  halo.scale.setScalar(2);
  halo.renderOrder = 6;
  beads[0].add(halo);
  const paths = {
    tensor: { color: 0xffb350, points: [[4, -1.26, -.72], [4, -1.26, 1.19], [1, -1.26, 1.19], [1, -.42, 1.19], [1, -.42, .72]] },
    attention: { color: 0x9ad5ff, points: [[1, .42, .72], [1, .81, 1.19], [3, .81, 1.19], [3, .81, 0], [3, -.81, 0], [3, -.81, 1.19], [1, -.81, 1.19], [1, -.81, .72]] },
    memory: { color: 0xff96bd, points: [[0, 2.19, 1.5], [0, 1.35, 1.19], [4, 1.35, 1.19], [4, 1.35, 0], [4, .42, 0]] }
  };
  let preset = "tensor";
  let spacing = .54;
  let curve;
  let phase = 0;
  let aspect = 1;
  let followTime = 0;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const pins = [4, 1, 0].map((level, i) => {
    const pin = document.createElement("span");
    pin.className = `stack-pin pin-${level}`;
    pin.textContent = ["DRAM × 3", "LOGIC", "INTERPOSER"][i];
    container.append(pin);
    return { level, pin };
  });
  function frameCamera() {
    const half = Math.max(1.62 + 1.82 * spacing, 3.05 / aspect);
    camera.top = half;
    camera.bottom = -half;
    camera.right = half * aspect;
    camera.left = -camera.right;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    stack.updateMatrixWorld();
    for (const { level, pin } of pins) {
      const point = tiers[level].localToWorld(new THREE.Vector3(level === 0 ? -2.2 : 1.84, 0, 0)).project(camera);
      pin.style.top = `${50 - point.y * 50}%`;
      pin.style.setProperty("--stem", `${Math.max(0, 50 - Math.abs(point.x) * 50)}%`);
    }
  }
  function updateRoute() {
    const { color, points } = paths[preset];
    ink.color.set(color);
    glow.color.set(color);
    const nodes = points.map(([i, x, z]) => new THREE.Vector3(x, tiers[i].position.y + .19, z));
    curve = new THREE.CurvePath();
    nodes.slice(1).forEach((p, i) => curve.add(new THREE.LineCurve3(nodes[i], p)));
    for (const child of route.children) child.geometry.dispose();
    route.clear();
    for (const [radius, material, order] of [[.057, glow, 2], [.016, ink, 3]]) {
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 100, radius, 6), material);
      tube.renderOrder = order;
      route.add(tube);
    }
  }
  function draw() {
    beads.forEach((bead, i) => {
      bead.position.copy(curve.getPoint(Math.max(0, phase - i * .012)));
      bead.visible = !i || phase > i * .012;
    });
    renderer.render(scene, camera);
  }
  function setPreset(name) {
    preset = name;
    phase = .12;
    followTime = 0;
    updateRoute();
    draw();
  }
  function setExplode(value) {
    spacing = .385 + value * .0059;
    tiers.forEach((tier, i) => { tier.position.y = (i - 2) * spacing; });
    links.scale.y = 4 * spacing;
    frameCamera();
    updateRoute();
    draw();
  }
  function setFocus(name) {
    [...tiers, links].forEach((layer, i) => {
      const kind = i === 5 ? "interconnect" : i > 1 ? "memory" : "logic";
      const dim = name !== "all" && name !== kind;
      for (const { material } of layer.children) {
        material.transparent = dim;
        material.depthWrite = !dim;
        material.opacity = dim ? .1 : 1;
      }
    });
    draw();
  }

  let frame = 0;
  let last = 0;
  let visible = false;
  function animate(now) {
    frame = 0;
    const dt = last ? Math.min(64, now - last) : 0;
    last = now;
    if (followTime) {
      followTime = Math.max(0, followTime - dt);
      phase = 1 - followTime / 3200;
      beads[0].scale.setScalar(followTime ? .19 : .122);
    } else phase = (phase + dt / 5900) % 1;
    draw();
    sync();
  }
  function sync() {
    if (visible && !document.hidden && (!reduced.matches || followTime)) {
      if (!frame) frame = requestAnimationFrame(animate);
    } else {
      cancelAnimationFrame(frame);
      last = frame = 0;
    }
  }
  function follow() {
    followTime = 3200;
    sync();
  }
  let drag;
  container.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary) return;
    drag = { x: event.clientX, angle: stack.rotation.y };
    container.setPointerCapture(event.pointerId);
  });
  container.addEventListener("pointermove", (event) => {
    if (!drag || !event.isPrimary) return;
    stack.rotation.y = Math.max(-.74, Math.min(.76, drag.angle + (event.clientX - drag.x) * .008));
    frameCamera();
    draw();
  });
  container.addEventListener("lostpointercapture", () => { drag = null; });
  container.append(renderer.domElement);
  container.parentElement.querySelector(".stack-fallback").hidden = true;
  new ResizeObserver(([{ contentRect: { width, height } }]) => {
    if (!width || !height) return;
    aspect = width / height;
    renderer.setSize(width, height, false);
    frameCamera();
    draw();
  }).observe(container);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(container);
  document.addEventListener("visibilitychange", sync);
  reduced.addEventListener("change", sync);
  return { setPreset, setExplode, setFocus, follow };
}
