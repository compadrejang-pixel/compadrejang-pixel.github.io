const STYLES = {
  competing: { name: "경쟁형 (Competing)", desc: "원칙과 목표를 분명히 세우고 신속하게 결론을 미는 스타일.",
    best: "긴급 의사결정, 안전·규정 위반 방지, 예산 한계처럼 양보하기 어려운 상황.",
    caution: "지나치면 동료가 방어적으로 변할 수 있으니 결론 전에 상대 의견을 1분 먼저 요약해 주세요." },
  collaborating: { name: "협업형 (Collaborating)", desc: "서로의 핵심 니즈를 모두 충족하는 제3의 대안을 함께 찾는 스타일.",
    best: "장기 파트너십, 핵심 제품/전략 기획, 부서 간 구조적 갈등 해결.",
    caution: "사소한 일정·실무 문제까지 길게 논의하면 회의 피로도가 커질 수 있습니다." },
  compromising: { name: "타협형 (Compromising)", desc: "서로 한 발씩 양보해 실용적인 중간 지점에서 빠르게 합의하는 스타일.",
    best: "마감이 촉박하거나 두 입장의 중요도가 비슷한 협상 상황.",
    caution: "매번 반반만 나누다 보면 근본 원인이 남아 갈등이 재발할 수 있습니다." },
  avoiding: { name: "회피형 (Avoiding)", desc: "당장의 충돌을 피하고 감정이 가라앉을 때까지 시점을 미루는 스타일.",
    best: "감정이 과열된 순간, 중요도가 낮은 일, 추가 자료 확인이 필요한 경우.",
    caution: "반복되면 문제가 누적되므로 '내일 오후 2시에 다시 논의하자'처럼 재논의 시점을 지정하세요." },
  accommodating: { name: "수용형 (Accommodating)", desc: "관계 유지와 팀 화합을 우선하며 상대 제안을 받아들이는 스타일.",
    best: "상대에게 훨씬 중요한 사안, 신뢰 적립이 필요한 초기 협업, 본인 실수 인정 시.",
    caution: "계속 양보하면 업무 과부하와 내적 불만이 쌓이니 핵심 기준 1가지는 미리 지켜 두세요." },
};

const QS = [
  { s: "competing", q: "핵심 기준이나 원칙이 맞다고 확신하면 끝까지 내 안을 관철하려 한다." },
  { s: "collaborating", q: "양쪽 주장을 모두 듣고 둘 다 납득할 새로운 대안을 찾는 편이다." },
  { s: "compromising", q: "시간이 부족하면 서로 조금씩 양보해서 빨리 합의하는 게 낫다." },
  { s: "avoiding", q: "회의 분위기가 날카로워지면 당장 맞서기보다 일단 한발 물러난다." },
  { s: "accommodating", q: "크게 문제 될 일이 아니면 상대 의견대로 진행해 분위기를 지킨다." },
  { s: "competing", q: "결론이 미뤄지는 걸 싫어해서 필요하면 단호하게 방향을 정한다." },
  { s: "collaborating", q: "이견의 표면보다 상대가 진짜 걱정하는 이유를 먼저 캐묻는 편이다." },
  { s: "compromising", q: "완벽한 합의보다 실행 가능한 중간안을 택할 때가 많다." },
  { s: "avoiding", q: "지금 말해서 해결 안 될 일이라면 굳이 꺼내지 않고 넘어간다." },
  { s: "accommodating", q: "팀 화합이 깨질까 봐 내 불편함을 참고 넘어간 적이 꽤 있다." },
];

const $ = (id) => document.getElementById(id);
let idx = 0, scores = {};

function startQuiz() {
  idx = 0; scores = { competing:0, collaborating:0, compromising:0, avoiding:0, accommodating:0 };
  $("result-section").classList.add("hidden");
  $("quiz-section").classList.remove("hidden");
  renderQ();
  $("quiz-section").scrollIntoView({ behavior: "smooth" });
}
function renderQ() {
  const item = QS[idx];
  $("q-step").textContent = `문항 ${idx + 1} / ${QS.length}`;
  const pct = Math.round(((idx + 1) / QS.length) * 100);
  $("q-pct").textContent = `${pct}%`; $("q-fill").style.width = `${pct}%`;
  $("q-badge").textContent = STYLES[item.s].name.split(" ")[0];
  $("q-text").textContent = item.q;
}
function showResult() {
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const [topKey] = sorted[0];
  const info = STYLES[topKey];
  $("quiz-section").classList.add("hidden");
  $("result-section").classList.remove("hidden");
  $("res-title").textContent = info.name;
  $("res-desc").textContent = info.desc;
  $("res-best").textContent = info.best;
  $("res-caution").textContent = info.caution;
  $("score-bars").innerHTML = sorted.map(([k, v]) => {
    const p = Math.round((v / 10) * 100);
    return `<div class="srow"><div class="srow-top"><span>${STYLES[k].name}</span><span>${v} / 10</span></div><div class="strack"><div class="sfill" style="width:${p}%"></div></div></div>`;
  }).join("");
  $("result-section").scrollIntoView({ behavior: "smooth" });
}

$("btn-start").addEventListener("click", startQuiz);
$("btn-retry").addEventListener("click", startQuiz);
document.querySelectorAll(".scale-btn").forEach(b => b.addEventListener("click", () => {
  scores[QS[idx].s] += Number(b.dataset.val);
  if (idx < QS.length - 1) { idx++; renderQ(); } else showResult();
}));
