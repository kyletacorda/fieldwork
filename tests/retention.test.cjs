const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
function fixture(){
  const map=new Map();
  const c=vm.createContext({localStorage:{getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)},
    document:{documentElement:{dataset:{}},querySelector:()=>null},window:{addEventListener(){}},matchMedia:()=>({matches:false})});
  for(const f of ['questions','lessons','hydraulic-lessons','fluid-lessons','soil-lessons','foundation-lessons','transfer','learning','retention']){
    vm.runInContext(fs.readFileSync(path.join(__dirname,'../dist/'+f+'.js'),'utf8'),c);
  }
  const run=s=>vm.runInContext(s,c);
  run(`const l=lessons[0], q=catalog.get(l.checks[0].id), key=q.options.indexOf(q.answer);
    const response=(day,ok,confidence='medium')=>({day,confidence,correct:ok,choice:ok?key:(key+1)%q.options.length});
    const result=()=>evidence(q);
    const strength=day=>estimateMastery([result()],day);`);
  return run;
}
test('an immediate correction updates the notebook without increasing assessed mastery or XP',()=>{
  const run=fixture();
  run("recordAttempt(q,response(100,false,'high'),'daily-100-0')");
  run("recordAttempt(q,response(100,false,'high'),'daily-100-0')");
  assert.equal(run('result().misses'),1);
  const score=run('strength(100).score');
  run('recordAttempt(q,response(100,true))');
  assert.equal(run('strength(100).score'),score);
  assert.equal(run('result().latest.correct'),true);
  assert.equal(run('result().due'),101);
  assert.equal(run('reviewStatus({},100).xp'),0);
  run('recordAttempt(q,response(101,true))');
  assert.equal(run('result().retainedDays'),1);
  assert.equal(run('reviewStatus({},101).xp'),3);
  const improved=run('strength(101).score');
  run('recordAttempt(q,response(101,true))');
  assert.equal(run('strength(101).score'),improved);
  assert.equal(run('result().retainedDays'),1);
});
test('formula intervals and daily personalization are deterministic and respect weak evidence',()=>{
  const run=fixture();
  run("gradeFormula(l,'good',100);gradeFormula(l,'easy',100)");
  assert.equal(run('formulaSchedule(l).due'),103);
  run("gradeFormula(l,'easy',103)");
  assert.equal(run('formulaSchedule(l).due'),111);
  run("gradeFormula(l,'again',104)");
  assert.equal(run('formulaSchedule(l).due'),105);
  run('recordAttempt(q,response(100,false))');
  assert.notEqual(run('rankChecks(100)[0].id'),run('q.id'));
  assert.equal(run('rankChecks(100)[0].lesson.id'),run('l.id'));
  assert.equal(run('dailyPicks(101)[0]'),run('q.id'));
  assert.equal(run('new Set(dailyPicks(101).map(id=>catalog.get(id).lesson.id)).size'),3);
  assert.equal(run('dailyPicks(101).join()'),run('dailyPicks(101).join()'));
});
test('mastery requires breadth and delayed recall, and confidence affects review time',()=>{
  const run=fixture();
  run("const high=q=>({choice:q.options.indexOf(q.answer),correct:true,confidence:'high'}); const sample=l.checks.map(v=>catalog.get(v.id));");
  run('sample.forEach(v=>recordAttempt(v,{...high(v),day:100}))');
  assert.equal(run('estimateMastery(sample.map(v=>evidence(v)),100).level'),'Developing');
  run('sample.forEach(v=>recordAttempt(v,{...high(v),day:105}))');
  assert.equal(run('estimateMastery(sample.map(v=>evidence(v)),105).level'),'Advanced');
  run('sample.forEach(v=>recordAttempt(v,{...high(v),day:119}))');
  assert.equal(run('estimateMastery(sample.map(v=>evidence(v)),119).level'),'Mastered');
  assert.notEqual(run('estimateMastery(sample.map(v=>evidence(v)),200).level'),'Mastered');
  run("recordAttempt(q,response(200,true,'low'))");
  assert.ok(run('result().due')<=203);
  assert.ok(run('result().retained')<200);
  assert.equal(run('strength(200).retained'),0);
});
test('six-question and legacy daily backups validate; inconsistent plans and notes are rejected',()=>{
  const run=fixture();
  run(`const ids=dailyPicks(100), a={choice:0,correct:false}, store={first:{},dailyPlans:{100:ids},daily:{100:Array(6).fill(a),99:Array(3).fill(a)},practice:{},drafts:{}};
    const file={format:'fieldwork-progress',version:1,exportedAt:'2027-01-01',records:{'fieldwork-cele-v1':store}};
    progressStore.validate(file);`);
  assert.throws(()=>run('store.dailyPlans[100]=[ids[0],ids[0],ids[0]];progressStore.validate(file)'));
  run('store.dailyPlans[100]=ids');
  assert.throws(()=>run("file.records['fieldwork.learn.v1.note.'+q.id]='x'.repeat(2001);progressStore.validate(file)"));
});
test('numeric substitutions share an XP family and completion history awards once per date',()=>{
  const run=fixture();
  assert.equal(run("reviewStatus({first:{'0-3':{correct:true,topic:0},'0-5':{correct:true,topic:0}},daily:{100:[]}},100).xp"),12);
});

