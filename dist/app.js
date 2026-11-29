const byId = id => document.getElementById(id);
const dialog = byId('quiz');
const content = byId('quiz-content');
const storeKey = progressStore.key('fieldwork-cele-v1');
const dayMs = 86400000;
const displayDate = new Intl.DateTimeFormat('en-PH', {timeZone:'UTC', month:'short', day:'numeric', year:'numeric'});
const monthFormat = new Intl.DateTimeFormat('en-PH', {timeZone:'UTC', month:'short'});

const groups = [templates.map((_, i) => i).slice(0,12), [12,13,14,15,16,17,18,19], [20,21,22,23]];
let state = readState();
let session;
let picked;
let renderedDay;
let storageUnavailable = false;

function readState() {
  const blank = { daily: {}, first: {}, practice: {}, drafts: {}, dailyPlans: {} };
  try { return { ...blank, ...JSON.parse(localStorage.getItem(storeKey)) }; }
  catch { return blank; }
}

function save() {
  try { localStorage.setItem(storeKey, JSON.stringify(state)); progressStore.changed(); }
  catch {
    storageUnavailable = true;
    document.querySelector('footer span').textContent = 'Browser storage is unavailable. Progress lasts until you close this page.';
  }
}

function today() {
  return phDay();
}

function dailyQuestions(day,extra=[]) {
  return groups.map((indices, group) => {
    const position = day + 13 * group;
    return makeQuestion(indices[position % indices.length], 3 + Math.floor(position / indices.length) % 33);
  }).concat(extra.map(id=>catalog.get(id)));
}

function tally(records) {
  const correct = records.filter(Boolean).length;
  return { correct, count: records.length, percent: records.length ? Math.round(correct * 100 / records.length) : 0 };
}

function drawDashboard() {
  const day = today();
  renderedDay = day;
  byId('daily-date').textContent = displayDate.format(day * dayMs).toUpperCase() + ' · PH TIME';
  byId('daily-button').textContent = state.daily[day] ? 'View today’s results' : state.drafts['daily-' + day] ? 'Resume daily quiz' : 'Start daily quiz';
  const schedule=learner.get('studyPlan',standardPlan);
  const mockRuns=mockHistory();
  const agenda=studyAgenda(schedule,day,mockRuns);
  byId('countdown').textContent=Math.max(0,agenda.remaining);
  byId('countdown-label').textContent='Days to study target';
  const nextDate=agenda.dates[0];
  byId('plan-next').textContent=nextDate ? displayDate.format(nextDate.day*dayMs)+' · '+nextDate.title+' · '+schedule.minutes+' minutes' : agenda.remaining>0 ? 'No selected study days before your target.' : agenda.remaining===0 ? 'Your target date is today.' : 'Your study target has passed.';
  const lessonAnswers = drawReadingOverview();
  const all = Object.values(state.first);
  const combined = [...all,...lessonAnswers];
  byId('accuracy').textContent = combined.length ? tally(combined.map(record => record.correct)).percent + '%' : '—';
  const days = studyDays(state);
  const streak = streaks(days,day);
  byId('completed').textContent = days.size + (days.size === 1 ? ' active day' : ' active days');
  byId('activity-summary').textContent = streak.current + ' day streak · Longest ' + streak.longest + ' · ' + combined.length + ' unique questions answered';
  drawCalendar(day,days);
  const review=reviewStatus(state,day);
  const dueCards=review.cards.filter(row=>row.schedule.due<=day).length;
  byId('review-count').textContent=review.due.length+' question reviews · '+dueCards+' formula reviews due · '+review.xp+' XP';
  const archive=Object.keys(state.daily).sort((a,b)=>b-a);
  byId('daily-history').replaceChildren(new Option('Choose a completed challenge',''),...archive.map(key=>new Option(displayDate.format(Number(key)*dayMs),key)));
  byId('daily-history').disabled=!archive.length;
  byId('daily-description').textContent=(state.daily[day]?.length===3 || (state.drafts['daily-'+day] && !state.dailyPlans[day])) ? 'Three-question archived format.' : 'Six questions across the board subjects and your personal review topics. Solutions unlock at the end.';
  byId('topics-grid').innerHTML = subjects.map(({name, icon, group}, index) => {
    const results = tally(all.filter(record => record.topic === index).map(record => record.correct));
    return `<article class="topic"><span class="symbol" aria-hidden="true">${icon}</span><h3>${name}</h3><p>${group}</p>
      <div class="mastery">${results.count ? `${results.percent}% accuracy · ${results.count} answered` : 'No answers yet'}
      <div class="meter" aria-hidden="true"><span style="width:${results.percent}%"></span></div></div>
      <button data-topic="${index}">${state.drafts['topic-' + index] ? 'Resume practice' : 'Practice topic'}<span hidden> ${name}</span></button></article>`;
  }).join('');
}

