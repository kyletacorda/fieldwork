// Run the same catalog and import checks as the study desk. Only bundled project
// scripts are evaluated; the submitted document is passed as plain JSON data.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
let validate;
module.exports = function validateRecords(records) {
  if (!validate) {
    const context = vm.createContext({window:{addEventListener(){}},localStorage:{getItem:()=>null}});
    for (const name of ['lessons','hydraulic-lessons','fluid-lessons','soil-lessons','foundation-lessons','questions','retention','exams','revision','transfer']) {
      const file = path.join(__dirname,'../dist',name+'.js');
      vm.runInContext(fs.readFileSync(file,'utf8'),context,{filename:name+'.js'});
    }
    validate = vm.runInContext(`function lessonById(id){return lessons.find(l=>l.id===id);}
      records=>progressStore.validate({format:'fieldwork-progress',version:1,exportedAt:'2027-01-01',records})`,context);
  }
  validate(records);
};
