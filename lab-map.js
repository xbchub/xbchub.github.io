const layers = {
  en: [
    ["Model", "Workload mapping", "From a tensor to a schedule", "Tiling determines how much of a layer fits on chip. A smaller tile saves local storage but may require more reads of the same weights.", "Tensor", "Tiles", "Schedule"],
    ["Dataflow", "Reuse & movement", "One fetch, several consumers", "Broadcasting an input tile lets several processing elements reuse it. Keeping partial sums local avoids extra trips to memory.", "Buffer", "Array", "Partial sums"],
    ["Architecture", "Memory hierarchy", "Place weights above the compute", "Mapping each weight tile to the banks above its core keeps traffic local. Uneven partitions can leave some channels idle while another core waits.", "DRAM", "Channels", "Logic"],
    ["CIM circuits", "Mixed-signal design", "Where does the sum form?", "SRAM and eDRAM store bits differently. In a current-mode array, selected cells contribute to a shared bitline before conversion. The read margin limits how many rows can contribute at once.", "Rows", "Bitlines", "ADC"],
    ["Digital & analog design", "Implementation", "Two routes to a physical design", "Standard cells are placed and routed under timing constraints. Analog layout also depends on device matching and symmetry. Extracted parasitics feed back into both checks.", "RTL", "Devices", "Layout"],
    ["Tape-out & silicon validation", "Test & analysis", "Where does silicon still work?", "A voltage and frequency sweep separates passing points from failures. Comparing that boundary with timing predictions helps identify which operating corner to investigate next.", "Die", "Test", "V–f sweep"]
  ],
  zh: [
    ["模型", "算法映射", "一层网络怎样分批执行？", "片上空间有限，一层网络往往要分块计算。分块越小，局部存储压力越低，同一份权重却可能需要多次读取。", "张量", "分块", "调度"],
    ["数据流", "数据复用与搬运", "读一次，供多个单元使用", "将一块输入广播给多个计算单元，可以减少重复读取。把部分和留在单元附近，还能省去中间结果的往返搬运。", "缓冲区", "计算阵列", "局部累加"],
    ["芯片架构", "存储层次", "把权重放到计算核上方", "每个核就近读取自己的权重分块，能减少跨核搬运。如果分块不均，部分通道会空闲，另一些核却还在等待数据。", "DRAM", "垂直通道", "逻辑层"],
    ["混合信号存算电路", "电路与存储介质", "累加发生在哪里？", "SRAM 和 eDRAM 保存数据的方式不同。以电流域计算为例，选中单元的电流先在阵列位线上汇合，再进行模数转换。读出裕量会限制同时开启的行数。", "选行", "位线累加", "ADC"],
    ["数字与模拟实现", "前后端工具链", "从两条路径走向版图", "数字后端在时序约束下完成标准单元的布局布线，模拟版图还要考虑器件匹配与对称性。两条路径都需要提取寄生参数，回到设计中复查。", "RTL", "器件", "版图"],
    ["流片、芯片测试与分析", "硅后验证", "芯片在哪些条件下能稳定工作？", "逐点改变电压和频率，测出通过与失效的边界。把边界与时序预测对照，判断哪些工作条件值得进一步排查。", "芯片", "测试", "电压与频率"]
  ]
};

