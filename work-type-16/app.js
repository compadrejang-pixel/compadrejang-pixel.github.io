const QUESTIONS = [
  { dim: "EI", dir: 1, text: "회의나 협업 자리에서 먼저 아이디어를 꺼내며 대화를 이끌 때 에너지가 난다." },
  { dim: "EI", dir: -1, text: "긴 회의보다 혼자 집중해서 문서나 자료를 정리할 때 업무 효율이 훨씬 높다." },
  { dim: "EI", dir: 1, text: "새로운 부서나 동료와 빠르게 친해져 네트워크를 넓히는 편이다." },
  { dim: "SN", dir: -1, text: "추상적 아이디어보다 지금 당장 검증 가능한 수치·사례·매뉴얼을 먼저 찾는다." },
  { dim: "SN", dir: 1, text: "현재 업무 방식이 불편하면 '다른 구조로 바꿀 수 있을까?'를 자주 떠올린다." },
  { dim: "SN", dir: 1, text: "세부 절차보다 큰 흐름과 앞으로 생길 변화 가능성을 먼저 파악한다." },
  { dim: "TF", dir: -1, text: "피드백할 때 상대의 기분보다 문제의 원인과 해결 기준을 먼저 말한다." },
  { dim: "TF", dir: 1, text: "결론이 맞아도 팀 분위기나 상대가 느낄 부담을 함께 고려해 표현한다." },
  { dim: "TF", dir: 1, text: "팀워크가 흔들리면 성과 목표만큼 관계 회복에 시간을 쓰는 편이다." },
  { dim: "JP", dir: -1, text: "마감 일정과 체크리스트를 미리 정해두어야 마음이 편하고 집중이 잘 된다." },
  { dim: "JP", dir: 1, text: "정해진 계획대로만 가기보다 상황 변화에 맞춰 유연하게 조정하는 편이 맞다." },
  { dim: "JP", dir: -1, text: "업무 파일·폴더·메모를 나만의 규칙으로 정리해두는 편이다." },
];

const GROUP_THEME = {
  NT: { label: "분석·전략형", dark: "#1e1b4b", main: "#4f46e5", bg: "#eef2ff", bd: "#c7d2fe", img: "group_nt.jpg" },
  NF: { label: "공감·비전형", dark: "#064e3b", main: "#059669", bg: "#ecfdf5", bd: "#a7f3d0", img: "group_nf.jpg" },
  SJ: { label: "실무·안정형", dark: "#0c4a6e", main: "#0284c7", bg: "#f0f9ff", bd: "#bae6fd", img: "group_sj.jpg" },
  SP: { label: "실행·유연형", dark: "#78350f", main: "#d97706", bg: "#fffbeb", bd: "#fde68a", img: "group_sp.jpg" },
};

const DIM_LABELS = {
  EI: ["외향성(E) ↔ 내향성(I)", "외향(E)", "내향(I)"],
  SN: ["직관(N) ↔ 감각(S)", "직관(N)", "감각(S)"],
  TF: ["감정(F) ↔ 사고(T)", "감정(F)", "사고(T)"],
  JP: ["인식(P) ↔ 판단(J)", "인식(P)", "판단(J)"],
};

