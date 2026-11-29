const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const records = [];
vm.runInNewContext(
  fs.readFileSync(path.join(__dirname, '../dist/foundation-lessons.js'), 'utf8'),
  { lessons: records }
);
const byId = new Map(records.map(item => [item.id, item]));
const active = (1 - Math.sin(Math.PI / 6)) / (1 + Math.sin(Math.PI / 6));

test('foundation worked cases and answer keys reproduce independent calculations', () => {
  const primary = 3000 / (1 + 0.8) * (0.06 * Math.log10(150 / 100) + 0.30 * Math.log10(225 / 150));
  const wetThrust = 0.5 * active * 18 * 4 ** 2 - 0.5 * active * (18 - 10) * 2 ** 2 + 0.5 * 10 * 2 ** 2;
  // The second field is the independent result at published precision.
  const cases = [
    ['wall-movement', (90 * active).toFixed(0) + ' kPa', null, (50 / active).toFixed(0) + ' kPa'],
    ['wall-thrust', ((27 + 12 * 1.5) / 39).toFixed(3) + ' m', null, ((20 + 10 * 2.5) / 30).toFixed(2) + ' m'],
    ['wet-backfill', wetThrust.toFixed(2) + ' kN/m', (3 * 9.81).toFixed(2) + ' kPa', (60 * 0.4 + 10) + ' kPa'],
    ['nonlevel-walls', (2 * 6 / (20 * Math.sqrt(0.36))).toFixed(2) + ' m', (100 * Math.cos(20 * Math.PI / 180)).toFixed(2) + ' kN/m'],
    ['bearing-factors', (18 * 22.46 + 0.5 * 18 * 2 * 19.13).toFixed(2) + ' kPa', (420 - 30) + ' kPa', (8.31 * 10).toFixed(1) + ' kPa'],
    ['footing-water', ((18 * 0.5 + (20 - 10) * 1.5) / 2) + ' kN/m³', (18 + 10) + ' kPa'],
    ['footing-width', (260 / (30 + (330 - 30) / 3)).toFixed(2) + ' m', (330 / 3) + ' kPa', (600 / 150) + ' m²'],
    ['stress-spread', (600 / ((2 + 2) * (3 + 2))) + ' kPa', (720 / (3 + 3) ** 2) + ' kPa', ((2 + 6) / 2) + ' m'],
    ['clay-history', primary.toFixed(2) + ' mm', null, (2000 * 0.04 / (1 + 1)) + ' mm'],
    ['drainage-time', (0.197 * (4 / 2) ** 2 / 0.04).toFixed(1) + ' days', null, '2 × 10⁻⁷ m²/s'],
    ['settlement-components', (8 + 45 + 2400 * 0.012 * Math.log10(10) / (1 + 0.60)) + ' mm', null, (6 + 50 * 0.40) + ' mm']
  ];
  assert.equal(byId.size, cases.length);
  for (const [id, result, ...checkAnswers] of cases) {
    const item = byId.get(id);
    assert.ok(item.steps.join(' ').includes(result), id + ' worked result ' + result);
    checkAnswers.forEach((key, index) => {
      if (key) assert.equal(item.checks[index].answer, key, id + ' check ' + (index + 1));
    });
  }
  assert.ok(Math.abs(0.20 * 0.01 ** 2 / 100 - 2e-7) < 1e-15);
});

test('foundation sources, dependency order, and persistent question IDs are valid', () => {
  const verified = new Set(['effective-stress', 'drained-shear']);
  const checkIds = new Set();
  const pageCounts = {
    'PRISM REVIEW (SOIL MECH - PART 6).pdf': 14,
    'PRISM REVIEW (SOIL MECH - PART 7).pdf': 25,
    'SET B6 - Bearing Capacity, Lateral Earth Pressure, and Settlement.pdf': 14
  };
  for (const lesson of records) {
    assert.equal(verified.has(lesson.id), false);
    lesson.prerequisites.forEach(id => assert.ok(verified.has(id), id));
    verified.add(lesson.id);
    lesson.sources.forEach(({ file, pages: [start, end] }) => {
      assert.ok(start >= 1 && end >= start && end <= pageCounts[file], file);
    });
    assert.ok(lesson.checks.length >= 2);
    for (const q of lesson.checks) {
      assert.ok(!checkIds.has(q.id));
      checkIds.add(q.id);
      assert.equal(q.options.filter(option => option === q.answer).length, 1);
    }
  }
});
