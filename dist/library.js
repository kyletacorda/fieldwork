const view = document.getElementById('library-view');
const paths = [...new Set(lessons.map(item => item.path))];
const filters = {query:'', path:'All paths', saved:false};
const sourceLabel = source => source.file + ' · ' + (source.pages[0] === source.pages[1] ? 'p. ' + source.pages[0] : 'pp. ' + source.pages.join('–'));
const linkedLesson = id => `<a class="text-link" href="#${id}">${lessonById(id).title}</a>`;

function showShelf() {
  document.title = 'Review library · Fieldwork';
  view.innerHTML = `<div class="intro"><div class="eyebrow">Fieldwork / Library</div><h1>Review library</h1><p>Follow a learning path, or look up a concept before your next problem.</p></div>
    <div class="library-filter"><label>Find a lesson<input id="find" type="search" placeholder="Search pressure, void ratio, shear…"></label><label>Learning path<select id="path"><option>All paths</option>${paths.map(p => '<option>'+p+'</option>').join('')}</select></label><label class="toggle"><input type="checkbox" id="saved"> Saved only</label></div>
    <div id="shelf" aria-live="polite"></div>`;
  const find = document.getElementById('find');
  const path = document.getElementById('path');
  const saved = document.getElementById('saved');
  find.value = filters.query; path.value = filters.path; saved.checked = filters.saved;
  function filterShelf() {
    Object.assign(filters,{query:find.value, path:path.value, saved:saved.checked});
    const matches = lessons.filter(item => (path.value === 'All paths' || item.path === path.value) &&
      (!saved.checked || learner.get('saved.'+item.id)) && [item.id.replaceAll('-',' '),item.title,item.subject,item.topic,item.hook,item.explanation,item.variables,item.formula].join(' ').toLowerCase().includes(find.value.trim().toLowerCase()));
    document.getElementById('shelf').innerHTML = paths.map(name => {
      const items = matches.filter(item => item.path === name);
      if (!items.length) return '';
      const row = item => `<a href="#${item.id}" class="lesson-row"><div><small>${item.topic}</small><h3>${item.title}</h3><p>${item.hook}</p></div><span class="row-status">${learner.get('read.'+item.id) ? '✓ Reviewed' : 'Read lesson'}</span></a>`;
      const preview = filters.path === 'All paths' && !filters.query.trim() && !filters.saved && items.length > 4;
      const rows = preview ? items.slice(0,3).map(row).join('') + `<details class="more-lessons"><summary>View ${items.length-3} more lessons in ${name}</summary>${items.slice(3).map(row).join('')}</details>` : items.map(row).join('');
      return `<section class="shelf-section"><div class="section-heading"><h2>${name}</h2><span>${items.length} lessons</span></div><div class="lesson-list">${rows}</div></section>`;
    }).join('') || '<p class="empty">No matching lessons. Try a broader search or change the filters.</p>';
  }
  find.oninput = filterShelf; path.onchange = filterShelf; saved.onchange = filterShelf;
  filterShelf();
}

