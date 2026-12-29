const count = 128;
const temperatures = [1, 2, 3, 5, 8, 13];
const colors = ["#3265ad", "#087e82", "#6a90c4", "#47a69c", "#c05828", "#9d463a"];
const stepMs = 140;
const exchangeEvery = 8;
const endStep = 240;

const labels = {
  en: {
    title: "Topology network", mode: "Topology", dense: "Dense", lattice: "Lattice", bipartite: "Bipartite",
    graph: "3D topology network, lowest-energy configuration observed", spins: "spins", edges: "couplings",
    best: "Best so far", parallel: "Parallel tempering", swaps: "Exchanges", step: "Step",
    trail: "Replica exchanges across temperature levels", trailAction: "Click to trace how replicas move across temperatures",
    plot: "Energy at high and low temperature and lowest energy seen at any temperature", plotAction: "Click to compare the energy traces",
    topologyInsight: {
      dense: "Dense: many couplings compete, stressing global search.",
      lattice: "Lattice: regular local couplings show how candidates spread.",
      bipartite: "Bipartite: two groups test cross-group compatibility."
    },
    trailInsight: "Each colored path is one replica; exchanges let multiple temperatures explore together.",
    plotInsight: "A falling energy means a better candidate under this model; the teal line keeps the best seen.",
    hot: "Hot", cold: "Cold", energy: "Energy"
  },
  zh: {
    title: "拓扑网络", mode: "拓扑", dense: "稠密", lattice: "晶格", bipartite: "二分图",
    graph: "三维拓扑网络，本轮已找到的最低能量构型", spins: "个自旋", edges: "条耦合边",
    best: "本轮最低", parallel: "并行回火", swaps: "交换次数", step: "步数",
    trail: "不同温度之间的副本交换轨迹", trailAction: "点击查看副本如何在不同温度间移动",
    plot: "高温、低温与所有温度下本轮已找到的最低能量", plotAction: "点击比较各条能量轨迹",
    topologyInsight: {
      dense: "稠密：大量耦合相互竞争，用来检验全局搜索。",
      lattice: "晶格：规则的局部耦合，观察候选解如何扩散。",
      bipartite: "二分图：两组节点只跨组连接，检验跨群兼容性。"
    },
    trailInsight: "每条彩色轨迹是一份副本；交换让多个温度一起探索。",
    plotInsight: "能量下降表示当前模型下更好的候选；青绿色曲线保留已见最低值。",
    hot: "高温", cold: "低温", energy: "能量"
  }
};

const svgNamespace = "http://www.w3.org/2000/svg";

function chartLayers(svg) {
  let visual = Array.from(svg.children).find(child => child.hasAttribute("data-solver-visual"));
  let hit = Array.from(svg.children).find(child => child.hasAttribute("data-solver-hit-layer"));
  if (!visual) {
    visual = document.createElementNS(svgNamespace, "g");
    visual.setAttribute("data-solver-visual", "");
    visual.setAttribute("pointer-events", "none");
    svg.append(visual);
  }
  if (!hit) {
    hit = document.createElementNS(svgNamespace, "g");
    hit.setAttribute("data-solver-hit-layer", "");
    svg.append(hit);
  }
  return { visual, hit };
}

function hitTarget(hitLayer, key, value, className) {
  const valueString = String(value);
  const datasetKey = `solver${key[0].toUpperCase()}${key.slice(1)}`;
  let target = Array.from(hitLayer.children).find(child =>
    child.dataset.solverHit === key && child.dataset[datasetKey] === valueString);
  if (!target) {
    target = document.createElementNS(svgNamespace, "path");
    target.dataset.solverHit = key;
    target.dataset[datasetKey] = valueString;
    target.setAttribute("tabindex", "0");
    target.setAttribute("focusable", "true");
    target.setAttribute("role", "button");
    target.setAttribute("aria-pressed", "false");
    target.setAttribute("fill", "none");
    target.setAttribute("stroke", "transparent");
    target.setAttribute("pointer-events", "stroke");
    target.setAttribute("vector-effect", "non-scaling-stroke");
    hitLayer.append(target);
  }
  target.setAttribute("class", `solver-hit-target ${className}`);
  target.setAttribute("stroke-width", "14");
  return target;
}

