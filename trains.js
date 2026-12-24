{
const LINES={
  nex:{c:"#d0101b",c2:"#111111"},
  tokaido:{c:"#0a57a8",c2:"#ffffff"},
  tb:{c:"#1d4fa0",c2:"#ffffff"},
  hok:{c:"#a8612f",c2:"#6ec1ea"},
  van:{c:"#2f6b5e",c2:"#9fd3c7"},
  ana:{c:"#13448f",c2:"#7fb2e5"}
};
const ST={NRT:["成田空港","Narita Airport T1"],TYO:["東京","Tokyo"],KYO:["京都","Kyoto"],TRG:["敦賀","Tsuruga"],KNZ:["金沢","Kanazawa"],NGN:["長野","Nagano"]};
// layout: seat letters left to right, "_" is the aisle
const TRIPS=[
 {id:"t1220",date:"2026-12-20",type:"train",seats:["3A","3B","3C","4A","4B"],qrNote:"One QR for both trains (5 tickets).",
  legs:[
   {line:"nex",jp:"成田エクスプレス28号",en:"Narita Express 28",from:"NRT",to:"TYO",dep:"14:20",arr:"15:15",plat:"1/2",car:"12",green:true,layout:"AB_CD"},
   {line:"tokaido",jp:"のぞみ265号",en:"Nozomi 265 (Tokaido Shinkansen)",from:"TYO",to:"KYO",dep:"15:39",arr:"17:51",plat:"17",car:"8",green:true,layout:"AB_CD"}],
  xfer:{at:"TYO",min:24,steps:["The Narita Express stops deep underground (B5). Take the escalators up.","Follow the blue 東海道新幹線 Tokaido Shinkansen signs to the Shinkansen transfer gate.","Go up to platform 17 (changed from 16) for the Nozomi 265, and find car 8 on the floor markings. Allow 15 minutes, it is a long walk."]}},
 {id:"v1226",date:"2026-12-26",type:"van",line:"van",jp:"白川郷・飛騨古川・高山",en:"Tour van: Shirakawa-go, Hida Furukawa, Takayama",dep:"08:00",place:"Hyatt House Kanazawa lobby",note:"Day tour with Adrián."},
 {id:"t1225",date:"2026-12-25",type:"train",seats:["3A","3B","3C","4A","4B"],qrNote:"One QR for both trains (5 tickets).",
  pre:{title:"🚕 Taxi to the station",big:"京都駅 烏丸中央口",en:"Kyōto-eki, Karasuma chūō-guchi (Kyoto Station, Karasuma Central Exit)",steps:["Ask the Hilton reception to book 2 Toyota Alphard taxis for all the bags.","Show the driver the Japanese above. Don't say \"Shinkansen\": that takes you to the south (Hachijo) side.","The Thunderbird leaves from platform 0 on the north (Karasuma) side, next to the JR Central Gate.","Platforms can change on the day: check the boards for Thunderbird 23 (サンダーバード23号)."]},
  legs:[
   {line:"tb",jp:"サンダーバード23号",en:"Thunderbird 23",from:"KYO",to:"TRG",dep:"13:10",arr:"14:03",plat:"0",car:"1",green:true,layout:"AB_CD"},
   {line:"hok",jp:"つるぎ26号",en:"Tsurugi 26 (Hokuriku Shinkansen)",from:"TRG",to:"KNZ",dep:"14:41",arr:"15:39",plat:"11",car:"11",green:true,layout:"AB_CD"}],
  xfer:{at:"TRG",min:38,steps:["Get off the Thunderbird and follow the 北陸新幹線 Hokuriku Shinkansen signs (copper and sky blue) up to the transfer gate (乗換改札).","Go through the gate with your tickets.","Go up to platform 11 for the Tsurugi 26, car 11."]}},
 {id:"t1227",date:"2026-12-27",type:"train",seats:["8A","8B","8C","9A","9B"],qrNote:"One QR for all 5 tickets.",
  legs:[{line:"hok",jp:"かがやき532号",en:"Kagayaki 532 (Hokuriku Shinkansen)",from:"KNZ",to:"NGN",dep:"12:51",arr:"13:56",plat:"12",car:"11",green:true,layout:"AB_CD"}]},
 {id:"v1228",date:"2026-12-28",type:"van",line:"van",jp:"地獄谷野猿公苑",en:"Tour van: snow monkeys",dep:"09:00",place:"Hotel Metropolitan Nagano lobby",note:"Day tour with Adrián."},
 {id:"t1229",date:"2026-12-29",type:"train",seats:["3A","3B","3C","3D","4A"],tbc:true,qrNote:"One QR for all 9 tickets, shared with the other 4 travelers.",
  legs:[{line:"hok",jp:"かがやき526号",en:"Kagayaki 526 (Hokuriku Shinkansen)",from:"NGN",to:"TYO",dep:"11:25",arr:"12:52",plat:"13",car:"11",green:true,layout:"AB_CD"}]},
 {id:"v0103",date:"2027-01-03",type:"van",line:"van",jp:"成田空港へ",en:"HiAce van to Narita Airport",dep:"13:00",arr:"15:00",place:"InterContinental Tokyo Bay",note:"9 people and 9 bags.",warn:"A second van and an earlier pickup are still pending with the agency."},
 {id:"f0103",date:"2027-01-03",type:"flight",line:"ana",jp:"全日空 NH180便",en:"ANA NH180 to Mexico City",dep:"16:50",place:"Narita Airport Terminal 1 (ANA check-in is in the South Wing)",note:"Flight home."}
];
const DAYS=["日","月","火","水","木","金","土"],DEN=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const at=(d,t)=>new Date(d+"T"+t+":00+09:00");
const depOf=t=>at(t.date,t.legs?t.legs[0].dep:t.dep);
const arrOf=t=>at(t.date,t.legs?t.legs[t.legs.length-1].arr:(t.arr||t.dep));
TRIPS.sort((a,b)=>depOf(a)-depOf(b));
const dayInfo=d=>{const x=new Date(d+"T12:00:00+09:00"),m=+d.slice(5,7),dd=+d.slice(8,10),w=x.getUTCDay();return{jp:`${m}月${dd}日(${DAYS[w]})`,en:`${DEN[w]} ${dd} ${MON[m-1]}`}};
const $=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LS="jptrains-v1",LSS="jptrains-secret";
let st={ridden:{},seats:{},open:{}};
try{const s=JSON.parse(localStorage.getItem(LS)||"null");if(s)st=Object.assign(st,s)}catch(e){}
const LSP="jptrains-pass";
let sec=null;try{sec=JSON.parse(localStorage.getItem(LSS)||"null")}catch(e){}
const save=()=>{try{localStorage.setItem(LS,JSON.stringify(st))}catch(e){}};
const isRidden=t=>t.id in st.ridden?st.ridden[t.id]:arrOf(t)<new Date();
const seatsOf=t=>st.seats[t.id]||t.seats;

function strip(t){
  const sts=[t.legs[0].from,...t.legs.map(l=>l.to)],n=sts.length;
  let h=`<div class="strip" style="--n:${n}">`+sts.map(k=>`<div class="st"><div class="kj">${[...ST[k][0]].join("<br>")}</div><div class="badge">${esc(ST[k][1].replace(" T1",""))}</div></div>`).join("")+`</div><div class="tbar">`;
  t.legs.forEach((l,i)=>{h+=`<div class="seg" style="left:${(i+.5)/n*100}%;width:${100/n}%;background:${LINES[l.line].c}">${"<span>›</span>".repeat(4)}</div>`});
  sts.forEach((k,i)=>{h+=`<div class="dot" style="left:${(i+.5)/n*100}%"></div>`});
  h+=`</div><div class="times" style="--n:${n}">`+sts.map((k,i)=>{const a=i>0?t.legs[i-1].arr:"",d=i<t.legs.length?t.legs[i].dep:"";return`<div>${a?`${a}<small>着 arrive</small>`:""}${d?`${d}<small>発 depart</small>`:""}</div>`}).join("")+`</div>`;
  return h;
}
function seatmap(t,l){
  const ours=seatsOf(t),rows=[...new Set(ours.map(s=>parseInt(s)))].filter(n=>n).sort((a,b)=>a-b);
  if(!rows.length)return"";
  const cols=l.layout.split("");
  return`<div class="seatmap"><div class="cap"><span>${l.green?"Green car (グリーン車)":"Ordinary car"} · car ${esc(l.car)}</span><span>Window ◂ A · ${esc(cols.filter(c=>c!=="_").pop())} ▸ Window</span></div>`+
   rows.map(r=>`<div class="srow"><span class="rn">${r}</span>`+cols.map(c=>{if(c==="_")return'<span class="aisle"></span>';const s=r+c,o=ours.includes(s);return`<span class="seat${o?" ours":""}" role="img" aria-label="Seat ${s}${o?", ours":""}">${s}</span>`}).join("")+`</div>`).join("")+`</div>`;
}
function tix(t){
  const s=sec&&sec[t.id];
  if(!sec)return t.legs||t.id==="v0103"?`<div class="locked">🔒 QR and booking codes are locked. Unlock them once at the top of this tab.</div>`:"";
  if(!s)return"";
  return`<div class="tix">${s.qr?`<button class="qrbtn" data-qr="${t.id}" aria-label="Show QR full screen"><img src="${s.qr}" alt="">Tap to enlarge</button>`:""}<div class="codes">${s.codes.map(([k,v])=>`<div class="code"><div><small>${esc(k)}</small><span>${esc(v)}</span></div><button class="copy" data-copy="${esc(v)}">Copy</button></div>`).join("")}${t.qrNote&&s.qr?`<div class="tixnote">${esc(t.qrNote)}</div>`:""}</div></div>`;
}
function tripCard(t){
  const r=isRidden(t),L=LINES[t.legs?t.legs[0].line:t.line],di=dayInfo(t.date),expanded=!r||st.open[t.id];
  let head,body;
  if(t.legs){
    const a=t.legs[0].from,b=t.legs[t.legs.length-1].to;
    head=`<div class="carbox"><b>${esc(t.legs[0].car)}</b><small>号車</small></div><div class="tt"><div class="jp">${ST[a][0]} → ${ST[b][0]}</div><div class="en">${di.en} · ${esc(ST[a][1])} → ${esc(ST[b][1])}</div></div><div class="tm">${t.legs[0].dep}</div>`;
    body=strip(t);
    if(t.pre)body+=`<div class="xfer"><b>${esc(t.pre.title)}</b><span class="taxi"><b>${esc(t.pre.big)}</b><small>${esc(t.pre.en)}</small></span><ol>${t.pre.steps.map(x=>`<li>${esc(x)}</li>`).join("")}</ol></div>`;
    t.legs.forEach((l,i)=>{
      const C=LINES[l.line];
      body+=`<div class="leg" style="--c:${C.c};--c2:${C.c2}"><div class="lname"><span class="jp">${esc(l.jp)}</span><span class="en">${esc(l.en)}</span></div><div class="facts"><div class="fact big"><b>${esc(l.plat)}</b><small>番線<i>Platform</i></small></div><div class="fact big"><b>${esc(l.car)}</b><small>号車<i>Car</i></small></div><div class="fact"><b>${l.dep}</b><small>${esc(ST[l.from][1].replace(" T1",""))}<i>Departs</i></small></div><div class="fact"><b>${l.arr}</b><small>${esc(ST[l.to][1])}<i>Arrives</i></small></div></div>${seatmap(t,l)}</div>`;
      if(i===0&&t.xfer)body+=`<div class="xfer"><b>乗換 Change at ${esc(ST[t.xfer.at][1])} · ${t.xfer.min} min</b><ol>${t.xfer.steps.map(s=>`<li>${esc(s)}</li>`).join("")}</ol></div>`;
    });
    if(t.tbc)body+=`<div class="tbc"><span>Seats seen on the booking (which 5 are ours is still to be checked):</span><input data-seats="${t.id}" value="${esc(seatsOf(t).join(" "))}" placeholder="e.g. 3A 3B 3C 4A 4B" autocomplete="off"></div>`;
    body+=tix(t);
  }else{
    head=`<div class="carbox"><b>${t.type==="flight"?"✈":"🚐"}</b><small>${t.type==="flight"?"便":"車"}</small></div><div class="tt"><div class="jp">${esc(t.jp)}</div><div class="en">${di.en} · ${esc(t.en)}</div></div><div class="tm">${t.dep}</div>`;
    body=`<div class="stop"><b>${t.dep}</b> · ${esc(t.place)}</div>${t.note?`<div class="note">${esc(t.note)}</div>`:""}${t.warn?`<div class="warn">${esc(t.warn)}</div>`:""}${tix(t)}`;
  }
  return`<article class="trip${r?" ridden":""}" style="--c:${L.c};--c2:${L.c2}" data-trip="${t.id}"><div class="trip-head">${head}</div><div class="trip-stripe"></div>${expanded?`<div class="lcd">${body}</div>`:""}<div class="trip-foot">${r?`<button class="more" data-more="${t.id}">${expanded?"Hide details":"Show details"}</button>`:""}<button class="ride" data-ride="${t.id}" aria-pressed="${r}">${r?"✓ "+(t.type==="train"?"Ridden":"Done"):(t.type==="train"?"Mark as ridden":"Mark as done")}</button></div></article>`;
}
// route map
const GEO={KYO:[135.758,34.986],TRG:[136.076,35.645],KNZ:[136.648,36.578],NGN:[138.188,36.643],TYO:[139.767,35.681],NRT:[140.386,35.764]};
const P=k=>[16+(GEO[k][0]-135.55)/5*318,14+(36.85-GEO[k][1])/2*150];
const SEGS=[["t1220","NRT","TYO","nex"],["t1220","TYO","KYO","tokaido"],["t1225","KYO","TRG","tb"],["t1225","TRG","KNZ","hok"],["t1227","KNZ","NGN","hok"],["t1229","NGN","TYO","hok"],["v0103","TYO","NRT","van"]];
function routeMap(){
  const tr=id=>TRIPS.find(t=>t.id===id);
  let here="NRT";
  for(const s of SEGS)if(isRidden(tr(s[0])))here=s[2];
  const lab={KYO:[8,18,"start"],TRG:[10,5,"start"],KNZ:[-8,-6,"end"],NGN:[0,-12,"middle"],TYO:[-6,20,"end"],NRT:[8,-12,"end"]};
  let g=`<svg viewBox="0 0 360 180" role="img" aria-label="Route map. You are at ${esc(ST[here][1])}.">`;
  g+=`<path d="M60 176 C120 150 170 160 230 140 S300 128 352 120 L352 180 L40 180Z" fill="#a9c9e4" opacity=".6"/>`;
  SEGS.forEach(([id,a,b,ln],i)=>{const[x1,y1]=P(a),[x2,y2]=P(b),done=isRidden(tr(id)),off=(a==="TYO"&&b==="NRT")?6:0;
    g+=`<line x1="${x1}" y1="${y1+off}" x2="${x2}" y2="${y2+off}" stroke="${LINES[ln].c}" stroke-width="6" stroke-linecap="round"${done?"":` opacity=".45" stroke-dasharray="2 9"`}/>`});
  for(const k in GEO){const[x,y]=P(k),[dx,dy,an]=lab[k];g+=`<circle cx="${x}" cy="${y}" r="6" fill="#fff" stroke="#1a1d21" stroke-width="3"/><text x="${x+dx}" y="${y+dy}" text-anchor="${an}" font-size="13" font-weight="800" fill="#1a1d21">${ST[k][0]}<tspan font-size="9" font-weight="500" dx="3">${esc(ST[k][1].replace(" Airport T1",""))}</tspan></text>`}
  const[hx,hy]=P(here);g+=`<circle cx="${hx}" cy="${hy}" r="12" fill="none" stroke="#1fb5e8" stroke-width="4"><animate attributeName="r" values="9;15;9" dur="2s" repeatCount="indefinite"/></circle>`;
  const[nx,ny]=P("NRT");g+=`<text x="${nx-2}" y="${ny+30}" font-size="20" text-anchor="middle">✈</text></svg>`;
  return`<div class="lcd mapcard"><h3>現在位置 · Where we are now: ${esc(ST[here][1].replace(" T1",""))}</h3>${g}</div>`;
}
function unlockBox(msg){
  return`<div class="unlock"><p>${msg?esc(msg):"The ticket QR codes, hotels and booking codes are locked, so nobody else can see them on the public website. Type the passcode once on this phone and they stay unlocked, even offline."}</p><form class="unlockF"><input name="pass" type="password" placeholder="Passcode" autocomplete="current-password" autocapitalize="none" spellcheck="false"><button class="btn" type="submit">Unlock</button></form><div class="err"></div></div>`;
}
function render(){
  const now=new Date();
  $("tLeft").textContent=TRIPS.filter(t=>!isRidden(t)).length;
  let h=(sec?"":unlockBox())+routeMap(),last="";
  for(const t of TRIPS){if(t.date!==last){const d=dayInfo(t.date);h+=`<div class="dayh">${d.jp} · ${d.en}</div>`;last=t.date}h+=tripCard(t)}
  if(sec)h+=`<button class="btn light relock" id="relock">Lock the codes again on this phone</button>`;
  $("trains").innerHTML=h;
  tickNext();
}
function tickNext(){
  const now=new Date(),f=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Tokyo",hour:"2-digit",minute:"2-digit"});
  $("tClock").textContent=f.format(now);
  const cur=TRIPS.find(t=>depOf(t)<=now&&now<arrOf(t)&&!isRidden(t)),nx=cur||TRIPS.find(t=>depOf(t)>now&&!isRidden(t));
  if(!nx){$("tNext").innerHTML="";return}
  const lg=nx.legs?(nx.legs.find(l=>at(nx.date,l.arr)>now)||nx.legs[0]):null;
  const nm=lg?lg.jp:nx.jp,en=lg?lg.en:nx.en,d=dayInfo(nx.date),L=LINES[lg?lg.line:nx.line];
  let cd,lab;
  if(cur&&lg&&at(nx.date,lg.dep)>now){let m=Math.max(0,Math.round((at(nx.date,lg.dep)-now)/60000));cd=`${m} min<small>to departure</small>`;lab="乗換 · Change, next train"}
  else if(cur){cd=`${lg?lg.arr:nx.dep}<small>arrives</small>`;lab="今 · Now"}
  else{let m=Math.max(0,Math.round((depOf(nx)-now)/60000));const dd=Math.floor(m/1440),hh=Math.floor(m%1440/60),mm=m%60;cd=(dd?`${dd}d ${hh}h`:hh?`${hh}h ${mm}m`:`${mm} min`)+`<small>to go</small>`;lab="次 · Next"}
  const pl=lg?` · platform ${esc(lg.plat)}, car ${esc(lg.car)}`:"";
  $("tNext").innerHTML=`<div class="nextbox" style="--c:${L.c}"><div><div class="lab">${lab}</div><div class="what">${esc(nm)} · ${esc(en)}</div><div class="lab">${d.en} ${lg?lg.dep:nx.dep}${pl}</div></div><div class="cd">${cd}</div></div>`;
}
async function unlock(pass){
  const b=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),E=window.TICKETS_ENC;
  const km=await crypto.subtle.importKey("raw",new TextEncoder().encode(pass.trim().toLowerCase()),"PBKDF2",false,["deriveKey"]);
  const k=await crypto.subtle.deriveKey({name:"PBKDF2",salt:b(E.s),iterations:E.i,hash:"SHA-256"},km,{name:"AES-GCM",length:256},false,["decrypt"]);
  return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:b(E.v)},k,b(E.c))));
}
let wake=null;
function showQR(id){
  const t=TRIPS.find(x=>x.id===id),s=sec[id];
  $("qrImg").src=s.qr;
  $("qrCap").textContent=`${dayInfo(t.date).en} · ${t.legs.map(l=>l.en.replace(/ \(.*\)/,"")).join(" + ")}`;
  $("qrFull").hidden=false;
  if(navigator.wakeLock)navigator.wakeLock.request("screen").then(w=>wake=w).catch(()=>{});
}
function hideQR(){$("qrFull").hidden=true;if(wake){wake.release().catch(()=>{});wake=null}}
$("qrFull").addEventListener("click",hideQR);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("qrFull").hidden)hideQR()});
$("trains").addEventListener("click",e=>{
  const q=e.target.closest("[data-qr]");if(q){showQR(q.dataset.qr);return}
  const r=e.target.closest("[data-ride]");if(r){const t=TRIPS.find(x=>x.id===r.dataset.ride);st.ridden[t.id]=!isRidden(t);delete st.open[t.id];save();render();return}
  const m=e.target.closest("[data-more]");if(m){st.open[m.dataset.more]=!st.open[m.dataset.more];save();render();return}
  if(e.target.id==="relock")setSec(null)
});
$("trains").addEventListener("change",e=>{
  const s=e.target.closest("[data-seats]");
  if(s){const v=(s.value.toUpperCase().match(/\d{1,2}[A-E]/g)||[]);st.seats[s.dataset.seats]=[...new Set(v)];save();render()}
});
document.addEventListener("click",e=>{
  const c=e.target.closest("[data-copy]");if(!c)return;
  const v=c.dataset.copy,done=()=>{c.textContent="Copied ✓";setTimeout(()=>c.textContent="Copy",1500)};
  if(navigator.clipboard)navigator.clipboard.writeText(v).then(done,()=>{c.textContent="Hold to copy"});else c.textContent="Hold to copy";
});
function setSec(v,pass){sec=v;JPV.sec=v;try{if(v){localStorage.setItem(LSS,JSON.stringify(v));if(pass)localStorage.setItem(LSP,pass)}else{localStorage.removeItem(LSS);localStorage.removeItem(LSP)}}catch(_){}rerender()}
document.addEventListener("submit",async e=>{
  if(!e.target.classList.contains("unlockF"))return;e.preventDefault();
  const err=e.target.parentNode.querySelector(".err"),pass=e.target.elements.pass.value;err.textContent="Unlocking…";
  try{setSec(await unlock(pass),pass)}
  catch(x){err.textContent=window.crypto&&crypto.subtle?"That passcode didn't work. Check it and try again.":"Unlocking needs the https website, not a saved file."}
});
const JPV=window.JPV={sec,unlockBox};
// tabs
let tab="shop";
const tabs={shop:[$("tabShop"),$("shopView"),"#c8242b"],plan:[$("tabPlan"),$("planView"),"#2b2f36"],train:[$("tabTrain"),$("trainView"),"#2b2f36"]};
function rerender(){if(tab==="train")render();else if(tab==="plan"&&window.Plan)window.Plan.render()}
function setTab(k){tab=k;for(const n in tabs){const[b,v]=tabs[n];b.setAttribute("aria-selected",n===k);v.hidden=n!==k}
  document.querySelector('meta[name=theme-color]').setAttribute("content",tabs[k][2]);
  try{localStorage.setItem("jptab",k)}catch(e){}
  rerender();window.scrollTo(0,0)}
for(const k in tabs)tabs[k][0].addEventListener("click",()=>{if(k==="plan"&&tab!=="plan"&&window.Plan)window.Plan.today();setTab(k)});
window.Trains={show(id){st.open[id]=true;save();setTab("train");const el=document.querySelector(`article[data-trip="${id}"]`);if(el){const y=el.getBoundingClientRect().top+scrollY-($("trainView").querySelector(".tv-head").offsetHeight+8);window.scrollTo(0,y);el.classList.add("flash");setTimeout(()=>el.classList.remove("flash"),1600)}}};
let first="shop";try{first=localStorage.getItem("jptab")||"shop"}catch(e){}
setTab(tabs[first]?first:"shop");
setInterval(()=>{if(tab==="train")tickNext()},30000);
try{const p=localStorage.getItem(LSP);if(p)unlock(p).then(v=>setSec(v,p)).catch(()=>{})}catch(e){}
}
