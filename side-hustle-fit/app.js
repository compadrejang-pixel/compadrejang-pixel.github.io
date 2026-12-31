const MODELS = [
  { id: "digital", name: "디지털 템플릿·PDF 판매 (크몽·Gumroad)", styles: ["digital"], cap: ["zero","mid","high"], time: ["low","mid","high"],
    desc: "한 번 제작하면 결제 즉시 자동 발송되어 재고·CS 부담이 가장 낮습니다. 실무 엑셀·가이드북·노션 양식에 유리합니다." },
  { id: "blog", name: "정보성 블로그·웹앱 (티스토리·AdSense)", styles: ["content"], cap: ["zero","mid","high"], time: ["low","mid","high"],
    desc: "법령·생활정보·무료 계산기를 꾸준히 누적해 광고 수익을 만드는 장기형 모델입니다." },
  { id: "creator", name: "SNS·체험단·협찬 정산형", styles: ["content","service"], cap: ["zero","mid","high"], time: ["mid","high"],
    desc: "채널 성장까지 시간이 걸리지만, 3.3% 원천징수 및 기타소득(실효 8.8%) 정산 관리가 핵심입니다." },
  { id: "ecom", name: "스마트스토어·위탁·리셀 커머스", styles: ["commerce"], cap: ["mid","high"], time: ["mid","high"],
    desc: "플랫폼 수수료·광고비·반품률·VAT를 반드시 함께 계산해야 실질 마진이 남습니다." },
  { id: "delivery", name: "배달·용역·단기 프로젝트", styles: ["service"], cap: ["zero","mid"], time: ["low","mid","high"],
    desc: "즉시 현금흐름이 생기지만, 유류비·수수료·3.3% 차감 후 실질 시급을 2027 최저임금(10,700원)과 비교해야 합니다." },
  { id: "global", name: "글로벌 영문 디지털 판매 (Gumroad 등)", styles: ["digital"], cap: ["zero","mid"], time: ["low","mid","high"],
    desc: "한국 시장보다 수요가 넓고 달러로 정산받습니다. 매크로 없는 .xlsx·PDF 영문판이 유리합니다." },
];

document.getElementById("btn-calc").addEventListener("click", () => {
  const time = document.getElementById("in-time").value;
  const cap = document.getElementById("in-cap").value;
  const style = document.getElementById("in-style").value;
  const job = document.getElementById("in-job").value;

  const scored = MODELS.map(m => {
    let s = 45;
    if (m.styles.includes(style)) s += 32;
    if (m.cap.includes(cap)) s += 13;
    if (m.time.includes(time)) s += 10;
    return { ...m, score: Math.min(98, s) };
  }).sort((a, b) => b.score - a.score);

  document.getElementById("rank-list").innerHTML = scored.map((m, i) => `
    <div class="rank-item">
      <div class="rank-top">
        <span class="rank-name">${i + 1}위 · ${m.name}</span>
        <span class="rank-score">적합도 ${m.score}%</span>
      </div>
      <div class="rbar"><div class="rfill" style="width:${m.score}%"></div></div>
      <p>${m.desc}</p>
    </div>`).join("");

  document.getElementById("tax-alert").innerHTML = job === "emp"
    ? "<strong>직장인 겸업 필수 체크:</strong> 부업 소득은 본업 근로소득과 합산과세됩니다. 사업자등록은 개시일 20일 내(부가가치세법 제8조), 보수 외 소득 연 2,000만 원 초과 시 건강보험 추가 보험료(건보법 시행령 제41조제4항, 시행 2026-12-24) 기준을 반드시 확인하세요."
    : "<strong>전업·프리랜서 필수 체크:</strong> 일반과세(10%) vs 간이과세(연 1억 400만 원 미만)·납부면제(4,800만 원 미만), 적격증빙 비율 및 3.3% 기납부세액 공제를 함께 관리하세요. 세무 자문이 아닙니다.";

  const sec = document.getElementById("result-section");
  sec.classList.remove("hidden");
  sec.scrollIntoView({ behavior: "smooth" });
});
