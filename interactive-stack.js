export function mount(host, lang, THREE) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  host.innerHTML = `<div class="stack-view" role="img"></div>
    <div class="stack-info">
      <h4></h4><p></p>
      <div class="stack-monitor" aria-hidden="true"></div>
      <div class="stack-key"><span></span><span></span></div>
      <p class="stack-note"></p>
      <label class="stack-spread"><span></span><input type="range" min="0" max="100" value="58"></label>
    </div>`;
  const view = host.querySelector(".stack-view");
  view.append(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-4, 4, 3, -3, .1, 45);
  camera.position.set(5.4, 5.8, 10);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();
  scene.add(new THREE.HemisphereLight(0xfffdf6, 0xa1b5cc, 2.2));
  const sun = new THREE.DirectionalLight(0xfff9ef, 2.35);
  sun.position.set(-3, 7, 4);
  scene.add(sun);
  const stack = new THREE.Group();
  scene.add(stack);
  const slab = new THREE.BoxGeometry();
  const tiers = [];
  const transform = new THREE.Matrix4();
  const grid = (w, h, dx, dz, y) => Array.from({ length: w * h }, (_, i) => [
    (i % w - (w - 1) / 2) * dx, y, (Math.floor(i / w) - (h - 1) / 2) * dz
  ]);
  function blocks(parent, color, size, positions, overlay = false) {
    const material = overlay
      ? new THREE.MeshBasicMaterial({ color, depthTest: false, depthWrite: false, transparent: true })
      : new THREE.MeshStandardMaterial({ color, roughness: .43, metalness: .24 });
    const mesh = new THREE.InstancedMesh(slab, material, positions.length);
    positions.forEach(([x,y,z], i) => mesh.setMatrixAt(i, transform.makeScale(...size).setPosition(x,y,z)));
    if (overlay) mesh.frustumCulled = false;
    parent.add(mesh);
    return mesh;
  }
  const cores = grid(4, 4, 1.07, .89, 0);
  const banks = grid(2, 2, .46, .37, 0);
  const bankPads = cores.flatMap(([x,,z]) => banks.map(([dx,,dz]) => [x+dx, .113, z+dz]));
  for (let i = 0; i < 5; i++) {
    const tier = new THREE.Group();
    tiers.push(tier);
    stack.add(tier);
    const [w, d] = i === 0 ? [5.18, 4.21] : i === 1 ? [4.65, 3.91] : [4.39, 3.66];
    const surface = [0x38516b, 0xb55932, 0x17616d, 0x207981, 0x2f8789][i];
    blocks(tier, surface, [w, .135, d], [[0, 0, 0]]);
    blocks(tier, i < 2 ? 0xe6aa63 : 0x91d8c7, [w+.01, .013, d+.01], [[0, .059, 0]]);
    blocks(tier, 0x1b3240, [w-.06, .026, d-.06], [[0, -.08, 0]]);
    if (!i) {
      blocks(tier, 0xbb8d52, [.106, .082, .106], grid(21, 17, .24, .24, -.132));
      blocks(tier, 0xd5b278, [.014, .01, d-.08], grid(33, 1, .15, 0, .075));
      blocks(tier, 0xd5b278, [w-.09, .01, .012], grid(1, 23, 0, .17, .081));
      continue;
    }
    blocks(tier, i === 1 ? 0xf1af67 : 0x9ad8be, [.998, .026, .822], cores.map(([x,,z])=>[x,.08,z]));
    blocks(tier, i === 1 ? 0x8e4327 : 0x164452, [.97, .024, .797], cores.map(([x,,z])=>[x,.1,z]));
    blocks(tier, i === 1 ? 0xf09550 : 0x428b8a, [.414, .048, .323], bankPads);
    blocks(tier, i === 1 ? 0xab5224 : 0x225867, [.039, .012, .28], bankPads.flatMap(([x,,z]) =>
      Array.from({length:6}, (_,k)=>[x + (k-2.5)*.065,.144,z])));
    blocks(tier, 0xf2b25b, [.043,.022,.045], cores.map(([x,,z])=>[x,.137,z]));
    blocks(tier, i === 1 ? 0xf5c891 : 0xa7e0cf, [.027,.052,.013], grid(48,1,.088,0,0).map(([x])=>[x,0,d/2]));
  }
  const vias = new THREE.Group();
  stack.add(vias);
  blocks(vias, 0xc0864c, [.034,1,.034], cores.flatMap(([x,,z])=>grid(2,2,.963,.796,0).map(([dx,,dz])=>[x+dx,0,z+dz])));
  const bus = blocks(stack, 0xf6ffff, [1,1,1], cores, true);
  bus.material.opacity = .50;
  bus.renderOrder = 1;
  const pulses = blocks(stack, 0xffffff, [1,1,1], cores, true);
  pulses.renderOrder = 2;
  const heads = blocks(stack, 0xffffff, [1,1,1], cores, true);
  heads.renderOrder = 3;
  const request = new THREE.Color(0xff9b26);
  const response = new THREE.Color(0x07eeef);
  const monitor = host.querySelector(".stack-monitor");
  const cells = cores.map((_, i) => {
    const el = document.createElement("div");
    el.innerHTML = `<small>C${String(i).padStart(2,"0")}</small><b></b>`;
    monitor.append(el);
    return el;
  });
  const pins = [4,3,2,1,0].map(level => {
    const pin = document.createElement("span");
    pin.className = `stack-pin ${level < 2 ? "pin-left" : ""}`;
    pin.textContent = ["Interposer", "Logic", "DRAM 1", "DRAM 2", "DRAM 3"][level];
    view.append(pin);
    return {level,pin};
  });
  let clock = .46;
  let frame = 0;
  let last = 0;
  let active = false;
  let drag;
  const slider = host.querySelector("input");
  function draw() {
    cores.forEach(([baseX,,baseZ],i) => {
      const t = clock * (.43 + (i%5) * .017) + i * .38197;
      const cycle = Math.floor(t);
      const phase = t - cycle;
      const up = phase < .4;
      const die = 1 + (cycle + 2*i) % 3;
      const bank = (cycle * 3 + i + Math.floor(i/4)) % 4;
      // A transaction stays inside one core footprint, at a fixed x/z on the way up and back.
      const x = baseX + banks[bank][0];
      const z = baseZ + banks[bank][2];
      const start = tiers[1].position.y + .13;
      const end = tiers[die+1].position.y + .15;
      const y = start + (end-start) * (up ? phase/.4 : (1-phase)/.6);
      bus.setMatrixAt(i, transform.makeScale(.019, end-start, .019).setPosition(x,(start+end)/2,z));
      pulses.setMatrixAt(i, transform.makeScale(up ? .056 : .083, up ? .16 : .25, .062).setPosition(x,y,z));
      pulses.setColorAt(i, up ? request : response);
      heads.setMatrixAt(i, transform.makeScale(.077,.046,.075).setPosition(x,y + (up ? .058 : -.102),z));
      const cell = cells[i];
      if (cell.classList.contains("request") !== up || !cell.lastChild.textContent) {
        cell.classList.toggle("request", up);
        cell.lastChild.textContent = `${up ? "↑" : "↓"} D${die}·${bank}`;
      }
    });
    for (const mesh of [bus, pulses, heads]) mesh.instanceMatrix.needsUpdate = true;
    pulses.instanceColor.needsUpdate = true;
    renderer.render(scene,camera);
  }
  function layout() {
    const {clientWidth:w, clientHeight:h} = view;
    if (!w || !h) return;
    const gap = .43 + slider.valueAsNumber * .0087;
    const y = [-1.5 * gap - .41, -1.5 * gap, -.5 * gap, .5 * gap, 1.5 * gap];
    tiers.forEach((tier,i) => { tier.position.y = y[i] + .20; });
    vias.position.y = .20;
    vias.scale.y = 3 * gap;
    const half = Math.max(2.04 + gap * 1.35, (w < 690 ? 3.52 : 4.49) * h/w);
    camera.top = half;
    camera.bottom = -half;
    camera.right = half*w/h;
    camera.left = -camera.right;
    camera.updateProjectionMatrix();
    stack.updateMatrixWorld();
    for (const {level,pin} of pins) {
      const point = tiers[level].localToWorld(new THREE.Vector3(level < 2 ? -2.2 : 2.14,0,0)).project(camera);
      pin.style.top = `${50 - point.y * 50}%`;
      pin.style.width = `${50 - Math.abs(point.x)*50}%`;
    }
    if (renderer.domElement.clientWidth && (renderer.domElement.width !== Math.floor(w*renderer.getPixelRatio()) || renderer.domElement.height !== Math.floor(h*renderer.getPixelRatio()))) renderer.setSize(w,h,false);
    draw();
  }
  function animate(now) {
    clock += last ? Math.min(now-last, 80)/1000 : 0;
    last = now;
    draw();
    frame = requestAnimationFrame(animate);
  }
  function setActive(value) {
    if (value === active) return;
    active = value;
    if (active) frame = requestAnimationFrame(animate);
    else { cancelAnimationFrame(frame); last = 0; }
  }
  function setLanguage(language) {
    const zh = language === "zh";
    host.querySelector("h4").textContent = zh ? "16 核并行访存" : "16 cores, 16 local paths";
    host.querySelector("h4 + p").textContent = zh ? "推理时，权重分块放在各核正上方的 DRAM 分区。多个核同时取数，减少片内长距离搬运，提高总访存带宽。" : "Each core reads its own weight tiles from the DRAM directly above it. Parallel vertical paths increase aggregate bandwidth and reduce long transfers across the die.";
    host.querySelector(".stack-note").textContent = zh ? "C 为逻辑核，D2·3 表示第 2 层的本地 bank 3。" : "C denotes a core. D2·3 is local bank 3 on DRAM die 2.";
    host.querySelector(".stack-key span").textContent = zh ? "↑ 读请求" : "↑ Read request";
    host.querySelector(".stack-key span + span").textContent = zh ? "↓ 权重返回" : "↓ Weight return";
    host.querySelector("label span").textContent = zh ? "层间距" : "Layer spacing";
    view.setAttribute("aria-label", zh ? "三层 DRAM 与 4×4 逻辑核垂直对齐的示意图" : "Three DRAM dies vertically aligned with a 4 by 4 array of logic cores");
    pins[3].pin.textContent = zh ? "逻辑层" : "Logic";
    pins[4].pin.textContent = zh ? "中介层" : "Interposer";
  }
  slider.addEventListener("input",layout);
  view.addEventListener("pointerdown", event => {
    if (!event.isPrimary) return;
    drag = [event.clientX,stack.rotation.y];
    view.setPointerCapture(event.pointerId);
  });
  view.addEventListener("pointermove",event=>{
    if (!drag || !event.isPrimary) return;
    stack.rotation.y = Math.max(-.68, Math.min(.74, drag[1]+(event.clientX-drag[0])*.008));
    layout();
  });
  view.addEventListener("lostpointercapture",()=>{ drag = null; });
  new ResizeObserver(layout).observe(view);
  setLanguage(lang);
  layout();
  return {setActive,setLanguage};
}
