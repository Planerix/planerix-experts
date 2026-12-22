import history from './history.cjs'
const collection='planerix_outcomes_v14'
export function localIndex(apiKey,request=fetch){
 async function call(path,method,body,missing=false){
  const res=await request('http://127.0.0.1:6333/collections/'+collection+path,{
   method,redirect:'error',signal:AbortSignal.timeout(6000),
   headers:{'content-type':'application/json',...(apiKey?{'api-key':apiKey}:{})},
   body:body===undefined?undefined:JSON.stringify(body)})
  if(missing&&res.status===404)return null
  if(!res.ok)throw Error('Vector store unavailable')
  const json=await res.json()
  if(json.status!=='ok')throw Error('Vector store error')
  return json.result
 }
 return {
  async save(id,entry){
   const info=await call('','GET',undefined,true)
   if(!info)await call('','PUT',{vectors:{size:6,distance:'Cosine'}})
   else if(info.config?.params?.vectors?.size!==6||info.config.params.vectors.distance!=='Cosine')throw Error('Unexpected collection')
   const result=await call('/points?wait=true','PUT',{points:[{id,vector:history.vector(entry.review)}]})
   if(result.status!=='completed')throw Error('Index not committed')
  },
  async remove(id){
   const result=await call('/points/delete?wait=true','POST',{points:[id]},true)
   if(result!==null&&result.status!=='completed')throw Error('Delete not committed')
  },
  async search(rows,entry){
   const p=entry.review
   const eligible=new Map(rows.filter(({item,id})=>id&&item.review.scope===p.scope&&item.review.product===p.product&&item.verified&&item.guardrail!=='unknown'&&item.action===entry.action&&item.review.period<p.period).map(({id,item})=>[id,item]))
   if(!eligible.size)return []
   const result=await call('/points/query','POST',{query:history.vector(p),filter:{must:[{has_id:[...eligible.keys()]}]},limit:Math.min(3,eligible.size),with_payload:false,with_vector:false})
   const seen=new Set()
   if(!Array.isArray(result.points)||result.points.length!==Math.min(3,eligible.size))throw Error('Incomplete index')
   return result.points.map(hit=>{
    if(!eligible.has(hit.id)||seen.has(hit.id)||!Number.isFinite(hit.score))throw Error('Invalid vector hit')
    seen.add(hit.id)
    const item=eligible.get(hit.id)
    return {month:item.review.period,source:item.review.source,guardrail:item.guardrail,status:history.validate(item).status,similarity:Math.max(-1,Math.min(1,hit.score))}
   })
  }
 }
}
