(()=>{"use strict";
const DATA=window.CHARTLAB_ECON_CALENDAR||{events:[],generated_at:null};
const $=id=>document.getElementById(id);
const TZ="Asia/Ho_Chi_Minh";
const COUNTRY={
 USD:{name:"Mỹ",flag:"🇺🇸"},CNY:{name:"Trung Quốc",flag:"🇨🇳"},EUR:{name:"Eurozone",flag:"🇪🇺"},JPY:{name:"Nhật Bản",flag:"🇯🇵"}
};
const VN={
 "Core PCE Price Index m/m":"Core PCE m/m",
 "Final GDP q/q":"GDP cuối cùng q/q",
 "Final GDP Price Index q/q":"Chỉ số giá GDP cuối cùng q/q",
 "CB Consumer Confidence":"Niềm tin tiêu dùng Conference Board",
 "Monetary Policy Meeting Minutes":"Biên bản họp chính sách tiền tệ",
 "BOJ Gov Ueda Speaks":"Thống đốc BOJ Ueda phát biểu",
 "Tokyo Core CPI y/y":"Core CPI Tokyo y/y",
 "Unemployment Claims":"Số đơn xin trợ cấp thất nghiệp",
 "Crude Oil Inventories":"Tồn kho dầu thô Mỹ",
 "1-y Loan Prime Rate":"LPR 1 năm",
 "5-y Loan Prime Rate":"LPR 5 năm",
 "Consumer Confidence":"Niềm tin tiêu dùng",
 "Foreign Direct Investment ytd/y":"FDI lũy kế y/y"
};
let period="today";
const countries=new Set(["USD","CNY","EUR","JPY"]);

function clean(s){return String(s??"").replace(/\\n/g," ").trim();}
function d(x){return new Date(x);}
function dateKey(x){return new Intl.DateTimeFormat("en-CA",{timeZone:TZ,year:"numeric",month:"2-digit",day:"2-digit"}).format(d(x));}
function nowKey(){return dateKey(Date.now());}
function tomorrowKey(){return dateKey(Date.now()+86400000);}
function timeVN(x){return new Intl.DateTimeFormat("vi-VN",{timeZone:TZ,hour:"2-digit",minute:"2-digit",hour12:false}).format(d(x));}
function dayVN(x){return new Intl.DateTimeFormat("vi-VN",{timeZone:TZ,weekday:"short",day:"2-digit",month:"2-digit"}).format(d(x));}
function titleVN(t){return VN[t]||clean(t);}
function impactLabel(v){return v==="High"?"Trọng yếu":v==="Medium"?"Đáng chú ý":"Thấp";}
function impactClass(v){return v==="High"?"high":v==="Medium"?"medium":"low";}

function marketTags(title,country){
 const s=(title||"").toLowerCase(), tags=[];
 const add=x=>{if(!tags.includes(x))tags.push(x)};
 if(country==="USD"){add("DXY");add("US10Y");add("USD/VND");}
 if(country==="CNY"){add("CNY");add("Hàng hóa");}
 if(country==="EUR"){add("EUR");add("DXY");}
 if(country==="JPY"){add("JPY");add("Tỷ giá châu Á");}
 if(/cpi|pce|ppi|inflation|price/.test(s)){add("Lãi suất");add("Vàng");}
 if(/fed|fomc|interest|rate|powell|boJ|ecb|lpr|policy/i.test(title||""))add("NHTW");
 if(/gdp|pmi|manufact|retail|confidence|industrial/.test(s))add("Chứng khoán");
 if(/oil|crude/.test(s))add("Dầu");
 return tags.slice(0,4);
}

function includeByPeriod(e){
 const k=dateKey(e.date);
 if(period==="today") return k===nowKey();
 if(period==="tomorrow") return k===tomorrowKey();
 if(period==="all") return true;
 const now=Date.now(), start=new Date(now); start.setHours(0,0,0,0);
 const end=start.getTime()+7*86400000;
 return d(e.date).getTime()>=start.getTime()&&d(e.date).getTime()<end;
}
function visibleEvents(){
 const low=$("showLow").checked;
 return (DATA.events||[]).filter(e=>countries.has(e.country)).filter(e=>low||e.impact==="High"||e.impact==="Medium").filter(includeByPeriod).sort((a,b)=>d(a.date)-d(b.date));
}
function renderRows(){
 const rows=visibleEvents();
 $("calendarRows").innerHTML=rows.map(e=>{
   const c=COUNTRY[e.country]||{flag:"",name:e.country};
   const tags=marketTags(e.title,e.country).map(t=>'<span class="ec-tag">'+t+'</span>').join("");
   return '<tr><td class="ec-time">'+timeVN(e.date)+'<span class="ec-sub">'+dayVN(e.date)+'</span></td>'+
    '<td class="ec-country">'+c.flag+' '+c.name+'</td>'+
    '<td><span class="ec-title">'+titleVN(e.title)+'</span><span class="ec-sub">'+clean(e.title)+'</span></td>'+
    '<td><span class="ec-impact '+impactClass(e.impact)+'">● '+impactLabel(e.impact)+'</span></td>'+
    '<td class="ec-actual">'+(clean(e.actual)||"—")+'</td><td>'+(clean(e.forecast)||"—")+'</td><td>'+(clean(e.previous)||"—")+'</td>'+
    '<td><div class="ec-tags">'+tags+'</div></td><td><button class="ec-ics" data-ics="'+encodeURIComponent(JSON.stringify(e))+'">＋ Lịch</button></td></tr>';
 }).join("");
 $("calendarEmpty").hidden=rows.length>0;
 const labels={today:"Hôm nay",tomorrow:"Ngày mai",week:"7 ngày tới",all:"Tất cả tuần"};
 $("calendarTitle").textContent=labels[period];
 $("calendarMeta").textContent=rows.length+" sự kiện · giờ Việt Nam";
 document.querySelectorAll("[data-ics]").forEach(btn=>btn.onclick=()=>downloadICS(JSON.parse(decodeURIComponent(btn.dataset.ics))));
}
function renderNext(){
 const now=Date.now(), end=now+24*3600000;
 const rows=(DATA.events||[]).filter(e=>countries.has(e.country)&&(e.impact==="High"||e.impact==="Medium")).filter(e=>{const t=d(e.date).getTime();return t>=now&&t<=end}).sort((a,b)=>d(a.date)-d(b.date)).slice(0,3);
 $("nextEvents").innerHTML=rows.length?rows.map(e=>{
   const c=COUNTRY[e.country], ms=d(e.date)-Date.now(), h=Math.floor(ms/3600000), m=Math.floor(ms%3600000/60000);
   return '<div class="ec-next '+impactClass(e.impact)+'"><b>'+c.flag+' '+titleVN(e.title)+'</b><small>'+dayVN(e.date)+' · '+timeVN(e.date)+' · '+impactLabel(e.impact)+'</small><div class="ec-countdown">Còn '+h+' giờ '+m+' phút</div></div>';
 }).join(""):'<div class="ec-next"><b>Không có sự kiện trọng yếu trong 24 giờ tới</b><small>Vẫn có thể xem toàn bộ tuần ở bảng bên dưới.</small></div>';
}
function escICS(s){return String(s||"").replace(/\\/g,"\\\\").replace(/,/g,"\\,").replace(/;/g,"\\;").replace(/\n/g,"\\n");}
function fmtICS(dt){return new Date(dt).toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,"");}
function downloadICS(e){
 const start=d(e.date), end=new Date(start.getTime()+30*60000), c=COUNTRY[e.country];
 const text=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//ChartLab//Economic Calendar//VI","BEGIN:VEVENT",
 "UID:"+Date.now()+"@chartlab.phuongtuan","DTSTAMP:"+fmtICS(Date.now()),"DTSTART:"+fmtICS(start),"DTEND:"+fmtICS(end),
 "SUMMARY:"+escICS((c?.flag||"")+" "+titleVN(e.title)),"DESCRIPTION:"+escICS("Dự báo: "+(e.forecast||"—")+" | Kỳ trước: "+(e.previous||"—")),"END:VEVENT","END:VCALENDAR"].join("\r\n");
 const blob=new Blob([text],{type:"text/calendar;charset=utf-8"}), a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download="chartlab-"+e.country+"-"+dateKey(e.date)+".ics"; a.click(); URL.revokeObjectURL(a.href);
}
document.querySelectorAll("[data-period]").forEach(btn=>btn.onclick=()=>{period=btn.dataset.period;document.querySelectorAll("[data-period]").forEach(x=>x.classList.toggle("active",x===btn));renderRows();});
document.querySelectorAll("[data-country]").forEach(cb=>cb.onchange=()=>{cb.checked?countries.add(cb.dataset.country):countries.delete(cb.dataset.country);renderRows();renderNext();});
$("showLow").onchange=renderRows;
renderRows();renderNext();setInterval(renderNext,60000);
})();