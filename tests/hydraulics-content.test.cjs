const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname,'../dist',file+'.js'),'utf8');
const context=vm.createContext({lessons:[]});
vm.runInContext(read('hydraulic-lessons'),context);
const byId=new Map(context.lessons.map(item=>[item.id,item]));
test('hydraulic worked cases satisfy the governing balances',()=>{
  const cases=[
    ['flow-regime',64*.0001/(1*.05),3],
    ['siphon',-9810*(3+.4+.2)/1000,3],
    ['machine-head',1000*9.81*.05*(10+2)/(.75*1000),3],
    ['conduit-resistance',4*(.3*.2)/(2*(.3+.2)),2],
    ['pipe-networks',100*(.30/(1+Math.sqrt(100/400)))**2,0],
    ['open-channel',2*(2/4)**(2/3)*Math.sqrt(.0016)/.02,3],
    ['channel-sections',8/(Math.sqrt(16)+2*Math.sqrt(4)),0]
  ];
  assert.equal(byId.size,cases.length);
  for (const [id,expected,digits] of cases){
    assert.ok(byId.get(id).steps.join(' ').replaceAll('−','-').includes(expected.toFixed(digits)),id);
  }
});
test('quantitative hydraulics checks and diagram readouts',()=>{
  for(const [id,index,expected,digits] of [
    ['flow-regime',1,64/800,3],['siphon',1,98-25,0],['machine-head',0,50*.8,0],
    ['conduit-resistance',0,.4/4,2],['pipe-networks',0,2+1+4,0],['pipe-networks',1,3,0],['pipe-networks',2,12-9,0],
    ['open-channel',1,9810*.5*.002,2],['channel-sections',0,6+2*1.5,0]
  ]) assert.equal(parseFloat(byId.get(id).checks[index].answer),Number(expected.toFixed(digits)),id);
  vm.runInContext(read('models'),context);
  for (const [id,value,reading] of [
    ['channel-sections',2,'8.00 m'],['pipe-networks',400,'0.100 m³/s'],['effective-stress',40,'60 kPa'],
    ['gate-load',3,'88.29 kN'],['floating-draft',196.2,'1.000 m'],['seepage-gradient',1,'0.00 kPa'],['wall-movement',30,'30.0 kPa']
  ]){
    const model=vm.runInContext('formulaModels',context)[id];
    assert.ok(model.compute(value).text.includes(reading),id);
    for(const x of [model.min,model.max,model.start]) assert.doesNotMatch(JSON.stringify(model.compute(x)),/NaN|Infinity/);
  }
});

