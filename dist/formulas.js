const formulaView=document.getElementById('formula-view');
const formulaFind=document.getElementById('formula-find');
const pathSelect=document.getElementById('formula-path');
const paths=[...new Set(lessons.map(item=>item.path))];
for (const path of paths) pathSelect.add(new Option(path,path));
let deck=[];
let revealed=false;
let activeMode='explore';
let activeId='channel-sections';
const refs=item=>item.sources.map(source=>source.file+' · pp. '+[...new Set(source.pages)].join('–')).join(' / ');
function matches() {
  const query=formulaFind.value.trim().toLowerCase();
  return lessons.filter(item=>(!pathSelect.value || item.path===pathSelect.value) &&
    [item.id.replaceAll('-',' '),item.title,item.topic,item.subject,item.formula,item.relatedFormula,item.application,item.variables].join(' ').toLowerCase().includes(query));
}
function startDeck(items) {
  deck=items.slice();
  revealed=false;
}
function showRecall(){
  const item=deck[0];
  if (!item){
    formulaView.innerHTML='<section class="atlas-page"><h2>Recall round complete</h2><p>You recalled each relationship in this selection.</p><button class="secondary" id="again">Start another round</button></section>';
    document.getElementById('again').onclick=()=>{startDeck(matches());showRecall();};
    return;
  }
  formulaView.innerHTML=`<section class="atlas-page"><div class="eyebrow">Recall · ${deck.length} remaining</div><h2>${item.topic}</h2><p>${item.hook}</p><p>Write the governing relationship and name the units before revealing it.</p>
    ${revealed ? `<div class="equations"><strong>${item.formula}</strong><strong>${item.relatedFormula}</strong><p>${item.variables}</p></div><p>${item.pitfall}</p><div class="formula-actions"><button class="secondary" id="repeat">Try again later</button><button class="primary" id="recalled">Recalled</button></div>` : '<button class="primary" id="reveal">Reveal formula</button>'}</section>`;
  if (!revealed) document.getElementById('reveal').onclick=()=>{revealed=true;showRecall();document.getElementById('recalled').focus();};
  else {
    function advance(repeat){
      const card=deck.shift();
      gradeFormula(card,repeat?'again':'good');recordReviewDate();
      if(repeat) deck.push(card);
      revealed=false;showRecall();
      formulaView.querySelector('button')?.focus();
    }
    document.getElementById('repeat').onclick=()=>advance(true);
    document.getElementById('recalled').onclick=()=>advance(false);
  }
}
function showSheet(items) {
  formulaView.innerHTML='<div class="sheet-heading"><h2>Formula cheat sheet</h2><button id="print-sheet" class="secondary">Print this selection</button></div>'+paths.map(path=>{
    const rows=items.filter(item=>item.path===path);
    if (!rows.length) return '';
    return `<section class="sheet-group"><h3>${path}</h3>${rows.map(item=>`<article><h4>${item.title}</h4><div class="math-line">${item.formula} <span>·</span> ${item.relatedFormula}</div><p>${item.application}</p><small>${refs(item)}</small></article>`).join('')}</section>`;
  }).join('');
  document.getElementById('print-sheet').onclick=()=>window.print();
}
function showDetail(items) {
  const item=items.find(item=>item.id===activeId) || items[0];
  activeId=item.id;
  formulaView.innerHTML=`<section class="atlas-page"><label class="formula-picker">Choose a relationship<select id="formula-picker"></select></label>
    <div class="eyebrow">${item.path} / ${item.topic}</div><h2>${item.title}</h2><p>${item.hook}</p>
    <div class="equations"><strong>${item.formula}</strong><strong>${item.relatedFormula}</strong><p>${item.variables}</p></div>
    <div class="formula-columns"><div><h3>Apply it</h3><p>${item.application}</p></div><div><h3>Check the assumptions</h3><p>${item.pitfall}</p></div></div>
    <div id="experiment"></div><details><summary>Worked calculation</summary><p>${item.scenario}</p><ol class="steps">${item.steps.map(s=>'<li>'+s+'</li>').join('')}</ol></details>
    <p class="formula-source">${refs(item)}</p><a class="text-link" href="library.html#${item.id}">Read lesson and try its questions</a><div><button class="secondary" id="pin-formula" aria-pressed="${Boolean(learner.get('pin.'+item.id))}">Priority for final revision</button></div></section>`;
  const pin=document.getElementById('pin-formula');
  pin.onclick=()=>{
    const selected=pin.getAttribute('aria-pressed')!=='true';
    learner.put('pin.'+item.id,selected);
    pin.setAttribute('aria-pressed',String(selected));
  };
  const select=document.getElementById('formula-picker');
  for (const path of paths){
    const group=document.createElement('optgroup');
    group.label=path;
    items.filter(l=>l.path===path).forEach(l=>group.append(new Option(l.title,l.id)));
    if(group.children.length) select.append(group);
  }
  select.value=item.id;
  select.onchange=()=>{activeId=select.value;history.replaceState(null,'','#'+activeId);draw();document.getElementById('formula-picker').focus();};
  drawFormulaModel(document.getElementById('experiment'),item.id);
}
function draw(){
  document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===activeMode)));
  const items=matches();
  if(!items.length){formulaView.innerHTML='<p class="empty" role="status">No matching formulas. Change the learning path or search term.</p>';return;}
  if(activeMode==='sheet') showSheet(items);
  else if(activeMode==='recall') showRecall();
  else showDetail(items);
}
function routeFormula() {
  const hash=location.hash.slice(1);
  activeMode=['sheet','recall'].includes(hash)?hash:'explore';
  if(lessonById(hash)) activeId=hash;
  if(activeMode==='recall') startDeck(matches());
  draw();
}
function changeFilters(){startDeck(matches());draw();}
formulaFind.oninput=changeFilters;
pathSelect.onchange=changeFilters;
for(const b of document.querySelectorAll('[data-mode]')) b.onclick=()=>{
  location.hash=b.dataset.mode==='explore'?activeId:b.dataset.mode;
};
window.addEventListener('hashchange',routeFormula);
routeFormula();

