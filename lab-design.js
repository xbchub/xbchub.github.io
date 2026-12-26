const labels = {
  brief: [
    "Transformer query projection: fit INT8 inputs and weights in 2 KiB of SRAM. Reuse the weights across 16 tokens to deliver 16 outputs every 64 cycles.",
    "为 Transformer 的 Q 投影设计 NPU 计算单元：用 2 KiB 片上 SRAM 存放 INT8 输入和权重，16 个 token 复用同一组权重，每 64 拍输出 16 个结果。"
  ],
  description: [
    "AI maps a 16 by 64 input and 64 by 16 weights onto 16 INT8 MAC lanes with 24-bit accumulators and 2 KiB of local SRAM. Example targets: 2 ns clock, 1 pJ per MAC and 0.1 mm². The netlist, waveforms and layout isolate the carry from bit 7 to bit 8 of one accumulator for timing review.",
    "AI 将 16×64 的输入与 64×16 的权重矩阵映射到 16 路 INT8 乘累加单元，每路使用 24 位累加器，共用 2 KiB 片上 SRAM。示例目标为时钟周期 2 ns、每次乘累加能耗 1 pJ、面积 0.1 mm²。工程师沿网表、仿真波形和版图复核一路累加器从第 7 位到第 8 位的进位时序。"
  ],
  workload: ["GEMM", "矩阵乘"], tile: ["NPU tile", "NPU 单元"], budget: ["Targets", "预算"],
  library: ["Cell library", "工艺库"], dataflow: ["Dataflow", "数据流"],
  proposal: ["AI-proposed RTL", "AI 候选 RTL"], target: ["One of 16 INT8 MAC lanes", "16 路 INT8 乘累加中的一路"],
  analysis: ["RTL structure analysis", "RTL 结构分析"], gates: ["Gate netlist", "门级网表"],
  slice: ["Carry out of acc[7:0]", "累加器低 8 位的进位"],
  simulation: ["Simulation", "波形仿真"], layout: ["Physical layout", "布局布线"],
  via: ["Via", "过孔"], review: ["Engineer reviews carry timing", "工程师复核进位路径时序"]
};

const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join("");
const label = (name, x = 0, y = 22) => `<text class="design-label" x="${x}" y="${y}" data-label="${name}"></text>`;

function trace(d, at, span = 0.85, color = "teal") {
  return `<g class="design-${color}">
    <path class="design-line" d="${d}"/>
    <path class="design-signal" d="${d}" pathLength="100" data-at="${at}" data-span="${span}"/>
  </g>`;
}

function papers(narrow) {
  const sheets = [
    ["workload", "blue", ["X 16×64", "W 64×16", "Q 16×16"]],
    ["tile", "teal", narrow ? ["16 MACs", "ACC24", "2 KiB"] : ["16 INT8 MACs", "24-bit ACC", "2 KiB SRAM"]],
    ["budget", "orange", narrow ? ["2 ns", "1 pJ/MAC", "0.1 mm²"] : ["Tclk ≤ 2 ns", "≤ 1 pJ/MAC", "≤ 0.1 mm²"]]
  ];
  const x = narrow ? 7 : 11;
  return sheets.map(([name, color, lines], i) => `
    <g class="design-sheet design-${color}" transform="translate(${narrow ? `${i * 96} 0` : `0 ${i * 126}`})">
      <g transform="scale(${narrow ? ".58 .9" : "1"})">
        <path fill="#ecf1f2" d="M4 4H127L148 25V112H4Z"/>
        <path fill="white" stroke="#a2b5bb" d="M0 0H123L144 21V108H0Z"/>
        <path fill="currentColor" fill-opacity=".13" stroke="currentColor" d="M123 0V21H144Z"/>
      </g>
      ${label(name, x, narrow ? 20 : 24)}
      <path stroke="currentColor" opacity=".3" d="M${x} ${narrow ? 27 : 31}H${narrow ? 77 : 133}"/>
      ${lines.map((line, j) => `<text x="${x}" y="${narrow ? 45 + j * 21 : 51 + j * 23}">${line}</text>`).join("")}
      <path class="design-scan" d="M3 31H${narrow ? 81 : 141}" data-at="${i * 0.24}"/>
    </g>`).join("");
}