function renderModel(item) {
  if (item.id === 'pressure-head') return `<section class="model"><h3>Move the pressure tap</h3><p>The tank is open to air. Move the tap down while the water surface stays fixed.</p><div class="tank" aria-hidden="true"><span id="tap"></span></div><label for="depth">Depth below the surface</label><input id="depth" type="range" min="0" max="5" step="0.1" value="2.5"><output id="reading" for="depth"></output></section>`;
  if (item.id === 'soil-phases') return '<figure class="phase-model"><figcaption>Volume of the example specimen (cm³)</figcaption><div class="phase-stack"><span>Solids · 60</span><span>Water · 30</span><span>Air · 10</span></div><p>Water and air together occupy 40 cm³ of the 100 cm³ specimen.</p></figure>';
  return '';
}
function bindModel() {
  const depth = document.getElementById('depth');
  if (!depth) return;
  function update() {
    document.getElementById('tap').style.top = 100 * depth.value / 5 + '%';
    document.getElementById('reading').textContent = Number(depth.value).toFixed(1) + ' m × 9.81 kN/m³ = ' + (depth.value * 9.81).toFixed(3) + ' kPa gauge';
  }
  depth.oninput = update; update();
}
function renderLesson(item) {
  learner.put('last',item.id);
  document.title = item.title + ' · Fieldwork';
  const next = lessons.filter(other => other.prerequisites.includes(item.id));
  view.innerHTML = `<div class="lesson-head"><a class="text-link" href="#">Review library</a><div class="eyebrow">${item.subject} / ${item.topic}</div><h1>${item.title}</h1><p>${item.hook}</p></div>
    <div class="reading-layout"><article class="reading">
    <h2>The idea</h2><p>${item.explanation}</p>
    <div class="equations"><div class="eyebrow">Formula pair</div><strong>${item.formula}</strong><strong>${item.relatedFormula}</strong><p>${item.variables}</p></div>
    <h2>When to use it</h2><p>${item.application}</p>${renderModel(item)}<div id="lesson-model"></div>
    <h2>Work through a case</h2><p>${item.scenario}</p><ol class="steps">${item.steps.map(step => '<li>'+step+'</li>').join('')}</ol>
    ${item.extension ? `<details><summary>${item.extension.title}</summary><ol class="steps">${item.extension.steps.map(step=>'<li>'+step+'</li>').join('')}</ol><p>${item.extension.source}</p></details>` : ''}
    <div class="margin-note"><h3>Watch for this</h3><p>${item.pitfall}</p></div>
    <h2>Takeaway</h2><p>${item.summary}</p><button id="mark-read" class="secondary">Mark reviewed</button>
    <section id="check" class="check" aria-label="Lesson quiz"></section>
    </article><aside class="reference"><button id="bookmark" class="secondary">Save lesson</button>
    ${item.prerequisites.length ? '<h3>Builds on</h3>'+item.prerequisites.map(linkedLesson).join('') : ''}
    ${next.length ? '<h3>Leads to</h3>'+next.map(other=>linkedLesson(other.id)).join('') : ''}
    <h3>Formula reference</h3><a class="text-link" href="formulas.html#${item.id}">Explore this relationship</a><h3>Source pages</h3>${item.sources.map(s=>'<p>'+sourceLabel(s)+'</p>').join('')}
    </aside></div>`;
  const saved = document.getElementById('bookmark');
  const read = document.getElementById('mark-read');
  function sync() {
    const isSaved = Boolean(learner.get('saved.'+item.id));
    saved.textContent = isSaved ? 'Remove bookmark' : 'Save lesson';
    saved.setAttribute('aria-pressed',String(isSaved));
    read.disabled = Boolean(learner.get('read.'+item.id));
    read.textContent = read.disabled ? '✓ Lesson reviewed' : 'Mark reviewed';
  }
  saved.onclick = () => {learner.put('saved.'+item.id,!learner.get('saved.'+item.id));sync();};
  read.onclick = () => {learner.put('read.'+item.id,{day:phDay()});sync();};
  sync(); bindModel(); drawFormulaModel(document.getElementById('lesson-model'),item.id); drawCheck(item);
}
function drawCheck(item) {
  const box = document.getElementById('check');
  const key = 'check.'+item.id;
  const answers = learner.get(key,[]);
  const index = answers.length;
  if (index >= item.checks.length) {
    box.innerHTML = `<div class="eyebrow">Knowledge check complete</div><h2>${answers.filter(a=>a.correct).length} / ${answers.length} correct</h2>${item.checks.map((q,i)=>`<details><summary>${answers[i].correct ? 'Correct' : 'Review'} · ${q.prompt}</summary><p>Your choice: ${q.options[answers[i].choice]}<br>Answer: ${q.answer}</p><p>${q.explanation}</p></details>`).join('')}<button class="secondary" id="retry">Practice again</button>`;
    document.getElementById('retry').onclick = () => {learner.put(key,[]); drawCheck(item);};
    return;
  }
  const q = item.checks[index];
  box.innerHTML = `<div class="eyebrow">${item.id === 'pipe-losses' ? 'Mixed pipeline quiz' : 'Knowledge check'} · ${index+1} of ${item.checks.length}</div><h3 tabindex="-1">${q.prompt}</h3>
    <form class="choices"><fieldset><legend class="sr">Choose an answer</legend>${q.options.map((value,i)=>`<label><input type="radio" name="answer" value="${i}" required> ${value}</label>`).join('')}</fieldset>${confidencePicker}<button class="primary">Check answer</button></form><div id="answer-detail" aria-live="polite"></div>`;
  box.querySelector('form').onsubmit = event => {
    event.preventDefault();
    const current = learner.get(key,[]);
    if (current.length !== index) { drawCheck(item); return; }
    const choice = Number(new FormData(event.target).get('answer'));
    const result = submitCheck(item,index,choice,new FormData(event.target).get('confidence'));
    learner.put(key,[...answers,result]);
    box.querySelector('fieldset').disabled = true;
    box.querySelector('form button').disabled = true;
    const detail = document.getElementById('answer-detail');
    detail.innerHTML = `<strong>${result.correct ? 'Correct' : 'Answer: '+q.answer}</strong><p>${q.explanation}</p><button class="secondary" id="next-check">${index+1 === item.checks.length ? 'See results' : 'Next question'}</button>`;
    document.getElementById('next-check').onclick = () => {drawCheck(item);box.querySelector('h3,button')?.focus();};
    document.getElementById('next-check').focus();
  };
}
function route() {
  const id = location.hash.slice(1);
  const item = lessonById(id);
  if (item) renderLesson(item);
  else if (id) view.innerHTML = '<div class="intro"><h1>Lesson unavailable</h1><a class="text-link" href="#">Return to the review library</a></div>';
  else showShelf();
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  const main = document.getElementById('library-main');
  main.tabIndex = -1;
  main.focus();
});
route();
