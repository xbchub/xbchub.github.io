const layers = {
  en: [
    ["Model & workload", "LLM inference · Prefill and decode", "What changes after the first token?",
      "Prefill processes the prompt in parallel. During decode, each sequence advances one token at a time. Attention reads the growing KV cache, while the feed-forward network (FFN) transforms each token independently.",
      "As concurrency rises, compare time to first token (TTFT), inter-token latency (ITL) and total tokens per second (TPS).",
      "Longer contexts increase attention’s KV traffic. FFN cost depends on matrix size and how many tokens reuse each weight."],
    ["Chip architecture", "Compute and integration", "Where should the weights live?",
      "A GPU or NPU can share memory with a custom ASIC. Near-memory computing (NMC) shortens the path to the weights. Compute-in-memory (CIM) moves part of the multiply into the array. Chiplets can sit side by side or stack vertically.",
      "Batching decode requests lets users share weight reads, but each sequence needs its own KV cache.",
      "Keep weights local. Can the links move activations and partial sums across dies before the next tile starts?"],
    ["Dataflow", "Heterogeneous SoC · NoC", "Which tiles can stay on chip?",
      "Fuse a matrix multiply with its activation so the intermediate tile stays in local SRAM. While the NPU computes one tile, the DMA fetches the next. A shared NoC link can delay both transfers.",
      "Compare the time saved on writeback with the cost of reconfiguring a compute block or rerouting a tile.",
      "Check that each input arrives after its weights are loaded. A late tile leaves an array idle, even with enough peak bandwidth."],
    ["Mixed-signal CIM circuits", "Matrix multiplication · SRAM / eDRAM", "How much work fits in one array?",
      "A larger array can sum more products at once, but small matrices may leave rows idle. SRAM holds weights while powered; eDRAM needs refresh slots. Both affect the usable compute schedule.",
      "When are weights ready, and how often can they be reused? Bit-serial inputs take more cycles; parallel inputs need more wires.",
      "Check capacitor matching and ADC precision after layout. Compare their area and energy with a digital adder tree at the same precision."],
    ["Implementation & silicon validation", "Simulation · layout · tape-out · test", "Does the silicon match the prediction?",
      "Simulate across process, voltage and temperature corners. After place and route, extract parasitics and check timing and read margins again before tape-out.",
      "If a column fails at low voltage, compare its measured offset with simulated mismatch and the extracted bitline load.",
      "Sweep voltage and clock rate on the chip. Feed the measured limits back into throughput and energy estimates for the workload."]
  ],
  zh: [
    ["模型与工作负载", "大模型推理 · Prefill 与 Decode", "首个 token 生成前后，瓶颈有何变化？",
      "Prefill 并行处理输入序列。进入 Decode 后，每条序列每步生成一个 token。Attention 读取不断增长的 KV 缓存，前馈网络（FFN）则对每个 token 独立做变换。",
      "在不同并发用户数下，比较首个 token 的等待时间（TTFT）、相邻 token 的输出间隔（ITL）和系统每秒输出的 token 数（TPS）。",
      "上下文越长，Attention 读取的 KV 越多。FFN 的计算量取决于矩阵规模，多个 token 复用权重可以摊薄访存开销。"],
    ["芯片架构", "计算组织与封装互连", "权重放在哪里，离计算单元有多远？",
      "GPU 或 NPU 可以和专用 ASIC 共享存储。近存计算（NMC）缩短权重传输路径，存内计算（CIM）把部分乘加移入阵列。采用 Chiplet 时，还要决定裸片是并排放置还是垂直堆叠。",
      "Prefill 时，多个 token 可以复用同一组权重。合批处理多路 Decode 也能提高复用率，但每个用户都要占用一份 KV 缓存。",
      "让计算分块就近读取权重，再看跨裸片传输的激活值和部分和，能否在下一块计算开始前送达。"],
    ["数据流", "异构 SoC · 片上网络 NoC", "哪些中间结果可以留在片上？",
      "把矩阵乘法和激活层融合，中间结果就能留在本地 SRAM。NPU 计算当前分块时，DMA 可以预取下一块。若两次传输争用同一条 NoC 链路，预取就可能来不及。",
      "融合省下的写回时间，能否抵消模块重构和跨核搬运的开销？这决定了哪些算子适合放在一起。",
      "排布每个分块的到达时刻，让输入赶上已装载的权重。即便峰值带宽足够，到数太晚也会让阵列空等。"],
    ["混合信号存内计算电路", "矩阵乘法 · SRAM / eDRAM", "一次让多少行同时参与计算？",
      "大阵列可以一次累加更多乘积，但映射小矩阵时可能空出一批行。SRAM 在供电时保持权重，eDRAM 则要给刷新留出时间，两者能用于计算的周期不同。",
      "权重何时装好，能复用几次？输入按位串行送入要多花几个周期，并行送入则要增加布线。",
      "从版图核对电容匹配和 ADC 精度，再按相同的计算精度，比较模拟读出与数字加法树的面积和能耗。"],
    ["实现与硅后验证", "仿真 · 后端版图 · 流片 · 测试", "实测结果和仿真差在哪里？",
      "先在不同工艺角、电压和温度下仿真。布局布线后提取寄生参数，流片前再次核对时序和读出裕量。",
      "如果某列在低电压下出错，就把实测偏移与失配仿真、版图提取的位线负载对照，定位误差来源。",
      "在芯片上扫描电压和时钟频率，找出可靠工作范围，再用实测边界重新估算负载的吞吐和能耗。"]
  ]
};

