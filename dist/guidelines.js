// 날짜는 공개일 또는 개정일. 일자가 명확하지 않은 자료는 월까지만 기록한다.
const products = {
  n: ['노바스크','Amlodipine','암로디핀','Norvasc amlodipine besylate 칼슘통로차단제 칼슘채널차단제 칼슘차단제 CCB DHP 혈압'],
  l: ['리피토','Atorvastatin','아토르바스타틴','Lipitor 아토바스타틴 스타틴 statin LDL 콜레스테롤 고지혈증'],
  p: ['리리카','Pregabalin','프레가발린','Lyrica 가바펜티노이드 gabapentinoid 신경통 신경병성통증'],
  c: ['쎄레브렉스','Celecoxib','세레콕시브','Celebrex 세레브렉스 쎄레콕시브 셀레콕시브 NSAID COX-2 소염진통제 비스테로이드성'],
  v: ['바세파','Icosapent ethyl','이코사펜트산에틸','Vascepa 이코사펜트에틸 이코사펜트 에틸 Ethyl icosapentate IPE EPA 중성지방 고중성지방혈증 오메가3']
};
const societies = {
  ACR:'미국류마티스학회', ADA:'미국당뇨병학회', KSoLA:'한국지질·동맥경화학회', JSGE:'일본소화기학회', 'VA/DoD':'미국 보훈부·국방부', KSH:'대한고혈압학회', KPS:'대한통증학회', KKS:'대한슬관절학회',
  'ACC/AHA':'미국심장학회·미국심장협회', NICE:'영국 국립보건임상연구원', 'ESC/EAS':'유럽심장학회·유럽동맥경화학회',
  'AHA/ACC':'미국심장협회·미국심장학회', KDA:'대한당뇨병학회', NeuPSIG:'국제통증학회 신경병증성 통증 연구그룹', ESC:'유럽심장학회', KHUGSG:'대한상부위장관·헬리코박터학회', KSS:'대한뇌졸중학회', IAS:'국제동맥경화학회', AAN:'미국신경과학회', KDIGO:'국제신장질환기구'
};
// For each product, identify the kind of evidence, the locator and the scope of the reference.
const guidelines = [
{
 id:'ksslip25',title:'뇌졸중 예방과 이상지질혈증 관리',name:'대한뇌졸중학회 뇌졸중 진료지침 · 이상지질혈증',org:'KSS',date:'2025-12-01',region:'국내',topics:['뇌졸중','이상지질혈증'],color:'teal',
 url:'https://stroke.or.kr/guidelines/view.php?sid=143',
 summary:'허혈뇌졸중 환자의 원인과 죽상경화증 유무에 따른 스타틴 기반 지질관리를 다룬 국내 개정 권고입니다.',
 refs:{l:['계열 권고','개정된 국내 권고사항 · 2~4','일부 허혈뇌졸중 환자에게 고강도 스타틴을 권고하고, 죽상경화증 동반 시 LDL-C 관리 및 추가 약제를 고려합니다. 아토르바스타틴은 외국 권고 설명의 예시입니다.']}
},
{
 id:'kssbp25',title:'뇌졸중 환자의 혈압 관리',name:'Update of the Korean Clinical Practice Guidelines for Stroke: Blood Pressure Management',org:'KSS',date:'2025-08-18',region:'국내',topics:['뇌졸중','고혈압'],color:'coral',
 url:'https://pc.thejcn.com/DOIx.php?id=10.3988/jcn.2025.0177',
 summary:'급성 뇌졸중과 뇌졸중 일차·이차 예방에서의 혈압 관리를 다룬 국내 진료지침 개정 논문입니다.',
 refs:{n:['계열 권고','개정 지침 · 일차 예방','뇌졸중 일차 예방에서 특정 적응증이 없는 고혈압 성인은 칼슘통로차단제 등을 베타차단제보다 우선하는 선택지로 제시합니다. 암로디핀 개별 성분 권고는 아닙니다.']}
},
{
 id:'ias26',title:'고중성지방혈증과 심혈관 위험 관리 합의문',name:'Cardiovascular risk, evaluation and management in patients with hypertriglyceridaemia: a Consensus Statement from the International Atherosclerosis Society',org:'IAS',date:'2026-11-12',region:'국제',topics:['고중성지방혈증','이상지질혈증'],color:'teal',kind:'전문가 합의문',
 url:'https://www.nature.com/articles/s41569-026-01358-9',more:['PubMed 서지 정보','https://pubmed.ncbi.nlm.nih.gov/43020860/'],
 summary:'중성지방 상승의 이차 원인, 심혈관 위험과 중증 고중성지방혈증 관리를 다룬 국제 전문가 합의문입니다.',
 refs:{v:['성분 권고','Box 2 · 약물치료','심혈관 고위험군에서 최적화된 스타틴 치료 중 중성지방이 135~499 mg/dL인 경우 이코사펜트에틸을 고려할 수 있습니다. 이 문서는 근거와 전문가 합의를 종합했으며 공식 권고 등급을 매기지 않았습니다.']}
},
{
 id:'aan22',title:'통증성 당뇨병 다발신경병증 치료 지침',name:'Oral and Topical Treatment of Painful Diabetic Polyneuropathy: Practice Guideline Update Summary',org:'AAN',date:'2022-01-04',region:'미국',topics:['당뇨병','신경병증성 통증'],color:'violet',format:'초록',
 url:'https://pubmed.ncbi.nlm.nih.gov/34965987/',more:['학회 발표 보기','https://www.aan.com/PressRoom/Home/PressRelease/4944'],
 summary:'통증성 당뇨병 다발신경병증의 경구·국소 치료, 치료 반응과 부작용에 따른 변경을 다룹니다.',
 refs:{p:['계열 권고','권고 요약 · 약물치료','프레가발린이 포함된 가바펜티노이드 등 여러 약물 계열을 제시하고, 효과가 부족하거나 부작용이 있으면 다른 효과적인 계열을 시도하도록 권고합니다.']}
},
{
 id:'kdigo24',title:'만성콩팥병 평가와 관리',name:'KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of Chronic Kidney Disease',org:'KDIGO',date:'2024-03',region:'국제',topics:['만성콩팥병','고혈압','이상지질혈증'],color:'navy',format:'PDF',
 url:'https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf',
 summary:'만성콩팥병의 평가와 치료를 다루며 알부민뇨에 따른 혈압 관리 및 신장 기능과 연령에 따른 스타틴 권고를 포함합니다.',
 refs:{n:['계열 설명','그림 18 · PDF 91쪽','혈압 조절에서 알부민뇨가 있으면 ACE 억제제 또는 ARB를 우선하고, 그렇지 않은 경우 디히드로피리딘계 칼슘통로차단제 또는 이뇨제도 고려할 수 있다고 설명합니다.'],l:['계열 권고','권고 3.15.1.1~3 · PDF 47쪽','만성콩팥병 성인의 연령과 신장 기능 등에 따라 스타틴 기반 치료를 권고하거나 제안합니다. 아토르바스타틴은 지침의 연구 해설에 나오는 스타틴 중 하나입니다.']}
},
{
 id:'acs25',title:'급성관상동맥증후군 관리 지침',name:'2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients With Acute Coronary Syndromes',org:'ACC/AHA',date:'2025-02-27',region:'미국',topics:['급성관상동맥증후군','관상동맥질환','이상지질혈증'],color:'blue',
 url:'https://www.jacc.org/doi/10.1016/j.jacc.2024.11.009',more:['원문 표 12 · PDF 33쪽','https://www.jacc.org/doi/pdf/10.1016/j.jacc.2024.11.009?download=true#page=33'],
 summary:'급성관상동맥증후군 치료와 퇴원 후 이차 예방을 다루며 고강도 스타틴 및 추가 지질저하 치료를 설명합니다.',
 refs:{l:['성분 비교','표 12 · 스타틴 강도 분류','고강도 스타틴 치료를 권고하며, 표 12에 아토르바스타틴을 강도별 스타틴의 예로 제시합니다. 환자의 내약성과 원문 조건을 확인하세요.']}
},
{
 id:'kks10',title:'슬관절 골관절염 치료 지침',name:'Guidelines for the Treatment of Osteoarthritis of the Knee',org:'KKS',date:'2010-03',region:'국내',topics:['골관절염'],color:'coral',format:'PDF',historical:true,
 url:'https://www.koa.or.kr/upload/journal/2/2_2010002201_015364.pdf',
 summary:'2010년 발표된 무릎 골관절염 치료 지침입니다. 비약물 치료, 약물치료와 수술을 다룬 과거 자료로 최신 해외 지침과 비교해 확인하세요.',
 refs:{c:['배경 설명','본문 72쪽 · PDF 4쪽 · 권고 23~25','2010년 지침은 위장관 위험과 관련한 설명에서 세레콕시브 연구를 소개하고, NSAID 및 COX-2 억제제 사용 시 심혈관 위험에도 주의를 권고합니다.']}
},
{
 id:'acr26',title:'손·고관절·무릎 골관절염 관리 권고',name:'2026 Osteoarthritis Guideline Summary',org:'ACR',date:'2026-09-14',region:'미국',topics:['골관절염'],color:'blue',kind:'지침 요약',
 url:'https://rheumatology.org/osteoarthritis-guideline',more:['학회 발표 보기','https://rheumatology.org/press-releases/american-college-of-rheumatology-updates-osteoarthritis-guidance-reinforcing-personalized-comprehensive-care'],
 summary:'손, 고관절 및 무릎 골관절염에 관한 2026년 개정 권고 요약입니다. 운동, 자기관리와 적절한 체중 관리, 환자별 치료 선택을 강조합니다.',
 refs:{c:['계열 권고','2026년 지침 요약 · 약물치료','임상적으로 적절한 경우 국소 또는 경구 비스테로이드성 소염진통제 사용을 다룹니다. 동반질환과 잠재적 위해를 고려해 개별화해야 합니다.']}
},
{
 id:'ada27', title:'당뇨병 진료표준', name:'Standards of Care in Diabetes—2027', org:'ADA', date:'2026-12-14', edition:'2027', region:'미국', topics:['당뇨병','이상지질혈증','고중성지방혈증','신경병증성 통증'], color:'navy',
 url:'https://professional.diabetes.org/standards-of-care', more:['개정 내용 보기','https://diabetes.org/newsroom/press-releases/american-diabetes-association-releases-standards-care-diabetes-2027'],
 summary:'2027년판 제10장과 제12장의 원문에 따라 지질 관리, 고중성지방혈증과 통증성 당뇨병 신경병증의 권고를 안내합니다.',
 refs:{
 l:['성분 비교','제10장 · 표 10.2','스타틴 강도별 표에 아토르바스타틴을 포함합니다. 스타틴의 치료 강도는 환자의 심혈관 위험과 내약성에 따라 선택합니다.'],
 p:['성분 권고','제12장 · 권고 12.21','당뇨병성 신경병증 통증의 1차 약물치료로 프레가발린을 포함한 가바펜티노이드, 둘록세틴 및 삼환계 항우울제를 권고합니다(A).'],
 v:['성분 권고','제10장 · 권고 10.30','ASCVD 또는 다른 심혈관 위험인자가 있고 스타틴 치료 중 LDL-C가 100 mg/dL 미만이며 중성지방이 150~499 mg/dL인 경우, 심혈관 위험 감소를 위해 이코사펜트에틸 추가를 고려할 수 있습니다(B).']}
},
{
 id:'ksola26',title:'이상지질혈증 진료지침',name:'이상지질혈증 진료지침 2026 전체본',org:'KSoLA',date:'2026-09-10',region:'국내',topics:['이상지질혈증','고중성지방혈증'],color:'teal',
 url:'https://www.lipid.or.kr/reference/guideline.php?boardid=guideline&idx=1456&mode=view',more:['학회 PDF 열기','https://www.lipid.or.kr/module/board/download.php?b_idx=1456&boardid=guideline&idx=10845'],
 summary:'심혈관 위험도에 따른 지질 관리 목표와 약물 선택을 정리한 국내 지침입니다. 스타틴별 특성과 치료 후에도 중성지방이 높은 환자의 추가 치료를 다룹니다.',
 refs:{
 l:['성분 비교','본문 120~121쪽 · 표 4-2','아토르바스타틴을 포함한 스타틴의 지질 조절 효과와 약리 특성을 비교합니다.'],
 v:['성분 권고','본문 54·110쪽 · 고중성지방혈증 권고표','죽상경화성 심혈관질환 또는 고위험 당뇨병 환자에서 스타틴 치료에도 중성지방이 135~499 mg/dL로 지속될 때, 심혈관질환 예방을 위해 이코사펜트에틸 병용을 고려합니다(IIa, B).']}
},
{
 id:'jsge26',title:'소화성궤양 진료지침',name:'Evidence-based clinical practice guidelines for peptic ulcer disease 2026',org:'JSGE',date:'2026-08-24',region:'일본',topics:['소화성궤양'],color:'violet',
 url:'https://link.springer.com/article/10.1007/s00535-026-02504-3',
 summary:'궤양 과거력이 있는 환자가 저용량 아스피린과 비스테로이드성 소염진통제(NSAID)를 함께 사용해야 할 때의 재발 예방 전략을 다룹니다.',
 refs:{c:['성분 권고','임상 질문 CQ-20 · 궤양 재발 예방','이 조건에서 궤양 재발 예방을 위해 세레콕시브와 양성자펌프억제제(PPI)의 병용을 권고합니다. 다른 환자군의 진통제 선택에는 별도 평가가 필요합니다.']}
},
{
 id:'va26',title:'고관절·무릎 골관절염의 비수술적 관리',name:'Clinical Practice Guideline for the Non-Surgical Management of Hip & Knee Osteoarthritis',org:'VA/DoD',date:'2026-06',region:'미국',topics:['골관절염'],color:'blue',
 url:'https://www.healthquality.va.gov/HEALTHQUALITY/guidelines/CD/OA/Osteoarthritis-CPG_2026-Guideline_final_20260618.pdf#page=44',format:'PDF',
 summary:'고관절과 무릎 골관절염의 통증을 줄이고 기능을 개선하기 위한 비수술적 치료법을 다룹니다.',
 refs:{c:['계열 권고','44쪽 · 권고 12','경구 NSAID 또는 아세트아미노펜 사용을 약하게 권고합니다. 세레콕시브는 관련 연구를 설명할 때 언급됩니다.']}
},
{
 id:'ksh26',title:'고혈압 진료지침 제6판',name:'대한고혈압학회 2026년 제6판 고혈압 진료지침 (수정본)',org:'KSH',date:'2026-05-22',region:'국내',topics:['고혈압'],color:'coral',
 url:'https://koreanhypertension.org/reference/guide?idno=10446&mode=read&page=1',more:['영문 개정 해설','https://doi.org/10.5646/ch.2026.32.e31'],
 summary:'고혈압의 진단, 심혈관 위험 평가, 목표 혈압과 항고혈압제의 선택·병용을 다룬 국내 지침입니다.',
 refs:{n:['계열 권고','81쪽 권고 28 · 86쪽 §12.2.3','칼슘통로차단제를 1차 약제군 중 하나로 권고합니다(I, A). 장시간 작용형을 권고하며, 암로디핀은 발목 부종에 관한 설명에 나옵니다.']}
},
{
 id:'kps26',title:'난치성 대상포진 후 신경통 관리 지침',name:'Clinical practice guidelines for the management of refractory postherpetic neuralgia by the Korean Pain Society',org:'KPS',date:'2026-04-01',region:'국내',topics:['신경병증성 통증','대상포진 후 신경통'],color:'violet',
 url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC13061597/',
 summary:'1차 약물치료에도 대상포진 발진 후 1개월을 초과해 NRS 4점 이상의 통증이 지속되는 환자의 추가 치료를 검토합니다.',
 refs:{p:['배경 설명','서론 · 2절 및 4절','프레가발린을 기존 1차 치료제 중 하나로 소개합니다. 이 지침의 권고는 초기 약물치료에 충분히 반응하지 않은 환자의 후속 치료에 관한 것입니다.']}
},
{
 id:'acc26',title:'이상지질혈증 관리 지침',name:'2026 ACC/AHA Multisociety Guideline on the Management of Dyslipidemia',org:'ACC/AHA',date:'2026-03-13',region:'미국',topics:['이상지질혈증','고중성지방혈증'],color:'navy',
 url:'https://www.ahajournals.org/doi/10.1161/CIR.0000000000001423',more:['PubMed 보기','https://pubmed.ncbi.nlm.nih.gov/41824552/'],
 summary:'죽상경화성 심혈관질환 위험에 맞춘 지질 저하 치료와 지속적인 고중성지방혈증의 관리 기준을 제시합니다.',
 refs:{l:['성분 비교','표 6 · 강도별 스타틴 요법','아토르바스타틴을 포함한 스타틴의 치료 강도를 예상 LDL 콜레스테롤 감소율과 용량에 따라 구분합니다.'],v:['성분 권고','고중성지방혈증 관리 · 권고 4','50세 이상으로 임상적 죽상경화성 심혈관질환이 있거나, 당뇨병과 추가 위험인자가 하나 이상 있는 경우를 다룹니다. 최대 내약 용량의 스타틴 치료 중 LDL-C가 100 mg/dL 미만이고 중성지방이 150~499 mg/dL로 지속될 때 이코사펜트에틸 추가를 고려할 수 있습니다(2b, B-R).']}
},
{
 id:'ng136',title:'성인 고혈압의 진단과 관리',name:'Hypertension in adults: diagnosis and management (NG136)',org:'NICE',date:'2026-02-26',region:'영국',topics:['고혈압'],color:'blue',
 url:'https://www.nice.org.uk/guidance/ng136/chapter/Recommendations',
 summary:'연령, 제2형 당뇨병 유무와 가족의 출신 배경에 따라 고혈압 치료를 시작하고 단계적으로 약제를 추가하는 방법을 다룹니다.',
 refs:{n:['계열 권고','NG136 · 권고 1.4.35~1.4.37','제2형 당뇨병이 없는 성인 중 55세 이상이거나, 연령과 관계없이 흑인 아프리카계 또는 아프리카·카리브계 가족 배경을 가진 경우 첫 단계 약제로 칼슘통로차단제를 제시합니다.']}
},
{
 id:'esc25',title:'이상지질혈증 관리 지침 부분 개정',name:'2025 Focused Update of the 2019 ESC/EAS Guidelines for the management of dyslipidaemias',org:'ESC/EAS',date:'2025-08-29',region:'유럽',topics:['이상지질혈증','고중성지방혈증'],color:'teal',
 url:'https://academic.oup.com/eurheartj/article/46/42/4359/8234482',more:['학회 자료실','https://www.escardio.org/guidelines/clinical-practice-guidelines/all-esc-practice-guidelines/dyslipidaemias/'],
 summary:'2019년 유럽 지침 중 새로운 연구로 달라진 지질 관리 권고를 정리한 부분 개정판입니다.',
 refs:{l:['계열 권고','LDL 콜레스테롤 저하 치료 · 급성관상동맥증후군','급성관상동맥증후군으로 입원한 환자에서 스타틴을 기반으로 지질 저하 치료를 조기에 강화하는 전략을 다룹니다.'],v:['성분 권고','권고표 5 · 고중성지방혈증','스타틴 치료에도 공복 중성지방이 135~499 mg/dL인 심혈관 고위험·초고위험 환자에서 심혈관 사건 감소를 위해 고용량 이코사펜트에틸 병용을 고려합니다. 이 권고를 일반 어유 보충제에 적용할 수는 없습니다.']}
},
{
 id:'aha25',title:'성인 고혈압 예방과 관리 지침',name:'2025 AHA/ACC Guideline for the Prevention, Detection, Evaluation, and Management of High Blood Pressure in Adults',org:'AHA/ACC',date:'2025-08-14',region:'미국',topics:['고혈압'],color:'coral',
 url:'https://www.ahajournals.org/doi/10.1161/CIR.0000000000001356',more:['PubMed 보기','https://pubmed.ncbi.nlm.nih.gov/40811497/'],
 summary:'성인의 고혈압을 예방하고 혈압과 심혈관 위험에 따라 약물치료를 시작하는 기준을 제시합니다.',
 refs:{n:['계열 권고','§5.2.3 · 표 13','지속형 디히드로피리딘계 칼슘통로차단제를 1차 약제군 중 하나로 제시합니다. 암로디핀은 표 13의 해당 계열에 수록되어 있습니다.']}
},
{
 id:'kda25',title:'당뇨병 진료지침 제9판',name:'2025 당뇨병 진료지침 제9판 · Clinical Practice Guidelines for Diabetes',org:'KDA',date:'2025-07-29',region:'국내',topics:['당뇨병','이상지질혈증','신경병증성 통증'],color:'navy',
 url:'https://diabetes.or.kr/bbs/?code=guide&mode=view&number=2078',more:['학회 PDF 열기','https://diabetes.or.kr/bbs/download.php?code=guide&number=1522'],
 summary:'당뇨병 환자의 심혈관질환 위험 관리와 만성 합병증 평가 및 치료를 다룹니다.',
 refs:{l:['계열 권고','심혈관질환 위험인자 관리 · 지질관리','LDL 콜레스테롤 조절을 위한 일차 약제로 스타틴을 사용하며, 목표 도달 여부에 따라 추가 약제를 검토합니다.'],p:['관련 주제','8-2 · 권고 5 및 그림 8-2.2','당뇨병신경병증에 따른 통증을 평가하고, 통증 완화와 삶의 질 개선을 위해 약물치료를 권고합니다. 해설에서 항경련제 등을 다룹니다.']}
},
{
 id:'neupsig25',title:'신경병증성 통증 치료 권고안',name:'Pharmacotherapy and non-invasive neuromodulation for neuropathic pain: a systematic review and meta-analysis',org:'NeuPSIG',date:'2025-05',region:'국제',topics:['신경병증성 통증'],color:'violet',
 url:'https://pubmed.ncbi.nlm.nih.gov/40252663/',format:'초록',kind:'근거 종합·권고안',
 summary:'신경병증성 통증에 대한 약물치료와 비침습적 신경조절술의 효과와 안전성을 종합한 체계적 문헌고찰 및 메타분석입니다.',
 refs:{p:['계열 권고','연구 결과 · 1차 치료 권고','프레가발린이 속한 α2δ 리간드와 삼환계 항우울제, 세로토닌·노르에피네프린 재흡수 억제제를 1차 치료로 강하게 권고합니다. 구체적인 통증 원인과 환자별 금기사항을 함께 확인해야 합니다.']}
},
{
 id:'escbp24',title:'혈압 상승 및 고혈압 관리 지침',name:'2024 ESC Guidelines for the management of elevated blood pressure and hypertension',org:'ESC',date:'2024-08-30',region:'유럽',topics:['고혈압'],color:'coral',
 url:'https://doi.org/10.1093/eurheartj/ehae178',more:['학회 자료실','https://www.escardio.org/guidelines/clinical-practice-guidelines/all-esc-practice-guidelines/elevated-blood-pressure-and-hypertension/'],
 summary:'혈압 상승과 고혈압의 분류, 심혈관 위험도에 따른 약물치료 및 병용요법을 다룹니다.',
 refs:{n:['계열 권고','§8.3.5 · 혈압 강하 약물치료','디히드로피리딘계 칼슘통로차단제를 단독 또는 병용으로 선택할 수 있는 1차 약제군 중 하나로 제시합니다.']}
},
{
 id:'escccs24',title:'만성 관상동맥증후군 관리 지침',name:'2024 ESC Guidelines for the management of chronic coronary syndromes',org:'ESC',date:'2024-08-30',region:'유럽',topics:['관상동맥질환','협심증','이상지질혈증'],color:'blue',
 url:'https://academic.oup.com/eurheartj/article/45/36/3415/7743115',more:['학회 자료실','https://www.escardio.org/guidelines/clinical-practice-guidelines/all-esc-practice-guidelines/chronic-coronary-syndromes/'],
 summary:'만성 관상동맥증후군에서 협심증 증상을 줄이는 치료와 심혈관 사건을 예방하는 치료를 구분해 설명합니다.',
 refs:{n:['계열 권고','§4.2 · §5.2.6','혈압, 심박수, 동반질환과 내약성을 고려해 베타차단제와 칼슘통로차단제를 선택하거나 병용합니다. 미세혈관 협심증 연구 해설에는 암로디핀이 나옵니다.'],l:['계열 권고','§4.3.2 · 지질 저하 치료','최대 내약 용량의 강력한 스타틴을 1차 치료로 권고하며 고강도 스타틴의 예로 아토르바스타틴을 명시합니다.']}
},
{
 id:'ng238',title:'심혈관 위험 평가와 지질 관리',name:'Cardiovascular disease: risk assessment and reduction, including lipid modification (NG238)',org:'NICE',date:'2023-12-14',region:'영국',topics:['이상지질혈증','고중성지방혈증','관상동맥질환'],color:'teal',
 url:'https://www.nice.org.uk/guidance/ng238/chapter/recommendations',
 summary:'심혈관질환의 일차·이차 예방에서 위험도를 평가하고 지질 저하 치료를 선택하는 기준을 안내합니다.',
 refs:{l:['성분 권고','NG238 · 1.6.7~1.6.8 및 1.7.2~1.7.3','일차 예방에서는 영국의 10년 심혈관 위험도 평가인 QRISK3 등을 바탕으로 아토르바스타틴을 제시합니다. 이미 심혈관질환이 있는 경우에는 별도의 시작 기준과 예외를 둡니다.'],v:['성분 언급','NG238 · 오메가-3 지방산 제제','심혈관질환 예방 목적의 오메가-3 제제 사용에 관한 일반 권고와 구분해 이코사펜트에틸의 적용 조건은 별도 기술평가 TA805를 참조하도록 합니다.']}
},
{
 id:'ng226',title:'골관절염의 진단과 관리',name:'Osteoarthritis in over 16s: diagnosis and management (NG226)',org:'NICE',date:'2022-10-19',region:'영국',topics:['골관절염'],color:'blue',
 url:'https://www.nice.org.uk/guidance/ng226/chapter/Recommendations',
 summary:'운동 등 비약물치료와 함께 골관절염 통증을 관리하는 방법과 약제 선택 시 고려할 위험을 제시합니다.',
 refs:{c:['계열 권고','NG226 · 1.4.1~1.4.4','국소 치료가 효과 없거나 부적합하면 경구 NSAID를 고려합니다. 위장관·신장·간·심혈관 위험을 평가하고 위장 보호제를 병용하도록 합니다.']}
},
{
 id:'ta805',title:'고중성지방혈증 환자의 심혈관 사건 예방',name:'Icosapent ethyl with statin therapy for reducing the risk of cardiovascular events in people with raised triglycerides (TA805)',org:'NICE',date:'2022-07-13',region:'영국',topics:['고중성지방혈증','이상지질혈증'],color:'teal',kind:'의료기술평가',
 url:'https://www.nice.org.uk/guidance/TA805/chapter/1-recommendations',
 summary:'영국 NHS에서 스타틴과 이코사펜트에틸을 병용하는 대상과 조건을 정한 의료기술평가입니다. 국내 급여 기준과는 별개입니다.',
 refs:{v:['성분 권고','TA805 · 1.1','스타틴 치료 중인 심혈관질환 기왕력이 있는 고위험 성인에서 공복 중성지방이 1.7 mmol/L 이상이고 LDL-C가 1.04 mmol/L 초과, 2.60 mmol/L 이하인 경우에 한해 이코사펜트에틸을 선택지로 제시합니다.']}
},
{
 id:'ng59',title:'요통과 좌골신경통의 평가 및 관리',name:'Low back pain and sciatica in over 16s: assessment and management (NG59)',org:'NICE',date:'2020-12-11',region:'영국',topics:['좌골신경통','요통'],color:'violet',
 url:'https://www.nice.org.uk/guidance/ng59/chapter/recommendations',
 summary:'좌골신경통에는 일반적인 신경병증성 통증과 다른 약물치료 권고가 적용됩니다. 이 지침은 약물의 위해와 기존 복용 환자의 약물 검토를 다룹니다.',
 refs:{p:['계열 비권고','NG59 · 1.2.16~1.2.19','좌골신경통에 가바펜티노이드를 사용하지 않도록 권고합니다. 전반적인 이득을 뒷받침하는 근거가 부족하고 위해 근거가 있습니다. 기존 복용자는 중단에 따른 금단 위험을 의료진과 논의해야 합니다.'],c:['주의 사항','NG59 · 1.2.20~1.2.21','좌골신경통에서 NSAID의 이득에 대한 근거가 제한적이고 위해 가능성이 있습니다. 처방 시 개인별 위장관·간·심혈관·신장 위험과 모니터링을 고려합니다.']}
},
{
 id:'khug20',title:'약제 연관 소화성궤양 진료지침',name:'Clinical Guidelines for Drug-Related Peptic Ulcer, 2020 Revised Edition',org:'KHUGSG',date:'2020-11-15',region:'국내',topics:['소화성궤양'],color:'navy',
 url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC7667931/',
 summary:'장기간 NSAID 등을 사용하는 환자에서 소화성궤양을 예방하기 위한 위험도 평가와 약물 선택을 설명합니다.',
 refs:{c:['계열 권고','권고문 4 · 선택적 COX-2 억제제','NSAID로 인한 궤양 위험이 높고 심혈관질환 위험은 낮은 환자에서 선택적 COX-2 억제제를 권고합니다. 두 위험을 함께 평가해야 합니다.']}
},
{
 id:'cg173',title:'성인 신경병증성 통증의 약물치료',name:'Neuropathic pain in adults: pharmacological management in non-specialist settings (CG173)',org:'NICE',date:'2020-09-22',region:'영국',topics:['신경병증성 통증'],color:'violet',
 url:'https://www.nice.org.uk/guidance/cg173/chapter/Recommendations',
 summary:'통증 전문진료기관 이외에서 성인 신경병증성 통증 치료를 시작하거나 약제를 변경하는 기준을 안내합니다.',
 refs:{p:['성분 권고','CG173 · 1.1.8','삼차신경통을 제외한 신경병증성 통증의 초기 치료 선택지로 아미트립틸린, 둘록세틴, 가바펜틴, 프레가발린을 제시합니다. 좌골신경통은 별도 지침 NG59를 확인하세요.']}
}
];