function proposal() {
  return `${label("proposal", 0, 16)}<text x="252" y="16" text-anchor="end" class="design-muted">mac.sv</text>
    <text x="0" y="50" data-label="target" class="design-constraint"></text>
    <path stroke="var(--line)" d="M0 60V174"/>
    ${[
      `<tspan>logic signed</tspan> <tspan>[7:0]</tspan> x, w;`,
      `<tspan>logic signed</tspan> <tspan>[23:0]</tspan> acc;`,
      `<tspan>always_ff</tspan> @(<tspan>posedge</tspan> clk)`,
      `<tspan>if</tspan> (first) acc &lt;= x*w;`,
      `<tspan>else</tspan> acc &lt;= acc + x*w;`
    ].map((line, i) => `<g transform="translate(0 ${i * 22 + 60})">
      <rect class="design-highlight" width="255" height="22" data-at="${1.45 + i * 0.33}"/>
      <text x="${i >= 3 ? 28 : 10}" y="17">${line}</text>
    </g>`).join("")}`;
}

function analysis() {
  return `${label("analysis")}
    ${trace("M66 73H74L86 85M66 111H74L86 99", 3.35)}
    ${trace("M116 92H136", 3.7, .45)}
    ${trace("M239 92V48H153V75", 3.55, .8, "blue")}
    ${trace("M170 92H247", 4, .6, "orange")}
    <text y="79">x<tspan>[7:0]</tspan></text><text y="117">w<tspan>[7:0]</tspan></text>
    <text x="45" y="54">acc<tspan>[23:0]</tspan></text>
    <circle cx="99" cy="92" r="17" stroke="#087e82" fill="#e4f4f2"/>
    <text x="99" y="99" class="design-plus" text-anchor="middle">×</text>
    <circle cx="153" cy="92" r="17" stroke="#3265ad" fill="#ebf2fc"/>
    <text x="153" y="99" class="design-plus" text-anchor="middle">+</text>
    <rect x="186" y="71" width="43" height="42" fill="#ebf2fc" stroke="#3265ad"/>
    <path d="M199 113L207 105L215 113" stroke="#3265ad"/>
    <text x="207" y="96" text-anchor="middle">D Q</text>
    <circle cx="239" cy="92" r="3" fill="#3265ad"/>
    <text x="124" y="156" text-anchor="middle" fill="var(--design-orange)" data-label="slice"></text>`;
}

function gates() {
  const gate = (kind, x, y) => `<g transform="translate(${x} ${y})" class="design-gate design-${kind}">
    ${kind === "xor" ? `<path d="M-5 -16Q9 0 -5 16" fill="none"/>` : ""}
    <path d="${kind === "and" ? "M0 -16H23A16 16 0 0 1 23 16H0Z" : "M0 -16Q26 -16 39 0Q26 16 0 16Q14 0 0 -16Z"}"/>
  </g>`;
  return `${label("gates")}<text class="design-muted" x="260" y="22" text-anchor="end">[7]</text>
    ${trace("M23 54H65M23 74H65", 5)}
    ${trace("M32 54V141H72M44 74V161H72", 5.05, 1.1)}
    ${trace("M23 118H124V84H146M124 118V128H139", 5.1, 1, "orange")}
    ${trace("M97 64H146M110 64V108H139", 5.6, 0.85, "blue")}
    ${trace("M178 74H232", 6.1, 0.7, "blue")}
    ${trace("M111 151H168V149H201M178 118H186V129H201", 6.05, 0.7, "orange")}
    ${trace("M233 139H239", 6.6, 0.3, "orange")}
    ${gate("xor", 58, 64)}${gate("xor", 139, 74)}${gate("and", 72, 151)}${gate("and", 139, 118)}${gate("or", 194, 139)}
    <circle cx="32" cy="54" r="3"/><circle cx="44" cy="74" r="3"/>
    <circle cx="110" cy="64" r="3"/><circle cx="124" cy="118" r="3"/>
    <text y="57">a₇</text><text y="81">b₇</text><text y="123">c₇</text>
    <text x="237" y="79">s₇</text><text x="242" y="144" class="design-cout">c₈</text>`;
}

