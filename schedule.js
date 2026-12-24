{
const CITY={
  travel:{jp:"移動",en:"Travel day",c:"#13448f"},
  kyoto:{jp:"京都",en:"Kyoto",c:"#7d3c98"},
  kanazawa:{jp:"金沢",en:"Kanazawa",c:"#b07d12"},
  nagano:{jp:"長野",en:"Nagano",c:"#2e7d5b"},
  tokyo:{jp:"東京",en:"Tokyo",c:"#d23c2c"}
};
window.CITY=CITY;
const ADRIAN="Meeting times and the order of visits are arranged directly with Adrián.";
const IG=id=>"https://www.instagram.com/reel/"+id+"/";
const REEL={
  apps:["3 useful apps for Japan (toilets, translator, GO Taxi)",IG("Dd8yyVRPZKI")],
  depachika:["Depachika: basement food halls, cheaper near closing",IG("Dfm3gQLTfHx")],
  shinkansen:["How to ride the Shinkansen",IG("DfdAjepvGfo")],
  taxfree:["The new tax-free shopping process",IG("DfnkbMwhWl-")],
  first:["Things to know before your first Japan trip",IG("DXEzh15iSFS")],
  refund:["Tax-free refund by phone at the airport",IG("DfwRDuhxoiA")],
  toilet:["How to use a squat toilet (Mom marked it important)",IG("DfUg-InBcWc")],
  luggage:["Luggage forwarding vs. carrying your bags",IG("DdAXQjsJnih")],
  power:["New power bank rules on flights",IG("Dexwn4htQzo")],
  ginzafood:["Department-store food hall hack (maybe Ginza Mitsukoshi)",IG("Ddl1RpPKK7V")],
  onitsuka:["Onitsuka Tiger Ginza: try sizes carefully",IG("DbUWIqGCTuf")],
  kaeki:["Kaeki studio in Harajuku: a 3D mini figure of you",IG("DbSgPBzARv_")],
  etiquette:["Etiquette: trash bag, quiet voice, escalator side",["https://www.instagram.com/p/DZUE0vpEgOg/?img_index=17"][0]],
  gestures:["Hand gestures to avoid in Japan",IG("DY8PxqZB84Y")]
};
// brother-in-law's tips
const BIL={
  kyoto:[["Arashiyama bamboo forest","Get there by 7 am at the latest, there are far fewer people. On the river next to it you can take a ride on a traditional boat."],
    ["Kyoto Aquarium","Small but very pretty, famous for its giant salamanders. At certain times there is a dolphin show."],
    ["Ramen Nishiki Sui","Matcha ramen, a combination worth trying."],
    ["Cafe Kako to Ima","The best waffle he has ever had. A tiny place, but very good."],
    ["Toji Temple","A pagoda in central Kyoto. Worth a visit, and it is lit up beautifully at night."],
    ["Cizool","A tiny breakfast place. You book on the spot, so arriving early helps you get a table."],
    ["Whisky bar","A bar that specializes in Japanese whisky, worth it if you like whisky."]],
  osaka:[["Umeda Sky Building","Skyscraper with a view of the city. Worth having a drink on the top floor."],
    ["Osaka Aquarium (Kaiyukan)","One of the best aquariums he has seen. It takes about 4 to 5 hours because it is so big."],
    ["Osaka Castle","A classic, worth the wait."],
    ["Dotonbori","Street food by the river at night. Stalls don't stay open very late, so go around 7 to 8 pm."]],
  tokyo:[["Miraikan (science museum)","One of the best science museums he has been to, full of hands-on exhibits. It is in Odaiba, near your hotel."],
    ["Tokyo Metropolitan Government Building","Go up to the top floor and have a drink with the city view."],
    ["Sompo Museum of Art","Art museum next to the Government Building."],
    ["Tokyo Skytree","Worth going up and paying for the higher levels."],
    ["Egg Baby Cafe","A restaurant that only serves eggs. Great for breakfast before Akihabara."],
    ["Ueno craft street under the tracks","Shops with handmade ceramics, wood and glass. Good for quality souvenirs."],
    ["Onitsuka Tiger in Ueno","Same stock as the big Tokyo stores with fewer people."]],
  general:[["Welcome Suika","Buy a visitor Suika card at the airport for trains and transit. On iPhone you can add one to Apple Wallet. The physical souvenir card is only sold at the airport or big stations."],
    ["Late openings","Many places open around 11:00, so start the day with breakfast somewhere."],
    ["Station food","Station food is very good in a pinch, with full and varied meals."],
    ["Stamp book","Most shops, stations and museums have commemorative stamps. Lawson sells a plain notebook that is the perfect size."],
    ["Make-your-own workshops","Fountain pens, Game Boys, jeans, stamps, chopsticks and more. A great activity if you like making things."],
    ["Luggage on trains","Trains have luggage racks. First class has fewer people; in second class, board quickly to get a luggage spot."]]
};
const DAYS=[
 {d:"2026-12-19",city:"travel",title:"Leaving Mexico",night:"plane",items:[
   {t:"03:00",x:"Be at Mexico City airport, Terminal 1 (three hours early)."},
   {t:"06:00",x:"ANA NH179 departs Mexico City T1. Economy class. Each person: two 23 kg bags and one 10 kg carry-on."}],
  reels:["power"]},
 {d:"2026-12-20",city:"kyoto",title:"Arrival in Japan · Narita to Kyoto",night:"kyoto",items:[
   {t:"11:55",x:"Land at Narita, Terminal 1."},
   {t:"",x:"Optional: send your suitcases to the Hilton Kyoto with Yamato Transport (Black Cat / Kuroneko). Its counters are on the arrivals floor of Terminal 1, after baggage claim and customs. Show the Hilton Kyoto booking, give the guest name and arrival date, pay per bag and keep the receipts. Delivery is normally the next day (Dec 21), to be confirmed at the counter. Keep what you need for 24 to 48 hours in your carry-on."},
   {t:"",x:"Print paper tickets for the trips that need them, at the JR ticket machines or ticket offices, using the booking QR codes. Depending on the ticket and the rail company, you can use the QR directly or must exchange it for a paper ticket. If you can't print them all at Narita, Adrián can help at Kyoto Station."},
   {t:"14:20",x:"Narita Express 28 from Narita T1, platforms 1/2. Green Car, car 12.",trip:"t1220"},
   {t:"15:15",x:"Arrive Tokyo Station. 24 minutes to change: follow the Shinkansen signs."},
   {t:"15:39",x:"Nozomi 265 (Shinkansen) to Kyoto from platform 17 (changed from 16). Green Car, car 8.",trip:"t1220"},
   {t:"17:51",x:"Arrive Kyoto. Make your own way to the hotel."}],
  bil:"general",reels:["shinkansen","luggage","first","toilet"]},
 {d:"2026-12-21",city:"kyoto",title:"Arashiyama and Kyoto, with Adrián",night:"kyoto",items:[
   {t:"",x:"The Katsura River and the Arashiyama bamboo forest, one of the most iconic sights in Kyoto."},
   {t:"",x:"Ryoan-ji zen garden, famous for its arrangement of rocks."},
   {t:"",x:"Kinkaku-ji, the Golden Pavilion."},
   {t:"",x:"A walk through Gion, the historic geisha district."},
   {t:"",x:"Your suitcases from Narita should arrive at the hotel today (if you sent them with Yamato)."}],
  note:ADRIAN,bil:"kyoto",shops:["kanzashi","tsujiri","pc_kyoto","nin_kyoto","uq_kyoto","oni_kyoto","donki_kyoto"]},
 {d:"2026-12-22",city:"kyoto",title:"Temples and shrines, with Adrián",night:"kyoto",items:[
   {t:"",x:"Fushimi Inari, known for its thousands of red torii gates."},
   {t:"",x:"Sanjusangen-do, with its many statues of Kannon."},
   {t:"",x:"Kiyomizu-dera and the traditional streets of Ninenzaka and Sannenzaka."},
   {t:"",x:"Yasaka Shrine."}],
  note:ADRIAN,bil:"kyoto",shops:["kanzashi","tsujiri","ippodo","kyoto_st","malebranche"]},
 {d:"2026-12-23",city:"kyoto",title:"Day trip from Kyoto, with Adrián",night:"kyoto",options:[
   ["Option A","Kobe and Himeji Castle, famous for its white architecture."],
   ["Option B","Osaka, a city known for its food and lively streets."]],
  items:[{t:"",x:"The choice between the two options is still pending with Adrián."}],
  note:ADRIAN,bil:"osaka",bilTitle:"If you go to Osaka (Option B)",reels:["etiquette"]},
 {d:"2026-12-24",city:"kyoto",title:"Nara, with Adrián",night:"kyoto",items:[
   {t:"",x:"Todai-ji temple, home of the Great Buddha."},
   {t:"",x:"Nigatsu-do hall."},
   {t:"",x:"Kasuga Taisha shrine, known for its lanterns."},
   {t:"",x:"Back to Kyoto."}],
  note:ADRIAN,shops:["uji"],shopNote:"Uji is on the JR Nara Line, between Kyoto and Nara."},
 {d:"2026-12-25",city:"kanazawa",title:"Kyoto to Kanazawa",night:"kanazawa",items:[
   {t:"",x:"Ask the Hilton reception ahead of time to book 2 Toyota Alphard taxis (big vans with room for all the bags) to Kyoto Station, in time for the 13:10 train."},
   {t:"",x:"Check out of the Hilton Kyoto."},
   {t:"",x:"Taxi to Kyoto Station: show the driver this. Don't say \"Shinkansen\": that takes you to the south (Hachijo) side, and the Thunderbird leaves from platform 0 on the north (Karasuma) side, next to the JR Central Gate.",big:"京都駅 烏丸中央口",bigEn:"Kyōto-eki, Karasuma chūō-guchi (Kyoto Station, Karasuma Central Exit)"},
   {t:"13:10",x:"Thunderbird 23 from Kyoto, platform 0. Green Car, car 1.",trip:"t1225"},
   {t:"14:03",x:"Arrive Tsuruga. 38 minutes to change."},
   {t:"14:41",x:"Tsurugi 26 from Tsuruga, platform 11. Green Car, car 11.",trip:"t1225"},
   {t:"15:39",x:"Arrive Kanazawa. The hotel is a 2-minute walk: take the West Exit (Kanazawa Port Exit) and head for Cross Gate Kanazawa. There is also a covered walkway."}],
  shops:["higashi","hakuichi"],reels:["shinkansen"]},
 {d:"2026-12-26",city:"kanazawa",title:"Japanese Alps: Shirakawa-go, Hida Furukawa, Takayama",night:"kanazawa",items:[
   {t:"08:00",x:"Pickup at Hyatt House Kanazawa.",trip:"v1226"},
   {t:"",x:"Private tour for 9 adults with Kanazawa Tours: Shirakawa-go (traditional houses with steep thatched roofs), Hida Furukawa and Takayama (historic streets and wooden architecture)."},
   {t:"",x:"Includes a private vehicle and an English-speaking driver. No professional guide and no meals."}],
  shops:["higashi","hakuichi"]},
 {d:"2026-12-27",city:"nagano",title:"Kanazawa to Nagano",night:"nagano",items:[
   {t:"",x:"Check out of Hyatt House Kanazawa."},
   {t:"12:51",x:"Kagayaki 532 from Kanazawa, platform 12. Green Car, car 11, seats 8A, 8B, 8C, 9A, 9B.",trip:"t1227"},
   {t:"13:56",x:"Arrive Nagano. The hotel is connected to the station: follow the signs to the Zenkoji Exit and walk through the MIDORI shopping mall corridor."},
   {t:"15:00",x:"Hotel check-in opens."}]},
 {d:"2026-12-28",city:"nagano",title:"Snow monkeys",night:"nagano",items:[
   {t:"09:00",x:"Pickup by the guide and driver in the lobby of the Hotel Metropolitan Nagano.",trip:"v1228"},
   {t:"",x:"Private tour for 9 adults with Snow Monkey Resorts Tours, about 8 to 10 hours."},
   {t:"",x:"Includes private transport, an English-speaking guide, tickets to Jigokudani Snow Monkey Park, a traditional Japanese lunch, guided visits to Obuse and Zenko-ji temple, and a sake tasting."}],
  note:"Bring thermal layers, a warm coat, gloves and waterproof shoes with good grip, especially here in Nagano. The monkeys are wild, so they are not guaranteed to be in the hot springs."},
 {d:"2026-12-29",city:"tokyo",title:"Nagano to Tokyo",night:"tokyo",items:[
   {t:"",x:"Check out of the Hotel Metropolitan Nagano before the train."},
   {t:"11:25",x:"Kagayaki 526 from Nagano, platform 13. Green Car, car 11. Shared booking for 9 people; seats seen: 3A, 3B, 3C, 3D and 4A, split between families still to be checked.",trip:"t1229"},
   {t:"12:52",x:"Arrive Tokyo Station. Make your own way to the hotel."},
   {t:"15:00",x:"Hotel check-in opens."}],
  ideas:"Free afternoon. Not in the itinerary, but close to your hotel: Gundam Base Tokyo and Miraikan in Odaiba.",bil:"tokyo",shops:["tokyo_st","jump","gbase"],reels:["depachika"]},
 {d:"2026-12-30",city:"tokyo",title:"Tokyo with Adrián",night:"tokyo",items:[
   {t:"",x:"Tsukiji Market."},
   {t:"",x:"Shinjuku: the Tokyo Metropolitan Government Building observation deck and Kabukicho."},
   {t:"",x:"Meiji Jingu shrine."},
   {t:"",x:"Takeshita Street in Harajuku, and Shibuya, famous for its scramble crossing."}],
  note:ADRIAN,bil:"tokyo",shops:["nin_tokyo","capcom","oni_omote"],reels:["kaeki"]},
 {d:"2026-12-31",city:"tokyo",title:"Tokyo with Adrián",night:"tokyo",items:[
   {t:"",x:"Asakusa and Senso-ji temple."},
   {t:"",x:"Ueno Park and Ameyoko street."},
   {t:"",x:"Akihabara, the electronics and pop culture district."},
   {t:"",x:"Ginza, shops and department stores."}],
  note:ADRIAN,bil:"tokyo",shops:["yodo","radio","mand","animate","bookoff","potato","surugaya","sega","cardrush","yellow","donki_aki","oni_ginza","uq_ginza"],reels:["onitsuka","ginzafood","taxfree"]},
 {d:"2027-01-01",city:"tokyo",title:"New Year's Day: Tokyo with Adrián",night:"tokyo",items:[
   {t:"",x:"Gotoku-ji temple, linked to the lucky beckoning cats."},
   {t:"",x:"Sengaku-ji and the graves of the 47 ronin."},
   {t:"",x:"Zojo-ji temple, Shiba Park and Tokyo Tower."}],
  note:ADRIAN,bil:"tokyo"},
 {d:"2027-01-02",city:"tokyo",title:"Tokyo with Adrián",night:"tokyo",items:[
   {t:"",x:"Monzen-Nakacho: Fukagawa Fudo-do temple and Tomioka Hachimangu shrine."},
   {t:"",x:"Ryogoku and the Edo-Tokyo Museum."},
   {t:"",x:"Nakano Broadway."}],
  note:"Check with Adrián what is open over New Year and whether the museum is open.",bil:"tokyo"},
 {d:"2027-01-03",city:"travel",title:"Back to Mexico",night:"plane",items:[
   {t:"12:00",x:"Check out of the InterContinental Tokyo Bay."},
   {t:"13:00",x:"Pickup at the hotel: private transfer to Narita in a Toyota HiAce for 9 people and 9 bags. About 59 minutes.",trip:"v0103"},
   {t:"",x:"Still pending: book a second vehicle, and confirm whether pickup moves earlier to 12:00 or 12:15.",warn:true},
   {t:"16:50",x:"ANA NH180 from Narita Terminal 1.",trip:"f0103"},
   {t:"14:05",x:"Land in Mexico City, Terminal 1 (same day)."}],
  shops:["narita"],reels:["refund","power"]}
];
const HOTEL_CITY={kyoto:"Kyoto",kanazawa:"Kanazawa",nagano:"Nagano",tokyo:"Tokyo"};
const W=["日","月","火","水","木","金","土"],WE=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],MO=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const $=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const di=d=>{const x=new Date(d+"T12:00:00+09:00"),m=+d.slice(5,7),dd=+d.slice(8,10),w=x.getUTCDay();return{jp:`${m}月${dd}日(${W[w]})`,en:`${WE[w]} ${dd} ${MO[m-1]}`,short:dd,wk:WE[w]}};
const todayJST=()=>new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Tokyo"}).format(new Date());
let cur=null;
function pickToday(){const t=todayJST();if(t<DAYS[0].d)return 0;const i=DAYS.findIndex(x=>x.d===t);return i<0?DAYS.length-1:i}
const pin='<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path fill="currentColor" d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>';
const mapUrl=q=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(q);
function shopsHTML(day){
  const S=window.SHOP;if(!day.shops||!S)return"";
  let got={};try{got=(JSON.parse(localStorage.getItem("jpshop-v1")||"null")||{}).got||{}}catch(e){}
  const rows=day.shops.map(k=>{const s=S.MAPS.S[k];if(!s)return"";
    const its=S.ITEMS.filter(i=>(S.MAPS.M[i.id]||[]).includes(k)&&!got[i.id]);
    return`<a class="shop" href="${esc(mapUrl(s[1]))}" target="_blank" rel="noopener" style="--cc:${esc(S.cityColor(s[2]))}">${pin}<b>${esc(s[0])}</b>${its.length?`<span>${its.slice(0,4).map(i=>esc(i.item.replace(/ \(.*\)/,""))).join(" · ")}${its.length>4?` +${its.length-4}`:""}</span>`:`<span>Nothing left to buy here</span>`}</a>`}).join("");
  return`<section class="pl-sec"><h3>🛍 Shops from your list nearby</h3>${day.shopNote?`<p class="pl-small">${esc(day.shopNote)}</p>`:""}<div class="shops">${rows}</div></section>`;
}
function hotelHTML(day){
  if(day.night==="plane")return`<section class="pl-sec hotel"><h3>🛏 Tonight</h3><p>${day.d==="2026-12-19"?"On the plane to Tokyo (lands Dec 20, 11:55).":"Home in Mexico."}</p></section>`;
  const sec=window.JPV&&window.JPV.sec,h=sec&&sec.hotels&&sec.hotels[day.night];
  if(!h)return`<section class="pl-sec hotel"><h3>🛏 Tonight in ${esc(HOTEL_CITY[day.night])}</h3><p class="pl-small">🔒 Hotel name, phone and booking numbers are locked. Unlock at the top of this tab.</p></section>`;
  return`<section class="pl-sec hotel"><h3>🛏 Tonight: ${esc(h.name)}</h3><div class="pl-small">${esc(h.nights)}${h.times?" · "+esc(h.times):""}</div>
<div class="hlinks"><a href="${esc(mapUrl(h.maps))}" target="_blank" rel="noopener">${pin} Maps</a><a href="tel:${esc(h.phone.replace(/\s/g,""))}">📞 ${esc(h.phone)}</a></div>
${h.rooms.map(r=>`<div class="code"><div><small>${esc(r[0])}</small><span>${esc(r[1])}</span></div><button class="copy" data-copy="${esc(r[1])}">Copy</button></div>`).join("")}${h.note?`<p class="pl-small">${esc(h.note)}</p>`:""}</section>`;
}
function dayHTML(i){
  const day=DAYS[i],C=CITY[day.city],d=di(day.d),sec=window.JPV&&window.JPV.sec;
  const tl=day.items.map(it=>`<li class="${it.t?"":"untimed"}${it.warn?" warn":""}"><span class="tt">${esc(it.t)}</span><span class="tx">${esc(it.x)}${it.big?`<span class="taxi"><b>${esc(it.big)}</b><small>${esc(it.bigEn||"")}</small></span>`:""}${it.trip?` <button class="tlink" data-trip="${it.trip}">${it.trip[0]==="t"?"🚄 Ticket":it.trip[0]==="f"?"✈ Flight":"🚐 Ride"} ›</button>`:""}</span></li>`).join("");
  let h=`<div class="pl-day" style="--cc:${C.c}">
<div class="pl-banner"><div class="carbox"><b>${i+1}</b><small>日目 day</small></div><div class="pl-bt"><div class="jp">${d.jp} · ${C.jp}</div><div class="en">${d.en} · ${esc(C.en)}</div><div class="ttl">${esc(day.title)}</div></div></div>`;
  if(day.options)h+=`<div class="opts">${day.options.map(o=>`<div class="opt"><b>${esc(o[0])}</b><span>${esc(o[1])}</span></div>`).join("")}</div>`;
  h+=`<ol class="tl">${tl}</ol>`;
  if(day.note)h+=`<p class="pl-note">${esc(day.note)}</p>`;
  const priv=sec&&sec.days&&sec.days[day.d];
  if(priv)h+=`<section class="pl-sec"><h3>🔑 Bookings</h3>${priv.map(r=>r[1]?`<div class="code"><div><small>${esc(r[0])}</small><span>${esc(r[1])}</span></div><button class="copy" data-copy="${esc(r[1])}">Copy</button></div>`:`<p class="pl-small">${esc(r[0])}</p>`).join("")}</section>`;
  if(day.ideas)h+=`<p class="pl-idea">💡 ${esc(day.ideas)}</p>`;
  h+=hotelHTML(day);
  if(day.bil)h+=`<details class="pl-sec tips"><summary>💬 ${esc(day.bilTitle||(day.bil==="general"?"Tips from your brother-in-law":"Ideas for "+CITY[day.bil].en+" from your brother-in-law"))}</summary><ul>${BIL[day.bil].map(([a,b])=>`<li><b>${esc(a)}.</b> ${esc(b)}</li>`).join("")}</ul></details>`;
  if(day.reels)h+=`<section class="pl-sec"><h3>📱 Mom's reels for today</h3><ul class="reels">${day.reels.map(k=>`<li><a href="${esc(REEL[k][1])}" target="_blank" rel="noopener">${esc(REEL[k][0])}</a></li>`).join("")}</ul></section>`;
  h+=shopsHTML(day)+`</div>`;
  return h;
}
function render(){
  if(cur===null)cur=pickToday();
  const sec=window.JPV&&window.JPV.sec,needs=!sec||!sec.hotels;
  const today=todayJST();
  $("plDays").innerHTML=DAYS.map((x,i)=>{const d=di(x.d),C=CITY[x.city];return`<button class="dchip${x.d===today?" today":""}" data-day="${i}" aria-pressed="${i===cur}" style="--cc:${C.c}"><small>${d.wk}</small><b>${d.short}</b><i>${esc(C.jp)}</i></button>`}).join("");
  const C=CITY[DAYS[cur].city];
  $("plStripe").style.background=C.c;
  $("plCity").textContent=C.jp;$("plCityEn").textContent=C.en;
  $("plan").innerHTML=(needs&&window.JPV?window.JPV.unlockBox(sec?"Unlock again to see the hotel and booking details (needed once after this update).":null):"")+dayHTML(cur)+
   `<div class="pl-nav">${cur>0?`<button class="btn light" data-day="${cur-1}">‹ ${di(DAYS[cur-1].d).en}</button>`:"<span></span>"}${cur<DAYS.length-1?`<button class="btn light" data-day="${cur+1}">${di(DAYS[cur+1].d).en} ›</button>`:""}</div>`;
  const on=$("plDays").querySelector("[aria-pressed=true]");if(on)on.scrollIntoView({block:"nearest",inline:"center"});
}
document.addEventListener("click",e=>{
  if(!e.target.closest("#planView"))return;
  const d=e.target.closest("[data-day]");if(d){cur=+d.dataset.day;render();window.scrollTo(0,0);return}
  const t=e.target.closest(".tlink");if(t&&window.Trains){window.Trains.show(t.dataset.trip);return}
});
window.Plan={render,today(){cur=null}};
}