const TYPES = {
  INTJ: { g: "NT", name: "전략적 설계자", tags: ["#시스템설계", "#효율덕후"], stats: [95, 80, 58, 72], luckyIcon: "📓",
    tagline: "장기 목표를 구조화하고 비효율을 찾아 시스템을 개선하는 타입",
    strengths: ["복잡한 과제를 핵심 우선순위로 빠르게 분해", "기준과 데이터 중심의 일관된 의사결정", "독립적으로 완성도 높은 결과물을 끝까지 구현"],
    caution: "주의: 본인 기준이 명확해 동료가 '차가움'으로 느낄 수 있으니 배경과 이유를 한 줄 더 공유해 보세요.",
    peer: ["ENTP", "INTP"], boss: ["ENTJ", "ISTJ"], junior: ["ISTP", "ENFP"],
    stress: "1~2시간 방해 없는 개인 시간 확보 후, 머릿속 할 일을 목록으로 덜어내고 산책·독서로 환기합니다.",
    lucky: "네이비 하드커버 노트 & 가는 흑색 젤펜" },
  INTP: { g: "NT", name: "원리 탐구가", tags: ["#논리검증", "#독학마스터"], stats: [92, 65, 55, 76], luckyIcon: "🎧",
    tagline: "기존 관행을 질문하고 더 나은 논리와 구조를 설계하는 타입",
    strengths: ["복잡한 문제의 숨은 원인을 정확히 포착", "새로운 도구·기술을 빠르게 독학해 적용", "편견 없는 객관적 검토와 디버깅 강점"],
    caution: "주의: 더 나은 답을 찾다 마감을 넘기기 쉬우니 80% 수준에서 1차 공유하는 습관이 도움이 됩니다.",
    peer: ["ENTJ", "INFJ"], boss: ["INTJ", "ENTP"], junior: ["ESTJ", "ISFJ"],
    stress: "외부 알림을 잠시 끄고 흥미로운 지식 콘텐츠를 가볍게 보거나 수면 시간을 먼저 복구합니다.",
    lucky: "무광 스테인리스 텀블러 & 노이즈캔슬링 이어폰" },
  ENTJ: { g: "NT", name: "목표 추진 리더", tags: ["#결단력", "#성과집중"], stats: [90, 95, 74, 78], luckyIcon: "☕",
    tagline: "큰 방향을 세우고 자원을 배치해 성과로 연결하는 타입",
    strengths: ["결단력과 빠른 우선순위 판단", "비효율적인 프로세스를 과감히 단순화", "목표 달성을 위한 일정·역할 조율 능력"],
    caution: "주의: 속도 중심으로 밀어붙이면 팀 피로도가 커질 수 있어, 중간 점검 때 '어려운 점'을 먼저 물어보세요.",
    peer: ["INTP", "ENFP"], boss: ["ESTJ", "INTJ"], junior: ["ISFJ", "ISTJ"],
    stress: "고강도 유산소·근력 운동이나 확실히 끝나는 작은 정리 과제로 성취감을 즉시 회복합니다.",
    lucky: "가죽 카드지갑 & 아메리카노 한 잔" },
  ENTP: { g: "NT", name: "아이디어 기획자", tags: ["#브레인스토밍", "#판바꾸기"], stats: [94, 68, 82, 80], luckyIcon: "🗒️",
    tagline: "서로 다른 개념을 연결해 새 기회를 만드는 타입",
    strengths: ["신규 기획·마케팅·문제 해결 아이디어 발산", "변화 상황에서 빠른 임기응변", "틀에 박힌 회의에 활력을 불어넣음"],
    caution: "주의: 벌여둔 일이 많아지기 쉬우니 진행 과제 3개까지만 집중하고 마무리 담당과 짝을 이루세요.",
    peer: ["INTJ", "INFJ"], boss: ["ENTJ", "ENFP"], junior: ["ISTJ", "ISFJ"],
    stress: "일상과 다른 장소(카페/전시회)에서 가볍게 환기하거나 마음 편한 지인과 대화로 충전합니다.",
    lucky: "포인트 컬러 스티커 메모지 & 민트 캔디" },
  INFJ: { g: "NF", name: "통찰 조율가", tags: ["#맥락읽기", "#조용한리더"], stats: [86, 72, 84, 68], luckyIcon: "🍵",
    tagline: "사람과 일의 의미를 연결하며 조용히 방향을 잡는 타입",
    strengths: ["말 이면의 니즈와 팀 분위기 변화를 민감하게 포착", "장기 비전과 가치 중심의 문서화·기획", "깊은 신뢰 관계를 바탕으로 한 조율"],
    caution: "주의: 갈등을 혼자 감당하다 소진되기 쉬우니 업무 한계선(가능 범위)을 초기에 부드럽게 말하세요.",
    peer: ["ENFP", "INTJ"], boss: ["ENFJ", "INTP"], junior: ["ESTP", "ESFJ"],
    stress: "조용한 공간에서 하루 기록을 글로 정리하고, 따뜻한 차와 함께 디지털 기기를 잠시 멀리합니다.",
    lucky: "우드톤 책상 조명 & 허브티 티백" },
  INFP: { g: "NF", name: "가치 크리에이터", tags: ["#스토리감각", "#깊은몰입"], stats: [82, 62, 78, 70], luckyIcon: "🧴",
    tagline: "진정성 있는 메시지와 세심한 배려로 일에 온기를 더하는 타입",
    strengths: ["콘텐츠·브랜딩·문장 표현에서 높은 공감력", "동료의 작은 변화를 알아채는 배려", "의미 있는 목표에서 발휘되는 깊은 몰입"],
    caution: "주의: 부정적 피드백을 인격 평가로 받아들이기 쉬우니 '행동·산출물'에 대한 의견으로 분리해 보세요.",
    peer: ["ENFJ", "ENFP"], boss: ["INFJ", "ENFJ"], junior: ["ESTJ", "ISTJ"],
    stress: "좋아하는 음악을 들으며 걷거나 짧은 일기·드로잉으로 감정을 안전한 방식으로 표현합니다.",
    lucky: "패브릭 파우치 & 잔잔한 향의 핸드크림" },
  ENFJ: { g: "NF", name: "성장 촉진 리더", tags: ["#코칭장인", "#분위기조율"], stats: [80, 82, 95, 72], luckyIcon: "☕",
    tagline: "팀원 강점을 끌어올리며 공동의 목표를 이루는 타입",
    strengths: ["명확한 공감 소통과 회의 퍼실리테이션", "신규 팀원 온보딩·코칭 능력", "관계 갈등을 건설적 대화로 전환"],
    caution: "주의: 남을 먼저 챙기다 본인 업무가 밀릴 수 있어 주간 일정에 '내 핵심 업무 블록'을 먼저 고정하세요.",
    peer: ["INFP", "ENTJ"], boss: ["INFJ", "ESTJ"], junior: ["ISTP", "INTP"],
    stress: "의미 있는 지인과 식사하거나, 잠시라도 부탁·일정을 줄이고 온전히 나를 위한 저녁 시간을 확보합니다.",
    lucky: "따뜻한 베이지 머그컵 & 립밤" },
  ENFP: { g: "NF", name: "긍정 에너지 기획가", tags: ["#확산력", "#네트워킹"], stats: [88, 66, 92, 82], luckyIcon: "🍋",
    tagline: "새로운 시도와 사람 사이의 연결에서 동력을 얻는 타입",
    strengths: ["브랜딩·캠페인·네트워킹의 뛰어난 확산력", "막힌 분위기에 새로운 대안 제시", "다양한 배경의 동료와 빠른 협업"],
    caution: "주의: 반복 문서·정산 업무를 미루기 쉬우니 매일 오전 25분 타이머로 단순 업무부터 끝내보세요.",
    peer: ["INTJ", "INFJ"], boss: ["ENTP", "ENFJ"], junior: ["ISTJ", "ISFJ"],
    stress: "답답한 책상을 벗어나 점심 산책·새 카페 탐방처럼 작은 환경 변화로 기분을 전환합니다.",
    lucky: "밝은 컬러 키링 & 시트러스 탄산수" },
  ISTJ: { g: "SJ", name: "신뢰의 기준 관리자", tags: ["#마감준수", "#데이터신뢰"], stats: [72, 92, 62, 80], luckyIcon: "⌚",
    tagline: "약속된 기준과 절차를 흔들림 없이 완수하는 타입",
    strengths: ["높은 정확성과 마감 준수율", "데이터·규정·매뉴얼 기반의 일관된 관리", "돌발 상황에서도 침착한 기본기 유지"],
    caution: "주의: 급작스러운 방향 변경에 스트레스를 느끼므로 변화 시 '이유와 새 기준'을 먼저 문서화하세요.",
    peer: ["ESTJ", "ISFJ"], boss: ["ENTJ", "ISTJ"], junior: ["ENFP", "ENTP"],
    stress: "익숙하고 조용한 루틴(정리·가벼운 운동·충분한 수면)을 지키며 머릿속 변수를 줄입니다.",
    lucky: "깔끔한 블랙 데스크 매트 & 손목시계" },
  ISFJ: { g: "SJ", name: "세심한 운영 서포터", tags: ["#디테일케어", "#든든한지원"], stats: [68, 86, 86, 74], luckyIcon: "🧣",
    tagline: "보이지 않는 빈틈을 챙기며 팀의 안정감을 높이는 타입",
    strengths: ["팀원이 놓친 세부 사항과 일정 선제 지원", "상대 입장을 배려한 친절한 응대·문서화", "꾸준한 성실성과 높은 신뢰도"],
    caution: "주의: 거절이 어려워 과부하될 수 있으니 '진행 중인 우선순위'를 보여주고 조율하세요.",
    peer: ["ESFJ", "ISTJ"], boss: ["ENFJ", "ISTJ"], junior: ["ENTP", "ESTP"],
    stress: "마음 편한 소수의 사람과 이야기하거나 좋아하는 드라마·따뜻한 목욕으로 긴장을 풉니다.",
    lucky: "부드러운 무릎담요 & 따뜻한 보온병" },
  ESTJ: { g: "SJ", name: "체계적 실행 매니저", tags: ["#일정관리", "#체크리스트"], stats: [76, 96, 76, 78], luckyIcon: "📅",
    tagline: "역할·일정·품질을 깔끔하게 관리해 조직을 움직이는 타입",
    strengths: ["명확한 업무 분장과 진행률 추적", "규정·예산·품질을 놓치지 않는 관리력", "문제 발생 시 즉각적인 실행 대책 마련"],
    caution: "주의: 기대하는 기준이 사람마다 다를 수 있으니 결과물 샘플이나 체크리스트를 먼저 공유하세요.",
    peer: ["ISTJ", "ENTJ"], boss: ["ENTJ", "ESTJ"], junior: ["INFP", "ENFP"],
    stress: "해야 할 일을 끝낸 뒤 운동이나 취미로 에너지를 발산하고, 휴일에는 업무 알림을 과감히 끕니다.",
    lucky: "주간 플래너 & 실버 볼펜" },
  ESFJ: { g: "SJ", name: "화합형 운영 매니저", tags: ["#소통연결", "#팀케어"], stats: [70, 84, 94, 76], luckyIcon: "🍪",
    tagline: "사람들의 컨디션과 일정을 챙기며 협업을 매끄럽게 하는 타입",
    strengths: ["원활한 부서 간 소통과 분위기 메이킹", "고객·파트너 응대에서의 뛰어난 세심함", "실무 일정과 행사 운영을 빠짐없이 챙김"],
    caution: "주의: 주변 평가에 지나치게 신경 쓰기 쉬우니 '내 기준의 잘한 점 1가지'를 스스로 먼저 기록하세요.",
    peer: ["ISFJ", "ESFP"], boss: ["ENFJ", "ESTJ"], junior: ["INTP", "ISTP"],
    stress: "좋아하는 동료·가족과 맛있는 식사를 하며 수다를 떨고, 감사를 주고받으며 활력을 채웁니다.",
    lucky: "미니 간식 파우치 & 화이트 머그컵" },
  ISTP: { g: "SP", name: "현장 해결 스페셜리스트", tags: ["#트러블슈팅", "#실용주의"], stats: [78, 88, 54, 86], luckyIcon: "🛠️",
    tagline: "군더더기 없이 핵심 도구로 문제를 바로 고치는 타입",
    strengths: ["위기·장애 상황에서 침착한 원인 진단", "도구·장비·시스템 활용 능력 우수", "불필요한 절차를 줄이는 실용주의"],
    caution: "주의: 진행 상황을 말로 안 올려 오해가 생기기 쉬우니 하루 한 줄 '완료/진행'만 공유해도 신뢰가 오릅니다.",
    peer: ["ESTP", "INTJ"], boss: ["ISTP", "ENTJ"], junior: ["ESFJ", "ISFJ"],
    stress: "드라이브, 운동, 장비 세팅 등 손과 몸을 쓰며 혼자 몰입할 수 있는 활동으로 회복합니다.",
    lucky: "미니 멀티툴 & 아이스 아메리카노" },
  ISFP: { g: "SP", name: "감각적 실무 아티스트", tags: ["#디테일감각", "#유연함"], stats: [72, 74, 80, 82], luckyIcon: "🌿",
    tagline: "조용히 자신의 속도로 완성도와 미감을 챙기는 타입",
    strengths: ["디자인·UI·현장 디테일 감각이 뛰어남", "갈등을 키우지 않는 유연하고 부드러운 태도", "현실적 문제에 대한 실용적 감각"],
    caution: "주의: 압박이 심한 회의에서는 의견이 뒤로 밀릴 수 있으니 미리 짧은 메모로 생각을 정리해 두세요.",
    peer: ["ESFP", "INFJ"], boss: ["ENFJ", "ISFP"], junior: ["ESTJ", "ISTJ"],
    stress: "자연 풍경이 보이는 곳을 걷거나 좋아하는 플레이리스트, 맛있는 디저트로 오감을 채웁니다.",
    lucky: "향기 좋은 핸드미스트 & 에코백" },
  ESTP: { g: "SP", name: "실전 돌파형 액션가", tags: ["#즉시실행", "#현장협상"], stats: [74, 94, 84, 88], luckyIcon: "🕶️",
    tagline: "직접 부딪히며 빠른 피드백으로 기회를 잡는 타입",
    strengths: ["영업·현장 협상·돌발 대응에 매우 강함", "복잡한 상황을 단순화해 즉시 행동", "높은 에너지와 현실 감각"],
    caution: "주의: 장기 문서·계약 조항 확인을 건너뛰기 쉬우니 서명 전 체크리스트로 한 번 더 확인하세요.",
    peer: ["ISTP", "ESFP"], boss: ["ENTJ", "ESTP"], junior: ["ISTJ", "ISFJ"],
    stress: "스포츠·여행·액티비티처럼 속도감 있고 결과가 바로 보이는 활동으로 답답함을 날립니다.",
    lucky: "스포티한 텀블러 & 선글라스" },
  ESFP: { g: "SP", name: "현장 분위기 메이커", tags: ["#에너지부스터", "#소통강자"], stats: [66, 78, 95, 86], luckyIcon: "🎨",
    tagline: "긍정적인 에너지로 사람과 현장을 살아 움직이게 하는 타입",
    strengths: ["발표·고객 응대·팀 행사에서 뛰어난 존재감", "유연한 적응력과 빠른 현장 분위기 파악", "지치기 쉬운 프로젝트에 활력 유지"],
    caution: "주의: 세부 예산·기한 관리가 느슨해지기 쉬우니 주간 마감 알림을 캘린더에 자동 설정해 두세요.",
    peer: ["ESFJ", "ISFP"], boss: ["ENFP", "ESFJ"], junior: ["ISTJ", "INTJ"],
    stress: "좋아하는 사람들과 웃고 움직이는 시간, 음악·공연·짧은 외출이 가장 빠른 충전법입니다.",
    lucky: "컬러풀한 볼펜 & 좋아하는 향수 미니어처" },
};

