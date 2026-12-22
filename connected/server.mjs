import {localIndex} from './vector.mjs'
import {McpServer} from '@modelcontextprotocol/sdk/server/mcp.js'
import {StdioServerTransport} from '@modelcontextprotocol/sdk/server/stdio.js'
import {z} from 'zod'
import {open} from './store.mjs'
import {mkdirSync} from 'node:fs'
import {homedir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
const review=z.strictObject({version:z.literal(1),product:z.enum(['beauty','rest','leg']),scope:z.string(),source:z.string(),period:z.string(),
 baseline:z.number(),target:z.number(),actual:z.number().nullable(),comparable:z.boolean(),relevance:z.number(),evidence:z.number(),freshness:z.number(),fit:z.number(),wins:z.number(),trials:z.number()})
const entry=z.strictObject({action:z.enum(['rebooking','service_mix','schedule','off_peak','menu_mix','refund_control','references','allocation','exceptions']),guardrail:z.enum(['clear','breached','unknown']),verified:z.boolean(),review})
export function server(store){
 const mcp=new McpServer({name:'planerix-outcomes',version:'1.4.0'})
 for(const [op,description] of Object.entries({
 list:'Read the private local owner journal. Returns anonymous business amounts to this host.',
 review:'Compare a proposed monthly review with earlier verified entries. Use PLN per staffed hour for beauty, PLN per eligible guest for rest, unmatched PLN for leg. Prior counts are recalculated.',
 save:'Save one monthly entry in SQLite and optionally index its numeric vector in local Qdrant only after explicit user approval. Existing conflicting months are rejected.',
 delete:'Remove one exact local entry only after explicit user confirmation.'})){
  const write=['save','delete'].includes(op)
  mcp.registerTool('planerix_'+op+'_outcome',{description,inputSchema:z.strictObject(op==='list'?{}:write?{entry,confirmed:z.literal(true)}:{entry}),
  annotations:{readOnlyHint:!write,destructiveHint:op==='delete',idempotentHint:true,openWorldHint:true}},async args=>{
   try{const data=await store.run(op,args.entry);return {content:[{type:'text',text:JSON.stringify(data)}]}}
   catch{return {isError:true,content:[{type:'text',text:'Review unavailable. Check owner access, scope, evidence and duplicate months.'}]}}
  })
 }
 return mcp
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 try{
  process.umask(0o077)
  const dir=join(homedir(),'.planerix-outcomes')
  mkdirSync(dir,{recursive:true,mode:0o700})
  const env=process.env
  const store=open(join(dir,'reviews.sqlite'),{org:env.PLANERIX_ORG,token:env.PLANERIX_TOKEN,product:env.PLANERIX_PRODUCT,branch:env.PLANERIX_BRANCH},fetch,env.PLANERIX_LOCAL_QDRANT==='1'?localIndex(env.PLANERIX_LOCAL_QDRANT_KEY):null)
  await server(store).connect(new StdioServerTransport())
 }catch{console.error('Check private host configuration.');process.exitCode=1}
}