function randomSource(seed) {
  return () => {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    return (seed >>> 0) / 4294967296;
  };
}

function makeGraph(name) {
  const random = randomSource(0x42a5bc);
  const edges = [];
  const points = Array.from({ length: count }, (_, i) => {
    if (name === "lattice") return [i % 4 - 1.5, 1.5 - Math.floor(i / 4) % 4, Math.floor(i / 16) - 3.5];
    if (name === "bipartite") {
      const index = i % 64;
      const twist = i < 64 ? 0 : Math.PI / 7;
      const angle = index * Math.PI * 2 / 64 + twist;
      const radius = 1.38 + .08 * Math.sin(index * 3);
      return [i < 64 ? -1.25 : 1.25, radius * Math.cos(angle), radius * Math.sin(angle)];
    }
    const y = 1 - (2 * i + 1) / count;
    const r = Math.sqrt(1 - y * y);
    const angle = i * Math.PI * (3 - Math.sqrt(5));
    return [r * Math.cos(angle), y, r * Math.sin(angle)];
  });
  for (let a = 0; a < count; a++) {
    for (let b = a + 1; b < count; b++) {
      if (name === "lattice" && points[a].reduce((d, x, i) => d + Math.abs(x - points[b][i]), 0) !== 1) continue;
      if (name === "bipartite") {
        if (a >= 64 || b < 64) continue;
        const offset = (b - 64 - a + 64) % 64;
        if (offset !== 0 && offset !== 1 && offset !== 63) continue;
      }
      if (name === "dense" && random() > 0.12) continue;
      const weight = (random() < 0.5 ? -1 : 1) * (1 + Math.floor(random() * 3));
      edges.push([a, b, weight]);
    }
  }
  return { name, points, edges };
}

// Each undirected coupling appears once in E = −Σ Jᵢⱼ sᵢ sⱼ.
function energyOf(spins, edges) {
  return edges.reduce((energy, [a, b, J]) => energy - J * spins[a] * spins[b], 0);
}

function flipCost(spins, edges, site) {
  let field = 0;
  for (const [a, b, J] of edges) {
    if (site === a) field += J * spins[b];
    if (site === b) field += J * spins[a];
  }
  return 2 * spins[site] * field;
}

function record(run) {
  for (const replica of run.replicas) {
    if (!run.best || replica.energy < run.best.energy) {
      run.best = { energy: replica.energy, spins: replica.spins.slice() };
    }
  }
  run.history.push([run.replicas[0].energy, run.replicas.at(-1).energy, run.best.energy]);
}

function start(graph, random) {
  const replicas = temperatures.map((_, id) => {
    const spins = Array.from({ length: count }, () => random() < 0.5 ? 1 : -1);
    return { id, spins, energy: energyOf(spins, graph.edges) };
  });
  const run = { graph, random, replicas, history: [], orders: [replicas.map(r => r.id)], swaps: 0 };
  record(run);
  return run;
}

function advance(run) {
  const { replicas, random, graph, orders } = run;
  for (const [slot, replica] of replicas.entries()) {
    const site = Math.floor(random() * count);
    const delta = flipCost(replica.spins, graph.edges, site);
    if (delta <= 0 || random() < Math.exp(-delta / temperatures[slot])) {
      replica.spins[site] *= -1;
      replica.energy += delta;
    }
  }
  if (run.history.length % exchangeEvery === 0) {
    // Temperatures stay fixed; exchange whole configurations on disjoint neighboring pairs.
    for (let i = (orders.length - 1) % 2; i + 1 < replicas.length; i += 2) {
      const [left, right] = [replicas[i], replicas[i + 1]];
      const logRatio = (1 / temperatures[i] - 1 / temperatures[i + 1]) * (left.energy - right.energy);
      if (logRatio >= 0 || random() < Math.exp(logRatio)) {
        replicas[i] = right;
        replicas[i + 1] = left;
        run.swaps++;
      }
    }
    orders.push(replicas.map(r => r.id));
  }
  record(run);
}