let currentIdx = 0;
let answers = new Array(QUESTIONS.length).fill(null);
let activeGroup = "ALL";

const $ = (id) => document.getElementById(id);
const quizSec = $("quiz-section");
const expSec = $("explorer-section");
const resSec = $("result-section");

function safeUpdateUrl(code) {
  try {
    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      const url = new URL(window.location.href);
      url.searchParams.set("t", code);
      window.history.replaceState({}, "", url.toString());
    }
  } catch (_) {}
}

function setMode(mode) {
  document.querySelectorAll(".mode-tab").forEach(b => b.classList.toggle("active", b.dataset.mode === mode));
  resSec.classList.add("hidden");
  if (mode === "quiz") {
    expSec.classList.add("hidden");
    quizSec.classList.remove("hidden");
    currentIdx = 0;
    answers = new Array(QUESTIONS.length).fill(null);
    renderQuestion();
  } else {
    quizSec.classList.add("hidden");
    expSec.classList.remove("hidden");
  }
}

function renderTypeGrid() {
  const entries = Object.entries(TYPES).filter(([, info]) => activeGroup === "ALL" || info.g === activeGroup);
  $("type-grid").innerHTML = entries.map(([code, info]) => {
    const th = GROUP_THEME[info.g];
    return `<button class="type-chip" type="button" data-type="${code}" style="--chip-c:${th.main};--chip-bg:${th.bg};--chip-bd:${th.bd}">
      <img src="${th.img}" alt="${th.label} 캐릭터" class="chip-avatar" />
      <strong>${code}</strong>
      <span class="chip-name">${info.name}</span>
      <div class="chip-tags">${info.tags.map(t => `<span class="chip-tag">${t}</span>`).join("")}</div>
    </button>`;
  }).join("");
  $("type-grid").querySelectorAll(".type-chip").forEach(btn => {
    btn.addEventListener("click", () => {
      showResult(btn.dataset.type, null);
    });
  });
}

