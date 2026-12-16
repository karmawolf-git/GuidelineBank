const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const context = vm.createContext({});
const input = ['dist/guidelines.js', 'dist/reference-links.js']
  .map(file => fs.readFileSync(file, 'utf8')).join('\n');
const data = vm.runInContext(input + `
  ({
    guidelines: guidelines.map(({id, refs}) => ({id, keys:Object.keys(refs)})),
    links: referenceLinks
  })`, context);
for (const [id, refs] of Object.entries(data.links)) {
  const guide = data.guidelines.find(item => item.id === id);
  assert.ok(guide, `Unknown guideline ${id}`);
  for (const [key, ref] of Object.entries(refs)) {
    assert.ok(guide.keys.includes(key), `Unknown reference ${id}/${key}`);
    assert.equal(new URL(ref.url).protocol, 'https:');
    assert.ok(ref.label && ref.note, `Missing source label for ${id}/${key}`);
    if (ref.extraUrl) assert.equal(new URL(ref.extraUrl).protocol, 'https:');
  }
}
const statins = data.links.ksola26.l.comparison;
assert.equal(statins.length, 7);
assert.equal(JSON.stringify(statins.find(row => row[0] === '아토르바스타틴')), JSON.stringify(['아토르바스타틴','CYP3A4','13~30시간','2% 미만']));
console.log('Reference links point to known guideline entries with labelled HTTPS sources.');
