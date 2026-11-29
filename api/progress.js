const {createHash,createHmac,timingSafeEqual}=require('node:crypto');
const validateRecords=require('../server/validate.cjs');
const cookieName='fw_device', lifetime=180*86400, key='fieldwork:learner:v1';
const maxBytes=2*1024*1024;
const compareAndSave=`
local current = tonumber(redis.call('HGET', KEYS[1], 'version') or '0')
if current ~= tonumber(ARGV[1]) then return -1 end
redis.call('HSET', KEYS[1], 'version', current+1, 'records', ARGV[2])
return current+1`;
function equal(a,b){
  const digest=s=>createHash('sha256').update(s).digest();
  return typeof a==='string' && typeof b==='string' && timingSafeEqual(digest(a),digest(b));
}
function ticket(expires,secret){
  const mac=createHmac('sha256',secret).update(cookieName+':'+expires).digest('base64url');
  return expires+'.'+mac;
}
function authorized(cookie,secret,now){
  const token=(cookie||'').split(';').map(s=>s.trim()).find(s=>s.startsWith(cookieName+'='))?.slice(cookieName.length+1);
  if(!token || !/^\d{10,12}\.[\w-]{43}$/.test(token)) return false;
  const expires=Number(token.split('.')[0]);
  return expires>now && equal(token,ticket(expires,secret));
}
async function redis(cmd){
  const response=await fetch(process.env.UPSTASH_REDIS_REST_URL,{method:'POST',redirect:'error',
    headers:{Authorization:'Bearer '+process.env.UPSTASH_REDIS_REST_TOKEN,'Content-Type':'application/json'},
    body:JSON.stringify(cmd),signal:AbortSignal.timeout(8000)});
  if(!response.ok) throw Error('Store unavailable');
  const data=await response.json();
  if(data.error) throw Error('Store unavailable');
  return data.result;
}
module.exports=async function progress(req,res){
  const reply=(status,payload)=>{res.statusCode=status;res.end(JSON.stringify(payload));};
  res.setHeader('Cache-Control','private, no-store');
  res.setHeader('Content-Type','application/json; charset=utf-8');
  res.setHeader('Vary','Cookie');
  const secret=process.env.FIELDWORK_STUDY_CODE;
  if(!secret || secret.length<32 || !process.env.UPSTASH_REDIS_REST_TOKEN || !process.env.UPSTASH_REDIS_REST_URL?.startsWith('https://'))
    return reply(503,{error:'not_configured'});
  if(!['GET','POST','PUT'].includes(req.method)) {res.setHeader('Allow','GET, POST, PUT');return reply(405,{error:'method'});}
  if(req.headers['x-fieldwork']!=='sync') return reply(403,{error:'request'});
  if(req.headers.origin){
    let origin;
    try{origin=new URL(req.headers.origin);}catch{return reply(403,{error:'origin'});}
    if(origin.host!==req.headers.host || !['https:','http:'].includes(origin.protocol)) return reply(403,{error:'origin'});
  }
  const now=Math.floor(Date.now()/1000);
  if(req.method!=='POST' && !authorized(req.headers.cookie,secret,now)) return reply(401,{error:'pair_required'});
  let body;
  if(req.method!=='GET'){
    if(!req.headers['content-type']?.toLowerCase().startsWith('application/json')) return reply(415,{error:'json_required'});
    try{
      const raw=typeof req.body==='string'?req.body:JSON.stringify(req.body);
      if(!raw || Buffer.byteLength(raw)>maxBytes) return reply(413,{error:'too_large'});
      body=JSON.parse(raw);
    }catch{return reply(400,{error:'invalid_json'});}
  }
  if(req.method==='POST'){
    if(!equal(body?.code,secret)) return reply(401,{error:'invalid_code'});
    const local=/^(127\.0\.0\.1|localhost)(:\d+)?$/.test(req.headers.host||'') && !process.env.VERCEL;
    res.setHeader('Set-Cookie',`${cookieName}=${ticket(now+lifetime,secret)}; Path=/api; Max-Age=${lifetime}; HttpOnly; SameSite=Strict${local?'':'; Secure'}`);
    return reply(200,{paired:true});
  }
  try{
    if(req.method==='GET'){
      const [version,raw]=await redis(['HMGET',key,'version','records']);
      if(version===null && raw===null) return reply(200,{version:0,records:{}});
      if(!version || !raw || !Number.isSafeInteger(Number(version)) || Number(version)<1) throw Error('Invalid cloud record');
      return reply(200,{version:Number(version),records:JSON.parse(raw)});
    }
    if(!Number.isSafeInteger(body?.version) || body.version<0) return reply(400,{error:'invalid_version'});
    try{validateRecords(body.records);}catch{return reply(400,{error:'invalid_records'});}
    const version=await redis(['EVAL',compareAndSave,1,key,body.version,JSON.stringify(body.records)]);
    if(version===-1) return reply(409,{error:'changed'});
    if(version!==body.version+1) throw Error('Unexpected store response');
    return reply(200,{version});
  }catch{return reply(503,{error:'store_unavailable'});}
};
