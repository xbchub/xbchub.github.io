const labCopy = {
  en: {
    "sections.lab": "INTERACTIVE LAB",
    "lab.title": "Research in motion",
    "lab.summary": "Five perspectives on a chip, from the workload it runs to the circuits that move and process its data.",
    "lab.tabs.stack": "3D memory",
    "lab.tabs.cim": "CIM circuits",
    "lab.tabs.flow": "Design flow",
    "lab.tabs.maxcut": "Max-Cut",
    "lab.tabs.map": "Research map",
    "lab.stack.eyebrow": "3D-STACKED NEAR-MEMORY",
    "lab.stack.title": "Place compute closer to data",
    "lab.stack.summary": "Three DRAM dies share a logic layer. Vertical links carry data to the compute units below.",
    "lab.stack.flow": "Dataflow",
    "lab.stack.tensor": "Tensor tile",
    "lab.stack.attention": "Attention / KV",
    "lab.stack.memory": "Memory access",
    "lab.stack.explode": "Explode layers",
    "lab.stack.focus": "Focus layer",
    "lab.stack.all": "All layers",
    "lab.stack.dram": "DRAM layers",
    "lab.stack.logic": "Logic layer",
    "lab.stack.interconnect": "Vertical links",
    "lab.stack.follow": "Follow data tile",
    "lab.cim.eyebrow": "SAME WORKLOAD · DIFFERENT DATA PATHS",
    "lab.cim.title": "One workload, three CIMs",
    "lab.cim.summary": "The same 4-bit inputs and binary weights yield the same dot product through three different circuits.",
    "lab.cim.mode": "Implementation",
    "lab.cim.analog": "Analog SRAM-CIM",
    "lab.cim.digital": "Digital SRAM-CIM",
    "lab.cim.edram": "Hybrid-refresh eDRAM-CIM",
    "lab.cim.inspect": "Selected path",
    "lab.cim.bitmode": "Digital mapping",
    "lab.cim.serial": "Bit-serial",
    "lab.cim.parallel": "Bit-parallel",
    "lab.cim.refresh": "Trigger local refresh",
    "lab.cim.legend1": "Bright cells store 1. Dark cells store 0.",
    "lab.cim.legend2": "Ideal arithmetic, not measured silicon.",
    "lab.flow.eyebrow": "AI-ASSISTED CHIP DESIGN",
    "lab.flow.title": "From specification to layout",
    "lab.flow.summary": "A timing violation, an area limit and a power budget send a design back to different stages.",
    "lab.flow.trace": "Trace a constraint",
    "lab.flow.timing": "Timing",
    "lab.flow.area": "Area",
    "lab.flow.power": "Power",
    "lab.flow.ai": "Show AI proposal",
    "lab.flow.note": "AI suggests changes. Engineers review them against simulation, synthesis and physical design reports.",
    "lab.flow.run": "Run one iteration",
    "lab.maxcut.eyebrow": "COMBINATORIAL OPTIMIZATION · ISING",
    "lab.maxcut.title": "Watch a cut take shape",
    "lab.maxcut.summary": "An edge contributes its weight only when its ends belong to different groups. The goal is to maximize that sum.",
    "lab.maxcut.caption": "12 nodes · 24 weighted edges · A / B partitions",
    "lab.maxcut.objective": "Current cut weight",
    "lab.maxcut.running": "Each step picks the single flip with the largest increase in cut weight.",
    "lab.maxcut.state": "Partition state",
    "lab.maxcut.trace": "Local-search trace",
    "lab.maxcut.play": "Play local search",
    "lab.maxcut.stop": "Pause search",
    "lab.maxcut.ready": "Greedy single-node local search · no global-optimum claim",
    "lab.maxcut.paused": "Search paused. The current cut remains editable.",
    "lab.maxcut.local": "No improving single-node flip found. This is a local result, not a global-optimum claim.",
    "lab.map.eyebrow": "RESEARCH THREADS",
    "lab.map.title": "One path through the work",
    "lab.map.summary": "The structure of a workload affects how data moves, where it lives and which circuits make sense.",
    "lab.map.workload": "Workload",
    "lab.map.dataflow": "Dataflow",
    "lab.map.memory": "Memory",
    "lab.map.circuit": "Circuit",
    "lab.map.silicon": "PPA / silicon",
    "lab.map.open": "Open related module",
    "lab.notes.eyebrow": "LAB NOTES",
    "lab.notes.next": "Another note",
    "stack.captions": ["Tensor tile: DRAM 03 → logic", "Attention: logic → KV cache in DRAM 02 → logic", "Read request: interposer → DRAM 03"],
    "stack.concept": "Illustrative path",
    "cim.paths": ["Wordline → bitline current → ADC", "Bit planes → popcount → shift and add", "eDRAM sensing → digital accumulation"],
    "cim.blocks": [["Current sum", "ADC"], ["Popcount", "Shift + add"], ["Sense", "Accumulate"]],
    "cim.result": "Column sum",
    "flow.stages": ["Spec", "Workload", "Architecture", "RTL / circuit", "Simulation", "Synthesis", "STA / checks", "PPA review", "Layout"],
    "flow.stageKinds": ["Design input", "Model", "Explore", "Candidate", "Verify", "Map", "Analyze", "Compare", "Implement"],
    "flow.inputs": ["Objectives, interfaces, and constraints", "Representative operations and data shapes", "Dataflow, memory hierarchy, and compute placement", "RTL or circuit-level implementation candidate", "RTL testbench or circuit stimulus", "RTL and constraints for digital synthesis", "Mapped netlist and timing constraints", "Implementation reports and target constraints", "Netlist, floorplan, and physical constraints"],
    "flow.outputs": ["A reviewable specification", "A workload model and mapping assumptions", "A candidate architecture and trade-offs", "A candidate design for verification", "Functional behavior and corner-case evidence", "Mapped netlist and area report", "Critical paths and constraint checks", "A design-space comparison", "Physical design artifacts and sign-off checks"],
    "flow.checks": ["Are requirements measurable and consistent?", "Does the model represent the target workload?", "Are memory and compute choices compatible?", "Does the candidate match the intended behavior?", "Do tests cover intended behavior?", "Does the mapped design meet synthesis constraints?", "Where are the critical paths or violations?", "What changed across performance, power, and area?", "What physical checks remain?"],
    "flow.digital": "Digital place & route",
    "flow.analog": "Analog / mixed-signal layout",
    "flow.proposal": "AI proposal · inspect before use",
    "flow.proposals": ["Suggest a constraint-aware decomposition.", "Suggest a dataflow or memory mapping to inspect.", "Suggest a candidate module boundary.", "Draft a candidate RTL change for review.", "Suggest a missing test case to evaluate.", "Suggest a synthesis constraint or code alternative.", "Summarize a critical path for review.", "Rank candidate trade-offs for human review.", "Suggest a layout question to investigate."],
    "flow.iteration": ["Critical path → retime the RTL, then check slack and latency.", "Excess cell area → share arithmetic units, then check area and throughput.", "High switching activity → revisit data reuse, then verify with a new activity trace."],
    "flow.result": "PPA review · recheck required",
    "map.details": [
      ["WORKLOAD", "Neural inference and combinatorial optimization", "Start from the structure of the problem, then follow the constraints it places on data movement and compute.", "maxcut"],
      ["DATAFLOW", "Map operations to data movement", "A workload becomes an architecture question when reuse, locality, and parallelism shape where data travels.", "cim"],
      ["MEMORY", "Organize capacity, bandwidth, and locality", "Explore how stacked memory and near-memory placement change the path between storage and computation.", "stack"],
      ["CIRCUIT", "Choose how state becomes computation", "SRAM-CIM and eDRAM-CIM make different choices about representation, accumulation, sensing, and refresh.", "cim"],
      ["PPA / SILICON", "Connect design choices to implementation", "Simulation, synthesis, timing analysis, PPA review, and physical implementation provide successive checks.", "flow"]
    ],
    "notes": [
      "Data movement is part of the architecture, not an afterthought.",
      "The same workload can favor different memory and circuit choices.",
      "A candidate is not evidence until the right checks support it.",
      "PPA is a trade space, not a single score.",
      "A useful model makes assumptions visible and testable."
    ]
  },
  zh: {
    "sections.lab": "INTERACTIVE LAB",
    "lab.title": "让研究动起来",
    "lab.summary": "从工作负载到电路实现，从五个角度看芯片如何搬运和处理数据。",
    "lab.tabs.stack": "3D 近存",
    "lab.tabs.cim": "CIM 电路",
    "lab.tabs.flow": "设计流程",
    "lab.tabs.maxcut": "Max-Cut",
    "lab.tabs.map": "研究地图",
    "lab.stack.eyebrow": "3D 堆叠近存架构",
    "lab.stack.title": "让计算靠近数据",
    "lab.stack.summary": "三层 DRAM 共用底部的逻辑层。数据沿垂直互连传到下方的计算单元。",
    "lab.stack.flow": "数据流",
    "lab.stack.tensor": "张量数据块",
    "lab.stack.attention": "Attention / KV",
    "lab.stack.memory": "访存请求",
    "lab.stack.explode": "展开堆叠层",
    "lab.stack.focus": "聚焦结构",
    "lab.stack.all": "显示全部",
    "lab.stack.dram": "DRAM 层",
    "lab.stack.logic": "逻辑层",
    "lab.stack.interconnect": "垂直互连",
    "lab.stack.follow": "跟随数据块",
    "lab.cim.eyebrow": "相同工作负载 · 不同数据路径",
    "lab.cim.title": "一个工作负载，三种 CIM",
    "lab.cim.summary": "同一组 4 位输入和二值权重，经三种电路路径得到相同的点积。",
    "lab.cim.mode": "实现方式",
    "lab.cim.analog": "模拟 SRAM-CIM",
    "lab.cim.digital": "数字 SRAM-CIM",
    "lab.cim.edram": "混合刷新 eDRAM-CIM",
    "lab.cim.inspect": "当前数据路径",
    "lab.cim.bitmode": "数字映射方式",
    "lab.cim.serial": "逐位串行",
    "lab.cim.parallel": "逐位并行",
    "lab.cim.refresh": "触发局部刷新",
    "lab.cim.legend1": "亮色单元存 1，暗色单元存 0。",
    "lab.cim.legend2": "按理想运算计算，非芯片实测。",
    "lab.flow.eyebrow": "AI 辅助芯片设计",
    "lab.flow.title": "从规格到版图",
    "lab.flow.summary": "时序违例、面积超限和功耗过高，往往要回到不同的设计阶段处理。",
    "lab.flow.trace": "跟踪设计约束",
    "lab.flow.timing": "时序",
    "lab.flow.area": "面积",
    "lab.flow.power": "功耗",
    "lab.flow.ai": "显示 AI 建议",
    "lab.flow.note": "AI 提出修改建议，工程师结合仿真、综合与物理实现报告判断是否采用。",
    "lab.flow.run": "运行一轮迭代",
    "lab.maxcut.eyebrow": "组合优化 · Ising",
    "lab.maxcut.title": "观察割集逐步形成",
    "lab.maxcut.summary": "只有两端分属不同组的边才计分。最大割的目标是让这些边的权重总和尽可能大。",
    "lab.maxcut.caption": "12 个节点 · 24 条加权边 · A / B 两个分区",
    "lab.maxcut.objective": "当前割权重",
    "lab.maxcut.running": "每一步只翻转一个节点，选择让割权重增加最多的那一个。",
    "lab.maxcut.state": "分区状态",
    "lab.maxcut.trace": "局部搜索轨迹",
    "lab.maxcut.play": "播放局部搜索",
    "lab.maxcut.stop": "暂停搜索",
    "lab.maxcut.ready": "贪心单节点局部搜索 · 不代表全局最优",
    "lab.maxcut.paused": "搜索已暂停，当前分区仍可继续编辑。",
    "lab.maxcut.local": "未发现可提升目标值的单节点翻转。这是局部结果，不代表全局最优。",
    "lab.map.eyebrow": "研究主线",
    "lab.map.title": "沿一条路径看研究工作",
    "lab.map.summary": "工作负载的结构影响数据怎么搬、存在哪里，以及电路怎么选。",
    "lab.map.workload": "工作负载",
    "lab.map.dataflow": "数据流",
    "lab.map.memory": "存储",
    "lab.map.circuit": "电路",
    "lab.map.silicon": "PPA / 芯片",
    "lab.map.open": "打开相关模块",
    "lab.notes.eyebrow": "研究札记",
    "lab.notes.next": "再看一条",
    "stack.captions": ["张量数据块：DRAM 03 → 逻辑层", "注意力：逻辑层 → DRAM 02 中的 KV 缓存 → 逻辑层", "读请求：中介层 → DRAM 03"],
    "stack.concept": "示意路径",
    "cim.paths": ["字线 → 位线电流累加 → ADC", "位平面 → 局部计数 → 移位累加", "eDRAM 感测 → 数字累加"],
    "cim.blocks": [["电流累加", "ADC"], ["局部计数", "移位累加"], ["感测", "数字累加"]],
    "cim.result": "整列点积",
    "flow.stages": ["规格", "工作负载", "架构", "RTL / 电路", "仿真", "综合", "STA / 检查", "PPA 评估", "版图"],
    "flow.stageKinds": ["设计输入", "模型", "探索", "候选实现", "验证", "映射", "分析", "比较", "实现"],
    "flow.inputs": ["目标、接口与约束", "代表性操作与数据形状", "数据流、存储层次与计算位置", "RTL 或电路级候选实现", "RTL 测试平台或电路激励", "数字综合所需 RTL 与约束", "映射后网表及时序约束", "实现报告与目标约束", "网表、floorplan 与物理约束"],
    "flow.outputs": ["可审查的规格", "工作负载模型与映射假设", "候选架构及其取舍", "待验证的候选设计", "功能行为与边界用例证据", "映射后网表与面积报告", "关键路径与约束检查", "设计空间比较", "物理实现产物与签核检查"],
    "flow.checks": ["需求是否可度量且彼此一致？", "模型是否代表目标工作负载？", "存储与计算选择是否匹配？", "候选实现是否符合预期行为？", "测试是否覆盖预期行为？", "映射设计是否满足综合约束？", "关键路径或违规在哪里？", "性能、功耗和面积如何变化？", "还需要哪些物理检查？"],
    "flow.digital": "数字后端布局布线",
    "flow.analog": "模拟 / 混合信号版图",
    "flow.proposal": "AI 建议 · 使用前需检查",
    "flow.proposals": ["建议拆分规格约束，供设计者审阅。", "建议检查一种数据流或存储映射。", "建议检查候选模块边界。", "生成待审阅的 RTL 修改候选。", "建议评估一个可能遗漏的测试用例。", "建议检查综合约束或代码替代方案。", "归纳一条关键路径供审阅。", "整理候选设计取舍供人工比较。", "建议调查一个版图问题。"],
    "flow.iteration": ["关键路径过长 → 调整 RTL 流水级，复查时序裕量和延迟。", "单元面积超限 → 在架构层复用算术单元，复查面积和吞吐量。", "翻转过于频繁 → 从工作负载重新分析数据复用，用新的活动记录复查功耗。"],
    "flow.result": "PPA 评估 · 需重新验证",
    "map.details": [
      ["工作负载", "神经网络推理与组合优化", "从问题结构出发，观察它对数据搬运和计算方式提出的约束。", "maxcut"],
      ["数据流", "把操作映射为数据移动", "当复用、局部性和并行度决定数据去向时，工作负载就变成了架构问题。", "cim"],
      ["存储", "组织容量、带宽与局部性", "观察堆叠存储和近存位置如何改变存储与计算之间的数据路径。", "stack"],
      ["电路", "选择状态转化为计算的方式", "SRAM-CIM 与 eDRAM-CIM 在数据表示、累加、感测和刷新上有不同设计选择。", "cim"],
      ["PPA / 芯片", "把设计选择连接到实现", "仿真、综合、时序分析、PPA 评估和物理实现提供逐层检查。", "flow"]
    ],
    "notes": [
      "数据搬运属于架构本身，不是事后的补充。",
      "同一工作负载可能适合不同的存储与电路选择。",
      "候选方案得到相应检查支持后，才构成证据。",
      "PPA 是一组取舍，不是一个孤立分数。",
      "有用的模型会把假设变得可见、可检验。"
    ]
  }
};

