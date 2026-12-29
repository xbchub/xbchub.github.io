const inputs = [9, 5, 0, 7, 3, 12];
const weights = ["1011", "0110", "1101", "1001", "0111", "1100"];
const bits = [3, 2, 1, 0];
const dot = vector => [...weights[0]].map((_, j) =>
  vector.reduce((sum, x, i) => sum + x * weights[i][j], 0));
const results = dot(inputs);
const planes = bits.map(b => inputs.map(x => x >> b & 1));
// Parallel lanes are displayed MSB-first, but serial cycles consume the LSB first.
const counts = planes.map(dot).reverse();
const partials = [results.map(() => 0)];
for (const [bit, count] of counts.entries()) {
  partials.push(partials[bit].map((sum, j) => sum + count[j] * 2 ** bit));
}
const fullScale = 15 * inputs.length;
const modes = ["serial", "parallel", "current", "charge"];
const media = ["SRAM", "eDRAM", "RRAM"];

const copy = {
  en: {
    compute: "Compute", storage: "Memory", current: "Current domain", charge: "Charge domain",
    serial: "Digital bit-serial", parallel: "Digital bit-parallel", cycle: "Cycle", single: "4 bits · 1 cycle", retention: "Charge decay", refresh: "Refresh",
    operation: { serial: "Digital read / logic → popcount → shift & add", parallel: "4-bit read / logic → adder tree", current: "Input voltage × conductance → current sum → ADC", charge: "Precharge / discharge → charge sharing → bitline voltage → ADC" },
    behavior: { SRAM: "Feedback holds each bit while powered.", eDRAM: "Leakage reduces the sensing margin until the row is refreshed.", RRAM: "Binary RRAM shown: a filament encodes 1 (low resistance) and a gap 0 (high resistance); both retain state without power. Current and charge accumulation still need input drivers, sense circuits, and ADCs." },
    input: "Input", count: "Popcount", sum: "Sum", output: "Output", accumulate: "Shift & add",
    column: col => `Column C${col}: focus compute path`, focus: col => `C${col}: Read → accumulate → output`
  },
  zh: {
    compute: "计算方式", storage: "存储介质", current: "电流域", charge: "电荷域",
    serial: "数字位串行", parallel: "数字位并行", cycle: "周期", single: "4 位 · 1 个周期", retention: "电荷衰减", refresh: "刷新",
    operation: { serial: "数字读出 / 逻辑 → 计数 → 移位累加", parallel: "四位读出 / 逻辑 → 加法树归约", current: "输入电压 × 电导 → 电流求和 → ADC", charge: "预充 / 放电 → 电荷共享 → 位线电压 → ADC" },
    behavior: { SRAM: "供电期间，反馈电路保持各单元的存储状态。", eDRAM: "单元漏电使读出裕量逐渐减小，逐行刷新后恢复。", RRAM: "这里示意二值 RRAM：导电细丝连通时为低阻（1），断开时为高阻（0）；两种阻态都能断电保持。电流域和电荷域仍需要输入驱动、读出电路和 ADC。" },
    input: "输入", count: "列计数", sum: "列求和", output: "输出", accumulate: "移位累加",
    column: col => `列 C${col}：查看计算路径`, focus: col => `C${col}：读出 → 累加 → 输出`
  }
};

const teal = "#087e82", blue = "#3265ad", orange = "#c05828";
const wire = "#b8c8ce", gray = "#627176";
const path = (d, stroke = wire, width = 1.25, fill = "none") =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
const box = (cx, cy, w, h, fill, stroke = "none", r = 3) =>
  `<rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const node = (x, y, color, r = 2.3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
const text = (x, y, label, color = gray, size = 15, cls = "", attrs = "") =>
  `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" class="${cls}"${attrs ? ` ${attrs}` : ""}>${label}</text>`;
const pulse = (d, color, w = 3) =>
  `<path d="${d}" class="cim-pulse" stroke="${color}" stroke-width="${w}" fill="none"/>`;
