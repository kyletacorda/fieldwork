/* A restore stages a complete record before switching one atomic localStorage key.
   The previous namespace remains available for undo, even after closing the tab. */
const progressStore = (() => {
  const pointerKey = 'fieldwork.transfer.active.v1';
  const prefixes = ['', 'fieldwork.transfer.A.', 'fieldwork.transfer.B.','fieldwork.transfer.C.'];
  const libraryPrefix = 'fieldwork.learn.v1.';
  const quizKey = 'fieldwork-cele-v1';
  const owned = key => key === quizKey || key.startsWith(libraryPrefix);
  const dict = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  const day = value => Number.isSafeInteger(value) && value >= 0 && value < 100000;
  function demand(ok) { if (!ok) throw Error('This file contains unsupported or invalid Fieldwork records.'); }
  function pointers(){
    return JSON.parse(localStorage.getItem(pointerKey) || '{"active":0,"previous":null}');
  }
  let initial;
  try { initial = pointers().active; } catch { initial = 0; }
  function keys(slot) {
    return Object.keys(localStorage).filter(key => key.startsWith(prefixes[slot]) && owned(key.slice(prefixes[slot].length)));
  }
  function snapshot() {
    const slot = pointers().active;
    const records = Object.fromEntries(keys(slot).map(key => [key.slice(prefixes[slot].length),JSON.parse(localStorage.getItem(key))]));
    return {format:'fieldwork-progress',version:1,exportedAt:new Date().toISOString(),records};
  }
  function answer(record, options, needDay) {
    return dict(record) && Number.isInteger(record.choice) && record.choice >= 0 && record.choice < options && typeof record.correct === 'boolean' && ((!needDay && record.day===undefined) || day(record.day)) && (record.confidence===undefined || ['low','medium','high','neutral'].includes(record.confidence));
  }
  function validateQuiz(value) {
    demand(dict(value) && ['daily','drafts','first','practice'].every(k=>dict(value[k])));
    const plans=value.dailyPlans||{};
    demand(dict(plans));
    for(const [key,ids] of Object.entries(plans)) demand(/^\d{1,5}$/.test(key) && Array.isArray(ids) && ids.length===3 && new Set(ids).size===3 && ids.every(id=>catalog.has(id)));
    for (const [key,rows] of Object.entries(value.daily)) demand(/^\d{1,5}$/.test(key) && Array.isArray(rows) && rows.length===(plans[key]?6:3) && rows.every((r,i)=>answer(r,i<3?4:catalog.get(plans[key][i-3]).options.length,false)));
    for (const [key,rows] of Object.entries(value.drafts)) demand(/^(daily-\d{1,5}|topic-[0-6])$/.test(key) && Array.isArray(rows) && rows.length < (key.startsWith('daily') ? (plans[key.slice(6)]?6:3) : 5) && rows.every((r,i)=>answer(r,key.startsWith('daily') && i>=3 ? catalog.get(plans[key.slice(6)][i-3]).options.length : 4,false)));
    for (const [key,n] of Object.entries(value.practice)) demand(/^[0-6]$/.test(key) && Number.isSafeInteger(n) && n>=0 && n<1e9);
    for (const [key,r] of Object.entries(value.first)) demand(/^\d{1,2}-\d{1,2}$/.test(key) && dict(r) && Number.isInteger(r.topic) && r.topic>=0 && r.topic<=6 && typeof r.correct==='boolean' && (r.day===undefined || day(r.day)));
  }
  function validate(file) {
    demand(dict(file) && file.format==='fieldwork-progress' && file.version===1 && dict(file.records) && typeof file.exportedAt==='string' && Number.isFinite(Date.parse(file.exportedAt)));
    for (const [key,value] of Object.entries(file.records)) {
      demand(owned(key));
      if (key===quizKey) { validateQuiz(value); continue; }
      const suffix = key.slice(libraryPrefix.length);
      if(suffix==='revisionSession'){demand(validRevision(value));continue;}
      if(suffix==='studyPlan'){demand(validPlan(value));continue;}
      if(suffix==='mockRuns'){
        demand(Array.isArray(value) && value.every(validRun) && value.every((run,i)=>i===0 || run.start>value[i-1].start) && value.every((run,i)=>run.closed!==null || i===value.length-1));continue;
      }
      if (suffix==='reviewDates'){demand(Array.isArray(value) && value.every(day) && new Set(value).size===value.length);continue;}
      if (suffix==='theme') {demand(['light','dark'].includes(value));continue;}
      if (suffix==='last') {demand(lessons.some(l=>l.id===value));continue;}
      const [kind,id,...extra] = suffix.split('.');
      demand(!extra.length);
      if(kind==='card'){
        demand(lessonById(id) && dict(value) && day(value.last) && day(value.due) && Number.isInteger(value.interval) && value.interval>=1 && value.interval<=60 && value.due===value.last+value.interval && ['again','hard','good','easy'].includes(value.rating));continue;
      }
      if(kind==='note'){demand(questionById(id) && typeof value==='string' && value.length<=2000);continue;}
      if(kind==='evidence'){
        const q=questionById(id);
        demand(q && dict(value) && [value.first,value.latest,...(value.assessed?[value.assessed]:[])].every(r=>dict(r) && typeof r.correct==='boolean' && (r.day===undefined||day(r.day)) && (r.choice===undefined || (answer(r,q.options.length,false) && r.correct===(q.options[r.choice]===q.answer))) && (r.confidence===undefined || ['low','medium','high','neutral'].includes(r.confidence))));
        demand(Number.isSafeInteger(value.misses) && value.misses>=0 && (value.missChoice===null || (Number.isInteger(value.missChoice) && value.missChoice>=0 && value.missChoice<q.options.length)) && (value.missDay===null||day(value.missDay)) && (value.retained===null||day(value.retained)) && day(value.due) && Number.isInteger(value.interval) && value.interval>=1 && value.interval<=60 && Number.isSafeInteger(value.retainedDays) && value.retainedDays>=0 && typeof value.lastEvent==='string' && value.lastEvent.length<=100);
        continue;
      }
      if (kind==='first' || kind==='latest') {
        const q = lessons.flatMap(l=>l.checks).find(q=>q.id===id);
        demand(q && answer(value,q.options.length,true) && value.correct === (q.options[value.choice]===q.answer));
        continue;
      }
      const lesson = lessons.find(l=>l.id===id);
      demand(lesson);
      if (kind==='read') demand(dict(value) && day(value.day));
      else if (kind==='saved' || kind==='pin') demand(typeof value==='boolean');
      else if (kind==='check') demand(Array.isArray(value) && value.length<=lesson.checks.length && value.every((r,i)=>answer(r,lesson.checks[i].options.length,true) && r.correct===(lesson.checks[i].options[r.choice]===lesson.checks[i].answer)));
      else demand(false);
    }
    return file;
  }
  function restore(file) {
    validate(file);
    const current = snapshot().records;
    if (Object.keys(current).length === Object.keys(file.records).length &&
        Object.entries(current).every(([key,value])=>JSON.stringify(value)===JSON.stringify(file.records[key]))) return;
    const {active,previous} = pointers();
    const slot = [1,2,3].find(n => n!==active && n!==previous);
    function clearStage() { keys(slot).forEach(key=>localStorage.removeItem(key)); }
    clearStage();
    try {
      for (const [key,value] of Object.entries(file.records)) localStorage.setItem(prefixes[slot]+key,JSON.stringify(value));
      localStorage.setItem(pointerKey,JSON.stringify({active:slot,previous:active}));
    } catch(error) {clearStage();throw error;}
    if (previous != null && previous!==active) keys(previous).forEach(key=>localStorage.removeItem(key));
  }
  function undo() {
    const {active,previous} = pointers();
    if (previous===null) return;
    localStorage.setItem(pointerKey,JSON.stringify({active:previous,previous:null}));
    keys(active).forEach(key=>localStorage.removeItem(key));
  }
  window.addEventListener('storage',event=>{if(event.key===pointerKey) location.reload();});
  function changed(){window.dispatchEvent?.(new Event('fieldwork-saved'));}
  return {snapshot,validate,restore,undo,pointers,changed,key:name=>prefixes[initial]+name};
})();

