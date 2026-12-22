'use strict'
const presets = {
 beauty:['Contribution per staffed hour','Test rebooking at checkout','Check service mix and paid hours','PLN/h',80,90,88],
 rest:['Contribution per eligible guest','Test an off-peak offer','Audit refunds and offer costs','PLN/guest',12,14,11],
 leg:['Unmatched settlement balance','Match payment references','Review missing settlement links','PLN',1400,500,350]
}
function assess(p) {
 const fields='version product scope period source baseline target actual comparable relevance evidence freshness fit wins trials'.split(' ')
 if(!p || typeof p!=='object'||Object.keys(p).length!==fields.length||!fields.every(k=>Object.hasOwn(p,k))||
 p.version!==1||typeof p.product!=='string'||!Object.hasOwn(presets,p.product)||
 ![p.scope,p.source].every(v=>typeof v==='string'&&/^[A-Z][0-9]{1,6}$/.test(v))||
 typeof p.period!=='string'||!/^20\d\d-(0[1-9]|1[0-2])$/.test(p.period)||typeof p.comparable!=='boolean') throw Error('Check format, scope, source and month.')
 const valid=n=>Number.isFinite(n)&&Math.abs(n)<=1e9&&Math.abs(n*100-Math.round(n*100))<0.00002
 if(![p.baseline,p.target,...(p.actual===null?[]:[p.actual])].every(valid)||
 (p.product==='leg'&&[p.baseline,p.target,p.actual].some(v=>v<0)))throw Error('Use amounts with at most two decimals. A missing result must be null.')
 const sign=p.product==='leg'?-1:1
 if(sign*(p.target-p.baseline)<=0)throw Error('Set an improvement target relative to the baseline.')
 if(![p.wins,p.trials].every(Number.isSafeInteger)||p.wins<0||p.wins>p.trials||p.trials>1000000||
 ![p.relevance,p.evidence,p.freshness,p.fit].every(n=>Number.isInteger(n)&&n>=0&&n<=100))throw Error('Check evidence ratings and prior counts.')
 const known=p.actual!==null&&p.comparable&&p.evidence>0
 const met=known&&sign*(p.actual-p.target)>=0
 const history=(p.wins+1)/(p.trials+2)
 const score=p.evidence===0||!p.comparable?null:Math.round((30*p.relevance+25*p.evidence+2000*history+15*p.freshness+10*p.fit)/100)
 return {score,status:!known?'Unverified':met?'Target reached':'Below target',delta:known?(Math.round(p.actual*100)-Math.round(p.baseline*100))/100:null,
 next:known&&!met?presets[p.product][2]:known?'Validate on a new period before expanding':'Reconcile inputs before deciding'}
}
if(typeof module!=='undefined')module.exports={assess,presets}
