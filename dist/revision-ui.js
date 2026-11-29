const revisionKey='revisionSession';
let renderedRevisionDay=null;
function revisionContext(day){
  const target=learner.get('studyPlan',standardPlan).date;
  const left=Date.parse(target+'T00:00:00Z')/86400000-day;
  if(left===0) return 'Your target date is today. Use this short review if it fits your day.';
  if(left<0) return 'Your study target has passed. You can still revisit your review material.';
  return (left===1?'1 day':left+' days')+' until your study target.';
}
function revisionTitle(row){
  return row.kind==='formula'?lessonById(row.id).title:topicLabel(questionById(row.id));
}
function revisingButton(text,id,primary=true){
  return `<button type="button" class="${primary?'primary':'secondary'}" data-revision="${id}">${text}</button>`;
}
function revisionHeader(text){
  return `<h2 tabindex="-1" data-revision-heading>${text}</h2>`;
}
function showRevision(status=reviewStatus()){
  const day=phDay(), saved=learner.get(revisionKey);
  renderedRevisionDay=day;
  const current=saved && (saved.index<4 || saved.finishedDay>=day);
  if(!current){
    const items=revisionItems(day,status);
    panel.innerHTML=`<section class="atlas-page revision-paper"><div class="eyebrow">Final revision</div>${revisionHeader('Your short revision session')}<p>${revisionContext(day)}</p>
      <p>Solve two questions, then recall two formulas. Your session saves after each response.</p>
      <ol class="revision-list">${items.map(row=>`<li><span>${revisionTitle(row)}</span><small>${revisionReasons[row.reason]}</small></li>`).join('')}</ol>
      ${revisingButton('Start revision','start')} <a class="text-link" href="formulas.html">Choose priority formulas</a></section>`;
    panel.querySelector('[data-revision=start]').onclick=()=>changeRevision(()=>{
      const latest=learner.get(revisionKey),today=phDay();
      if(latest && (latest.index<4 || latest.finishedDay>=today)) return;
      learner.put(revisionKey,{day:today,index:0,items:today===day?items:revisionItems(today),answers:[]});
    });
    return;
  }
  if(saved.index===4){
    const questions=saved.items.slice(0,2);
    const correct=questions.filter((row,i)=>{const q=questionById(row.id);return q.options[saved.answers[i].choice]===q.answer;}).length;
    panel.innerHTML=`<section class="atlas-page revision-paper"><div class="eyebrow">Final revision · ${dateLabel(saved.finishedDay)}</div>${revisionHeader('Revision complete')}
      <p>${correct} of 2 questions correct · 2 formulas reviewed</p><h3>What to revisit</h3><ol class="revision-list">${saved.items.map((row,i)=>{
        const a=saved.answers[i],q=row.kind==='question'?questionById(row.id):null,item=q?q.lesson:lessonById(row.id);
        const label=q?(q.options[a.choice]===q.answer?'Correct':'Missed'):revisionRatings[a.rating];
        return `<li><div>${revisionTitle(row)}<small>${label} · Next review ${dateLabel(a.due)}</small></div>${item?`<a class="text-link" href="library.html#${item.id}">Lesson</a>`:''}</li>`;
      }).join('')}</ol><a class="secondary" href="exam.html#plan">See study plan</a></section>`;
    return;
  }
  revisionStep(saved);
}
function revisionStep(saved,revealed=false){
  const i=saved.index,row=saved.items[i],answer=saved.answers[i];
  const question=row.kind==='question'?questionById(row.id):null;
  const lesson=question?question.lesson:lessonById(row.id);
  const heading=question?question.prompt:lesson.title;
  let body;
  if(answer){
    const correct=question && question.options[answer.choice]===question.answer;
    body=`<div class="feedback" tabindex="-1" data-revision-feedback><strong>${question?(correct?'Correct':'Correct answer: '+question.answer):revisionRatings[answer.rating]}</strong><p>${question?question.explanation:lesson.formula}</p>
      <p>Next review · ${dateLabel(answer.due)}</p>${lessonLink(lesson)}</div>${revisingButton(i===3?'See revision summary':'Continue','next')}`;
  }else if(question){
    body=`<form class="choices"><fieldset><legend class="sr">Choose one answer</legend>${question.options.map((v,j)=>`<label><input required type="radio" name="choice" value="${j}"> ${v}</label>`).join('')}</fieldset>${confidencePicker}<button class="primary">Check answer</button></form>`;
  }else{
    body=`<p>${lesson.hook}</p><p>Recall the formula, its units and one condition for using it.</p>`;
    body+=revealed?`<div class="equations"><strong>${lesson.formula}</strong><strong>${lesson.relatedFormula}</strong><p>${lesson.variables}</p></div><p>${lesson.pitfall}</p><h3>How easily did you recall it?</h3><div class="formula-actions">${Object.entries(revisionRatings).map(([k,v])=>revisingButton(v,k,false)).join('')}</div>`:revisingButton('Reveal formula','reveal');
  }
  panel.innerHTML=`<section class="atlas-page revision-paper"><div class="revision-meta"><span class="eyebrow">${row.kind==='question'?'Question':'Formula'} ${i+1} of 4</span><span>${revisionReasons[row.reason]}</span></div><progress value="${i}" max="4" aria-label="Completed revision items"></progress>${revisionHeader(heading)}${body}</section>`;
  function commit(task,value){
    return changeRevision(()=>{
      const active=learner.get(revisionKey);
      if(!active || active.day!==saved.day || active.index!==i || active.items[i].id!==row.id) return;
      if(task==='next'){
        if(active.answers[i]) learner.put(revisionKey,{...active,index:i+1,...(i===3?{finishedDay:phDay()}:{})});
        return;
      }
      if(active.answers[i]) return;
      const day=phDay();
      let entry;
      if(question){
        const {choice,confidence}=value;
        const result=saveReviewAnswer(question,{choice,correct:question.options[choice]===question.answer,confidence,day},'revision-'+saved.day+'-'+i);
        entry={choice,confidence,day,due:result.due};
      }else{
        entry={rating:task,day,due:gradeFormula(lesson,task,day).due};
      }
      learner.put(revisionKey,{...active,answers:[...active.answers,entry]});
      recordReviewDate();
    });
  }
  const form=panel.querySelector('form');
  if(form) form.onsubmit=e=>{
    e.preventDefault();const data=new FormData(form);
    commit('answer',{choice:Number(data.get('choice')),confidence:data.get('confidence')});
  };
  for(const btn of panel.querySelectorAll('[data-revision]')){
    btn.onclick=()=>{
      const task=btn.dataset.revision;
      if(task==='reveal'){revisionStep(saved,true);panel.querySelector('[data-revision]').focus();}
      else commit(task);
    };
  }
}
async function changeRevision(update){
  if(navigator.locks) await navigator.locks.request('fieldwork-revision',update);
  else update();
  if(location.hash==='#revision'){
    showSection();(panel.querySelector('[data-revision-feedback]')||panel.querySelector('[data-revision-heading]'))?.focus();
  }
}
window.addEventListener('storage',e=>{
  if(location.hash==='#revision' && e.key===progressStore.key('fieldwork.learn.v1.'+revisionKey)) showSection();
});
function checkRevisionDate(){
  if(location.hash!=='#revision' || renderedRevisionDay===phDay()) return;
  const saved=learner.get(revisionKey);
  if(!saved || saved.index===4) showSection();
}
window.addEventListener('focus',checkRevisionDate);
setInterval(checkRevisionDate,15000);
