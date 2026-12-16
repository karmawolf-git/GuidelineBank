const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = ['dist/guidelines.js', 'dist/infographics.js'].map(file => fs.readFileSync(file, 'utf8')).join('\n');
const data = vm.runInNewContext(source + '\n({guidelines, clinicalInfographics})');
for (const [id, graphic] of Object.entries(data.clinicalInfographics)) {
  assert.ok(data.guidelines.some(guide => guide.id === id), `${id} must have an original guideline`);
  assert.ok(graphic.title && graphic.intro && graphic.note && graphic.ref, `${id} must explain its context and source`);
  assert.equal(graphic.items.length, 4, `${id} must have four complete items`);
  assert.ok(graphic.items.every(item => item.length === 3 && item.every(Boolean)), `${id} has an incomplete item`);
}
const acc = JSON.stringify(data.clinicalInfographics.acc26);
for (const condition of ['50세 이상', '추가 ASCVD 위험인자', '최대 내약 스타틴', '100 mg/dL 미만', '150–499']) assert.ok(acc.includes(condition), `ACC infographic missing ${condition}`);
const nice = JSON.stringify(data.clinicalInfographics.ng136);
assert.ok(nice.includes('두 환자군에 모두 적용') && nice.includes('두 가지 대안 조건'), 'NICE population conditions must retain both AND and OR');
const ta = JSON.stringify(data.clinicalInfographics.ta805);
for (const condition of ['이차 예방', '스타틴 복용', '≥ 1.7', '> 1.04 ~ ≤ 2.60', 'mmol/L']) assert.ok(ta.includes(condition), `TA805 infographic missing ${condition}`);
assert.ok(JSON.stringify(data.clinicalInfographics.cg173).includes('삼차신경통'), 'The initial drug choice must retain its exception');
console.log('Clinical infographics include their source, context, and key eligibility conditions.');
