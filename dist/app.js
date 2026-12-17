'use strict';
const $ = id => document.getElementById(id);
const icons = {
  bookmark:'<path d="M6 4.7A1.7 1.7 0 0 1 7.7 3h8.6A1.7 1.7 0 0 1 18 4.7V21l-6-4-6 4Z"/>',
  search:'<circle cx="10.7" cy="10.7" r="7.3"/><path d="m16.3 16.3 5 5"/>',
  x:'<path d="m6 6 12 12M18 6 6 18"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  sort:'<path d="M7 20V4m-4 4 4-4 4 4m6-4v16m4-4-4 4-4-4"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
  list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.3M3 12h.3M3 19h.3" stroke-width="2.2"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M7 3v4m10-4v4"/>',
  external:'<path d="M14 4h6v6m0-6-9.5 9.5M10 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/>',
  link:'<path d="m10 14 4-4m-4.7 7.6-1.2 1.2a4.2 4.2 0 0 1-6-6l4-4a4.2 4.2 0 0 1 6 0m2.6-2.4 1.2-1.2a4.2 4.2 0 1 1 6 6l-4 4a4.2 4.2 0 0 1-6 0"/>',
  left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',
  reset:'<path d="M3 4v6h6M3.5 10A9 9 0 1 1 5 18"/>',
  n:'<path d="M3.2 13C-2 5.8 6.8.1 12 6.3 17.2.1 26 5.8 20.8 13L12 21l-5.4-5"/><path d="M2 12h5l2.3-3.8 3.3 8 2.2-5.7 1.5 1.5H20"/>',
  l:'<circle cx="11.5" cy="12" r="9.5"/><path d="M5.3 12.2c.3-2.5 1.2-4.1 3.3-5.2"/><circle cx="14.2" cy="9.5" r="2.1"/><circle cx="9.8" cy="15.3" r="2.1"/><path d="M16 15.4h.1"/>',
  p:'<path d="M12 5a3.1 3.1 0 0 0-6.2.5A3.7 3.7 0 0 0 3.4 11a4 4 0 0 0 1 6.7A4 4 0 0 0 12 19V5Zm0 0a3.1 3.1 0 0 1 6.2.5 3.7 3.7 0 0 1 2.4 5.5 4 4 0 0 1-1 6.7A4 4 0 0 1 12 19M5.8 5.5q0 2 2 2.6M3.4 11q1.3-1 3 .6M8.3 15a3 3 0 0 1 3.7-2.9M18 6q0 2-2 2M20.6 11q-1.3-1-3 .6M16 15a3 3 0 0 0-4-2.8"/>',
  c:'<path d="m14 3-3.2 5a3.6 3.6 0 0 0-.2 4.7 3.7 3.7 0 0 0 5.9-.8 3.5 3.5 0 0 0 .1-3L21 3M3 21l4-5a3.4 3.4 0 0 1 4.1-.7l2.4 1.3a2.2 2.2 0 0 1-.3 4.1L11 22M6 6l1.6 2M3 10l2.4.5m13.4 5 2.2 1"/>',
  v:'<path d="M12 2C9 6.6 4.8 10.1 4.8 14.4a7.2 7.2 0 0 0 14.4 0C19.2 10.1 15 6.6 12 2Z"/><path d="M8 14.5a4 4 0 0 0 3.8 3.8"/>'
};
function icon(name) {return '<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none">'+icons[name]+'</svg>'}
document.querySelectorAll('[data-icon]').forEach(i=>i.innerHTML=icon(i.dataset.icon));
$('waves').innerHTML=Array.from({length:22},(_,i)=>`<path d="M-20 ${260+i*6}C240 ${370+i*3} 395 ${180+i*7} 725 ${245+i*4}S1110 ${-45+i*14} 1460 ${95+i*7}"/>`).join('');
const diseaseGroups = {
 n: ['고혈압', 'Hypertension', ['고혈압']],
 l: ['고지혈증', '이상지질혈증', ['이상지질혈증']],
 p: ['신경병증성 통증', 'Neuropathic pain', ['신경병증성 통증','대상포진 후 신경통']],
 c: ['골관절염', 'Osteoarthritis', ['골관절염']],
 v: ['고중성지방혈증', '중성지방 관리', ['고중성지방혈증']]
};
const entries = Object.entries(diseaseGroups);
$('products').innerHTML=`<button data-product="" class="all">${icon('grid')}전체 질환</button>`+entries.map(([id,[brand,ingredient]])=>`
<button data-product="${id}" class="${id}"><span class="symbol">${icon(id)}</span><span>${brand}<small lang="en">${ingredient}</small></span></button>`).join('');
function choices(id,first,opts) {
  $(id).add(new Option(first,''));
  opts.forEach(x=>$(id).add(new Option(x,x)));
}
choices('topic','전체 질환',[...new Set(guidelines.flatMap(g=>g.topics))].sort((a,b)=>a.localeCompare(b,'ko')));
choices('region','전체 지역',['국내','해외','미국','유럽','영국','일본','국제']);
function readLocal(k,fallback) {try{return JSON.parse(localStorage.getItem('gb:'+k))??fallback}catch{return fallback}}
function saveLocal(k,v) {try{localStorage.setItem('gb:'+k,JSON.stringify(v));return true}catch{return false}}
const stored=readLocal('saved',[]);
const saved=new Set(guidelines.filter(g=>Array.isArray(stored)&&stored.includes(g.id)).map(g=>g.id));
let product='', org='', onlySaved=false, page=1, view=readLocal('view','grid')==='list'?'list':'grid', timer, detail=null;
const limit=9;
const normalize=s=>s.toLowerCase().normalize('NFKC').replace(/[^a-z0-9가-힣αδ]/g,'');
const year=g=>g.edition||g.date.slice(0,4);
const date=g=>g.date.replaceAll('-','.');
const regionBadge=g=>`<span class="region-badge ${g.region==='국내'?'domestic':'international'}">${g.region==='국내'?'국내':`국외 · ${g.region}`}</span>`;
const tags=g=>regionBadge(g)+g.topics.map((topic,i)=>`<span class="tag ${['n','l','p','c','v'][i%5]}">${topic}</span>`).join('')+(g.historical?'<span class="historical-badge">2010년 과거 지침</span>':'')+(Object.values(g.refs).some(r=>r[0].includes('비권고'))?'<span class="level warning">비권고 포함</span>':'');
// Index the text shown in each guideline's detail, including nested tables and graphics.
// URLs are not visible content and should not create accidental search matches.
function searchableText(value) {
 if(typeof value==='string') return /^https?:\/\//i.test(value)?'':value;
 if(Array.isArray(value)) return value.map(searchableText).join(' ');
 if(value && typeof value==='object') return Object.values(value).map(searchableText).join(' ');
 return '';
}
const terms=g=>normalize([g.name,g.title,g.org,societies[g.org],g.region,g.date,year(g),...g.topics,g.kind||'진료지침',g.summary,...Object.keys(g.refs).flatMap(k=>[...products[k],...g.refs[k]]),searchableText(guidelineDetails[g.id]),searchableText(guidelineVisuals[g.id]),searchableText(clinicalInfographics[g.id]),searchableText(referenceLinks[g.id]),...(['kks10','acr26','va26'].includes(g.id)?['아세트아미노펜 NSAID']:[])].join(' '));
const index=new Map(guidelines.map(g=>[g.id,terms(g)]));
function matching() {
 const q=$('query').value.trim().split(/\s+/).map(normalize).filter(Boolean);
 const t=$('topic').value,r=$('region').value;
 return guidelines.filter(g=>(!onlySaved||saved.has(g.id))&&(!product||diseaseGroups[product][2].some(t=>g.topics.includes(t)))&&(!org||org===g.org)&&(!t||g.topics.includes(t))&&
  (!r||(r==='해외'?g.region!=='국내':r===g.region))&&q.every(part=>index.get(g.id).includes(part)))
 .sort((a,b)=>$('order').value==='abc'?a.title.localeCompare(b.title,'ko'):(a.date.localeCompare(b.date))*($('order').value==='new'?-1:1));
}
const cover=g=>`<div aria-hidden="true" class="cover ${g.color}"><div><b>${g.org}</b><span>${year(g)}</span></div><svg viewBox="0 0 100 100" fill="none" stroke="white" stroke-width="0.9">${Array.from({length:15},(_,i)=>`<path d="M-10 ${38+3*i}Q28 ${85+2*i} 62 ${42+3*i}T120 ${18+4*i}"/>`).join('')}</svg></div>`;
const bookmark=g=>`<button data-save="${g.id}" class="save" aria-pressed="${saved.has(g.id)}" aria-label="${g.org} ${g.title} ${saved.has(g.id)?'보관함에서 삭제':'보관함에 저장'}" title="${saved.has(g.id)?'보관함에서 삭제':'보관함에 저장'}">${icon('bookmark')}</button>`;
function card(g){
 return `<article class="card">${cover(g)}
 <div class="info"><div class="meta"><b>${g.org}</b><span>${year(g)}</span></div>
 <h3><a href="#guide/${g.id}">${g.title}</a></h3>
 <div class="byline">${societies[g.org]}</div><div class="tags">${tags(g)}</div></div>
 ${bookmark(g)}</article>`;
}
function paint(reset=true) {
 if(reset)page=1;
 const results=matching(), pages=Math.ceil(results.length/limit);
 page=Math.max(1,Math.min(page,pages));
 $('count').textContent=saved.size;
 $('clear').hidden=!$('query').value;
 $('total').textContent=results.length;
 $('heading').textContent=onlySaved?'내 보관함':$('query').value.trim()?'검색 결과':product?diseaseGroups[product][0]+' 가이드라인':org?org+' 가이드라인':'전체 가이드라인';
 $('savedLink').setAttribute('aria-current',onlySaved?'page':'false');
 $('homeLink').setAttribute('aria-current',onlySaved?'false':'page');
 document.querySelectorAll('[data-product]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.product===product));
 document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===view));
 $('cards').className=view;
 $('cards').innerHTML=results.slice((page-1)*limit,page*limit).map(card).join('');
 const filters=[['org',org?societies[org]:''],['topic',$('topic').value],['region',$('region').value],['query',$('query').value.trim()]].filter(x=>x[1]);
 $('applied').replaceChildren();
 for(const [key,value] of filters){
  const b=document.createElement('button');b.dataset.remove=key;b.textContent=value;b.insertAdjacentHTML('beforeend',icon('x'));b.setAttribute('aria-label',value+' 필터 해제');$('applied').appendChild(b);
 }
 $('applied').hidden=!filters.length;
 if(filters.length)$('applied').insertAdjacentHTML('beforeend','<button data-reset>'+icon('reset')+'초기화</button>');
 $('empty').hidden=!!results.length;
 $('empty').innerHTML=onlySaved&&!saved.size?`${icon('bookmark')}<h3>보관한 가이드라인이 없습니다</h3><p>관심 있는 지침의 책갈피를 눌러 여기에 모아보세요.</p><a class="primary" data-home href="#home">가이드라인 찾기</a>`:`${icon('search')}<h3>일치하는 가이드라인이 없습니다</h3><p>다른 검색어를 입력하거나 필터를 해제해 보세요.</p><button class="primary" data-reset>검색 조건 초기화</button>`;
 $('pages').innerHTML=pages<2?'':`<button data-page="${page-1}" aria-label="이전 페이지" ${page===1?'disabled':''}>${icon('left')}</button>`+Array.from({length:pages},(_,i)=>`<button data-page="${i+1}" aria-current="${i+1===page?'page':'false'}">${i+1}</button>`).join('')+`<button data-page="${page+1}" aria-label="다음 페이지" ${page===pages?'disabled':''}>${icon('right')}</button>`;
}

