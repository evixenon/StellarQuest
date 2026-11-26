document.querySelectorAll("[data-quiz]").forEach((quiz) => {
  const feedback = quiz.querySelector("[data-feedback]");
  quiz.querySelectorAll("button[data-answer]").forEach((button) => {
    button.addEventListener("click", () => {
      quiz.querySelectorAll("button[data-answer]").forEach((item) => item.setAttribute("aria-pressed", "false"));
      button.setAttribute("aria-pressed", "true");
      const correct = button.dataset.answer === quiz.dataset.correct;
      feedback.textContent = correct
        ? quiz.dataset.correctFeedback
        : quiz.dataset.wrongFeedback;
      feedback.style.color = correct ? "var(--accent)" : "var(--warn)";
    });
  });
});
