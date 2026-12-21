(() => {
  const MARKET_PAGE = "./market-data.html";
  const PROFILE_PAGE = "https://phuongtuantaichinh.awarechurn1.chatgpt.site/";

  const style = document.createElement("style");
  style.textContent = `
    .chartlab-profile-link{
      display:flex;align-items:center;gap:9px;margin-left:6px;padding-left:16px;
      border-left:1px solid #e4e7ee;text-decoration:none;color:#343b4c;white-space:nowrap
    }
    .chartlab-profile-mark{
      width:30px;height:30px;border-radius:10px;display:grid;place-items:center;
      background:linear-gradient(135deg,#f7f1ff,#fff7df);border:1px solid #e8dafb;
      color:#6d28d9;font-size:10px;font-weight:900;letter-spacing:.02em
    }
    .chartlab-profile-copy{display:flex;flex-direction:column;line-height:1.12}
    .chartlab-profile-copy b{font-size:12px;color:#292f3d}
    .chartlab-profile-copy small{font-size:9px;color:#9a7a22;margin-top:3px;font-weight:750}
    .chartlab-profile-link:hover .chartlab-profile-mark{transform:translateY(-1px);box-shadow:0 8px 18px rgba(109,40,217,.12)}
    .chartlab-profile-link:hover .chartlab-profile-copy b{color:#6d28d9}
    .chartlab-grouped-nav{display:flex;align-items:center;gap:8px;margin-left:auto}
    .chartlab-nav-group{position:relative}
    .chartlab-nav-trigger{
      border:0;background:transparent;color:#3f4656;cursor:pointer;padding:10px 12px;
      border-radius:10px;font:inherit;font-weight:650;white-space:nowrap;display:flex;align-items:center;gap:7px
    }
    .chartlab-nav-trigger:hover,.chartlab-nav-group.open>.chartlab-nav-trigger{background:#f7f5ff;color:#5c48ca}
    .chartlab-nav-trigger .chev{font-size:10px;transition:transform .18s ease}
    .chartlab-nav-group.open .chev{transform:rotate(180deg)}
    .chartlab-dropdown{
      position:absolute;top:calc(100% + 8px);left:0;min-width:250px;padding:8px;background:#fff;
      border:1px solid #e7e9f0;border-radius:14px;box-shadow:0 18px 42px rgba(29,25,61,.14);
      opacity:0;visibility:hidden;transform:translateY(-5px);transition:.16s ease;z-index:120
    }
    .chartlab-nav-group:hover>.chartlab-dropdown,.chartlab-nav-group.open>.chartlab-dropdown{
      opacity:1;visibility:visible;transform:translateY(0)
    }
    .chartlab-dropdown button,.chartlab-dropdown a{
      width:100%;border:0;background:transparent;text-align:left;display:flex;flex-direction:column;
      padding:10px 11px;border-radius:10px;color:#343b4c;cursor:pointer;text-decoration:none;font:inherit
    }
    .chartlab-dropdown button:hover,.chartlab-dropdown a:hover{background:#f7f5ff;color:#5c48ca}
    .chartlab-dropdown b{font-size:13px}.chartlab-dropdown small{font-size:11px;color:#8a91a0;margin-top:2px}
    .chartlab-dropdown .practice{margin-top:6px;border-top:1px solid #eceef4;padding-top:8px}
    .chartlab-dropdown .practice button{background:#fff8e9;color:#a87500;font-weight:800}
    .chartlab-dropdown .practice button:hover{background:#fff2cf}
    .chartlab-tech-home-quick{
      position:fixed;right:20px;bottom:22px;z-index:88;border:1px solid #ddd6fe;background:rgba(255,255,255,.96);
      color:#5b21b6;border-radius:999px;padding:10px 14px;box-shadow:0 12px 30px rgba(76,29,149,.14);
      font:inherit;font-size:12px;font-weight:850;cursor:pointer;backdrop-filter:blur(10px)
    }
    .chartlab-tech-home-quick:hover{background:#f7f2ff;transform:translateY(-1px)}
    @media(max-width:980px){
      .chartlab-grouped-nav{display:none}
      .chartlab-profile-link{margin-left:auto;padding-left:12px}
      .chartlab-profile-copy small{display:none}
    }
    @media(max-width:560px){
      .chartlab-profile-copy b{font-size:10px}
      .chartlab-profile-mark{width:27px;height:27px;border-radius:9px}
    }
  `;
  document.head.appendChild(style);

  const techItems = [
    ["/level/1","Học","Học theo Level"],
    ["/library","Mẫu hình","Tra cứu mẫu hình"],
    ["/history","Lịch sử","Xem lại phân tích"],
    ["/methodology","Phương pháp","Nguyên tắc & nguồn"]
  ];

  const marketItems = [
    ["all","Tổng quan","Toàn bộ dữ liệu"],
    ["macro","Vĩ mô","GDP · CPI · PMI · FDI"],
    ["money","Tiền tệ","Tín dụng · M2 · Lãi suất"],
    ["commodity","Hàng hóa","Dầu · Thép · Vàng · Nông sản"],
    ["global","Quốc tế","Lợi suất · Fed · CPI Mỹ"],
    ["calendar","📅 Lịch kinh tế","Mỹ · Trung Quốc · EU · Nhật"]
  ];

  function goRoute(path){ location.hash = "#" + path; }
  function goMarket(group){ if(group==="calendar"){ window.location.href="./economic-calendar.html"; return; } window.location.href = MARKET_PAGE + (group && group!=="all" ? "?group="+encodeURIComponent(group) : ""); }

  function createGroupedNav(){
    const wrap = document.createElement("div");
    wrap.className = "chartlab-grouped-nav";
    wrap.innerHTML = `
      <div class="chartlab-nav-group" data-menu="market">
        <button class="chartlab-nav-trigger" type="button">Dữ liệu Vĩ mô – Tiền tệ – Hàng hóa <span class="chev">▼</span></button>
        <div class="chartlab-dropdown">
          ${marketItems.map(([group,title,sub])=>`<button type="button" data-market-group="${group}"><b>${title}</b><small>${sub}</small></button>`).join("")}
        </div>
      </div>
      <div class="chartlab-nav-group" data-menu="technical">
        <button class="chartlab-nav-trigger" type="button">Phân tích kỹ thuật <span class="chev">▼</span></button>
        <div class="chartlab-dropdown">
          ${techItems.map(([path,title,sub])=>`<button type="button" data-tech-route="${path}"><b>${title}</b><small>${sub}</small></button>`).join("")}
          <div class="practice"><button type="button" data-tech-route="/analyzer"><b>▣ Phân tích chart</b><small>Thực hành trên chart thực tế</small></button></div>
        </div>
      </div>
    `;
    wrap.querySelectorAll("[data-tech-route]").forEach(btn => btn.addEventListener("click",()=>goRoute(btn.dataset.techRoute)));
    wrap.querySelectorAll("[data-market-group]").forEach(btn => btn.addEventListener("click",()=>goMarket(btn.dataset.marketGroup)));
    wrap.querySelectorAll(".chartlab-nav-trigger").forEach(btn => btn.addEventListener("click",(e)=>{
      e.stopPropagation();
      const group=btn.closest(".chartlab-nav-group");
      document.querySelectorAll(".chartlab-nav-group.open").forEach(x=>{if(x!==group)x.classList.remove("open")});
      group.classList.toggle("open");
    }));
    return wrap;
  }

  function syncDesktop(){
    const topbar = document.querySelector(".topbar-inner");
    const brand = topbar?.querySelector(".brand");
    const oldNav = topbar?.querySelector(".nav-links");
    const analyze = topbar?.querySelector(".analyze-nav");
    if(!topbar || !oldNav) return;

    if(brand && !brand.dataset.marketHomeBound){
      brand.dataset.marketHomeBound="1";
      brand.setAttribute("aria-label","Về giao diện Dữ liệu thị trường");
      brand.addEventListener("click",(e)=>{
        e.preventDefault();
        e.stopPropagation();
        window.location.href=MARKET_PAGE;
      },true);
    }

    if(brand && !topbar.querySelector(".chartlab-profile-link")){
      const profile=document.createElement("a");
      profile.className="chartlab-profile-link";
      profile.href=PROFILE_PAGE;
      profile.target="_blank";
      profile.rel="noopener noreferrer";
      profile.setAttribute("aria-label","Về Phương Tuấn — mở trang giới thiệu trong tab mới");
      profile.innerHTML='<span class="chartlab-profile-mark" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none"><circle cx="12" cy="8" r="3.2" stroke="currentColor" stroke-width="1.8"/><path d="M5.5 19c.7-3.2 3.1-5 6.5-5s5.8 1.8 6.5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></span><span class="chartlab-profile-copy"><b>Về Phương Tuấn</b><small>Giới thiệu ↗</small></span>';
      brand.insertAdjacentElement("afterend",profile);
    }

    let grouped = topbar.querySelector(".chartlab-grouped-nav");
    if(!grouped){
      grouped = createGroupedNav();
      oldNav.insertAdjacentElement("beforebegin",grouped);
    }
    oldNav.style.display = "none";
    if(analyze) analyze.style.display = "none";
  }

  function syncMobile(){
    const nav = document.querySelector(".mobile-nav");
    if(!nav) return;
    // Mobile giữ các nút truy cập nhanh hiện có; dữ liệu được thêm nếu chưa có.
    if(!nav.querySelector(".chartlab-market-mobile")){
      const btn=document.createElement("button");
      btn.type="button"; btn.className="chartlab-market-mobile";
      btn.innerHTML="<b>▥</b><span>Dữ liệu</span>";
      btn.addEventListener("click",()=>goMarket("all"));
      nav.appendChild(btn);
    }
  }

  const commonLessonReplacements = [
    [/MẪU HÌNHS/gi,'MẪU HÌNH'],
    [/\bMọi cấp\b/g,'tất cả'],
    [/\bCốt lõi\b/g,'nền tảng'],
    [/\bTrung cấp\b/g,'ứng dụng'],
    [/\bNâng cao\b/g,'chuyên sâu'],
    [/\bcực trị\b/gi,'biên'],
    [/\bprior trend\b/gi,'xu hướng trước đó'],
    [/\buptrend\b/gi,'xu hướng tăng'],
    [/\bdowntrend\b/gi,'xu hướng giảm'],
    [/\bfollow-through\b/gi,'diễn biến xác nhận'],
    [/\breversal\b/gi,'đảo chiều'],
    [/\bcontinuation\b/gi,'tiếp diễn'],
    [/\bbreakout\b/gi,'phá vỡ'],
    [/\bcontext\b/gi,'bối cảnh'],
    [/\bconfirmation\b/gi,'xác nhận'],
    [/\bmomentum\b/gi,'động lượng'],
    [/\bshadow\b/gi,'bóng nến'],
    [/\brange\b/gi,'biên độ'],
    [/\bCANDLES\b/gi,'NẾN'],
    [/\bBULLISH\b/gi,'TĂNG GIÁ'],
    [/\bBEARISH\b/gi,'GIẢM GIÁ'],
    [/\bNEUTRAL\b/gi,'TRUNG TÍNH'],
    [/\bDouble Candle\b/gi,'nến đôi'],
    [/\bTriple Candle\b/gi,'ba nến'],
    [/\bMulti Candle\b/gi,'tổ hợp nhiều nến'],
    [/\bLEVEL\s+(0?\d+)\b/gi,'CẤP ĐỘ $1'],
    [/\bconsolidation\b/gi,'vùng tích lũy / đi ngang'],
    [/\bdependent\b/gi,'phụ thuộc'],
    [/\bcandidate\b/gi,'mẫu nghi vấn'],
    [/\bscreenshot\b/gi,'ảnh biểu đồ'],
    [/\bconfidence\b/gi,'độ tin cậy'],
    [/\bprior advance\b/gi,'nhịp tăng trước đó'],
    [/\bprior decline\b/gi,'nhịp giảm trước đó'],
    [/\bsideways?\b/gi,'đi ngang'],
    [/\btrading range\b/gi,'vùng đi ngang'],
    [/\brejection\b/gi,'sự từ chối giá'],
    [/\bbias\b/gi,'thiên hướng'],
    [/\bswing structure\b/gi,'cấu trúc dao động'],
    [/\bhigher high\b/gi,'đỉnh sau cao hơn'],
    [/\bhigher low\b/gi,'đáy sau cao hơn'],
    [/\blower high\b/gi,'đỉnh sau thấp hơn'],
    [/\blower low\b/gi,'đáy sau thấp hơn'],
    [/\bdirectional\b/gi,'có hướng rõ ràng'],
    [/\bendpoint\b/gi,'điểm biên'],
    [/\bmove\b/gi,'nhịp giá'],
    [/\bthesis\b/gi,'luận điểm'],
    [/\bcrop(?:ped)?\b/gi,'cắt ảnh'],
    [/\bAt\s+(?=xu hướng|vùng)/g,'tại '],
    [/\bAI\b/g,'bộ phân tích'],

    /* Level 06–09: terminology shared across Price Action / Patterns / Volume / Wyckoff */
    [/\bPrice Action\b/gi,'hành động giá'],
    [/\bMarket Structure\b/gi,'cấu trúc thị trường'],
    [/\bTrend Structure\b/gi,'cấu trúc xu hướng'],
    [/\bSupport\s*&\s*Resistance\b/gi,'hỗ trợ & kháng cự'],
    [/\bSupport\/Resistance\b/gi,'hỗ trợ/kháng cự'],
    [/\bFalse Breakout\b/gi,'phá vỡ giả'],
    [/\bPullback\b/gi,'nhịp hồi'],
    [/\bRetest\b/gi,'kiểm định lại'],
    [/\bImpulse\b/gi,'nhịp đẩy'],
    [/\bTrendline\b/gi,'đường xu hướng'],
    [/\bPrice Channel\b/gi,'kênh giá'],
    [/\bChannels\b/gi,'kênh giá'],
    [/\bCompression\b/gi,'co hẹp'],
    [/\bExpansion\b/gi,'mở rộng'],
    [/\bConfluence\b/gi,'hội tụ tín hiệu'],
    [/\bLiquidity Sweep\b/gi,'quét thanh khoản'],
    [/\bSwing High\b/gi,'đỉnh dao động'],
    [/\bSwing Low\b/gi,'đáy dao động'],

    [/\bChart Patterns\b/gi,'mẫu hình giá'],
    [/\bChart Pattern\b/gi,'mẫu hình giá'],
    [/\bContinuation Patterns\b/gi,'mẫu hình tiếp diễn'],
    [/\bReversal Patterns\b/gi,'mẫu hình đảo chiều'],

    [/\bVolume Analysis\b/gi,'phân tích khối lượng'],
    [/\bVolume Principles\b/gi,'nguyên tắc khối lượng'],
    [/\bPrice\s*\+\s*Volume\b/gi,'giá + khối lượng'],
    [/\bVolume Climax\b/gi,'cao trào khối lượng'],
    [/\bVolume Dry[- ]?up\b/gi,'cạn kiệt khối lượng'],
    [/\bBreakout Volume\b/gi,'khối lượng khi phá vỡ'],

    [/\bWyckoff Method\b/gi,'phương pháp Wyckoff'],
    [/\bWyckoff Price Cycle\b/gi,'chu kỳ giá Wyckoff'],
    [/\b3 Laws\b/gi,'3 quy luật'],
    [/\bLaw of Supply\s*&\s*Demand\b/gi,'quy luật cung và cầu'],
    [/\bLaw of Cause\s*&\s*Effect\b/gi,'quy luật nguyên nhân và kết quả'],
    [/\bLaw of Effort\s*vs\s*Result\b/gi,'quy luật nỗ lực và kết quả'],
    [/\bSupply\s*&\s*Demand\b/gi,'cung và cầu'],
    [/\bCause\s*&\s*Effect\b/gi,'nguyên nhân và kết quả'],
    [/\bEffort\s*vs\s*Result\b/gi,'nỗ lực và kết quả'],
    [/\bSupply\b/gi,'cung'],
    [/\bDemand\b/gi,'cầu'],
    [/\bSchematics\b/gi,'sơ đồ'],
    [/\bSchematic\b/gi,'sơ đồ'],
    [/\bre-accumulation\b/gi,'tái tích lũy'],
    [/\bre-distribution\b/gi,'tái phân phối'],
    [/\bAccumulation\b/gi,'tích lũy'],
    [/\bDistribution\b/gi,'phân phối'],
    [/\bPhase\s*A[–-]E\b/gi,'giai đoạn A–E'],
    [/\bPhase\s+([A-E])\b/gi,'giai đoạn $1'],
    [/\bEvents\b/gi,'sự kiện'],
    [/\bStopping\b/gi,'dừng xu hướng'],
    [/\bBuilding Cause\b/gi,'xây nền'],
    [/\bTesting\b/gi,'kiểm định'],
    [/\bDominance\b/gi,'chiếm ưu thế'],
    [/\bLaws\b/gi,'các quy luật'],
    [/\bVerified\b/gi,'đã xác minh'],
    [/\bTRADING BIÊN ĐỘ\b/gi,'GIAO DỊCH TRONG BIÊN ĐỘ'],
    [/\bPrice\b/gi,'giá'],
    [/\bVolume\b/gi,'khối lượng'],
    [/\bTrend\b/gi,'xu hướng'],
    [/\bTrading\b/gi,'giao dịch'],
    [/\bCore\b/gi,'nền tảng'],
    [/\bIntermediate\b/gi,'ứng dụng'],
    [/\bAdvanced\b/gi,'chuyên sâu'],
    [/\bMarkup\b/gi,'giai đoạn tăng giá'],
    [/\bMarkdown\b/gi,'giai đoạn giảm giá']
  ];

  function capitalizeSentenceStarts(value=''){
    let s=String(value||'');
    // Start of text node.
    s=s.replace(/^(\s*)(\p{Ll})/u,(m,a,b)=>a+b.toUpperCase());
    // Start of a new sentence after punctuation.
    s=s.replace(/([.!?]\s+)(\p{Ll})/gu,(m,a,b)=>a+b.toUpperCase());
    // Labels after numbered steps such as "3 · giá..." or "02. giá...".
    s=s.replace(/(\b\d{1,2}\s*[·.)-]\s+)(\p{Ll})/gu,(m,a,b)=>a+b.toUpperCase());
    // Bulleted labels.
    s=s.replace(/([•·]\s+)(\p{Ll})/gu,(m,a,b)=>a+b.toUpperCase());
    return s;
  }

  function normalizeLessonUi(){
    const root=document.getElementById('app');
    if(!root) return;
    const route=location.hash.replace(/^#/,'');
    if(route==='/' || route==='' || /^\/analyzer(?:\/|$)/.test(route)) return;

    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    const nodes=[];
    while(walker.nextNode()) nodes.push(walker.currentNode);
    for(const node of nodes){
      let s=node.nodeValue||'';
      const original=s;
      for(const [re,to] of commonLessonReplacements) s=s.replace(re,to);
      s=s.replace(/\bTA-Lib[^.。!?]*(?:[.。!?]|$)/gi,' ');
      s=s.replace(/\s{2,}/g,' ');
      s=capitalizeSentenceStarts(s);
      if(s!==original) node.nodeValue=s;
    }

    const uncertainNames=new Set([
      'Concealing Baby Swallow','Mat Hold','Three-Line Strike','Breakaway','Belt-hold',
      'Rising/Falling Three Methods','Modified Hikkake Pattern','Advance Block',
      'Three Inside Up/Down','Three Outside Up/Down'
    ]);
    const routeLevelMatch=route.match(/^\/level\/(\d+)/);
    const levelText=(root.innerText||'').match(/Cấp độ\s*0?(\d+)/i);
    const levelNum=Number(routeLevelMatch?.[1]||levelText?.[1]||0);
    if(levelNum && !root.querySelector('.lesson-topnav')){
      const host=root.querySelector('.page-wrap')||root.querySelector('#main-content')||root.firstElementChild;
      if(host){
        const isOverview=!!routeLevelMatch;
        const nav=document.createElement('div');
        nav.className='lesson-topnav '+(isOverview?'level-overview-nav':'layered-lesson-nav')+' runtime-level-nav';
        nav.innerHTML=isOverview
          ? '<button class="lesson-back-home tech-home-button" data-nav="/">← Phân tích kỹ thuật</button><div class="breadcrumb technical-breadcrumb"><button class="link-button" data-nav="/">Phân tích kỹ thuật</button><span>›</span><b>Cấp độ '+String(levelNum).padStart(2,'0')+'</b></div>'
          : '<div class="lesson-nav-actions"><button class="lesson-back-home tech-home-button" data-nav="/">← Phân tích kỹ thuật</button><button class="lesson-back-level" data-nav="/level/'+levelNum+'">← Cấp độ '+String(levelNum).padStart(2,'0')+'</button></div>';
        host.prepend(nav);
      }
    }

    root.querySelectorAll('.pattern-card').forEach(card=>{
      const name=(card.querySelector('h3')?.textContent||'').trim();
      const sub=card.querySelector('h4');
      if(!sub) return;
      const vi=(sub.textContent||'').trim();
      if(uncertainNames.has(name)){ sub.textContent=''; sub.style.display='none'; return; }
      if(vi){
        const parts=vi.split(/\s*[—–-]\s*/).map(x=>x.trim()).filter(Boolean);
        if(parts.length>1 && parts[0].toLowerCase()===name.toLowerCase()){
          sub.textContent=parts.slice(1).join(' — ');
        }
      }
    });

    root.querySelectorAll('.quick-facts .qf-row b,.aside-warning h3,.compare-v2-head h3').forEach(el=>{
      const t=(el.textContent||'').trim();
      const parts=t.split(/\s*[—–-]\s*/).map(x=>x.trim()).filter(Boolean);
      if(parts.length>=3 && parts[0].toLowerCase()===parts[1].toLowerCase()){
        el.textContent=[parts[0],...parts.slice(2)].join(' — ');
      }
    });
  }

  function syncTechnicalQuickHome(){
    const route=location.hash.replace(/^#/, "");
    const root=document.getElementById('app');
    const patternMatch=route.match(/^\/pattern\/([^/]+)/);
    const levelMatch=route.match(/^\/level\/(\d+)/);
    const compareMatch=route.match(/^\/compare\/([^/]+)\/([^/]+)/);
    const candleCount = patternMatch || compareMatch
      ? ((window.CHARTLAB_PATTERNS||[]).find(p=>p.id===(patternMatch?.[1]||compareMatch?.[1]))?.candles || null)
      : null;
    const candlestickLevel=candleCount ? (candleCount===1?2:candleCount===2?3:candleCount===3?4:5) : null;
    const textLevel=(root?.innerText||'').match(/Cấp độ\s*0?(\d+)/i);
    const currentLevel=Number(levelMatch?.[1]||candlestickLevel||textLevel?.[1]||0);
    const isLearning=!!currentLevel;
    let btn=document.querySelector(".chartlab-tech-home-quick");
    if(!isLearning){
      btn?.remove();
      return;
    }
    const onOverview=!!levelMatch;
    const targetRoute = onOverview ? "/" : "/level/"+currentLevel;
    const targetText = onOverview ? "← Phân tích kỹ thuật" : "← Cấp độ "+String(currentLevel).padStart(2,"0");

    if(!btn){
      btn=document.createElement("button");
      btn.type="button";
      btn.className="chartlab-tech-home-quick";
      document.body.appendChild(btn);
    }
    if(btn.textContent!==targetText) btn.textContent=targetText;
    const nextLabel=onOverview?"Về trang Phân tích kỹ thuật":"Về cấp độ gần nhất";
    if(btn.getAttribute("aria-label")!==nextLabel) btn.setAttribute("aria-label",nextLabel);
    if(btn.dataset.targetRoute!==targetRoute){
      btn.dataset.targetRoute=targetRoute;
      btn.onclick=()=>goRoute(btn.dataset.targetRoute||"/");
    }

    document.querySelectorAll(".breadcrumb button,.breadcrumb a,.breadcrumb span").forEach((el,idx)=>{
      if(idx===0 && /^ChartLab$/i.test((el.textContent||"").trim())){
        el.textContent="Phân tích kỹ thuật";
      }
    });
  }

  function sync(){ syncDesktop(); syncMobile(); normalizeLessonUi(); syncTechnicalQuickHome(); }
  sync();
  let syncFrame=0;
  const obs = new MutationObserver(()=>{
    if(syncFrame) return;
    syncFrame=requestAnimationFrame(()=>{
      syncFrame=0;
      sync();
    });
  });
  obs.observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener("click",()=>document.querySelectorAll(".chartlab-nav-group.open").forEach(x=>x.classList.remove("open")));
})();