"use strict";
const navText={zh:{switch:"EN",theme:"深色",light:"浅色"},en:{switch:"中文",theme:"Dark",light:"Light"}};
const c=window.COURSE, all=window.ENTRIES;
const $=id=>document.getElementById(id);
const loc=new URL(location.href);
let en=loc.searchParams.get("lang")==="en", dark=loc.searchParams.has("theme")?loc.searchParams.get("theme")==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
const t=(zh,eng)=>en?eng:zh, pair=a=>a[Number(en)];
const msg=(id,text)=>$(id).textContent=text;
const add=(parent,tag,text,cls)=>{
 const el=document.createElement(tag);
 el.textContent=text;
 if(cls)el.className=cls;
 parent.appendChild(el);
 return el;
};
const toggle=(button,yes)=>button.setAttribute("aria-pressed",String(yes));
const norm=s=>s.normalize("NFKC").toLowerCase().replace(/[\s·–—-]/gu,"");
let selected=all.find(x=>x.id===loc.searchParams.get("id"))||all.find(x=>x.id===c.first)||all[0],mode="question";
function sync(){
 loc.searchParams.set("lang",en?"en":"zh");
 loc.searchParams.set("theme",dark?"dark":"light");
 if(selected)loc.searchParams.set("id",selected.id);
 else loc.searchParams.delete("id");
 loc.hash=location.hash;
 if(location.protocol!=="file:")history.replaceState(null,"",loc);
}
function link(el,url,label){
 el.href=url;el.textContent=label;
}
function prompt(item,cmd){
 const intent=c.drill?(mode==="question"?
 t("只返回题面、题图路径、题号和题源。保留原条件，等我作答后再给提示或解答。","Return only the problem, figure paths, ID and source. Preserve the given conditions. Wait for my attempt before giving hints or solutions."):
 t("只解释选定的"+pair(c.views[mode])+"，标明题源及 answer.origin。","Explain only the requested view ("+pair(c.views[mode])+"). Cite the source and answer.origin.")):
 pair(item.request);
 return t("使用 "+c.repo+" 的本地副本。先读 AGENTS.md，保留已有改动。在仓库根目录运行 "+cmd+"。"+intent+"附上实测命令和出处。"+c.guard[0]+" 执行失败就报告原因。",
 "Use a local checkout of "+c.repo+". Read AGENTS.md and preserve existing changes. From the root run "+cmd+". "+intent+" Cite the command and sources. "+c.guard[1]+" Report any failure.");
}
function pick(){
 msg("confirmation","");
 const panel=$("selection"), methods=$("methods");
 panel.replaceChildren();methods.replaceChildren();
 const none=!selected;
 for(const id of ["copy","prompt-copy"])$(id).disabled=none;
 $("visit").hidden=none;
 if(none){
  add(panel,"b",t("没有找到匹配内容","No matching results"));
  msg("note",t("试试更短的关键词，或清除搜索框。","Shorten or clear the search term."));
  msg("example","—");msg("prompt","—");return;
 }
 const x=selected;
 add(panel,"span",x.id,"tag");
 add(panel,"b",t(x.title,x.en));
 add(panel,"p",c.drill?x.source.section+" · "+x.source.page:pair(x.evidence));
 if(c.drill){
  for(const view of ["question",...x.methods]){
   const b=add(methods,"button",pair(c.views[view]));
   toggle(b,view===mode);
   b.onclick=()=>{mode=view;pick();methods.querySelector('[aria-pressed="true"]').focus({preventScroll:true})};
  }
 }
 const cmd=c.drill?"node cli.mjs show "+x.id+(mode==="question"?"":" "+mode):x.command;
 const note=c.drill?(mode==="question"?t("先独立作答。此命令只取题面和出处。","Try it first. This command retrieves the prompt and source only."):t("这条命令包含所选解答。","This command includes the selected answer.")):pair(x.expected);
 msg("note",note);
 link($("visit"),c.drill?"../?q="+encodeURIComponent(x.id):x.url,c.drill?t("打开练习题 ↗","Open exercise ↗"):t("查看源文件 ↗","Inspect source ↗"));
 msg("example",cmd);msg("prompt",prompt(x,cmd));
}
function find(reset){
 const terms=$("lookup").value.trim().split(/\s+/u).map(norm).filter(Boolean);
 const matches=all.filter(x=>{
  const text=norm([x.id,x.title,x.en,...(x.tags||[]),x.chapter,x.source?.section,x.path].join("|"));
  return terms.every(k=>text.includes(k));
 });
 const exact=matches.find(x=>x.id.toLowerCase()===$("lookup").value.trim().toLowerCase());
 if(exact)selected=exact;
 else if(reset||!matches.includes(selected))selected=matches[0];
 if(reset)mode="question";
 msg("hits",matches.length+" / "+all.length);
 const block=$("items");
 block.replaceChildren();
 for(const x of matches){
  const b=add(block,"button","");
  add(b,"span",x.id,"tag");add(b,"span",t(x.title,x.en));
  toggle(b,x===selected);
  b.onclick=()=>{
   selected=x;mode="question";
   for(const other of block.children)toggle(other,other===b);
   pick();sync();
  };
 }
 const chosen=block.querySelector('[aria-pressed="true"]');
 if(chosen)block.scrollTop=Math.max(0,chosen.offsetTop-block.firstElementChild.offsetTop-50);
 pick();
}
const slitWidth=1000;
function youngAt(eta,d,lambda){
 const phase=Math.PI*slitWidth*eta/lambda;
 const envelope=phase===0?1:(Math.sin(phase)/phase)**2;
 const ideal=Math.cos(Math.PI*d*eta/lambda)**2;
 return {eta,envelope,ideal,intensity:envelope*ideal};
}
function secondPeak(d,lambda){
 // Second-order lobe on the positive side. The first envelope zero is at order 4 or later.
 const spacing=lambda/d;
 let lo=spacing*1.5,hi=spacing*2.5;
 for(let n=0;n<75;n++){
   const a=(2*lo+hi)/3,b=(lo+2*hi)/3;
   if(youngAt(a,d,lambda).intensity<youngAt(b,d,lambda).intensity)lo=a;else hi=b;
 }
 return youngAt((lo+hi)/2,d,lambda);
}
function traceYoung(d,lambda){
 return Array.from({length:1901},(_,i)=>youngAt((i-950)/1000,d,lambda));
}
let d=5000,lambda=550;
const sourceRef="https://gitee.com/hnnuxuan/phy-sim-llm";
const credit=()=>$("paper").textContent+"\n"+sourceRef+" · v0.9.1\n"+c.repo+"/blob/c0524053a0784885b4e1a1de2ea4678549f2a993/index.html";
function screenAndCurve(){
 const full=$("diffract").checked,points=traceYoung(d,lambda);
 const level=p=>full?p.intensity:p.ideal,spacing=lambda/d,order=5*spacing;
 const screen=$("film").getContext("2d",{alpha:false});
 const hue=270-(lambda-380)/370*270;
 screen.fillStyle="hsl("+hue+" 100% 58%)";
 screen.fillRect(0,0,1901,210);screen.fillStyle="#000";
 points.forEach((p,i)=>{
   screen.globalAlpha=.965*(1-level(p)**.68);screen.fillRect(i,0,1,210);
 });
 screen.globalAlpha=1;
 $("film").setAttribute("role","img");
 $("film").setAttribute("aria-label",t("杨氏双缝光屏","Young’s double-slit screen")+" · "+lambda+" nm · d = "+(d/1000)+" μm");
 $("cursor").style.left=((order+.95)/1.9*100)+"%";
 const W=$("pattern").clientWidth<400?352:554,H=W===352?164:194;
 const X=x=>(x+.95)/1.9*W,Y=y=>H-36-y*(H-57);
 const ink="var(--ink)",muted="var(--muted)",signal="var(--accent)";
 function poly(fn,color,weight,dash=""){
   const pts=points.map((p,i)=>(i*W/1900).toFixed(3)+","+Y(fn(p)).toFixed(4)).join(" ");
   return `<polyline fill="none" stroke="${color}" stroke-width="${weight}" stroke-dasharray="${dash}" points="${pts}"/>`;
 }
 let svg="";
 for(const eta of [-.75,-.5,-.25,0,.25,.5,.75]){
    const x=X(eta);
    svg+=`<path d="M${x} 12V${Y(0)}" stroke="var(--line)"/>`;
    if(!eta||W!==352||Math.abs(eta)===.5)svg+=`<text x="${x}" y="${H-11}" text-anchor="middle" fill="${muted}">${eta||"η = 0"}</text>`;
 }
 svg+=`<path d="M0 ${Y(0)}H${W}" stroke="${muted}"/>`;
 if(full)svg+=poly(p=>p.envelope,ink,1.7,"4 4");
 svg+=poly(level,signal,2.1);
 const v=level(youngAt(order,d,lambda));
 svg+=`<path d="M${X(order)} 5V${Y(0)}" stroke="${muted}" stroke-dasharray="3 3" stroke-width="1.8"/><circle cx="${X(order)}" cy="${Y(v)}" r="5" fill="var(--paper)" stroke="${signal}" stroke-width="2.5"/>`;
 $("pattern").innerHTML=`<svg role="img" aria-label="${t("归一化光强，标出理想第五级","Normalized intensity, ideal fifth order marked")}" viewBox="0 0 ${W} ${H}">${svg}</svg>`;
 msg("read-order",t("理想 +5 级","Ideal +5 order")+" · η = "+order.toFixed(4)+" · I = "+v.toFixed(4));
 msg("state-note",full?t("实线为相对光强，虚线为单缝包络。","Solid intensity · Dashed single-slit envelope."):t("只显示理想干涉因子，所有极大值均为 1。","Ideal interference only. Every maximum reaches 1."));
}
function youngDraw(){
 const gap=lambda/d,peak=secondPeak(d,lambda);
 for(const b of document.querySelectorAll("[data-d]"))toggle(b,+b.dataset.d===d);
 $("wave").value=lambda;
 msg("wave-n",lambda+" nm");
 msg("params-display","λ = "+lambda+" nm  ·  d = "+d/1000+" μm  ·  a = 1 μm");
 msg("spacing","Δη = "+gap.toFixed(5));msg("peak-2","η ≈ "+peak.eta.toFixed(5));
 msg("ideal-2","η = "+(2*gap).toFixed(5));msg("first-zero","η = "+(lambda/slitWidth).toFixed(5));
 msg("absent","m = "+(d/slitWidth));
 msg("peak-explain",t("在二级附近，包络向外逐渐降低。实际峰比理想位置更靠近中心，η 相差 ","The envelope falls across the second order, shifting the peak toward the center by Δη ≈ ")+(2*gap-peak.eta).toFixed(5)+t("。","."));
 $("open-class").href="classroom/index.html?"+new URLSearchParams({wavelength:lambda,slitSeparation:d,slitWidth,screenDistance:50,zoom:1,theme:dark?"dark":"light"});
 screenAndCurve();
}
for(const b of document.querySelectorAll("[data-d]"))b.onclick=()=>{d=+b.dataset.d;youngDraw()};
$("wave").oninput=e=>{lambda=+e.target.value;youngDraw()};
$("diffract").onchange=screenAndCurve;
function example(n){d=5000;lambda=n;$("diffract").checked=true;youngDraw()}
$("reset").onclick=()=>example(550);
for(const [id,value] of [["green",550],["red",650]])$(id).onclick=()=>{
 example(value);$("light").querySelector(".optical").scrollIntoView({block:"center"});
};
$("lesson-copy").onclick=()=>take(t(
 "杨氏双缝。固定 a = 1 μm、d = 5 μm。比较 550 nm 与 650 nm。先关闭缝宽效应，标出 +5 级，再启用。记录两次的 Δη、包络首零点和缺失级次。保持波长不变，把 d 改为 4 μm 和 6 μm。解释缺失级次与 d/a 的关系。",
 "Young’s double slit. Fix a = 1 μm and d = 5 μm. Compare 550 and 650 nm. Mark order +5 with finite width off, then enable it. Record spacing, first envelope zero and missing order. Keep the wavelength fixed and try 4 and 6 μm. Relate the missing order to d/a.")+"\n"+location.href.split("#")[0]+"#light\n"+credit());
