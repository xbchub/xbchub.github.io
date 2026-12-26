const labels = {
  description: [
    "AI-assisted design loop. Dataflow, timing constraints and standard cells guide the choice of pipeline stages. A simulation mismatch prompts an RTL fix to align the operands. Synthesis and physical layout feed timing, power and area trade-offs back to the engineer.",
    "AI 辅助芯片设计示意。根据数据流、时序约束和标准单元库比较两种流水线方案。仿真发现操作数错拍，反馈给 AI 修正 RTL 后重新验证。综合和布局布线后，工程师复核时序、功耗与面积，调整架构选择。"
  ],
  graph: ["Dataflow", "数据流图"], timing: ["Timing", "时序约束"], cells: ["Cells", "单元库"],
  area: ["Area", "面积"], delay: ["Delay", "延迟"],
  choices: ["AI architecture search", "AI 辅助架构探索"], rtl: ["RTL generation", "RTL 生成"],
  gates: ["Gate netlist", "门级网表"], bit: ["Bit 7", "第 7 位"], simulation: ["Verification", "功能验证"],
  mismatch: ["Mismatch", "不匹配"], match: ["Match", "匹配"],
  layout: ["Physical layout", "布局布线"], via: ["Via", "过孔"],
  repair: ["RTL repair", "RTL 修正"], review: ["Engineer review · STA & PPA", "工程师复核 · 时序与 PPA"]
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
    ["graph", "blue", `<path d="M8 5L39 16L8 29L39 45L8 56M39 16H78L111 30L78 45H39M39 45L78 16"/>
      ${[[8,5],[8,29],[8,56],[39,16],[39,45],[78,16],[78,45],[111,30]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="6"/>`).join("")}`],
    ["timing", "teal", `<path d="M0 22H10V3H36V22H62V3H88V22H118M0 43H20L28 57H79L87 43H118M0 57H20L28 43H79L87 57H118"/>
      <path stroke-dasharray="4 4" opacity=".6" d="M10 0V62M62 0V62M114 0V62"/>`],
    ["cells", "orange", repeat(3, i => `<g transform="translate(${i===1 ? 118 : 0} ${i*21}) scale(${i===1 ? -1 : 1} 1)">
      <path fill="currentColor" d="M0 0h19v16H0zM21 0h32v16H21zM55 0h24v16H55zM81 0h35v16H81z"/>
      <path opacity=".55" d="M0 18H118M8 4H15M33 12H48M62 4H73M88 12H109"/></g>`)]
  ];
  const x = narrow ? 7 : 11;
  return sheets.map(([name, color, drawing], i) => `
    <g class="design-sheet design-${color}" transform="translate(${narrow ? `${i * 96} 0` : `0 ${i * 126}`})">
      <g transform="scale(${narrow ? ".58 .9" : "1"})">
        <path fill="#ecf1f2" d="M4 4H127L148 25V112H4Z"/>
        <path fill="white" stroke="#a2b5bb" d="M0 0H123L144 21V108H0Z"/>
        <path fill="currentColor" fill-opacity=".13" stroke="currentColor" d="M123 0V21H144Z"/>
      </g>
      ${label(name, x, narrow ? 20 : 24)}
      <path stroke="currentColor" opacity=".3" d="M${x} ${narrow ? 27 : 31}H${narrow ? 77 : 133}"/>
      <g class="design-input" transform="${narrow ? "translate(8 39) scale(.57 .74)" : "translate(13 40)"}">${drawing}</g>
      <path class="design-scan" d="M3 31H${narrow ? 81 : 141}" data-at="${i * 0.24}"/>
    </g>`).join("");
}

function choices() {
  const reg = (x,y) => `<g transform="translate(${x} ${y})" stroke="currentColor" stroke-width="1.6">
    <rect x="-11" y="-13" width="22" height="26" fill="white"/>
    <path d="M-6 13L0 7L6 13M-5 -4H5"/></g>`;
  return `${label("choices")}${["A", "B"].map((id,i) => `
    <g class="design-choice design-${i ? "teal" : "blue"}" transform="translate(0 ${65+i*74})">
      <rect class="design-selection" width="258" height="66" y="-33" rx="4" fill="currentColor" fill-opacity=".055" stroke="currentColor"/>
      <text x="9" y="6" font-weight="bold" fill="currentColor">${id}</text>
      ${trace("M34 -21H49L64 -10M34 -6H49L64 -10M88 -10H148L161 0M34 18H148L161 6M185 3H248",1.1+i*.65,.9,i ? "teal" : "blue")}
      <g fill="white" stroke="currentColor" stroke-width="1.6"><circle cx="75" cy="-10" r="14"/><circle cx="173" cy="3" r="14"/></g>
      <g text-anchor="middle" font-size="21"><text x="75" y="-3">×</text><text x="173" y="10">+</text></g>
      ${i ? reg(118,-10)+reg(118,18) : ""}${reg(216,3)}
    </g>`).join("")}`;
}

function rtl() {
  return `${label("rtl")}<text x="255" y="22" class="design-muted" text-anchor="end">B.sv</text>
    <path stroke="var(--line)" d="M0 37V171"/>
    <rect class="design-highlight" width="255" height="22" y="124" data-at="6.2"/>
    ${[
      `<tspan>always_ff</tspan> @(<tspan>posedge</tspan> clk)`,
      `<tspan>begin</tspan>`,
      `p_q &lt;= x * w;`,
      `b_q &lt;= b;`,
      `y &lt;= p_q + <tspan class="design-fault" x="137">b;</tspan><tspan class="design-fix" x="137">b_q;</tspan>`,
      `<tspan>end</tspan>`
    ].map((line, i) => `<g transform="translate(0 ${i * 22 + 36})">
      <rect class="design-highlight" width="255" height="22" data-at="${2.4 + i * .22}"/>
      <text x="${i >= 2 && i <= 4 ? 30 : 10}" y="17">${line}</text>
    </g>`).join("")}`;
}

function gates() {
  const gate = (kind, x, y) => `<g transform="translate(${x} ${y})" class="design-gate design-${kind}">
    ${kind === "xor" ? `<path d="M-5 -16Q9 0 -5 16" fill="none"/>` : ""}
    <path d="${kind === "and" ? "M0 -16H23A16 16 0 0 1 23 16H0Z" : "M0 -16Q26 -16 39 0Q26 16 0 16Q14 0 0 -16Z"}"/>
  </g>`;
  return `${label("gates")}<text class="design-muted" data-label="bit" x="260" y="22" text-anchor="end"></text>
    ${trace("M23 54H65M23 74H65", 8.9)}
    ${trace("M32 54V141H72M44 74V161H72", 8.95, 1.1)}
    ${trace("M23 118H124V84H146M124 118V128H139", 9, 1, "orange")}
    ${trace("M97 64H146M110 64V108H139", 9.5, 0.85, "blue")}
    ${trace("M178 74H232", 10, 0.7, "blue")}
    ${trace("M111 151H168V149H201M178 118H186V129H201", 9.95, 0.7, "orange")}
    ${trace("M233 139H239", 10.5, 0.3, "orange")}
    ${gate("xor", 58, 64)}${gate("xor", 139, 74)}${gate("and", 72, 151)}${gate("and", 139, 118)}${gate("or", 194, 139)}
    <circle cx="32" cy="54" r="3"/><circle cx="44" cy="74" r="3"/>
    <circle cx="110" cy="64" r="3"/><circle cx="124" cy="118" r="3"/>
    <text y="57">a₇</text><text y="81">b₇</text><text y="123">c₇</text>
    <text x="237" y="79">s₇</text><text x="242" y="144" class="design-cout">c₈</text>`;
}

function simulation() {
  const sample = (i, y, value) => `<g transform="translate(${46+i*54} ${y})">
    <path fill="currentColor" fill-opacity=".08" stroke="currentColor" d="M0 0L4 -12H50L54 0L50 12H4Z"/>
    <text x="27" y="5" text-anchor="middle" fill="currentColor">${value}</text></g>`;
  // At the third edge, p_q is FF; using b (40) instead of b_q (01) shifts the addend by one cycle.
  const results = ["013", "053", "100", "0E8"];
  return `${label("simulation")}
    ${repeat(4, i => `<path d="M${46 + i * 54} 40V170" stroke="#aebfca" stroke-dasharray="3 3"/>`)}
    ${["clk", "ref", "rtl", "eq"].map((s, i) => `<text y="${63 + 32 * i}">${s}</text>`).join("")}
    <path stroke="#506371" stroke-width="1.8" d="M38 67H46${"V49h27V67h27".repeat(4)}"/>
    <g class="design-teal">${results.map((v,i) => sample(i,90,v)).join("")}</g>
    <g class="design-blue">${results.map((v,i) => i===2 ? "" : sample(i,122,v)).join("")}</g>
    <g class="design-fault">
      <rect x="154" y="40" width="54" height="130" fill="currentColor" opacity=".09"/>
      <text data-label="mismatch" x="262" y="22" text-anchor="end"></text>
      ${sample(2,122,"13F")}<path stroke="currentColor" stroke-width="2" d="M46 147H154V165H208V147H262"/>
    </g>
    <g class="design-fix">
      <text data-label="match" x="262" y="22" text-anchor="end"></text>
      ${sample(2,122,results[2])}<path stroke="currentColor" stroke-width="2" d="M46 147H262"/>
    </g>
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

