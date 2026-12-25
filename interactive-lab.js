const labCopy = {
  en: {
    "sections.lab": "INTERACTIVE LAB",
    "lab.title": "Research in motion",
    "lab.summary": "Explore how workloads, data movement, memory, circuits, and design tools connect.",
    "lab.tabs.stack": "3D memory",
    "lab.tabs.cim": "CIM circuits",
    "lab.tabs.flow": "Design flow",
    "lab.tabs.maxcut": "Max-Cut",
    "lab.tabs.map": "Research map",
    "lab.stack.eyebrow": "3D-STACKED NEAR-MEMORY",
    "lab.stack.title": "Place compute closer to data",
    "lab.stack.summary": "Separate the layers, focus a component, then follow a tile through the stack.",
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
    "lab.cim.summary": "Switch the implementation while keeping the input pattern fixed.",
    "lab.cim.mode": "Implementation",
    "lab.cim.analog": "Analog SRAM-CIM",
    "lab.cim.digital": "Digital SRAM-CIM",
    "lab.cim.edram": "Hybrid-refresh eDRAM-CIM",
    "lab.cim.inspect": "Selected path",
    "lab.cim.bitmode": "Digital mapping",
    "lab.cim.serial": "Bit-serial",
    "lab.cim.parallel": "Bit-parallel",
    "lab.cim.refresh": "Trigger local refresh",
    "lab.cim.legend1": "Input stays constant",
    "lab.cim.legend2": "Path changes with the circuit",
    "lab.flow.eyebrow": "AI-ASSISTED CHIP DESIGN",
    "lab.flow.title": "From specification to layout",
    "lab.flow.summary": "Follow one constraint through design stages, tool checks, and another iteration.",
    "lab.flow.trace": "Trace a constraint",
    "lab.flow.timing": "Timing",
    "lab.flow.area": "Area",
    "lab.flow.power": "Power",
    "lab.flow.ai": "Show AI proposal",
    "lab.flow.note": "Conceptual flow map. Later implementation stages are not a claim of an automated spec-to-layout system.",
    "lab.flow.run": "Run one iteration",
    "lab.maxcut.eyebrow": "COMBINATORIAL OPTIMIZATION · ISING",
    "lab.maxcut.title": "Watch a cut take shape",
    "lab.maxcut.summary": "Flip a node or play a local search. The objective updates from the graph state.",
    "lab.maxcut.caption": "Click a node to flip its partition · weighted graph is illustrative",
    "lab.maxcut.objective": "Current cut weight",
    "lab.maxcut.of": " / 42",
    "lab.maxcut.state": "Partition state",
    "lab.maxcut.trace": "Local-search trace",
    "lab.maxcut.play": "Play local search",
    "lab.maxcut.stop": "Pause search",
    "lab.maxcut.ready": "Greedy single-node local search · no global-optimum claim",
    "lab.maxcut.paused": "Search paused. The current cut remains editable.",
    "lab.maxcut.local": "No improving single-node flip found. This is a local result, not a global-optimum claim.",
    "lab.map.eyebrow": "RESEARCH THREADS",
    "lab.map.title": "One path through the work",
    "lab.map.summary": "Select a point to see how the work connects to a lab module.",
    "lab.map.workload": "Workload",
    "lab.map.dataflow": "Dataflow",
    "lab.map.memory": "Memory",
    "lab.map.circuit": "Circuit",
    "lab.map.silicon": "PPA / silicon",
    "lab.map.open": "Open related module",
    "lab.notes.eyebrow": "LAB NOTES",
    "lab.notes.next": "Another note",
    "stack.captions": ["Tensor tile · illustrative route", "Attention / KV cache · illustrative route", "Memory access · illustrative route"],
    "stack.concept": "Conceptual topology · not a specific chip cross-section",
    "cim.caption": "Fixed 8 × 8 input tile · conceptual signal path",
    "cim.paths": ["Wordline → current-sum bitline → ADC", "Bit plane → local popcount → accumulator", "eDRAM array → local refresh / sensing → digital accumulation"],
    "cim.cell": "Selected cell",
    "cim.row": "row",
    "cim.column": "column",
    "cim.labels": ["Input tile", "Wordline", "Bitline", "Current sum", "ADC", "Bit plane", "Popcount", "Accumulator", "eDRAM array", "Local refresh", "Sense / accumulate", "Output"],
    "flow.stages": ["Spec", "Workload", "Architecture", "RTL / circuit", "Simulation", "Synthesis", "STA / checks", "PPA review", "Layout"],
    "flow.stageKinds": ["Design input", "Model", "Explore", "Candidate", "Verify", "Map", "Analyze", "Compare", "Implement"],
    "flow.inputs": ["Objectives, interfaces, and constraints", "Representative operations and data shapes", "Dataflow, memory hierarchy, and compute placement", "RTL or circuit-level implementation candidate", "RTL testbench or circuit stimulus", "RTL and constraints for digital synthesis", "Mapped netlist and timing constraints", "Implementation reports and target constraints", "Netlist, floorplan, and physical constraints"],
    "flow.outputs": ["A reviewable specification", "A workload model and mapping assumptions", "A candidate architecture and trade-offs", "A candidate design for verification", "Functional behavior and corner-case evidence", "Mapped netlist and area report", "Critical paths and constraint checks", "A design-space comparison", "Physical design artifacts and sign-off checks"],
    "flow.checks": ["Are requirements measurable and consistent?", "Does the model represent the target workload?", "Are memory and compute choices compatible?", "Does the candidate match the intended behavior?", "Do tests cover intended behavior?", "Does the mapped design meet synthesis constraints?", "Where are the critical paths or violations?", "What changed across performance, power, and area?", "What physical checks remain?"],
    "flow.digital": "Digital place & route",
    "flow.analog": "Analog / mixed-signal layout",
    "flow.proposal": "AI proposal · inspect before use",
    "flow.proposals": ["Suggest a constraint-aware decomposition.", "Suggest a dataflow or memory mapping to inspect.", "Suggest a candidate module boundary.", "Draft a candidate RTL change for review.", "Suggest a missing test case to evaluate.", "Suggest a synthesis constraint or code alternative.", "Summarize a critical path for review.", "Rank candidate trade-offs for human review.", "Suggest a layout question to investigate."],
    "flow.iteration": "Illustrative iteration: a constraint signal returns to an earlier design stage; tools must verify the next candidate.",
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
    "lab.summary": "通过交互观察工作负载、数据流、存储、电路与设计工具如何连接。",
    "lab.tabs.stack": "3D 近存",
    "lab.tabs.cim": "CIM 电路",
    "lab.tabs.flow": "设计流程",
    "lab.tabs.maxcut": "Max-Cut",
    "lab.tabs.map": "研究地图",
    "lab.stack.eyebrow": "3D 堆叠近存架构",
    "lab.stack.title": "让计算靠近数据",
    "lab.stack.summary": "展开层间距离、聚焦组件，再跟随一个数据块穿过堆叠结构。",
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
    "lab.cim.summary": "保持输入模式不变，切换不同的电路实现。",
    "lab.cim.mode": "实现方式",
    "lab.cim.analog": "模拟 SRAM-CIM",
    "lab.cim.digital": "数字 SRAM-CIM",
    "lab.cim.edram": "混合刷新 eDRAM-CIM",
    "lab.cim.inspect": "当前数据路径",
    "lab.cim.bitmode": "数字映射方式",
    "lab.cim.serial": "逐位串行",
    "lab.cim.parallel": "逐位并行",
    "lab.cim.refresh": "触发局部刷新",
    "lab.cim.legend1": "输入保持不变",
    "lab.cim.legend2": "路径随电路结构变化",
    "lab.flow.eyebrow": "AI 辅助芯片设计",
    "lab.flow.title": "从规格到版图",
    "lab.flow.summary": "跟踪一项约束如何经过设计阶段、工具检查并进入下一轮迭代。",
    "lab.flow.trace": "跟踪设计约束",
    "lab.flow.timing": "时序",
    "lab.flow.area": "面积",
    "lab.flow.power": "功耗",
    "lab.flow.ai": "显示 AI 建议",
    "lab.flow.note": "这是概念流程图。后段实现用于展示更广的设计链路，不代表已实现规格到版图的自动化系统。",
    "lab.flow.run": "运行一轮迭代",
    "lab.maxcut.eyebrow": "组合优化 · Ising",
    "lab.maxcut.title": "观察割集逐步形成",
    "lab.maxcut.summary": "点击翻转节点，或播放局部搜索；目标值由当前图状态实时计算。",
    "lab.maxcut.caption": "点击节点切换分区 · 加权图为示意数据",
    "lab.maxcut.objective": "当前割权重",
    "lab.maxcut.of": " / 42",
    "lab.maxcut.state": "分区状态",
    "lab.maxcut.trace": "局部搜索轨迹",
    "lab.maxcut.play": "播放局部搜索",
    "lab.maxcut.stop": "暂停搜索",
    "lab.maxcut.ready": "贪心单节点局部搜索 · 不代表全局最优",
    "lab.maxcut.paused": "搜索已暂停，当前分区仍可继续编辑。",
    "lab.maxcut.local": "未发现可提升目标值的单节点翻转。这是局部结果，不代表全局最优。",
    "lab.map.eyebrow": "研究主线",
    "lab.map.title": "沿一条路径看研究工作",
    "lab.map.summary": "选择一个节点，查看它与展厅模块之间的联系。",
    "lab.map.workload": "工作负载",
    "lab.map.dataflow": "数据流",
    "lab.map.memory": "存储",
    "lab.map.circuit": "电路",
    "lab.map.silicon": "PPA / 芯片",
    "lab.map.open": "打开相关模块",
    "lab.notes.eyebrow": "研究札记",
    "lab.notes.next": "再看一条",
    "stack.captions": ["张量数据块 · 示意路径", "Attention / KV Cache · 示意路径", "访存请求 · 示意路径"],
    "stack.concept": "概念结构示意 · 非特定芯片剖面",
    "cim.caption": "固定的 8 × 8 输入块 · 概念信号路径",
    "cim.paths": ["字线 → 位线电流累加 → ADC", "位平面 → 局部 popcount → 累加器", "eDRAM 阵列 → 局部刷新 / 感测 → 数字累加"],
    "cim.cell": "选中单元",
    "cim.row": "行",
    "cim.column": "列",
    "cim.labels": ["输入块", "字线", "位线", "电流累加", "ADC", "位平面", "Popcount", "累加器", "eDRAM 阵列", "局部刷新", "感测 / 累加", "输出"],
    "flow.stages": ["规格", "工作负载", "架构", "RTL / 电路", "仿真", "综合", "STA / 检查", "PPA 评估", "版图"],
    "flow.stageKinds": ["设计输入", "模型", "探索", "候选实现", "验证", "映射", "分析", "比较", "实现"],
    "flow.inputs": ["目标、接口与约束", "代表性操作与数据形状", "数据流、存储层次与计算位置", "RTL 或电路级候选实现", "RTL 测试平台或电路激励", "数字综合所需 RTL 与约束", "映射后网表及时序约束", "实现报告与目标约束", "网表、floorplan 与物理约束"],
    "flow.outputs": ["可审查的规格", "工作负载模型与映射假设", "候选架构及其取舍", "待验证的候选设计", "功能行为与边界用例证据", "映射后网表与面积报告", "关键路径与约束检查", "设计空间比较", "物理实现产物与签核检查"],
    "flow.checks": ["需求是否可度量且彼此一致？", "模型是否代表目标工作负载？", "存储与计算选择是否匹配？", "候选实现是否符合预期行为？", "测试是否覆盖预期行为？", "映射设计是否满足综合约束？", "关键路径或违规在哪里？", "性能、功耗和面积如何变化？", "还需要哪些物理检查？"],
    "flow.digital": "数字后端布局布线",
    "flow.analog": "模拟 / 混合信号版图",
    "flow.proposal": "AI 建议 · 使用前需检查",
    "flow.proposals": ["建议拆分规格约束，供设计者审阅。", "建议检查一种数据流或存储映射。", "建议检查候选模块边界。", "生成待审阅的 RTL 修改候选。", "建议评估一个可能遗漏的测试用例。", "建议检查综合约束或代码替代方案。", "归纳一条关键路径供审阅。", "整理候选设计取舍供人工比较。", "建议调查一个版图问题。"],
    "flow.iteration": "示意迭代：约束反馈回到较早的设计阶段；下一版候选仍需由工具验证。",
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
  let selectedCimCell = [2, 3];
  let flowStageIndex = 0;
  let flowBranch = "digital";
  let flowTimer = 0;
  let flowConstraint = "timing";
  let maxcutTimer = 0;
  let maxcutSpins = [0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 0, 1];
  let maxcutTrace = [];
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
          stackApi.setPreset(preset);
          stackApi.setExplode(Number(root.querySelector("[data-stack-explode]").value));
          stackApi.setFocus(root.querySelector("[data-stack-layer].is-active")?.dataset.stackLayer ?? "all");
          return api;
        })
        .catch(() => null);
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

  function drawBlock(parent, x, y, width, height, title, subtitle = "", className = "cim-block") {
    const group = svgElement("g", { class: className });
    group.append(svgElement("rect", { x, y, width, height, rx: 3 }));
    svgText(group, x + width / 2, y + height / 2 + (subtitle ? -2 : 4), title, "cim-block-title").setAttribute("text-anchor", "middle");
    if (subtitle) svgText(group, x + width / 2, y + height / 2 + 16, subtitle, "cim-block-subtitle").setAttribute("text-anchor", "middle");
    parent.append(group);
    return group;
  }

  function renderCim() {
    if (!cimSvg) return;
    [...cimSvg.children].filter((child) => !["cim-svg-title", "cim-svg-desc"].includes(child.id)).forEach((child) => child.remove());
    cimSvg.setAttribute("aria-label", `${t("lab.cim.title")}: ${t("cim.paths")[['analog', 'digital', 'edram'].indexOf(currentCimMode)]}`);
    const group = svgElement("g", { class: `cim-scene cim-${currentCimMode}` });
    cimSvg.append(group);
    const labels = t("cim.labels");
    const [selectedRow, selectedColumn] = selectedCimCell;
    const gridX = 54;
    const gridY = 106;
    const cellW = 22;
    const cellH = 21;
    const gap = 2;
    const selectedRowY = gridY + selectedRow * (cellH + gap) + cellH / 2;
    const cellLayer = svgElement("g", { class: "cim-cell-layer" });
    group.append(cellLayer);

    svgText(group, 31, 44, labels[0], "cim-diagram-label");
    for (let row = 0; row < 8; row += 1) {
      svgText(group, 25, gridY + row * (cellH + gap) + 15, `R${row}`, "cim-axis-label");
      for (let column = 0; column < 8; column += 1) {
        const x = gridX + column * (cellW + gap);
        const y = gridY + row * (cellH + gap);
        const active = (row * 3 + column * 5) % 4 !== 0;
        const cell = svgElement("g", {
          class: `cim-cell${active ? " has-value" : ""}${row === selectedRow ? " is-selected-row" : ""}${row === selectedRow && column === selectedColumn ? " is-selected" : ""}`,
          role: "button",
          tabindex: "0",
          "aria-label": `${t("cim.cell")} ${row + 1}, ${t("cim.column")} ${column + 1}`,
          "aria-pressed": String(row === selectedRow && column === selectedColumn),
          "data-cim-row": row,
          "data-cim-column": column
        });
        cell.append(svgElement("rect", { x, y, width: cellW, height: cellH, rx: 2 }));
        cellLayer.append(cell);
      }
    }
    svgText(group, gridX, gridY + 8 * (cellH + gap) + 20, "C0      C1      C2      C3      C4      C5      C6      C7", "cim-axis-label");
    group.append(svgElement("line", { x1: gridX - 8, y1: selectedRowY, x2: gridX + 8 * (cellW + gap) - gap + 10, y2: selectedRowY, class: "cim-wordline" }));
    svgText(group, gridX + 8 * (cellW + gap) + 14, selectedRowY + 4, labels[1], "cim-route-label");

    if (currentCimMode === "analog") {
      const arrayRight = gridX + 8 * (cellW + gap) - gap;
      const columnBase = gridY + 8 * (cellH + gap) + 8;
      for (let column = 0; column < 8; column += 1) {
        const centerX = gridX + column * (cellW + gap) + cellW / 2;
        group.append(svgElement("line", { x1: centerX, y1: gridY + 8, x2: centerX, y2: columnBase, class: "cim-bitline" }));
      }
      group.append(svgElement("path", { d: `M ${arrayRight + 10} ${columnBase} H 292 V 286 H 330`, class: "cim-data-route is-analog" }));
      svgText(group, 250, 337, labels[3], "cim-route-label");
      drawBlock(group, 338, 260, 98, 54, labels[4], "conversion", "cim-converter");
      group.append(svgElement("path", { d: "M 436 287 H 500", class: "cim-data-route" }));
      drawBlock(group, 502, 260, 115, 54, labels[11], "digital result");
      group.append(svgElement("circle", { cx: 270, cy: columnBase, r: 4, class: "cim-signal cim-signal-analog" }));
    } else if (currentCimMode === "digital") {
      const bitCount = currentCimBitMode === "serial" ? 4 : 8;
      for (let index = 0; index < bitCount; index += 1) {
        const x = 282 + index * 28;
        group.append(svgElement("rect", { x, y: 80, width: 19, height: 20, rx: 2, class: `cim-bit${index <= selectedColumn ? " is-active" : ""}` }));
        svgText(group, x + 9.5, 73, `b${index}`, "cim-axis-label").setAttribute("text-anchor", "middle");
      }
      svgText(group, 282, 121, labels[5], "cim-route-label");
      group.append(svgElement("path", { d: `M ${gridX + 8 * (cellW + gap) + 6} ${selectedRowY} H 304 V 185`, class: "cim-data-route" }));
      drawBlock(group, 290, 185, 112, 58, labels[6], currentCimBitMode === "serial" ? "one bit plane / step" : "parallel bit planes");
      group.append(svgElement("path", { d: "M 402 214 H 440", class: "cim-data-route" }));
      drawBlock(group, 442, 185, 128, 58, labels[7], "partial sums");
      group.append(svgElement("path", { d: "M 506 243 V 275 H 568", class: "cim-data-route" }));
      drawBlock(group, 568, 260, 72, 54, labels[11]);
    } else {
      for (let column = 0; column < 8; column += 1) {
        const centerX = gridX + column * (cellW + gap) + cellW / 2;
        group.append(svgElement("line", { x1: centerX, y1: gridY + 8, x2: centerX, y2: 300, class: "cim-bitline" }));
      }
      group.append(svgElement("path", { d: `M ${gridX + 8 * (cellW + gap) + 6} ${selectedRowY} H 282 V 169`, class: "cim-data-route" }));
      drawBlock(group, 276, 134, 142, 66, labels[9], "hybrid local refresh", "cim-refresh-block");
      group.append(svgElement("path", { d: "M 418 168 H 458 V 240", class: "cim-data-route" }));
      drawBlock(group, 432, 240, 142, 58, labels[10], "sensing + accumulation");
      group.append(svgElement("path", { d: "M 574 269 H 618", class: "cim-data-route" }));
      group.append(svgElement("circle", { cx: 306, cy: 169, r: 5, class: "cim-signal cim-signal-refresh" }));
    }

    const path = t("cim.paths")[['analog', 'digital', 'edram'].indexOf(currentCimMode)];
    const pathDetail = root.querySelector("[data-cim-readout]");
    pathDetail.textContent = selectedCimCell ? `${path} · ${t("cim.cell")} ${selectedRow + 1}, ${t("cim.column")} ${selectedColumn + 1}` : path;
    root.querySelector("[data-cim-caption]").textContent = t("cim.caption");
  }

  const flowStageDetail = {
    en: [
      ["Design intent", "Objectives, interfaces, and constraints", "A reviewable specification", "Are requirements measurable and consistent?", "Constraint sheet"],
      ["Workload model", "Representative operations and data shapes", "A workload model and mapping assumptions", "Does the model represent the target workload?", "Operations · tensor shapes · reuse"],
      ["Architecture exploration", "Dataflow, memory hierarchy, and compute placement", "A candidate architecture and trade-offs", "Are memory and compute choices compatible?", "Dataflow → memory → compute"],
      ["RTL / circuit candidate", "RTL or circuit-level implementation candidate", "A candidate design for verification", "Does the candidate match intended behavior?", "Module boundary · candidate implementation"],
      ["Simulation", "RTL testbench or circuit stimulus", "Functional behavior and corner-case evidence", "Do tests cover intended behavior?", "Stimulus → response → assertions"],
      ["Synthesis", "RTL and constraints for digital synthesis", "Mapped netlist and area report", "Does the mapped design meet synthesis constraints?", "RTL → cells → mapped netlist"],
      ["STA / analysis", "Mapped netlist and timing constraints", "Critical paths and constraint checks", "Where are critical paths or violations?", "Launch → logic path → capture"],
      ["PPA review", "Implementation reports and target constraints", "A design-space comparison", "What changed across performance, power, and area?", "Performance ↔ power ↔ area"],
      ["Physical implementation", "Netlist, floorplan, and physical constraints", "Physical design artifacts and sign-off checks", "What physical checks remain?", "Choose a digital or analog / mixed-signal branch" ]
    ],
    zh: [
      ["设计意图", "目标、接口与约束", "可审查的规格", "需求是否可度量且彼此一致？", "约束清单"],
      ["工作负载模型", "代表性操作与数据形状", "工作负载模型与映射假设", "模型是否代表目标工作负载？", "操作 · 张量形状 · 复用"],
      ["架构探索", "数据流、存储层次与计算位置", "候选架构及其取舍", "存储与计算选择是否匹配？", "数据流 → 存储 → 计算"],
      ["RTL / 电路候选", "RTL 或电路级候选实现", "待验证的候选设计", "候选实现是否符合预期行为？", "模块边界 · 候选实现"],
      ["仿真", "RTL 测试平台或电路激励", "功能行为与边界用例证据", "测试是否覆盖预期行为？", "激励 → 响应 → 断言"],
      ["综合", "数字综合所需 RTL 与约束", "映射后网表与面积报告", "映射设计是否满足综合约束？", "RTL → 单元 → 映射网表"],
      ["STA / 分析", "映射后网表及时序约束", "关键路径与约束检查", "关键路径或违规在哪里？", "发射 → 逻辑路径 → 捕获"],
      ["PPA 评估", "实现报告与目标约束", "设计空间比较", "性能、功耗和面积如何变化？", "性能 ↔ 功耗 ↔ 面积"],
      ["物理实现", "网表、floorplan 与物理约束", "物理设计产物与签核检查", "还需要哪些物理检查？", "选择数字或模拟 / 混合信号分支"]
    ]
  };

  function renderFlow() {
    if (!flowStages || !flowArtifact) return;
    const names = t("flow.stages");
    const kinds = t("flow.stageKinds");
    flowStages.replaceChildren();
    names.forEach((name, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `flow-stage${index === flowStageIndex ? " is-active" : ""}`;
      button.dataset.flowStage = index;
      button.setAttribute("role", "tab");
      button.setAttribute("aria-selected", String(index === flowStageIndex));
      button.tabIndex = index === flowStageIndex ? 0 : -1;
      const number = document.createElement("span");
      number.textContent = String(index + 1).padStart(2, "0");
      const label = document.createElement("strong");
      label.textContent = name;
      const kind = document.createElement("small");
      kind.textContent = kinds[index];
      button.append(number, label, kind);
      flowStages.append(button);
    });

    const detail = flowStageDetail[language][flowStageIndex];
    flowArtifact.replaceChildren();
    const heading = document.createElement("div");
    heading.className = "flow-artifact-head";
    const stageLabel = document.createElement("span");
    stageLabel.textContent = `${String(flowStageIndex + 1).padStart(2, "0")} / ${names.length} · ${kinds[flowStageIndex]}`;
    const badge = document.createElement("span");
    badge.className = "flow-status";
    badge.textContent = flowStageIndex === 8 ? (language === "zh" ? "概念分支" : "CONCEPTUAL BRANCH") : (language === "zh" ? "流程地图" : "FLOW MAP");
    heading.append(stageLabel, badge);
    const title = document.createElement("h4");
    title.textContent = detail[0];
    const input = document.createElement("p");
    input.innerHTML = `<strong>${language === "zh" ? "输入" : "Input"}</strong> ${t("flow.inputs")[flowStageIndex]}`;
    const output = document.createElement("p");
    output.innerHTML = `<strong>${language === "zh" ? "产物" : "Output"}</strong> ${t("flow.outputs")[flowStageIndex]}`;
    const check = document.createElement("p");
    check.className = "flow-checkpoint";
    check.innerHTML = `<strong>${language === "zh" ? "检查点" : "Checkpoint"}</strong> ${t("flow.checks")[flowStageIndex]}`;
    const preview = document.createElement("div");
    preview.className = `flow-preview flow-preview-${flowStageIndex}`;
    preview.setAttribute("aria-label", detail[4]);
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
    } else {
      const sample = document.createElement("span");
      sample.className = "flow-preview-label";
      sample.textContent = detail[4];
      preview.append(sample);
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
    root.querySelectorAll("[data-flow-constraint]").forEach((button) => button.classList.toggle("is-active", button.dataset.flowConstraint === flowConstraint));
    root.querySelector("[data-flow-note]" )?.remove();
    const feedback = flowFeedback;
    feedback.hidden = !feedback.dataset.visible;
    if (feedback.dataset.visible) feedback.textContent = t("flow.iteration");
  }

  function traceStages(constraint) {
    if (constraint === "timing") return [3, 4, 5, 6, 7, 8];
    if (constraint === "area") return [2, 3, 5, 7, 8];
    return [2, 3, 5, 7, 8];
  }

  function cutWeight() {
    return maxcutEdges.reduce((total, [a, b, weight]) => total + (maxcutSpins[a] !== maxcutSpins[b] ? weight : 0), 0);
  }

  function graphPositions() {
    return Array.from({ length: 12 }, (_, index) => {
      const angle = -Math.PI / 2 + (index / 12) * Math.PI * 2;
      return { x: 360 + Math.cos(angle) * 155, y: 218 + Math.sin(angle) * 155 };
    });
  }

  function renderMaxCut() {
    if (!graphSvg) return;
    [...graphSvg.children].filter((child) => !["maxcut-title", "maxcut-desc"].includes(child.id)).forEach((child) => child.remove());
    const points = graphPositions();
    const edgeLayer = svgElement("g", { class: "maxcut-edges" });
    const weightLayer = svgElement("g", { class: "maxcut-weights" });
    const nodeLayer = svgElement("g", { class: "maxcut-nodes" });
    graphSvg.append(edgeLayer, weightLayer, nodeLayer);
    maxcutEdges.forEach(([a, b, weight]) => {
      const p1 = points[a];
      const p2 = points[b];
      const crossing = maxcutSpins[a] !== maxcutSpins[b];
      edgeLayer.append(svgElement("line", { x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y, class: `maxcut-edge${crossing ? " is-cut" : ""}` }));
      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      const length = Math.hypot(dx, dy);
      const x = (p1.x + p2.x) / 2 - (dy / length) * 9;
      const y = (p1.y + p2.y) / 2 + (dx / length) * 9;
      const label = svgElement("text", { x, y, class: "maxcut-edge-weight", "text-anchor": "middle" }, String(weight));
      weightLayer.append(label);
    });
    points.forEach((point, index) => {
      const side = maxcutSpins[index] ? "B" : "A";
      const node = svgElement("g", {
        class: `maxcut-node partition-${side.toLowerCase()}`,
        transform: `translate(${point.x} ${point.y})`,
        role: "button",
        tabindex: "0",
        "aria-label": `${language === "zh" ? "节点" : "Node"} ${index + 1}, ${language === "zh" ? "分区" : "partition"} ${side}`,
        "aria-pressed": String(Boolean(maxcutSpins[index])),
        "data-maxcut-node": index
      });
      node.append(svgElement("circle", { r: 23 }));
      node.append(svgElement("text", { y: -2, class: "maxcut-node-id", "text-anchor": "middle" }, String(index + 1).padStart(2, "0")));
      node.append(svgElement("text", { y: 12, class: "maxcut-node-side", "text-anchor": "middle" }, side));
      nodeLayer.append(node);
    });
    const score = cutWeight();
    root.querySelector("[data-maxcut-score]").textContent = String(score);
    root.querySelector("[data-maxcut-state]").textContent = `${maxcutSpins.filter((spin) => spin === 0).length} / ${maxcutSpins.filter((spin) => spin === 1).length}`;
    root.querySelector("[data-maxcut-of]")?.replaceChildren(document.createTextNode(` / ${maxcutTotalWeight}`));
    renderMaxCutTrace();
  }

  function renderMaxCutTrace() {
    const traceSvg = root.querySelector("[data-maxcut-trace]");
    traceSvg.replaceChildren();
    const values = maxcutTrace.length ? maxcutTrace : [cutWeight()];
    const maxValue = Math.max(maxcutTotalWeight, ...values, 1);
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
    maxcutTrace.push(cutWeight());
    renderMaxCut();
  }

  function bestLocalFlip() {
    let bestNode = -1;
    let bestGain = 0;
    maxcutEdges.forEach(([a, b, weight]) => {
      const gain = maxcutSpins[a] === maxcutSpins[b] ? weight : -weight;
      if (gain > 0) {
        if (gain > bestGain) {
          bestGain = gain;
          bestNode = a;
        }
        const candidateB = maxcutEdges.filter((edge) => edge[0] === b || edge[1] === b).reduce((sum, [left, right, w]) => sum + (maxcutSpins[left] === maxcutSpins[right] ? w : -w), 0);
        if (candidateB > bestGain) {
          bestGain = candidateB;
          bestNode = b;
        }
      }
    });
    return bestNode;
  }

  function stopMaxCut(message = t("lab.maxcut.paused")) {
    if (maxcutTimer) window.clearTimeout(maxcutTimer);
    maxcutTimer = 0;
    const button = root.querySelector("[data-maxcut-play]");
    button.classList.remove("is-running");
    button.querySelector("span:first-child").textContent = t("lab.maxcut.play");
    button.querySelector("span:last-child").textContent = "▶";
    root.querySelector("[data-maxcut-status]")?.replaceChildren(document.createTextNode(message));
  }

  function playMaxCut() {
    if (maxcutTimer) {
      stopMaxCut();
      return;
    }
    const button = root.querySelector("[data-maxcut-play]");
    button.classList.add("is-running");
    button.querySelector("span:first-child").textContent = t("lab.maxcut.stop");
    button.querySelector("span:last-child").textContent = "Ⅱ";
    const step = () => {
      const node = bestLocalFlip();
      if (node < 0) {
        stopMaxCut(t("lab.maxcut.local"));
        return;
      }
      maxcutSpins[node] = 1 - maxcutSpins[node];
      maxcutTrace.push(cutWeight());
      if (maxcutTrace.length > 20) maxcutTrace.shift();
      renderMaxCut();
      maxcutTimer = window.setTimeout(step, motionQuery.matches ? 700 : 420);
    };
    maxcutTimer = window.setTimeout(step, motionQuery.matches ? 700 : 420);
  }

  function renderMapDetail() {
    const selected = root.querySelector("[data-map-node].is-active")?.dataset.mapNode ?? "workload";
    const index = ["workload", "dataflow", "memory", "circuit", "silicon"].indexOf(selected);
    const [kicker, title, body, moduleName] = t("map.details")[index];
    root.querySelector("[data-map-kicker]").textContent = kicker;
    root.querySelector("[data-map-title]").textContent = title;
    root.querySelector("[data-map-body]").textContent = body;
    root.querySelector("[data-map-open]").dataset.mapOpen = moduleName;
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
    root.querySelector("[data-stack-explode-value]").textContent = `${value}%`;
    stackApi?.setExplode(value);
  });
  root.querySelectorAll("[data-stack-layer]").forEach((button) => button.addEventListener("click", () => {
    root.querySelectorAll("[data-stack-layer]").forEach((item) => item.classList.toggle("is-active", item === button));
    stackApi?.setFocus(button.dataset.stackLayer);
  }));
  root.querySelector("[data-stack-play]").addEventListener("click", () => stackApi?.follow());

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
    if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-cim-row]")) {
      event.preventDefault();
      selectedCimCell = [Number(event.target.dataset.cimRow), Number(event.target.dataset.cimColumn)];
      renderCim();
    }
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
    }, motionQuery.matches ? 0 : 850);
  });

  flowStages.addEventListener("click", (event) => {
    const button = event.target.closest("[data-flow-stage]");
    if (!button) return;
    flowStageIndex = Number(button.dataset.flowStage);
    renderFlow();
  });
  flowStages.addEventListener("keydown", (event) => {
    const current = event.target.closest("[data-flow-stage]");
    if (!current || !["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const index = Number(current.dataset.flowStage);
    flowStageIndex = event.key === "Home" ? 0 : event.key === "End" ? 8 : (index + (event.key === "ArrowRight" ? 1 : 8)) % 9;
    renderFlow();
    flowStages.querySelector(`[data-flow-stage="${flowStageIndex}"]`).focus();
  });
  root.querySelectorAll("[data-flow-constraint]").forEach((button) => button.addEventListener("click", () => {
    flowConstraint = button.dataset.flowConstraint;
    renderFlow();
  }));
  root.querySelector("[data-flow-ai]").addEventListener("change", renderFlow);
  flowArtifact.addEventListener("click", (event) => {
    const button = event.target.closest("[data-flow-branch]");
    if (!button) return;
    flowBranch = button.dataset.flowBranch;
    renderFlow();
  });
  root.querySelector("[data-flow-run]").addEventListener("click", () => {
    if (flowTimer) {
      window.clearInterval(flowTimer);
      flowTimer = 0;
    }
    flowFeedback.dataset.visible = "true";
    flowFeedback.hidden = false;
    const path = [0, 1, 2, 3, 4, 5, 6, 7, 8, 3, 4, 5, 6, 7];
    if (motionQuery.matches) {
      flowStageIndex = path.at(-1);
      renderFlow();
      flowFeedback.hidden = false;
      flowFeedback.textContent = t("flow.iteration");
      return;
    }
    let step = 0;
    flowStageIndex = path[step];
    renderFlow();
    flowTimer = window.setInterval(() => {
      step += 1;
      if (step >= path.length) {
        window.clearInterval(flowTimer);
        flowTimer = 0;
        flowStageIndex = path.at(-1);
        renderFlow();
        return;
      }
      flowStageIndex = path[step];
      renderFlow();
    }, 310);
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
    stopMaxCut(t("lab.maxcut.ready"));
    maxcutSpins = [0, 0, 1, 1, 1, 0, 0, 0, 1, 1, 0, 1];
    maxcutTrace = [];
    renderMaxCut();
  });
  root.querySelectorAll("[data-map-node]").forEach((button) => button.addEventListener("click", () => {
    root.querySelectorAll("[data-map-node]").forEach((item) => item.classList.toggle("is-active", item === button));
    renderMapDetail();
  }));
  root.querySelector("[data-map-open]").addEventListener("click", (event) => activateLabTab(event.currentTarget.dataset.mapOpen));
  root.querySelector("[data-lab-note-next]").addEventListener("click", () => {
    noteIndex = (noteIndex + 1) % t("notes").length;
    renderNote();
  });
  document.addEventListener("homepage:language-change", (event) => {
    language = event.detail.lang;
    renderStaticCopy();
  });

  if (maxcutTotalWeight !== 42) throw new Error("Max-Cut demo edge weights must sum to 42.");
  renderStaticCopy();
  renderMaxCut();
  ensureStack();
}
