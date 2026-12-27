/* ChartLab — runtime QA for the complete 139-entry learning curriculum. */
(function(){
  function run(){
    const groups=[window.CHARTLAB_PATTERNS,window.CHARTLAB_PRICE_ACTION,window.CHARTLAB_CHART_PATTERNS,window.CHARTLAB_VOLUME_PRINCIPLES,window.CHARTLAB_WYCKOFF].map(x=>x||[]);
    const list=groups.flat(),required=['id','name','viName','level','bias','signalType','formation','context','source'];
    const ids=new Set(),missing=[],dupIds=[];
    for(const p of list){
      if(ids.has(p.id))dupIds.push(p.id);else ids.add(p.id);
      const fields=required.filter(k=>p[k]===undefined||p[k]===null||String(p[k]).trim()==='');
      if(fields.length)missing.push({id:p.id,fields});
    }
    const app=document.getElementById('app'),r=location.hash.replace(/^#/,'');
    const p=list.find(x=>r==='/pattern/'+x.id);
    const isCandle=r==='/level/1'||!!(p&&groups[0].includes(p));
    const isLevel2=!!(p&&groups[0].includes(p)&&p.candles===1);
    const actual=app?.querySelectorAll('.lesson-block').length||0;
    const sectionOK=!isCandle||actual===6;
    const notesOK=!isLevel2||(app?.querySelectorAll('.level2-simple-story article').length===3&&!app?.querySelector('.quick-facts,.level2-motion-story,.level2-motion-visual,.hammer-motion-story'));
    const currentText=app?.querySelector('main')?.innerText||'';
    const learning=!/^\/(?:analyzer|history)(?:\/|$)/.test(r);
    const bad=learning?currentText.match(/upxu hướng|downxu hướng|kinh điểnal|giá thấp nhấter|giá cao nhấter|cực trị|TA-Lib|false phá vỡ|preliminary cung|last point of cung|raw giá|mẫu hìnhs/gi)||[]:[];
    const titleOK=!p||app?.querySelector('main h1')?.textContent.trim()===p.name;
    const definitions=window.CHARTLAB_CURATED_COMPARE_DEFS||[];
    const unresolved=definitions.filter(d=>!d.names.every(n=>groups[0].some(p=>p.name===n))).map(d=>d.names);
    const navOK=!learning||!app?.querySelector('main')||(!!app?.querySelector('header.topbar')&&app?.querySelectorAll('#main-content').length===1&&app?.querySelectorAll('main .breadcrumb').length<=1);
    const ok=list.length===139&&groups.map(g=>g.length).join(',')==='61,14,19,14,31'&&!missing.length&&!dupIds.length&&!unresolved.length&&sectionOK&&notesOK&&titleOK&&navOK&&!bad.length;
    const report={ok,total:list.length,byGroup:groups.map(g=>g.length),duplicateIds:dupIds,missingFields:missing,unresolvedPairs:unresolved,currentRoute:r,sectionOK,notesOK,titleOK,navOK,malformedText:bad};
    window.CHARTLAB_QA=report;document.documentElement.dataset.chartlabQa=ok?'pass':'warn';return report;
  }
  document.addEventListener('DOMContentLoaded',()=>setTimeout(run,150));
  window.addEventListener('hashchange',()=>setTimeout(run,150));
  window.addEventListener('load',()=>setTimeout(run,150));
  window.CHARTLAB_RUN_QA=run;
})();
