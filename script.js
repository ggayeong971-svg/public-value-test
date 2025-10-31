const form = document.getElementById("quizForm");
const resultBox = document.getElementById("result");
const resetBtn = document.getElementById("resetBtn");

// 이전 결과 표시
window.onload = () => {
  const lastResult = localStorage.getItem("publicValueResult");
  if (lastResult) {
    resultBox.innerText = `이전 결과: ${lastResult}`;
  }
};

// 결과 계산
form.addEventListener("submit", (e) => {
  e.preventDefault();

  let total = 0;
  for (let i = 1; i <= 5; i++) {
    const selected = document.querySelector(`input[name="q${i}"]:checked`);
    if (selected) total += parseInt(selected.value);
  }

  // 문항을 모두 선택하지 않았을 때 경고
  const allSelected = [1,2,3,4,5].every(i => document.querySelector(`input[name="q${i}"]:checked`));
  if (!allSelected) {
    resultBox.innerText = "👉 모든 문항에 답해주세요.";
    return;
  }

  let message = "";
  // 총점: 0 ~ 20 (문항 5개 × 최대 4점)
  if (total >= 17) message = "🌟 매우 높음: 공직가치가 매우 높은 편입니다!";
  else if (total >= 13) message = "🙂 높음: 공직가치 의식이 좋은 편이에요.";
  else if (total >= 9) message = "😐 보통: 공직가치 인식에 개선 여지가 있어요.";
  else if (total >= 5) message = "⚠️ 낮음: 공직가치 인식 강화를 권장해요.";
  else message = "❗ 매우 낮음: 공직가치에 대해 진지한 성찰이 필요해요.";

  resultBox.innerText = message;
  localStorage.setItem("publicValueResult", message);
});

// 초기화 버튼
resetBtn.addEventListener("click", () => {
  localStorage.removeItem("publicValueResult");
  resultBox.innerText = "";
  form.reset();
});
