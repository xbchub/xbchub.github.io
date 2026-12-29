const copy = {
  zh: {
    lab: { title: "让研究动起来", hint: "点击模块查看细节", stack: "3D 近存", cim: "存内计算", design: "AI 辅助设计", solver: "组合优化", map: "研究地图", stackTitle: "面向大模型推理的 3D 堆叠近存架构", cimTitle: "存内计算电路", designTitle: "AI 辅助芯片设计", solverTitle: "组合优化", mapTitle: "从算法到芯片" },
    nav: { about: "关于", research: "研究", experience: "经历", publications: "论文", honors: "荣誉", contact: "联系", lab: "彩蛋" },
    profile: { name: "许柏城", native: "Bocheng Xu", role: "北京大学集成电路学院<br>博士研究生 · 2027 届", location: "北京，中国", topicsLabel: "研究方向" },
    links: { resume: "简历 <small>(pending)</small>" },
    sections: { about: "ABOUT", research: "RESEARCH", experience: "EXPERIENCE", publications: "PUBLICATIONS", honors: "HONORS", contact: "CONTACT" },
    about: { title: "高效计算芯片设计", lede: "我的研究关注计算过程中的数据搬运、存储组织和电路实现，覆盖 <span class=\"term\">AI 芯片架构</span>、<span class=\"term\">3D 堆叠近存架构</span>、<span class=\"term\">混合信号存算一体电路</span> 和 <span class=\"term\">AI 辅助芯片设计</span>。", body1: "我目前是北京大学集成电路科学与工程博士研究生，导师是<strong><a class=\"advisor-link\" href=\"https://www.paicore.cn/\" target=\"_blank\" rel=\"noreferrer\">王源教授</a>和伯晓晨教授</strong>。我还与<strong><a class=\"advisor-link\" href=\"https://tangresearch.com/\" target=\"_blank\" rel=\"noreferrer\">唐希源教授</a></strong>合作开展集成电路研究，同时在<strong>阿里巴巴达摩院计算技术组架构部</strong>工作。博士期间，我在算法映射、数据流与架构设计、数字和模拟电路实现、芯片流片与测试等方面积累了实践经验。", body2: "我的研究覆盖 <strong>AI 芯片架构</strong>、<strong>3D 堆叠近存架构</strong>、<strong>混合信号存算一体电路</strong> 和 <strong>AI 辅助芯片设计</strong>。我关注应用结构、存储层次、数据流和电路选择如何共同决定真实芯片的性能、能效和面积。", body3: "围绕神经网络推理和组合优化，我参与了工作负载建模和数据流映射，也研究 3D-DRAM 访存系统。在电路层面，我参与了 SRAM-CIM、eDRAM-CIM 和低压混合信号计算电路的设计，并通过硅后测试评估设计方案。我还在搭建面向 RTL 设计的 AI Agent 平台，探索如何利用仿真、综合和静态时序分析结果优化功耗、性能和面积（PPA）。" },
    facts: { pipeline: "算法映射&nbsp;· 架构设计&nbsp;· 数据流优化&nbsp;· 数字/模拟前后端&nbsp;· 流片&nbsp;· 芯片测试", metrics: "一作论文&nbsp;· 一作在投&nbsp;· 参与论文", venues: "代表性期刊与会议", silicon: "主导流片次数" },
    research: { title: "研究方向", summary: "以芯片为载体，研究计算、存储和设计自动化之间的协同。", one: { title: "AI 芯片架构", body: "面向高效 AI 推理，研究异构计算、存储层次和数据流映射，分析带宽、容量与 PPA 之间的约束。" }, two: { title: "3D 堆叠近存架构", body: "研究把高带宽权重访问放到计算单元附近的 3D-DRAM / 近存系统，并在容量、带宽和热限制之间做设计空间探索。" }, three: { title: "AI 辅助芯片设计", body: "面向企业落地场景，探索 AI for Chip Design 在算法映射、架构、RTL、数字与模拟前后端实现、验证、PPA 优化和芯片测试之间的多层协同。" }, four: { title: "混合信号存算一体电路", body: "设计 SRAM-CIM、eDRAM-CIM 与低压时间域计算电路，关注数据流、存储密度、能效和芯片测试。" } },
    experience: { title: "经历", summary: "教育和研究经历按时间倒序排列。", alibaba: { title: "阿里巴巴 · 达摩院 · 计算技术组 · 架构部", body: "研究 3D-DRAM 访存系统，搭建面向 RTL 的设计—仿真—综合—STA—再优化 Agent 平台，并参与电路模块设计与 PPA 优化。" }, pku: { title: "北京大学 · 集成电路学院", body: "集成电路科学与工程博士研究生，导师为王源教授和伯晓晨教授，另与唐希源教授开展科研合作。研究方向包括高效 AI 与优化问题芯片、混合信号存算一体电路和 3D 堆叠近存架构。" }, scut: { title: "华南理工大学 · 电子与信息学院", body: "信息工程本科，专业排名前 3%。" } },
    publications: { title: "论文成果", mentors: "导师及合作老师", submissions: "<strong>在投：</strong>第一作者论文 3 篇（DAC 2 篇，JSSC 1 篇）。" },
    honors: { title: "荣誉", one: "卓胜微企业奖学金（前 3%）", two: "北京大学-华泰证券科技类奖学金（前 6%）", three: "国家奖学金", four: "全国大学生节能减排科技竞赛一等奖（2/7）", five: "深圳科创学院优秀营员", six: "全国大学生数学建模竞赛二等奖", seven: "广东省大学生电子设计竞赛二等奖", eight: "华南理工大学-校级一等奖学金", nine: "华南理工大学校园十佳班集体负责人", ten: "明纬一等奖学金（前 1%）" },
    contact: { title: "欢迎交流", body: "关于 AI 芯片架构、3D 堆叠近存架构、混合信号存算一体电路和 AI 辅助芯片设计的交流，欢迎联系。" },
    common: { present: "至今" },
    footer: { note: "AI 芯片架构 · 3D 堆叠近存架构 · 混合信号存算一体电路 · AI 辅助芯片设计" }
  },
  en: {
    lab: { title: "Research in motion", hint: "Click a module to see details", stack: "3D memory", cim: "CIM", design: "AI for design", solver: "Optimization", map: "Research map", stackTitle: "3D-stacked memory for LLM inference", cimTitle: "Compute-in-memory circuits", designTitle: "AI-assisted chip design", solverTitle: "Optimization", mapTitle: "From algorithms to silicon" },
    nav: { about: "About", research: "Research", experience: "Experience", publications: "Publications", honors: "Honors", contact: "Contact", lab: "Easter Egg" },
    profile: { name: "Bocheng Xu", native: "许柏城", role: "School of Integrated Circuits<br>Ph.D. candidate · Class of 2027", location: "Beijing, China", topicsLabel: "Research focus" },
    links: { resume: "Resume <small>(pending)</small>" },
    sections: { about: "ABOUT", research: "RESEARCH", experience: "EXPERIENCE", publications: "PUBLICATIONS", honors: "HONORS", contact: "CONTACT" },
    about: { title: "Efficient computing chip design", lede: "My research connects data movement, memory organization, and circuit implementation across <span class=\"term\">AI chip architecture</span>, <span class=\"term\">3D-stacked near-memory architecture</span>, <span class=\"term\">mixed-signal CIM circuits</span>, and <span class=\"term\">AI-assisted chip design</span>.", body1: "I am a Ph.D. candidate in Integrated Circuit Science and Engineering at Peking University, advised by <strong><a class=\"advisor-link\" href=\"https://www.paicore.cn/\" target=\"_blank\" rel=\"noreferrer\">Prof. Yuan Wang</a> and Prof. Xiaochen Bo</strong>. I collaborate with <strong><a class=\"advisor-link\" href=\"https://tangresearch.com/\" target=\"_blank\" rel=\"noreferrer\">Prof. Xiyuan Tang</a></strong> on integrated circuit research. I also work with the <strong>Architecture Group at Alibaba DAMO Academy</strong>. During my Ph.D., I have gained hands-on experience in algorithm mapping, dataflow and architecture design, digital and analog circuit implementation, tape-out, and silicon testing.", body2: "My research covers <strong>AI chip architecture</strong>, <strong>3D-stacked near-memory architecture</strong>, <strong>mixed-signal CIM circuits</strong>, and <strong>AI-assisted chip design</strong>. I study how application structure, memory hierarchy, dataflow, and circuit choices shape the performance, energy, and area of real chips.", body3: "My work on neural network inference and combinatorial optimization includes workload modeling and dataflow mapping. I also study 3D DRAM memory systems and have worked on SRAM-CIM, eDRAM-CIM, and low-voltage mixed-signal computing circuits. I use post-silicon measurements to evaluate design choices. I am also building an AI agent platform for RTL design to explore how simulation, synthesis, and static timing analysis can guide power, performance, and area (PPA) optimization." },
    facts: { pipeline: "Algorithm mapping&nbsp;· architecture&nbsp;· dataflow optimization&nbsp;· digital / analog front-end and back-end&nbsp;· tape-out&nbsp;· testing", metrics: "First-author papers&nbsp;· first-author submissions&nbsp;· total papers", venues: "Selected publication venues", silicon: "Tape-outs led" },
    research: { title: "Research", summary: "Using chips as the medium to connect computation, memory, and design automation.", one: { title: "AI chip architecture", body: "Heterogeneous compute, memory hierarchy, and dataflow mapping for efficient AI inference, balancing bandwidth, capacity, and PPA." }, two: { title: "3D-stacked near-memory architecture", body: "3D-DRAM and near-memory systems that place high-bandwidth weight access beside compute, with design-space exploration across capacity and thermal limits." }, three: { title: "AI-assisted chip design", body: "AI for Chip Design across algorithm mapping, architecture, RTL, digital and analog front-end / back-end implementation, verification, PPA optimization, and silicon test." }, four: { title: "Mixed-signal CIM circuits", body: "SRAM-CIM, eDRAM-CIM, and low-voltage time-domain circuits, connecting dataflow, density, energy efficiency, and silicon validation." } },
    experience: { title: "Experience", summary: "Education and research experience in reverse chronological order.", alibaba: { title: "Alibaba · DAMO Academy · Computing Technology Group · Architecture", body: "Researching 3D-DRAM memory systems, building an Agent platform for the RTL design–simulation–synthesis–STA–optimization loop, and working on circuit-module PPA optimization." }, pku: { title: "Peking University · School of Integrated Circuits", body: "Ph.D. candidate in Integrated Circuit Science and Engineering, advised by Prof. Yuan Wang and Prof. Xiaochen Bo. I also collaborate with Prof. Xiyuan Tang. My research covers efficient AI and optimization chips, CIM circuits, and 3D-stacked architectures." }, scut: { title: "South China University of Technology · School of Electronic and Information Engineering", body: "B.Eng. in Information Engineering; top 3% of the major." } },
    publications: { title: "Publications", mentors: "Mentors and faculty collaborators", submissions: "<strong>Under review:</strong> 3 first-author manuscripts (2 at DAC, 1 at JSSC)." },
    honors: { title: "Honors", one: "Zhuoshengwei Enterprise Scholarship (top 3%)", two: "Peking University–Huatai Securities Technology Scholarship (top 6%)", three: "National Scholarship", four: "National Energy-Saving and Emission-Reduction Competition · First Prize (2/7)", five: "Shenzhen Institute of Artificial Intelligence and Robotics · Outstanding Summer Camp Participant", six: "National Mathematical Contest in Modeling · Second Prize", seven: "Guangdong Undergraduate Electronic Design Contest · Second Prize", eight: "South China University of Technology · University-Level First-Class Scholarship", nine: "South China University of Technology · Campus Top Ten Class Collective Leader", ten: "Mingwei First-Class Scholarship (top 1%)" },
    contact: { title: "Get in touch", body: "For conversations on AI chip architecture, 3D-stacked near-memory architecture, mixed-signal CIM circuits, and AI-assisted chip design, please get in touch." },
    common: { present: "present" },
    footer: { note: "AI chip architecture · 3D-stacked near-memory architecture · mixed-signal CIM circuits · AI-assisted chip design" }
  }
};