const root = document.querySelector("#interactive-lab");
if (root) {
  const tabs = [...root.querySelectorAll("[data-lab-tab]")];
  const panels = [...root.querySelectorAll("[data-lab-panel]")];
  const stackContainer = root.querySelector("#stack-renderer");
  const cimSvg = root.querySelector("#cim-diagram");
  const graphSvg = root.querySelector("#maxcut-graph");
  const flowStages = root.querySelector("[data-flow-stages]");
  const flowArtifact = root.querySelector("[data-flow-artifact]");
  const flowFeedback = root.querySelector("[data-flow-feedback]");
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let language = document.documentElement.lang.startsWith("zh") ? "zh" : "en";
  let stackApi = null;
  let stackLoad = null;
  let currentCimMode = "analog";
  let currentCimBitMode = "serial";
  let selectedCimCell = [3, 3];
  let flowStageIndex = 0;
  let flowBranch = "digital";
  let flowTimer = 0;
  let flowConstraint = "timing";
  let flowComplete = false;
  let maxcutTimer = 0;
  const initialSpins = [0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 0, 1];
  let maxcutSpins = initialSpins.slice();
  let maxcutStatus = "ready";
  let maxcutTrace;
  let noteIndex = 0;
  const svgNS = "http://www.w3.org/2000/svg";
  const maxcutEdges = [[0, 1, 3], [0, 2, 2], [0, 3, 1], [0, 5, 3], [1, 2, 1], [1, 4, 3], [1, 5, 2], [1, 6, 2], [2, 3, 3], [2, 6, 2], [2, 7, 1], [3, 4, 2], [3, 7, 2], [3, 8, 1], [4, 5, 1], [4, 8, 3], [4, 9, 1], [5, 6, 2], [5, 9, 1], [5, 10, 2], [6, 7, 1], [6, 10, 1], [6, 11, 1], [7, 8, 1]];
  const maxcutTotalWeight = maxcutEdges.reduce((sum, edge) => sum + edge[2], 0);

  function t(key) {
    return labCopy[language][key];
  }

  function renderStaticCopy() {
    root.querySelectorAll('[data-i18n^="lab."], [data-i18n="sections.lab"]').forEach((element) => {
      const value = t(element.dataset.i18n);
      if (value) element.textContent = value;
    });
    renderStackCaption();
    renderCim();
    renderFlow();
    renderMaxCut();
    renderMapDetail();
    renderNote();
  }

  function renderStackCaption() {
    const names = t("stack.captions");
    const preset = root.querySelector("[data-stack-preset].is-active")?.dataset.stackPreset ?? "tensor";
    const index = ["tensor", "attention", "memory"].indexOf(preset);
    const hint = language === "zh" ? "横向拖动可旋转" : "Drag to rotate";
    stackContainer.title = hint;
    stackContainer.setAttribute("aria-label", `${names[index]} · ${hint}`);
    root.querySelector("[data-stack-caption]").textContent = `${names[index]} · ${t("stack.concept")}`;
  }

  function activateLabTab(name, focus = false) {
    tabs.forEach((tab) => {
      const active = tab.dataset.labTab === name;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active && focus) tab.focus();
    });
    panels.forEach((panel) => {
      panel.hidden = panel.dataset.labPanel !== name;
    });
    if (name !== "flow") stopFlow();
    if (name !== "maxcut" && maxcutTimer) stopMaxCut();
    if (name === "stack") ensureStack();
    if (name === "cim") renderCim();
    if (name === "flow") renderFlow();
    if (name === "maxcut") renderMaxCut();
    if (name === "map") renderMapDetail();
  }

  async function ensureStack() {
    if (!stackLoad) {
      stackLoad = import("./interactive-stack.js")
        .then((module) => module.mountStack(stackContainer))
        .then((api) => {
          stackApi = api;
          const preset = root.querySelector("[data-stack-preset].is-active")?.dataset.stackPreset ?? "tensor";
          stackApi.setExplode(Number(root.querySelector("[data-stack-explode]").value));
          stackApi.setPreset(preset);
          stackApi.setFocus(root.querySelector("[data-stack-layer].is-active")?.dataset.stackLayer ?? "all");
          return api;
        })
        .catch(() => {
          stackContainer.parentElement.classList.add("static-stack");
          return null;
        });
    }
    return stackLoad;
  }

  function svgElement(tag, attributes = {}, text = "") {
    const element = document.createElementNS(svgNS, tag);
    Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, String(value)));
    if (text) element.textContent = text;
    return element;
  }

  function svgText(parent, x, y, text, className = "") {
    const item = svgElement("text", { x, y, class: className }, text);
    parent.append(item);
    return item;
  }

  const narrowCim = matchMedia("(max-width: 540px)");
  const inputs = [9, 5, 0, 7, 3, 12, 6, 2];
  const weights = ["10110101", "01101001", "11100110", "00110101", "10011100", "01101101", "10011010", "01000110"];
  narrowCim.addEventListener("change", renderCim);

  function renderCim() {
    const mode = ["analog", "digital", "edram"].indexOf(currentCimMode);
    const labels = t("cim.blocks")[mode];
    const [row, col] = selectedCimCell;
    const compact = narrowCim.matches;
    const focused = cimSvg.contains(document.activeElement);
    cimSvg.setAttribute("viewBox", compact ? "0 0 352 508" : "0 0 570 383");
    const group = svgElement("g", { class: `cim-scene cim-${currentCimMode}` });
    cimSvg.replaceChildren(group);
    cimSvg.setAttribute("aria-label", t("cim.paths")[mode]);
    const text = (x, y, label, style = "cim-axis-label") => {
      const item = svgText(group, x, y, String(label), style);
      item.setAttribute("text-anchor", "middle");
    };
    const wire = (d) => group.append(svgElement("path", { d, class: "cim-data-route", pathLength: 100 }));
    const xAt = c => 60 + c * 36;
    const yAt = r => 57 + r * 36;
    const sum = inputs.reduce((acc, value, r) => acc + value * weights[r][col], 0);
    text(17, 24, "x");
    inputs.forEach((value, r) => {
      text(17, yAt(r) + 5, value, r === row ? "cim-hot" : "cim-axis-label");
      text(xAt(r), 24, `C${r}`, r === col ? "cim-hot" : "cim-axis-label");
      for (let c = 0; c < 8; c++) {
        const selected = r === row && c === col;
        const cell = svgElement("g", {
          role: "button", tabindex: selected ? 0 : -1,
          class: `cim-cell${weights[r][c] === "1" ? " has-value" : ""}${c === col ? " in-column" : ""}`,
          "aria-label": `R${r} C${c}: ${value} × ${weights[r][c]}`,
          "aria-pressed": selected, "data-cim-row": r, "data-cim-column": c
        });
        cell.append(svgElement("rect", { x: xAt(c) - 16, y: yAt(r) - 16, width: 32, height: 32, rx: mode === 2 ? 14 : 3 }));
        group.append(cell);
      }
    });
    wire(`M32 ${yAt(row)} H${xAt(col)} V348 H${compact ? 64 : 360} V${compact ? 382 : 88} ${compact ? "" : "H398"}`);
    group.append(svgElement("circle", { cx: xAt(col), cy: yAt(row), r: 6, class: "cim-point" }));
    const by = compact ? 410 : 88;
    const bx = compact ? 64 : 477;
    const width = compact ? 114 : 158;
    const block = (x, y, name) => {
      group.append(svgElement("rect", { x: x - width / 2, y: y - 26, width, height: 52, rx: 3, class: "cim-box" }));
      text(x, y + 5, name, "cim-block-title");
    };
    wire(compact ? "M121 410 H141 M255 410 H300" : "M477 114 V198 M477 250 V300");
    block(bx, by, labels[0]);
    block(compact ? 198 : bx, compact ? by : 224, labels[1]);
    text(compact ? 314 : bx, compact ? 421 : 334, sum, "cim-total");
    if (mode === 1) {
      for (let bit = 0; bit < 4; bit++) {
        const count = inputs.reduce((n, value, r) => n + ((value >> bit) & weights[r][col]), 0);
        const x = compact ? 20 + bit * 82 : 384 + bit * 49;
        const y = compact ? 458 : 143;
        const lane = svgElement("rect", { x, y, width: compact ? 68 : 43, height: 32, rx: 2, class: "cim-lane" });
        if (currentCimBitMode === "serial") lane.style.animationDelay = `${bit * .6}s`;
        group.append(lane);
        text(x + (compact ? 34 : 21.5), y + 21, `${count}×${2 ** bit}`, "cim-term");
      }
    } else {
      text(compact ? 176 : bx + 43, compact ? 475 : 159, mode === 0 ? "Σ I" : "Q", "cim-axis-label");
    }
    const path = t("cim.paths")[mode];
    root.querySelector("[data-cim-readout]").textContent = path;
    root.querySelector("[data-cim-caption]").textContent = `R${row} · C${col}   ${inputs[row]} × ${weights[row][col]} = ${inputs[row] * weights[row][col]}   /   ${t("cim.result")} C${col} = ${sum}`;
    if (focused) group.querySelector("[aria-pressed=true]").focus({ preventScroll: true });
  }

  const flowReturn = { timing: 3, area: 2, power: 1 };

  function stopFlow() {
    clearInterval(flowTimer);
    flowTimer = 0;
    flowComplete = false;
  }

  function flowDrawing(stage) {
    const svg = svgElement("svg", { viewBox: "0 0 300 86", "aria-hidden": true });
    function trace(d) {
      svg.append(svgElement("path", { d }), svgElement("path", { d, class: "pulse", pathLength: 100 }));
    }
    function block(x, y, w, h, warm = false) {
      svg.append(svgElement("rect", { x, y, width: w, height: h, fill: warm ? "#a76b42" : "#34746e", stroke: warm ? "#ffc28c" : "#75d7c1" }));
    }
    if (stage < 2) {
      for (let r = 0; r < 4; r++) {
        if (!stage) {
          block(42, 10 + r * 18, 10, 10, r === 2);
          trace(`M65 ${15 + r * 18} h${[186, 126, 154, 99][r]}`);
        } else {
          for (let c = 0; c < 12; c++) block(33 + c * 20, 8 + r * 18, 15, 14, (r + c) % 4 === 1);
        }
      }
    } else if (stage === 4 || stage === 6) {
      for (let i = 0; i < 3; i++) {
        let d = `M4 ${24 + i * 26} h${10 + i * 10}`;
        for (let j = 0; j < 4; j++) d += " v-16 h32 v16 h32";
        trace(d);
      }
    } else if (stage === 7) {
      ["P", "P", "A"].forEach((key, i) => {
        svgText(svg, 20, 21 + i * 25, key).setAttribute("fill", "#dbe8e5");
        block(44, 10 + i * 25, [210, 125, 166][i], 12, flowConstraint === ["timing", "power", "area"][i]);
      });
    } else if (stage === 8) {
      if (flowBranch === "digital") {
        block(26, 6, 52, 74, true);
        for (let r = 0; r < 6; r++) for (let c = 0; c < 9; c++) block(88 + c * 21, 7 + r * 12, 17, 9, (c * 3 + r) % 7 === 0);
        trace("M50 44 H119 V22 H243 V71 H267");
      } else {
        for (let c = 0; c < 8; c++) for (let r = 0; r < 2; r++) block(44 + c * 27, 15 + r * 33, 21, 24, (Math.min(c, 7 - c) + r) % 2 === 0);
        trace("M32 43 H268 M81 27 V5 H219 V27 M81 61 V81 H219 V61");
      }
    } else {
      const lanes = stage === 5 ? 4 : stage === 2 ? 2 : 3;
      for (let i = 0; i < lanes; i++) {
        const y = 43 + (i - (lanes - 1) / 2) * 22;
        trace(`M46 43 H79 V${y} H219 V43 H254`);
        block(121, y - 8, 58, 16, i === 0);
      }
      block(8, 24, 38, 38);
      block(254, 24, 38, 38);
    }
    return svg;
  }

  function renderFlow() {
    if (!flowStages || !flowArtifact) return;
    const names = t("flow.stages");
    const kinds = t("flow.stageKinds");
    const constraintIndex = ["timing", "area", "power"].indexOf(flowConstraint);
    names.forEach((name, index) => {
      const button = flowStages.children[index] || document.createElement("button");
      button.type = "button";
      button.className = "flow-stage";
      button.classList.toggle("is-active", index === flowStageIndex);
      button.classList.toggle("traced", index >= flowReturn[flowConstraint] && index <= 7);
      button.dataset.flowStage = index;
      button.setAttribute("role", "tab");
      button.setAttribute("aria-selected", String(index === flowStageIndex));
      button.tabIndex = index === flowStageIndex ? 0 : -1;
      const number = document.createElement("span");
      number.textContent = String(index + 1).padStart(2, "0");
      const label = document.createElement("strong");
      label.textContent = name;
      button.replaceChildren(number, label);
      if (!button.isConnected) flowStages.append(button);
    });
    flowArtifact.replaceChildren();
    const heading = document.createElement("div");
    heading.className = "flow-artifact-head";
    const stageLabel = document.createElement("span");
    stageLabel.textContent = `${String(flowStageIndex + 1).padStart(2, "0")} / ${names.length} · ${kinds[flowStageIndex]}`;
    const badge = document.createElement("span");
    badge.className = "flow-status";
    badge.textContent = flowComplete ? t("flow.result") : t(`lab.flow.${flowConstraint}`);
    heading.append(stageLabel, badge);
    const title = document.createElement("h4");
    title.textContent = names[flowStageIndex];
    const input = document.createElement("p");
    input.innerHTML = `<strong>${language === "zh" ? "输入" : "Input"}</strong> ${t("flow.inputs")[flowStageIndex]}`;
    const output = document.createElement("p");
    output.innerHTML = `<strong>${language === "zh" ? "产物" : "Output"}</strong> ${t("flow.outputs")[flowStageIndex]}`;
    const check = document.createElement("p");
    check.className = "flow-checkpoint";
    check.innerHTML = `<strong>${language === "zh" ? "检查点" : "Checkpoint"}</strong> ${t("flow.checks")[flowStageIndex]}`;
    const preview = document.createElement("div");
    preview.className = `flow-preview flow-preview-${flowStageIndex}`;
    preview.append(flowDrawing(flowStageIndex));
    if (flowStageIndex === 8) {
      const branchTitle = document.createElement("span");
      branchTitle.className = "flow-preview-label";
      branchTitle.textContent = language === "zh" ? "实现分支 · 概念示意" : "Implementation branches · conceptual";
      const branches = document.createElement("div");
      branches.className = "flow-branch-options";
      [["digital", t("flow.digital")], ["analog", t("flow.analog")]].forEach(([value, label]) => {
        const button = document.createElement("button");
        button.type = "button";
        button.dataset.flowBranch = value;
        button.className = value === flowBranch ? "is-active" : "";
        button.setAttribute("aria-pressed", String(value === flowBranch));
        button.textContent = label;
        branches.append(button);
      });
      preview.append(branchTitle, branches);
      const branch = document.createElement("p");
      branch.className = "flow-branch-detail";
      branch.textContent = flowBranch === "digital"
        ? (language === "zh" ? "网表 → floorplan → 布局布线 → 物理检查" : "Netlist → floorplan → place & route → physical checks")
        : (language === "zh" ? "器件 / 电路 → 版图 → 寄生提取 → 电路验证" : "Devices / circuits → layout → parasitic extraction → circuit verification");
      preview.append(branch);
    } else if (flowStageIndex === 7) {
      const legend = document.createElement("span");
      legend.className = "flow-preview-label";
      legend.textContent = language === "zh" ? "性能 / 功耗 / 面积 · 仅示意" : "Performance / power / area · illustrative";
      preview.append(legend);
    }
    flowArtifact.append(heading, title, input, output, check, preview);
    if (root.querySelector("[data-flow-ai]").checked) {
      const proposal = document.createElement("div");
      proposal.className = "flow-ai-proposal";
      const proposalTitle = document.createElement("strong");
      proposalTitle.textContent = t("flow.proposal");
      const proposalText = document.createElement("p");
      proposalText.textContent = t("flow.proposals")[flowStageIndex];
      proposal.append(proposalTitle, proposalText);
      flowArtifact.append(proposal);
    }
    root.querySelectorAll("[data-flow-constraint]").forEach((button) => {
      const chosen = button.dataset.flowConstraint === flowConstraint;
      button.classList.toggle("is-active", chosen);
      button.setAttribute("aria-pressed", String(chosen));
    });
    flowFeedback.hidden = false;
    flowFeedback.textContent = t("flow.iteration")[constraintIndex];
  }

  function cutWeight() {
    return maxcutEdges.reduce((total, [a, b, weight]) => total + (maxcutSpins[a] !== maxcutSpins[b] ? weight : 0), 0);
  }

  const points = [[495, 332], [350, 332], [350, 190], [495, 190], [200, 48], [55, 190], [200, 190], [495, 48], [350, 48], [55, 48], [55, 332], [200, 332]];
  const edgeLayer = svgElement("g");
  const weightLayer = svgElement("g");
  const nodeLayer = svgElement("g");
  graphSvg.append(edgeLayer, weightLayer, nodeLayer);
  maxcutEdges.forEach(([a, b, weight], i) => {
    const [x1, y1] = points[a];
    const [x2, y2] = points[b];
    edgeLayer.append(svgElement("line", { x1, y1, x2, y2, class: "maxcut-edge", "stroke-width": weight + 1.5 }));
    // Keep labels away from intersections on the fixed graph.
    const fraction = ({ 3: .22, 5: .68, 6: .29, 7: .69, 9: .31, 10: .68, 11: .78, 13: .31, 20: .28, 22: .7 })[i] ?? .5;
    const x = x1 + fraction * (x2 - x1);
    const y = y1 + fraction * (y2 - y1);
    weightLayer.append(svgElement("text", { x, y: y + 6, class: "maxcut-edge-weight", "text-anchor": "middle" }, weight));
  });
  points.forEach(([x, y], i) => {
    const node = svgElement("g", { role: "button", tabindex: 0, transform: `translate(${x} ${y})`, "data-maxcut-node": i });
    node.append(svgElement("circle", { r: 31 }));
    node.append(svgElement("text", { y: -1, class: "maxcut-node-id", "text-anchor": "middle" }, String(i + 1).padStart(2, "0")));
    node.append(svgElement("text", { y: 19, class: "maxcut-node-side", "text-anchor": "middle" }));
    nodeLayer.append(node);
  });
  maxcutTrace = [cutWeight()];

  function renderSearchState() {
    const button = root.querySelector("[data-maxcut-play]");
    button.firstElementChild.textContent = t(maxcutTimer ? "lab.maxcut.stop" : "lab.maxcut.play");
    button.lastElementChild.textContent = maxcutTimer ? "Ⅱ" : "▶";
    root.querySelector("[data-maxcut-status]").textContent = t(`lab.maxcut.${maxcutStatus}`);
    const reset = root.querySelector("[data-maxcut-reset]");
    reset.title = language === "zh" ? "重置分区" : "Reset graph";
    reset.setAttribute("aria-label", reset.title);
  }

  function renderMaxCut() {
    maxcutEdges.forEach(([a, b], i) => {
      edgeLayer.children[i].classList.toggle("is-cut", maxcutSpins[a] !== maxcutSpins[b]);
    });
    maxcutSpins.forEach((spin, i) => {
      const node = nodeLayer.children[i];
      const side = spin ? "B" : "A";
      node.setAttribute("class", `maxcut-node partition-${side.toLowerCase()}`);
      node.setAttribute("aria-pressed", String(Boolean(spin)));
      node.setAttribute("aria-label", `${language === "zh" ? "节点" : "Node"} ${i + 1}, ${side}`);
      node.lastElementChild.textContent = side;
    });
    const b = maxcutSpins.filter(Boolean).length;
    root.querySelector("[data-maxcut-score]").textContent = cutWeight();
    root.querySelector("[data-maxcut-state]").textContent = `A  ${points.length - b}   /   B  ${b}`;
    root.querySelector("[data-maxcut-of]").textContent = ` / ${maxcutTotalWeight}`;
    renderSearchState();
    renderMaxCutTrace();
  }

  function renderMaxCutTrace() {
    const traceSvg = root.querySelector("[data-maxcut-trace]");
    traceSvg.replaceChildren();
    const values = maxcutTrace;
    const maxValue = maxcutTotalWeight;
    traceSvg.append(svgElement("line", { x1: 8, y1: 64, x2: 252, y2: 64, class: "sparkline-axis" }));
    const points = values.map((value, index) => {
      const x = values.length === 1 ? 8 : 8 + (index / (values.length - 1)) * 244;
      const y = 64 - (value / maxValue) * 52;
      return `${x},${y}`;
    }).join(" ");
    traceSvg.append(svgElement("polyline", { points, class: "sparkline-line" }));
    values.forEach((value, index) => {
      const x = values.length === 1 ? 8 : 8 + (index / (values.length - 1)) * 244;
      const y = 64 - (value / maxValue) * 52;
      traceSvg.append(svgElement("circle", { cx: x, cy: y, r: 2.5, class: "sparkline-point" }));
    });
  }

  function flipNode(index) {
    maxcutSpins[index] = 1 - maxcutSpins[index];
    if (!maxcutTimer) maxcutStatus = "ready";
    maxcutTrace.push(cutWeight());
    if (maxcutTrace.length > 20) maxcutTrace.shift();
    if (!motionQuery.matches) nodeLayer.children[index].firstElementChild.animate(
      [{ transform: "scale(1)" }, { transform: "scale(1.26)" }, { transform: "scale(1)" }], 390);
    renderMaxCut();
  }

  function bestLocalFlip() {
    const gains = Array.from({ length: maxcutSpins.length }, () => 0);
    maxcutEdges.forEach(([a, b, weight]) => {
      const gain = maxcutSpins[a] === maxcutSpins[b] ? weight : -weight;
      gains[a] += gain;
      gains[b] += gain;
    });
    const bestGain = Math.max(...gains);
    return bestGain > 0 ? gains.indexOf(bestGain) : -1;
  }

  function stopMaxCut(status = "paused") {
    clearTimeout(maxcutTimer);
    maxcutTimer = 0;
    maxcutStatus = status;
    renderSearchState();
  }

  function playMaxCut() {
    if (maxcutTimer) {
      stopMaxCut();
      return;
    }
    maxcutStatus = "running";
    const step = () => {
      const node = bestLocalFlip();
      if (node < 0) {
        stopMaxCut("local");
        return;
      }
      flipNode(node);
      maxcutTimer = window.setTimeout(step, 850);
    };
    maxcutTimer = window.setTimeout(step, 650);
    renderSearchState();
  }

  function renderMapDetail() {
    const selected = root.querySelector("[data-map-node].is-active")?.dataset.mapNode ?? "workload";
    const index = ["workload", "dataflow", "memory", "circuit", "silicon"].indexOf(selected);
    const [kicker, title, body, moduleName] = t("map.details")[index];
    root.querySelector("[data-map-kicker]").textContent = kicker;
    root.querySelector("[data-map-title]").textContent = title;
    root.querySelector("[data-map-body]").textContent = body;
    root.querySelector("[data-map-open]").dataset.mapOpen = moduleName;
    root.querySelector("[data-map-open] span").textContent = t(`lab.tabs.${moduleName}`);
    root.querySelectorAll("[data-map-node]").forEach((item, i) => item.setAttribute("aria-pressed", i === index));
    if (!motionQuery.matches) root.querySelector(".research-map-detail").animate(
      [{ opacity: .35, transform: "translateY(6px)" }, { opacity: 1, transform: "translateY(0)" }], 290);
  }

  function renderNote() {
    root.querySelector("[data-lab-note]").textContent = t("notes")[noteIndex % t("notes").length];
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateLabTab(tab.dataset.labTab));
    tab.addEventListener("keydown", (event) => {
      let next = index;
      if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = tabs.length - 1;
      else return;
      event.preventDefault();
      activateLabTab(tabs[next].dataset.labTab, true);
    });
  });

  root.querySelectorAll("[data-stack-preset]").forEach((button) => button.addEventListener("click", () => {
    root.querySelectorAll("[data-stack-preset]").forEach((item) => item.classList.toggle("is-active", item === button));
    stackApi?.setPreset(button.dataset.stackPreset);
    renderStackCaption();
  }));
  root.querySelector("[data-stack-explode]").addEventListener("input", (event) => {
    const value = Number(event.target.value);
    root.querySelector("[data-stack-explode-value]").value = `${value}%`;
    stackApi?.setExplode(value);
  });
  root.querySelectorAll("[data-stack-layer]").forEach((button) => button.addEventListener("click", () => {
    root.querySelectorAll("[data-stack-layer]").forEach((item) => item.classList.toggle("is-active", item === button));
    stackApi?.setFocus(button.dataset.stackLayer);
  }));
  root.querySelector("[data-stack-play]").addEventListener("click", async () => (await ensureStack())?.follow());

  root.querySelectorAll("[data-cim-mode]").forEach((button) => button.addEventListener("click", () => {
    currentCimMode = button.dataset.cimMode;
    root.querySelectorAll("[data-cim-mode]").forEach((item) => item.classList.toggle("is-active", item === button));
    root.querySelector('[data-cim-extra="digital"]').hidden = currentCimMode !== "digital";
    root.querySelector("[data-cim-refresh]").hidden = currentCimMode !== "edram";
    renderCim();
  }));
  root.querySelectorAll("[data-cim-bit]").forEach((button) => button.addEventListener("click", () => {
    currentCimBitMode = button.dataset.cimBit;
    root.querySelectorAll("[data-cim-bit]").forEach((item) => item.classList.toggle("is-active", item === button));
    renderCim();
  }));
  cimSvg.addEventListener("click", (event) => {
    const cell = event.target.closest("[data-cim-row]");
    if (!cell) return;
    selectedCimCell = [Number(cell.dataset.cimRow), Number(cell.dataset.cimColumn)];
    renderCim();
  });
  cimSvg.addEventListener("keydown", (event) => {
    const directions = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] };
    const delta = directions[event.key];
    if (!delta) return;
    event.preventDefault();
    selectedCimCell = selectedCimCell.map((value, i) => (value + delta[i] + 8) % 8);
    renderCim();
  });
  root.querySelector("[data-cim-refresh]").addEventListener("click", (event) => {
    const button = event.currentTarget;
    cimSvg.classList.remove("is-refreshing");
    void cimSvg.getBoundingClientRect();
    cimSvg.classList.add("is-refreshing");
    button.disabled = true;
    window.setTimeout(() => {
      cimSvg.classList.remove("is-refreshing");
      button.disabled = false;
    }, 900);
  });

  flowStages.addEventListener("click", (event) => {
    const button = event.target.closest("[data-flow-stage]");
    if (!button) return;
    stopFlow();
    flowStageIndex = Number(button.dataset.flowStage);
    renderFlow();
  });
  flowStages.addEventListener("keydown", (event) => {
    const current = event.target.closest("[data-flow-stage]");
    if (!current || !["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    stopFlow();
    const index = Number(current.dataset.flowStage);
    flowStageIndex = event.key === "Home" ? 0 : event.key === "End" ? 8 : (index + (event.key === "ArrowRight" ? 1 : 8)) % 9;
    renderFlow();
    flowStages.querySelector(`[data-flow-stage="${flowStageIndex}"]`).focus();
  });
  root.querySelectorAll("[data-flow-constraint]").forEach((button) => button.addEventListener("click", () => {
    stopFlow();
    flowConstraint = button.dataset.flowConstraint;
    flowStageIndex = flowReturn[flowConstraint];
    renderFlow();
  }));
  root.querySelector("[data-flow-ai]").addEventListener("change", renderFlow);
  flowArtifact.addEventListener("click", (event) => {
    const button = event.target.closest("[data-flow-branch]");
    if (!button) return;
    stopFlow();
    flowBranch = button.dataset.flowBranch;
    renderFlow();
    flowArtifact.querySelector(`[data-flow-branch=${flowBranch}]`).focus({ preventScroll: true });
  });
  root.querySelector("[data-flow-run]").addEventListener("click", () => {
    stopFlow();
    const stages = t("flow.stages").map((_, index) => index);
    const path = stages.concat(stages.slice(flowReturn[flowConstraint], 8));
    let step = motionQuery.matches ? path.length - 1 : 0;
    function advance() {
      flowStageIndex = path[step++];
      if (step === path.length) {
        stopFlow();
        flowComplete = true;
      }
      renderFlow();
    }
    if (!motionQuery.matches) flowTimer = window.setInterval(advance, 740);
    advance();
  });

  graphSvg.addEventListener("click", (event) => {
    const node = event.target.closest("[data-maxcut-node]");
    if (!node) return;
    if (maxcutTimer) stopMaxCut();
    flipNode(Number(node.dataset.maxcutNode));
  });
  graphSvg.addEventListener("keydown", (event) => {
    if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-maxcut-node]")) {
      event.preventDefault();
      if (maxcutTimer) stopMaxCut();
      flipNode(Number(event.target.dataset.maxcutNode));
    }
  });
  root.querySelector("[data-maxcut-play]").addEventListener("click", playMaxCut);
  root.querySelector("[data-maxcut-reset]").addEventListener("click", () => {
    stopMaxCut("ready");
    maxcutSpins = initialSpins.slice();
    maxcutTrace = [cutWeight()];
    renderMaxCut();
  });
  root.querySelectorAll("[data-map-node]").forEach((button) => button.addEventListener("click", () => {
    root.querySelectorAll("[data-map-node]").forEach((item) => item.classList.toggle("is-active", item === button));
    renderMapDetail();
  }));
  root.querySelector("[data-map-open]").addEventListener("click", (event) => {
    activateLabTab(event.currentTarget.dataset.mapOpen, true);
    root.querySelector(".lab-tabs").scrollIntoView({ block: "start", behavior: motionQuery.matches ? "instant" : "smooth" });
  });
  root.querySelector("[data-lab-note-next]").addEventListener("click", () => {
    noteIndex = (noteIndex + 1) % t("notes").length;
    renderNote();
  });
  document.addEventListener("homepage:language-change", (event) => {
    language = event.detail.lang;
    renderStaticCopy();
  });

  if (location.hash === "#interactive-lab") {
    window.addEventListener("load", async () => {
      await document.fonts.ready;
      if (location.hash === "#interactive-lab" && Math.abs(root.getBoundingClientRect().top) < innerHeight) {
        root.scrollIntoView({ behavior: "instant" });
      }
    }, { once: true });
  }

  if (maxcutTotalWeight !== 42) throw new Error("Max-Cut demo edge weights must sum to 42.");
  renderStaticCopy();
  ensureStack();
}
