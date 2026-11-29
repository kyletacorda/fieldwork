function revisionNotebook(status,history=mockHistory(),legacy=legacyRecord()){
  const notebook=new Map(status.misses.map(row=>[row.q.id,{...row,record:{...row.record}}]));
  for(const run of history){
    if(run.closed===null) continue;
    const day=phDay(run.closed);
    for(const {q,choice,correct} of examReport(run).rows){
      if(choice===null) continue;
      if(correct){
        const entry=notebook.get(q.id);
        if(entry && day>=(entry.record.latest?.day??0)) entry.record.latest={day,correct:true};
        continue;
      }
      const row=notebook.get(q.id)||{q,record:{...evidence(q,legacy)}};
      const record=row.record;
      record.misses=(record.misses||0)+1;
      if(record.missDay==null || day>=record.missDay){
        record.missDay=day;record.missChoice=choice;row.mock=true;
      }
      if(record.latest?.day==null || day>record.latest.day || (day===record.latest.day && row.latestFromMock)){
        record.latest={day,correct:false};row.latestFromMock=true;
      }
      notebook.set(q.id,row);
    }
  }
  return notebook;
}

const revisionReasons={
  recurring:'Repeated miss', mistake:'Recent mistake', due:'Scheduled review',
  pinned:'Saved formula', weak:'Formula behind a missed question',
  upcoming:'Upcoming review', foundation:'Foundation review', practice:'Practice check'
};
const revisionRatings={again:'Forgot',hard:'With effort',good:'Remembered',easy:'Easily'};
function revisionItems(day,status=reviewStatus(legacyRecord(),day),notebook=revisionNotebook(status)){
  const questions=[], formulas=[];
  const unresolved=[...notebook.values()].filter(({record})=>
    !(record.latest.correct && record.retained!=null && record.retained>(record.missDay??-1)) &&
    !(record.latest.correct && record.due>day));
  const area=q=>q.lesson?.id || 'template-'+q.id.split('-')[0];
  const missCounts=new Map();
  for(const {q,record} of unresolved) missCounts.set(area(q),(missCounts.get(area(q))||0)+record.misses);
  unresolved.sort((a,b)=>missCounts.get(area(b.q))-missCounts.get(area(a.q)) || (b.record.missDay??0)-(a.record.missDay??0));
  const areas=new Set();
  function addQuestion(q,reason){
    if(questions.length<2 && !areas.has(area(q))){
      questions.push({kind:'question',id:q.id,reason});areas.add(area(q));
    }
  }
  const missReason=q=>missCounts.get(area(q))>1?'recurring':'mistake';
  if(unresolved.length) addQuestion(unresolved[0].q,missReason(unresolved[0].q));
  for(const {q} of status.due) addQuestion(q,'due');
  for(const {q} of unresolved) addQuestion(q,missReason(q));
  const plan=learner.get('studyPlan',standardPlan);
  if(questions.length<2 && ['math','structure'].includes(plan.priority)){
    for(const q of examPool(day).filter(q=>examGroup(q)===plan.priority)) addQuestion(q,'practice');
  }
  if(questions.length<2) for(const q of rankChecks(day)) {addQuestion(q,'practice');if(questions.length===2) break;}
  const weakLessons=new Set(unresolved.map(row=>row.q.lesson?.id));
  const candidates=lessons.map(item=>{
    const schedule=formulaSchedule(item), pinned=learner.get('pin.'+item.id,false);
    const due=schedule && schedule.due<=day;
    const weak=weakLessons.has(item.id);
    const reason=due?'due':pinned?'pinned':weak?'weak':schedule?'upcoming':'foundation';
    const priority=(due?10:0)+(pinned?6:0)+(weak?3:0)+(schedule?2:0)+(!item.prerequisites.length?1:0);
    return {item,reason,pinned,priority,due:schedule?.due??Infinity,last:schedule?.last};
  }).sort((a,b)=>Number(a.last===day)-Number(b.last===day) || b.priority-a.priority || a.due-b.due || seededOrder(a.item.id,day)-seededOrder(b.item.id,day));
  const first=candidates[0];
  const selectedPin=candidates.find(c=>c!==first && c.pinned && c.last!==day);
  const second=(!first.pinned && selectedPin) || candidates[1];
  for(const {item,reason} of [first,second]) formulas.push({kind:'formula',id:item.id,reason});
  // Solve both questions before revealing any formula that could supply a hint.
  return [...questions,...formulas];
}
function validRevision(s){
  const validDay=n=>Number.isInteger(n)&&n>=0&&n<100000;
  if(!s || !validDay(s.day) || !Array.isArray(s.items) || s.items.length!==4 || !Array.isArray(s.answers) ||
    !Number.isInteger(s.index) || s.index<0 || s.index>4 || s.answers.length<s.index || s.answers.length>Math.min(4,s.index+1)) return false;
  if(s.index===4 ? !validDay(s.finishedDay) : s.finishedDay!==undefined) return false;
  if(new Set(s.items.map(row=>row?.kind+'-'+row?.id)).size!==4) return false;
  return s.items.every((row,i)=>{
    if(!row || row.kind!==(i<2?'question':'formula') || typeof row.id!=='string' || !Object.hasOwn(revisionReasons,row.reason)) return false;
    const item=i<2?questionById(row.id):lessonById(row.id);
    if(!item || item.id!==row.id) return false;
    if(i>=s.answers.length) return true;
    const a=s.answers[i];
    if(!a || !validDay(a.day) || !validDay(a.due)) return false;
    return i<2 ? Number.isInteger(a.choice) && a.choice>=0 && a.choice<item.options.length && ['neutral','low','medium','high'].includes(a.confidence) :
      Object.hasOwn(revisionRatings,a.rating);
  });
}
