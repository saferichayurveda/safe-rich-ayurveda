import { onRequestPost as registerReferral } from "./api/referral/register.js";
import { onRequestGet as getReferralStats } from "./api/referral/stats.js";
import { onRequestPost as recordReferralOrder } from "./api/referral/order.js";
import { handleLead } from "./api/leads.js";
import { handleAdmin } from "./api/admin.js";
import { onRequestPost as handleAiChat } from "./api/ai-chat.js";

const jsonMethodNotAllowed = () => Response.json({ success:false,error:"Method not allowed" },{status:405});
export default {
 async fetch(request,env){
  const {pathname}=new URL(request.url);
  if(pathname==="/api/referral/register")return request.method==="POST"?registerReferral({request,env}):jsonMethodNotAllowed();
  if(pathname==="/api/referral/stats")return request.method==="GET"?getReferralStats({request,env}):jsonMethodNotAllowed();
  if(pathname==="/api/referral/order")return request.method==="POST"?recordReferralOrder({request,env}):jsonMethodNotAllowed();
  if(pathname==="/api/sales/leads")return handleLead(request,env);
  if(pathname==="/api/ai-chat")return request.method==="POST"?handleAiChat({request,env}):jsonMethodNotAllowed();
  if(pathname.startsWith("/api/sales/admin/"))return handleAdmin(request,env);
  return env.ASSETS.fetch(request);
 }
};
