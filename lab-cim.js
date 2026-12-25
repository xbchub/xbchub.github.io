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
const modes = ["digital", "current", "charge", "edram"];

const copy = {
  en: {
    circuit: "Circuit", mapping: "Input mapping", digital: "Digital SRAM", current: "SRAM · Current", charge: "SRAM · Charge", edram: "eDRAM",
    serial: "Bit-serial", parallel: "Bit-parallel", cycle: "Cycle", single: "4 bits · 1 cycle", retention: "Charge decay", refresh: "Refresh",
    operation: { serial: "AND → popcount → shift & add", parallel: "4-bit gating → adder tree", current: "Current sum on the bitline → ADC", charge: "Charge sharing → bitline voltage → ADC", edram: "Dynamic storage → sense → accumulate" },
    input: "Input", count: "Popcount", sum: "Sum", output: "Output", accumulate: "Shift & add"
  },
  zh: {
    circuit: "电路", mapping: "输入方式", digital: "数字 SRAM", current: "SRAM 电流域", charge: "SRAM 电荷域", edram: "eDRAM",
    serial: "位串行", parallel: "位并行", cycle: "周期", single: "4 位 · 1 个周期", retention: "电荷衰减", refresh: "刷新",
    operation: { serial: "按位与 → 计数 → 移位累加", parallel: "四位并行门控 → 加法树归约", current: "位线电流累加 → ADC", charge: "电荷共享 → 位线电压 → ADC", edram: "动态存储 → 感测 → 累加" },
    input: "输入", count: "列计数", sum: "列求和", output: "输出", accumulate: "移位累加"
  }
};

const teal = "#087e82", blue = "#3265ad", orange = "#c05828";
const wire = "#b8c8ce", gray = "#627176";
const path = (d, stroke = wire, width = 1.25, fill = "none") =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
const box = (cx, cy, w, h, fill, stroke = "none", r = 3) =>
  `<rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const node = (x, y, color, r = 2.3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
const text = (x, y, label, color = gray, size = 15, cls = "") =>
  `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" class="${cls}">${label}</text>`;
const pulse = (d, color, w = 3) =>
  `<path d="${d}" class="cim-pulse" stroke="${color}" stroke-width="${w}" fill="none"/>`;

function diagram(width, height, mode, cycle, labels) {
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
  const digital = serial || parallel, analog = mode === "current" || mode === "charge";
  const size = Math.min(32, step * .55, pitch * .33);
  const font = compact ? 13 : 16;
  const inputX = left * (compact ? .47 : .56);
  const label = (y, value) => text((left - 4) / 2, y, value, gray, compact ? 12 : 15, "cim-label");
  let drawing = label(15, serial ? `x  →  b${cycle}` : `${labels.input} x`);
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
      if (mode === "edram") {
        drawing += `<g class="cim-cell" data-row="${i}" data-col="${j}">`;
        drawing += box(w,y,size,cellH,"#e3ebed", "#9fb5ba") + box(w,y,size,cellH,weight ? teal : "#fff");
        drawing += `</g>`;
      } else drawing += box(w, y, size, cellH, weight ? teal : "#fff", weight ? teal : "#c7d5da");
      drawing += text(w, y, weight, weight ? "#fff" : gray, Math.max(compact ? 12 : 14, Math.min(18, size * .8)), mode === "edram" ? "cim-bit" : "");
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
        if (mode === "current") {
          drawing += node(gate, y, signal, r + 1.6) + node(gate, y, "#fff", r);
          drawing += path(`M${gate - .64*r} ${y}h${1.28*r}m${-.48*r} ${-.45*r}l${.48*r} ${.45*r}l${-.48*r} ${.45*r}`, signal, 1.6);
        } else {
          drawing += path(`M${gate - r} ${y-r}l${2*r} ${r}l${-2*r} ${r}Z`, weight ? teal : wire, 1.5, "#fff");
        }
        drawing += line(`M${gate + r} ${y}H${rail}`, 1.5 + product / 12);
        const leg = `M${rail} ${y}V${i === inputs.length - 1 ? busY : row(i+1)}`;
        const thickness = mode === "current" ? 1.5 + sum * .14 : 2;
        drawing += path(leg, sum ? "#e7a77f" : wire, thickness) + node(rail, y, signal, 2.7);
        if (sum) drawing += pulse(leg, orange, thickness + .7);
      }
    });
    if (mode === "charge") drawing += path(`M${rail} ${row(0)}V${busY}`, blue, 1.75);
    drawing += path(`M${rail} ${busY}H${center}v5`, mode === "charge" ? blue : orange, 1.8);
    const reading = serial ? `${counts[cycle][j]} × ${2 ** cycle}` : mode === "charge" ? `${total}/${fullScale}` : `Σ ${total}`;
    drawing += box(center, busY + 18, Math.min(126, pitch - 7), 25, "#fff", "#c6d6d8");
    drawing += text(center, busY + 18, reading, mode === "charge" ? blue : orange, pitch < 55 ? 12 : font, "cim-reading");
  });
  drawing += `</g>`;
  inputs.forEach((x, i) => {
    const y = row(i), h = Math.min(30, step * .68);
    const n = serial ? planes[b][i] : x;
    if (serial) drawing += text(inputX - (compact ? 25 : 42), y, x, gray, font);
    const digits = parallel ? planes.map(p => p[i]) : [n];
    const digitWidth = parallel ? (compact ? 13 : 21) : (compact ? 27 : 37);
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
    drawing += text(x, 15, `C${j}`, teal, font, "cim-col");
    const d = `M${x} ${bottom - 5}V${height - 34}`;
    drawing += path(d, "#a2bcbc", 1.8) + pulse(d, teal);
    if (analog) {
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
    drawing += text(x, height - 16, output, "var(--ink)", compact ? 21 : 25, "cim-result");
  });
  return drawing;
}