function simulation() {
  const bus = (y, values, start, color) => values.map((value, i) => {
    const x = start + i * 54;
    const w = Math.min(54, 262 - x);
    return `<g class="design-${color}" transform="translate(${x} ${y})">
      <path fill="currentColor" fill-opacity="${value === "100" ? 0.2 : 0.04}" stroke="currentColor"
        d="M0 0L4 -11H${w - 4}L${w} 0L${w - 4} 11H4Z"/>
      <text text-anchor="middle" x="${w / 2}" y="5">${value}</text>
    </g>`;
  }).join("");
  return `${label("simulation")}<text x="262" y="22" class="design-match" text-anchor="end">FF + 01 = 100</text>
    ${repeat(4, i => `<path d="M${62 + i * 54} 40V170" stroke="#aebfca" stroke-dasharray="3 3"/>`)}
    ${["clk", "a", "b", "sum"].map((s, i) => `<text y="${63 + 32 * i}">${s}</text>`).join("")}
    <path stroke="#506371" stroke-width="1.8" d="M46 67H62${"V49h38V67h16".repeat(3)}V49H262V67"/>
    ${bus(90, ["12", "52", "FF", "A8"], 46, "teal")}
    ${bus(122, ["21", "0A", "01", "40"], 46, "teal")}
    ${bus(154, ["033", "05C", "100", "0E8"], 62, "blue")}
    <path class="design-cursor" d="M46 41V170M41 38H51L46 46Z"/>`;
}

function layout() {
  const cells = repeat(10, row => {
    let x = 8;
    return `<g class="design-row" transform="translate(0 ${row * 27 + 8})">
      ${repeat(11, column => {
        const left = x;
        const sites = Math.min(34 - (x - 8) / 7, [5, 3, 4, 6, 3, 5, 4][(row * 5 + column) % 7]);
        if (!sites) return "";
        x += sites * 7;
        return `<g transform="translate(${left} 0)">
          <rect y="1" width="${sites * 7 - 1}" height="25" fill="${(column + row) % 3 === 1 ? "#d5e6ee" : "#e5efec"}" stroke="#a2bcbf" stroke-width=".75"/>
          <path stroke="#a6c7b7" stroke-width="6" d="M2 7h${sites * 7 - 5}M2 20h${sites * 7 - 5}"/>
          <path stroke="#828e99" stroke-width="1.6" d="${repeat(sites, i => `M${3 + i * 7} 2v22`)}"/>
          <path stroke="#426e9d" stroke-width="2" d="M6 5V16h${(sites - 2) * 7}v6"/>
        </g>`;
      })}
      <path stroke="#5c819b" stroke-width="2.2" d="M8 0H246"/>
    </g>`;
  });
  const metal = repeat(32, i => {
    const x = 14 + i * 7;
    const y = 17 + (i * 43) % 205;
    const dx = (i < 16 ? 1 : -1) * (3 + i * 11 % 14) * 7;
    return `<path stroke="#3265ad" stroke-width="2" d="M${x} ${y}v${-(y % 70)}M${x + dx} ${y}v${(i * 17) % 55}"/>
      <path stroke="#087e82" stroke-width="2.8" d="M${x} ${y}h${dx}"/>
      <path stroke="#224e58" stroke-width="4" d="M${x - 2} ${y}h4M${x + dx - 2} ${y}h4"/>`;
  });
  const carry = "M0 99H48V61H95V124H153V195H210V249H254";
  return `${label("layout")}<text x="254" y="22" class="design-muted" text-anchor="end">c₈</text>
    <g transform="translate(0 40)">
      <rect x="3" y="3" width="248" height="280" fill="#edf5f5" stroke="#74969e"/>
      ${cells}<g class="design-metal">${metal}</g>
      <path stroke="#087e82" stroke-width="3" opacity=".7" d="M8 8H246M8 62H246M8 116H246M8 170H246M8 224H246M8 278H246"/>
      <path stroke="white" stroke-width="8" d="${carry}"/>
      <path stroke="#e99e73" stroke-width="4" d="${carry}"/>
      <path class="design-carry" pathLength="100" d="${carry}"/>
      ${[[48,99],[48,61],[95,61],[95,124],[153,124],[153,195],[210,195],[210,249]].map(([x,y]) =>
        `<rect x="${x-3}" y="${y-3}" width="6" height="6" stroke="#a8431b" fill="#ffddac" stroke-width="2"/>`).join("")}
      <path class="design-probe" d="M0 0H254"/>
      <path stroke="#365465" stroke-width="1.7" d="M0 14V0H14M240 0H254V14M254 272V286H240M14 286H0V272"/>
    </g>
    <path stroke="#3265ad" stroke-width="4" d="M0 355H24"/><text x="32" y="361">M1</text>
    <path stroke="#087e82" stroke-width="4" d="M91 355H115"/><text x="123" y="361">M2</text>
    <rect x="186" y="349" width="11" height="11" stroke="#a8431b" fill="#ffddac" stroke-width="2"/>
    <text x="208" y="361" data-label="via"></text>`;
}

