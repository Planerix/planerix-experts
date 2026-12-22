import test from 'node:test'
import assert from 'node:assert/strict'
import {randomUUID} from 'node:crypto'
import {mkdtempSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {Client} from '@modelcontextprotocol/sdk/client/index.js'
import {InMemoryTransport} from '@modelcontextprotocol/sdk/inMemory.js'
import {server} from './server.mjs'
import {open} from './store.mjs'
import history from './history.cjs'
const cfg={org:randomUUID(),product:'rest',branch:'B1',token:'fake'}
const owner={id:randomUUID(),user_id:randomUUID(),status:'active',role:'owner',org_id:cfg.org,deleted_at:null}
const make=(period='2026-03',fields={})=>({verified:true,action:'off_peak',guardrail:'clear',review:{version:1,scope:'B1',product:'rest',source:'E1',baseline:10,target:12,actual:13,period,comparable:true,relevance:90,evidence:95,freshness:80,fit:75,wins:55,trials:60,...fields}})
const mock=m=>async(url,init)=>{
 assert.equal(url,'https://api.planerix.com/api/orgs/'+m.org_id+'/memberships/me')
 assert.equal(init.redirect,'error');assert.equal(init.headers.Authorization,'Bearer fake')
 return Response.json(m)}
test('prior outcomes only, guardrails, future leakage, idempotency',()=>{
 const jan=make('2026-01'),feb={...make('2026-02'),guardrail:'breached'}
 const result=history.explain([jan,jan,feb,make('2026-04'),{...make('2025-12'),verified:false},{...make('2025-11'),guardrail:'unknown'},{...make('2025-10'),action:'menu_mix'}],make())
 assert.deepEqual([result.wins,result.trials,result.similar.length],[1,2,2])
 assert.match(history.explain([],feb).next,/Pause/)
 assert.equal(result.graph.length,4)
 assert.throws(()=>history.merge([jan,make('2026-01',{actual:9})]))
 assert.throws(()=>history.merge([make(undefined,{actual:null})]))
})
for(const [product,action] of Object.entries(history.actions))test(product+' numeric case retrieval',()=>{
 const list=Array.from({length:5},(_,i)=>({...make('2026-0'+(i+1),{product,baseline:product==='leg'?15:10,actual:11}),action:action[0]}))
 const r=history.explain(list.slice(0,4),list[4])
 assert.equal(r.similar.length,3);assert.equal(r.trials,4)
 assert(Math.abs(r.similar[0].similarity-1)<1e-10)
 assert.equal(r.wins,product==='leg'?4:0)
 assert.throws(()=>history.merge([list[0],{...list[1],review:{...list[1].review,scope:'B2'}}]))
})
test('persistence, isolation and exact deletion',async t=>{
 const dir=mkdtempSync(join(tmpdir(),'planerix-')),file=join(dir,'journal.db')
 t.after(()=>rmSync(dir,{recursive:true,force:true}))
 const a=open(file,cfg,mock(owner))
 assert.equal((await a.run('save',make())).inserted,1)
 assert.equal((await a.run('save',make())).inserted,0)
 await assert.rejects(a.run('save',make(undefined,{actual:4})))
 a.close()
 for(const [delta,member] of [[{branch:'B2'},owner],[{product:'beauty'},owner],[{},{...owner,user_id:randomUUID()}],[{},{...owner,id:randomUUID()}],[{org:randomUUID()},owner]]){
 const options={...cfg,...delta},b=open(file,options,mock({...member,org_id:options.org}))
 assert.deepEqual((await b.run('list')).entries,[]);b.close()
 }
 const c=open(file,cfg,mock(owner))
 assert.equal((await c.run('list')).entries.length,1)
 assert.equal((await c.run('delete',make(undefined,{actual:7}))).deleted,0)
 assert.equal((await c.run('delete',make())).deleted,1)
 assert.equal((await c.run('list')).entries.length,0);c.close()
})
test('membership rechecked after revocation',async()=>{
 let member=owner
 const db=open(':memory:',cfg,async()=>Response.json(member))
 await db.run('save',make())
 for(const change of [{org_id:randomUUID()},{status:'suspended'},{deleted_at:'yesterday'},{role:'member'}]){
 member={...owner,...change}
 for(const op of ['list','review','save','delete'])await assert.rejects(db.run(op,make()))
 }
 db.close()
})
test('fail closed on API errors',async()=>{
 for(const handler of [async()=>new Response('',{status:403}),async()=>{throw Error('offline')},async()=>Response.json({})]){
 const db=open(':memory:',cfg,handler);await assert.rejects(db.run('list'));db.close()
 }
})
test('MCP transport blocks extra scope arguments and unconfirmed writes',async()=>{
 const store=open(':memory:',cfg,mock(owner))
 const [a,b]=InMemoryTransport.createLinkedPair()
 const client=new Client({name:'test',version:'1'})
 const m=server(store);await m.connect(b);await client.connect(a)
 assert.equal((await client.listTools()).tools.length,4)
 const call=(op,args)=>client.callTool({name:'planerix_'+op+'_outcome',arguments:args})
 for(const args of [{entry:make()},{entry:make(),confirmed:true,org:randomUUID()},{entry:make(undefined,{scope:'B2'}),confirmed:true}]){
 assert.equal((await call('save',args)).isError,true)
 }
 assert.equal(JSON.parse((await call('list',{})).content[0].text).entries.length,0)
 const out=await call('save',{entry:make(),confirmed:true});assert.equal(JSON.parse(out.content[0].text).inserted,1)
 assert(!JSON.stringify(out).includes(cfg.token))
 await client.close();await m.close();store.close()
})
