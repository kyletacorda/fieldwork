const assert=require('node:assert/strict');
// Test-only Redis REST stand-in for the two commands used by the API.
module.exports=function fakeRedis(){
  let version=0,records=null,unavailable=false;
  const original=global.fetch;
  const url='https://fixture.invalid';
  const settings={UPSTASH_REDIS_REST_URL:url,UPSTASH_REDIS_REST_TOKEN:'fixture-token',FIELDWORK_STUDY_CODE:'test-only-fieldwork-pairing-code-12345678'};
  const previous=Object.fromEntries(Object.keys(settings).map(k=>[k,process.env[k]]));
  Object.assign(process.env,settings);
  global.fetch=async(target,options)=>{
    if(target!==url)return original(target,options);
    assert.equal(options.headers.Authorization,'Bearer fixture-token');
    if(unavailable)return Response.json({error:'offline'},{status:503});
    const args=JSON.parse(options.body);
    if(args[0]==='HMGET'){
      assert.deepEqual(args,['HMGET','fieldwork:learner:v1','version','records']);
      return Response.json({result:[version?String(version):null,records]});
    }
    assert.equal(args[0],'EVAL');assert.equal(args[2],1);
    assert.equal(args[3],'fieldwork:learner:v1');
    if(args[4]!==version)return Response.json({result:-1});
    records=args[5];version++;
    return Response.json({result:version});
  };
  return {code:settings.FIELDWORK_STUDY_CODE,setOffline(value){unavailable=value;},reset(){
    global.fetch=original;
    for(const [k,v] of Object.entries(previous)){if(v===undefined)delete process.env[k];else process.env[k]=v;}
  }};
};
