import {DatabaseSync} from 'node:sqlite'
import {randomUUID} from 'node:crypto'
import {z} from 'zod'
import history from './history.cjs'
const config=z.object({org:z.string().uuid(),product:z.enum(['beauty','rest','leg']),branch:z.string().regex(/^[A-Z][0-9]{1,6}$/),token:z.string().min(1).max(8192)}).strict()
export function open(file,options,request=fetch,index=null){
 const {org,product,branch,token}=config.parse(options)
 const db=new DatabaseSync(file)
 db.exec(`PRAGMA secure_delete=ON;
 CREATE TABLE IF NOT EXISTS reviews (owner TEXT, ref TEXT, body TEXT NOT NULL, PRIMARY KEY(owner,ref));
 CREATE TABLE IF NOT EXISTS vectors (owner TEXT, ref TEXT, point TEXT UNIQUE NOT NULL, ready INTEGER NOT NULL, PRIMARY KEY(owner,ref));`)
 async function authorize(){
  const response=await request('https://api.planerix.com/api/orgs/'+org+'/memberships/me',{
   headers:{Authorization:'Bearer '+token,Accept:'application/json'},redirect:'error',cache:'no-store',signal:AbortSignal.timeout(6000)})
  if(response.status!==200)throw Error('Access denied')
  const member=z.object({org_id:z.literal(org),id:z.string().uuid(),user_id:z.string().uuid(),status:z.literal('active'),deleted_at:z.null(),role:z.literal('owner')}).parse(await response.json())
  return [org,member.id,member.user_id,product,branch].join('/')
 }
 async function run(op,entry){
  if(!['list','save','review','delete'].includes(op))throw Error('Invalid operation')
  const owner=await authorize()
  if(op!=='list'){
   history.validate(entry)
   if(entry.review.product!==product||entry.review.scope!==branch)throw Error('Wrong scope')
  }
  const rows=db.prepare('SELECT r.body,v.point,v.ready FROM reviews r LEFT JOIN vectors v USING(owner,ref) WHERE r.owner=?').all(owner).map(r=>({item:JSON.parse(r.body),id:r.ready?r.point:null}))
  const list=rows.map(r=>r.item)
  if(op==='list')return {entries:history.merge(list)}
  const [item]=history.merge([entry]),ref=history.key(item),body=JSON.stringify(item)
  const point=()=>db.prepare('SELECT point,ready FROM vectors WHERE owner=? AND ref=?').get(owner,ref)
  if(op==='review'){
   const result=history.explain(list,item)
   result.engine='local'
   if(index&&result.score!==null&&result.trials>0){
    const hits=await index.search(rows,item)
    if(hits.length!==Math.min(3,result.trials)||await authorize()!==owner)throw Error('Refresh authorization or index')
    const live=db.prepare('SELECT body FROM reviews WHERE owner=? ORDER BY ref').all(owner)
    if(JSON.stringify(live.map(x=>x.body).sort())!==JSON.stringify(list.map(x=>JSON.stringify(x)).sort()))throw Error('Journal changed')
    result.similar=hits;result.engine='qdrant'
   }
   return result
  }
  if(op==='delete'){
   if(!db.prepare('SELECT 1 FROM reviews WHERE owner=? AND ref=? AND body=?').get(owner,ref,body))return {deleted:0}
   const old=point()
   if(old){
    if(!index)throw Error('Enable index to remove this record')
    await index.remove(old.point)
   }
   db.exec('BEGIN IMMEDIATE')
   try{
    if(point()?.point!==old?.point)throw Error('Concurrent modification')
    const deleted=db.prepare('DELETE FROM reviews WHERE owner=? AND ref=? AND body=?').run(owner,ref,body).changes
    if(deleted)db.prepare('DELETE FROM vectors WHERE owner=? AND ref=?').run(owner,ref)
    db.exec('COMMIT');return {deleted}
   }catch(e){db.exec('ROLLBACK');throw e}
  }
  let result,id
  db.exec('BEGIN IMMEDIATE')
  try{
   const fresh=db.prepare('SELECT body FROM reviews WHERE owner=?').all(owner).map(r=>JSON.parse(r.body))
   result=history.explain(fresh,item)
   result.inserted=db.prepare('INSERT OR IGNORE INTO reviews VALUES(?,?,?)').run(owner,ref,body).changes
   if(index&&item.verified&&item.guardrail!=='unknown'){
    db.prepare('INSERT OR IGNORE INTO vectors VALUES(?,?,?,0)').run(owner,ref,randomUUID())
    id=point().point
   }
   db.exec('COMMIT')
  }catch(e){db.exec('ROLLBACK');throw e}
  result.index='local'
  if(id){
   result.index='pending'
   try{
    await index.save(id,item)
    if(db.prepare('UPDATE vectors SET ready=1 WHERE owner=? AND ref=? AND point=?').run(owner,ref,id).changes)result.index='ready'
    else await index.remove(id)
   }catch{ /* Durable local record can be retried by saving the identical entry. */ }
   if(await authorize()!==owner)throw Error('Access changed')
  }
  return result
 }
 let queue=Promise.resolve()
 return {run:(...args)=>{const job=queue.then(()=>run(...args));queue=job.catch(()=>{});return job},close:()=>db.close()}
}
