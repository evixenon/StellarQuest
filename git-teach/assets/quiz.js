/**
 * Minimal multiple-choice quiz.
 * Markup:
 * <div class="quiz" data-answer="1">
 *   <h3>…</h3>
 *   <p class="prompt">…</p>
 *   <div class="options">
 *     <button class="option" data-i="0">…</button>
 *     …
 *   </div>
 *   <p class="feedback" hidden></p>
 * </div>
 * Option labels must be equal length (skill rule) — enforce when authoring.
 */
(function () {
  function initQuiz(root) {
    const answer = Number(root.dataset.answer);
    const feedback = root.querySelector(".feedback");
    const buttons = [...root.querySelectorAll("button.option")];
    let locked = false;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (locked) return;
        locked = true;
        const i = Number(btn.dataset.i);
        buttons.forEach((b) => (b.disabled = true));
        if (i === answer) {
          btn.classList.add("correct");
          feedback.hidden = false;
          feedback.textContent = root.dataset.ok || "正确。";
        } else {
          btn.classList.add("wrong");
          buttons[answer]?.classList.add("correct");
          feedback.hidden = false;
          feedback.textContent = root.dataset.bad || "不对。对照图再想一遍三区。";
        }
      });
    });
  }

  document.querySelectorAll(".quiz[data-answer]").forEach(initQuiz);
})();