function diagram(index, labels) {
  const teal = "#087e82", blue = "#3265ad", rust = "#be5d2f";
  let body = "";
  function rect(x,y,w,h,fill,delay) {
    const pulse = delay == null ? "" : `class="map-mark" style="animation-delay:${delay}s"`;
    body += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${pulse}/>`;
  }
  function wire(d, color = rust, delay = 0) {
    body += `<path d="${d}" class="map-net"/><path d="${d}" pathLength="100" class="map-pulse" stroke="${color}" style="animation-delay:${delay}s"/>`;
  }
  function matrix(x, y, cols, rows, size, color) {
    for (let r=0; r<rows; r++) for (let c=0; c<cols; c++) {
      rect(x+c*size,y+r*size,size-2,size-2,color(r,c), (r+c)*.1);
    }
  }
  function label(x, y, value) { body += `<text x="${x}" y="${y}">${value}</text>`; }
  const [a,b,c] = labels;
  if (index === 0) {
    matrix(13,50,8,8,13,(r,k)=>[teal,rust,blue,"#716c51"][2*(r>>2)+(k>>2)]);
    for (let n=0;n<4;n++) {
      const x=177+n%2*68,y=40+Math.floor(n/2)*68;
      const color=[teal,rust,blue,"#716c51"][n];
      wire(`M118 101 H148 V${y+26} H${x}`,color,n*.25);
      matrix(x,y,4,4,13,()=>color);
      rect(336,43+n*31,119,22,"#edf0ee");
      rect(336+12*n,43+n*31,72,22,color,.8+n*.25);
      wire(`M298 ${y+26} H316 V${54+n*31} H336`,color,.5+n*.25);
    }
    label(64,203,a); label(236,203,b); label(397,203,c);
  } else if (index === 1) {
    matrix(12,58,4,6,15,()=>blue);
    for(let r=0;r<4;r++) {
      const y=40+42*r;
      wire(`M74 102 H108 V${y} H384`,teal,r*.23);
      for(let k=0;k<4;k++) {
        const x=144+55*k;
        rect(x,y-15,39,30,"#d3e9e6");
        rect(x+5,y-10,19,20,teal,r*.23+k*.23);
        rect(x+27,y-10,7,20,blue,r*.23+k*.23+.3);
      }
      rect(384,y-12,66,24,rust,1+r*.23);
    }
    label(46,207,a);label(243,207,b);label(395,207,c);
  } else if (index === 2) {
    for(let k=0;k<4;k++) {
      const x=112+88*k;
      for(let r=0;r<3;r++) {
        rect(x,20+r*34,79,24,"#d7e9e6");
        for(let j=0;j<6;j++) rect(x+5+j*12,24+r*34,9,16,teal,(k+r)*.3);
      }
      rect(x,166,79,33,"#f3dcce");
      for(let j=0;j<5;j++)rect(x+6+j*14,172,11,21,rust,.3+k*.37);
      wire(`M${x+31} 166 V${32+k%3*34}`,rust,.31*k);
      wire(`M${x+48} ${32+k%3*34} V166`,blue,.31*k+1.2);
    }
    label(51,68,a);label(51,145,b);label(51,188,c);
  } else if (index === 3) {
    for(let r=0;r<5;r++) {
      const y=26+27*r;
      rect(18,y-7,45,14,blue,r*.18);
      wire(`M63 ${y} H450`,blue,r*.18);
    }
    for(let k=0;k<7;k++) {
      const x=102+51*k;
      wire(`M${x} 14 V162`,teal,k*.17);
      for(let r=0;r<5;r++)rect(x-8,18+27*r,16,16,(k+r)%3 ? teal : "#c5d1cf",r*.1+k*.18);
      rect(x-19,162,38,21,rust,1.2+k*.17);
    }
    label(41,207,a);label(240,207,b);label(421,207,c);
  } else if (index === 4) {
    label(42,55,a);label(42,157,b);
    for (let i=0;i<5;i++)rect(93,25+i*13,34+[26,64,42,58,5][i],6,blue,i*.16);
    for (let i=0;i<4;i++) {
      rect(92+25*i,134,19,29,i%2 ? rust : teal,i*.17);
      wire(`M${101+25*i} 134 V119 H201 V150 H275`,teal,i*.2);
    }
    wire("M203 51 H275",blue);
    for(let r=0;r<5;r++) for(let k=0;k<9;k++)rect(275+k*19,13+r*15,17,13,(r+k)%3 ? teal : blue,.3+k*.14);
    for(let r=0;r<2;r++) for(let k=0;k<8;k++)rect(275+k*21,113+r*34,19,29,Math.min(k,7-k)%2 ? teal : rust);
    wire("M283 59 H330 V34 H368 V67 H438",rust,.8);
    wire("M284 127 V104 H431 V127 M284 164 V184 H431 V164",blue,.9);
    label(360,207,c);
  } else {
    rect(22,66,94,94,"#284f59");matrix(30,74,6,6,13,()=>"#9cddd3");
    for(let i=0;i<8;i++) {
      rect(12,70+11*i,10,5,rust);rect(116,70+11*i,10,5,rust);
      wire(`M126 ${72+11*i} H148 V${57+12*i} H182`,blue,i*.12);
    }
    rect(182,41,80,127,"#dce9f0");
    for(let i=0;i<4;i++)wire(`M189 ${70+i*27} h12 v-12 h19 v12 h15 v-12 h19`,teal,.16*i);
    wire("M262 102 H294",rust,.8);
    matrix(298,36,10,9,16,(r,k)=>k+1.1*r>=8 ? teal : rust);
    label(68,206,a);label(222,206,b);label(379,206,c);
  }
  return `<svg viewBox="0 0 470 224" aria-hidden="true">${body}</svg>`;
}

export function mount(host, lang) {
  let selected = 2;
  const pyramid = document.createElement("div");
  pyramid.className = "map-pyramid";
  const detail = document.createElement("div");
  detail.className = "map-detail";
  detail.setAttribute("aria-live","polite");
  host.append(pyramid, detail);
  const buttons = layers[lang].map((_,i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "map-tier";
    button.style.setProperty("--row",i);
    button.append(document.createElement("span"));
    button.addEventListener("click", () => { selected = i; render(); });
    pyramid.append(button);
    return button;
  });
  function render() {
    buttons.forEach((button,i)=>{
      button.firstChild.textContent = layers[lang][i][0];
      button.setAttribute("aria-pressed", String(i===selected));
    });
    const [,tag,title,body,...labels] = layers[lang][selected];
    detail.innerHTML = `<p class="map-kicker">0${selected+1} / ${tag}</p><h4>${title}</h4><div class="map-figure">${diagram(selected,labels)}</div><p>${body}</p>`;
  }
  render();
  return {
    setLanguage(value) { lang=value; render(); },
    setActive(on) { host.style.setProperty("--map-state", on ? "running" : "paused"); }
  };
}
