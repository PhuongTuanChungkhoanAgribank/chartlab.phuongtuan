import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const stub = 'export default {async fetch(request,env){return new Response(JSON.stringify({ok:true,result:env.baseResult}),{headers:{"Content-Type":"application/json"}})}};';
const dataUrl = source => 'data:text/javascript;base64,'+Buffer.from(source).toString('base64');
const actualSource = readFileSync(new URL('../worker-v2_2.js', import.meta.url),'utf8');
const mockedSource = actualSource.replace('import baseWorker from "./worker-v2_1.js";', 'import baseWorker from "'+dataUrl(stub)+'";');
assert.notEqual(mockedSource, actualSource, 'base worker must be replaced with a local fixture');
const {default:worker} = await import(dataUrl(mockedSource));

const rejectedMessage='Ảnh chart hiện tại chưa đủ rõ. Vui lòng gửi lại ảnh.';
const base = (status='Ready', quality={volume:true,enoughHistory:true})=>({analysisStatus:{status},imageQuality:quality,advisorView:{headline:'Gốc',watch:'Gốc',confirmation:'Gốc',invalidation:'Gốc',bias:'Neutral',confidence:'Moderate'},conclusion: 'Kết luận gốc',clientShort:'Gốc ngắn',clientText:'Gốc dài'});
const focused={headline:'Focused',watch:'watch',confirmation:'confirm',invalidation:'invalidate',conclusion:'New',clientShort:'Short',clientText:'Long'};
const run=async (result, skill='overview',customRequest='',mode='success')=>{
  let calls=0;
  const env={baseResult:result};
  if(mode!=='missing')env.AI={run: async ()=>{calls++;if(mode==='failure')throw Error('quota');if(mode==='malformed')return {response:{clientText:'Incomplete'}};return {response:focused};}};
  const req=new Request('https://test.invalid/analyze',{method:'POST',body:JSON.stringify({skill,customRequest})});
  const response=await worker.fetch(req,env,{});
  const payload=await response.json();return {calls,result:payload.result,engine:payload.engineVersion};
};
test('reject unreadable chart, even custom Wyckoff request',async()=>{
 const r=base('NeedsBetterImage',{volume:false,enoughHistory:false});
 Object.assign(r,{clientShort:rejectedMessage,clientText:rejectedMessage,conclusion:'Ảnh chưa đủ rõ'});
 const x=await run(r,'wyckoff','Hãy gọi tên phase');
 assert.equal(x.calls,0);assert.equal(x.result.clientShort,rejectedMessage);assert.equal(x.result.clientText,rejectedMessage);assert.equal(x.result.conclusion,r.conclusion);assert.equal(x.result.analysisMeta.refinementStatus,'skipped_quality');
});
test('no volume means no focused model call or numeric volume claim',async()=>{
 const x=await run(base('Limited',{volume:false,enoughHistory:true}),'volume');
 assert.equal(x.calls,0);assert.match(x.result.clientShort,/không hiển thị rõ khối lượng/);assert.equal(x.result.clientText,x.result.clientShort);assert.equal(x.result.advisorView.confidence,'Insufficient');assert.equal(x.result.analysisMeta.refinementStatus,'skipped_missing_data');
});
test('Wyckoff cropped history means no phase claim',async()=>{
 const x=await run(base('Limited',{volume:true,enoughHistory:false}),'wyckoff');
 assert.equal(x.calls,0);assert.match(x.result.clientText,/chưa đủ dữ liệu/);assert.equal(x.result.analysisMeta.refinementStatus,'skipped_missing_data');
});
test('quota failure preserves exact base, reports fallback',async()=>{
 const r=base();const x=await run(r,'pattern','','failure');assert.equal(x.calls,1);assert.equal(x.result.clientShort,r.clientShort);assert.equal(x.result.conclusion,r.conclusion);assert.equal(x.result.analysisMeta.refinementStatus,'failed');
});
test('incomplete result preserves exact base',async()=>{
 const x=await run(base(),'pattern','','malformed');assert.equal(x.result.clientText,'Gốc dài');assert.equal(x.result.analysisMeta.refinementStatus,'failed');
});
test('successful refinement reported truthfully',async()=>{
 const x=await run(base(),'pattern');assert.equal(x.calls,1);assert.equal(x.result.clientShort,'Short');assert.equal(x.result.analysisMeta.refinementStatus,'refined');
});
test('overview without additional request has no secondary call',async()=>{
 const x=await run(base(),'overview');assert.equal(x.calls,0);assert.equal(x.result.analysisMeta.refinementStatus,'not_requested');
});
test('AI unavailable preserves base and reports status',async()=>{
 const x=await run(base(),'pattern','','missing');assert.equal(x.calls,0);assert.equal(x.result.clientShort,'Gốc ngắn');assert.equal(x.result.analysisMeta.refinementStatus,'unavailable');
});
const source=readFileSync(new URL('../../analyzer-skills.js',import.meta.url),'utf8');
function load(meta){
 const state={analyzer:{skill:'volume',customRequest:'',file:{},timeframe:'D1'},history:[]};
 const ctx={state,localStorage:{getItem:()=>null,setItem:()=>{}},analyzerPage:()=>'',analysisResult:()=>'<div class="analysis-output">',clientResult:()=>'<div class="client-title">',bindAnalyzer:()=>{},loadHistoryIntoAnalyzer:()=>{},runAnalyzer:()=>{},escText:s=>String(s),Intl,Date,console};
 vm.createContext(ctx);vm.runInContext(source,ctx);
 const result={analysisMeta:meta,sections:[],symbol:'ABC'};
 return {client:ctx.clientResult(result),analysis:ctx.analysisResult(result)};
}
test('failed refinement is shown as base, never a focused client label',()=>{const x=load({skill:'volume',refinementStatus:'failed'});assert.match(x.client,/Phân tích cơ sở/);assert.doesNotMatch(x.client,/Giá & khối lượng/);assert.match(x.analysis,/Kỹ năng đã chọn/);assert.match(x.analysis,/Phân tích cơ sở/);});
test('rejected image is marked clearer image needed',()=>{const x=load({skill:'wyckoff',refinementStatus:'skipped_quality'});assert.match(x.client,/Cần ảnh biểu đồ rõ hơn/);assert.doesNotMatch(x.client,/Wyckoff/);});
test('refined indicates actual focused skill',()=>{const x=load({skill:'volume',refinementStatus:'refined'});assert.match(x.client,/Giá & khối lượng/);assert.match(x.analysis,/Đã biên tập theo kỹ năng/);});
test('old history has no claim of successful focused rewrite',()=>{const x=load({skill:'volume'});assert.match(x.client,/chưa xác nhận biên tập/);});