$("cite").onclick=()=>take(credit());
$("get-table").onclick=()=>{
 const rows=["eta,wavelength_nm,slit_width_nm,slit_separation_nm,ideal_interference,diffraction_envelope,relative_intensity,model_version,source"];
 for(const p of traceYoung(d,lambda))rows.push([p.eta.toFixed(3),lambda,slitWidth,d,p.ideal,p.envelope,p.intensity,"0.9.1",sourceRef].join(","));
 const a=document.createElement("a");
 a.href=URL.createObjectURL(new Blob([rows.join("\r\n")+"\r\n"],{type:"text/csv;charset=utf-8"}));
 a.download="Young-"+lambda+"nm-"+d+"nm.csv";a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),3000);
};
new ResizeObserver(screenAndCurve).observe($("pattern"));
function product(){
 youngDraw();
 $("trials").replaceChildren();
 for(const x of window.PRODUCT_DATA){
   const base=c.repo+"/blob/master/research/batch-a2/trial-"+x.trial+"/";
   const parent=add($("trials"),"div","","line");
   link(add(parent,"a",""),base+"trial.json",t("实验 ","Trial ")+x.trial+" ↗");
   add(parent,"span",t("模型修订 "+x.modelRepairs+" 次",x.modelRepairs+" model revision"+(x.modelRepairs===1?"":"s")));
   link(add(parent,"a","","mono"),base+"final.html",x.finalSha256.slice(0,9));
 }
}

