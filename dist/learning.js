/* Learner records use separate keys so unrelated browser tabs can save independently. */
const learner = (() => {
  const prefix = progressStore.key('fieldwork.learn.v1.');
  const memory = new Map();
  let offline = false;
  function get(key, fallback = null) {
    try {
      const value = offline ? memory.get(key) : localStorage.getItem(prefix + key);
      if (value == null) return fallback;
      memory.set(key, value);
      return JSON.parse(value);
    } catch { return fallback; }
  }
  function put(key, value) {
    const raw = JSON.stringify(value);
    memory.set(key, raw);
    try { localStorage.setItem(prefix + key, raw); progressStore.changed(); }
    catch {
      offline = true;
      const notice = document.querySelector('[data-storage-notice]');
      if (notice) notice.textContent = 'Browser storage is unavailable. Progress will last for this page visit.';
    }
  }
  return {get, put};
})();

function phDay(time = Date.now()) {
  // Philippine Standard Time is UTC+8 year-round.
  return Math.floor((time + 8 * 3600000) / 86400000);
}
function mockHistory(now=Date.now()){
  return learner.get('mockRuns',[]).map(run=>run.closed===null && now>=run.end ? {...run,closed:run.end} : run);
}
function lessonById(id) { return lessons.find(lesson => lesson.id === id); }
function lessonEvidence(lesson) {
  return lesson.checks.map(q => learner.get('first.' + q.id)).filter(Boolean);
}
function learningSummary() {
  const reviewed = lessons.filter(item => learner.get('read.' + item.id));
  const first = lessons.flatMap(lessonEvidence);
  const weak = lessons.find(item => item.checks.some(q => learner.get('latest.' + q.id)?.correct === false));
  const next = lessons.find(item => !reviewed.includes(item) && item.prerequisites.every(id => learner.get('read.' + id)));
  return { reviewed, first, weak, next };
}
function submitCheck(lesson, index, choice,confidence='neutral') {
  const q = lesson.checks[index];
  if (!Number.isInteger(choice) || choice < 0 || choice >= q.options.length) throw new Error('Choose an available answer.');
  const answer = {choice, correct:q.options[choice] === q.answer, day:phDay(),confidence};
  recordAttempt(catalog.get(q.id),answer);
  return answer;
}
function studyDays(legacy) {
  const days = new Map();
  function add(day, kind) {
    if (!Number.isInteger(day)) return;
    const row = days.get(day) || {lessons:0, questions:0, daily:0,reviews:0};
    row[kind]++;
    days.set(day,row);
  }
  Object.keys(legacy.daily).forEach(day => add(Number(day),'daily'));
  Object.values(legacy.first).forEach(answer => add(answer.day,'questions'));
  for (const item of lessons) {
    add(learner.get('read.' + item.id)?.day,'lessons');
    lessonEvidence(item).forEach(answer => add(answer.day,'questions'));
  }
  for(const date of learner.get('reviewDates',[])) add(date,'reviews');
  for(const run of mockHistory()) if(run.closed!==null){
    const date=phDay(run.closed);
    const row=days.get(date)||{lessons:0,questions:0,daily:0,reviews:0};
    row.mocks=(row.mocks||0)+1;
    days.set(date,row);
  }
  return days;
}
function streaks(days, day) {
  const dates = Array.from(days.keys()).sort((a,b) => a-b);
  let longest = 0, run = 0, previous;
  for (const date of dates) {
    run = previous === date - 1 ? run + 1 : 1;
    longest = Math.max(longest,run);
    previous = date;
  }
  return {current: previous === day || previous === day - 1 ? run : 0, longest};
}
function drawReadingOverview() {
  const {reviewed, first, weak, next} = learningSummary();
  const last = lessonById(learner.get('last'));
  const item = weak || (last && !reviewed.includes(last) ? last : next) || lessons[0];
  const target = document.getElementById('study-next');
  target.innerHTML = `<div class="eyebrow">${weak ? 'Revisit a missed concept' : item === last ? 'Continue reading' : 'Your next lesson'}</div><h2>${item.title}</h2><p>${item.hook}</p><a class="primary" href="library.html#${item.id}">${weak ? 'Revisit lesson' : 'Open lesson'}</a>`;
  document.getElementById('read-count').textContent = reviewed.length + ' / ' + lessons.length;
  document.getElementById('read-progress').value = reviewed.length;
  document.getElementById('read-progress').max = lessons.length;
  return first;
}
function applyTheme(choice) {
  document.documentElement.dataset.theme = choice;
  const button = document.querySelector('[data-theme-switch]');
  if (button) {
    button.textContent = choice === 'dark' ? 'Light theme' : 'Dark theme';
    button.onclick = () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      learner.put('theme',next);
      applyTheme(next);
    };
  }
}
applyTheme(learner.get('theme',matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
