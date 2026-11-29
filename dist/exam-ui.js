const view=document.getElementById('exam-view');
const statusLine=document.getElementById('exam-status');
const weekNames=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const shortDate=day=>new Date(day*86400000).toLocaleDateString('en-PH',{timeZone:'UTC',weekday:'short',month:'short',day:'numeric'});
const runs=()=>learner.get('mockRuns',[]);
const activeRun=list=>list.find(r=>r.closed===null);
const durationText=ms=>[Math.floor(ms/60000),String(Math.floor(ms/1000)%60).padStart(2,'0')].join(':');
const modeOptions=selected=>examModes.map(mode=>`<option value="${mode}" ${selected===mode?'selected':''}>${examModeName(mode)}</option>`).join('');
const usageLink='https://www.prc.gov.ph/sites/default/files/Revised%20Exam%20Program%20March%202026%20Civil%20Engg.pdf';
let confirming=false;
let selectedStart=null;
let displayedRun=null;
let mutation=Promise.resolve();
function changeRuns(update){
  const work=()=>{
    const list=runs();
    const next=update(list);
    if(next!==list) learner.put('mockRuns',next);
  };
  const queued=()=>navigator.locks ? navigator.locks.request('fieldwork-mock-write',work) : work();
  mutation=mutation.then(queued,queued);
  return mutation;
}
function setupPage(){
  const mode=new URLSearchParams(location.search).get('mode');
  view.innerHTML=`<div class="exam-layout"><section class="exam-paper"><h2>Build a practice paper</h2><p>Choose the subjects, number of questions and time limit. Your place is saved as you work.</p>
    <form id="mock-setup" class="exam-form"><label>Subject coverage<select name="mode">${modeOptions(examModes.includes(mode)?mode:'mixed')}</select></label>
    <div class="exam-fields"><label>Questions<input name="count" type="number" required value="10"></label><label>Time limit (minutes)<input name="minutes" type="number" min="1" max="360" required value="20"></label></div>
    <p id="length-help"></p><button class="primary">Start timed mock</button></form></section>
    <aside class="exam-aside"><h2>Paper breakdown</h2><div id="allocation"></div><p>Hydraulics and geotechnical items include PDF-backed lesson checks. Other subjects draw from a smaller bank of supplementary problems. Each numerical template appears once per paper.</p>
    <details><summary>Scoring reference</summary><p>Mixed papers report raw accuracy and a second score using the March 2026 weights of 35% structural, 35% mathematics group and 30% hydraulics group. The timer and paper size are yours to choose. <a class="text-link" href="${usageLink}">PRC March 2026 program</a></p></details></aside></div>`;
  const form=view.querySelector('form'), fields=form.elements, pool=examPool(0);
  const reserved=Number(new URLSearchParams(location.search).get('minutes'));
  if(Number.isInteger(reserved) && reserved>=5 && reserved<=240){fields.minutes.value=reserved;fields.count.value=Math.max(3,Math.floor(reserved/2));}
  function preview(adjust){
    const mode=fields.mode.value;
    const limit=pool.filter(q=>mode==='mixed'||examGroup(q)===mode).length;
    const min=mode==='mixed'?3:1;
    fields.count.min=min;fields.count.max=limit;
    if(adjust) fields.count.value=Math.min(limit,Math.max(min,Number(fields.count.value)||10));
    document.getElementById('length-help').textContent=`Choose ${min}–${limit} questions for this coverage.`;
    const count=fields.count.valueAsNumber;
    document.getElementById('allocation').innerHTML=fields.count.validity.valid ? examAllocation(mode,count,pool).map(g=>`<div class="allocation-row"><span>${g.name}</span><b>${g.count}</b></div>`).join('') : '<p>Enter a question count within the range.</p>';
  }
  fields.mode.onchange=()=>preview(true);fields.count.oninput=()=>preview(false);preview(true);
  form.onsubmit=async event=>{
    event.preventDefault();
    const mode=fields.mode.value,count=fields.count.valueAsNumber,minutes=fields.minutes.valueAsNumber;
    form.querySelector('button').disabled=true;
    await changeRuns(list=>activeRun(list)?list:[...list,newExam(mode,count,minutes,Math.max(Date.now(),(list.at(-1)?.start||0)+1),list)]);
    confirming=false;render();
  };
}
function activePage(r){
  const index=r.index,q=questionById(r.ids[index]), answered=r.choices.filter(v=>v!==null).length, flagged=r.flags.filter(Boolean).length;
  const order=q.options.map((_,i)=>i).sort((a,b)=>seededOrder(q.id+'-'+a,r.start>>>0)-seededOrder(q.id+'-'+b,r.start>>>0));
  view.dataset.run=String(r.start);
  view.innerHTML=`<div class="exam-layout"><section class="exam-paper"><div class="exam-line"><span class="eyebrow">Question ${index+1} of ${r.ids.length}</span><span>Time left <strong id="mock-clock"></strong></span></div>
    <h2 tabindex="-1" id="mock-prompt">${q.prompt}</h2><fieldset class="mock-options"><legend class="sr">Choose one answer</legend>${order.map(i=>`<label><input type="radio" name="response" value="${i}" ${r.choices[index]===i?'checked':''}>${q.options[i]}</label>`).join('')}</fieldset>
    <div class="exam-actions"><button class="secondary" data-move="${index-1}" ${index===0?'disabled':''}>Previous</button><button class="secondary" data-flag aria-pressed="${r.flags[index]}">${r.flags[index]?'Remove flag':'Flag for review'}</button>${index+1<r.ids.length?`<button class="primary" data-move="${index+1}">Next question</button>`:''}</div></section>
    <aside class="exam-aside"><h2>Your answer sheet</h2><p>${answered}/${r.ids.length} answered · ${flagged} flagged</p><div class="mock-grid">${r.ids.map((_,i)=>`<button data-move="${i}" class="${r.choices[i]!==null?'filled':''}" ${i===index?'aria-current="step"':''} aria-label="Question ${i+1}, ${r.choices[i]===null?'unanswered':'answered'}${r.flags[i]?', flagged':''}">${i+1}${r.flags[i]?'<sup>⚑</sup>':''}</button>`).join('')}</div>
    ${confirming?`<div class="submit-check"><strong>Submit this paper?</strong><p>${r.ids.length-answered} unanswered · ${flagged} flagged. Unanswered items score zero.</p><button class="primary" data-submit>Submit answers</button> <button class="secondary" data-cancel>Keep working</button></div>`:'<button class="secondary" data-finish>Finish mock</button>'}
    <p>The clock keeps running if you leave this page.</p></aside></div>`;
  document.getElementById('mock-clock').textContent=durationText(Math.ceil(Math.max(0,r.end-Date.now())/1000)*1000);
  async function apply(action,i,value){
    await changeRuns(list=>list.map(item=>item.start===r.start?amendExam(item,action,i,value,Date.now()):item));
    if(!activeRun(runs())) selectedStart=r.start;
    render();
    if(action==='move') document.getElementById('mock-prompt')?.focus();
    if(action==='answer') view.querySelector('input:checked')?.focus();
    if(action==='flag') view.querySelector('[data-flag]')?.focus();
  }
  view.querySelectorAll('[data-move]').forEach(b=>b.onclick=()=>apply('move',Number(b.dataset.move)));
  view.querySelectorAll('[name=response]').forEach(b=>b.onchange=()=>apply('answer',index,Number(b.value)));
  view.querySelector('[data-flag]').onclick=()=>apply('flag',index);
  const finish=view.querySelector('[data-finish]');
  if(finish) finish.onclick=()=>{confirming=true;activePage(r);view.querySelector('[data-cancel]').focus();};
  else {
    view.querySelector('[data-cancel]').onclick=()=>{confirming=false;activePage(r);view.querySelector('[data-finish]').focus();};
    view.querySelector('[data-submit]').onclick=()=>apply('submit',index);
  }
}
function statsList(values,label=x=>x){
  return values.map(item=>`<div class="allocation-row"><span>${label(item.label)}</span><b>${item.right}/${item.total}</b></div>`).join('');
}
function resultsPage(r){
  const report=examReport(r);
  const weak=report.topics[0],target=report.rows.find(row=>!row.correct && examTopic(row.q)===weak.label);
  const action=target?examStudyLink(target.q):{url:'review.html',title:'Open daily refresher'};
  view.innerHTML=`<section class="exam-paper"><div class="eyebrow">${r.closed===r.end?'Time expired':'Submitted'} · ${shortDate(phDay(r.closed))}</div><h2>${examModeName(r.mode)}</h2><div class="result-score">${report.right}<span> / ${r.ids.length} correct</span></div><p>${report.percent}% raw accuracy · ${report.blank} unanswered · ${durationText(r.closed-r.start)} elapsed${report.weighted===null?'':` · ${report.weighted}% using March 2026 subject weights`}</p>
    <a class="primary" href="${action.url}">${action.title}</a> <button class="secondary" id="all-results">View result history</button></section>
    <section class="exam-columns"><div><h3>By subject</h3>${statsList(report.groups,examModeName)}</div><div><h3>By practice history</h3>${statsList(report.experience)}<p>Based on your practice record when you started this paper.</p></div></section>
    <details class="exam-detail"><summary>Topic breakdown</summary>${statsList(report.topics)}</details>
    <details class="exam-detail"><summary>Difficulty breakdown</summary><p>Fieldwork groups questions by the reasoning required to solve them.</p>${statsList(report.difficulty)}</details>
    <section><div class="exam-line"><h2>Review your paper</h2><label><input id="missed-only" type="checkbox"> Missed only</label></div>
    ${report.rows.map((row,i)=>`<details class="exam-detail" data-correct="${row.correct}"><summary>${i+1}. ${row.q.prompt}<small>${row.correct?'Correct':row.choice===null?'Unanswered':'Incorrect'}${row.flag?' · Flagged':''}</small></summary><p>Your answer: ${row.choice===null?'Unanswered':row.q.options[row.choice]}</p><p><strong>Correct answer: ${row.q.answer}</strong></p><p>${row.q.explanation}</p>${row.q.lesson?`<a class="text-link" href="library.html#${row.q.lesson.id}">Lesson and source pages</a>`:''}</details>`).join('')}</section>`;
  view.querySelector('#all-results').onclick=()=>{selectedStart=null;location.hash='history';render();};
  view.querySelector('#missed-only').onchange=e=>view.querySelectorAll('[data-correct=true]').forEach(el=>el.hidden=e.target.checked);
}
function historyPage(list){
  const completed=list.filter(r=>r.closed!==null).reverse();
  view.innerHTML=`<section class="exam-paper"><h2>Mock results</h2><p>Compare papers with the same subject coverage. Percentages show accuracy on the questions included.</p><label class="exam-form">Show papers<select id="history-mode"><option value="all">All papers</option>${modeOptions('')}</select></label><div id="trend"></div></section>`;
  const selector=view.querySelector('select');
  function draw(){
    const matches=completed.filter(r=>selector.value==='all'||r.mode===selector.value);
    view.querySelector('#trend').innerHTML=matches.length?matches.map(r=>{
      const report=examReport(r);
      return `<div class="trend-row"><span>${shortDate(phDay(r.closed))}<small>${examModeName(r.mode)} · ${report.right}/${r.ids.length}</small></span><progress max="100" value="${report.percent}" aria-label="Raw accuracy ${report.percent}%"></progress><b>${report.percent}%</b><button class="secondary" data-result="${r.start}">Review</button></div>`;
    }).join(''):'<p class="empty">Completed papers for this selection will appear here.</p>';
    view.querySelectorAll('[data-result]').forEach(b=>b.onclick=()=>{selectedStart=Number(b.dataset.result);render();});
  }
  selector.onchange=draw;draw();
}
function planPage(list){
  const plan=learner.get('studyPlan',standardPlan), day=phDay(), agenda=studyAgenda(plan,day,list);
  const monday=day-(new Date(day*86400000).getUTCDay()+6)%7;
  const activity=studyDays({daily:{},first:{},...legacyRecord()});
  const activeDays=[...activity.keys()].filter(d=>d>=monday && d<=day).length;
  view.innerHTML=`<div class="exam-layout"><section class="exam-paper"><div class="eyebrow">Next seven days</div><h2>${agenda.phase}</h2><p>${agenda.remaining>0?agenda.remaining+' days to your target':'Your target date has arrived'} · ${activeDays} of ${plan.goal} active days this week</p>
    ${agenda.dates.map(d=>`<article class="plan-row"><b>${d.day===day?'Today':shortDate(d.day)}</b><div><a class="text-link" href="${d.url}">${d.title}</a><p>${d.hint} · ${plan.minutes} min reserved</p></div></article>`).join('')||(agenda.remaining===0?'<p>Your target date is today. <a class="text-link" href="review.html#revision">Open optional final revision</a></p>':agenda.remaining<0?'<p>Choose a later target to schedule further sessions.</p>':'<p>No selected study days before your target.</p>')}
    ${agenda.remaining>0&&!plan.days.includes(new Date(day*86400000).getUTCDay())?'<p>Today is a planned rest day.</p>':''}</section>
    <aside class="exam-aside"><h2>Your schedule</h2><form class="exam-form" id="plan-settings"><label>Exam target<input type="date" name="date" value="${plan.date}" required></label>
    <fieldset><legend>Study days</legend><div class="week-picks">${[1,2,3,4,5,6,0].map(i=>`<label><input type="checkbox" name="day" value="${i}" ${plan.days.includes(i)?'checked':''}>${weekNames[i]}</label>`).join('')}</div></fieldset>
    <label>Minutes per study day<input type="number" name="minutes" value="${plan.minutes}" min="5" max="240" required></label><label>Weekly goal (active days)<input type="number" name="goal" value="${plan.goal}" min="1" max="7" required></label><label>Priority subject<select name="priority"><option value="all">All subjects</option>${modeOptions(plan.priority).replace(/<option value="mixed"[^>]*>[^<]*<\/option>/,'')}</select></label>
    <button class="secondary">Save schedule</button></form></aside></div>`;
  view.querySelector('form').onsubmit=e=>{
    e.preventDefault();
    const data=new FormData(e.target);
    const plan={date:data.get('date'),minutes:Number(data.get('minutes')),goal:Number(data.get('goal')),priority:data.get('priority'),days:data.getAll('day').map(Number)};
    if(!validPlan(plan)){statusLine.textContent='Choose at least one study day and a weekly goal within your selected days.';return;}
    learner.put('studyPlan',plan);render();statusLine.textContent='Study schedule saved.';
  };
}
function render(){
  const list=runs(),active=activeRun(list);
  displayedRun=active;
  if(active && Date.now()>=active.end){tick();return;}
  const section=location.hash.slice(1)||'setup';
  const result=list.find(r=>r.start===selectedStart && r.closed!==null);
  document.querySelectorAll('.review-nav a').forEach(a=>{const selected=active?'setup':result?'history':section;a.toggleAttribute('aria-current',a.hash==='#'+selected);});
  statusLine.textContent='';delete view.dataset.run;
  if(active) activePage(active);
  else if(result) resultsPage(result);
  else if(section==='plan') planPage(list);
  else if(section==='history') historyPage(list);
  else setupPage();
}
let closing=false;
async function tick(){
  const active=displayedRun;
  if(!active || closing) return;
  const ms=active.end-Date.now();
  if(ms<=0){
    closing=true;
    try{
      await changeRuns(list=>list.map(r=>r.start===active.start?amendExam(r,'tick',0,null,Date.now()):r));
      selectedStart=active.start;confirming=false;render();
    }finally{closing=false;}
  } else if(document.getElementById('mock-clock')) document.getElementById('mock-clock').textContent=durationText(Math.ceil(ms/1000)*1000);
}
window.addEventListener('hashchange',()=>{selectedStart=null;confirming=false;render();});
document.querySelector('.review-nav').onclick=e=>{
  if(activeRun(runs())){e.preventDefault();statusLine.textContent='Finish your active paper to open results or change the plan.';return;}
  if(e.target.hash===location.hash || (!location.hash && e.target.hash==='#setup')){selectedStart=null;render();}
};
window.addEventListener('storage',e=>{if(e.key===progressStore.key('fieldwork.learn.v1.mockRuns')) render();});
document.addEventListener('visibilitychange',()=>{if(!document.hidden) tick();});
setInterval(tick,1000);
render();