function network(narrow) {
  const channels = ["blue", "teal", "orange"];
  return `<g class="design-net" transform="${narrow ? "translate(151 127) rotate(90) scale(.75 1.1)" : "translate(205 119)"}">
    ${channels.map((color, i) => {
      const path = narrow ? `M-31 ${(1-i)*87}H-16V${(1-i)*27}H0` :
        `M-49 ${i * 126 - 45}H${-18-i*10}V${(i-1)*27}H0`;
      return trace(path, .34 + .12 * i, .86, color);
    }).join("")}
    <path class="design-links" d="${repeat(3, i => repeat(5, j => `M0 ${i*27-27}L29 ${j*23-46}L58 ${i*27-27}`))}"/>
    ${channels.map((color, i) => trace(`M0 ${i*27-27}L29 ${23-i*23}L58 ${i*27-27}L69 0`, 1 + .08*i, .58, color)).join("")}
    ${[3, 5, 3].map((n, i) => repeat(n, j => `<circle cx="${29*i}" cy="${(j-(n-1)/2)*(i === 1 ? 23 : 27)}" r="4.8"/>`)).join("")}
  </g>`;
}

function designInputs(narrow) {
  const arrowPath = narrow ? "M85 147H104L115 138M214 147H198L187 138" : "M199 201V181L205 150M207 270H254V174L234 165";
  const lib = narrow ? [12,130] : [170,221];
  const flow = narrow ? [218,130] : [170,291];
  return `${trace(arrowPath, .47, .8, "blue")}
    <g class="design-sheet design-blue" transform="translate(${lib})">
      ${label("library",0,0)}<text y="21">.lib</text><text y="41">LEF</text>
    </g>
    <g class="design-sheet design-teal" transform="translate(${flow})">
      ${label("dataflow",0,0)}<text y="21">W@SRAM</text><text y="41">x → 16</text>
    </g>`;
}

const part = (name, x, y, contents) => `<g class="design-${name}" transform="translate(${x} ${y})">${contents}</g>`;
function arrow(d, at, x, y, angle = 0, color = "teal") {
  return `<g class="design-arrow design-${color}">${trace(d, at, .75, color)}
    <path fill="currentColor" transform="translate(${x} ${y}) rotate(${angle})" d="M-8 -4L0 0L-8 4Z"/></g>`;
}

