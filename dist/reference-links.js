// Direct links are publisher-hosted. The Korean KSoLA full text is an attachment;
// its English summary has an independently verified statin comparison on page 12.
const referenceLinks = {
 ada27:{
  l:{url:'https://diabetesjournals.org/care/article/50/Supplement_1/S247/173040/10-Cardiovascular-Disease-and-Risk-Management',label:'제10장 원문 · 표 10.2',note:'10장에서 표 10.2의 스타틴 강도 분류를 확인하세요. 발행기관의 접속 제한이 있을 수 있습니다.',extraUrl:'https://pubmed.ncbi.nlm.nih.gov/43183014/',extraLabel:'제10장 PubMed 서지 정보'},
  p:{url:'https://diabetesjournals.org/care/article/50/Supplement_1/S296/173024/12-Retinopathy-Neuropathy-and-Foot-Care-Standards',label:'제12장 원문 · 권고 12.21',note:'신경병증 항목의 권고 12.21을 확인하세요. 발행기관의 접속 제한이 있을 수 있습니다.',extraUrl:'https://pubmed.ncbi.nlm.nih.gov/43182999/',extraLabel:'제12장 PubMed 서지 정보'},
  v:{url:'https://diabetesjournals.org/care/article/50/Supplement_1/S247/173040/10-Cardiovascular-Disease-and-Risk-Management',label:'제10장 원문 · 권고 10.30',note:'10장의 고중성지방혈증 권고 10.30에서 심혈관 위험, 스타틴·LDL-C·중성지방 조건을 함께 확인하세요.',extraUrl:'https://pubmed.ncbi.nlm.nih.gov/43183014/',extraLabel:'제10장 PubMed 서지 정보'}
 },
 ksslip25:{l:{url:'https://stroke.or.kr/guidelines/view.php?sid=143',label:'학회 원문 · 개정된 국내 권고 보기',note:'원문에서 외국 권고와 기존 국내 권고가 아니라 ‘개정된 국내 권고사항’ 2~4를 확인하세요.'}},
 kssbp25:{n:{url:'https://pc.thejcn.com/DOIx.php?id=10.3988/jcn.2025.0177',label:'원문 · 개정된 일차 예방 권고',note:'THE UPDATED GUIDELINES의 일차 예방 권고를 확인하세요. 급성기 권고와 적용 대상이 다릅니다.'}},
 ias26:{v:{url:'https://www.nature.com/articles/s41569-026-01358-9',label:'합의문 원문 · Box 2',note:'Box 2의 약물치료와 원인 평가를 확인하세요. 전문가 합의문이며 공식 권고 등급은 없습니다.',extraUrl:'https://pubmed.ncbi.nlm.nih.gov/43020860/',extraLabel:'PubMed 서지 정보'}},
 aan22:{p:{url:'https://pubmed.ncbi.nlm.nih.gov/34965987/',label:'PubMed 초록 · 권고 요약',note:'통증성 당뇨병 다발신경병증에 대한 권고 요약입니다.',extraUrl:'https://www.aan.com/PressRoom/Home/PressRelease/4944',extraLabel:'학회 발표 보기'}},
 kdigo24:{
  n:{url:'https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf#page=91',label:'원문 PDF 91쪽 · 그림 18',note:'알부민뇨 여부에 따른 혈압 약제군 설명을 확인하세요.'},
  l:{url:'https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf#page=47',label:'원문 PDF 47쪽 · 권고 3.15.1',note:'연령, eGFR, 투석·이식 여부에 따른 지질관리 권고를 확인하세요.',extraUrl:'https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf#page=120',extraLabel:'스타틴 연구 해설 · PDF 120쪽'}
 },
 acs25:{l:{url:'https://www.jacc.org/doi/pdf/10.1016/j.jacc.2024.11.009?download=true#page=33',label:'원문 PDF 33쪽 · 표 12',note:'표 12의 스타틴 강도 분류입니다. 발행기관의 접속 제한이 있을 수 있습니다.',extraUrl:'https://pubmed.ncbi.nlm.nih.gov/40013746/',extraLabel:'PubMed 서지 정보'}},
 kks10:{c:{url:'https://www.koa.or.kr/upload/journal/2/2_2010002201_015364.pdf#page=4',label:'세레콕시브 설명 · PDF 4쪽',preview:true,note:'2010년 지침 본문 72쪽의 약물 안전성 설명과 권고 23~25입니다. PDF 쪽수와 본문 인쇄 쪽수가 다릅니다.',extraUrl:'https://www.koa.or.kr/upload/journal/2/2_2010002201_015364.pdf#page=3',extraLabel:'치료 알고리즘과 표 · PDF 3쪽'}},
 ksola26:{
  l:{url:'https://icola.org/eng/pub/images/Korean%20Guidelines%20for%20the%20Management%20of%20Dyslipi8demia_2026.pdf#page=12',
     label:'영문 비교표 원문 열기 · 12쪽',preview:true,
     note:'2026년 학회 영문 요약본의 스타틴 비교표입니다. 국문 전체본은 본문 120~121쪽, 표 4-2를 확인하세요.',
     extraUrl:'https://www.lipid.or.kr/module/board/download.php?b_idx=1456&boardid=guideline&idx=10845',extraLabel:'국문 전체본 PDF 다운로드',
     facts:[['대사','CYP3A4'],['단백질 결합률','98%'],['반감기','13~30시간'],['신장 배설 비율','2% 미만']],
     comparison:[
       ['로바스타틴','CYP3A4','2~4시간','10%'],
       ['프라바스타틴','황산화','2~3시간','20%'],
       ['심바스타틴','CYP3A4','1~3시간','13%'],
       ['아토르바스타틴','CYP3A4','13~30시간','2% 미만'],
       ['플루바스타틴','CYP2C9','0.5~3시간','6% 미만'],
       ['로수바스타틴','CYP2C9','19시간','28%'],
       ['피타바스타틴','글루쿠론산화 (일부 CYP2C9)','12시간','15%']
     ]},
  v:{url:'https://www.lipid.or.kr/module/board/download.php?b_idx=1456&boardid=guideline&idx=10845',label:'국문 전체본 PDF 다운로드',note:'학회 제공 PDF를 내려받은 후 본문 54쪽 또는 110쪽의 고중성지방혈증 권고표를 확인하세요.'}
 },
 va26:{c:{url:'https://www.healthquality.va.gov/HEALTHQUALITY/guidelines/CD/OA/Osteoarthritis-CPG_2026-Guideline_final_20260618.pdf#page=44',label:'원문 PDF 44쪽 열기',preview:true,note:'관련 근거와 권고가 있는 원문 PDF 44쪽입니다.'}},
 acc26:{
  l:{url:'https://www.ahajournals.org/doi/pdf/10.1161/CIR.0000000000001423#page=27',label:'스타틴 강도 표 · PDF 27쪽',note:'원문 PDF 표 6으로 연결합니다. 발행기관의 접속 제한이 있을 수 있습니다.',extraUrl:'https://pubmed.ncbi.nlm.nih.gov/41824552/',extraLabel:'PubMed 서지 정보와 원문 링크'},
  v:{url:'https://www.ahajournals.org/doi/pdf/10.1161/CIR.0000000000001423#page=75',label:'고중성지방혈증 권고 · PDF 75쪽',note:'원문 PDF의 고중성지방혈증 관리 권고로 연결합니다. 발행기관의 접속 제한이 있을 수 있습니다.',extraUrl:'https://pubmed.ncbi.nlm.nih.gov/41824552/',extraLabel:'PubMed 서지 정보와 원문 링크'}
 },
 ng136:{n:{url:'https://www.nice.org.uk/guidance/ng136/resources/hypertension-in-adults-diagnosis-and-managementpdf-66141722710213#page=20',label:'NICE 원문 PDF 20쪽 열기',note:'권고 1.4.35~1.4.37이 있는 쪽입니다.'}},
 ng226:{c:{url:'https://www.nice.org.uk/guidance/ng226/resources/osteoarthritis-in-over-16s-diagnosis-and-management-pdf-66143839026373#page=12',label:'NICE 원문 PDF 12쪽 열기',note:'약물치료 권고 1.4.1~1.4.4가 있는 쪽입니다.'}},
 cg173:{p:{url:'https://www.nice.org.uk/guidance/cg173/resources/neuropathic-pain-in-adults-pharmacological-management-in-nonspecialist-settings-pdf-35109750554053#page=12',label:'NICE 원문 PDF 12쪽 열기',note:'초기 치료 권고 1.1.8이 있는 쪽입니다.'}},
 ta805:{v:{url:'https://www.nice.org.uk/guidance/TA805/chapter/1-recommendations',label:'NICE 권고 1.1 열기',note:'영국 NICE의 의료기술평가 권고 페이지입니다.'}},
 ng59:{
  p:{url:'https://www.nice.org.uk/guidance/ng59/chapter/Recommendations#:~:text=1.2.16',label:'NICE 좌골신경통 권고 열기',note:'권고 1.2.16~1.2.19를 확인하세요.'},
  c:{url:'https://www.nice.org.uk/guidance/ng59/chapter/Recommendations#:~:text=1.2.20',label:'NICE NSAID 주의사항 열기',note:'권고 1.2.20~1.2.21을 확인하세요.'}
 },
 kda25:{
  l:{url:'https://diabetes.or.kr/bbs/download.php?code=guide&number=1522',label:'당뇨병 지침 전문 PDF 다운로드',note:'학회 PDF에서 심혈관질환 위험인자 관리의 지질관리 항목을 확인하세요.'},
  p:{url:'https://diabetes.or.kr/bbs/download.php?code=guide&number=1522',label:'당뇨병 지침 전문 PDF 다운로드',note:'학회 PDF의 8-2 권고 5 및 그림 8-2.2를 확인하세요.'}
 }
};