export function mount(host, lang) {
  const root = document.createElement("div");
  root.className = "cim-component is-paused";
  root.innerHTML = `
    <div class="cim-controls">
      <div class="cim-mode-list" role="group">${modes.map(mode => `<button type="button" data-cim-mode="${mode}"></button>`).join("")}</div>
      <div class="cim-bit-list" role="group">${["serial", "parallel"].map(bit => `<button type="button" data-cim-bit="${bit}"></button>`).join("")}</div>
      <span class="cim-status" data-cim-status></span>
    </div>
    <svg class="cim-svg" role="img"></svg>
    <div class="cim-foot" data-cim-caption></div>`;
  host.append(root);
  const svg = root.querySelector("svg");
  const status = root.querySelector(".cim-status");
  const bitList = root.querySelector(".cim-bit-list");
  const buttons = root.querySelectorAll("button");
  let mode = "digital", bitMode = "serial";
  let active = false, frame = 0, elapsed = 0, last = 0, cycle = 0;
  const operation = () => mode === "digital" ? bitMode : mode;
  let storage, lastRefresh;

  function draw() {
    const width = svg.clientWidth, height = svg.clientHeight;
    if (!width || !height) return;
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    svg.innerHTML = diagram(width, height, operation(), cycle, copy[lang]);
    if (mode === "edram") {
      storage = [...svg.querySelectorAll(".cim-cell")];
      refreshCells();
    }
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
      const leakage = .43 + .09 * ((i + 3*j) % 4);
      cell.lastChild.style.opacity = (1 - loss * leakage).toFixed(3);
      cell.classList.toggle("is-refreshing", age < restore);
    }
    const next = phase - row < restore ? `${t.refresh} R${row}` : t.retention;
    if (status.textContent !== next) status.textContent = next;
  }

  function updateStatus() {
    const t = copy[lang];
    if (mode === "digital") {
      status.textContent = bitMode === "serial" ? `${t.cycle} ${cycle + 1}/${bits.length} · b${cycle}` : t.single;
    } else {
      status.textContent = mode === "current" ? "I = Σ Iᵢ" : "V = Σ Qᵢ / Σ Cᵢ";
    }
  }

  function render() {
    const t = copy[lang];
    root.dataset.mode = mode;
    root.dataset.bitMode = bitMode;
    root.querySelector(".cim-mode-list").setAttribute("aria-label", t.circuit);
    bitList.setAttribute("aria-label", t.mapping);
    bitList.hidden = mode !== "digital";
    for (const button of buttons) {
      const { cimMode, cimBit } = button.dataset;
      button.textContent = t[cimMode || cimBit];
      button.setAttribute("aria-pressed", String(cimMode === mode || cimBit === bitMode));
    }
    root.querySelector("[data-cim-caption]").textContent = t.operation[operation()];
    svg.setAttribute("aria-label", `${t[mode]}: ${t.operation[operation()]}`);
    if (mode !== "edram") updateStatus();
    draw();
  }

  function tick(now) {
    if (last) elapsed += now - last;
    last = now;
    if (mode === "edram") {
      if (elapsed - lastRefresh >= 32) refreshCells();
    } else {
      const next = Math.floor(elapsed / 1100) % bits.length;
      if (next !== cycle) {
        cycle = next;
        updateStatus();
        draw();
      }
    }
    frame = requestAnimationFrame(tick);
  }

  function setActive(on) {
    active = on;
    root.classList.toggle("is-paused", !on);
    cancelAnimationFrame(frame);
    last = 0;
    if (on && (operation() === "serial" || mode === "edram")) frame = requestAnimationFrame(tick);
  }

  root.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button || button.getAttribute("aria-pressed") === "true") return;
    mode = button.dataset.cimMode || mode;
    bitMode = button.dataset.cimBit || bitMode;
    cycle = elapsed = 0;
    render();
    setActive(active);
  });
  new ResizeObserver(draw).observe(svg);
  render();
  return { setActive, setLanguage(value) { lang = value; render(); } };
}