function view(canvas, THREE) {
  // Project with a perspective camera; composite the fine strokes and spin signs in screen space.
  const ctx = canvas.getContext("2d", { alpha: true, desynchronized: true });
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 10);
  camera.position.z = 5;
  camera.updateMatrixWorld();
  const rotation = new THREE.Euler(0.32, -0.55, 0, "XYZ");
  let graph, vertices, projected, previous;
  let width, height;
  let drag;

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    // Cap high-DPI fill rate while keeping the canvas sharp on ordinary displays.
    const ratio = Math.min(1.5, window.devicePixelRatio || 1);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function setGraph(next) {
    graph = next;
    vertices = graph.points.map(p => new THREE.Vector3(...p));
    const radius = Math.max(...vertices.map(v => v.length()));
    for (const v of vertices) v.divideScalar(radius);
    projected = vertices.map(() => new THREE.Vector3());
    previous = null;
  }

  function line(a, b, from, to) {
    ctx.beginPath();
    ctx.moveTo(a.x + from * (b.x - a.x), a.y + from * (b.y - a.y));
    ctx.lineTo(a.x + to * (b.x - a.x), a.y + to * (b.y - a.y));
    ctx.stroke();
  }

  function draw(best, time, elapsed) {
    if (!width || !height) return;
    if (!drag) rotation.y += elapsed * 0.000085;
    const unit = Math.min(width, height);
    ctx.clearRect(0, 0, width, height);
    ctx.lineCap = "round";
    for (const [i, point] of projected.entries()) {
      point.copy(vertices[i]).applyEuler(rotation);
      const depth = point.z;
      point.project(camera);
      point.x = (width + point.x * unit) / 2;
      point.y = (height - point.y * unit) / 2;
      point.z = depth;
      if (previous && previous[i] !== best.spins[i]) point.changed = time;
    }
    previous = best.spins;
    for (const [index, [i, j, weight]] of graph.edges.entries()) {
      const a = projected[i], b = projected[j];
      const satisfied = weight * best.spins[i] * best.spins[j] > 0;
      const depth = 0.72 + 0.14 * (a.z + b.z);
      ctx.strokeStyle = weight > 0 ? "#3265ad" : "#c05828";
      ctx.lineWidth = 0.7 + Math.abs(weight) * 0.37;
      const dense = graph.name === "dense";
      ctx.globalAlpha = (dense ? (satisfied ? 0.15 : 0.045) : (satisfied ? 0.52 : 0.23)) * depth;
      line(a, b, 0, 1);
      const phase = (time * (0.00032 + Math.abs(weight) * 0.00006) + index * 0.618) % 1;
      if (phase >= (dense ? 0.08 : 0.45)) continue;
      const t = phase / (dense ? 0.08 : 0.45);
      ctx.globalAlpha = depth * Math.sin(t * Math.PI) * (satisfied ? 1 : 0.6);
      ctx.lineWidth += dense ? 1.1 : 1.4;
      line(a, b, Math.max(0, t - 0.08), t);
    }
    ctx.globalAlpha = 1;
    const depthOrder = vertices.map((_, index) => index).sort((a, b) => projected[a].z - projected[b].z);
    for (const index of depthOrder) {
      const { x, y, z, changed } = projected[index];
      const up = best.spins[index] > 0;
      const flash = Math.max(0, 1 - (time - (changed ?? -500)) / 460);
      const radius = Math.max(3.8, unit * 0.012) * (1 + z * 0.2 + 0.16 * flash);
      const ink = up ? "#087e82" : "#c05828";
      if (flash) {
        ctx.beginPath();
        ctx.arc(x, y, radius * (2.3 - flash), 0, Math.PI * 2);
        ctx.globalAlpha = flash;
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      const shade = ctx.createRadialGradient(x - radius * 0.36, y - radius * 0.46, 0, x, y, radius);
      shade.addColorStop(0, up ? "#65cabc" : "#ffb17b");
      shade.addColorStop(0.64, ink);
      shade.addColorStop(1, up ? "#025358" : "#8d3915");
      ctx.fillStyle = shade;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "white";
      ctx.stroke();
      const r = radius * 0.38;
      ctx.lineWidth = Math.max(1.4, radius * 0.15);
      ctx.beginPath();
      ctx.moveTo(x - r, y);
      ctx.lineTo(x + r, y);
      if (up) {
        ctx.moveTo(x, y - r);
        ctx.lineTo(x, y + r);
      }
      ctx.stroke();
    }
  }

  function enableRotation(redraw) {
    canvas.addEventListener("pointerdown", event => {
      if (!event.isPrimary || event.button !== 0) return;
      drag = { x: event.clientX, y: event.clientY, pitch: rotation.x, yaw: rotation.y };
      canvas.setPointerCapture(event.pointerId);
    });
    canvas.addEventListener("pointermove", event => {
      if (!drag || !canvas.hasPointerCapture(event.pointerId)) return;
      rotation.x = drag.pitch + (event.clientY - drag.y) * 0.01;
      rotation.y = drag.yaw + (event.clientX - drag.x) * 0.01;
      redraw();
    });
    canvas.addEventListener("lostpointercapture", () => { drag = null; });
    canvas.addEventListener("keydown", event => {
      if (!["ArrowLeft", "ArrowRight", "ArrowDown", "ArrowUp"].includes(event.key)) return;
      event.preventDefault();
      rotation.x += (Number(event.key === "ArrowDown") - Number(event.key === "ArrowUp")) * 0.15;
      rotation.y += (Number(event.key === "ArrowRight") - Number(event.key === "ArrowLeft")) * 0.15;
      redraw();
    });
  }
  return { resize, setGraph, draw, enableRotation };
}

