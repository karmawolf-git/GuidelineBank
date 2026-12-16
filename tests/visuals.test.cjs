const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const context = vm.createContext({});
const inputs = ['dist/guidelines.js', 'dist/details.js', 'dist/visuals.js']
  .map(path => fs.readFileSync(path, 'utf8')).join('\n');
const result = vm.runInContext(inputs + `
  ({
    missing: guidelines.filter(g => !guidelineVisuals[g.id]).map(g => g.id),
    orphaned: Object.keys(guidelineVisuals).filter(id => !guidelines.some(g => g.id === id)),
    invalid: guidelines.filter(g => {
      const v = guidelineVisuals[g.id];
      if (!v || !v.ref) return true;
      return v.kind === 'range'
        ? !v.context || v.range.length !== 2 || v.range[0] < 0 || v.range[1] > 600 || v.range[0] >= v.range[1]
        : !v.items || v.items.length !== 3 || v.items.some(item => item.length !== 3 || item.some(value => !value));
    }).map(g => g.id),
    ranges: Object.fromEntries(Object.entries(guidelineVisuals).filter(([id,v]) => v.kind === 'range').map(([id,v]) => [id, Array.from(v.range)]))
  })`, context);
assert.equal(result.missing.length, 0, 'Every guideline needs a visual');
assert.equal(result.orphaned.length, 0, 'Every visual needs a guideline');
assert.equal(result.invalid.length, 0, 'Every visual needs source and complete content');
assert.equal(JSON.stringify(result.ranges), JSON.stringify({ ksola26:[135,499], acc26:[150,499], esc25:[135,499] }));
console.log('All guideline visuals have content, source locations and valid ranges.');