const getValue = (path, language) => path.split(".").reduce((value, key) => value?.[key], copy[language]);
const languageButtons = document.querySelectorAll("[data-set-lang]");
const menuToggle = document.querySelector("#menuToggle");
const siteNav = document.querySelector("#siteNav");
let lang = "en";

function renderLanguage() {
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.body.classList.toggle("en", lang === "en");
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = getValue(element.dataset.i18n, lang);
    if (value !== undefined) element.innerHTML = value;
  });
  languageButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.setLang === lang);
    button.setAttribute("aria-pressed", String(button.dataset.setLang === lang));
  });
  document.title = lang === "zh" ? "许柏城 | 北京大学" : "Bocheng Xu | Peking University";
  siteNav.setAttribute("aria-label", lang === "zh" ? "主导航" : "Primary navigation");
  syncMenuToggle();
  document.dispatchEvent(new CustomEvent("homepage:language-change", { detail: { lang } }));
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const lab = document.querySelector("#interactive-lab");
    const bounds = lab.getBoundingClientRect();
    lang = button.dataset.setLang;
    renderLanguage();
    if (bounds.top < innerHeight / 2 && bounds.bottom > innerHeight / 2) {
      window.scrollBy({ top: lab.getBoundingClientRect().top - bounds.top, behavior: "instant" });
    }
  });
});

function syncMenuToggle() {
  const open = siteNav.classList.contains("is-open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? (lang === "zh" ? "关闭导航" : "Close navigation") : (lang === "zh" ? "打开导航" : "Open navigation"));
}

menuToggle.addEventListener("click", () => {
  siteNav.classList.toggle("is-open");
  syncMenuToggle();
});

siteNav.addEventListener("click", () => {
  siteNav.classList.remove("is-open");
  syncMenuToggle();
});

document.querySelectorAll(".pending-link").forEach((link) => {
  link.addEventListener("click", (event) => event.preventDefault());
});

renderLanguage();
