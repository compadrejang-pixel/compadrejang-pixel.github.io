const TYPES = {
  R: { name: "현실형 (Realistic)", c: "#d97706", bg: "#fffbeb", bd: "#fde68a",
    short: "손·도구·장비·현장에서 직접 결과를 만드는 활동 선호",
    jobs: ["설비·전기·기계 엔지니어", "건설·인테리어 현장관리", "물류·배송·장비 운영", "하드웨어 제작·공방"],
    env: "탁상공론보다 눈앞에 보이는 실물 결과와 명확한 작업 절차가 있는 현장 중심 환경." },
  I: { name: "탐구형 (Investigative)", c: "#4f46e5", bg: "#eef2ff", bd: "#c7d2fe",
    short: "데이터·원리 분석과 문제 해결 탐구 선호",
    jobs: ["데이터·BI 분석가", "소프트웨어·자동화 개발", "품질·리스크 분석", "연구·기술 기획"],
    env: "자율적으로 깊게 파고들 수 있고, 논리와 근거가 존중받는 환경." },
  A: { name: "예술형 (Artistic)", c: "#db2777", bg: "#fdf2f8", bd: "#fbcfe8",
    short: "글·디자인·아이디어 등 창의적 표현 선호",
    jobs: ["UX/UI·콘텐츠 디자이너", "카피라이터·브랜드 기획", "영상·SNS 크리에이터", "공간·상품 스타일링"],
    env: "고정된 매뉴얼보다 새로운 시도와 개성을 인정하는 유연한 환경." },
  S: { name: "사회형 (Social)", c: "#059669", bg: "#ecfdf5", bd: "#a7f3d0",
    short: "사람을 돕고 가르치며 소통·협업하는 활동 선호",
    jobs: ["인사·채용·교육(HRD)", "고객성공·상담·CS 매니저", "학원·코칭·강의", "커뮤니티·복지 운영"],
    env: "서로 돕고 피드백을 따뜻하게 주고받는 협력 중심의 조직 문화." },
  E: { name: "진취형 (Enterprising)", c: "#dc2626", bg: "#fef2f2", bd: "#fecaca",
    short: "목표 달성·설득·리드·비즈니스 확장 선호",
    jobs: ["영업·제휴·사업개발(BD)", "서비스·쇼핑몰 운영자", "프로젝트 매니저(PM)", "마케팅·팀 리더"],
    env: "성과와 추진력이 빠르게 보상받고 권한·책임이 명확한 환경." },
  C: { name: "관습형 (Conventional)", c: "#0284c7", bg: "#f0f9ff", bd: "#bae6fd",
    short: "수치·문서·규정·일정을 정확히 체계화하는 활동 선호",
    jobs: ["회계·재무·세무 실무", "총무·계약·입찰 관리", "급여·노무·데이터 정리", "품질·안전 문서 관리"],
    env: "기준과 마감 일정이 예측 가능하고 정확성이 높게 평가되는 안정적 환경." },
};

const QS = [
  { t: "R", q: "장비·공구·기계를 직접 만지거나 고쳐서 문제를 해결하는 일이 좋다." },
  { t: "I", q: "복잡한 숫자나 데이터를 뜯어보며 숨은 원인을 찾아내는 게 흥미롭다." },
  { t: "A", q: "글·이미지·레이아웃으로 나만의 느낌과 메시지를 표현하는 일이 즐겁다." },
  { t: "S", q: "다른 사람에게 쉽게 설명하거나 조언하며 성장하도록 돕는 일에 보람을 느낀다." },
  { t: "E", q: "목표를 세우고 사람들을 설득해 실제 매출·성과로 연결하는 일이 끌린다." },
  { t: "C", q: "지출 내역·일정·체크리스트를 표나 문서로 깔끔하게 정리할 때 만족감이 크다." },
  { t: "R", q: "책상 앞 문서 작업보다 현장이나 실물 작업이 더 몸에 맞는다." },
  { t: "I", q: "왜 이런 결과가 나왔는지 논문·공식 기준·원리를 끝까지 찾아보는 편이다." },
  { t: "A", q: "남들과 똑같은 템플릿보다 새로운 방식·디자인을 시도해보고 싶다." },
  { t: "S", q: "팀 분위기나 상대방의 불편을 먼저 파악해 조율하는 역할을 자주 맡는다." },
  { t: "E", q: "불확실성이 조금 있어도 새로운 사업·프로젝트를 주도하는 게 재미있다." },
  { t: "C", q: "오타·금액 오류·누락을 잡아내어 기준에 딱 맞추는 일에 자신이 있다." },
  { t: "R", q: "설계도·배선·하드웨어처럼 구조가 눈에 보이는 결과물을 다루고 싶다." },
  { t: "I", q: "엑셀 수식·스크립트·도구를 조합해 반복 작업을 자동화해보고 싶다." },
  { t: "A", q: "스토리를 기획하거나 브랜드 톤을 잡는 활동에 시간이 잘 간다." },
  { t: "S", q: "고객·후배·수강생의 질문을 차분히 해결해주는 일이 크게 부담되지 않는다." },
  { t: "E", q: "협상·제안·발표로 상대의 결정을 이끌어내는 자리에 에너지가 난다." },
  { t: "C", q: "규정·법령·계약 절차를 차근차근 확인해 리스크를 줄이는 일이 편하다." },
];