function drawExchanges(svg, { replicas, orders }) {
  const w = svg.clientWidth, h = svg.clientHeight;
  if (!w || !h) return;
  const { visual, hit } = chartLayers(svg);
  const row = h / temperatures.length;
  const barSpan = w < 340 ? 0 : Math.min(count * 1.25, w / 4);
  const left = 46, end = w - 86 - barSpan;
  const y = slot => (slot + 0.5) * row;
  const recent = orders.slice(-12);
  const x = i => left + i * (end - left) / Math.max(1, recent.length - 1);
  let body = "";
  for (const [slot, replica] of replicas.entries()) {
    const cy = y(slot);
    body += `<text x="0" y="${cy}">T ${temperatures[slot]}</text>
      <line class="solver-trail-grid" x1="${left}" x2="${end}" y1="${cy}" y2="${cy}"/>
      <text x="${w - 1}" y="${cy}" text-anchor="end">${replica.energy}</text>`;
    if (barSpan) {
      const pitch = barSpan / count;
      const bars = replica.spins.map((spin, i) => `M${end + 38 + i * pitch} ${cy}v${spin * -7}`).join("");
      body += `<path class="solver-trail-spins" d="${bars}" stroke="${colors[replica.id]}" stroke-width="${pitch * .88}"/>`;
    }
  }
  for (const [id, color] of colors.entries()) {
    let cy = y(recent[0].indexOf(id));
    let d = `M${left} ${cy}`;
    for (let i = 1; i < recent.length; i++) {
      const next = y(recent[i].indexOf(id));
      const mid = x(i - 0.5);
      d += `C${mid} ${cy} ${mid} ${next} ${x(i)} ${next}`;
      cy = next;
    }
    body += `<path class="solver-trail-track-underlay solver-trail-track-${id}" data-solver-replica="${id}" d="${d}" stroke="white" stroke-width="5"/>
      <path class="solver-trail-track solver-trail-track-${id}" data-solver-replica="${id}" d="${d}" stroke="${color}" stroke-width="2.25"/>
      <circle class="solver-trail-marker solver-trail-track-${id}" data-solver-replica="${id}" cx="${end}" cy="${cy}" r="4.5" fill="${color}"/>
      <text class="solver-trail-marker solver-trail-track-${id}" data-solver-replica="${id}" x="${end + 10}" y="${cy}" fill="${color}">R${id + 1}</text>`;
    const target = hitTarget(hit, "replica", id, "solver-trail-hit-target");
    target.setAttribute("d", d);
  }
  visual.innerHTML = body;
}