function artwork(mode) {
  const mobile = mode === "mobile";
  const tablet = mode === "tablet";
  const compact = mode === "compact";
  const verticalInput = mobile || compact;
  const pos = mobile ? [[22,186], [22,377], [22,569], [22,766], [22,963]] :
    compact ? [[22,186], [22,377], [307,80], [307,300], [602,80]] :
    tablet ? [[285,14], [285,226], [16,442], [16,650], [305,442]] :
      [[285,14], [285,226], [588,14], [588,226], [885,14]];
  const review = mobile ? [152,1362] : compact ? [431,558] : tablet ? [284,866] : [639,417];
  let connections;
  if (mobile) {
    connections = `${arrow("M151 548V569", 4.45, 151, 569, 90)}
      ${arrow("M151 741V766", 6.4, 151, 766, 90)}
      ${arrow("M151 942V963", 8.3, 151, 963, 90, "orange")}
      ${arrow("M276 1252H297V1342H6V217Q6 208 17 208", 10.5, 17, 208, 0, "orange")}`;
  } else if (compact) {
    connections = `${arrow("M265 469H286V144H304", 4.45, 304, 144)}
      ${arrow("M439 259V296", 6.4, 439, 296, 90)}
      ${arrow("M572 219H602", 6.72, 602, 219, 0, "orange")}
      ${arrow("M573 390H602", 8.3, 602, 390, 0, "blue")}
      ${arrow("M729 456V558H6V208H17", 10.5, 17, 208, 0, "orange")}`;
  } else if (tablet) {
    connections = `${arrow("M408 194V219", 3, 408, 219, 90)}
      ${arrow("M408 400V417H144V439", 4.45, 144, 439, 90)}
      ${arrow("M148 621V645", 6.4, 148, 645, 90)}
      ${arrow("M281 581H305", 6.72, 305, 581, 0, "orange")}
      ${arrow("M281 751H304", 8.3, 304, 751, 0, "blue")}
      ${arrow("M432 821V866H6V410H261V163", 10.5, 261, 163, -90, "orange")}`;
  } else {
    connections = `${arrow("M408 194V221", 3, 408, 221, 90)}
      ${arrow("M532 318H548Q561 318 561 305V91Q561 78 574 78H583", 4.45, 583, 78)}
      ${arrow("M720 193V222", 6.4, 720, 222, 90)}
      ${arrow("M853 153H885", 6.72, 885, 153, 0, "orange")}
      ${arrow("M854 316H884", 8.3, 884, 316, 0, "blue")}
      ${arrow("M1012 390V403Q1012 417 998 417H275Q261 417 261 403V163", 10.5, 261, 163, -90, "orange")}`;
  }
  return `${part("papers", 12, verticalInput ? 6 : 20, papers(verticalInput))}${designInputs(verticalInput)}${network(verticalInput)}
    ${verticalInput ? arrow("M151 178V183", 1.43, 151, 183, 90) + arrow("M151 363V377", 3, 151, 377, 90) : arrow("M274 119H283", 1.34, 283, 119)}
    ${part("rtl", ...pos[0], proposal())}${part("tree", ...pos[1], analysis())}
    ${part("gates", ...pos[2], gates())}${part("scope", ...pos[3], simulation())}
    ${part("layout", ...pos[4], layout())}${connections}
    <g class="design-feedback" transform="translate(${review[0]} ${review[1]})">
      <text data-label="review" text-anchor="middle" y="6"></text>
    </g>`;
}

