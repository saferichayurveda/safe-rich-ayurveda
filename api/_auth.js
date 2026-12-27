const enc=new TextEncoder();
const b64u=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const unb64u=s=>Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/")+"=".repeat((4-s.length%4)%4)),c=>c.charCodeAt(0));
async function sign(value,secret){const key=await crypto.subtle.importKey("raw",enc.encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign","verify"]);return b64u(await crypto.subtle.sign("HMAC",key,enc.encode(value)))}
export async function createSession(env){const payload=b64u(enc.encode(String(Date.now())));return payload+"."+await sign(payload,env.SESSION_SECRET)}
export async function validSession(request,env){const cookie=request.headers.get("Cookie")||"";const token=cookie.split(";").map(x=>x.trim()).find(x=>x.startsWith("sra_admin="))?.slice(10);if(!token||!env.SESSION_SECRET)return false;const [payload,sig,...rest]=token.split(".");if(!payload||!sig||rest.length)return false;const expected=await sign(payload,env.SESSION_SECRET);if(sig!==expected)return false;try{const time=Number(new TextDecoder().decode(unb64u(payload)));return Number.isFinite(time)&&Date.now()-time<8*60*60*1000&&time<=Date.now()+60000}catch{return false}}
export const cookie=(value,maxAge)=>"sra_admin="+value+"; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age="+maxAge;
export const json=(data,status=200,headers={})=>Response.json(data,{status,headers});
export function sameOrigin(request){const origin=request.headers.get("Origin");return !origin||origin===new URL(request.url).origin}