function drawEnergy(svg, history) {
  const w = svg.clientWidth, h = svg.clientHeight;
  if (!w || !h) return;
  const { visual, hit } = chartLayers(svg);
  const values = history.flat();
  const stride = Math.ceil((Math.max(...values) - Math.min(...values) + 4) / 40) * 10;
  const low = Math.floor((Math.min(...values) - 2) / stride) * stride;
  const high = Math.ceil((Math.max(...values) + 2) / stride) * stride;
  const steps = Math.max(20, Math.ceil((history.length - 1) / 20) * 20);
  const x = step => 43 + (w - 60) * step / steps;
  const y = value => 10 + (h - 38) * (high - value) / (high - low);
  let body = "";
  for (let value = low; value <= high; value += stride) {
    const py = y(value);
    body += `<line class="solver-plot-grid" x1="${x(0)}" x2="${x(steps)}" y1="${py}" y2="${py}"/>
      <text x="36" y="${py}" text-anchor="end">${value}</text>`;
  }
  for (let step = 0; step <= steps; step += steps / 4) {
    body += `<text x="${x(step)}" y="${h - 9}" text-anchor="middle">${step}</text>`;
  }
  for (const series of [1, 0, 2]) {
    const color = ["#3265ad", "#c05828", "#087e82"][series];
    const seriesName = series === 2 ? "best" : (series === 1 ? "hot" : "cold");
    const points = history.map((sample, i) => {
      const py = y(sample[series]).toFixed(2), px = x(i).toFixed(2);
      if (!i) return `M${px} ${py}`;
      return series === 2 ? `H${px}V${py}` : `L${px} ${py}`;
    });
    const d = points.join("");
    body += `<path class="solver-energy-series solver-energy-${seriesName} ${series === 2 ? "solver-best-path" : "solver-energy-path"}" data-solver-series="${seriesName}" d="${d}" stroke="${color}"/>
      <circle class="solver-energy-series solver-energy-${seriesName}" data-solver-series="${seriesName}" cx="${x(history.length - 1)}" cy="${y(history.at(-1)[series])}" r="3.5" fill="${color}"/>`;
    const target = hitTarget(hit, "series", seriesName, "solver-energy-hit-target");
    target.setAttribute("d", d);
  }
  visual.innerHTML = body;
}