function diagram(index, lang) {
  const teal = "#087e82", blue = "#3265ad", rust = "#be5d2f", ink = "#34484d";
  const zh = lang === "zh";
  let body = "";
  function rect(x,y,w,h,fill,delay=0,rx=3) {
    body += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" class="map-mark" style="animation-delay:${delay}s"/>`;
  }
  function wire(d,color=rust,delay=0) {
    body += `<path d="${d}" class="map-net"/><path d="${d}" pathLength="100" class="map-pulse" stroke="${color}" style="animation-delay:${delay}s"/>`;
  }
  function text(x,y,value,size=13,anchor="middle",color=ink) {
    body += `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" fill="${color}">${value}</text>`;
  }
  function box(x,y,w,title,color=teal,delay=0) {
    rect(x,y,w,30,color===teal ? "#d4ebe7" : color===blue ? "#dce7f6" : "#f7e2d2",delay);
    text(x+w/2,y+20,title,15,"middle",color);
  }
  if (index === 0) {
    box(10,10,64,"Norm"); box(100,10,108,"Attention",blue,.2);
    box(238,10,64,"Norm",teal,.6); box(328,10,64,"FFN",rust,.8);
    wire("M74 25H100M208 25H238M302 25H328M392 25H417",teal,.1);
    wire("M16 40V53H223V25M244 40V53H405V25",rust,.3);
    wire("M154 40V70H171",blue,.4);
    text(220,75,"KV cache",15,"middle",blue);
    const prefix = zh ? "预填充" : "Prefill", step = zh ? "解码" : "Decode";
    text(9,108,prefix,16,"start",teal); text(9,148,step,16,"start",rust);
    for (let i=0;i<10;i++) {
      rect(100+25*i,90,20,22,"#4aa99e",.1*i);
      rect(100+25*i,130,20,22,"#73a2d6",.85+.08*i);
    }
    wire("M269 70H356V141H377",blue,1.2);
    rect(377,130,37,22,"#f2ab74",1.55); text(395,147,"+1",16);
  } else if (index === 1) {
    ["GPU","NPU","ASIC","NMC","CIM"].forEach((v,i) => {
      const x = 7+i*84;
      box(x,8,74,v,i<3 ? blue : teal,i*.13);
      wire(`M${x+37} 38V52`,teal,i*.1);
    });
    wire("M44 52H380",teal,.4);
    ["2.5D","3D","3.5D"].forEach((v,i) => {
      const x = 9+i*140;
      wire(`M${x+61} 52V68`,blue,.7);
      rect(x,121,122,8,"#80979a");
      if (i !== 1) {
        rect(x+4,95,49,23,blue,.45); rect(x+69,95,49,23,teal,.6);
        wire(`M${x+29} 115V124H${x+93}V115`,rust,.9);
      }
      if (i !== 0) {
        const a = i === 1 ? x+31 : x+69, w = i === 1 ? 60 : 49;
        if (i === 1) rect(a,95,w,23,blue,.5);
        for (let k=0;k<2;k++) rect(a,69+k*13,w,10,k ? teal : "#68b7ac",.72+k*.16);
        for (let j=1;j<=3;j++) wire(`M${a+w*j/4} 73V113`,rust,.8+j*.14);
      }
      text(x+61,152,v,16);
    });
  } else if (index === 2) {
    box(5,12,65,"DRAM",blue); box(108,12,62,"DMA",blue,.2);
    box(208,12,71,"SRAM",teal,.4); box(336,12,82,"NPU",rust,.6);
    wire("M70 27H108M170 27H208M279 27H336",blue);
    wire("M377 42V58H245V42",teal,.6); text(308,75,"NoC",15);
    text(5,105,zh ? "预取" : "Fetch",15,"start",blue); text(5,143,zh ? "计算" : "Compute",15,"start",teal);
    for (let i=0;i<3;i++) {
      const x=84+i*84;
      box(x,85,78,`T${i}`,blue,i*.55);
      box(x+84,123,78,`T${i}`,teal,.55+i*.55);
      wire(`M${x+76} 114l10 11`,rust,i*.55+.32);
    }
  } else if (index === 3) {
    text(29,19,zh ? "输入" : "Input",15,"middle",blue);
    text(157,19,zh ? "权重阵列" : "Weights",15,"middle",teal);
    for(let r=0;r<5;r++) {
      const y = 27 + 25*r;
      rect(12,y+3,32,14,blue,r*.18);
      for(let c=0;c<6;c++) rect(67+c*31,y,26,20,(r+c)%3 ? "#add7ce" : "#edd0ba",(r+c)*.11);
      wire(`M44 ${y+10}H244`,blue,r*.18);
    }
    for(let c=0;c<6;c++) wire(`M${80+c*31} 29V151`,teal,.5+c*.12);
    wire("M80 151H269V42H286M269 129H286",rust,1);
    box(286,27,128,"C + ADC",rust,1.4); box(286,114,128,zh ? "数字加法树" : "Adder tree",blue,1.4);
    text(350,90,zh ? "模拟 / 数字" : "Analog / digital",14);
  } else {
    const titles = zh ? ["仿真","版图","流片","测试"] : ["Simulate","Layout","Fab","Test"];
    titles.forEach((v,i) => {
      const x = 7+107*i;
      box(x,9,89,v,i===3 ? rust : teal,i*.33);
      if (i<3) wire(`M${x+89} 24h18`,blue,i*.25);
    });
    text(8,86,zh ? "版图后仿" : "Post-layout",15,"start",blue);
    text(8,136,zh ? "测试波形" : "Test trace",15,"start",rust);
    wire("M126 95H184V67H293V95H415",blue,.7);
    wire("M126 145H223V117H332V145H415",rust,1.1);
    body += `<path d="M184 57V155M223 57V155" stroke="${ink}" stroke-dasharray="3 4" opacity=".6"/>`;
    text(204,108,"Δt",16);
  }
  return `<svg viewBox="0 0 424 164" role="img" aria-label="${layers[lang][index][1]}">${body}</svg>`;
}

