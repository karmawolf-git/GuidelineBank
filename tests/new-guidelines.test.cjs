const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const files = ['dist/guidelines.js','dist/details.js','dist/visuals.js','dist/reference-links.js','dist/infographics.js'];
const input = files.map(path => fs.readFileSync(path, 'utf8')).join('\n');
const data = vm.runInNewContext(input + '\n({guidelines,guidelineDetails,guidelineVisuals,referenceLinks,clinicalInfographics,societies})');
const expected = ['ksslip25','kssbp25','ias26','aan22','kdigo24','acs25'];
for (const id of expected) {
  const g = data.guidelines.find(item => item.id === id);
  assert.ok(g && data.societies[g.org], `${id} needs a guideline and publisher`);
  assert.ok(data.guidelineDetails[id]?.rows.length && data.guidelineDetails[id].caution, `${id} needs details and context`);
  assert.ok(data.guidelineVisuals[id], `${id} needs a visual`);
  for (const key of Object.keys(g.refs)) assert.ok(data.referenceLinks[id]?.[key]?.url, `${id}/${key} needs a direct reference`);
}
assert.equal(data.guidelines.find(g => g.id === 'ias26').kind, '전문가 합의문');
const ada = data.guidelines.find(g => g.id === 'ada27');
assert.ok(ada.topics.includes('고중성지방혈증'));
for (const key of ['l','p','v']) assert.ok(data.referenceLinks.ada27[key].url.includes('diabetesjournals.org'));
const ipe = JSON.stringify(ada.refs.v);
for (const condition of ['심혈관 위험인자','스타틴','100 mg/dL 미만','150~499','10.30']) assert.ok(ipe.includes(condition), `ADA 10.30 missing ${condition}`);
const pain = JSON.stringify(ada.refs.p);
for (const condition of ['당뇨병성','프레가발린','가바펜티노이드','1차','12.21']) assert.ok(pain.includes(condition), `ADA 12.21 missing ${condition}`);
const kidney = JSON.stringify(data.guidelineDetails.kdigo24);
for (const condition of ['eGFR','60 mL/min/1.73m² 미만','투석','신장이식','50세 이상','1A']) assert.ok(kidney.includes(condition), `KDIGO recommendation missing ${condition}`);
assert.ok(data.guidelineDetails.ksslip25.caution.includes('과거 국내 권고'));
assert.ok(data.guidelineDetails.kssbp25.caution.includes('급성기'));
console.log('New sources, ADA criteria, CKD exclusions and stroke context are present.');
