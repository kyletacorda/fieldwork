/* Saved runs store question IDs and option indices. Published IDs and option ordering are stable. */
const examGroups = [
  {id:'structure',name:'Structural analysis and design',weight:35},
  {id:'math',name:'Mathematics, surveying, highways and construction',weight:35},
  {id:'water',name:'Hydraulics and geotechnical engineering',weight:30}
];
const standardPlan = {date:'2027-03-01',days:[1,2,3,4,5],minutes:30,goal:3,priority:'all'};
const examModes = ['mixed', ...examGroups.map(group=>group.id)];
const examGroup = q => q.lesson || q.topic===4 || q.topic===5 ? 'water' : q.topic===6 ? 'structure' : 'math';
const examTopic = q => q.lesson?.topic || subjects[q.topic].name;
const examModeName = mode => examGroups.find(g=>g.id===mode)?.name || 'Mixed subjects';
const minutesMs = 60000;
// Editorial task complexity, based on the reasoning needed for the published item.
const recallChecks=new Set('fluid-properties-1 fluid-properties-3 pressure-head-1 manometers-1 manometers-3 bernoulli-1 pipe-losses-1 siphon-1 conduit-resistance-2 fluid-compression-2 curved-gate-2 wall-movement-1 nonlevel-walls-2 soil-water-content-2 soil-gradation-2 soil-texture-2 compaction-2 triaxial-2'.split(' '));
const multiStepChecks=new Set('fluid-properties-2 pressure-head-3 soil-phases-1 effective-stress-2 drained-shear-2 pipe-losses-2 pipe-losses-3 pipe-losses-4 layered-gate-1 floating-draft-1 dam-equilibrium-1 base-contact-1 wall-movement-2 wall-thrust-2 wet-backfill-2 footing-water-1 stress-spread-1 drainage-time-1 settlement-components-2 atterberg-1 uscs-1 aashto-2 permeability-lab-1 layered-flow-1 triaxial-1'.split(' '));
const multiStepTemplates=new Set([0,1,3,9,15,17,18,19,22,23]);
function examDifficulty(q){
  if(recallChecks.has(q.id)) return 'Foundational recall';
  if(multiStepChecks.has(q.id) || (!q.lesson && multiStepTemplates.has(Number(q.id.split('-')[0])))) return 'Multi-step reasoning';
  return 'Direct application';
}
function examPool(seed) {
  seed=seed>>>0;
  const variants=templates.map((_,i)=>makeQuestion(i,3+seededOrder('variant'+i,seed)%73));
  return [...catalog.values(),...variants].sort((a,b)=>seededOrder(a.id,seed)-seededOrder(b.id,seed));
}
function examAllocation(mode,count,pool) {
  const groups=examGroups.filter(g=>mode==='mixed' || g.id===mode);
  const slots=groups.map(g=>({...g,capacity:pool.filter(q=>examGroup(q)===g.id).length,count:0}));
  if(!slots.length || !Number.isInteger(count) || count<slots.length || count>slots.reduce((n,g)=>n+g.capacity,0)) throw Error('Choose a length within the available range.');
  for(const slot of slots) slot.count=1;
  for(let i=slots.length;i<count;i++){
    const eligible=slots.filter(s=>s.count<s.capacity).sort((a,b)=>b.weight/(b.count+1)-a.weight/(a.count+1));
    eligible[0].count++;
  }
  return slots;
}
function newExam(mode,count,minutes,now,history=[]) {
  if(!Number.isInteger(minutes) || minutes<1 || minutes>360) throw Error('Choose 1 to 360 minutes.');
  const pool=examPool(now);
  const family=q=>q.lesson?q.id:q.id.split('-')[0];
  const lastSeen=new Map();
  for(const run of history) for(const id of run.ids) lastSeen.set(family(questionById(id)),run.start);
  const freshFirst=[...pool].sort((a,b)=>(lastSeen.get(family(a))||0)-(lastSeen.get(family(b))||0));
  const allocation=examAllocation(mode,count,pool);
  const ids=new Set(allocation.flatMap(group=>freshFirst.filter(q=>examGroup(q)===group.id).slice(0,group.count).map(q=>q.id)));
  const items=pool.filter(q=>ids.has(q.id));
  const legacy=legacyRecord();
  const familiarity=items.map(q=>{
    const record=evidence(q,legacy);
    return record ? (record.latest.correct?'Previously correct':'Previously missed') : 'No practice record';
  });
  return {start:now,end:now+minutes*minutesMs,closed:null,mode,ids:items.map(q=>q.id),choices:items.map(()=>null),flags:items.map(()=>false),familiarity,index:0};
}
function amendExam(run,action,index,value,now) {
  if(run.closed!==null) return run;
  if(now>=run.end) return {...run,closed:run.end};
  if(action==='submit') return {...run,closed:Math.max(run.start,now)};
  if(!Number.isInteger(index) || index<0 || index>=run.ids.length) return run;
  if(action==='move') return {...run,index};
  if(action==='flag') return {...run,flags:run.flags.map((v,i)=>i===index?!v:v)};
  if(action==='answer' && Number.isInteger(value) && value>=0 && value<questionById(run.ids[index]).options.length)
    return {...run,choices:run.choices.map((v,i)=>i===index?value:v)};
  return run;
}
function examReport(run) {
  if(run.closed===null) return null;
  const rows=run.ids.map((id,i)=>{
    const q=questionById(id),choice=run.choices[i];
    return {q,choice,correct:choice!==null && q.options[choice]===q.answer,flag:run.flags[i],familiarity:run.familiarity[i]};
  });
  function breakdown(key){
    const groups=new Map();
    for(const row of rows){
      const label=key(row), item=groups.get(label)||{label,right:0,total:0};
      item.total++;item.right+=Number(row.correct);groups.set(label,item);
    }
    return [...groups.values()].sort((a,b)=>a.right/a.total-b.right/b.total || b.total-a.total);
  }
  const groups=breakdown(r=>examGroup(r.q));
  const weighted=run.mode==='mixed' ? Math.round(groups.reduce((n,g)=>n+g.right/g.total*examGroups.find(s=>s.id===g.label).weight,0)):null;
  const right=rows.filter(r=>r.correct).length;
  return {rows,right,percent:Math.round(100*right/rows.length),weighted,blank:rows.filter(r=>r.choice===null).length,groups,topics:breakdown(r=>examTopic(r.q)),difficulty:breakdown(r=>examDifficulty(r.q)),experience:breakdown(r=>r.familiarity)};
}
function validRun(run) {
  if(!run || !examModes.includes(run.mode) || !Number.isSafeInteger(run.start) || run.start<0 || run.start>8e15 || !Number.isSafeInteger(run.end)) return false;
  const minutes=(run.end-run.start)/minutesMs;
  if(!Number.isInteger(minutes)||minutes<1||minutes>360 || (run.closed!==null && !(Number.isSafeInteger(run.closed)&&run.closed>=run.start&&run.closed<=run.end))) return false;
  if(!Array.isArray(run.ids)||!run.ids.length||run.ids.length>catalog.size+templates.length || new Set(run.ids).size!==run.ids.length || !Number.isInteger(run.index)||run.index<0||run.index>=run.ids.length) return false;
  if(![run.flags,run.choices,run.familiarity].every(list=>Array.isArray(list)&&list.length===run.ids.length)) return false;
  const covered=new Set(), families=new Set();
  const valid=run.ids.every((id,i)=>{
    const q=typeof id==='string' && questionById(id);
    if(!q || q.id!==id) return false;
    covered.add(examGroup(q)); families.add(q.lesson?id:id.split('-')[0]);
    return (run.mode==='mixed'||examGroup(q)===run.mode) && typeof run.flags[i]==='boolean' && (run.choices[i]===null || (Number.isInteger(run.choices[i])&&run.choices[i]>=0&&run.choices[i]<q.options.length)) && ['No practice record','Previously correct','Previously missed'].includes(run.familiarity[i]);
  });
  return valid && families.size===run.ids.length && (run.mode!=='mixed'||covered.size===3);
}
function validPlan(p){
  if(!p || typeof p.date!=='string' || !/^\d{4}-\d\d-\d\d$/.test(p.date)) return false;
  const target=Date.parse(p.date+'T00:00:00Z');
  return Number.isFinite(target) && new Date(target).toISOString().slice(0,10)===p.date && Array.isArray(p.days) && p.days.length>0 && new Set(p.days).size===p.days.length && p.days.every(d=>Number.isInteger(d)&&d>=0&&d<=6) && Number.isInteger(p.minutes)&&p.minutes>=5&&p.minutes<=240 && Number.isInteger(p.goal)&&p.goal>=1&&p.goal<=p.days.length && ['all',...examModes.slice(1)].includes(p.priority);
}
function studyAgenda(plan,day,runs) {
  const target=Date.parse(plan.date+'T00:00:00Z')/86400000, remaining=target-day;
  const phase=remaining<=7?'Final refresher':remaining<=28?'Timed practice':remaining<=56?'Mixed recall':'Foundation and problem solving';
  const review=reviewStatus(legacyRecord(),day);
  const due=review.due.length+review.cards.filter(c=>c.schedule.due<=day).length;
  const recent=runs.filter(r=>r.closed!==null).slice(-3);
  const errors=recent.flatMap(r=>examReport(r).rows.filter(row=>!row.correct)).reverse();
  const preference=q=>plan.priority==='all'||examGroup(q)===plan.priority;
  const missed=errors.find(row=>preference(row.q))?.q;
  const ordered=rankChecks(day);
  const fresh=ordered.filter(q=>!learner.get('read.'+q.lesson.id) && q.lesson.prerequisites.every(id=>learner.get('read.'+id)));
  const sequence=Array.from(new Map([...fresh,...ordered].map(q=>[q.lesson.id,q])).values());
  const dates=[];
  for(let d=day;d<=Math.min(target-1,day+6);d++) {
    const weekday=new Date(d*86400000).getUTCDay();
    if(!plan.days.includes(weekday)) continue;
    const slot=dates.length;
    let task;
    if(target-d<=7) task={title:'Final revision session',hint:'Two practice questions and two formula recalls',url:'review.html#revision'};
    else if(due && slot===0) task={title:'Recall due questions and formulas',hint:due+' items due today',url:'review.html'};
    else if(missed && slot===(due?1:0)) task=examStudyLink(missed);
    else if(remaining>7 && ((remaining<=28 && slot%2===0) || (plan.priority!=='all' && plan.priority!=='water'))) task={title:'Timed subject practice',hint:examModeName(plan.priority==='all'?'mixed':plan.priority),url:'exam.html?mode='+(plan.priority==='all'?'mixed':plan.priority)+'&minutes='+plan.minutes};
    else {
      const q=sequence[slot%sequence.length];
      task={title:q.lesson.title,hint:learner.get('read.'+q.lesson.id)?'Practice a familiar topic':'Read the lesson and try its checks',url:'library.html#'+q.lesson.id};
    }
    dates.push({day:d,...task});
  }
  return {phase,remaining,dates};
}
function examStudyLink(q) {
  if(q.lesson) return {title:'Revisit '+q.lesson.title,hint:'Missed or unanswered in a recent mock',url:'library.html#'+q.lesson.id};
  return {title:'Practice '+subjects[q.topic].name,hint:'Missed or unanswered in a recent mock',url:'index.html?practice='+q.topic+'#topics'};
}