function renderQuestion() {
  const q = QUESTIONS[currentIdx];
  $("q-step").textContent = `문항 ${currentIdx + 1} / ${QUESTIONS.length}`;
  const pct = Math.round(((currentIdx + 1) / QUESTIONS.length) * 100);
  $("q-pct").textContent = `${pct}%`;
  $("q-fill").style.width = `${pct}%`;
  $("q-dim-badge").textContent = `핵심 지표 · ${DIM_LABELS[q.dim][0]}`;
  $("q-text").textContent = q.text;
  $("btn-prev").disabled = currentIdx === 0;
  document.querySelectorAll(".scale-btn").forEach(b => b.classList.toggle("selected", Number(b.dataset.val) === answers[currentIdx]));
}

function computeResult() {
  const raw = { EI: 0, SN: 0, TF: 0, JP: 0 };
  QUESTIONS.forEach((q, i) => { raw[q.dim] += (answers[i] ?? 0) * q.dir; });
  const pct = {
    EI: Math.round(((raw.EI + 6) / 12) * 100),
    SN: Math.round(((raw.SN + 6) / 12) * 100),
    TF: Math.round(((raw.TF + 6) / 12) * 100),
    JP: Math.round(((raw.JP + 6) / 12) * 100),
  };
  const code = (raw.EI >= 0 ? "E" : "I") + (raw.SN >= 0 ? "N" : "S") + (raw.TF >= 0 ? "F" : "T") + (raw.JP >= 0 ? "P" : "J");
  return { code, pct };
}

