/**
 * Optional score tally for review lessons.
 * Requires #review-summary on the page and .quiz[data-answer] blocks.
 */
(function () {
  const summary = document.getElementById("review-summary");
  if (!summary) return;

  const quizzes = [...document.querySelectorAll(".quiz[data-answer]")];
  const total = quizzes.length;

  function refresh() {
    let answered = 0;
    let correct = 0;
    quizzes.forEach((q) => {
      if (!q.querySelector("button.option[disabled]")) return;
      answered++;
      if (!q.querySelector("button.option.wrong")) correct++;
    });

    if (answered === 0) {
      summary.textContent = `共 ${total} 题。逐题作答后这里会更新得分。`;
      return;
    }

    summary.textContent = `已答 ${answered}/${total} · 正确 ${correct}/${answered}`;

    if (answered === total) {
      if (correct === total) {
        summary.textContent += " — 全对！可以进入新主题，或把错题编号贴给我精讲。";
      } else if (correct >= total - 2) {
        summary.textContent += " — 基本扎实；错题对应链接回课补一下。";
      } else {
        summary.textContent += " — 建议按下方链接回课，不必一次啃完。";
      }
    }
  }

  quizzes.forEach((root) => {
    root.querySelectorAll("button.option").forEach((btn) => {
      btn.addEventListener("click", () => setTimeout(refresh, 0));
    });
  });

  refresh();
})();