function drawCalendar(day,days) {
  const weekday = new Date(day * dayMs).getUTCDay();
  const start = day - weekday - 15 * 7;
  const labels = ['', 'Mon', '', 'Wed', '', 'Fri', ''];
  const grid = byId('calendar');
  grid.replaceChildren();
  labels.forEach((label, index) => addCalendarLabel(grid, label, 1, index + 2));
  let previousMonth;
  for (let week = 0; week < 16; week++) {
    const month = monthFormat.format((start + week * 7) * dayMs);
    if (month !== previousMonth) addCalendarLabel(grid, month, week + 2, 1);
    previousMonth = month;
    for (let weekdayIndex = 0; weekdayIndex < 7; weekdayIndex++) {
      const date = start + week * 7 + weekdayIndex;
      if (date > day) break;
      const button = document.createElement('button');
      const result = state.daily[date];
      const row = days.get(date) || {lessons:0,questions:0,daily:0};
      const activities = row.lessons + row.questions + row.daily + (row.reviews||0) + (row.mocks||0);
      const label = displayDate.format(date * dayMs) + (activities ? ` · Lessons ${row.lessons} · First answers ${row.questions} · Daily challenges ${row.daily} · Mock exams ${row.mocks||0} · Refresher ${row.reviews?'completed':'—'}` : ' · No activity recorded') + (result ? ' · Daily score ' + tally(result.map(a=>a.correct)).correct + '/' + result.length : '');
      button.className = date === day ? 'cell today' : 'cell';
      button.style.gridArea = `${weekdayIndex + 2} / ${week + 2}`;
      button.title = label;
      button.setAttribute('aria-label', label);
      button.dataset.score = Math.min(3,activities);
      button.addEventListener('click', () => { byId('calendar-detail').textContent = label; });
      grid.append(button);
    }
  }
}

function addCalendarLabel(grid, label, column, row) {
  const node = document.createElement('span');
  node.textContent = label;
  node.style.gridArea = `${row} / ${column}`;
  grid.append(node);
}

function practiceQuestions(topic) {
  const indices = templates.map(([area], index) => area === topic ? index : -1).filter(index => index >= 0);
  const attempt = state.practice[topic] || 0;
  return Array.from({length:5}, (_, index) => {
    const slot = attempt * 5 + index;
    return makeQuestion(indices[slot % indices.length], 36 + Math.floor(slot / indices.length) % 40);
  });
}

function openQuiz(topic,requestedDay=today()) {
  if (!storageUnavailable) state = readState();
  const isDaily = topic === undefined;
  const day = isDaily ? requestedDay : today();
  if (day!==today() && !state.daily[day]) return;
  const key = isDaily ? 'daily-' + day : 'topic-' + topic;
  const results = isDaily ? state.daily[day] : undefined;
  if(isDaily && !results && !state.drafts[key] && !state.dailyPlans[day]){
    state.dailyPlans[day]=dailyPicks(day);
    save();
  }
  const questions = isDaily ? dailyQuestions(day,state.dailyPlans[day]) : practiceQuestions(topic);
  session = { key, day, topic, questions, answers: [...(results || state.drafts[key] || [])], series:state.practice[topic]||0 };
  picked = undefined;
  dialog.showModal();
  if (results) showResults();
  else renderQuestion();
}

function renderQuestion() {
  const { questions, answers, topic } = session;
  const index = Math.min(answers.length, questions.length - 1);
  const question = questions[index];
  const record = answers[index];
  byId('quiz-meta').textContent = (topic === undefined ? 'Daily challenge' : subjects[topic].name) + ` · ${index + 1} of ${questions.length}`;
  content.innerHTML = `<h2 id="quiz-title" tabindex="-1">${question.prompt}</h2><div class="options">${question.options.map((value, i) => {
    const style = record ? value === question.answer ? ' correct' : record.choice === i ? ' incorrect' : '' : '';
    return `<button class="option${style}" data-choice="${i}" aria-pressed="${(record?.choice ?? picked) === i}" ${record ? 'disabled' : ''}>${String.fromCharCode(65+i)}. ${value}</button>`;
  }).join('')}</div>${confidencePicker}<div id="feedback" aria-live="polite">${record ? `<div class="feedback"><strong>${record.correct ? 'Correct' : 'Correct answer: ' + question.answer}</strong><p>${question.explanation}</p></div>` : ''}</div>
  <button id="advance" class="primary" ${picked === undefined && !record ? 'disabled' : ''}>${record ? 'See results' : topic === undefined ? (index+1===questions.length?'Finish challenge':'Save and continue') : 'Check answer'}</button>`;
  byId('quiz-title').focus();
  content.querySelectorAll('[data-choice]').forEach(button => button.addEventListener('click', () => {
    picked = Number(button.dataset.choice);
    content.querySelectorAll('[data-choice]').forEach(option => option.setAttribute('aria-pressed', option === button));
    byId('advance').disabled = false;
  }));
  byId('advance').onclick = () => record ? finishQuiz() : checkAnswer(question,index);
}

