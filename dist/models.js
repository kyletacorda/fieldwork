// Each diagram uses the same assumptions and units as its lesson.
const formulaModels = {
  'floating-draft': {
    label:'Barge weight including cargo',unit:'kN',min:40,max:240,step:5,start:160,
    description:'Load a rectangular barge with a 20 m² waterplane and a 1.5 m hull depth in fresh water. The blue line is the water surface.',
    compute(weight){
      const draft=weight/(9.81*20), top=80-(1.5-draft)*48;
      return {drawing:`<rect x="0" y="80" width="320" height="75" fill="#a2d3d6"/><rect x="64" y="${top}" width="192" height="72" fill="#ba9672" stroke="#4f4138" stroke-width="3"/><path d="M0 80h320" stroke="#266f79" stroke-width="3"/>`,
        text:`Draft ${draft.toFixed(3)} m · Freeboard ${(1.5-draft).toFixed(3)} m · Displaced volume ${(20*draft).toFixed(2)} m³`};
    }
  },
  'wall-movement': {
    label:'Effective friction angle',unit:'degrees',min:15,max:40,step:1,start:30,
    description:'Compare active (green) and at-rest (outline) effective lateral pressure for a smooth wall with level, dry, normally consolidated sand. Base vertical stress is 90 kPa. Both triangles use the same pressure scale.',
    compute(angle){
      const sine=Math.sin(angle*Math.PI/180), active=(1-sine)/(1+sine), rest=1-sine;
      return {drawing:`<path d="M70 15v120h${rest*240}Z" fill="none" stroke="#956c43" stroke-width="3"/><path d="M70 15v120h${active*240}Z" fill="#82c5c4" stroke="#215553" stroke-width="2"/>`,
        text:`Active base pressure ${(90*active).toFixed(1)} kPa · At-rest estimate ${(90*rest).toFixed(1)} kPa`};
    }
  },
  'seepage-gradient': {
    label:'Upward hydraulic gradient',unit:'',min:0,max:1,step:.05,start:.5,
    description:'A saturated sand column is 2 m deep, with submerged unit weight 9.81 kN/m³. Increase upward seepage toward its critical gradient of 1. Blue indicates the stress reduction and brown the remaining effective stress.',
    compute(i){
      return {drawing:`<rect x="20" y="54" width="${280*i}" height="45" fill="#408b93"/><rect x="${20+280*i}" y="54" width="${280*(1-i)}" height="45" fill="#956c43"/>`,
        text:`Seepage reduction ${(19.62*i).toFixed(2)} kPa · Effective stress at base ${(19.62*(1-i)).toFixed(2)} kPa`};
    }
  },
  'channel-sections': {
    label:'Flow depth', unit:'m', min:1, max:4, step:.1, start:2,
    description:'Keep the flow area at 8 m². Change the depth and watch the bed width and wetted perimeter.',
    compute(y){
      const b=8/y, perimeter=b+2*y;
      const left=160-b*14, bottom=142, top=bottom-y*28;
      return {drawing:`<path d="M${left} ${top}v${y*28}h${b*28}v${-y*28}" fill="#82c5c4" stroke="#215553" stroke-width="3"/><path d="M${left} ${top}h${b*28}" stroke="#478880" stroke-dasharray="5 3"/>`,
        text:`Width ${b.toFixed(2)} m · Wetted perimeter ${perimeter.toFixed(2)} m · Hydraulic radius ${(8/perimeter).toFixed(3)} m`};
    }
  },
  'gate-load': {
    label:'Submerged height',unit:'m',min:1,max:5,step:.1,start:3,
    description:'A 2 m wide vertical gate starts at the free surface. The triangle shows how gauge pressure increases with depth.',
    compute(h){
      const y=h*24, width=h*30;
      return {drawing:`<path d="M86 18v${y}h${width}Z" fill="#82c5c4" stroke="#215553" stroke-width="2"/><path d="M75 ${18+2*y/3}h${2*width/3+11}" stroke="#a85b22" stroke-width="3"/>`,
        text:`Resultant ${(9.81*h*h).toFixed(2)} kN · Line of action ${(2*h/3).toFixed(2)} m below the surface (horizontal marker)`};
    }
  },
  'effective-stress': {
    label:'Pore pressure',unit:'kPa',min:0,max:100,step:5,start:40,
    description:'Hold total vertical stress at 100 kPa. The two segments show the shares carried by pore water and grain contacts.',
    compute(u){
      return {drawing:`<rect x="20" y="52" width="${2.8*u}" height="48" fill="#408b93"/><rect x="${20+2.8*u}" y="52" width="${2.8*(100-u)}" height="48" fill="#956c43"/>`,
        text:`Water ${u} kPa · Grain contacts ${100-u} kPa · Total 100 kPa`};
    }
  },
  'pipe-networks': {
    label:'Resistance of branch B',unit:'s²/m⁵',min:100,max:900,step:25,start:400,
    description:'Supply 0.30 m³/s through two parallel branches. A has resistance 100 s²/m⁵. Line thickness represents branch discharge.',
    compute(r){
      const ratio=Math.sqrt(r/100), b=.3/(1+ratio), a=.3-b;
      return {drawing:`<g fill="none" stroke-linejoin="round"><path d="M30 74H80L115 38H205L240 74H290" stroke="#287875" stroke-width="${a*50}"/><path d="M80 74L115 112H205L240 74" stroke="#a06935" stroke-width="${b*50}"/></g>`,
        text:`Upper branch A ${a.toFixed(3)} m³/s · Lower branch B ${b.toFixed(3)} m³/s · Common head drop ${(100*a*a).toFixed(2)} m`};
    }
  }
};
function drawFormulaModel(container,id) {
  const model=formulaModels[id];
  if (!model) return;
  container.innerHTML=`<section class="model"><h3>Explore the relationship</h3><p>${model.description}</p><svg class="model-plot" aria-hidden="true" viewBox="0 0 320 155"></svg><label>${model.label} <b class="control-value"></b><input type="range" min="${model.min}" max="${model.max}" step="${model.step}" value="${model.start}"></label><output></output></section>`;
  const slider=container.querySelector('input');
  function update(){
    const result=model.compute(Number(slider.value));
    container.querySelector('svg').innerHTML=result.drawing;
    container.querySelector('.control-value').textContent=slider.value+' '+model.unit;
    container.querySelector('output').textContent=result.text;
  }
  slider.oninput=update;
  update();
}
