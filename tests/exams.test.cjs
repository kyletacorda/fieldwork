const test=require('node:test'), assert=require('node:assert/strict');
const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm');
function fixture(){
  const storage=new Map(),ctx=vm.createContext({localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},document:{documentElement:{dataset:{}},querySelector:()=>null},window:{addEventListener(){}},matchMedia:()=>({matches:false})});
  for(const name of ['questions','lessons','hydraulic-lessons','fluid-lessons','soil-lessons','foundation-lessons','transfer','learning','retention','exams','revision']){
    vm.runInContext(fs.readFileSync(path.join(__dirname,'../dist/'+name+'.js'),'utf8'),ctx);
  }
  return code=>vm.runInContext(code,ctx);
}
test('paper allocation honors subject coverage and avoids repeated numerical families',()=>{
  const run=fixture();
  for(const [mode,max] of [['structure',4],['math',12],['water',126],['mixed',142]]){
    const paper=run(`newExam('${mode}',${max},5,10000)`);
    assert.equal(paper.ids.length,max);
    assert.ok(run(`validRun(newExam('${mode}',${max},5,10000))`));
    assert.throws(()=>run(`newExam('${mode}',${max+1},5,10000)`));
  }
  assert.throws(()=>run("newExam('mixed',2,5,10000)"));
  assert.deepEqual(run("newExam('mixed',10,5,10000).ids"),run("newExam('mixed',10,5,10000).ids"));
  assert.ok(run("const first=newExam('water',6,5,10000);newExam('water',6,5,10001,[first]).ids.every(id=>!first.ids.includes(id))"));
  assert.ok(run("[...recallChecks,...multiStepChecks].every(id=>catalog.has(id))"));
});
test('revision combines recurring errors, due questions and a pinned formula',()=>{
  const run=fixture();
  run(`const day=21000, l=lessons[0], first=catalog.get(l.checks[0].id), second=catalog.get(l.checks[1].id);
    for(const q of [first,second]) recordAttempt(q,{day:day-1,choice:q.options.findIndex(a=>a!==q.answer),confidence:'medium',correct:false});
    const due=catalog.get(lessons[1].checks[0].id);
    recordAttempt(due,{day:day-10,choice:due.options.indexOf(due.answer),correct:true,confidence:'medium'});
    learner.put('pin.'+lessons[5].id,true);
    const items=revisionItems(day), session={day,items,index:0,answers:[]};`);
  assert.equal(run("items[0].reason"),'recurring');
  assert.equal(run("items[1].id"),run('due.id'));
  assert.ok(run("items.some(r=>r.id===lessons[5].id && r.reason==='pinned')"));
  assert.ok(run('validRevision(session)'));
  assert.equal(run('JSON.stringify(items)'),run('JSON.stringify(revisionItems(day))'));
});
test('revision draws on submitted mock misses and excludes unanswered mock items',()=>{
  const run=fixture();
  run(`const r=newExam('structure',4,15,Date.now()),q=questionById(r.ids[0]);
    const answered=amendExam(r,'answer',0,q.options.findIndex(v=>v!==q.answer),r.start);
    learner.put('mockRuns',[amendExam(answered,'submit',0,null,r.start)]);
    const mistakes=revisionNotebook(reviewStatus()),items=revisionItems(phDay());`);
  assert.equal(run('mistakes.size'),1);
  assert.equal(run('items[0].id'),run('q.id'));
});
test('revision backups accept valid steps and reject impossible cursors, answer data and duplicate cards',()=>{
  const run=fixture();
  run(`const s={day:20000,index:0,items:revisionItems(20000),answers:[]}, key='fieldwork.learn.v1.revisionSession';
    const backup={format:'fieldwork-progress',version:1,exportedAt:'2027-01-01',records:{[key]:s}};
    progressStore.validate(backup);`);
  for(const changes of ['index:1','items:[]','items:[s.items[0],s.items[0],...s.items.slice(2)]','answers:[{day:20000,due:20001,confidence:"low",choice:99}]','finishedDay:20000']){
    assert.throws(()=>run(`backup.records[key]={...s,${changes}};progressStore.validate(backup)`));
  }
});
test('final-week routing uses each planned date and stops at Manila midnight on the target day',()=>{
  const run=fixture();
  run("const p={...standardPlan,days:[0,1,2,3,4,5,6]}, target=Date.UTC(2027,2,1)/86400000;const week=studyAgenda(p,target-8,[]).dates");
  assert.notEqual(run('week[0].url'),'review.html#revision');
  assert.ok(run("week.slice(1).every(d=>d.url==='review.html#revision')"));
  assert.equal(run("studyAgenda(p,phDay(Date.parse('2027-02-28T15:59:59Z')),[]).dates.length"),1);
  assert.equal(run("studyAgenda(p,phDay(Date.parse('2027-02-28T16:00:00Z')),[]).dates.length"),0);
});
test('channel revision examples satisfy the area and minimum-perimeter conditions',()=>{
  const run=fixture(),steps=run("lessonById('channel-sections').extension.steps");
  const [area,z,y,b]=steps[2].match(/A = ([\d.]+) m² and z = ([\d.]+), y = ([\d.]+) m and b = ([\d.]+) m/).slice(1).map(Number);
  assert.equal((b+z*y)*y,area);
  const perimeter=depth=>area/depth+depth*(2*Math.hypot(1,z)-z);
  assert.equal(perimeter(y),7);assert.equal(area/perimeter(y),1);
  assert.ok(perimeter(y-.01)>7 && perimeter(y+.01)>7);
  const [triArea,depth,topWidth]=steps[3].match(/A = ([\d.]+) m², the efficient triangle is ([\d.]+) m deep with a ([\d.]+) m top width/).slice(1).map(Number);
  assert.equal(depth*topWidth/2,triArea);assert.equal(topWidth/(2*depth),1);
});
test('laboratory liquid-limit cases interpolate the original bracketing readings',()=>{
  const steps=fixture()("lessonById('atterberg').extension.steps");
  for(const step of steps.slice(2)){
    const [,w1,x1,w2,x2,target]=step.match(/(\d+)% at (\d+) (?:blows|mm) and (\d+)% at (\d+) (?:blows|mm)\. At (\d+)/).map(Number);
    const result=w1+(w2-w1)*Math.log(target/x1)/Math.log(x2/x1);
    const printed=Number(step.match(/liquid limit is (?:about )?([\d.]+)%/)[1]);
    assert.ok(Math.abs(result-printed)<0.005);
  }
});
test('deadline bounds edits, blanks score zero and finalized results are immutable',()=>{
  const run=fixture();
  run("let r=newExam('mixed',3,1,10000);const q=questionById(r.ids[0]);const correct=q.options.indexOf(q.answer);r=amendExam(r,'answer',0,correct,69999);r=amendExam(r,'flag',0,null,69999);r=amendExam(r,'move',2,null,69999)");
  assert.equal(run('r.index'),2);assert.equal(run('r.flags[0]'),true);assert.equal(run('examReport(r)'),null);
  run("r=amendExam(r,'answer',1,0,70000)");
  assert.equal(run('r.closed'),70000);assert.equal(run('r.choices[1]'),null);
  assert.equal(run('examReport(r).right'),1);assert.equal(run('examReport(r).percent'),33);
  assert.equal(run('examReport(r).blank'),2);
  assert.equal(run('examReport(r).weighted'),run('examGroups.find(g=>g.id===examGroup(q)).weight'));
  assert.ok(run("amendExam(r,'submit',0,null,80000)===r"));
});
test('study plan uses Manila weekdays, due reviews, mock errors, weekly goal and target boundaries',()=>{
  const run=fixture();
  run("const day=Date.UTC(2027,1,1)/86400000, p={...standardPlan,date:'2027-02-10',days:[1,3],goal:2};let r=newExam('water',1,10,day*86400000);r=amendExam(r,'submit',0,null,r.start)");
  assert.equal(run('validPlan(p)'),true);assert.equal(run("validPlan({...p,date:'2027-02-30'})"),false);
  assert.equal(run('validPlan({...p,goal:3})'),false);
  assert.deepEqual(Array.from(run('studyAgenda(p,day,[r]).dates.map(d=>d.day)')),[run('day'),run('day+2')]);
  assert.match(run('studyAgenda(p,day,[r]).dates[0].hint'),/recent mock/);
  run("learner.put('card.'+lessons[0].id,{due:day,interval:1,last:day-1,rating:'again'})");
  assert.match(run('studyAgenda(p,day,[r]).dates[0].title'),/Recall due/);
  assert.equal(run('studyAgenda(p,day+9,[r]).dates.length'),0);
  run("learner.put('mockRuns',[r])");
  assert.equal(run('studyDays({daily:{},first:{}}).get(day).mocks'),1);
});
test('backup validation accepts active and closed papers, rejects corrupt state and impossible settings',()=>{
  const run=fixture();
  run("const r=newExam('structure',3,20,10000);const key='fieldwork.learn.v1.mockRuns';const file={format:'fieldwork-progress',version:1,exportedAt:'2027-01-01',records:{[key]:[r],'fieldwork.learn.v1.studyPlan':standardPlan}};progressStore.validate(file)");
  for(const field of ["choices:[99,null,null]","end:r.end+1","flags:[]","closed:r.end+1","ids:[r.ids[0],r.ids[0],r.ids[2]]"]){
    assert.throws(()=>run(`file.records[key]=[{...r,${field}}];progressStore.validate(file)`));
  }
  run("file.records[key]=[{...r,closed:r.end},{...r,start:r.end+2,end:r.end+2+60000}];progressStore.validate(file)");
  assert.throws(()=>run("file.records['fieldwork.learn.v1.studyPlan']={...standardPlan,days:[]};progressStore.validate(file)"));
});