export function mount(host, lang, THREE) {
  host.innerHTML = `
    <div class="solver-module">
      <div class="solver-network">
        <div class="solver-row">
          <strong data-solver-copy="title"></strong>
          <div class="solver-modes" role="group">
            ${["dense", "lattice", "bipartite"].map(mode => `<button type="button" data-solver-topology="${mode}" data-solver-interactive data-solver-copy="${mode}"></button>`).join("")}
          </div>
        </div>
        <canvas class="solver-stage" data-solver-stage tabindex="0" role="img"></canvas>
        <div class="solver-caption">
          <span data-solver-instance></span>
          <span class="solver-key solver-blue">J &gt; 0</span>
          <span class="solver-key solver-orange">J &lt; 0</span>
        </div>
      </div>
      <div class="solver-analysis">
        <div class="solver-row">
          <strong data-solver-copy="parallel"></strong>
          <span><span data-solver-copy="swaps"></span> <b data-solver-swaps></b></span>
        </div>
        <svg class="solver-trail" data-solver-chart="trail" data-solver-interactive tabindex="0" role="button"></svg>
        <div class="solver-row solver-axes">
          <strong data-solver-copy="energy"></strong>
          <span><span data-solver-copy="step"></span> <b data-solver-step></b></span>
        </div>
        <svg class="solver-plot" data-solver-plot data-solver-chart="plot" data-solver-interactive tabindex="0" role="button"></svg>
        <p class="solver-insight" data-solver-insight aria-live="polite" hidden></p>
        <div class="solver-legend">
          <span class="solver-key solver-orange"><span data-solver-copy="hot"></span><b data-solver-hot></b></span>
          <span class="solver-key solver-blue"><span data-solver-copy="cold"></span><b data-solver-cold></b></span>
          <span class="solver-key solver-teal"><span data-solver-copy="best"></span><b data-solver-best></b></span>
        </div>
      </div>
    </div>`;
  const query = selector => host.querySelector(selector);
  const stage = query(".solver-stage");
  const scene = view(stage, THREE);
  const trail = query(".solver-trail");
  const plot = query(".solver-plot");
  const insightLine = query("[data-solver-insight]");
  const buttons = host.querySelectorAll("[data-solver-topology]");
  const random = randomSource(0x7a31c9e5);
  let run, time = 0, accumulator = 0, frame = 0, last = 0, insight = null;

  function redraw() {
    scene.draw(run.best, time, 0);
  }

  function renderInsight() {
    const text = labels[lang];
    const trailActive = insight?.type === "trail";
    const plotActive = insight?.type === "plot";
    const topologyActive = insight?.type === "topology";
    trail.classList.toggle("solver-focus-active", trailActive);
    plot.classList.toggle("solver-focus-active", plotActive);
    trail.setAttribute("aria-pressed", String(trailActive));
    plot.setAttribute("aria-pressed", String(plotActive));
    if (trailActive) trail.setAttribute("data-solver-focus", insight.target ?? "all");
    else trail.removeAttribute("data-solver-focus");
    if (plotActive) plot.setAttribute("data-solver-focus", insight.target ?? "all");
    else plot.removeAttribute("data-solver-focus");
    for (const [chart, key] of [[trail, "replica"], [plot, "series"]]) {
      const datasetKey = `solver${key[0].toUpperCase()}${key.slice(1)}`;
      chart.querySelectorAll("[data-solver-hit]").forEach(target => {
        const active = insight?.type === chart.dataset.solverChart && insight.target === target.dataset[datasetKey];
        target.setAttribute("aria-pressed", String(active));
      });
    }
    buttons.forEach(button => {
      button.classList.toggle("solver-insight-active", topologyActive && insight.target === button.dataset.solverTopology);
    });
    if (!insight) {
      insightLine.hidden = true;
      insightLine.textContent = "";
      return;
    }
    if (insight.type === "topology") insightLine.textContent = text.topologyInsight[insight.target];
    if (insight.type === "trail") insightLine.textContent = text.trailInsight;
    if (insight.type === "plot") insightLine.textContent = text.plotInsight;
    insightLine.hidden = false;
  }

  function toggleInsight(type, target = null) {
    const same = insight?.type === type && insight?.target === target;
    insight = same ? null : { type, target };
    renderInsight();
  }

  function updateHitLabels() {
    const text = labels[lang];
    trail.querySelectorAll("[data-solver-hit]").forEach(target => {
      target.setAttribute("aria-label", `${text.trail}: R${Number(target.dataset.solverReplica) + 1}`);
    });
    plot.querySelectorAll("[data-solver-hit]").forEach(target => {
      const name = text[target.dataset.solverSeries] ?? target.dataset.solverSeries;
      target.setAttribute("aria-label", `${text.energy}: ${name}`);
    });
  }

  function charts() {
    drawExchanges(trail, run);
    drawEnergy(plot, run.history);
    updateHitLabels();
    query("[data-solver-swaps]").textContent = run.swaps;
    query("[data-solver-step]").textContent = run.history.length - 1;
    const [cold, hot, best] = run.history.at(-1);
    query("[data-solver-hot]").textContent = hot;
    query("[data-solver-cold]").textContent = cold;
    query("[data-solver-best]").textContent = best;
  }

  function setLanguage(next) {
    lang = next;
    const text = labels[lang];
    host.querySelectorAll("[data-solver-copy]").forEach(el => { el.textContent = text[el.dataset.solverCopy]; });
    query(".solver-modes").setAttribute("aria-label", text.mode);
    stage.setAttribute("aria-label", text.graph);
    trail.setAttribute("aria-label", `${text.trail}. ${text.trailAction}`);
    plot.setAttribute("aria-label", `${text.plot}. ${text.plotAction}`);
    buttons.forEach(button => {
      const mode = button.dataset.solverTopology;
      button.setAttribute("aria-label", text.topologyInsight[mode]);
    });
    query("[data-solver-instance]").textContent = `${count} ${text.spins} · ${run.graph.edges.length} ${text.edges}`;
    updateHitLabels();
    renderInsight();
  }

  function reset(name, initialSteps) {
    run = start(makeGraph(name), random);
    for (let i = 0; i < initialSteps; i++) advance(run);
    accumulator = 0;
    scene.setGraph(run.graph);
    buttons.forEach(button => button.setAttribute("aria-pressed", String(name === button.dataset.solverTopology)));
    setLanguage(lang);
    charts();
    redraw();
  }

  function animate(now) {
    const elapsed = last ? Math.min(now - last, 150) : 0;
    last = now;
    accumulator += elapsed;
    time += elapsed;
    if (run.history.length > endStep) {
      if (accumulator >= 4500) reset(run.graph.name, 0);
    } else if (accumulator >= stepMs) {
      advance(run);
      accumulator -= stepMs;
      charts();
    }
    scene.draw(run.best, time, elapsed);
    frame = requestAnimationFrame(animate);
  }

  function setActive(active) {
    if (active && !frame) frame = requestAnimationFrame(animate);
    if (!active) {
      cancelAnimationFrame(frame);
      frame = last = 0;
    }
  }

  function clearInsight() {
    if (!insight) return;
    insight = null;
    renderInsight();
  }

  scene.enableRotation(redraw);
  [trail, plot].forEach(chart => {
    const key = chart.dataset.solverChart === "trail" ? "replica" : "series";
    const datasetKey = `solver${key[0].toUpperCase()}${key.slice(1)}`;
    let pointerFocus = null;
    const focusFromTarget = eventTarget => {
      if (!(eventTarget instanceof Element)) return null;
      const target = eventTarget.closest(`[data-solver-hit="${key}"]`);
      return target && chart.contains(target) ? target.dataset[datasetKey] : null;
    };
    chart.addEventListener("pointerdown", event => {
      pointerFocus = focusFromTarget(event.target);
    }, { capture: true });
    chart.addEventListener("pointercancel", () => { pointerFocus = null; });
    chart.addEventListener("click", event => {
      const target = focusFromTarget(event.target) ?? pointerFocus;
      pointerFocus = null;
      toggleInsight(chart.dataset.solverChart, target);
    });
    chart.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        event.preventDefault();
        clearInsight();
        return;
      }
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      toggleInsight(chart.dataset.solverChart, focusFromTarget(event.target));
    });
  });
  buttons.forEach(button => button.addEventListener("click", () => {
    const name = button.dataset.solverTopology;
    if (name !== run.graph.name) reset(name, 10);
    toggleInsight("topology", name);
  }));
  host.addEventListener("click", event => {
    const target = event.target instanceof Element ? event.target.closest("[data-solver-interactive]") : null;
    if (!target) clearInsight();
  });
  scene.resize();
  reset("dense", 10);
  const observer = new ResizeObserver(() => {
    scene.resize();
    redraw();
    charts();
  });
  observer.observe(stage);
  observer.observe(trail);
  observer.observe(plot);
  return { setActive, setLanguage };
}
