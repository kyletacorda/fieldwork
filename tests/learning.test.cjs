const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

function client() {
  const records = new Map();
  const context = vm.createContext({
    localStorage:{getItem:k=>records.get(k),setItem:(k,v)=>records.set(k,v)},
    document:{documentElement:{dataset:{}},querySelector:()=>null},
    window:{addEventListener(){}},matchMedia:()=>({matches:false})
  });
  for (const file of ['questions','lessons','hydraulic-lessons','fluid-lessons','soil-lessons','foundation-lessons','transfer','learning','retention']) {
    vm.runInContext(fs.readFileSync(path.join(__dirname,'../dist/'+file+'.js'),'utf8'),context);
  }
  return expression => vm.runInContext(expression,context);
}
test('lesson IDs, prerequisites, source ranges, examples and answer keys',()=>{
  const run = client();
  const list = run('lessons');
  const seen = new Set();
  const ids = new Set();
  const max = {'PRISM-REVIEW-HYDRAULICS-PART-1.pdf':27,'PRISM-REVIEW-HYDRAULICS-PART-2.pdf':23,'SET B3 - Pipes and Open Channels.pdf':12,'PRISM-REVIEW-FLUID-MECH-PART-1.pdf':39,'PRISM-REVIEW-FLUID-MECH-PART-2.pdf':25,'PRISM REVIEW (SOIL MECH - PART 1).pdf':30,'PRISM REVIEW (SOIL MECH - PART 4).pdf':10,'PRISM REVIEW (SOIL MECH - PART 5).pdf':16,'SET B1 - Fluid Properties and Hydrostatic Force.pdf':12,'SET B4 - Soil Properties and Classification.pdf':16,'SET B5 - Triaxial and Direct Shear Stress, Permeability.pdf':12};
  for (const [pattern,lengths] of [['PRISM-REVIEW-HYDRAULICS-PART-#.pdf',[27,23,12,21]],['PRISM-REVIEW-FLUID-MECH-PART-#.pdf',[39,25,22,13]],['PRISM REVIEW (SOIL MECH - PART #).pdf',[30,22,6,10,16,14,25]]]){
    lengths.forEach((n,i)=>{max[pattern.replace('#',i+1)]=n;});
  }
  max['SET B2 - Buoyancy and Dams.pdf']=10;
  max['SET B6 - Bearing Capacity, Lateral Earth Pressure, and Settlement.pdf']=14;
  for(const item of list){
    assert.ok(!seen.has(item.id));
    item.prerequisites.forEach(id=>assert.ok(seen.has(id)));
    seen.add(item.id);
    for(const s of item.sources) assert.ok(s.pages[0]>=1 && s.pages[0]<=s.pages[1] && s.pages[1]<=max[s.file]);
    for(const q of item.checks){
      assert.ok(!ids.has(q.id)); ids.add(q.id);
      assert.equal(new Set(q.options).size,q.options.length);
      assert.ok(q.options.includes(q.answer) && q.explanation.length>20);
    }
  }
  // Recompute each worked example with a second expression and check the published value.
  const results = [480*9.81/0.6/1000, 2.5*9810/1000, 9.81*2*3**2/2, 40/60, (19-9.81)*4, 5+90*Math.tan(Math.PI/6),8*.50-9.81*.20,.030/.010,8+(2**2-4**2)/19.62,(.02*25/.10+1)*4/19.62];
  const textValues = ['7.848','24.525','88.29','0.667','36.76','56.96','2.038','3.0','7.388','1.223'];
  results.forEach((value,i)=>{
    const decimals = textValues[i].split('.')[1].length;
    assert.equal(value.toFixed(decimals),textValues[i]);
    assert.ok(list[i].steps.join(' ').includes(textValues[i]));
  });
  const numerical = [[0,1,360/.4*9.81/1000],[1,1,49.05/9.81],[1,2,8+2*9.81],[2,0,6*2/3],[2,2,9.81*2**2/2],[3,0,(240-150)/150],[4,1,85-3*9.81],[5,1,60*Math.tan(Math.PI/6)],[5,2,25/50],[6,1,5+.4*8],[7,0,24-9],[8,1,5+3+.5],[9,1,1.2*9.81]];
  numerical.forEach(([i,j,value])=>assert.ok(Math.abs(parseFloat(list[i].checks[j].answer)-value)<.005));
});
test('retries correct the recommendation without rewriting first-answer evidence',()=>{
  const run=client();
  run('const item=lessons[0], q=item.checks[0]; submitCheck(item,0,q.options.findIndex(x=>x!==q.answer))');
  assert.equal(run('learningSummary().weak.id'),'fluid-properties');
  run('submitCheck(item,0,q.options.indexOf(q.answer))');
  assert.equal(run('learningSummary().weak'),undefined);
  assert.equal(run('learningSummary().first.length'),1);
  assert.equal(run('learningSummary().first[0].correct'),false);
  assert.throws(()=>run('submitCheck(item,0,9)'));
  assert.equal(run('learningSummary().reviewed.length'),0);
});
test('Manila midnight, streak grace and breaks',()=>{
  const run=client();
  assert.equal(run("phDay(Date.parse('2027-02-28T16:00:00Z'))-phDay(Date.parse('2027-02-28T15:59:59Z'))"),1);
  const days='new Map([[1,{}],[2,{}],[4,{}],[5,{}],[6,{}]])';
  assert.equal(run('streaks('+days+',7).current'),3);
  assert.equal(run('streaks('+days+',8).current'),0);
  assert.equal(run('streaks('+days+',8).longest'),3);
});
test('activity separates lesson completion, answers and daily completion',()=>{
  const run=client();
  run("learner.put('read.fluid-properties',{day:phDay()});submitCheck(lessons[0],0,0)");
  const row=run('studyDays({daily:{[phDay()]:[]},first:{old:{correct:true}}}).get(phDay())');
  assert.equal(row.questions,1);assert.equal(row.lessons,1);assert.equal(row.daily,1);
});
test('all generated legacy quiz choices are distinct throughout supported variants',()=>{
  const run=client();
  assert.equal(run('templates.every((_,i)=>Array.from({length:73},(_,j)=>makeQuestion(i,j+3)).every(q=>new Set(q.options).size===4 && q.options.includes(q.answer)))'),true);
});


test('failed staging preserves the active study record and ignores unrelated keys',()=>{
  const run=client();
  run(`const backing = Object.create(null);
    localStorage = new Proxy(backing,{get(target,key){
      if(key==='getItem') return k=>target[k] ?? null;
      if(key==='removeItem') return k=>delete target[k];
      if(key==='setItem') return (k,v)=>{
        if(k.includes('transfer.A.fieldwork.learn.v1.last')) throw Error('Storage full');
        target[k]=v;
      };
      return target[key];
    }});
    learner.put('theme','dark');
    localStorage.setItem('other-app','keep');
    const incoming=progressStore.snapshot();
    incoming.records['fieldwork.learn.v1.theme']='light';
    incoming.records['fieldwork.learn.v1.last']='continuity';`);
  assert.throws(()=>run('progressStore.restore(incoming)'),/Storage full/);
  assert.equal(run('learner.get("theme")'),'dark');
  assert.equal(run('Object.keys(localStorage).length'),2);
  assert.throws(()=>run("progressStore.validate({...incoming, records:{'other-app':'bad'}})"));
});
