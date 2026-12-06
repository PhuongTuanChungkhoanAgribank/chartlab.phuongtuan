/* ChartLab — lightweight runtime QA for candlestick curriculum */
(function(){
  function run(){
    const list=window.CHARTLAB_PATTERNS||window.patterns||[];
    const required=['id','name','viName','candles','bias','signalType','formation','context'];
    const ids=new Set(), dupIds=[], missing=[];
    for(const p of list){
      if(ids.has(p.id)) dupIds.push(p.id); else ids.add(p.id);
      const miss=required.filter(k=>p[k]===undefined||p[k]===null||String(p[k]).trim()==='');
      if(miss.length) missing.push({id:p.id,name:p.name,fields:miss});
    }
    const notes=window.CHARTLAB_CURATED_LESSON_NOTES||{};
    const bespoke=new Set([
      'Hammer','Hanging Man','Inverted Hammer','Shooting Star','Doji',
      'Dragonfly Doji','Gravestone Doji','Long-Legged Doji','Spinning Top','Marubozu',
      'Belt-hold','Closing Marubozu','High-Wave Candle','Long Line Candle','Short Line Candle',
      'Takuri','Rickshaw Man'
    ]);
    const uncovered=list.filter(p=>!bespoke.has(p.name)&&!notes[p.name]).map(p=>({id:p.id,name:p.name}));
    const defs=window.CHARTLAB_CURATED_COMPARE_DEFS||[];
    const unresolvedPairs=defs.filter(d=>!d.names.every(n=>list.some(p=>p.name===n))).map(d=>d.names);
    const byCandles=list.reduce((a,p)=>{a[p.candles]=(a[p.candles]||0)+1;return a;},{});
    const app=document.getElementById('app');
    const route=location.hash.replace(/^#/,'');
    const isCandlestickLesson=location.hash==='#/level/1'||location.hash.startsWith('#/pattern/');
    const isTechnical=!!app && route!=='' && route!=='/' && !/^\/analyzer(?:\/|$)/.test(route);
    const sectionCount=isCandlestickLesson&&app?app.querySelectorAll('.lesson-block').length:null;
    const technicalTerms=[
      'geometry','prior trend','prior advance','prior decline','context','follow-through','confidence','candidate',
      'reversal','continuation','breakout','invalidation','bullish','bearish','neutral','sideway','rejection',
      'bias','swing structure','higher high','higher low','lower high','lower low','real body','shadow','range',
      'consolidation','penetration','scanner','implementation','boundary',
      'price action','market structure','trend structure','chart patterns','volume analysis','volume principles',
      'wyckoff method','3 laws','schematics','law of supply','law of cause','law of effort','supply','demand',
      'phase a','phase b','phase c','phase d','phase e','events','cực trị'
    ];
    const rawVisibleText=app?(app.innerText||''):'';
    const visibleText=rawVisibleText.toLowerCase();
    const englishTechnicalTerms=isTechnical?technicalTerms.filter(t=>visibleText.includes(t)):[];
    const duplicatedName=isTechnical?/\b([A-Za-z][A-Za-z -]{2,})\s*[—–-]\s*\1\b/i.test(rawVisibleText):false;
    const isLevel2Pattern=location.hash.startsWith('#/pattern/') && ((window.CHARTLAB_PATTERNS||window.patterns||[]).find(p=>p.id===location.hash.split('/').pop())?.candles===1);
    const level2QuickFactsPresent=!!(isLevel2Pattern&&app?.querySelector('.quick-facts'));
    const level2MotionPresent=!!(isLevel2Pattern&&app?.querySelector('.level2-motion-story,.level2-motion-visual,.hammer-motion-story'));
    const sixSectionsOk=!isCandlestickLesson||sectionCount===6;
    const vietnameseTermsOk=!isTechnical||englishTechnicalTerms.length===0;
    const report={
      ok:list.length===61&&dupIds.length===0&&missing.length===0&&uncovered.length===0&&unresolvedPairs.length===0&&sixSectionsOk&&vietnameseTermsOk&&!duplicatedName&&!level2QuickFactsPresent&&!level2MotionPresent,
      total:list.length,
      byCandles,
      duplicateIds:dupIds,
      missingFields:missing,
      uncoveredLessons:uncovered,
      comparePairsResolved:defs.length-unresolvedPairs.length,
      comparePairsTotal:defs.length,
      unresolvedPairs,
      currentLesson:isTechnical?location.hash:null,
      sectionCount,
      sixSectionsOk,
      englishTechnicalTerms,
      duplicatedName,
      level2QuickFactsPresent,
      level2MotionPresent,
      vietnameseTermsOk
    };
    window.CHARTLAB_QA=report;
    const fn=report.ok?'info':'warn';
    console[fn]('[ChartLab QA]',report);
    document.documentElement.dataset.chartlabQa=report.ok?'pass':'warn';
    return report;
  }
  document.addEventListener('DOMContentLoaded',()=>setTimeout(run,50));
  window.addEventListener('hashchange',()=>setTimeout(run,80));
  window.addEventListener('load',()=>setTimeout(run,0));
  setTimeout(run,0);
  window.CHARTLAB_RUN_QA=run;
})();