function tradeoffs(narrow) {
  return `<g class="design-frontier" transform="${narrow ? "translate(216 123)" : "translate(177 218)"}">
    <text data-label="delay" y="12"></text>
    <g transform="${narrow ? "translate(2 19) scale(1 .48)" : "translate(3 23)"}">
      <path d="M0 0V87H72" stroke="#9ba9af" stroke-width="1.5"/>
      ${[[20,6],[23,33],[37,16],[46,46],[59,59],[64,31],[60,14]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="#b0c0c6"/>`).join("")}
      <path stroke="#087e82" d="M8 12L16 44L30 62L52 74L68 78" stroke-width="2"/>
      <circle cx="16" cy="44" r="5" fill="#3265ad"/><circle cx="52" cy="74" r="5" fill="#087e82"/>
    </g>
    ${narrow ? "" : `<text x="32" y="76" fill="#3265ad">A</text><text x="65" y="95" fill="#087e82">B</text>`}
    <text x="75" y="${narrow ? 77 : 129}" text-anchor="end" data-label="area"></text>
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
  const pos = mobile ? [[22,196], [22,401], [22,832], [22,620], [22,1038]] :
    compact ? [[22,196], [22,401], [313,100], [313,340], [606,100]] :
    tablet ? [[285,14], [285,226], [16,657], [16,450], [305,450]] :
      [[285,14], [285,226], [588,14], [588,226], [885,14]];
  const review = mobile ? [152,1435] : compact ? [418,636] : tablet ? [284,872] : [769,461];
  const repair = mobile ? [226,597] : compact ? [319,599] : tablet ? [390,432] : [564,423];
  let connections;
  if (mobile) {
    connections = `${arrow("M100 577V619", 3.75, 100, 619, 90)}
      ${arrow("M284 710H293V597H156V576", 5.65, 156, 576, -90, "blue")}
      ${arrow("M151 796V831", 8.2, 151, 831, 90)}
      ${arrow("M284 971H294V1017H13V1177H22", 10.6, 22, 1177, 0, "orange")}
      ${arrow("M276 1327H297V1410H6V253Q6 245 17 245", 13, 17, 245, 0, "orange")}`;
  } else if (compact) {
    connections = `${arrow("M280 478H309", 3.75, 309, 478)}
      ${arrow("M444 517V599H145V577", 5.65, 145, 577, -90, "blue")}
      ${arrow("M445 333V281", 8.2, 445, 281, -90)}
      ${arrow("M578 239H606", 10.6, 606, 239, 0, "orange")}
      ${arrow("M733 476V636H6V245H17", 13, 17, 245, 0, "orange")}`;
  } else if (tablet) {
    connections = `${arrow("M379 402V410H144V449", 3.75, 144, 449, 90)}
      ${arrow("M250 449V432H490V403", 5.65, 490, 403, -90, "blue")}
      ${arrow("M148 625V656", 8.2, 148, 656, 90)}
      ${arrow("M281 796H291V589H305", 10.6, 305, 589, 0, "orange")}
      ${arrow("M432 821V872H4V390H267V163", 13, 267, 163, -90, "orange")}`;
  } else {
    connections = `${arrow("M544 315H583", 3.75, 583, 315)}
      ${arrow("M720 401V411Q720 423 708 423H422Q410 423 410 411V401", 5.65, 410, 401, -90, "blue")}
      ${arrow("M720 222V193", 8.2, 720, 193, -90)}
      ${arrow("M853 153H885", 10.6, 885, 153, 0, "orange")}
      ${arrow("M1012 390V447Q1012 461 998 461H275Q261 461 261 447V163", 13, 261, 163, -90, "orange")}`;
  }
  return `${part("papers", 12, verticalInput ? 6 : 20, papers(verticalInput))}${tradeoffs(verticalInput)}${network(verticalInput)}
    ${verticalInput ? arrow("M151 178V195", 1.3, 151, 195, 90) + arrow("M151 374V400", 2.15, 151, 400, 90) : arrow("M274 119H283", 1.3, 283, 119) + arrow("M408 194V222", 2.15, 408, 222, 90)}
    ${part("choices", ...pos[0], choices())}${part("rtl", ...pos[1], rtl())}
    ${part("gates", ...pos[2], gates())}${part("scope", ...pos[3], simulation())}
    ${part("layout", ...pos[4], layout())}${connections}
    <g class="design-feedback" text-anchor="middle">
      <text x="${repair[0]}" y="${repair[1]+6}" fill="var(--design-blue)" data-label="repair"></text>
      <text x="${review[0]}" y="${review[1]+6}" data-label="review"></text>
    </g>`;
}