function checkAnswer(question,index) {
  if (picked === undefined) return;
  if (!storageUnavailable) state = readState();
  const daily=session.topic===undefined;
  if(daily && session.day!==today() && !state.daily[session.day]){dialog.close();drawDashboard();return;}
  if(daily && state.daily[session.day]){
    session.answers=state.daily[session.day];finishQuiz();return;
  }
  if(!daily && (state.practice[session.topic]||0)!==session.series){dialog.close();return;}
  const saved=state.drafts[session.key]||[];
  if(saved.length!==index){session.answers=[...saved];picked=undefined;renderQuestion();return;}
  const answer = { choice:picked,correct:question.options[picked]===question.answer,confidence:content.querySelector('[name=confidence]').value,day:today() };
  session.answers=[...saved,answer];
  state.drafts[session.key]=session.answers;
  const last=session.answers.length===session.questions.length;
  if(daily){
    if(last) session.questions.forEach((q,i)=>{
      if(session.answers[i].day!==undefined || !state.first[q.id]) applyResponse(q,session.answers[i],session.key+'-'+i);
    });
  } else applyResponse(question,answer,session.key+'-'+session.series+'-'+index);
  if(last) completeSession();
  save();
  if(daily){picked=undefined;if(last) finishQuiz();else renderQuestion();}
  else showFeedback(question,answer,index);
}

function applyResponse(q,answer,eventId){
  recordAttempt(q,{...answer,day:answer.day??session.day,confidence:answer.confidence||'neutral'},eventId,state);
  if(!q.lesson) state.first[q.id] ??= {topic:q.topic,correct:answer.correct,day:answer.day??session.day};
}

function showFeedback(question, answer, index) {
  content.querySelector('[name=confidence]').disabled=true;
  content.querySelectorAll('[data-choice]').forEach(button => {
    const choice = Number(button.dataset.choice);
    button.disabled = true;
    if (question.options[choice] === question.answer) button.classList.add('correct');
    else if (choice === answer.choice) button.classList.add('incorrect');
  });
  byId('feedback').innerHTML = `<div class="feedback"><strong>${answer.correct ? 'Correct' : 'Correct answer: ' + question.answer}</strong><p>${question.explanation}</p></div>`;
  const advance = byId('advance');
  const last = index === session.questions.length - 1;
  advance.textContent = last ? 'See results' : 'Next question';
  advance.onclick = () => {
    picked = undefined;
    if (last) finishQuiz();
    else renderQuestion();
  };
  advance.focus();
}

function completeSession() {
  const { day, topic, key, answers } = session;
  if (topic === undefined) state.daily[day] ??= answers;
  else state.practice[topic] = (state.practice[topic] || 0) + 1;
  delete state.drafts[key];
}

function finishQuiz() {
  drawDashboard();
  showResults();
}

function showResults() {
  const { questions, answers, topic } = session;
  const score = tally(answers.map(answer => answer.correct));
  byId('quiz-meta').textContent = topic === undefined ? 'Daily challenge · '+displayDate.format(session.day*dayMs) : 'Practice complete';
  content.innerHTML = `<h2 id="quiz-title" tabindex="-1">${score.correct} / ${score.count} correct</h2>
    ${questions.map((question,index) => `<div class="result-item"><strong>${answers[index].correct ? '✓' : '×'} ${question.lesson?.topic || subjects[question.topic].name}</strong><p>${question.prompt}</p><p>Your answer: ${question.options[answers[index].choice]} · Correct answer: ${question.answer}</p><p>${question.explanation}</p>${question.lesson ? '<a class="text-link" href="library.html#'+question.lesson.id+'">Review lesson</a>' : ''}</div>`).join('')}
    <button id="done" class="primary">Done</button>`;
  byId('quiz-title').focus();
  byId('done').addEventListener('click', () => dialog.close());
}

byId('daily-button').addEventListener('click', () => openQuiz());
byId('topics-grid').addEventListener('click', event => {
  const button = event.target.closest('[data-topic]');
  if (button) openQuiz(Number(button.dataset.topic));
});
byId('daily-history').onchange=event=>{if(event.target.value) openQuiz(undefined,Number(event.target.value));};
byId('close').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', drawDashboard);
window.addEventListener('storage', event => {
  if ((event.key === storeKey || event.key?.startsWith(progressStore.key('fieldwork.learn.v1.'))) && !dialog.open) {
    state = readState();
    drawDashboard();
  }
});
setInterval(() => { if (!dialog.open && today() !== renderedDay) drawDashboard(); }, 15000);
drawDashboard();

const linkedTopic=new URLSearchParams(location.search).get('practice');
if(linkedTopic!==null && /^[0-6]$/.test(linkedTopic)) openQuiz(Number(linkedTopic));
