const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../dist/soil-lessons.js'), 'utf8');
const batch = vm.runInNewContext('const lessons = [];\n' + source + '\nlessons');
const byId = new Map(batch.map(item => [item.id, item]));

test('soil cases agree with independent physical balances', () => {
  const givens = [
    ['soil-water-content', 100 * (500 / 425 - 1), '17.65'],
    ['pycnometer', 81 / (81 - (701 - 650)), '2.70'],
    ['soil-gradation', (.45 / .15) * (.45 / 1.20), '1.125'],
    ['atterberg', (36 - 24) / (54 - 24), '0.40'],
    ['soil-texture', 100 * 36 / (100 - 20), '45'],
    ['uscs', .73 * (56 - 20), '26.28'],
    ['aashto', (60 - 35) * (.2 + .005 * (50 - 40)) + .01 * (60 - 15) * (25 - 10), '13.00'],
    ['compaction', (800 * .95 * 2) / 1.6, '950'],
    ['permeability-lab', Math.log(.80 / .40) * .15 * .02 / 120, '0.00001733'],
    ['layered-flow', 2 / (1 / .0001 + 1 / .0009), '0.00018'],
    ['well-test', .01 * Math.log(20 / 10) / (2 * Math.PI * 5), '0.000221'],
    ['seepage-gradient', 9.81 * (((2.65 - 1) / (1 + .65)) - .40) * 2, '11.772'],
    ['triaxial', 160 + (120 / 2) - 40, '180']
  ];
  assert.equal(batch.length, givens.length);
  for (const [id, value, published] of givens) {
    const precision = (published.split('.')[1] || '').length;
    assert.equal(value.toFixed(precision), published, id);
    assert.ok(byId.get(id).steps.join(' ').includes(published), id);
  }
});

test('soil quiz keys distinguish numerical cases and material behavior', () => {
  const expected = [
    ['soil-water-content', 1.98/1.10], ['pycnometer', 52/20],
    ['soil-gradation', .72/.12], ['atterberg', (53-28)/(48-28)],
    ['soil-texture', 30/150*100], ['uscs', .73*(40-20), 1],
    ['aashto', (55-35)*.25+.01*(55-15)*(20-10), 1],
    ['compaction', 100*(.90-.60)/(.90-.50)], ['permeability-lab', .00060/(100*.020*.50)],
    ['permeability-lab', .001/.25, 1], ['layered-flow', (3*.002+.006)/4],
    ['well-test', 12-3], ['seepage-gradient', 8.829/9.81], ['triaxial', 90+80-30]
  ];
  for (const [id, value, index = 0] of expected) {
    const key = byId.get(id).checks[index].answer;
    assert.ok(Math.abs(Number.parseFloat(key)-value)<1e-9, id+' / '+key);
  }
  assert.equal(byId.get('aashto').checks[0].answer,'A-7-5');
  assert.equal(byId.get('uscs').checks[0].answer,'SW');
  assert.ok(byId.get('soil-texture').steps.at(-1).includes('loam'));
});
