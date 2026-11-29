const catalog = new Map(lessons.flatMap(lesson=>lesson.checks.map(q=>[q.id,{...q,lesson}])));
const confidencePicker = '<label class="confidence-label">How confident are you? <select name="confidence"><option value="neutral">Choose if you like</option><option value="low">Unsure</option><option value="medium">Fairly sure</option><option value="high">Confident</option></select></label>';

function questionById(id) {
  if (catalog.has(id)) return catalog.get(id);
  const parts=/^(\d{1,2})-(\d{1,2})$/.exec(id);
  if (!parts || Number(parts[1])>=templates.length || Number(parts[2])<3 || Number(parts[2])>75) return null;
  return makeQuestion(Number(parts[1]),Number(parts[2]));
}
function recordReviewDate(){
  const days=learner.get('reviewDates',[]),today=phDay();
  if(!days.includes(today)) learner.put('reviewDates',[...days,today]);
}
function legacyRecord() {
  try {return JSON.parse(localStorage.getItem(progressStore.key('fieldwork-cele-v1'))) || {};} catch{return {};}
}
function priorEvidence(q,legacy={}) {
  const first=q.lesson ? learner.get('first.'+q.id) : legacy.first?.[q.id];
  if (!first) return null;
  const latest=q.lesson ? learner.get('latest.'+q.id,first) : first;
  const miss= !latest.correct ? latest : !first.correct ? first : null;
  return {first,latest,misses:miss?1:0,missChoice:miss?.choice??null,missDay:miss?.day??null,
    interval:1,due:(latest.day??phDay()-1)+1,retained:null,retainedDays:0,lastEvent:''};
}
function evidence(q,legacy={}) {
  return learner.get('evidence.'+q.id) || priorEvidence(q,legacy);
}
function intervalAfter(previous,rating) {
  if (rating==='again') return 1;
  if (rating==='hard') return Math.max(1,Math.min(3,previous||1));
  return Math.min(60,Math.max(rating==='easy'?5:3,Math.round(previous*(rating==='easy'?2.8:2))));
}
function recordAttempt(q,answer,eventId='',legacy={}) {
  const before=evidence(q,legacy);
  if(eventId && before?.lastEvent===eventId) return;
  const delayed=!!before && answer.day>=before.due && answer.day>(before.latest.day??answer.day);
  const retained=delayed && answer.correct && answer.confidence!=='low';
  const rating=!answer.correct?'again':answer.confidence==='low'?'hard':answer.confidence==='high'?'easy':'good';
  const reschedule=!before || delayed || rating==='again' || rating==='hard';
  let interval=reschedule?intervalAfter(before?.interval||0,rating):before.interval;
  if(before && !delayed && rating==='hard' && before.due>answer.day) interval=Math.min(interval,before.due-answer.day);
  const due=reschedule?answer.day+interval:before.due;
  const assessed=(!before || delayed || !answer.correct) ? answer : (before.assessed || before.latest);
  const result={first:before?.first||answer,latest:answer,assessed,misses:(before?.misses||0)+Number(!answer.correct),
    missChoice:answer.correct?(before?.missChoice??null):answer.choice,missDay:answer.correct?(before?.missDay??null):answer.day,
    retained:retained?answer.day:(before?.retained??null),retainedDays:(before?.retainedDays||0)+Number(retained),
    interval,due,lastEvent:eventId};
  learner.put('evidence.'+q.id,result);
  if(q.lesson){
    if(!learner.get('first.'+q.id)) learner.put('first.'+q.id,answer);
    learner.put('latest.'+q.id,answer);
    if(!answer.correct || answer.confidence==='low') gradeFormula(q.lesson,'again',answer.day);
    else if(!formulaSchedule(q.lesson)) gradeFormula(q.lesson,rating,answer.day);
  }
}
function formulaSchedule(item) {
  const saved=learner.get('card.'+item.id);
  if(saved) return saved;
  const read=learner.get('read.'+item.id);
  return read ? {due:read.day+1,interval:0,last:null,rating:null} : null;
}
function gradeFormula(item,rating,day=phDay()) {
  const before=formulaSchedule(item);
  if(before?.last!=null && before.due>day && rating!=='again' && rating!=='hard') return before;
  let interval=intervalAfter(before?.interval||0,rating);
  if(rating==='hard' && before?.due>day) interval=Math.min(interval,before.due-day);
  const next={due:day+interval,interval,last:day,rating};
  learner.put('card.'+item.id,next);
  return next;
}
function estimateMastery(records,day=phDay()) {
  const seen=records.filter(Boolean), count=seen.length;
  if(!count) return {level:'Not started',score:0,count,retained:0};
  function currentRetention(r) {
    const assessed=r.assessed||r.latest;
    return r.retained!=null && assessed.correct && assessed.confidence!=='low' && r.retained>(r.missDay??-1) && r.due>=day;
  }
  const retained=seen.filter(currentRetention).length;
  const points=seen.reduce((sum,r)=>{
    const assessed=r.assessed||r.latest;
    const current=Number(assessed.correct)*(assessed.confidence==='low'?.65:1)*(r.due<day?.8:1);
    const firstWeight=r.retainedDays>=2 && currentRetention(r) ? .15 : .45;
    return sum+firstWeight*Number(r.first.correct)+.35*current+(.65-firstWeight)*Number(currentRetention(r));
  },0);
  const score=Math.round(100*points/count);
  let level='Beginner';
  if(count>=2 && score>=55) level='Developing';
  if(count>=2 && score>=70 && retained>=1) level='Proficient';
  if(count>=3 && score>=84 && retained>=2) level='Advanced';
  if(count>=3 && score>=93 && seen.filter(r=>r.retainedDays>=2 && currentRetention(r)).length>=3) level='Mastered';
  return {score,level,count,retained};
}
function subjectEstimate(items,day){
  const records=items.flatMap(item=>item.checks.map(q=>evidence(catalog.get(q.id))));
  const summary=estimateMastery(records,day);
  const coverage=summary.count/records.length;
  const levels=['Not started','Beginner','Developing','Proficient','Advanced','Mastered'];
  const ceiling=coverage<.25?2:coverage<.6?3:coverage<.85?4:5;
  return {...summary,level:levels[Math.min(ceiling,levels.indexOf(summary.level))],total:records.length};
}
function seededOrder(id,day) {
  let hash=(day*2654435761)>>>0;
  for(const char of id) hash=Math.imul(hash^char.charCodeAt(0),16777619)>>>0;
  return hash;
}
function rankChecks(day,scope=null) {
  const scopeLesson=scope && lessonById(scope);
  const pool=scopeLesson ? [scopeLesson,...scopeLesson.prerequisites.map(lessonById)] : lessons;
  const stats=new Map(pool.map(l=>[l.id,l.checks.map(q=>evidence(catalog.get(q.id)))]));
  return [...catalog.values()].filter(q=>!scope || q.lesson.id===scope).map(q=>{
    const records=stats.get(q.lesson.id), previous=records[q.lesson.checks.findIndex(c=>c.id===q.id)];
    const weak=records.some(r=>r && (!r.latest.correct || r.latest.confidence==='low'));
    const ready=q.lesson.prerequisites.length>0 && q.lesson.prerequisites.every(id=>{
      const answers=stats.get(id);
      return answers.filter(r=>r?.latest.correct && r.latest.confidence!=='low').length>=2;
    });
    let priority=previous ? (previous.due<=day?4:0) : (weak?6:learner.get('read.'+q.lesson.id)?5:ready?4.5:!q.lesson.prerequisites.length?3:2);
    if(previous && previous.due<=day && !previous.latest.correct) priority=7;
    return {q,priority,order:seededOrder(q.id,day)};
  }).sort((a,b)=>b.priority-a.priority || a.order-b.order).map(row=>row.q);
}
function dailyPicks(day) {
  const picked=[],topics=new Set();
  for(const q of rankChecks(day)) if(!topics.has(q.lesson.id)){
    picked.push(q.id);topics.add(q.lesson.id);
    if(picked.length===3) break;
  }
  return picked;
}
function reviewStatus(legacy=legacyRecord(),day=phDay()) {
  const ids=new Set([...catalog.keys(),...Object.keys(legacy.first||{})]);
  const seen=[];
  for(const id of ids){
    const q=questionById(id);
    if(q){const record=evidence(q,legacy);if(record) seen.push({q,record});}
  }
  const due=seen.filter(row=>row.record.due<=day).sort((a,b)=>a.record.due-b.record.due);
  const cards=lessons.map(item=>({item,schedule:formulaSchedule(item)})).filter(row=>row.schedule).sort((a,b)=>a.schedule.due-b.schedule.due);
  const misses=seen.filter(row=>row.record.misses).sort((a,b)=>(b.record.missDay??0)-(a.record.missDay??0));
  const family=row=>row.q.lesson?row.q.id:'template-'+row.q.id.split('-')[0];
  const xp=new Set(seen.filter(row=>row.record.first.correct).map(family)).size*2 + new Set(seen.filter(row=>row.record.retained!=null).map(family)).size*3 + Object.keys(legacy.daily||{}).length*10;
  return {seen,due,cards,misses,xp};
}

function saveReviewAnswer(q,answer,eventId=''){
    const legacy=legacyRecord();
    recordAttempt(q,answer,eventId,legacy);
    if(!q.lesson && !legacy.first?.[q.id]){
      legacy.first ||= {}; legacy.first[q.id]={topic:q.topic,correct:answer.correct,day:answer.day};
      for(const field of ['daily','practice','drafts']) legacy[field] ||= {};
      try{localStorage.setItem(progressStore.key('fieldwork-cele-v1'),JSON.stringify(legacy)); progressStore.changed();}
      catch{document.querySelector('[data-storage-notice]').textContent='Browser storage is full. Export progress before closing.';}
    }
  return evidence(q,legacy);
}
