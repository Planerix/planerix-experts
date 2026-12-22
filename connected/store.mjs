import {DatabaseSync} from 'node:sqlite'
import {z} from 'zod'
import history from './history.cjs'
const config=z.object({org:z.string().uuid(),product:z.enum(['beauty','rest','leg']),branch:z.string().regex(/^[A-Z][0-9]{1,6}$/),token:z.string().min(1).max(8192)}).strict()
export function open(file,options,request=fetch){
 const {org,product,branch,token}=config.parse(options)
 const db=new DatabaseSync(file)
 db.exec('PRAGMA secure_delete=ON; CREATE TABLE IF NOT EXISTS reviews (owner TEXT, ref TEXT, body TEXT NOT NULL, PRIMARY KEY(owner,ref))')
 async function run(op,entry){
  if(!['list','save','review','delete'].includes(op))throw Error('Invalid operation')
  const response=await request('https://api.planerix.com/api/orgs/'+org+'/memberships/me',{
   headers:{Authorization:'Bearer '+token,Accept:'application/json'},redirect:'error',cache:'no-store',signal:AbortSignal.timeout(6000)})
  if(response.status!==200)throw Error('Access denied')
  const member=z.object({org_id:z.literal(org),id:z.string().uuid(),user_id:z.string().uuid(),status:z.literal('active'),deleted_at:z.null(),role:z.literal('owner')}).parse(await response.json())
  const owner=[org,member.id,member.user_id,product,branch].join('/')
  if(op!=='list'){
   history.validate(entry)
   if(entry.review.product!==product||entry.review.scope!==branch)throw Error('Wrong scope')
  }
  db.exec('BEGIN IMMEDIATE')
  try{
   const list=db.prepare('SELECT body FROM reviews WHERE owner=?').all(owner).map(r=>JSON.parse(r.body))
   let result
   if(op==='list')result={entries:history.merge(list)}
   else if(op==='delete'){
    const [expected]=history.merge([entry])
    const deleted=db.prepare('DELETE FROM reviews WHERE owner=? AND ref=? AND body=?').run(owner,history.key(expected),JSON.stringify(expected)).changes
    result={deleted}
   }else{
    result=history.explain(list,entry)
    if(op==='save'){
     const [item]=history.merge([entry])
     result.inserted=db.prepare('INSERT OR IGNORE INTO reviews VALUES(?,?,?)').run(owner,history.key(item),JSON.stringify(item)).changes
    }
   }
   db.exec('COMMIT')
   return result
  }catch(e){db.exec('ROLLBACK');throw e}
 }
 return {run,close:()=>db.close()}
}
