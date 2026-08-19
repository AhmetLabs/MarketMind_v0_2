const feedback = document.getElementById("analysis-feedback");

document.querySelectorAll(".analysis-choice").forEach(button => {
  button.addEventListener("click", () => {
    const answer = button.dataset.answer;

    if (answer === "strong") {
      feedback.textContent = "Strong choice. Profit rising while operating cash flow falls is a contradiction that deserves investigation.";
    } else if (answer === "medium") {
      feedback.textContent = "Relevant, but debt alone is not automatically negative. Ask why debt rose and whether cash generation can support it.";
    } else {
      feedback.textContent = "That is a fact, but not the strongest warning sign. Look for contradictions between profit, cash and balance-sheet movements.";
    }

    feedback.classList.remove("hidden");
  });
});

const thesisInput = document.getElementById("thesis-input");
const thesisCount = document.getElementById("thesis-count");
const saveButton = document.getElementById("save-thesis");
const status = document.getElementById("thesis-status");

const saved = localStorage.getItem("marketmind-thesis");
if (saved) {
  thesisInput.value = saved;
  thesisCount.textContent = `${saved.length} characters`;
}

thesisInput.addEventListener("input", () => {
  thesisCount.textContent = `${thesisInput.value.length} characters`;
  status.classList.add("hidden");
});

saveButton.addEventListener("click", () => {
  localStorage.setItem("marketmind-thesis", thesisInput.value.trim());
  status.classList.remove("hidden");
});