function timeline(svg) {
  const motions = [];
  const duration = 15;
  const animate = (node, start, span, frames) => {
    const keys = frames.map((frame, index) => ({
      ...frame, offset: (start + span * index / (frames.length - 1)) / duration
    }));
    // Hold the ends so the browser does not interpolate back to the base style.
    const motion = node.animate([{...frames[0], offset: 0}, ...keys, {...frames.at(-1), offset: 1}],
      { duration: duration * 1000, iterations: Infinity });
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
  change(".design-selection", .85, 1.3, [{opacity: .25}, {opacity: 1}, {opacity: .25}]);
  change(".design-choice.design-teal .design-selection", 0, 2.2, [{opacity: 1}, {opacity: .25}, {opacity: 1}]);
  for (const node of svg.querySelectorAll(".design-fault, .design-fix")) {
    const error = node.classList.contains("design-fault") ? 1 : 0;
    const code = node.closest(".design-rtl");
    const start = 3.3;
    animate(node, start, (code ? 6.6 : 7.65) - start, [
      {opacity: 1-error, easing: "step-start"}, {opacity: error, easing: "step-end"}, {opacity: 1-error}
    ]);
  }
  for (const [i, gate] of svg.querySelectorAll(".design-gate path:last-child").entries()) {
    const fill = getComputedStyle(gate).fill;
    animate(gate, [8.9, 9.6, 9.3, 9.7, 10.1][i], 1, [{fill}, {fill: i === 4 ? "#ffa565" : "#80d6cb"}, {fill}]);
  }
  change(".design-cursor", 4.1, 4.2, [0, 108, 108, 108, 108, 108, 216].map(x => ({transform: `translateX(${x}px)`})));
  for (const [i, row] of svg.querySelectorAll(".design-row").entries()) {
    animate(row, 10.5 + i * .1, .38, [{opacity: .55}, {opacity: 1}]);
  }
  change(".design-metal", 11.15, .8, [{opacity: .45}, {opacity: 1}]);
  change(".design-carry", 11.5, 1.8, [{strokeDashoffset: 100}, {strokeDashoffset: 0}]);
  change(".design-probe", 11, 2.5, [0, 1, 1, 0].map((opacity, i) => ({opacity, transform: `translateY(${i * 95}px)`})));
  change("[data-label=review]", 13, 1.9, [{fill: "#687072"}, {fill: "#b55025"}, {fill: "#687072"}]);
  return motions;
}

export function mount(host, lang) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.classList.add("design-scene");
  svg.setAttribute("role", "img");
  host.append(svg);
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
    svg.setAttribute("viewBox", `0 0 ${{mobile: "304 1455", tablet: "575 900", compact: "876 659", desktop: "1152 486"}[mode]}`);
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
