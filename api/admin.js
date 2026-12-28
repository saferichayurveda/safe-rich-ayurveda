import {json,createSession,validSession,cookie,sameOrigin} from "./_auth.js";
import {scoreLead} from "./lead-score.js";
const clean=(v,n=300)=>String(v??"").trim().slice(0,n);
async function ready(env){await env.DB.prepare("CREATE TABLE IF NOT EXISTS sales_leads (id INTEGER PRIMARY KEY AUTOINCREMENT,name TEXT NOT NULL,mobile TEXT NOT NULL,city TEXT NOT NULL,product TEXT NOT NULL,source TEXT NOT NULL DEFAULT 'website',interest TEXT NOT NULL DEFAULT 'interested',readiness TEXT NOT NULL DEFAULT 'unknown',consent INTEGER NOT NULL DEFAULT 0,status TEXT NOT NULL DEFAULT 'new',notes TEXT NOT NULL DEFAULT '',created_at TEXT NOT NULL DEFAULT (datetime('now')),updated_at TEXT NOT NULL DEFAULT (datetime('now')))").run()}
export async function handleAdmin(request,env){
 const path=new URL(request.url).pathname;
 if(path==="/api/sales/admin/login"){
  if(request.method!=="POST")return json({success:false,error:"Method not allowed"},405,{Allow:"POST"});
  if(!sameOrigin(request))return json({success:false,error:"Invalid origin"},403);
  if(!env.ADMIN_PASSWORD||!env.SESSION_SECRET)return json({success:false,error:"Cloudflare secrets configured नहीं हैं।"},503);
  try{const b=await request.json();const supplied=String(b.password||"");const a=new TextEncoder().encode(supplied),z=new TextEncoder().encode(env.ADMIN_PASSWORD);let diff=a.length^z.length;for(let i=0;i<Math.max(a.length,z.length);i++)diff|=(a[i%Math.max(1,a.length)]||0)^(z[i%Math.max(1,z.length)]||0);if(diff)return json({success:false,error:"Password सही नहीं है।"},401);const token=await createSession(env);return json({success:true},200,{ "Set-Cookie":cookie(token,28800)})}catch{return json({success:false,error:"Login असफल रहा।"},500)}
 }
 if(path==="/api/sales/admin/logout"){return json({success:true},200,{"Set-Cookie":cookie("",0)})}
 if(!await validSession(request,env))return json({success:false,error:"Admin login आवश्यक है।"},401);
 if(path==="/api/sales/admin/leads"&&request.method==="GET"){await ready(env);const rows=await env.DB.prepare("SELECT id,name,mobile,city,product,source,interest,readiness,consent,status,notes,created_at,updated_at FROM sales_leads ORDER BY id DESC LIMIT 500").all();return json({success:true,leads:(rows.results||[]).map(x=>({...x,...scoreLead(x)}))})}
 if(path==="/api/sales/admin/referrals"&&request.method==="GET"){
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS referrals (code TEXT PRIMARY KEY,name TEXT NOT NULL,mobile TEXT NOT NULL,created_at TEXT NOT NULL DEFAULT (datetime('now')))").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS referral_orders (id INTEGER PRIMARY KEY AUTOINCREMENT,referral_code TEXT NOT NULL,customer_mobile TEXT NOT NULL,product_total INTEGER NOT NULL,reward INTEGER NOT NULL DEFAULT 100,status TEXT NOT NULL DEFAULT 'pending',created_at TEXT NOT NULL DEFAULT (datetime('now')))").run();
  const rows=await env.DB.prepare("SELECT id,referral_code,customer_mobile,product_total,reward,status,created_at FROM referral_orders ORDER BY id DESC LIMIT 500").all();
  return json({success:true,referrals:rows.results||[]});
 }
 if(path==="/api/sales/admin/referrals"&&request.method==="PATCH"){
  if(!sameOrigin(request))return json({success:false,error:"Invalid origin"},403);
  let b;try{b=await request.json()}catch{return json({success:false,error:"Invalid JSON"},400)}
  const id=Number(b.id),status=clean(b.status,20);
  if(!Number.isInteger(id)||id<1||!["approved","rejected"].includes(status))return json({success:false,error:"Invalid referral review"},400);
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS referrals (code TEXT PRIMARY KEY,name TEXT NOT NULL,mobile TEXT NOT NULL,created_at TEXT NOT NULL DEFAULT (datetime('now')))").run();
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS referral_orders (id INTEGER PRIMARY KEY AUTOINCREMENT,referral_code TEXT NOT NULL,customer_mobile TEXT NOT NULL,product_total INTEGER NOT NULL,reward INTEGER NOT NULL DEFAULT 100,status TEXT NOT NULL DEFAULT 'pending',created_at TEXT NOT NULL DEFAULT (datetime('now')))").run();
  const result=status==="approved"
   ?await env.DB.prepare("UPDATE referral_orders SET status='approved' WHERE id=? AND status='pending' AND product_total>=2500 AND EXISTS (SELECT 1 FROM referrals r WHERE r.code=referral_orders.referral_code AND r.mobile<>referral_orders.customer_mobile)").bind(id).run()
   :await env.DB.prepare("UPDATE referral_orders SET status='rejected' WHERE id=? AND status='pending'").bind(id).run();
  if(!result.meta?.changes)return json({success:false,error:status==="approved"?"Referral पात्र नहीं है, ₹2,500 की शर्त पूरी नहीं है, या पहले ही review हो चुका है।":"यह referral पहले ही review हो चुका है या नहीं मिला।"},404);
  return json({success:true,status});
 }
 if(path==="/api/sales/admin/leads"&&request.method==="PATCH"){
  if(!sameOrigin(request))return json({success:false,error:"Invalid origin"},403);
  const b=await request.json(),id=Number(b.id),status=clean(b.status,30),rawReadiness=clean(b.readiness,30),readiness=["unknown","low","medium","high"].includes(rawReadiness)?rawReadiness:"unknown",notes=clean(b.notes,1000);
  if(!Number.isInteger(id)||id<1||!["new","contacted","interested","follow_up","ordered","closed","not_interested"].includes(status))return json({success:false,error:"Invalid lead update"},400);
  await ready(env);await env.DB.prepare("UPDATE sales_leads SET status=?,readiness=?,notes=?,updated_at=datetime('now') WHERE id=?").bind(status,readiness,notes,id).run();return json({success:true});
 }
 return json({success:false,error:"Not found"},404)
}
