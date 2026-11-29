const panel=document.getElementById('review-view');
const dateLabel=day=>Number.isInteger(day)?new Date(day*86400000).toLocaleDateString('en-PH',{timeZone:'UTC',month:'short',day:'numeric',year:'numeric'}):'Date unavailable';
const topicLabel=q=>q.lesson?.topic || subjects[q.topic].name;
const action=(text,task,id='',primary=false)=>`<button type="button" class="${primary?'primary':'secondary'}" data-task="${task}" data-id="${id}">${text}</button>`;
function lessonLink(lesson){
  return lesson ? `<a class="text-link" href="library.html#${lesson.id}">${lesson.title}</a> · <a class="text-link" href="formulas.html#${lesson.id}">Formula reference</a>` : '';
}
function recommendation(status) {
  if(status.due.length){
    const {q,record}=status.due[0];
    return `<h2>Recall a previous problem</h2><p>${topicLabel(q)} · ${record.latest.correct?'Your review interval has elapsed.':'Check whether you can solve it after a break.'}</p>${action('Start due question','quiz',q.id,true)}`;
  }
  const card=status.cards.find(row=>row.schedule.due<=phDay());
  if(card) return `<h2>Recall a formula</h2><p>${card.item.title} is due for review.</p>${action('Start formula review','card',card.item.id,true)}`;
  const q=rankChecks(phDay())[0];
  const earlierMiss=q.lesson.checks.some(check=>learner.get('latest.'+check.id)?.correct===false);
  return `<h2>${earlierMiss?'Apply a missed concept to another problem':'Try a practice problem'}</h2><p>${q.lesson.title} · ${evidence(q)?'Refresh a familiar relationship.':'Check your understanding with a new question.'}</p>${action('Start adaptive practice','quiz',q.id,true)}`;
}
function todayView(status) {
  const upcoming=[
    ...status.cards.map(({item,schedule})=>({id:item.id,name:item.title,day:schedule.due,task:'card',type:'Formula'})),
    ...status.seen.map(({q,record})=>({id:q.id,name:topicLabel(q),day:record.due,task:'quiz',type:'Question'}))
  ].sort((a,b)=>a.day-b.day || a.name.localeCompare(b.name));
  const rowHtml=row=>`<div class="review-row"><div><small>${row.type} · ${row.day<=phDay()?'Due now':dateLabel(row.day)}</small><h3>${row.name}</h3></div>${row.day<=phDay()?action('Review',row.task,row.id):''}</div>`;
  panel.innerHTML=`<section class="atlas-page"><div class="eyebrow">Next review</div>${recommendation(status)}</section>
    <section class="shelf-section"><h2>Review schedule</h2><p>Answer confidence and recall ratings set the next review date.</p>
    ${upcoming.length ? upcoming.slice(0,6).map(rowHtml).join('') : '<p class="empty">Mark a lesson reviewed or answer a question to start your schedule.</p>'}
    ${upcoming.length>6 ? '<details><summary>Show '+(upcoming.length-6)+' more scheduled reviews</summary>'+upcoming.slice(6).map(rowHtml).join('')+'</details>' : ''}</section>
    <details><summary>How XP works</summary><p>A correct first answer earns 2 XP. Recalling it successfully on a later due date earns 3 XP once. Numerical variants share the same awards. Each completed daily challenge earns 10 XP.</p></details>`;
}
function cardView(item,show=false) {
  panel.innerHTML=`<section class="atlas-page"><div class="eyebrow">Formula recall · ${item.topic}</div><h2>${item.title}</h2><p>${item.hook}</p><p>Recall the relationship, its units and one assumption.</p>
    ${show?`<div class="equations"><strong>${item.formula}</strong><strong>${item.relatedFormula}</strong><p>${item.variables}</p></div><p>${item.pitfall}</p><h3>How easily did it come back?</h3><div class="formula-actions">${[['again','Forgot'],['hard','With effort'],['good','Remembered'],['easy','Easily']].map(([rating,label])=>action(label,rating,item.id)).join('')}</div>`:action('Reveal formula','reveal',item.id,true)}</section>`;
}
function practiceView(q) {
  panel.innerHTML=`<section class="atlas-page"><div class="eyebrow">Practice · ${topicLabel(q)}</div><h2>${q.prompt}</h2>
    <form class="choices"><fieldset><legend class="sr">Choose an answer</legend>${q.options.map((v,i)=>`<label><input required type="radio" name="choice" value="${i}"> ${v}</label>`).join('')}</fieldset>${confidencePicker}<button class="primary">Check answer</button></form><div id="practice-feedback" aria-live="polite"></div></section>`;
  panel.querySelector('form').onsubmit=event=>{
    event.preventDefault();
    const form=event.currentTarget;
    const values=new FormData(form), choice=Number(values.get('choice'));
    const answer={choice,correct:q.options[choice]===q.answer,confidence:values.get('confidence'),day:phDay()};
    const next=saveReviewAnswer(q,answer);
    form.querySelectorAll('input,button,select').forEach(control=>control.disabled=true);
    document.getElementById('practice-feedback').innerHTML=`<div class="feedback"><strong>${answer.correct?'Correct':'Correct answer: '+q.answer}</strong><p>${q.explanation}</p><p>Next review · ${dateLabel(next.due)}</p>${lessonLink(q.lesson)}</div>${action('Back to review','back')}${!answer.correct?action('Try a related problem','similar',q.id):''}`;
    recordReviewDate();
    updateOverview();
  };
}
function relatedPractice(q) {
  const legacy=legacyRecord();
  if(!q.lesson){
    const template=Number(q.id.split('-')[0]);
    for(let n=3;n<=75;n++){
      const next=makeQuestion(template,n);
      if(next.id!==q.id && !evidence(next,legacy)) return next;
    }
    return makeQuestion(template,(Number(q.id.split('-')[1])-2)%73+3);
  }
  const ranked=rankChecks(phDay()).filter(item=>item.id!==q.id);
  return ranked.find(item=>item.lesson.id===q.lesson.id && !evidence(item))
    || ranked.find(item=>(q.lesson.prerequisites.includes(item.lesson.id) || item.lesson.prerequisites.includes(q.lesson.id)) && !evidence(item))
    || ranked.find(item=>item.lesson.path===q.lesson.path && !evidence(item))
    || ranked.find(item=>item.lesson.id===q.lesson.id) || ranked[0];
}
function notebookView(status) {
  const notebook=revisionNotebook(status);
  panel.innerHTML=`<section class="shelf-section"><h2>Mistake notebook</h2><p>Open a missed problem to see your choice, save a note or try a related question.</p>
    ${[...notebook.values()].sort((a,b)=>(b.record.missDay??0)-(a.record.missDay??0)).map(({q,record,mock})=>{
      const choice=record.missChoice==null?'Choice unavailable in earlier data':q.options[record.missChoice];
      const recovered=record.retained!=null && record.retained>(record.missDay??-1) && record.latest.correct;
      return `<details class="notebook-entry"><summary><small>${topicLabel(q)} · ${recovered?'Recovered after a delay':record.latest.correct?'Correct on retry':'Needs review'}</small><br>${q.prompt}</summary>
      <p>Last missed choice${mock?' on a mock paper':''}: ${choice}<br>Correct answer: ${q.answer}</p><p>${q.explanation}</p><p>${record.misses} recorded miss(es) · Last attempted ${dateLabel(record.latest.day)}${record.due==null?' · Retry to schedule a review':' · Next review '+dateLabel(record.due)}</p><p>${lessonLink(q.lesson)}</p>
      ${record.misses>=2 && q.lesson?.prerequisites.length ? '<p>Revisit the foundation · '+lessonLink(lessonById(q.lesson.prerequisites[0]))+'</p>' : ''}
      <label>My correction<textarea maxlength="2000" data-note="${q.id}" placeholder="What would you do differently?"></textarea></label>
      <div class="formula-actions">${action('Retry question','quiz',q.id)}${action('Practice related question','similar',q.id)}</div></details>`;
    }).join('')||'<p class="empty">Missed questions will appear here after an answer is checked or a daily challenge is completed.</p>'}</section>`;
  for(const note of panel.querySelectorAll('[data-note]')){
    note.value=learner.get('note.'+note.dataset.note,'');
    note.oninput=()=>learner.put('note.'+note.dataset.note,note.value);
  }
}
function masteryView(day) {
  const groups=[...new Set(lessons.map(item=>item.subject))];
  panel.innerHTML=`<section class="shelf-section"><h2>Estimated topic mastery</h2><p>First answers, recent confidence and successful recall after a delay contribute evidence. Overdue answers carry less weight. Higher levels require multiple distinct problems.</p><details><summary>How to read the estimate</summary><p>Initially the score weights first attempts (45%), assessed answers and confidence (35%), and current delayed recalls (20%). After two successful delayed reviews of a question, current retention carries 50% and the first answer carries 15%. Same-day corrections stay in your notebook. Proficient takes at least two distinct checks and a delayed success. Advanced and Mastered need three distinct checks and stronger delayed evidence. Subject levels also account for how much of the question bank you have tried.</p></details>
  ${groups.map(subject=>{
    const items=lessons.filter(l=>l.subject===subject);
    const summary=subjectEstimate(items,day);
    return `<details class="notebook-entry"><summary>${subject} · ${summary.level} · ${summary.count}/${summary.total} distinct checks tried</summary>
    ${items.map(item=>{
      const rows=item.checks.map(q=>evidence(catalog.get(q.id)));
      const value=estimateMastery(rows,day);
      const first=rows.filter(r=>r?.first.correct).length;
      const target=rankChecks(day,item.id)[0];
      return `<article class="review-row"><div><small>${value.level}</small><h3>${item.title}</h3><p>${value.count?value.score+'% estimated · '+first+'/'+value.count+' first attempts correct · '+value.retained+' current delayed recalls':'No question evidence yet.'}</p></div>${action('Practice','quiz',target.id)}</article>`;
    }).join('')}</details>`;
  }).join('')}</section>`;
}
function updateOverview(status=reviewStatus()) {
  document.getElementById('overview').textContent=status.due.length+' question reviews due · '+status.cards.filter(r=>r.schedule.due<=phDay()).length+' formulas due · '+status.xp+' XP';
}
function showSection(){
  const status=reviewStatus();updateOverview(status);
  const section=location.hash.slice(1)||'today';
  document.querySelectorAll('.review-nav a').forEach(a=>{if(a.hash==='#'+section)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  if(section==='revision') showRevision(status);
  else if(section==='notebook') notebookView(status);
  else if(section==='mastery') masteryView(phDay());
  else todayView(status);
}
panel.onclick=event=>{
  const button=event.target.closest('[data-task]');if(!button)return;
  const {task,id}=button.dataset;
  if(task==='quiz') practiceView(questionById(id));
  else if(task==='similar') practiceView(relatedPractice(questionById(id)));
  else if(task==='card'||task==='reveal') cardView(lessonById(id),task==='reveal');
  else if(['again','hard','good','easy'].includes(task)){
    const next=gradeFormula(lessonById(id),task);recordReviewDate();showSection();
    const message=document.createElement('p');message.setAttribute('role','status');message.textContent='Formula review saved. Next recall · '+dateLabel(next.due);panel.prepend(message);
  } else showSection();
  if(task!=='reveal') panel.scrollIntoView({block:'start'});
};
document.querySelector('.review-nav').onclick=event=>{if(event.target.hash===location.hash) showSection();};
window.addEventListener('hashchange',showSection);
showSection();