const $ = (id) => document.getElementById(id);
let idx = 0;
let ans = new Array(QS.length).fill(3);

$("type-cards").innerHTML = Object.entries(TYPES).map(([k, v]) => `
  <div class="rcard" style="--cc:${v.c};--bgc:${v.bg};--bdc:${v.bd}">
    <div class="rcode">${k}</div>
    <h3>${v.name}</h3>
    <p>${v.short}</p>
  </div>`).join("");

function renderQ() {
  const item = QS[idx];
  $("q-step").textContent = `문항 ${idx + 1} / ${QS.length}`;
  const pct = Math.round(((idx + 1) / QS.length) * 100);
  $("q-pct").textContent = `${pct}%`;
  $("q-fill").style.width = `${pct}%`;
  $("q-badge").textContent = TYPES[item.t].name;
  $("q-text").textContent = item.q;
  $("btn-prev").disabled = idx === 0;
}

function showResult() {
  const sum = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
  QS.forEach((item, i) => { sum[item.t] += ans[i]; });
  const sorted = Object.entries(sum).sort((a, b) => b[1] - a[1]);
  const [k1] = sorted[0], [k2] = sorted[1];
  const t1 = TYPES[k1], t2 = TYPES[k2];

  $("quiz-section").classList.add("hidden");
  $("overview-section").classList.add("hidden");
  $("result-section").classList.remove("hidden");
  $("res-code").textContent = `${k1}${k2} · ${t1.name.split(" ")[0]}-${t2.name.split(" ")[0]}`;
  $("res-desc").textContent = `${t1.short} + ${t2.short}`;
  $("score-bars").innerHTML = sorted.map(([k, v]) => {
    const p = Math.round((v / 15) * 100);
    return `<div class="srow"><div class="srow-top"><span>${k} · ${TYPES[k].name.split(" ")[0]}</span><span>${v} / 15</span></div><div class="strack"><div class="sfill" style="width:${p}%;background:${TYPES[k].c}"></div></div></div>`;
  }).join("");
  $("res-jobs").innerHTML = [...new Set([...t1.jobs.slice(0, 3), ...t2.jobs.slice(0, 3)])].map(j => `<li>${j}</li>`).join("");
  $("res-env").textContent = `${t1.env} 또한 ${t2.env}`;
  $("result-section").scrollIntoView({ behavior: "smooth" });
}

$("btn-start").addEventListener("click", () => {
  idx = 0; ans = new Array(QS.length).fill(3);
  $("result-section").classList.add("hidden");
  $("overview-section").classList.add("hidden");
  $("quiz-section").classList.remove("hidden");
  renderQ();
  $("quiz-section").scrollIntoView({ behavior: "smooth" });
});
document.querySelectorAll(".scale-btn").forEach(b => b.addEventListener("click", () => {
  ans[idx] = Number(b.dataset.val);
  if (idx < QS.length - 1) { idx++; renderQ(); } else showResult();
}));
$("btn-prev").addEventListener("click", () => { if (idx > 0) { idx--; renderQ(); } });
$("btn-reset").addEventListener("click", () => $("btn-start").click());
$("btn-retry").addEventListener("click", () => $("btn-start").click());
$("btn-copy").addEventListener("click", async () => {
  const txt = `[직업흥미 6유형] ${$("res-code").textContent}\n${$("res-desc").textContent}`;
  try { await navigator.clipboard.writeText(txt); $("btn-copy").textContent = "복사 완료!"; } catch { prompt("복사하세요:", txt); }
});
