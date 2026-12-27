// Rule-based lead priority score for the free MVP. This is not an AI diagnosis or an AI model.
export function scoreLead(lead){
 let score=20;
 if(lead.consent) score+=15;
 if(lead.readiness==="high") score+=30;
 else if(lead.readiness==="medium") score+=20;
 else if(lead.readiness==="low") score+=5;
 if(lead.status==="interested") score+=20;
 else if(lead.status==="follow_up") score+=15;
 else if(lead.status==="contacted") score+=8;
 else if(lead.status==="ordered") score=100;
 if(lead.status==="closed"||lead.status==="not_interested") score=0;
 const ageHours=Math.max(0,(Date.now()-Date.parse(String(lead.created_at||"").replace(" ","T")+"Z"))/3600000);
 if(Number.isFinite(ageHours)&&ageHours<24&&lead.status==="new")score+=10;
 score=Math.max(0,Math.min(100,score));
 return {score,priority:score>=70?"high":score>=40?"medium":"low"};
}
