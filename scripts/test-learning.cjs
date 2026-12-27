/* Verify curriculum rendering and shared OHLC geometry without a live AI request. */
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const root=process.argv[2]||'_site';
const app={innerHTML:'',querySelectorAll:()=>[],querySelector:()=>null};
const document={getElementById:id=>id==='app'?app:null,querySelectorAll:()=>[],querySelector:()=>null,addEventListener(){},readyState:'loading',documentElement:{dataset:{}},title:''};
const ctx=vm.createContext({document,location:{hash:'#/'},localStorage:{getItem(){return null},setItem(){}},console,MutationObserver:class{observe(){}},requestAnimationFrame(){},addEventListener(){},setTimeout(){},scrollTo(){},navigator:{},NodeFilter:{SHOW_TEXT:4,FILTER_ACCEPT:1,FILTER_REJECT:2}});
ctx.window=ctx;
const files=['data/patterns.js','data/price-action.js','data/chart-patterns.js','data/volume-principles.js','data/wyckoff.js','config.js','app.js','lesson-v2.js','lesson-v2-single-candle.js','lesson-v2-vi.js','candlestick-curated-notes.js','candlestick-compare-curated.js','candlestick-standard-template.js','hammer-rebuilt.js','compare-hammer-v2.js'];
for(const f of files)vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
const run=s=>vm.runInContext(s,ctx);
const catalogs=run('allLearningPatterns');
assert.equal(catalogs.length,139);
assert.equal(new Set(catalogs.map(p=>p.id)).size,139);
assert.deepEqual(Array.from(run('[patterns.length,priceActionPatterns.length,chartPatterns.length,volumePrinciples.length,wyckoffLessons.length]')),[61,14,19,14,31]);
const title=html=>html.match(/<h1[^>]*>([^<]+)/)?.[1]?.trim();
const count=(html,re)=>(html.match(re)||[]).length;
const translate=ctx.CHARTLAB_VI_FIRST.translateText;
const t=(raw)=>translate(raw,{start:true});
assert.equal(t('lower high'),'Đỉnh sau thấp hơn');
assert.equal(t('lower low'),'Đáy thấp hơn');
assert.equal(t('Downtrend'),'Xu hướng giảm');
assert.equal(t('High volume'),'Khối lượng lớn');
assert.equal(translate('Nến có High và Low.'),'Nến có giá cao nhất và giá thấp nhất.');
assert.equal(t('At trend extreme / high volatility'),'Tại vùng đỉnh hoặc đáy của xu hướng / biến động mạnh');
assert.equal(t('0.5'),'0.5');
for(const p of catalogs){
 assert.equal(translate(p.name),p.name,`proper name ${p.id}`);
 assert.ok(p.viName,`Vietnamese name ${p.id}`);
 assert.ok(p.source,`Source ${p.id}`);
}
const levels=[0,0,17,15,22,7,14,19,14,31], fail=[], bad=[];
const visibleText=html=>html.replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<[^>]*>/g,'\n').split('\n').map(x=>translate(x,{start:false})).join(' ').replace(/\s+/g,' ');
for(let i=1;i<=9;i++){
 const html=run(i===1?'anatomyPage()':`levelPage(${i})`);
 assert.ok(title(html),`Level ${i}`);
 if(i>1) assert.equal(count(html,/<article class="pattern-card"/g),levels[i],`count Level ${i}`);
}
for(const p of catalogs){
 const html=run(`patternDetailPage(${JSON.stringify(p.id)})`);
 if(title(html)!==p.name)fail.push([p.id,'title',title(html)]);
 if(p.level.match(/Level 0[2-5]/)&&count(html,/class="lesson-block(?:\s|")/g)!==6)fail.push([p.id,'blocks',count(html,/class="lesson-block(?:\s|")/g)]);
 if(p.level.includes('Level 02')){
   if(!html.includes('level2-simple-story')||html.includes('quick-facts')||/level2-motion|hammer-motion-story/.test(html))fail.push([p.id,'level2 rules']);
   if(count(html,/<article><span>0[123]<\/span><div><b>/g)!==3)fail.push([p.id,'notes count']);
 }
 const text=visibleText(html);
 const match=text.match(/upxu hướng|downxu hướng|kinh điểnal|giá thấp nhấter|giá cao nhấter|cực trị|TA-Lib|mẫu hìnhs|false phá vỡ|preliminary cung|last point of cung|raw giá|; 5\b/i);
 if(match)bad.push([p.id,match[0],text.slice(Math.max(0,match.index-40),match.index+100)]);
}
assert.deepEqual(fail,[]);
assert.deepEqual(bad,[]);
const all=run('patterns');run("state.library.bias='Both'");
assert.ok(run('filterPatterns(patterns)').every(p=>p.bias==='Both'));
run("state.library.bias='Neutral'");assert.ok(run('filterPatterns(patterns)').every(p=>p.bias==='Neutral'));
run("state.library.bias='All';state.library.query='cay bua'");assert.ok(run('filterPatterns(patterns)').some(p=>p.id==='hammer'));run("state.library.query=''");
const candles=id=>run(`getPreset(${JSON.stringify(id)},allLearningPatterns.find(p=>p.id===${JSON.stringify(id)}))`);
for(const p of catalogs.filter(p=>p.candles>0)){
 for(const c of candles(p.id)){assert.ok(c.high>=Math.max(c.open,c.close)&&c.low<=Math.min(c.open,c.close),`OHLC ${p.id}`);}
}
let [a,b]=candles('piercing');assert.ok(b.open<a.low&&b.close>(a.open+a.close)/2&&b.close<a.open);
[a,b]=candles('darkcloudcover');assert.ok(b.open>a.high&&b.close<(a.open+a.close)/2&&b.close>a.open);
let [c,d,e]=candles('morningstar');assert.ok(Math.max(d.open,d.close)<Math.min(c.open,c.close)&&e.close>(c.open+c.close)/2);
[c,d,e]=candles('eveningstar');assert.ok(Math.min(d.open,d.close)>Math.max(c.open,c.close)&&e.close<(c.open+c.close)/2);
for(const id of ['kicking','kickingbylength']){const [a,b]=candles(id);assert.ok(b.low>a.high,`gap ${id}`);}
// Search must replace only result cards, not input; preserve composition and focus.
const searchInput={value:'cay bua'}, resultGrid={outerHTML:''}, countNode={innerHTML:''};
const main={querySelector:s=>s.includes('pattern-grid')?resultGrid:s==='.result-count'?countNode:null,querySelectorAll:()=>[],set innerHTML(value){throw Error('Search replaced entire main');}};
document.querySelector=s=>s==='main'?main:null;
document.getElementById=id=>id==='pattern-search'?searchInput:id==='app'?app:null;
run("location.hash='#/level/2';state.library.query='cay bua';refreshListing()");
assert.equal(searchInput.value,'cay bua');assert.ok(resultGrid.outerHTML.includes('Hammer'));assert.equal(count(resultGrid.outerHTML,/<article class="pattern-card"/g),1);
document.querySelector=()=>null;document.getElementById=id=>id==='app'?app:null;
run("state.library.query=''");
const pairs=[['piercing','darkcloudcover'],['darkcloudcover','piercing'],['morningstar','eveningstar'],['eveningstar','morningstar'],['hammer','hangingman'],['hangingman','hammer'],['insidebar','outsidebar'],['spring','ututad'],['doji','spinningtop'],['gravestonedoji','dragonflydoji']];
for(const [a,b] of pairs){const html=run(`comparePage('${a}','${b}')`);assert.ok(html.includes('/pattern/'+a)&&html.includes('/pattern/'+b),`links ${a}/${b}`);assert.ok(!html.includes('id="main-content"'),`nested main ${a}/${b}`);assert.ok(count(html,/<svg/g)>=2,`diagram ${a}/${b}`);}
console.log('PASS: 9 levels, 139 complete unique lesson records and routes; category filters; 10 comparison routes; canonical names; valid OHLC; Piercing/Dark Cloud/Morning/Evening geometry.');
