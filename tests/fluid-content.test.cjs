const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const context = vm.createContext({ lessons: [] });
vm.runInContext(fs.readFileSync(path.join(__dirname, '../dist/fluid-lessons.js'), 'utf8'), context);
const units = new Map(context.lessons.map(lesson => [lesson.id, lesson]));

test('fluid mechanics worked examples agree with independent calculations', () => {
  // [lesson ID, independent calculation, displayed result, decimal places]
  const fixtures = [
    ['fluid-compression', 3 / (1 - 1.996 / 2) / 1000, '1.50', 2],
    ['gas-density', (72.2 + 100) * 1000 / (287 * 300), '2.00', 2],
    ['viscous-shear', .2 * .4 * .3 / .002, '12', 0],
    ['capillary-rise', .060 * Math.PI * .003 / (10000 * Math.PI * (.003/2)**2) * 1000, '8', 0],
    ['inclined-gate', 9.81 * 1.5 * (1 * 2**2/2 + Math.sin(Math.PI/6) * 2**3/3), '49.05', 2],
    ['layered-gate', 8 / 2 + 8 + 10 / 2, '17', 0],
    ['curved-gate', 10 * Math.hypot(1.5 * 3, 2), '49.24', 2],
    ['buoyancy', 5 - 9.81 * .2, '3.038', 3],
    ['floating-draft', 235.44 / (8 * 3 * 9.81), '1.00', 2],
    ['metacentric-height', 1 / 2 + 3**2 / (12 * 1) - .90, '0.35', 2],
    ['dam-equilibrium', 300 * 2 / (60 * 2.5 + 80 * 1.5), '2.22', 2],
    ['base-contact', 360 / 6 + (360 * 3 - 900) / (6**2 / 6), '90', 0]
  ];
  assert.equal(fixtures.length, units.size);
  for (const [id, value, shown, digits] of fixtures) {
    assert.equal(value.toFixed(digits), shown, id);
    assert.ok(units.get(id).steps.join(' ').includes(shown), id);
  }
});

test('fluid mechanics numerical quiz keys match recalculation', () => {
  const keys = {
    'fluid-compression-1': 100 * 4/2000,
    'gas-density-1': 98 - 20,
    'viscous-shear-2': .18 / 900,
    'capillary-rise-2': 8 * .030 / .020,
    'inclined-gate-1': 9.81 * 2 * 4,
    'layered-gate-1': 2 * 1 * (4 + 10)/2,
    'curved-gate-1': 1.5 * 9.81,
    'buoyancy-1': 5 - 3,
    'floating-draft-1': 19.62 / (9.81 * 20),
    'metacentric-height-1': .25 - .08,
    'dam-equilibrium-1': .4 * 180 / 60,
    'base-contact-1': 2 * 120 / (3 * 1)
  };
  const checks = new Map(context.lessons.flatMap(lesson => lesson.checks.map(q => [q.id,q])));
  for (const [id, result] of Object.entries(keys)) {
    const q = checks.get(id);
    assert.ok(Math.abs(parseFloat(q.answer) - result) < 1e-9, id);
    assert.ok(q.options.includes(q.answer), id);
  }
  for (const q of checks.values()) {
    assert.equal(q.options.filter(option => option === q.answer).length, 1, q.id);
    assert.equal(new Set(q.options).size, q.options.length, q.id);
  }
});

test('capillary source discrepancy resolves to the printed millimetre value', () => {
  const rise = 4 * .0742 / (9810 * .009);
  assert.equal((rise * 1000).toFixed(3), '3.362');
  assert.equal((24 - rise * 1000).toFixed(3), '20.638');
});

