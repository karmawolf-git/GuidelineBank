// Direct links are publisher-hosted. The Korean KSoLA full text is an attachment;
// its English summary has an independently verified statin comparison on page 12.
const referenceLinks = {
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
