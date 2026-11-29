const test=require('node:test'),assert=require('node:assert/strict');
const {merge,same}=require('../dist/sync-merge.js'),{createServer}=require('../tools/dev.cjs');
const fakeRedis=require('./fake-redis.cjs');
const prefix='fieldwork.learn.v1.',quiz='fieldwork-cele-v1';
test('quiz and draft changes merge by day; related conflicts stay together',()=>{
  const blank={first:{},practice:{},daily:{},drafts:{}};
  const root={[quiz]:blank},a={[quiz]:{...blank,daily:{8:['old']},dailyPlans:{8:['a']}}},b={[quiz]:{...blank,drafts:{'topic-0':[1]}}};
  const disjoint=merge(root,a,b);
  assert.deepEqual(disjoint.conflicts,[]);assert.deepEqual(disjoint.records[quiz].daily,a[quiz].daily);
  assert.deepEqual(disjoint.records[quiz].drafts,b[quiz].drafts);
  const other={[quiz]:{...blank,drafts:{'daily-8':['draft']},dailyPlans:{8:['b']}}};
  assert.deepEqual(merge(root,a,other).conflicts,['daily 8']);
  const resolved=merge(root,a,other,'cloud').records;
  assert.ok(same(resolved,other));
});
test('different device edits survive; dates unite and competing note edits require a choice',()=>{
  const note=prefix+'note.q',dates=prefix+'reviewDates';
  const base={[note]:'before',[dates]:[10]},a={[note]:'left',[dates]:[10,12]},b={[note]:'right',[dates]:[10,11],[prefix+'theme']:'dark'};
  const merged=merge(base,a,b,'local');assert.deepEqual(merged.conflicts,['note.q']);
  assert.equal(merged.records[note],'left');assert.equal(merged.records[prefix+'theme'],'dark');
  assert.deepEqual(merged.records[dates],[10,11,12]);
  assert.ok(same(merge({}, {}, b).records,b));
});
test('API pairs a device, validates progress, rejects stale writes and reports store failures',async t=>{
  const fixture=fakeRedis(),server=createServer();
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  t.after(async()=>{fixture.reset();await new Promise(r=>server.close(r));});
  const url='http://127.0.0.1:'+server.address().port+'/api/progress';
  let cookie='';
  const request=(method,body,extra={})=>fetch(url,{method,headers:{'X-Fieldwork':'sync','Content-Type':'application/json',cookie,...extra},body:body===undefined?undefined:JSON.stringify(body)});
  process.env.FIELDWORK_STUDY_CODE='short';
  const misconfigured=await request('GET');
  assert.equal(misconfigured.status,503);
  assert.deepEqual((await misconfigured.json()).issues,['FIELDWORK_STUDY_CODE needs at least six characters.']);
  const initialUrl=process.env.UPSTASH_REDIS_REST_URL;
  process.env.UPSTASH_REDIS_REST_URL='redis://private-value';
  delete process.env.UPSTASH_REDIS_REST_TOKEN;
  assert.deepEqual((await (await request('GET')).json()).issues,[
    'FIELDWORK_STUDY_CODE needs at least six characters.','UPSTASH_REDIS_REST_TOKEN is missing.',
    'UPSTASH_REDIS_REST_URL needs the full HTTPS REST URL.'
  ]);
  process.env.UPSTASH_REDIS_REST_URL=' '+initialUrl+' ';
  process.env.UPSTASH_REDIS_REST_TOKEN=' fixture-token ';
  process.env.FIELDWORK_STUDY_CODE=fixture.code;
  assert.equal(fixture.code.length,6);
  assert.equal((await request('GET')).status,401);
  assert.equal((await request('POST',{code:'incorrect'})).status,401);
  assert.equal((await request('POST',{code:fixture.code},{origin:'https://different.invalid'})).status,403);
  const paired=await request('POST',{code:fixture.code});
  assert.equal(paired.status,200);const raw=paired.headers.get('set-cookie');assert.match(raw,/HttpOnly/);assert.match(raw,/SameSite=Strict/);
  assert.ok(!raw.includes(fixture.code));cookie=raw.split(';')[0];
  assert.deepEqual(await (await request('GET')).json(),{version:0,records:{}});
  assert.equal((await request('PUT',{version:0,records:{bad:'x'}})).status,400);
  const records={[prefix+'saved.soil-phases']:true,[prefix+'note.soil-phases-1']:'Use dry mass'};
  const writes=await Promise.all([request('PUT',{version:0,records}),request('PUT',{version:0,records})]);
  assert.deepEqual(writes.map(r=>r.status).sort(),[200,409]);
  assert.deepEqual(await (await request('GET')).json(),{version:1,records});
  for(let i=0;i<5;i++) assert.equal((await request('POST',{code:fixture.code.toLowerCase()})).status,401);
  const limited=await request('POST',{code:fixture.code});
  assert.equal(limited.status,429);assert.ok(Number(limited.headers.get('retry-after'))>0);
  assert.equal((await request('GET')).status,200);
  assert.equal((await request('GET',undefined,{'X-Fieldwork':''})).status,403);
  fixture.setOffline(true);assert.equal((await request('GET')).status,503);
  delete process.env.FIELDWORK_STUDY_CODE;assert.equal((await request('GET')).status,503);
});
