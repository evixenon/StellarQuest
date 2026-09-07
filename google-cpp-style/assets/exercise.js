(() => {
  "use strict";
  document.querySelectorAll(".exercise").forEach((exercise) => {
    const editor = exercise.querySelector("textarea");
    const reset = exercise.querySelector("[data-reset]");
    const reveal = exercise.querySelector("[data-reveal]");
    const solution = exercise.querySelector(".solution");
    const original = editor ? editor.value : "";
    if (reset && editor) {
      reset.addEventListener("click", () => {
        editor.value = original;
        editor.focus();
      });
    }
    if (reveal && solution) {
      reveal.addEventListener("click", () => {
        const willShow = solution.hidden;
        solution.hidden = !willShow;
        reveal.textContent = willShow ? "隐藏参考修改" : "查看参考修改";
      });
    }
  });
})();
