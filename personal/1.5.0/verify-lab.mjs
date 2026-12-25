import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Script, runInNewContext } from "node:vm";

const html=readFileSync(process.argv[2] || new URL("../../examples/Planerix-Offer-Lab.html",import.meta.url),"utf8");
const code=html.split("<script>")[1].split("</script>")[0];
new Script(code);
assert(!/\b(fetch|XMLHttpRequest|sendBeacon|localStorage|WebSocket)\b/.test(code));
const ids=Array.from(html.matchAll(/ id="([^"]+)"/g),m=>m[1]);
assert.equal(ids.length,new Set(ids).size);
const {q,b,r,calc,beauty,rest}=runInNewContext(code.split("$('lang').onchange")[0]+";({q:quote,b,r,calc:eventCalc,beauty:beautyCalc,rest:restCalc})",{navigator:{language:"pl-PL"}},{timeout:2000});
const initial=calc(q);
assert.deepEqual([initial.cost,initial.ret,initial.total,initial.cap,initial.after,initial.maxDisc,initial.proposal,initial.ok],[408000,132000,1152000,1620000,-20000,9,34,false]);
const next=calc({...q,disc:9,dp:34});
assert.deepEqual([next.ret,next.advance,next.after,next.ok],[138000,185640,3640,true]);
assert.equal(calc({...q,late:true,disc:9}).minDP,66);
assert.equal(calc({...q,late:true}).after,-196000);
assert.equal(calc({...q,bonus:100,comm:10}).team,160000);
assert.equal(calc({...q,other:3500}).maxDisc,-1);
assert.deepEqual([beauty(b).base,beauty(b).all,beauty(b).limited,beauty({...b,w:2}).delta],[112000,110000,134000,-6000]);
assert.deepEqual([rest(r).delta,rest(r).needed],[-20000,104]);
assert(rest({...r,u:1}).needed>500);
let seed=1515;
const draw=max=>{seed=seed*16807%2147483647;return seed%max};
let valid=0;
for(let i=0;i<2000;i++){
  const x={...q,people:5+draw(146),rate:50+draw(401),disc:draw(51),dp:draw(101),goal:draw(56),mat:5+draw(196),other:draw(351)*10,comm:draw(31),bonus:draw(151)*10,free:draw(101)*50,late:!!draw(2)};
  const a=calc(x);
  assert.equal(a.cost,a.food+a.team+x.other*100);
  assert.equal(a.ok,a.ret*100>=a.bill*x.goal && a.after>=0);
  assert.equal(a.after,a.advance+x.free*100-(x.late?a.cost:a.food));
  if(a.candidate===null){
    assert(!calc({...x,disc:0}).meets);
    continue;
  }
  valid++;
  const chosen={...x,disc:a.candidate,dp:a.proposal};
  assert(chosen.disc<=x.disc&&chosen.dp>=x.dp&&chosen.dp<=100);
  assert(calc(chosen).ok);
  if(chosen.disc<x.disc)assert(!calc({...chosen,disc:chosen.disc+1}).meets);
  if(chosen.dp>x.dp)assert(!calc({...chosen,dp:chosen.dp-1}).ok);
}
assert(valid>100);
console.log("OK · 2,000 event scenarios, including",valid,"feasible offers, plus shift, salon and restaurant examples");
