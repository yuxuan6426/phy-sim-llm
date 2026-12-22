window.COURSE = {
  "name": "Young · Double slit",
  "home": "https://yslit.yuxuan.wiki/",
  "repo": "https://github.com/yuxuan6426/phy-sim-llm",
  "runtime": "Node.js 22+",
  "first": "fringes",
  "drill": false,
  "docs": [
    "https://github.com/yuxuan6426/phy-sim-llm/blob/master/docs/agent.md",
    "https://github.com/yuxuan6426/phy-sim-llm/blob/master/docs/agent.en.md"
  ],
  "maintain": "https://github.com/yuxuan6426/phy-sim-llm/blob/master/MAINTENANCE.md",
  "title": [
    "从波长推算条纹间距",
    "Predict the fringe spacing"
  ],
  "kicker": [
    "双缝干涉   /   波动光学",
    "Double slit   /   Wave optics"
  ],
  "lead": [
    "波长 550 nm，双缝中心相距 5 000 nm。先算出相邻理想亮纹的间隔，再用衍射包络解释真实峰位的偏移。",
    "Start with a wavelength of 550 nm and slits 5,000 nm apart. Compare the ideal order spacing with the peaks under a diffraction envelope."
  ],
  "heading": [
    "从课堂现象追到实验记录",
    "Trace an observation to its source"
  ],
  "search": [
    "用公式、显示缩放、冻结需求或引用查找依据。",
    "Find the equation, screen mapping, frozen inputs or citation."
  ],
  "placeholder": [
    "试试 缝距、缩放、引用",
    "Try spacing, zoom or citation"
  ],
  "sourceTitle": [
    "课堂版本与独立实验",
    "Classroom and experimental versions"
  ],
  "source": [
    "课堂程序在根目录 index.html，保留 0.9.1 版。research/batch-a2 保存三次独立重建记录，引用时请同时注明程序来源与实际提交。",
    "The root index.html is the 0.9.1 classroom program. research/batch-a2 records three independent trials. Identify the program and exact commit you used."
  ],
  "rights": [
    "软件按 MIT 许可提供。用于课件、论文或报告时请引用缪雨轩等《基于LLM的大学物理可视化仿真平台开发》，《物理通报》2026(8)，31–36 页，并注明实际程序版本。",
    "MIT software. Cite Miao et al., 基于LLM的大学物理可视化仿真平台开发, 物理通报 2026(8), pp. 31–36, and the version used."
  ],
  "limits": [
    "采用单色远场模型，η 是归一化角坐标。缩放只影响像素映射。完整复现实验需要另行配置模型并核对费用。",
    "The model assumes monochromatic light in the far field. η is an angular coordinate. Zoom changes only the pixel mapping. Full model trials require separate setup and pricing checks."
  ],
  "assets": [
    [
      "agent.json",
      "./agent.json"
    ],
    [
      "llms.txt",
      "./llms.txt"
    ],
    [
      "llms-full.txt",
      "./llms-full.txt"
    ],
    [
      "AGENTS.md",
      "https://github.com/yuxuan6426/phy-sim-llm/blob/master/AGENTS.md"
    ]
  ],
  "guard": [
    "保留研究原件，仅读取本地资料。引用论文和实际提交，不发起模型请求。",
    "Keep original records intact. Work offline, cite the paper and the actual commit, and leave model calls disabled."
  ]
};
// Same normalized angular coordinate as the offline classroom HTML.
function demo(el,c,t,pair,add){
 el.replaceChildren();
 const gaps=[2500,5000,7500];
 let gap=Number(el.dataset.gap||5000);
 add(el,"div","a = 1 000 nm · −0.45 ≤ η ≤ 0.45","caption");
 add(el,"h3",t("改变波长，看条纹怎样移动","Change the wavelength and watch the fringes move"));
 const scene=add(el,"div","","scene"), ns="http://www.w3.org/2000/svg";
 const svg=document.createElementNS(ns,"svg");
 svg.setAttribute("viewBox","0 0 340 148");
 svg.setAttribute("aria-hidden","true");scene.append(svg);
 function mark(tag,attrs,label){
   const node=document.createElementNS(ns,tag);
   for(const [key,val] of Object.entries(attrs))node.setAttribute(key,val);
   if(label)node.textContent=label;
   svg.append(node);return node;
 }
 const label=add(el,"label","");label.htmlFor="nm";
 const input=add(el,"input","");input.id="nm";
 input.type="range";input.min=380;input.max=750;input.step=1;
 input.value=el.dataset.nm||"550";
 const choices=add(el,"div","","methods");
 const buttons=gaps.map(value=>{
   const button=add(choices,"button","d "+value);
   button.onclick=()=>{gap=value;draw()};return button;
 });
 const value=add(el,"output","","reading");
 value.setAttribute("aria-live","polite");
 add(el,"p",t("橙线为相对光强，虚线为单缝包络。Δη 表示理想干涉级次的间隔。横轴固定，缝距 d 以 nm 计。","Orange shows intensity. The dashed line shows the diffraction envelope. Δη is the ideal order spacing. The axis stays fixed. Slit separation d is in nm."));
 const jump=add(el,"a",t("查看强度计算 ↓","Trace the calculation ↓"),"plain");
 jump.href="#find";jump.onclick=()=>{const f=document.getElementById("lookup");f.value="fringes";f.dispatchEvent(new Event("input"))};
 function draw(){
   const nm=Number(input.value);
   el.dataset.gap=gap;el.dataset.nm=nm;
   label.textContent=t("波长 ","Wavelength ")+"λ = "+nm+" nm";
   buttons.forEach((b,i)=>b.setAttribute("aria-pressed",String(gaps[i]===gap)));
   const spacing=nm/gap;
   value.textContent="Δη = "+spacing.toFixed(4)+"    ·    I(0) = 1";
   svg.replaceChildren();
   mark("path",{d:"M10 118H330M170 12V118",stroke:"currentColor","stroke-width":1,opacity:.55});
   const a=[],b=[];
   for(let i=0;i<=640;i++){
     const eta=(i-320)*.9/640, angle=Math.PI*1000*eta/nm;
     const envelope=angle===0?1:(Math.sin(angle)/angle)**2;
     const intensity=envelope*Math.cos(Math.PI*gap*eta/nm)**2;
     const next=i?"L":"M",left=i/2+10;
     a.push(next+left+" "+(118-100*envelope).toFixed(3));
     b.push(next+left+" "+(118-100*intensity).toFixed(3));
   }
   mark("path",{d:a.join(""),fill:"none",stroke:"currentColor","stroke-width":1.5,"stroke-dasharray":"4 4"});
   mark("path",{d:b.join(""),fill:"none",stroke:"var(--mark)","stroke-width":2});
   for(const [x,name,align] of [[10,"−0.45","start"],[170,"η = 0","middle"],[330,"0.45","end"]]){
     mark("text",{x,y:139,fill:"currentColor","text-anchor":align},name);
   }
 }
 input.addEventListener("input",draw);
 draw();
}
