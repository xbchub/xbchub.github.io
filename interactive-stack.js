const maxDies = 4;
const palette = ["#287eae", "#44bcb5", "#ffdb46", "#f37832", "#b4231d"];

// Illustrative vertical thermal resistances: each interface carries the power dissipated below it.
function thermalMap(cores, dies) {
  const power = cores.map(([x,,z]) => .31 + .69 * Math.exp(-((x-.54)**2 + (z-.45)**2) / 1.45));
  const flux = [power];
  for (let d = 1; d <= dies; d++) {
    flux.push(cores.map(([x,,z], i) => flux[d-1][i] + .06 + .11 * Math.exp(-((x + .54)**2 + (z - (d%3-1)*.65)**2))));
  }
  // The illustrated path to ambient has five times the resistance of a die interface.
  const topToAmbient = 5;
  const heat = [];
  for (let d = dies; d >= 0; d--) {
    heat[d] = flux[d].map((q,i) => d === dies ? topToAmbient*q : heat[d+1][i]+q);
  }
  return heat;
}

export function mount(host, lang, THREE) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
  // Cap high-DPI fill rate while keeping the canvas sharp on ordinary displays.
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  host.innerHTML = `<div class="stack-figure">
      <div class="stack-view" tabindex="0" role="group">
        <svg class="stack-axes" viewBox="-42 -42 84 84" aria-hidden="true">
          ${["X","Y","Z"].map((axis,i) => `<g fill="${["#b55025","#087e82","#3265ad"][i]}"><line stroke-width="2"/><circle r="3"/><text text-anchor="middle" dy=".35em">${axis}</text></g>`).join("")}
        </svg>
      </div>
      <div class="stack-thermal">
        <div class="stack-layers" role="group"><strong></strong>${Array.from({length:maxDies}, (_,i) => `<button type="button">${i+1}</button>`).join("")}</div>
        <div class="stack-slices"></div>
        <div class="stack-scale"><span></span><i style="background:linear-gradient(to right,${palette})"></i><span></span></div>
      </div>
    </div>
    <div class="stack-info">
      <h4></h4><p></p>
      <div class="stack-monitor" aria-hidden="true"></div>
      <div class="stack-key"><span></span><span></span></div>
      <p class="stack-note"></p>
      <p class="stack-assumption"></p>
    </div>`;
  const view = host.querySelector(".stack-view");
  view.append(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-4, 4, 3, -3, .1, 45);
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
      : color === null ? new THREE.MeshBasicMaterial() : new THREE.MeshStandardMaterial({ color, roughness: .43, metalness: .24 });
    const mesh = new THREE.InstancedMesh(slab, material, positions.length);
    positions.forEach(([x,y,z], i) => mesh.setMatrixAt(i, transform.makeScale(...size).setPosition(x,y,z)));
    if (overlay) mesh.frustumCulled = false;
    parent.add(mesh);
    return mesh;
  }
  const cores = grid(4, 4, 1.07, .89, 0);
  const peak = Math.max(...thermalMap(cores, maxDies)[0]);
  const banks = grid(2, 2, .46, .37, 0);
  const bankPads = cores.flatMap(([x,,z]) => banks.map(([dx,,dz]) => [x+dx, .113, z+dz]));
  const faces = [], pads = [];
  for (let i = 0; i < maxDies + 2; i++) {
    const tier = new THREE.Group();
    tiers.push(tier);
    stack.add(tier);
    const [w, d] = i === 0 ? [5.18, 4.21] : i === 1 ? [4.65, 3.91] : [4.39, 3.66];
    const surface = i === 0 ? 0x38516b : i === 1 ? 0x843e2c : 0x17616d;
    faces.push(blocks(tier, surface, [w, .135, d], [[0, 0, 0]]));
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
    pads.push(blocks(tier, null, [.424, .048, .335], bankPads));
    blocks(tier, i === 1 ? 0x733c29 : 0x225867, [.014, .012, .28], bankPads.flatMap(([x,,z]) =>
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
  const pins = tiers.map((_,level) => {
    const pin = document.createElement("span");
    pin.className = `stack-pin ${level < 2 ? "pin-left" : ""}`;
    pin.textContent = `DRAM ${level-1}`;
    view.append(pin);
    return pin;
  });
  let clock = .46;
  let frame = 0;
  let last = 0;
  let active = false;
  let drag;
  let dies = maxDies, yaw = .52, elevation = .39, roll = 0;
  const axes = view.querySelector(".stack-axes");
  const slices = host.querySelector(".stack-slices");
  const buttons = host.querySelectorAll(".stack-layers button");
  const ramp = palette.map(hex => new THREE.Color(hex));
  const outline = new THREE.LineSegments(new THREE.EdgesGeometry(slab), new THREE.LineBasicMaterial({color:0x172f40, transparent:true, depthTest:false}));
  outline.renderOrder = 4;
  outline.visible = false;
  stack.add(outline);

  function configure() {
    highlight(0);
    const gap = Math.min(1.16, 3.45 / dies + .10);
    tiers.forEach((tier, i) => {
      tier.visible = i <= dies+1;
      tier.position.y = .20 - dies*gap/2 + (i ? (i-1)*gap : -.48);
    });
    vias.position.y = .20;
    vias.scale.y = dies * gap;
    buttons.forEach((button,i) => button.setAttribute("aria-pressed", String(i+1 === dies)));
    const maps = thermalMap(cores, dies);
    slices.innerHTML = maps.map((map, d) => {
      const tiles = map.map((value, i) => {
        const v = value / peak * (ramp.length - 1);
        const low = Math.min(Math.floor(v), ramp.length - 2);
        const color = ramp[low].clone().lerp(ramp[low+1],v-low);
        banks.forEach((_, b) => pads[d].setColorAt(i*banks.length+b, color));
        return `<i style="background:#${color.getHexString()}"></i>`;
      });
      pads[d].instanceColor.needsUpdate = true;
      return `<div data-level="${d+1}"><div>${tiles.join("")}</div><span>${d ? `D${d}` : pins[1].textContent}</span></div>`;
    }).join("");
    layout();
  }
  function draw() {
    cores.forEach(([baseX,,baseZ],i) => {
      const t = clock * (.43 + (i%5) * .017) + i * .38197;
      const cycle = Math.floor(t);
      const phase = t - cycle;
      const up = phase < .4;
      const die = 1 + (cycle + i) % dies;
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
      const label = `${up ? "↑" : "↓"} D${die}·${bank}`;
      cell.classList.toggle("request", up);
      if (cell.lastChild.textContent !== label) cell.lastChild.textContent = label;
    });
    for (const mesh of [bus, pulses, heads]) mesh.instanceMatrix.needsUpdate = true;
    pulses.instanceColor.needsUpdate = true;
    renderer.render(scene,camera);
  }
  function layout() {
    const {clientWidth:w, clientHeight:h} = view;
    if (!w || !h) return;
    camera.position.setFromSphericalCoords(14, Math.PI/2 - elevation, yaw);
    camera.lookAt(0,0,0);
    camera.rotateZ(roll);
    camera.updateMatrixWorld();
    // Fit the projected corners, including the larger interposer, at any viewing angle.
    const bounds = new THREE.Box3();
    const corners = tiers.slice(0,dies+2).map((tier,i) => {
      const extent = new THREE.Box3();
      const width = [5.22,4.72][i] || 4.45, depth = [4.26,3.97][i] || 3.72;
      for (const [x,,z] of grid(2,2,width,depth,0)) {
        for (const dy of [-.19,.29]) extent.expandByPoint(new THREE.Vector3(x,tier.position.y+dy,z).applyMatrix4(camera.matrixWorldInverse));
      }
      bounds.union(extent);
      return extent;
    });
    const size = bounds.getSize(new THREE.Vector3()), center = bounds.getCenter(new THREE.Vector3());
    const scale = Math.min((w - (w < 690 ? 24 : 206))/size.x, (h - 18)/size.y);
    camera.top = center.y + h/(2*scale);
    camera.bottom = center.y - h/(2*scale);
    camera.right = center.x + w/(2*scale);
    camera.left = center.x - w/(2*scale);
    camera.updateProjectionMatrix();
    const separation = Math.cos(elevation)*Math.cos(roll)*scale;
    pins.forEach((pin, i) => {
      pin.hidden = i > dies+1 || Math.abs(roll) > .35 || separation * (i < 2 ? .48 : vias.scale.y/dies) < 19;
      if (pin.hidden) return;
      const edge = i < 2 ? center.x-corners[i].min.x : corners[i].max.x-center.x;
      pin.style.top = `${h/2 + center.y*scale - tiers[i].position.y*separation}px`;
      pin.style.width = `${w/2 - edge*scale}px`;
    });
    [...axes.children].forEach((g,i) => {
      const {x,y} = new THREE.Vector3().setComponent(i,1).transformDirection(camera.matrixWorldInverse);
      const [line,tip,label] = g.children;
      line.setAttribute("stroke",g.getAttribute("fill"));
      line.setAttribute("x2",x*25);
      line.setAttribute("y2",-y*25);
      tip.setAttribute("cx",x*25);
      tip.setAttribute("cy",-y*25);
      const radius = Math.hypot(x,y);
      label.style.visibility = radius < .25 ? "hidden" : "visible";
      label.setAttribute("x",x*35/(radius || 1));
      label.setAttribute("y",-y*35/(radius || 1));
    });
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
    host.querySelector("h4").textContent = zh ? "垂直并行访存" : "Parallel vertical access";
    host.querySelector("h4 + p").textContent = zh ? "在这个映射示例中，各核并行读取上方 DRAM 分区的权重块，减少推理时的横向数据搬运。" : "In this mapping, cores read weight tiles in parallel from the DRAM directly above them, reducing lateral data movement during inference.";
    host.querySelector(".stack-note").textContent = zh ? "C 为逻辑核，D2·3 表示第 2 层的本地 bank 3。" : "C denotes a core. D2·3 is local bank 3 on DRAM die 2.";
    host.querySelector(".stack-key span").textContent = zh ? "↑ 读请求" : "↑ Read request";
    host.querySelector(".stack-key span + span").textContent = zh ? "↓ 权重返回" : "↓ Weight return";
    const countLabel = zh ? "DRAM 层数" : "DRAM dies";
    host.querySelector(".stack-layers strong").textContent = countLabel;
    host.querySelector(".stack-layers").setAttribute("aria-label", countLabel);
    host.querySelector(".stack-scale span").textContent = zh ? "相对温升 · 低" : "Relative rise · low";
    host.querySelector(".stack-scale span:last-child").textContent = zh ? "高" : "high";
    host.querySelector(".stack-assumption").textContent = zh ? "热分布示意：各层 DRAM 负载相近，热量经顶部散出。堆叠越高，顶部要排出的热量越多，底部逻辑层的热点也越明显。" : "Thermal illustration: each DRAM die adds a similar load. In a taller stack, more heat flows through the top and the logic die runs hotter.";
    view.title = zh ? "拖动旋转，拖动坐标轴或按住 Shift 拖动可绕视线旋转。双击复位。" : "Drag to rotate. Drag the axes or Shift-drag to roll. Double-click to reset.";
    view.setAttribute("aria-label", zh ? "三维堆叠。方向键旋转，Shift 加左右键滚转，Home 复位。" : "3D stack. Arrow keys rotate, Shift plus left or right rolls, Home resets.");
    pins[1].textContent = zh ? "逻辑层" : "Logic";
    pins[0].textContent = zh ? "中介层" : "Interposer";
    configure();
  }
  buttons.forEach((button,i) => button.addEventListener("click", () => {
    dies = i+1;
    configure();
  }));
  const ray = new THREE.Raycaster();
  function highlight(level) {
    if ((outline.visible ? outline.userData.level : 0) === level) return;
    outline.visible = level > 0;
    outline.userData.level = level;
    if (level) {
      outline.position.y = tiers[level].position.y + .03;
      outline.scale.set(level === 1 ? 4.7 : 4.45, .27, level === 1 ? 3.97 : 3.72);
    }
    [...slices.children].forEach((el,i) => el.classList.toggle("is-hot", i+1 === level));
    pins.forEach((pin,i) => pin.classList.toggle("is-hot", level && i === level));
    draw();
  }
  slices.addEventListener("pointerover", event => highlight(Number(event.target.closest("[data-level]")?.dataset.level || 0)));
  slices.addEventListener("pointerleave", () => highlight(0));
  function rotate(x,y,z) {
    yaw += x;
    elevation = THREE.MathUtils.clamp(elevation+y, .09, 1.42);
    roll = THREE.MathUtils.clamp(roll+z, -Math.PI/2, Math.PI/2);
    layout();
  }
  function reset() { rotate(.52-yaw,.39-elevation,-roll); }
  view.addEventListener("dblclick", reset);
  view.addEventListener("keydown", event => {
    if (event.key === "Home") reset();
    else {
      const dx = (event.key === "ArrowLeft") - (event.key === "ArrowRight");
      const dy = (event.key === "ArrowUp") - (event.key === "ArrowDown");
      if (!dx && !dy) return;
      rotate(event.shiftKey ? 0 : dx*.14, dy*.09, event.shiftKey ? dx*.14 : 0);
    }
    event.preventDefault();
  });
  view.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    highlight(0);
    drag = {x:event.clientX, y:event.clientY, roll:event.shiftKey || axes.contains(event.target)};
    view.setPointerCapture(event.pointerId);
  });
  view.addEventListener("pointermove",event=>{
    if (!event.isPrimary) return;
    if (!drag) {
      if (event.pointerType !== "mouse") return;
      const rect = view.getBoundingClientRect();
      ray.setFromCamera({x:2*(event.clientX-rect.left)/rect.width-1, y:1-2*(event.clientY-rect.top)/rect.height},camera);
      const hit = ray.intersectObjects(faces.slice(1,dies+2),false)[0];
      highlight(hit ? faces.indexOf(hit.object) : 0);
      return;
    }
    const dx = event.clientX-drag.x, dy = event.clientY-drag.y;
    drag.x = event.clientX;
    drag.y = event.clientY;
    if (drag.roll) rotate(0,0,(dx-dy)*.009);
    else rotate(-dx*.009,dy*.007,0);
  });
  view.addEventListener("pointerleave", () => highlight(0));
  view.addEventListener("lostpointercapture",()=>{ drag = null; });
  new ResizeObserver(layout).observe(view);
  setLanguage(lang);
  return {setActive,setLanguage};
}