function reset(){
 org=product=$('query').value=$('topic').value=$('region').value='';
 $('order').value='new';paint();
}
function jump(){$('results').scrollIntoView({block:'start'});$('results').focus({preventScroll:true})}
function announce(msg){
 const t=$('toast');t.textContent=msg;t.classList.add('on');clearTimeout(timer);timer=setTimeout(()=>t.classList.remove('on'),2400);
}
const modal=$('modal');
function show(html){
 $('panel').innerHTML='<p class="internal-use-modal" lang="en">Internal Use Only</p>'+html;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
}
const outbound=(url,label,cl='')=>`<a class="${cl}" href="${url}" target="_blank" rel="noopener noreferrer">${label}${icon('external')}</a>`;
function referenceAccess(g,key) {
 const ref=referenceLinks[g.id]?.[key];
 if(!ref) {
  const label=g.id==='ada27'?'학회 목차 열기':g.format==='초록'?'원문 초록 열기':g.id==='ksh26'?'학회 자료실 열기':'발행기관 원문 열기';
  return `<div class="reference-access"><p>발행기관 원문에서 위에 표시된 위치를 확인하세요.</p>${outbound(g.url,label,'reference-link')}</div>`;
 }
 const facts=ref.facts?`<div class="reference-facts"><div class="reference-facts-title">아토르바스타틴 · 영문 요약본의 수치</div><dl>${ref.facts.map(([label,value])=>`<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl><p>아래 자료에서 해당 표를 확인할 수 있습니다. 수치는 영문 표를 번역해 정리했습니다.</p></div>`:'';
 const comparison=ref.comparison?`<div class="statin-comparison"><h4>스타틴별 약리 특성 비교</h4><p>2026년 학회 영문 요약본 12쪽의 일부 항목을 번역해 재구성했습니다.</p><div class="comparison-scroll" role="region" aria-label="스타틴 약리 특성 비교표" tabindex="0"><table><thead><tr><th scope="col">성분</th><th scope="col">대사</th><th scope="col">반감기</th><th scope="col">신장 배설 비율</th></tr></thead><tbody>${ref.comparison.map(([name,metabolism,halfLife,renal])=>`<tr><th scope="row">${name}</th><td>${metabolism}</td><td>${halfLife}</td><td>${renal}</td></tr>`).join('')}</tbody></table></div><p class="comparison-hint">표를 좌우로 움직여 전체 내용을 확인할 수 있습니다.</p></div>`:'';
 const preview=ref.preview?`<details class="reference-preview"><summary>${g.id==='ksola26'?'영문 비교표를':'원문 PDF를'} 이 화면에서 보기</summary><p>발행기관 원본을 불러옵니다. 브라우저에서 표시되지 않으면 위의 링크를 이용하세요.</p><iframe loading="lazy" title="${g.title} 관련 원문" src="${ref.url}" referrerpolicy="no-referrer"></iframe></details>`:'';
 return `<div class="reference-access">${facts}${comparison}<p>${ref.note}</p><div class="reference-links">${outbound(ref.url,ref.label,'reference-link')}${ref.extraUrl?outbound(ref.extraUrl,ref.extraLabel,'reference-link secondary-reference'):''}</div>${preview}</div>`;
}
function sourceAccess(g) {
 const primaryLabel=g.id==='ada27'?'2027년판 목차 열기':g.id==='neupsig25'?'PubMed 초록 열기':g.id==='ksola26'||g.id==='kda25'||g.id==='ksh26'?'학회 자료실 열기':g.format==='PDF'?'원문 PDF 열기':'원문 열기';
 const moreLabel=g.id==='ksola26'||g.id==='kda25'?'학회 PDF 다운로드':g.more?.[0];
 const note=g.id==='ada27'?'학회 목차에서 관련 장을 선택해 원문을 확인하세요.':
  g.id==='neupsig25'?'연결된 PubMed 페이지에는 초록과 원문 연결 정보가 제공됩니다.':
  g.id==='ksola26'||g.id==='kda25'?'학회에서 PDF를 다운로드 방식으로 제공합니다.':
  g.id==='ksh26'?'학회 자료실에서 원문 파일을 선택할 수 있습니다.':
  '원문은 발행기관 사이트에서 열립니다. 일부 자료에는 로그인 또는 접근 권한이 필요할 수 있습니다.';
 return `<section class="source-access" aria-labelledby="sourceHeading"><div class="source-icon">${icon('external')}</div><div class="source-main">
  <div class="source-caption">${societies[g.org]} · ${year(g)}</div><h3 id="sourceHeading">원문 및 출처 바로 보기</h3>
  <p>${note}</p><div class="source-links">${outbound(g.url,primaryLabel,'source-primary')}${g.more?outbound(g.more[1],moreLabel,'source-secondary'):''}</div>
  ${g.id==='va26'||g.id==='ksola26'||g.id==='kda25'?`<details class="source-preview"><summary>${g.id==='va26'?'원문 PDF를':'학회 자료실을'} 이 화면에서 미리보기</summary><p>${g.id==='va26'?'지침의 관련 권고가 있는 PDF 44쪽을 엽니다.':'학회 자료실에서 원문 PDF를 내려받을 수 있습니다.'} 표시되지 않으면 위의 바로가기를 이용하세요.</p><iframe loading="lazy" title="${g.title} ${g.id==='va26'?'원문 PDF':'학회 자료실'}" src="${g.url}" referrerpolicy="no-referrer"></iframe></details>`:''}
  </div></section>`;
}
function visual(g) {
 const v=guidelineVisuals[g.id];
 if (!v) return '';
 const heading=v.kind==='range'?v.heading:v.title;
 const source=`<a href="${g.url}" target="_blank" rel="noopener noreferrer">원문 확인 · ${v.ref}${icon('external')}</a>`;
 if(v.kind==='range'){
  const [min,max]=v.range, start=min/600*100, width=(max-min)/600*100;
  return `<figure class="guide-visual range-visual" aria-label="${heading}. ${min}에서 ${max} mg/dL. ${v.context}">
   <div class="visual-top"><span class="visual-kicker">기준 범위</span><span class="visual-unit">중성지방 · mg/dL</span></div>
   <h3>${heading}</h3><p class="visual-sub">${v.subtitle}</p>
   <div class="range-display" aria-hidden="true"><div class="range-track"><div class="range-band" style="left:${start}%;width:${width}%"><span class="range-value start">${min}</span><span class="range-value end">${max}</span></div></div><div class="range-scale"><span>0</span><span>600</span></div></div>
   <div class="range-explainer"><strong>${min}–${max} mg/dL</strong><span>권고에 제시된 수치 범위</span></div>
   <p class="range-context"><b>함께 충족할 조건</b> ${v.context}</p><figcaption>그래프의 0과 600은 표시 범위이며 치료 목표가 아닙니다. 수치 외의 조건을 함께 확인하세요. ${source}</figcaption></figure>`;
 }
 const symbol=g.topics.some(t=>t.includes('신경')||t==='요통')?'p':g.topics.includes('고혈압')?'n':g.topics.includes('골관절염')||g.topics.includes('소화성궤양')?'c':'l';
 return `<figure class="guide-visual"><div class="visual-top"><span class="visual-kicker">핵심 내용 그림</span><span class="visual-unit">${g.org} · ${year(g)}</span></div><h3>${v.title}</h3>
 <div class="visual-cards">${v.items.map(([label,title,description])=>`<div class="visual-card"><div class="visual-symbol">${icon(symbol)}</div><span>${label}</span><strong>${title}</strong><p>${description}</p></div>`).join('')}</div>
 ${v.note?`<p class="visual-note">${v.note}</p>`:''}<figcaption>지침 내용을 요약한 그림입니다. ${source}</figcaption></figure>`;
}
function clinicalInfographic(g) {
 const v=clinicalInfographics[g.id];
 if(!v) return '';
 return `<figure class="clinical-infographic"><div class="info-graphic-head"><div><span class="info-graphic-kicker">한눈에 보는 핵심 조건</span><h3>${v.title}</h3><p>${v.intro}</p></div><span class="info-graphic-mark" aria-hidden="true">${icon('grid')}</span></div>
 <div class="info-graphic-grid">${v.items.map(([label,value,description])=>`<div class="info-graphic-item"><span>${label}</span><strong>${value}</strong><p>${description}</p></div>`).join('')}</div>
 <div class="info-graphic-note"><b>함께 확인</b><p>${v.note}</p></div><figcaption>내용을 이해하기 쉽게 재구성한 요약입니다. ${outbound(v.sourceUrl||g.url,`원문 확인 · ${v.ref}`)}</figcaption></figure>`;
}
function osteoarthritisComparison(g) {
 if(!['kks10','acr26','va26'].includes(g.id)) return '';
 const comparisons=[
  {id:'kks10',title:'대한슬관절학회',year:'2010',scope:'무릎 골관절염',base:'비약물적 치료를 기본으로 유지하고 운동과 체중 관리 교육을 다룹니다.',medicine:'약물치료를 보존적 치료에 추가하며, 환자별 위험을 고려합니다.',source:'https://www.koa.or.kr/upload/journal/2/2_2010002201_015364.pdf#page=3',sourceLabel:'2010 원문 · PDF 3쪽'},
  {id:'acr26',title:'미국류마티스학회',year:'2026',scope:'손·고관절·무릎 골관절염',base:'운동, 자기관리와 적절한 체중 관리를 강조합니다.',medicine:'임상적으로 적절한 경우 국소·경구 NSAID를 사용합니다.',source:'https://rheumatology.org/press-releases/american-college-of-rheumatology-updates-osteoarthritis-guidance-reinforcing-personalized-comprehensive-care',sourceLabel:'2026 학회 발표'},
  {id:'va26',title:'미국 VA/DoD',year:'2026',scope:'고관절·무릎 골관절염의 비수술적 관리',base:'자가관리와 운동, 과체중·비만 환자의 체중 감량을 다룹니다.',medicine:'무릎의 국소 NSAID와 고관절·무릎의 경구 NSAID 또는 아세트아미노펜을 각각 약하게 권고합니다.',source:'https://www.healthquality.va.gov/HEALTHQUALITY/guidelines/CD/OA/Osteoarthritis-CPG_2026-Guideline_final_20260618.pdf#page=24',sourceLabel:'2026 원문 · PDF 24쪽'}
 ];
 return `<section class="oa-compare" aria-labelledby="oa-compare-title"><div class="oa-compare-heading"><span>국내 · 해외 지침 비교</span><h3 id="oa-compare-title">무릎 골관절염 관리, 함께 살펴보기</h3><p>2010년 국내 지침과 2026년 해외 지침의 일부 내용을 나란히 정리했습니다.</p></div>
 <div class="oa-compare-grid">${comparisons.map(c=>`<article class="oa-compare-card ${c.id===g.id?'is-current':''}"><div class="oa-compare-meta"><span>${c.year}</span>${c.id==='kks10'?'<b>과거 지침</b>':''}</div><h4>${c.title}</h4><dl><div><dt>대상 범위</dt><dd>${c.scope}</dd></div><div><dt>기본 관리</dt><dd>${c.base}</dd></div><div><dt>약물치료</dt><dd>${c.medicine}</dd></div></dl><div class="oa-compare-links"><a href="#guide/${c.id}">${c.id===g.id?'현재 지침':'사이트 상세 보기'}</a>${outbound(c.source,c.sourceLabel)}</div></article>`).join('')}</div>
 <p class="oa-compare-caution">발행 시기·대상 관절·권고 방법이 달라 단순한 우열이나 일대일 변경으로 해석할 수 없습니다. 2010년 지침은 과거 자료이며 최신 원문과 국내 허가사항을 함께 확인하세요.</p></section>`;
}
function openGuide(g) {
 detail=g;
 const expanded=guidelineDetails[g.id];
 const related=guidelines.filter(other=>other.id!==g.id&&other.topics.some(t=>g.topics.includes(t))).slice(0,3);
 show(`<div class="modal-top">${cover(g)}<div><div class="overline">${regionBadge(g)} ${g.org} · ${g.kind||'진료지침'}</div>
 <h2 id="modalTitle">${year(g)} ${g.title}</h2><p>${societies[g.org]}</p></div></div>
 <div class="source-title">${g.name}</div>
 <p class="date">${icon('calendar')} 발행·개정 ${date(g)}<span>·</span>${g.topics.join(' / ')}</p>
 ${g.historical?'<aside class="historical-notice"><strong>2010년 발표된 과거 지침</strong><p>현재 진료에 그대로 적용하기보다 최신 지침 및 국내 허가사항과 함께 확인하세요.</p></aside>':''}
 ${sourceAccess(g)}
 <section class="detail-intro"><div class="eyebrow">GUIDELINE OVERVIEW</div><h3>이 지침은 무엇을 다루나요?</h3><p>${expanded.overview}</p></section>
 <div class="quick-facts"><div><span>적용 대상</span><strong>${expanded.audience}</strong></div><div><span>발행기관</span><strong>${societies[g.org]}</strong></div><div><span>관련 질환</span><strong>${g.topics.join(' · ')}</strong></div></div>
 ${visual(g)}
 ${clinicalInfographic(g)}
 ${osteoarthritisComparison(g)}
 <section class="detail-section"><div class="section-heading"><div><div class="eyebrow">KEY RECOMMENDATIONS</div><h3>핵심 내용 한눈에 보기</h3></div><span>내용별 원문 위치 포함</span></div>
 <div class="table-wrap"><table class="detail-table"><thead><tr><th scope="col">구분</th><th scope="col">주요 내용</th><th scope="col">원문 위치</th></tr></thead><tbody>${expanded.rows.map(([label,content,locator])=>`<tr><th scope="row">${label}</th><td>${content}</td><td>${locator}</td></tr>`).join('')}</tbody></table></div></section>
 <aside class="clinical-note"><strong>적용할 때 확인하세요</strong><p>${expanded.caution}</p></aside>
 <section class="body-text"><h3>관련 약제와 근거</h3>${Object.entries(g.refs).map(([k,[type,locator,text]])=>`
 <div class="note"><div><strong>${g.id==='acr26'?'비스테로이드성 소염진통제':products[k][2]}</strong><span class="level ${type.includes('비권고')?'warning':''}">${type}</span></div>
 <div class="location">${locator}</div><p>${text}</p>${referenceAccess(g,k)}</div>`).join('')}</section>
 <p class="notice">요약은 원문 전체를 대신하지 않습니다. 실제 진료에는 원문 권고와 국내 허가사항을 확인하세요.</p>
 <div class="modal-actions">${outbound(g.url,g.format==='초록'?'초록 보기':g.format==='PDF'?'원문 PDF 보기':'원문 보기','primary')}${g.more?outbound(g.more[1],g.more[0],'secondary'):''}
 <span class="spacer"></span><button data-copy title="링크 복사" aria-label="링크 복사">${icon('link')}</button>${bookmark(g)}</div>
 ${related.length?`<section class="related"><h3>함께 볼 만한 지침</h3><p>관련 질환을 함께 다루는 자료입니다.</p><div>${related.map(item=>`<a href="#guide/${item.id}"><span>${item.org} · ${year(item)}</span><strong>${item.title}</strong><small>${item.topics.filter(t=>g.topics.includes(t)).join(' · ')}</small></a>`).join('')}</div></section>`:''}`);
}
function showOrgs(){
 const list=Object.keys(societies).sort((a,b)=>societies[a].localeCompare(societies[b],'ko'));
 show(`<h2 id="modalTitle">학회별 보기</h2><p class="dialog-intro">발행기관을 선택하면 해당 기관의 자료만 볼 수 있습니다.</p>
 <div class="orgs">${list.map(o=>`<button data-org="${o}"><b>${o}</b>${societies[o]}<span>${guidelines.filter(g=>g.org===o).length}건</span></button>`).join('')}</div>`);
}
function help(){
 show(`<h2 id="modalTitle">이용 안내</h2>
 <div class="body-text"><h3>어떤 자료를 찾을 수 있나요?</h3><p>고혈압, 지질 이상과 통증 관련 질환을 다루는 국내외 학회와 공공기관의 진료지침, 권고안, 의료기술평가를 선별했습니다. 질환명, 성분명, 학회 약어를 검색할 수 있습니다.</p>
 <h3>관련 내용은 어떻게 구분하나요?</h3><p>‘성분 권고’는 해당 성분에 대한 권고, ‘계열 권고’는 같은 약물군에 대한 권고입니다. ‘성분 비교’와 ‘배경 설명’은 표나 해설에 등장하는 경우입니다. ‘관련 주제’는 해당 질환이나 치료 영역을 다루는 장으로 안내합니다. 비권고와 주의 사항도 함께 수록합니다.</p>
 <h3>판본과 출처</h3><p>기존 자료는 2026년 12월 15일, 신규·수정 자료는 2026년 12월 17일 기준으로 확인했습니다. 표지의 연도는 판본 기준이고, 최신순은 발행·개정 또는 학회 공개일 기준입니다. 새 판본은 수동으로 반영합니다. 표지는 구분을 위해 만든 이미지입니다. 원문 링크는 발행기관의 자료실, 학술지 또는 서지 정보로 연결되며 일부는 로그인이 필요할 수 있습니다.</p>
 <h3>내 보관함</h3><p>책갈피를 누르면 이 브라우저에 저장됩니다. 다른 기기와 동기화되지 않으며 사이트 데이터를 삭제하면 보관함도 비워집니다.</p>
 <h3>의료전문가를 위한 참고 자료</h3><p>요약은 원문의 일부이며 국가별 허가사항과 급여 기준이 다를 수 있습니다. 개별 환자의 치료 결정에는 원문과 최신 국내 허가사항을 확인하세요.</p></div>`);
}
function route() {
 const g=guidelines.find(item=>location.hash==='#guide/'+item.id);
 if(g){openGuide(g);return}
 detail=null;if(modal.open)modal.close();
 const next=location.hash==='#saved';
 if(next!==onlySaved){onlySaved=next;reset();window.scrollTo(0,0)}
}
function closeModal(){
 if(detail){history.replaceState(null,'',onlySaved?'#saved':'#home');detail=null}
 modal.close();
}
modal.addEventListener('cancel',e=>{e.preventDefault();closeModal()});
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeModal()}});
window.addEventListener('hashchange',route);
$('search').onsubmit=e=>{e.preventDefault();paint();jump()};
$('query').oninput=()=>paint();
$('clear').onclick=()=>{$('query').value='';paint();$('query').focus()};
for(const k of ['order','region','topic'])$(k).onchange=()=>paint();
document.addEventListener('click',async e=>{
 const b=e.target.closest('button,a');if(!b)return;
 const d=b.dataset;
 if('home' in d){onlySaved=false;reset();window.scrollTo(0,0)}
 if(b.id==='savedLink'&&onlySaved){reset();window.scrollTo(0,0)}
 if('product' in d){product=product===d.product?'':d.product;paint()}
 if('reset' in d)reset();
 if('remove' in d){if(d.remove==='org')org='';else $(d.remove).value='';paint()}
 if(d.view){view=d.view;saveLocal('view',view);paint(false)}
 if(d.page){page=Number(d.page);paint(false);jump()}
 if(d.open==='help')help();
 if(d.open==='societies')showOrgs();
 if(d.org){closeModal();onlySaved=false;history.replaceState(null,'','#home');reset();org=d.org;paint();jump()}
 if('close' in d)closeModal();
 if(d.save){
   const key=d.save;
   if(saved.has(key))saved.delete(key);else saved.add(key);
   const ok=saveLocal('saved',[...saved]);
   paint(false);
   if(detail){
     b.outerHTML=bookmark(detail);
     modal.querySelector('[data-save]').focus({preventScroll:true});
   }else document.querySelector('[data-save="'+key+'"]')?.focus({preventScroll:true});
   announce(ok?(saved.has(key)?'내 보관함에 저장했습니다.':'보관함에서 삭제했습니다.'):'브라우저 저장이 차단되어 이번 화면에서만 유지됩니다.');
 }
 if('copy' in d){
   try{await navigator.clipboard.writeText(location.href);announce('가이드라인 링크를 복사했습니다.')}
   catch{window.prompt('아래 링크를 복사하세요.',location.href)}
 }
});
modal.addEventListener('close',()=>document.body.append($('toast')));
new MutationObserver(()=>{if(modal.open)modal.append($('toast'))}).observe(modal,{attributes:true,attributeFilter:['open']});
paint();route();