function render(){
 document.documentElement.lang=en?"en":"zh-CN";
 document.documentElement.dataset.theme=dark?"dark":"light";
 document.title=c.name+" · "+pair(c.title);
 const nav=navText[en?"en":"zh"];
 msg("language",nav.switch);msg("theme",dark?nav.light:nav.theme);
 toggle($("theme"),dark);
 msg("runtime",c.runtime);
 msg("heading",pair(c.heading)); msg("introSearch",pair(c.search));
 $("lookup").placeholder=pair(c.placeholder);
 msg("source-title",pair(c.sourceTitle));msg("source",pair(c.source));
 msg("limits",pair(c.limits));msg("rights",pair(c.rights));
 link($("docs"),c.docs[Number(en)],t("使用手册 ↗","User guide ↗"));
 link($("maintain"),c.maintain,t("维护说明 ↗","Maintenance ↗"));
 $("assets").replaceChildren();
 for(const [name,url] of c.assets)link(add($("assets"),"a",name),url,name);
 for(const el of document.querySelectorAll("[data-label]")){
   el.setAttribute("aria-label",pair(el.dataset.label.split("|")));
 }
 if(typeof product==="function")product();
 find(false);
 document.body.dataset.ready="true";
}
let notification;
async function take(text){
 try{
   await navigator.clipboard.writeText(text);
   msg("notice",t("已复制","Copied"));
   $("notice").hidden=false;
   clearTimeout(notification);
   notification=setTimeout(()=>$("notice").hidden=true,2400);
 }catch{
   const manual=add(document.body,"dialog","","manual");
   const field=add(manual,"textarea",text);
   field.value=text;
   const done=add(manual,"button",t("完成","Done"));
   done.onclick=()=>manual.close();
   manual.onclose=()=>manual.remove();
   manual.showModal();field.focus();field.select();
 }
}
function chooseTask(id,scroll=true){
 $("lookup").value=id;find(true);sync();
 if(scroll)$("find").scrollIntoView();
}
for(const button of document.querySelectorAll("[data-task]"))button.onclick=()=>chooseTask(button.dataset.task);
for(const button of document.querySelectorAll("[data-prompt]"))button.onclick=()=>{
 const x=all.find(a=>a.id===button.dataset.prompt);
 if(!x)return;
 const command=c.drill?"node cli.mjs show "+x.id:x.command;
 const prev=mode;mode="question";
 const text=prompt(x,command);mode=prev;
 take(text);
};
$("lookup").oninput=()=>{find(true);sync()};
$("copy").onclick=()=>take($("example").textContent);
$("prompt-copy").onclick=()=>take($("prompt").textContent);
$("language").onclick=()=>{en=!en;render();sync()};
$("theme").onclick=()=>{dark=!dark;render();sync()};
render();