const focusPath = (d, cls = "") =>
  `<path d="${d}" class="cim-focus-line${cls ? ` ${cls}` : ""}" stroke="${teal}" stroke-width="3.4" fill="none"/>`;

function diagram(width, height, mode, medium, cycle, labels, selectedColumn = null) {
  const compact = width < 620;
  const left = Math.min(192, Math.max(74, width * .19));
  const right = width - 3;
  const pitch = (right - left) / results.length;
  const top = 31, bottom = height - 79, busY = bottom - 36;
  const step = (busY - top) / inputs.length;
  const row = i => top + (i + .58) * step;
  const col = j => left + (j + .5) * pitch;
  const b = bits.length - 1 - cycle;
  const serial = mode === "serial", parallel = mode === "parallel";
  const digital = serial || parallel;
  const size = Math.min(32, step * .55, pitch * .33);
  const font = compact ? 13 : 16;
  const inputX = left * (compact ? .47 : .56);
  const label = (y, value) => text((left - 4) / 2, y, value, gray, compact ? 12 : 15, "cim-label");
  const inputLabel = serial ? `x  →  b${cycle}` : mode === "current" || mode === "charge" ? "V(x)" : `${labels.input} x`;
  let drawing = label(15, inputLabel);
  drawing += `<g class="cim-array">`;
  drawing += box((left + right) / 2, (top + bottom) / 2, right - left, bottom - top, "#f7fafb", "#b6c9cd", 5);
  results.forEach((_, j) => {
    if (j) drawing += path(`M${col(j) - pitch / 2} ${top}V${bottom}`, "#dce6e8", 1);
  });

  inputs.forEach((x, i) => {
    const y = row(i);
    const n = serial ? planes[b][i] : x;
    const lanes = parallel ? planes.map(p => p[i]) : [n];
    lanes.forEach((value, k) => {
      const gap = Math.min(3.5, step * .067);
      const d = `M${inputX} ${y + (k - (lanes.length - 1) / 2) * gap}H${left - 8}v${-step * .385}H${right - pitch * .475}`;
      drawing += path(d, value ? "#8cafd7" : "#d4dde5", parallel ? 1 : 1.8);
      drawing += pulse(d, value ? blue : "#aebfcc", parallel ? 1.7 : 3);
    });
  });

  results.forEach((total, j) => {
    const focused = selectedColumn === j;
    drawing += `<g class="cim-column${focused ? " is-focused" : ""}" data-cim-col="${j}">`;
    const center = col(j), w = center - pitch * .265, gate = center + pitch * .025;
    const rail = center + pitch * .35, branch = center + pitch * .19;
    let sum = 0;
    inputs.forEach((x, i) => {
      const y = row(i), weight = Number(weights[i][j]);
      const product = weight * (serial ? planes[b][i] : x);
      const signal = product ? orange : wire;
      const line = (d, thickness = 1.6) => path(d, product ? "#dfa27d" : wire, thickness) + (product ? pulse(d, orange, thickness + .8) : "");
      sum += product;
      const cellH = Math.min(step * .51, 29);
      const bitSize = Math.max(compact ? 12 : 14, Math.min(18, size * .8));
      if (medium === "eDRAM") {
        drawing += `<g class="cim-cell" data-row="${i}" data-col="${j}">`;
        drawing += box(w,y,size,cellH,"#f4f8fa", "#afc2c7") + box(w,y,size,cellH,weight ? "#006e71" : "#435f89");
        drawing += text(w, y, weight, "#fff", bitSize);
        drawing += `</g>`;
      } else if (medium === "RRAM") {
        const a = w - size*.25, h = cellH*.34, gap = weight ? 0 : h*.32;
        drawing += `<g class="cim-rram">`;
        drawing += box(w,y,size,cellH,weight ? "#e6f5f1" : "#fff",weight ? teal : "#a4b2bc");
        drawing += path(`M${a} ${y-h}V${y-gap}M${a} ${y+gap}V${y+h}`, weight ? teal : gray, 2.6);
        drawing += path(`M${a-3} ${y-h}h6M${a-3} ${y+h}h6`, orange, 1.8);
        drawing += text(w+size*.16,y,weight,weight ? teal : gray,bitSize);
        drawing += `</g>`;
      } else {
        drawing += box(w, y, size, cellH, weight ? teal : "#fff", weight ? teal : "#c7d5da");
        drawing += text(w, y, weight, weight ? "#fff" : gray, bitSize);
      }
      const start = w + size / 2;
      const tap = y - step * .385;
      const drive = (serial ? planes[b][i] : x) ? blue : wire;
      drawing += path(`M${gate} ${tap}V${y}`, drive) + node(gate, tap, drive);
      const r = Math.min(12, size * .38);
      if (digital) {
        drawing += path(`M${start} ${y}H${gate - r}`, weight ? teal : wire);
        drawing += path(`M${gate - r} ${y - r}h${r}a${r} ${r} 0 0 1 0 ${2*r}h${-r}Z`, product ? orange : gray, 1.45, product ? "#fff0e2" : "#fff");
        if (r >= 8) drawing += text(gate - 1, y, parallel ? "4" : "&amp;", product ? orange : gray, compact ? 13 : 14);
        const joint = row(i - i % 2) + .35 * step;
        drawing += line(`M${gate + r} ${y}H${branch}V${joint}`);
        if (i % 2) {
          const radius = Math.min(pitch * .11, step * .19, 9);
          const pair = product + weights[i - 1][j] * (serial ? planes[b][i - 1] : inputs[i - 1]);
          const stroke = pair ? orange : wire;
          drawing += path(`M${branch} ${joint}H${rail}`, stroke, 1.8);
          const adder = (x, color) => {
            const r = Math.min(radius, pitch * .06), a = r * .6;
            return node(x, joint, color, r + 1.2) + node(x, joint, "#fff", r) +
              path(`M${x - a} ${joint}h${2*a}M${x} ${joint - a}v${2*a}`, color, 1.3);
          };
          const leg = `M${rail} ${joint}V${i === inputs.length - 1 ? busY : joint + step * 2}`;
          drawing += path(leg, sum ? "#dda380" : wire, 1.8);
          if (sum) drawing += pulse(leg, orange);
          drawing += adder(branch, stroke);
          if (i > 1) drawing += adder(rail, sum ? orange : wire);
        }
      } else if (mode === "charge") {
        const sw = Math.min(pitch * .14, 20);
        const plate = Math.min(8, r);
        drawing += path(`M${start} ${y}H${gate - 2}M${gate + 2} ${y}H${rail - sw}`, signal);
        drawing += path(`M${gate - 2} ${y - plate}v${2*plate}M${gate + 2} ${y - plate}v${2*plate}`, blue, 2);
        drawing += `<g transform="translate(${rail - sw} ${y})"><g class="cim-switch">${path(`M0 0h${sw}`, orange, 1.9)}</g></g>`;
        drawing += node(rail - sw, y, orange, 1.8) + node(rail, y, blue);
        const h = Math.min(22, step * .56);
        const meter = Math.min(10, pitch * .085);
        drawing += `<g transform="translate(${rail + pitch * .054} ${y + h/2})">`;
        drawing += box(0, -h/2, meter, h, "#e7effa", "none", 1);
        drawing += `<rect class="cim-level" style="--start:${product / 15};--end:${total / fullScale}" x="${-meter/2}" y="${-h}" width="${meter}" height="${h}" fill="${blue}"/></g>`;
      } else {
        drawing += path(`M${start} ${y}H${gate - r}`, weight ? teal : wire);
        drawing += node(gate, y, signal, r + 1.6) + node(gate, y, "#fff", r);
        drawing += path(`M${gate - .64*r} ${y}h${1.28*r}m${-.48*r} ${-.45*r}l${.48*r} ${.45*r}l${-.48*r} ${.45*r}`, signal, 1.6);
        drawing += line(`M${gate + r} ${y}H${rail}`, 1.5 + product / 12);
        const leg = `M${rail} ${y}V${i === inputs.length - 1 ? busY : row(i+1)}`;
        const thickness = 1.5 + sum * .14;
        drawing += path(leg, sum ? "#e7a77f" : wire, thickness) + node(rail, y, signal, 2.7);
        if (sum) drawing += pulse(leg, orange, thickness + .7);
      }
    });
    if (mode === "charge") drawing += path(`M${rail} ${row(0)}V${busY}`, blue, 1.75);
    drawing += path(`M${rail} ${busY}H${center}v5`, mode === "charge" ? blue : orange, 1.8);
    const reading = serial ? `${counts[cycle][j]} × ${2 ** cycle}` : mode === "charge" ? `${total}/${fullScale}` : `Σ ${total}`;
    drawing += box(center, busY + 18, Math.min(126, pitch - 7), 25, "#fff", "#c6d6d8");
    drawing += text(center, busY + 18, reading, mode === "charge" ? blue : orange, pitch < 55 ? 12 : font, "cim-reading");
    drawing += `</g>`;
  });
  drawing += `</g>`;
  inputs.forEach((x, i) => {
    const y = row(i), h = Math.min(30, step * .68);
    const n = serial ? planes[b][i] : x;
    if (serial) drawing += text(inputX - (compact ? 25 : 42), y, x, gray, font);
    const digits = parallel ? planes.map(p => p[i]) : [n];
    const digitWidth = parallel ? (compact ? 10 : 21) : (compact ? 27 : 37);
    drawing += `<g class="cim-input">`;
    digits.forEach((value, k) => {
      const dx = inputX + (k - (digits.length - 1) / 2) * digitWidth;
      drawing += box(dx, y, digitWidth - 1, h, value ? "#e8f0fa" : "#fff", value ? "#98b3d7" : "#cbd5df");
      drawing += text(dx, y, value, blue, compact ? 13 : 17);
    });
    drawing += `</g>`;
  });
  const unit = mode === "charge" ? "V / Vref" : mode === "current" ? "I / I₀" : serial ? labels.count : labels.sum;
  drawing += label(busY + 18, unit);
  drawing += label(height - 16, `${labels.output} y`);
  if (serial) drawing += label(bottom + 24, compact ? "ACC" : labels.accumulate);
  results.forEach((total, j) => {
    const x = col(j), y = bottom + 24;
    const focused = selectedColumn === j;
    drawing += text(x, 15, `C${j}`, teal, font, `cim-col${focused ? " is-focused" : ""}`, `data-cim-col="${j}"`);
    const d = `M${x} ${bottom - 5}V${height - 34}`;
    drawing += path(d, "#a2bcbc", 1.8) + pulse(d, teal);
    if (!digital) {
      const a = Math.min(44, pitch * .395);
      drawing += path(`M${x-a} ${y-12}h${a*2}v15l${-.4*a} 9h${-1.2*a}l${-.4*a} -9Z`, blue, 1.3, "#f2f7ff");
      drawing += text(x, y - 1, "ADC", blue, font, "cim-adc");
    } else if (serial) {
      const previous = partials[cycle][j];
      const acc = partials[cycle + 1][j];
      drawing += box(x, y, Math.min(116, pitch - 7), 24, "#f2f8f8", "#a9c9cc");
      drawing += text(x, y, compact ? acc : `${previous} → ${acc}`, teal, font, "cim-acc");
    }
    drawing += path(`M${x-4} ${height-38}l4 5 4 -5`, teal, 1.8);
    const output = serial ? (cycle === bits.length - 1 ? partials[cycle + 1][j] : "…") : total;
    drawing += text(x, height - 16, output, "var(--ink)", compact ? 21 : 25, `cim-result${focused ? " is-focused" : ""}`, `data-cim-col="${j}"`);
  });
  if (selectedColumn !== null && selectedColumn >= 0 && selectedColumn < results.length) {
    const center = col(selectedColumn);
    const gate = center + pitch * .025;
    const rail = center + pitch * .35;
    drawing += `<g class="cim-focus-route" data-cim-col="${selectedColumn}" aria-hidden="true">`;
    inputs.forEach((x, i) => {
      const y = row(i);
      const tap = y - step * .385;
      drawing += focusPath(`M${inputX} ${y}H${left - 8}V${tap}H${gate}V${y}`, "cim-focus-read");
      drawing += node(gate, y, teal, 3.4);
      drawing += focusPath(`M${gate} ${y}H${rail}V${busY}`, "cim-focus-accumulate");
    });
    drawing += focusPath(`M${rail} ${busY}H${center}V${height - 34}`, "cim-focus-output");
    drawing += node(center, busY, teal, 4);
    drawing += node(center, height - 34, teal, 4);
    drawing += `</g>`;
  }
  return drawing;
}