function timeline(svg) {
  const motions = [];
  const animate = (node, start, span, frames) => {
    const keys = frames.map((frame, index) => ({
      ...frame, offset: (start + span * index / (frames.length - 1)) / 12
    }));
    // Hold the ends so the browser does not interpolate back to the base style.
    const motion = node.animate([{...frames[0], offset: 0}, ...keys, {...frames.at(-1), offset: 1}],
      { duration: 12000, iterations: Infinity });
    motion.pause();
    motions.push(motion);
  };
  for (const node of svg.querySelectorAll(".design-signal")) {
    animate(node, +node.dataset.at, +node.dataset.span, [{strokeDashoffset: 23}, {strokeDashoffset: -100}]);
  }
  for (const node of svg.querySelectorAll(".design-highlight")) {
    animate(node, +node.dataset.at, .88, [{opacity: 0}, {opacity: 1}, {opacity: .8}, {opacity: 0}]);
  }
  for (const node of svg.querySelectorAll(".design-scan")) {
    animate(node, +node.dataset.at, .78, [0, 1, 1, 0].map((opacity, i) => ({opacity, transform: `translateY(${i * 21}px)`})));
  }
  const change = (selector, start, span, frames) => animate(svg.querySelector(selector), start, span, frames);
  change(".design-net", .65, 1.5, [{fill: "#fff"}, {fill: "#80d6cb"}, {fill: "#fff"}]);
  change(".design-tree circle", 3.5, 1, [{fill: "#e4f4f2"}, {fill: "#70cebf"}, {fill: "#e4f4f2"}]);
  for (const [i, gate] of svg.querySelectorAll(".design-gate path:last-child").entries()) {
    const fill = getComputedStyle(gate).fill;
    animate(gate, [5, 5.7, 5.4, 5.8, 6.2][i], 1, [{fill}, {fill: i === 4 ? "#ffa565" : "#80d6cb"}, {fill}]);
  }
  change(".design-cursor", 6.5, 2.2, [0, 64, 129, 129, 215].map(x => ({transform: `translateX(${x}px)`})));
  change(".design-match", 7.15, 1.6, [{fill: "#087e82"}, {fill: "#a4382b"}, {fill: "#087e82"}]);
  for (const [i, row] of svg.querySelectorAll(".design-row").entries()) {
    animate(row, 7.1 + i * .1, .38, [{opacity: .4}, {opacity: 1}]);
  }
  change(".design-metal", 8.12, .8, [{opacity: .2}, {opacity: 1}]);
  change(".design-carry", 8.9, 1.8, [{strokeDashoffset: 100}, {strokeDashoffset: 0}]);
  change(".design-probe", 8.28, 2.5, [0, 1, 1, 0].map((opacity, i) => ({opacity, transform: `translateY(${i * 95}px)`})));
  change(".design-feedback", 10.15, 1.8, [{fill: "#687072"}, {fill: "#a4382b"}, {fill: "#687072"}]);
  return motions;
}

export function mount(host, lang) {
  const brief = document.createElement("p");
  brief.className = "design-brief";
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.classList.add("design-scene");
  svg.setAttribute("role", "img");
  host.append(brief, svg);
  let mode;
  let motions = [];
  let running = false;

  function setActive(active) {
    running = active;
    for (const motion of motions) active ? motion.play() : motion.pause();
  }

  function setLanguage(language) {
    lang = language;
    const index = lang === "zh" ? 1 : 0;
    brief.textContent = labels.brief[index];
    svg.setAttribute("aria-label", labels.description[index]);
    for (const node of svg.querySelectorAll("[data-label]")) node.textContent = labels[node.dataset.label][index];
  }

  function arrange() {
    const width = host.clientWidth;
    if (!width) return;
    const next = width < 548 ? "mobile" : window.innerWidth <= 850 ? "tablet" : width < 950 ? "compact" : "desktop";
    if (next === mode) return;
    mode = next;
    const time = motions[0]?.currentTime ?? 0;
    for (const motion of motions) motion.cancel();
    svg.dataset.mode = mode;
    svg.setAttribute("viewBox", `0 0 ${{mobile: "304 1380", tablet: "575 900", compact: "876 578", desktop: "1152 440"}[mode]}`);
    svg.innerHTML = artwork(mode);
    setLanguage(lang);
    motions = timeline(svg);
    for (const motion of motions) motion.currentTime = time;
    setActive(running);
  }

  arrange();
  new ResizeObserver(arrange).observe(host);
  return { setActive, setLanguage };
}
