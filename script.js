const copy = {
  zh: {
    nav: { about: "关于", research: "研究", experience: "经历", publications: "论文" },
    profile: { name: "许柏城", native: "Bocheng Xu", role: "北京大学集成电路学院<br>博士研究生 · 2027 届", location: "北京，中国", topicsLabel: "研究关键词" },
    links: { resume: "简历 <small>（PDF 待补）</small>" },
    sections: { about: "ABOUT", research: "RESEARCH", experience: "EXPERIENCE", publications: "PUBLICATIONS", honors: "HONORS", contact: "CONTACT" },
    about: { title: "高效计算芯片设计", lede: "我的研究关注计算过程中的数据搬运、存储组织和电路实现，覆盖 <span class=\"term\">AI 芯片架构</span>、<span class=\"term\">3D 堆叠存储</span>、<span class=\"term\">存算一体</span> 和 <span class=\"term\">AI 辅助芯片设计</span>。", body1: "我目前在北京大学集成电路学院攻读集成电路科学与工程博士学位，同时在阿里巴巴达摩院计算技术组架构部开展研究。博士期间，我围绕组合优化和神经网络推理任务，参与从算法映射、数据流和架构设计，到数字/模拟电路实现、芯片流片与测试的完整流程。", body2: "目前的工作延伸到 3D-DRAM 访存系统和 Agent for RTL / EDA 优化流程。我的目标是把应用需求、存储层次、架构选择和芯片实现放在同一个设计闭环里分析。" },
    facts: { tapeout: "主导 22/28 nm 芯片流片", first: "第一作者成果", journal: "IEEE Journal of Solid-State Circuits 等" },
    research: { title: "研究方向", summary: "以芯片为载体，研究计算、存储和设计自动化之间的协同。", one: { title: "<span class=\"term\">AI 芯片架构</span> 与 <span class=\"term\">3D 堆叠存储</span>", body: "研究 3D-DRAM / 近存计算架构、数据流映射和设计空间探索，分析容量、带宽、缓存和 PPA 之间的约束。" }, two: { title: "<span class=\"term\">AI 辅助芯片设计</span>", body: "探索 Agent 与 EDA 工具的闭环协作，覆盖 RTL、仿真、综合、STA 和 PPA 反馈，形成可验证的优化流程。" }, three: { title: "<span class=\"term\">存算一体</span> 与混合信号芯片", body: "设计 SRAM-CIM、eDRAM-CIM 与低压时间域计算电路，关注数据流、存储密度、能效和芯片测试。" } },
    experience: { title: "经历", summary: "教育和研究经历按时间倒序排列。", alibaba: { title: "阿里巴巴 · 达摩院 · 计算技术组 · 架构部", body: "研究 3D-DRAM 访存系统，搭建面向 RTL 的设计—仿真—综合—STA—再优化 Agent 平台，并参与电路模块设计与 PPA 优化。" }, pku: { title: "北京大学 · 集成电路学院", body: "集成电路科学与工程博士研究生。研究高效 AI / 组合优化芯片设计、存算一体电路和 3D 堆叠架构。" }, scut: { title: "华南理工大学 · 电子与信息学院", body: "信息工程本科，专业排名前 3%。" } },
    publications: { title: "论文成果", summary: "正式发表或已确认公开的成果。未列入双盲在投和修回稿。" },
    roles: { first: "第一作者", coFirst: "共同第一作者", second: "第二作者", third: "第三作者", fourth: "第四作者", sixth: "第六作者" },
    honors: { title: "荣誉", one: "华泰证券科技类奖学金（前 6%）", two: "国家奖学金", three: "全国大学生节能减排科技竞赛一等奖", four: "全国大学生数学建模竞赛二等奖", five: "广东省大学生电子设计竞赛二等奖", six: "北京大学三好学生" },
    contact: { title: "欢迎交流", body: "关于 AI 芯片架构、存算一体电路、3D 堆叠存储和 AI 辅助芯片设计的交流，欢迎联系。" },
    common: { present: "至今" },
    footer: { note: "AI 芯片架构 · 3D 堆叠存储 · 存算一体" }
  },
  en: {
    nav: { about: "About", research: "Research", experience: "Experience", publications: "Publications" },
    profile: { name: "Bocheng Xu", native: "许柏城", role: "School of Integrated Circuits<br>Ph.D. candidate · Class of 2027", location: "Beijing, China", topicsLabel: "Research focus" },
    links: { resume: "Resume <small>(PDF pending)</small>" },
    sections: { about: "ABOUT", research: "RESEARCH", experience: "EXPERIENCE", publications: "PUBLICATIONS", honors: "HONORS", contact: "CONTACT" },
    about: { title: "Efficient computing chip design", lede: "My research connects data movement, memory organization, and circuit implementation across <span class=\"term\">AI chip architecture</span>, <span class=\"term\">3D-stacked memory</span>, <span class=\"term\">compute-in-memory</span>, and <span class=\"term\">AI-assisted chip design</span>.", body1: "I am a Ph.D. candidate in Integrated Circuit Science and Engineering at Peking University, and currently work with the Architecture Group at Alibaba DAMO Academy. My doctoral work spans the full path from algorithm mapping, dataflow, and architecture design to digital / analog implementation, tape-out, and silicon testing.", body2: "My current work extends to 3D-DRAM memory systems and Agent for RTL / EDA optimization. I study application needs, memory hierarchy, architecture choices, and chip implementation as one design loop." },
    facts: { tapeout: "22/28 nm tape-outs led", first: "First-author works", journal: "IEEE Journal of Solid-State Circuits and more" },
    research: { title: "Research", summary: "Using chips as the medium to connect computation, memory, and design automation.", one: { title: "<span class=\"term\">AI chip architecture</span> &amp; <span class=\"term\">3D-stacked memory</span>", body: "3D-DRAM and near-memory architectures, dataflow mapping, and design-space exploration, balancing capacity, bandwidth, caching, and PPA." }, two: { title: "<span class=\"term\">AI-assisted chip design</span>", body: "Closed-loop collaboration between agents and EDA tools across RTL, simulation, synthesis, STA, and PPA feedback." }, three: { title: "<span class=\"term\">Compute-in-memory</span> &amp; mixed-signal chips", body: "SRAM-CIM, eDRAM-CIM, and low-voltage time-domain circuits, connecting dataflow, density, energy efficiency, and silicon validation." } },
    experience: { title: "Experience", summary: "Education and research experience in reverse chronological order.", alibaba: { title: "Alibaba · DAMO Academy · Computing Technology Group · Architecture", body: "Researching 3D-DRAM memory systems, building an Agent platform for the RTL design–simulation–synthesis–STA–optimization loop, and working on circuit-module PPA optimization." }, pku: { title: "Peking University · School of Integrated Circuits", body: "Ph.D. candidate in Integrated Circuit Science and Engineering, working on efficient AI / combinatorial-optimization chips, CIM circuits, and 3D-stacked architectures." }, scut: { title: "South China University of Technology · School of Electronic and Information Engineering", body: "B.Eng. in Information Engineering; top 3% of the major." } },
    publications: { title: "Publications", summary: "Publicly available or confirmed work. Double-blind submissions and revision manuscripts are not listed." },
    roles: { first: "First author", coFirst: "Co-first author", second: "Second author", third: "Third author", fourth: "Fourth author", sixth: "Sixth author" },
    honors: { title: "Honors", one: "Huatai Securities Technology Scholarship (top 6%)", two: "National Scholarship", three: "National Energy-Saving and Emission-Reduction Competition · First Prize", four: "National Mathematical Contest in Modeling · Second Prize", five: "Guangdong Undergraduate Electronic Design Contest · Second Prize", six: "Peking University Outstanding Student" },
    contact: { title: "Get in touch", body: "For conversations on AI chip architecture, compute-in-memory, 3D-stacked memory, and AI-assisted chip design, please get in touch." },
    common: { present: "present" },
    footer: { note: "AI chip architecture · 3D-stacked memory · compute-in-memory" }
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
  });
  document.title = lang === "zh" ? "许柏城 | Bocheng Xu" : "Bocheng Xu | AI Chip Architecture";
  languageButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.setLang === lang));
  });
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    lang = button.dataset.setLang;
    renderLanguage();
  });
});

menuToggle.addEventListener("click", () => {
  const open = siteNav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? (lang === "zh" ? "关闭导航" : "Close navigation") : (lang === "zh" ? "打开导航" : "Open navigation"));
});

siteNav.addEventListener("click", () => {
  siteNav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
});

document.querySelectorAll(".pending-link").forEach((link) => {
  link.addEventListener("click", (event) => event.preventDefault());
});

renderLanguage();