function renderMatchChips(codes) {
  return codes.map(c => {
    const info = TYPES[c];
    const th = GROUP_THEME[info.g];
    return `<button class="match-chip" type="button" data-type="${c}"><img src="${th.img}" alt="" /><span>${c} · ${info.name}</span></button>`;
  }).join("");
}

function showResult(code, pctObj) {
  const info = TYPES[code];
  if (!info) return;
  const th = GROUP_THEME[info.g];
  expSec.classList.add("hidden");
  quizSec.classList.add("hidden");
  resSec.classList.remove("hidden");
  resSec.style.setProperty("--theme-dark", th.dark);
  resSec.style.setProperty("--theme-main", th.main);

  $("res-avatar").innerHTML = `<img src="${th.img}" alt="${th.label} 캐릭터" />`;
  $("res-group").textContent = th.label;
  $("res-code").textContent = code;
  $("res-name").textContent = info.name;
  $("res-tagline").textContent = info.tagline;
  $("res-strengths").innerHTML = info.strengths.map(s => `<li>${s}</li>`).join("");
  $("res-caution").textContent = info.caution;
  $("res-peer").innerHTML = renderMatchChips(info.peer);
  $("res-boss").innerHTML = renderMatchChips(info.boss);
  $("res-junior").innerHTML = renderMatchChips(info.junior);
  $("res-stress").textContent = info.stress;
  $("res-lucky-icon").textContent = info.luckyIcon;
  $("res-lucky").textContent = info.lucky;

  resSec.querySelectorAll(".match-chip").forEach(ch => {
    ch.addEventListener("click", () => showResult(ch.dataset.type, null));
  });

  const statNames = ["기획·분석", "실행·완수", "소통·협업", "유연·회복"];
  $("res-stats").innerHTML = statNames.map((nm, i) => `
    <div class="stat-item">
      <div class="stat-top"><span>${nm}</span><span>${info.stats[i]}</span></div>
      <div class="stat-track"><div class="stat-fill" style="width:${info.stats[i]}%"></div></div>
    </div>`).join("");

  const box = $("scores-box");
  if (pctObj) {
    box.classList.remove("hidden");
    box.innerHTML = Object.entries(pctObj).map(([dim, p]) => {
      const [, leftLbl, rightLbl] = DIM_LABELS[dim];
      return `<div class="score-row">
        <div class="score-labels"><span>${leftLbl} ${p}%</span><span>${100 - p}% ${rightLbl}</span></div>
        <div class="score-bar"><div class="score-left" style="width:${p}%"></div></div>
      </div>`;
    }).join("");
  } else {
    box.classList.add("hidden");
  }

  safeUpdateUrl(code);
  $("mode-tabs").scrollIntoView({ behavior: "smooth" });
}

