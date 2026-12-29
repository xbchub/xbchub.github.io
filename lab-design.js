const labels = {
  description: [
    "AI-assisted chip design illustration. Papers, constraints and input traces guide the mapping of banked SRAM to a processing array. The simulation log reveals a misaligned operand in the generated RTL. After repair and verification, synthesis and routing reports inform a review of timing, power and area.",
    "AI 辅助芯片设计示意。结合论文、设计规格、工作负载和工艺库，探索分组存储与计算阵列的数据流。根据仿真日志定位 RTL 中错拍的操作数，修正后重新验证，再对照综合与布线报告复核时序、功耗和面积。"
  ],
  paper: ["Paper", "论文"], spec: ["Spec", "规格"], workload: ["Workload", "工作负载"],
  library: ["Cell library", "工艺库"],
  area: ["Area", "面积"], delay: ["Delay", "时延"], latency: ["Latency", "任务延迟"],
  choices: ["AI architecture search", "AI 辅助架构探索"], rtl: ["RTL generation", "RTL 生成"],
  gates: ["Gate netlist", "门级网表"], simulation: ["Verification", "功能验证"],
  mismatch: ["Mismatch", "不匹配"], match: ["Match", "匹配"],
  layout: ["Physical layout", "布局布线"], via: ["Via", "过孔"],
  repair: ["RTL repair", "RTL 修正"], review: ["Engineering review · STA & PPA", "工程师复核 · 时序与 PPA"],
  power: ["Power", "功耗"],
  synthesis: ["SYN", "综合"], routed: ["P&R", "布线"]
};

