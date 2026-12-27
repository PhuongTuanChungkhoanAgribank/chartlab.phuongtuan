(()=>{"use strict";
const DATA=window.CHARTLAB_ECON_CALENDAR||{events:[],generated_at:null};
const $=id=>document.getElementById(id);
const TZ="Asia/Ho_Chi_Minh";
const COUNTRY={
 USD:{name:"Mỹ",flag:"🇺🇸"},CNY:{name:"Trung Quốc",flag:"🇨🇳"},EUR:{name:"Eurozone",flag:"🇪🇺"},JPY:{name:"Nhật Bản",flag:"🇯🇵"}
};
const VN={
 "Core PCE Price Index m/m":"Core PCE m/m",
 "PCE Price Index m/m":"PCE m/m",
 "PCE Price Index y/y":"PCE y/y",
 "Core PCE Price Index y/y":"Core PCE y/y",
 "ECB Deposit Facility Rate":"Lãi suất tiền gửi ECB",
 "Final GDP q/q":"GDP thực (ước tính lần 3, quý, năm hóa)",
 "Final GDP Price Index q/q":"Chỉ số giá GDP (ước tính lần 3, quý, năm hóa)",
 "CB Consumer Confidence":"Niềm tin tiêu dùng Conference Board",
 "Monetary Policy Meeting Minutes":"Biên bản họp chính sách tiền tệ",
 "BOJ Gov Ueda Speaks":"Thống đốc BOJ Ueda phát biểu",
 "Tokyo Core CPI y/y":"CPI lõi Tokyo (loại thực phẩm tươi sống, YoY)",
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
const keyFormat=new Intl.DateTimeFormat("en-CA",{timeZone:TZ,year:"numeric",month:"2-digit",day:"2-digit"});
function dateKey(x){const p=Object.fromEntries(keyFormat.formatToParts(d(x)).map(v=>[v.type,v.value]));return p.year+"-"+p.month+"-"+p.day;}
function nowKey(){return dateKey(Date.now());}
function shiftDay(key,n){const dt=new Date(key+"T00:00:00Z");dt.setUTCDate(dt.getUTCDate()+n);return dt.toISOString().slice(0,10);}
function monday(key){return shiftDay(key,-((new Date(key+"T00:00:00Z").getUTCDay()+6)%7));}
function monthOffset(key,n){const dt=new Date(key.slice(0,7)+"-01T00:00:00Z");dt.setUTCMonth(dt.getUTCMonth()+n);return dt.toISOString().slice(0,10);}
function periodBounds(name,today,customStart,customEnd){
 const week=monday(today), month=monthOffset(today,0);
 switch(name){
 case "today":return [today,today];
 case "tomorrow":return [shiftDay(today,1),shiftDay(today,1)];
 case "next7":return [today,shiftDay(today,6)];
 case "week":return [week,shiftDay(week,6)];
 case "lastweek":return [shiftDay(week,-7),shiftDay(week,-1)];
 case "month":return [month,shiftDay(monthOffset(month,1),-1)];
 case "lastmonth":return [monthOffset(month,-1),shiftDay(month,-1)];
 case "custom":return [customStart,customEnd];
 default:return ["",""];
 }
}
function esc(s){return clean(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function searchKey(s){return clean(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").toLowerCase();}
function hasActual(e){return clean(e.actual)!==""&&!/^(?:—|-|n\/a)$/i.test(clean(e.actual));}
function eventStatus(e){return hasActual(e)?"published":d(e.date).getTime()>Date.now()?"upcoming":"missing";}
function displayDate(k){return k?k.split("-").reverse().join("/"):"";}
function periodLabel(value){
 const s=clean(value);
 if(/^\d{4}-Q[1-4]$/.test(s))return "Quý "+s.slice(-1)+"/"+s.slice(0,4);
 if(/^\d{4}-\d{2}\/\d{2}$/.test(s))return "T"+s.slice(5,7)+"–T"+s.slice(8,10)+"/"+s.slice(0,4);
 return displayDate(s);
}
function actualCell(e){const val=esc(e.actual)||"—";if(!hasActual(e))return "—";let url="";try{const u=new URL(e.actual_url);if(u.protocol==="https:"&&["www.bea.gov","bea.gov","www.forexfactory.com","forexfactory.com","www.bls.gov","www.ecb.europa.eu","www.chinamoney.com.cn","economy-finance.ec.europa.eu","mediacenter.adp.com","www.conference-board.org","www.richmondfed.org","www.census.gov","www.dol.gov","www.eia.gov","www.boj.or.jp","www.stat.go.jp","www.mlit.go.jp","www.mofcom.gov.cn","www.destatis.de"].includes(u.hostname))url=u.href;}catch{}return (url?'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+val+'</a>':val)+(e.actual_source?'<span class="ec-sub">'+esc(e.actual_source)+'</span>':"");}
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

function activeBounds(){return periodBounds(period,nowKey(),$("rangeStart").value,$("rangeEnd").value);}
function includeByPeriod(e){
 const k=dateKey(e.date),[start,end]=activeBounds();
 return (!start||k>=start)&&(!end||k<=end);
}
function visibleEvents(){
 const low=$("showLow").checked, q=searchKey($("eventSearch").value), status=$("eventStatus").value;
 return (DATA.events||[]).filter(e=>Number.isFinite(d(e.date).getTime())&&countries.has(e.country))
 .filter(e=>low||e.impact==="High"||e.impact==="Medium")
 .filter(includeByPeriod)
 .filter(e=>!q||searchKey([e.title,titleVN(e.title),COUNTRY[e.country]?.name,e.country,e.reference_period].join(" ")).includes(q))
 .filter(e=>status==="all"||eventStatus(e)===status)
 .sort((a,b)=>d(a.date)-d(b.date));
}
function renderRows(){
 const rows=visibleEvents(), labels={today:"Hôm nay",tomorrow:"Ngày mai",next7:"7 ngày tới",week:"Tuần này",lastweek:"Tuần trước",month:"Tháng này",lastmonth:"Tháng trước",all:"Toàn bộ lịch sử",custom:"Khoảng ngày tùy chọn"};
 const statusLabels={published:"Đã có số liệu",upcoming:"Chưa đến giờ",missing:"Đã qua · chưa có số liệu"};
 $("calendarRows").innerHTML=rows.map((e,i)=>{
   const c=COUNTRY[e.country], status=eventStatus(e), tags=marketTags(e.title,e.country).map(t=>'<span class="ec-tag">'+esc(t)+'</span>').join("");
   const ref=e.reference_period?'<span class="ec-sub">Kỳ '+esc(periodLabel(e.reference_period))+'</span>':"";
   return '<tr><td class="ec-time">'+timeVN(e.date)+'<span class="ec-sub">'+dayVN(e.date)+'/'+dateKey(e.date).slice(0,4)+'</span></td>'+
    '<td class="ec-country">'+c.flag+' '+c.name+'</td>'+
    '<td><span class="ec-title">'+esc(titleVN(e.title))+'</span><span class="ec-sub">'+esc(e.title)+'</span>'+ref+'</td>'+
    '<td><span class="ec-impact '+impactClass(e.impact)+'">● '+impactLabel(e.impact)+'</span></td>'+
    '<td class="ec-actual">'+actualCell(e)+'</td><td>'+(esc(e.forecast)||"—")+'</td><td>'+(esc(e.previous)||"—")+'</td>'+
    '<td><span class="ec-status '+status+'">'+statusLabels[status]+'</span></td>'+
    '<td><div class="ec-tags">'+tags+'</div></td><td>'+(status==="upcoming"?'<button class="ec-ics" data-ics="'+i+'">＋ Lịch</button>':"")+'</td></tr>';
 }).join("");
 $("calendarEmpty").hidden=rows.length>0;
 const [start,end]=activeBounds(), dateRange=start||end?" · "+(displayDate(start)||"Không giới hạn")+" – "+(displayDate(end)||"Không giới hạn"):"";
 $("calendarTitle").textContent=labels[period];
 let updated=DATA.last_fetch_at||DATA.generated_at;
 $("calendarMeta").textContent=rows.length+" sự kiện · giờ Việt Nam"+dateRange+(updated?" · Nguồn lịch cập nhật: "+displayDate(dateKey(updated))+" "+timeVN(updated):" · Chưa đồng bộ nguồn lịch")+(DATA.feed_error?" · Nguồn tạm lỗi, đang hiện dữ liệu đã lưu":"");
 $("calendarEmpty").textContent=start&&end&&start>end?"Ngày bắt đầu phải trước hoặc bằng ngày kết thúc.":"Không có sự kiện trong dữ liệu đã lưu phù hợp với bộ lọc. Dữ liệu lịch sử có thể chưa đầy đủ.";
 document.querySelectorAll("[data-ics]").forEach(btn=>btn.onclick=()=>downloadICS(rows[Number(btn.dataset.ics)]));
}
function renderNext(){
 const now=Date.now(), end=now+24*3600000;
 const rows=(DATA.events||[]).filter(e=>countries.has(e.country)&&(e.impact==="High"||e.impact==="Medium")).filter(e=>{const t=d(e.date).getTime();return t>=now&&t<=end}).sort((a,b)=>d(a.date)-d(b.date)).slice(0,3);
 $("nextEvents").innerHTML=rows.length?rows.map(e=>{
   const c=COUNTRY[e.country], ms=d(e.date)-Date.now(), h=Math.floor(ms/3600000), m=Math.floor(ms%3600000/60000);
   return '<div class="ec-next '+impactClass(e.impact)+'"><b>'+c.flag+' '+esc(titleVN(e.title))+'</b><small>'+dayVN(e.date)+' · '+timeVN(e.date)+' · '+impactLabel(e.impact)+'</small><div class="ec-countdown">Còn '+h+' giờ '+m+' phút</div></div>';
 }).join(""):'<div class="ec-next"><b>Không có sự kiện trọng yếu trong 24 giờ tới</b><small>Có thể xem các sự kiện đã lưu ở bảng bên dưới.</small></div>';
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
document.querySelectorAll("[data-period]").forEach(btn=>btn.onclick=()=>{period=btn.dataset.period;$("customRange").hidden=period!=="custom";document.querySelectorAll("[data-period]").forEach(x=>x.classList.toggle("active",x===btn));renderRows();});
document.querySelectorAll("[data-country]").forEach(cb=>cb.onchange=()=>{cb.checked?countries.add(cb.dataset.country):countries.delete(cb.dataset.country);renderRows();renderNext();});
$("showLow").onchange=renderRows;
$("rangeStart").value=nowKey();$("rangeEnd").value=nowKey();
$("eventSearch").oninput=renderRows;
$("eventStatus").onchange=$("rangeStart").onchange=$("rangeEnd").onchange=renderRows;
renderRows();renderNext();setInterval(()=>{renderRows();renderNext();},60000);
})();
