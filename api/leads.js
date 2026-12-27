import {json} from "./_auth.js";
const clean=(v,n=120)=>String(v??"").trim().slice(0,n);
export async function handleLead(request,env){
 if(request.method!=="POST")return json({success:false,error:"Method not allowed"},405,{Allow:"POST"});
 if(!env.DB)return json({success:false,error:"Lead database unavailable"},503);
 try{
  const b=await request.json(),name=clean(b.name),mobile=clean(b.mobile,10),city=clean(b.city,80),product=clean(b.product,100),source=clean(b.source||"website",40),question=clean(b.question,1200),readiness=["low","medium","high"].includes(clean(b.readiness,20))?clean(b.readiness,20):"unknown";
  const allowedInterest=["उत्पाद में रुचि व्यक्त की","Product information","Order assistance","Talk to team","Health concern"];
  const interest=allowedInterest.includes(clean(b.interest,60))?clean(b.interest,60):"उत्पाद में रुचि व्यक्त की";
  if(!name||!/^[6-9][0-9]{9}$/.test(mobile)||!city||!product||b.consent!==true)return json({success:false,error:"नाम, सही मोबाइल, शहर, उत्पाद और संपर्क की अनुमति आवश्यक है।"},400);
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS sales_leads (id INTEGER PRIMARY KEY AUTOINCREMENT,name TEXT NOT NULL,mobile TEXT NOT NULL,city TEXT NOT NULL,product TEXT NOT NULL,source TEXT NOT NULL DEFAULT 'website',interest TEXT NOT NULL DEFAULT 'interested',readiness TEXT NOT NULL DEFAULT 'unknown',consent INTEGER NOT NULL DEFAULT 0,status TEXT NOT NULL DEFAULT 'new',notes TEXT NOT NULL DEFAULT '',created_at TEXT NOT NULL DEFAULT (datetime('now')),updated_at TEXT NOT NULL DEFAULT (datetime('now')))").run();
  const result=await env.DB.prepare("INSERT INTO sales_leads(name,mobile,city,product,source,interest,readiness,consent,notes) VALUES(?,?,?,?,?,?,?,1,?)").bind(name,mobile,city,product,source,interest,readiness,question ? "Customer question: "+question : "").run();
  return json({success:true,id:result.meta?.last_row_id||null,message:"आपकी जानकारी मिल गई। हमारी टीम अनुमति के अनुसार संपर्क करेगी।"});
 }catch(e){return json({success:false,error:"Lead सुरक्षित नहीं हो सकी। बाद में प्रयास करें।"},500)}
}
