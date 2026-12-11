import { readFileSync } from 'node:fs';
const root=new URL('../',import.meta.url);
const read=(p)=>JSON.parse(readFileSync(new URL(p,root),'utf8'));
const catalog=Object.fromEntries(["sources","models","estimates","datasets","topics","ideas","searches"].map(n=>[n,read(n+'.json')]));
const life=read('data/indec_2019_national.json');
function check(c,life){
 const errors=[],warnings=[];
 const assert=(yes,msg)=>{if(!yes)errors.push(msg)};
 const required={sources:["id","title","kind","urls","status","rights","clinical_use"],models:["id","source_id","outcome","population","status","clinical_use"],estimates:["id","source_id","metric","value","locator","population","comparison","status","clinical_use"],datasets:["id","source_id","geography","type","rights_status","clinical_use"],topics:["id","title","source_ids","priority","status"],ideas:["id","title","source_ids","status"],searches:["id","date","query","result_ids","status"]};
 const sources=new Set(c.sources.map(s=>s.id)), urlOwners=new Map();
 for(const [name,fields] of Object.entries(required)){
  const records=c[name];assert(Array.isArray(records),name+" must be array");const ids=new Set();
  for(const r of records){for(const f of fields)assert(Object.hasOwn(r,f),r.id+" missing "+f);assert(typeof r.id==="string"&&r.id.length>0,r.id+" invalid id");assert(!ids.has(r.id),r.id+" duplicated");ids.add(r.id);
   for(const id of [...(r.source_id?[r.source_id]:[]),...(r.source_ids??[]),...(r.related_source_ids??[]),...(r.result_ids??[])])assert(sources.has(id),r.id+" broken source "+id);
   if(Object.hasOwn(r,"clinical_use"))assert(r.clinical_use===false,r.id+" clinical gate closed");
   if(name==="sources"){assert(Array.isArray(r.urls)&&r.urls.length>0,r.id+" missing URL");for(const u of r.urls){assert(/^https?:\/\/\S+$/.test(u),r.id+" bad URL");const norm=u.toLowerCase().replace(/\/$/,"");if(urlOwners.has(norm)&&urlOwners.get(norm)!==r.id)warnings.push("URL alias: "+urlOwners.get(norm)+" / "+r.id);else urlOwners.set(norm,r.id);}}
   if(name==="models")assert(r.horizon_years==null||(Number.isFinite(r.horizon_years)&&r.horizon_years>0),r.id+" invalid horizon");
   if(name==="estimates"){assert(Number.isFinite(r.value),r.id+" nonnumeric estimate");if(r.lower!=null||r.upper!=null)assert(Number.isFinite(r.lower)&&Number.isFinite(r.upper)&&r.lower<=r.value&&r.value<=r.upper,r.id+" invalid interval");if(["HR","RR","OR"].includes(r.metric))assert(r.value>0&&(r.lower==null||r.lower>0),r.id+" nonpositive ratio");if(r.confidence_level!=null)assert(r.confidence_level>0&&r.confidence_level<100,r.id+" invalid confidence level");}
  }
 }
 assert(sources.has(life.source_id),"life source missing");assert(life.clinical_use===false,"life gate");
 for(const [g,rows] of Object.entries(life.groups)){assert(rows[0].age===0&&rows[0].lx===100000,g+" radix");for(let i=0;i<rows.length;i++){const r=rows[i],n=rows[i+1];assert(r.lx>0&&r.Tx>0&&r.ex>0,g+" invalid row "+r.age);assert(Math.abs(r.Tx/r.lx-r.ex)<=0.055,g+" ex mismatch "+r.age);if(n){assert(n.age-r.age===r.n&&n.lx<=r.lx&&n.Tx<r.Tx,g+" nonmonotone or interval "+r.age);assert((r.Tx-n.Tx)>=r.n*n.lx-2&&(r.Tx-n.Tx)<=r.n*r.lx+2,g+" person years outside bounds "+r.age);}else assert(r.age===100&&r.n===null,g+" open interval");}}
 return {errors,warnings,counts:Object.fromEntries(Object.entries(c).map(([k,v])=>[k,v.length])),lifeRows:Object.values(life.groups).reduce((a,r)=>a+r.length,0)};
}
const result=check(catalog,life);
console.log(JSON.stringify(result,null,2));
if(result.errors.length)process.exitCode=1;