export function mount(host, lang) {
  let selected = 0;
  const navigator = document.createElement("div");
  navigator.className = "map-navigator";
  const hint = document.createElement("p");
  hint.className = "map-hint";
  const pyramid = document.createElement("div");
  pyramid.className = "map-pyramid";
  const detail = document.createElement("div");
  detail.className = "map-detail";
  detail.setAttribute("aria-live", "polite");
  navigator.append(hint, pyramid);
  host.append(navigator, detail);
  const buttons = layers[lang].map((_, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "map-tier";
    button.style.setProperty("--row", i);
    button.append(document.createElement("span"));
    button.addEventListener("click", () => { selected = i; render(); });
    pyramid.append(button);
    return button;
  });
  function render() {
    hint.textContent = lang === "zh" ? "点击任意层级，查看对应的研究路径。" : "Select a layer to inspect its role in the research path.";
    buttons.forEach((button, i) => {
      const name = layers[lang][i][0];
      button.firstChild.textContent = name;
      button.setAttribute("aria-label", `${name}${lang === "zh" ? "：查看该层" : ": view layer"}`);
      button.title = name;
      button.setAttribute("aria-pressed", String(i === selected));
    });
    const [, tag, title, body, up, down] = layers[lang][selected];
    const zh = lang === "zh";
    const upLabel = zh ? ["向上 · 推理体验","向上 · 模型与负载","向上 · 芯片架构","向上 · 数据流","向上 · 电路"][selected] : ["↑ SERVING METRICS","↑ WORKLOAD","↑ ARCHITECTURE","↑ DATAFLOW","↑ CIRCUITS"][selected];
    const downLabel = zh ? ["向下 · 芯片架构","向下 · 数据流","向下 · 电路","向下 · 版图实现","向下 · 芯片测试"][selected] : ["↓ ARCHITECTURE","↓ DATAFLOW","↓ CIRCUITS","↓ LAYOUT","↓ SILICON TEST"][selected];
    detail.innerHTML = `<p class="map-kicker">0${selected + 1} / ${tag}</p><h4>${title}</h4><div class="map-figure">${diagram(selected, lang)}</div><p class="map-summary">${body}</p><div class="map-tradeoffs"><p><span>${upLabel}</span>${up}</p><p><span>${downLabel}</span>${down}</p></div>`;
  }
  render();
  return {
    setLanguage(value) { lang = value; render(); },
    setActive(on) { host.style.setProperty("--map-state", on ? "running" : "paused"); }
  };
}