export function mount(host, lang) {
  const root = document.createElement("div");
  root.className = "cim-component is-paused";
  root.innerHTML = `
    <div class="cim-controls">
      <div class="cim-mode-list" role="group" aria-labelledby="cim-compute">
        <div><strong id="cim-compute"></strong><span class="cim-status"></span></div>
        ${modes.map(mode => `<button type="button" data-cim-mode="${mode}"></button>`).join("")}
      </div>
      <div class="cim-medium-list" role="group" aria-labelledby="cim-storage">
        <div><strong id="cim-storage"></strong><span class="cim-refresh"></span></div>
        ${media.map(name => `<button type="button" data-cim-medium="${name}">${name}</button>`).join("")}
        <span class="cim-behavior" data-cim-behavior></span>
      </div>
    </div>
    <div class="cim-visual">
      <svg class="cim-svg" role="img"></svg>
      <div class="cim-column-controls" role="group">
        ${results.map((_, index) => `<button type="button" class="cim-column-control" data-cim-col="${index}" aria-pressed="false">C${index}</button>`).join("")}
      </div>
    </div>
    <div class="cim-foot"><span data-cim-caption></span><span class="cim-focus-note" data-cim-focus hidden aria-live="polite"></span></div>`;
  host.append(root);
  const svg = root.querySelector("svg");
  const columnControls = root.querySelector(".cim-column-controls");
  const columnButtons = root.querySelectorAll(".cim-column-control");
  const status = root.querySelector(".cim-status");
  const refresh = root.querySelector(".cim-refresh");
  const focusNote = root.querySelector("[data-cim-focus]");
  const buttons = root.querySelectorAll(".cim-mode-list button, .cim-medium-list button");
  let mode = "serial", medium = "SRAM";
  let selectedColumn = null;
  let active = false, frame = 0, elapsed = 0, last = 0, cycle = 0;
  let storage = [], lastRefresh = 0;

  function draw() {
    const width = svg.clientWidth, height = svg.clientHeight;
    if (!width || !height) return;
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    columnControls.style.setProperty("--cim-column-left", `${Math.min(192, Math.max(74, width * .19))}px`);
    svg.innerHTML = diagram(width, height, mode, medium, cycle, copy[lang], selectedColumn);
    storage = svg.querySelectorAll(".cim-cell");
    if (medium === "eDRAM") refreshCells();
  }

  function refreshCells() {
    lastRefresh = elapsed;
    const t = copy[lang];
    const phase = elapsed / 700 % inputs.length;
    const row = Math.floor(phase);
    const restore = .38;
    for (const cell of storage) {
      const i = +cell.dataset.row, j = +cell.dataset.col;
      const age = (phase - i + inputs.length) % inputs.length;
      const loss = age < restore ? 1 - age / restore : (age - restore) / (inputs.length - restore);
      const leakage = .85 + .045 * ((i + 3*j) % 4);
      const margin = 1 - Math.pow(loss, .8) * leakage;
      cell.children[1].style.opacity = margin.toFixed(3);
      cell.classList.toggle("is-faint", margin < .6);
      cell.classList.toggle("is-refreshing", age < restore);
    }
    const next = phase - row < restore ? `${t.refresh} R${row}` : t.retention;
    if (refresh.textContent !== next) refresh.textContent = next;
    root.querySelector("[data-cim-behavior]").textContent = t.behavior.eDRAM;
  }

  function updateStatus() {
    const t = copy[lang];
    status.textContent = { serial: `${t.cycle} ${cycle + 1}/${bits.length} · b${cycle}`, parallel: t.single,
      current: "Iⱼ = Σᵢ VᵢGᵢⱼ", charge: "Vout ∝ Σᵢ Qᵢ" }[mode];
  }

  function render() {
    const t = copy[lang];
    root.dataset.mode = mode;
    root.dataset.cimSelected = selectedColumn === null ? "" : String(selectedColumn);
    root.querySelector("#cim-compute").textContent = t.compute;
    root.querySelector("#cim-storage").textContent = t.storage;
    refresh.hidden = medium !== "eDRAM";
    for (const button of buttons) {
      const { cimMode, cimMedium } = button.dataset;
      if (cimMode) button.textContent = t[cimMode];
      button.setAttribute("aria-pressed", String(cimMode === mode || cimMedium === medium));
    }
    columnControls.setAttribute("aria-label", lang === "zh" ? "列" : "Columns");
    for (const button of columnButtons) {
      const index = Number(button.dataset.cimCol);
      button.setAttribute("aria-label", t.column(index));
      button.setAttribute("aria-pressed", String(selectedColumn === index));
    }
    root.querySelector("[data-cim-caption]").textContent = t.operation[mode];
    focusNote.hidden = selectedColumn === null;
    focusNote.textContent = selectedColumn === null ? "" : t.focus(selectedColumn);
    root.querySelector("[data-cim-behavior]").textContent = t.behavior[medium];
    svg.setAttribute("aria-label", `${t[mode]}: ${t.operation[mode]}. ${medium}: ${t.behavior[medium]}${selectedColumn === null ? "" : ` ${t.focus(selectedColumn)}`}`);
    updateStatus();
    draw();
  }

  function tick(now) {
    if (last) elapsed += now - last;
    last = now;
    const next = Math.floor(elapsed / 1100) % bits.length;
    if (mode === "serial" && next !== cycle) {
      cycle = next;
      updateStatus();
      draw();
    } else if (medium === "eDRAM" && elapsed - lastRefresh >= 32) {
      refreshCells();
    }
    frame = requestAnimationFrame(tick);
  }

  function setActive(on) {
    active = on;
    root.classList.toggle("is-paused", !on);
    cancelAnimationFrame(frame);
    last = 0;
    if (on && (mode === "serial" || medium === "eDRAM")) frame = requestAnimationFrame(tick);
  }

  function focusColumn(index) {
    const value = Number(index);
    if (!Number.isInteger(value) || value < 0 || value >= results.length) return;
    selectedColumn = selectedColumn === value ? null : value;
    render();
  }

  root.addEventListener("click", event => {
    const column = event.target.closest?.("[data-cim-col]");
    if (column && root.contains(column)) {
      focusColumn(column.dataset.cimCol);
      return;
    }
    if (svg.contains(event.target)) {
      if (selectedColumn !== null) {
        selectedColumn = null;
        render();
      }
      return;
    }
    const button = event.target.closest("button");
    if (!button || button.getAttribute("aria-pressed") === "true") return;
    if (button.dataset.cimMode) {
      mode = button.dataset.cimMode;
      cycle = elapsed = 0;
    } else medium = button.dataset.cimMedium;
    render();
    setActive(active);
  });

  root.addEventListener("keydown", event => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const column = event.target.closest?.("[data-cim-col]");
    if (!column || !root.contains(column)) return;
    event.preventDefault();
    focusColumn(column.dataset.cimCol);
  });
  new ResizeObserver(draw).observe(svg);
  render();
  return { setActive, setLanguage(value) { lang = value; render(); } };
}