document.querySelectorAll(".mode-tab").forEach(b => b.addEventListener("click", () => setMode(b.dataset.mode)));
document.querySelectorAll(".filter-chip").forEach(b => b.addEventListener("click", () => {
  activeGroup = b.dataset.group;
  document.querySelectorAll(".filter-chip").forEach(c => c.classList.toggle("active", c === b));
  renderTypeGrid();
}));

$("btn-mode-quiz").addEventListener("click", () => { setMode("quiz"); $("mode-tabs").scrollIntoView({ behavior: "smooth" }); });
$("btn-mode-pick").addEventListener("click", () => { setMode("pick"); $("mode-tabs").scrollIntoView({ behavior: "smooth" }); });
$("btn-back-grid").addEventListener("click", () => { setMode("pick"); $("mode-tabs").scrollIntoView({ behavior: "smooth" }); });

document.querySelectorAll(".scale-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    answers[currentIdx] = Number(btn.dataset.val);
    if (currentIdx < QUESTIONS.length - 1) {
      currentIdx += 1;
      renderQuestion();
    } else {
      const { code, pct } = computeResult();
      showResult(code, pct);
    }
  });
});

$("btn-prev").addEventListener("click", () => { if (currentIdx > 0) { currentIdx -= 1; renderQuestion(); } });
$("btn-reset-quiz").addEventListener("click", () => setMode("quiz"));
$("btn-retry").addEventListener("click", () => { setMode("quiz"); $("mode-tabs").scrollIntoView({ behavior: "smooth" }); });

$("btn-copy").addEventListener("click", async () => {
  const code = $("res-code").textContent;
  const info = TYPES[code];
  const txt = `[직장생활 16유형] ${code} · ${info.name}\n- 잘 맞는 동료: ${info.peer.join(", ")}\n- 좋은 상사: ${info.boss.join(", ")}\n- 좋은 후배: ${info.junior.join(", ")}\n- 행운 아이템: ${info.lucky}`;
  try {
    await navigator.clipboard.writeText(txt);
    $("btn-copy").textContent = "복사 완료!";
    setTimeout(() => ($("btn-copy").textContent = "결과 링크·요약 복사"), 1800);
  } catch {
    prompt("아래 내용을 복사하세요:", txt);
  }
});

renderTypeGrid();
try {
  const initType = new URLSearchParams(window.location.search).get("t")?.toUpperCase();
  if (initType && TYPES[initType]) showResult(initType, null);
} catch (_) {}
