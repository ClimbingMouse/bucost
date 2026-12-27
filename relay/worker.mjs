// One private Worker and KV binding per person. The Worker receives ciphertext only.
export default {
 async fetch(req,env){
  const headers={
    'Access-Control-Allow-Origin':'https://climbingmouse.github.io',
    'Access-Control-Allow-Headers':'Authorization, Content-Type',
    'Access-Control-Allow-Methods':'GET, PUT, OPTIONS',
    'Cache-Control':'no-store','Content-Type':'text/plain'
  }
  const reply=(body,status=200)=>new Response(body,{headers,status})
  if(new URL(req.url).pathname!=='/inbox')return reply('',404)
  if(req.method==='OPTIONS')return reply('')
  if(!env.INBOX||!env.TOKEN||env.TOKEN.length<32||req.headers.get('Authorization')!=='Bearer '+env.TOKEN)return reply('',401)
  if(req.method==='GET')return reply(await env.INBOX.get('snapshot')||'')
  if(req.method!=='PUT')return reply('',405)
  const s=await req.text()
  if(s.length<80||s.length>8000000||s.length%2||!/^[0-9a-f]+$/.test(s))return reply('',400)
  await env.INBOX.put('snapshot',s,{expirationTtl:604800})
  return reply('ok')
 }
}
