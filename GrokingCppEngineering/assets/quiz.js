/**
 * Reusable equal-option quiz widget.
 *
 * Markup:
 * <div class="quiz" data-answer="1"
 *      data-ok="..." data-bad="...">
 *   <div class="prompt">...</div>
 *   <div class="choices">
 *     <button type="button" class="choice" data-index="0">...</button>
 *     ...
 *   </div>
 *   <div class="feedback" aria-live="polite"></div>
 * </div>
 */
(function () {
  function initQuiz(root) {
    const answer = Number(root.dataset.answer);
    const okMsg = root.dataset.ok || "Correct.";
    const badMsg = root.dataset.bad || "Not quite — try again, or ask your teacher.";
    const feedback = root.querySelector(".feedback");
    const buttons = Array.from(root.querySelectorAll("button.choice"));

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.index);
        const correct = idx === answer;

        buttons.forEach((b) => {
          b.disabled = true;
          const bIdx = Number(b.dataset.index);
          if (bIdx === answer) b.classList.add("correct");
          else if (bIdx === idx && !correct) b.classList.add("incorrect");
        });

        feedback.textContent = correct ? okMsg : badMsg;
        feedback.classList.toggle("ok", correct);
        feedback.classList.toggle("bad", !correct);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".quiz").forEach(initQuiz);
  });
})();
