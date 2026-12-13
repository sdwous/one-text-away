import http from 'node:http';
const KEY=process.env.LINQ_API_KEY, BASE='https://api.linqapp.com/api/partner/v3';
async function reply(chatId,text){await fetch(`${BASE}/chats/${chatId}/messages`,{method:'POST',headers:{Authorization:`Bearer ${KEY}`,'Content-Type':'application/json'},body:JSON.stringify({parts:[{type:'text',value:text}]})})}
export function brain(s){s=(s||'').toLowerCase();
 if(s.includes('card'))return 'Card draft: Merry Christmas! I picked this thinking of you. Want it funnier or shorter?';
 if(s.includes('remind'))return 'Reminder set: buy by Dec 20, wrap by Dec 23, card signed Dec 24.';
 const m=s.match(/\$?\s?(\d{1,4})/),budget=m?+m[1]:null;
 return `Santa's shortlist${budget?` under $${budget}`:''}: 1. experience voucher for two 2. photo book of your year together 3. cozy blanket + hot chocolate kit. Reply card or remind me.`}
http.createServer(async(req,res)=>{let b='';for await(const c of req)b+=c;res.end('ok');
 try{const e=JSON.parse(b);if(e.type==='message.received')await reply(e.data.chat_id,brain(e.data.parts?.[0]?.value))}catch{}}).listen(process.env.PORT||8787);
