'use strict'
const {assess,presets}=require('./memory.cjs')
const actions={
 beauty:['rebooking','service_mix','schedule'],
 rest:['off_peak','menu_mix','refund_control'],
 leg:['references','allocation','exceptions']
}
function validate(entry){
 if(!entry||Object.keys(entry).sort().join()!=='action,guardrail,review,verified'||typeof entry.verified!=='boolean'||!['clear','breached','unknown'].includes(entry.guardrail))throw Error('Invalid entry')
 const p=entry.review
 const result=assess(p)
 if(!actions[p.product].includes(entry.action))throw Error('Invalid action')
 if(entry.verified&&result.status==='Unverified')throw Error('Cannot verify missing evidence')
 return result
}
function key(e){return [e.review.product,e.review.scope,e.action,e.review.period].join('/')}
function normalized(e){
 validate(e)
 const review=Object.fromEntries(Object.entries(e.review).sort(([a],[b])=>a.localeCompare(b)))
 return {action:e.action,guardrail:e.guardrail,verified:e.verified,review}
}
function merge(entries){
 if(!Array.isArray(entries)||entries.length>501)throw Error('Invalid journal size')
 const byKey=new Map()
 for(const raw of entries){
  const e=normalized(raw),k=key(e)
  if(byKey.has(k)&&JSON.stringify(byKey.get(k))!==JSON.stringify(e))throw Error('Conflicting month. Remove the old entry explicitly before replacing it.')
  byKey.set(k,e)
 }
 if(byKey.size>500)throw Error('Journal full')
 const list=[...byKey.values()].sort((a,b)=>a.review.period.localeCompare(b.review.period))
 if(list.some(e=>e.review.scope!==list[0].review.scope||e.review.product!==list[0].review.product))throw Error('Use one product and location per journal.')
 return list
}
// Use only pre-intervention features. Target outcomes never enter the query vector.
function vector(p){
 const z=Math.max(1,Math.abs(p.baseline),Math.abs(p.target))
 const scale=Math.log1p(Math.abs(p.baseline))/Math.log(1e9+1)
 const v=[p.baseline/z,p.target/z,Math.abs(p.target-p.baseline)/z,scale,p.relevance/100,p.fit/100]
 const norm=Math.hypot(...v)
 return v.map(x=>x/norm)
}
function explain(entries,current){
 validate(current)
 const p=current.review
 const list=merge([...entries,current])
 const past=list.filter(e=>e.action===current.action&&e.review.period<p.period&&e.verified&&e.guardrail!=='unknown')
 const trials=past.length
 const wins=past.filter(e=>e.guardrail==='clear'&&validate(e).status==='Target reached').length
 const v=vector(p)
 const similar=past.map(e=>({month:e.review.period,source:e.review.source,guardrail:e.guardrail,
 status:validate(e).status,similarity:Math.min(1,vector(e.review).reduce((s,x,i)=>s+x*v[i],0))}))
 .sort((a,b)=>b.similarity-a.similarity||b.month.localeCompare(a.month)).slice(0,3)
 const state=assess({...p,wins,trials})
 const next=current.guardrail==='breached'?'Pause and investigate the guardrail':
 !current.verified||current.guardrail==='unknown'?'Verify the source and guardrail':state.next
 const graph=[[p.scope,current.action],[current.action,p.period],[p.period,p.source],[p.source,state.status]]
 return {metric:presets[p.product][0],...state,next,wins,trials,similar:state.score===null?[]:similar,graph,
  verified:current.verified,guardrail:current.guardrail}
}
module.exports={actions,validate,key,merge,vector,explain}