const stageCopy = {
  inputs: {
    title: ["Paper / Spec / Workload", "论文 / 规格 / 工作负载"],
    description: [
      "Research evidence and workload constraints set the design brief.",
      "论文证据与工作负载约束先形成设计目标。"
    ]
  },
  architecture: {
    title: ["AI architecture search", "AI 辅助架构探索"],
    description: [
      "The search compares dataflows and keeps a promising array candidate.",
      "探索不同数据流，并保留有潜力的计算阵列候选。"
    ]
  },
  rtl: {
    title: ["RTL generation", "RTL 生成"],
    description: [
      "The selected mapping becomes cycle-level RTL for the tile.",
      "选定的数据映射转化为计算 tile 的逐周期 RTL。"
    ]
  },
  verification: {
    title: ["Verification", "功能验证"],
    description: [
      "Simulation exposes a mismatch, RTL repair addresses it, and the next run matches.",
      "仿真先显示不匹配，修正 RTL 后重新运行并确认一致。"
    ]
  },
  physical: {
    title: ["Physical layout / PPA", "布局布线 / PPA"],
    description: [
      "Synthesis, routing and reports turn the candidate into a timing, power and area review.",
      "综合、布线与报告把候选方案带入时序、功耗和面积复核。"
    ]
  }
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
  const step = narrow ? 23 : 40;
  const table = [["x", "w", "b"], ["0F", "11", "01"], ["0C", "0E", "40"]];
  const sheets = [
    ["paper", "blue", `<g transform="${narrow ? "translate(7 32) scale(.58 .92)" : "translate(11 37)"}">
      <path stroke="#94a5ad" stroke-width="2.6" d="M0 0H118M0 8H74M0 16H43M0 24H38M0 32H43M0 40H40M0 48H35M0 56H44M0 64H30"/>
      <path stroke="#8498a6" d="M52 16V63H122"/>
      <path stroke="currentColor" stroke-width="2" d="M56 58L71 55L86 46L101 34L117 18"/>
      <path stroke="#c05828" stroke-width="2" d="M56 58L71 57L86 53L101 50L117 47"/></g>`],
    ["spec", "orange", `<text x="${narrow ? 7 : 11}" y="${narrow ? 44 : 52}">${narrow ? "SIMD.I8" : "SIMD · INT8"}</text>
      <text x="${narrow ? 7 : 11}" y="${narrow ? 65 : 74}">${narrow ? "II = 1" : "II = 1 cycle"}</text>
      <path transform="${narrow ? "translate(7 86) scale(.57 .85)" : "translate(11 96)"}" stroke="currentColor" stroke-width="1.8" d="M0 0H8V-12H26V0H44V-12H62V0H80V-12H98V0H116V-12H123"/>`],
    ["workload", "teal", `<g transform="${narrow ? "translate(7 29)" : "translate(12 34)"}" text-anchor="middle">
      <rect y="22" width="${3*step}" height="21" fill="#ddf3ef"/>
      <path stroke="#b7c9c6" d="M0 21H${3*step}M0 43H${3*step}M0 65H${3*step}M${step} 0V65M${2*step} 0V65"/>
      ${table.map((row,j) => row.map((v,i) => `<text x="${(i+.5)*step}" y="${j*22+16}">${v}</text>`).join("")).join("")}</g>`]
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
      ${drawing}
      <path class="design-scan" d="M3 31H${narrow ? 81 : 141}" data-at="${i * 0.24}"/>
    </g>`).join("");
}

function choices() {
  const lanes = repeat(4, row => `<g class="${row < 2 ? "design-base" : "design-extra"}" transform="translate(0 ${62+24*row})">
    <g transform="translate(1 -9)">
      <rect width="53" height="18" fill="#e8effa" stroke="#3265ad"/>
      <path stroke="#8faed2" d="M2 6H51M2 12H51${repeat(7, j => `M${6+j*7} 1v16`)}"/>
      <path stroke="#3265ad" stroke-width="2.5" d="M3 1V17M6 15H49"/>
    </g>
    ${trace(`M54 ${row%2 ? -24 : 24}H74L104 0H224`,1.15+row*.29,1,"blue")}
    ${repeat(4, col => `<g transform="translate(${114+col*27} -10)">
      <rect class="design-pe" width="21" height="20" fill="#e3f3ef" stroke="#087e82"/>
      <path stroke="#087e82" stroke-width="1.4" d="M4 4l6 6M4 10l6 -6M13 7h5M15.5 4v6M3 15H18"/>
    </g>`)}
    <rect x="224" y="-9" width="31" height="18" fill="#fcf1e7" stroke="#c05828"/>
    <path d="M230 -8V8M236 -8V8M242 -8V8M248 -8V8" stroke="#d9a682"/>
    <path d="M255 0H262" stroke="#c05828" stroke-width="1.5"/>
    <circle cx="262" r="2.2" fill="#c05828"/>
  </g>`);
  return `${label("choices")}
    <g class="design-blocks" text-anchor="middle">
      <text x="27" y="45">SRAM</text><text x="84" y="45">NoC</text>
      <text x="165" y="45" class="design-option-a" fill="#3265ad">A · 2×4 PE</text>
      <text x="165" y="45" class="design-option-b" fill="#087e82">B · 4×4 PE</text>
      <text x="239" y="45">RF</text>
    </g>
    <path stroke="#a5b9c9" stroke-width="1.2" d="${repeat(4,i=>repeat(4,j=>`M74 ${62+i*24}L104 ${62+j*24}`))}"/>
    <path stroke="#78ada8" stroke-width="1.7" d="${repeat(4,i=>`M${124+i*27} 62V134`)}"/>
    ${lanes}
    ${trace("M262 62V165H54",2.55,.86,"orange")}
    <path d="M62 161L54 165L62 169Z" fill="#c05828"/>
    <rect x="1" y="154" width="53" height="22" stroke="#3265ad" fill="#edf3fb"/>
    <text x="27" y="170" text-anchor="middle">DMA</text>
    <path d="M28 154V143M24 148L28 143L32 148" stroke="#3265ad" stroke-width="1.5"/>`;
}

function rtl() {
  return `${label("rtl")}<text x="255" y="22" class="design-muted" text-anchor="end">tile.sv</text>
    <path stroke="var(--line)" d="M0 37V171"/>
    <rect class="design-highlight" width="258" height="20" y="131" data-at="6.2"/>
    ${[
      [0, `<tspan>for</tspan> (<tspan>genvar</tspan> i=0; i&lt;N; i++)`],
      [1, `<tspan>always_ff</tspan> @(<tspan>posedge</tspan> clk)`],
      [2, `<tspan>if</tspan> (en) <tspan>begin</tspan>`],
      [3, `p_q[i] &lt;= x[i] * w[i];`],
      [3, `b_q[i] &lt;= b[i];`],
      [3, `y[i] &lt;= p_q[i] + <tspan class="design-fault" x="191">b[i];</tspan><tspan class="design-fix" x="191">b_q[i];</tspan>`],
      [2, `<tspan>end</tspan>`]
    ].map(([depth,line], i) => `<g transform="translate(0 ${i * 19 + 36})">
      <rect class="design-highlight" width="258" height="19" data-at="${2.4 + i * .20}"/>
      <text x="${8+depth*10}" y="15">${line}</text>
    </g>`).join("")}`;
}

function gates() {
  const gate = (kind, x, y) => `<g transform="translate(${x} ${y})" class="design-gate design-${kind}">
    ${kind === "xor" ? `<path d="M-5 -16Q9 0 -5 16" fill="none"/>` : ""}
    <path d="${kind === "and" ? "M0 -16H23A16 16 0 0 1 23 16H0Z" : "M0 -16Q26 -16 39 0Q26 16 0 16Q14 0 0 -16Z"}"/>
  </g>`;
  return `${label("gates")}<text class="design-muted" x="260" y="22" text-anchor="end">[7]</text>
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
  const channels = ["blue", "orange", "teal"];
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
  return `${trace(narrow ? "M84 156H104L122 145" : "M205 197V175L212 149", .62, .8, "blue")}
    <g class="design-library" transform="${narrow ? "translate(12 133)" : "translate(174 213)"}">
      ${label("library",0,0)}<text y="19">.lib</text><text y="37">.lef</text>
    </g>
    <g class="design-frontier" transform="${narrow ? "translate(216 123)" : "translate(177 258)"}">
    <text data-label="latency" y="12"></text>
    <g transform="${narrow ? "translate(2 19) scale(1 .48)" : "translate(3 23)"}">
      <path d="M0 0V87H72" stroke="#9ba9af" stroke-width="1.5"/>
      ${[[20,6],[23,33],[37,16],[46,46],[59,59],[64,31],[60,14]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="3.2" fill="#b0c0c6"/>`).join("")}
      <path stroke="#087e82" d="M8 12L16 44L30 62L52 74L68 78" stroke-width="2"/>
      <circle cx="16" cy="44" r="5" fill="#3265ad"/><circle cx="52" cy="74" r="5" fill="#087e82"/>
      <circle class="design-option-a" cx="16" cy="44" r="9" fill="none" stroke="#3265ad"/>
      <circle class="design-option-b" cx="52" cy="74" r="9" fill="none" stroke="#087e82"/>
    </g>
    ${narrow ? "" : `<text x="32" y="76" fill="#3265ad">A</text><text x="65" y="95" fill="#087e82">B</text>`}
    <text x="75" y="${narrow ? 77 : 126}" text-anchor="end" data-label="area"></text>
  </g>`;
}

function toolchain(mode) {
  const [y, columns, width] = {
    desktop: [484, 4, 282], compact: [662, 4, 213], tablet: [898, 2, 275], mobile: [1460, 1, 280]
  }[mode];
  const compact = mode === "compact";
  const stages = [
    [3.8, "tb.sv", "wave.vcd", "sim.log", `<tspan class="design-fault" x="99">13F ≠ 100</tspan><tspan class="design-fix" x="99">100 = 100</tspan>`],
    [8.5, "tile.sv", "gates.v", "stat.rpt", "cells, area"],
    [10.9, "gates.v", "tile.gds", "sta.rpt", "p_q/Q → y/D"]
  ];
  const step = (width-62)/3;
  const chart = [["power", .64, .78], ["delay", .88, .63], ["area", .72, .84]].map(([name, synth, routed], i) => {
    return `<g transform="translate(${55+i*step} 0)">
      <text text-anchor="middle" x="${step/2}" y="16" data-label="${name}"></text>
      ${[synth, routed].map((ratio,j) => `
        <rect x="4" y="${24+j*17}" width="${step-8}" height="8" fill="#e0e7e8"/>
        <rect class="design-bar" x="4" y="${24+j*17}" width="${(step-8)*ratio}" height="8" fill="${j ? "#087e82" : "#3265ad"}" data-at="${j ? 12.4 : 9.1}"/>`).join("")}
    </g>`;
  }).join("");
  const left = (i) => `translate(${width*(i%columns)} ${Math.floor(i/columns)*66})`;
  return `<g class="design-tools" transform="translate(12 ${y})">
    <rect width="${columns*width}" height="${264/columns}" fill="#f4f7f7"/>
    <path stroke="#becfce" d="M0 0H${columns*width}"/>
    ${stages.map(([at, input, output, file, report],i) => `<g transform="${left(i)}">
      <rect class="design-highlight" width="${width}" height="66" data-at="${at}"/>
      <text y="25" x="12">${input} <tspan class="design-file-arrow">→</tspan> ${output}</text>
      <text y="51" x="12" class="design-report"><tspan>${file}</tspan><tspan x="${compact ? 88 : 99}">${report}</tspan></text>
      <path stroke="#d2dedd" d="M${width} 8v50"/>
      ${trace(`M1 0H${width}`,at,.9,i===2 ? "orange" : "teal")}
    </g>`).join("")}
    <g class="design-ppa" transform="${left(3)}">
      <rect class="design-highlight" width="${width}" height="66" data-at="12.65"/>
      <text x="11" y="34" fill="#3265ad" data-label="synthesis"></text>
      <text x="11" y="52" fill="#087e82" data-label="routed"></text>
      ${chart}
    </g>
  </g>`;
}

const part = (name, x, y, contents) => `<g class="design-${name}" transform="translate(${x} ${y})">${contents}</g>`;
function arrow(d, at, x, y, angle = 0, color = "teal") {
  return `<g class="design-arrow design-${color}">${trace(d, at, .75, color)}
    <path fill="currentColor" transform="translate(${x} ${y}) rotate(${angle})" d="M-8 -4L0 0L-8 4Z"/></g>`;
}

function stageGroup(name, contents, hitboxes) {
  const copy = stageCopy[name];
  const hits = hitboxes.map(([x, y, width, height]) =>
    `<rect class="design-stage-hit" x="${x}" y="${y}" width="${width}" height="${height}" aria-hidden="true"/>`
  ).join("");
  return `<g class="design-stage design-stage-${name}" data-stage="${name}" role="button" tabindex="0" focusable="true" aria-pressed="false" aria-label="${copy.title[0]}">
    ${contents}${hits}
  </g>`;
}

function stageHitboxes(mode) {
  if (mode === "mobile") {
    return {
      inputs: [[0, 0, 304, 120]],
      architecture: [[0, 108, 304, 280]],
      rtl: [[10, 390, 284, 205]],
      verification: [[0, 600, 304, 205], [0, 810, 304, 205]],
      physical: [[10, 1018, 284, 430], [0, 1435, 304, 297]]
    };
  }
  if (mode === "compact") {
    return {
      inputs: [[0, 0, 304, 120]],
      architecture: [[0, 108, 304, 280]],
      rtl: [[10, 390, 284, 205]],
      verification: [[305, 80, 280, 230], [305, 330, 280, 205]],
      physical: [[596, 80, 280, 410], [0, 640, 876, 97]]
    };
  }
  if (mode === "tablet") {
    return {
      inputs: [[0, 0, 160, 410]],
      architecture: [[165, 0, 400, 212], [160, 212, 110, 176]],
      rtl: [[270, 215, 300, 210]],
      verification: [[0, 430, 290, 210], [0, 640, 290, 230]],
      physical: [[295, 430, 280, 410], [0, 875, 575, 165]]
    };
  }
  return {
    inputs: [[0, 0, 160, 410]],
    architecture: [[165, 0, 400, 212], [160, 212, 110, 176]],
    rtl: [[270, 215, 300, 210]],
    verification: [[570, 0, 290, 210], [570, 210, 290, 210]],
    physical: [[865, 0, 287, 420], [0, 460, 1152, 100]]
  };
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
  const hits = stageHitboxes(mode);
  return `${stageGroup("inputs", part("papers", 12, verticalInput ? 6 : 20, papers(verticalInput)), hits.inputs)}
    ${stageGroup("architecture", `${tradeoffs(verticalInput)}${network(verticalInput)}
      ${verticalInput ? arrow("M151 178V195", 1.3, 151, 195, 90) + arrow("M151 374V400", 2.15, 151, 400, 90) : arrow("M274 119H283", 1.3, 283, 119) + arrow("M408 194V222", 2.15, 408, 222, 90)}
      ${part("choices", ...pos[0], choices())}`, hits.architecture)}
    ${stageGroup("rtl", part("rtl", ...pos[1], rtl()), hits.rtl)}
    ${stageGroup("verification", `${part("gates", ...pos[2], gates())}${part("scope", ...pos[3], simulation())}`, hits.verification)}
    ${stageGroup("physical", `${part("layout", ...pos[4], layout())}${toolchain(mode)}`, hits.physical)}
    ${connections}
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
  const switchState = (node, start, end, idle, active) => animate(node, start, end - start, [
    {opacity: idle, easing: "step-start"}, {opacity: active, easing: "step-end"}, {opacity: idle}
  ]);
  for (const node of svg.querySelectorAll(".design-option-a, .design-option-b, .design-extra")) {
    const first = node.classList.contains("design-option-a");
    switchState(node, .75, 2.25, first ? 0 : 1, first ? 1 : node.classList.contains("design-extra") ? .13 : 0);
  }
  for (const [i, pe] of svg.querySelectorAll(".design-pe").entries()) {
    animate(pe, 1.6 + Math.floor(i / 4)*.29 + i%4*.1, .65, [{fill: "#e3f3ef"}, {fill: "#6ecbbc"}, {fill: "#e3f3ef"}]);
  }
  for (const node of svg.querySelectorAll(".design-fault, .design-fix")) {
    const error = node.classList.contains("design-fault") ? 1 : 0;
    switchState(node, 3.3, node.closest(".design-rtl") ? 6.6 : 7.65, 1-error, error);
  }
  for (const bar of svg.querySelectorAll(".design-bar")) {
    animate(bar, +bar.dataset.at, .85, [{opacity: .55}, {opacity: 1}]);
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
  const explainer = document.createElement("p");
  explainer.className = "design-explainer";
  explainer.setAttribute("role", "status");
  explainer.setAttribute("aria-live", "polite");
  explainer.setAttribute("aria-atomic", "true");
  explainer.hidden = true;
  host.append(explainer, svg);
  let mode;
  let motions = [];
  let running = false;
  let selectedStage = null;

  function syncMotion() {
    const active = running && !selectedStage;
    for (const motion of motions) active ? motion.play() : motion.pause();
  }

  function setActive(active) {
    running = active;
    syncMotion();
  }

  function updateStageFocus() {
    const index = lang === "zh" ? 1 : 0;
    for (const stage of svg.querySelectorAll(".design-stage")) {
      const selected = stage.dataset.stage === selectedStage;
      stage.classList.toggle("is-selected", selected);
      stage.setAttribute("aria-pressed", String(selected));
      const copy = stageCopy[stage.dataset.stage];
      stage.setAttribute("aria-label", `${copy.title[index]}. ${copy.description[index]}`);
    }
    if (selectedStage) {
      const copy = stageCopy[selectedStage];
      explainer.textContent = `${copy.title[index]} — ${copy.description[index]}`;
      explainer.hidden = false;
      svg.dataset.stageFocus = selectedStage;
    } else {
      explainer.textContent = "";
      explainer.hidden = true;
      svg.removeAttribute("data-stage-focus");
    }
    for (const node of svg.querySelectorAll(".design-scope .design-fault, .design-scope .design-fix")) {
      if (selectedStage === "verification") {
        node.style.setProperty("opacity", "1", "important");
        if (node.classList.contains("design-fix")) node.style.setProperty("transform", "translateY(23px)", "important");
      } else {
        node.style.removeProperty("opacity");
        node.style.removeProperty("transform");
      }
    }
    syncMotion();
  }

  function selectStage(name) {
    if (!stageCopy[name]) return;
    selectedStage = selectedStage === name ? null : name;
    updateStageFocus();
  }

  function setLanguage(language) {
    lang = language;
    const index = lang === "zh" ? 1 : 0;
    svg.setAttribute("aria-label", labels.description[index]);
    for (const node of svg.querySelectorAll("[data-label]")) node.textContent = labels[node.dataset.label][index];
    updateStageFocus();
  }

  svg.addEventListener("click", event => {
    const stage = event.target?.closest?.(".design-stage");
    if (stage && svg.contains(stage)) {
      selectStage(stage.dataset.stage);
      return;
    }
    if (selectedStage) {
      selectedStage = null;
      updateStageFocus();
    }
  });

  svg.addEventListener("keydown", event => {
    const stage = event.target?.closest?.(".design-stage");
    if (!stage || !svg.contains(stage)) return;
    if (event.key === "Enter" || event.key === " " || event.key === "Spacebar") {
      event.preventDefault();
      selectStage(stage.dataset.stage);
    } else if (event.key === "Escape") {
      event.preventDefault();
      selectedStage = null;
      updateStageFocus();
    }
  });

  function arrange() {
    const width = host.clientWidth;
    if (!width) return;
    const next = width < 548 ? "mobile" : window.innerWidth <= 850 ? "tablet" : width < 950 ? "compact" : "desktop";
    if (next === mode) return;
    mode = next;
    const time = motions[0]?.currentTime ?? 0;
    for (const motion of motions) motion.cancel();
    svg.dataset.mode = mode;
    svg.setAttribute("viewBox", `0 0 ${{mobile: "304 1732", tablet: "575 1040", compact: "876 737", desktop: "1152 560"}[mode]}`);
    svg.innerHTML = artwork(mode);
    setLanguage(lang);
    motions = timeline(svg);
    for (const motion of motions) motion.currentTime = time;
    updateStageFocus();
  }

  arrange();
  new ResizeObserver(arrange).observe(host);
  return { setActive, setLanguage };
}
