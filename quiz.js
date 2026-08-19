const quiz = [
  {
    type: "Definition",
    question: "What does Free Cash Flow measure?",
    answers: [
      "Revenue after COGS",
      "Cash remaining after OCF is reduced by CapEx",
      "Net income before taxes",
      "Total debt minus cash"
    ],
    correct: 1,
    explanation: "FCF = Operating Cash Flow − Capital Expenditures."
  },
  {
    type: "Formula",
    question: "Which formula correctly calculates Net Debt?",
    answers: [
      "Debt + Cash",
      "Debt ÷ EBITDA",
      "Debt − Cash",
      "Cash − Debt"
    ],
    correct: 2,
    explanation: "Net Debt adjusts gross debt for the cash already available."
  },
  {
    type: "Analysis",
    question: "Revenue rises 25%, but Accounts Receivable rises 70%. What should an analyst ask first?",
    answers: [
      "Did customers begin paying more slowly?",
      "Did market cap increase?",
      "Did the company pay a dividend?",
      "Did CapEx automatically reduce OCF?"
    ],
    correct: 0,
    explanation: "AR growing much faster than revenue can indicate slower collections or changing payment terms."
  },
  {
    type: "Margin",
    question: "Operating income is €20M and revenue is €100M. What is Operating Margin?",
    answers: ["5%", "10%", "20%", "50%"],
    correct: 2,
    explanation: "€20M ÷ €100M × 100 = 20%."
  },
  {
    type: "Reasoning",
    question: "Which pattern most strongly suggests weaker earnings quality?",
    answers: [
      "Net income rises and OCF rises faster",
      "Net income is flat and debt falls",
      "Net income rises while OCF falls and receivables surge",
      "Revenue rises and cash rises"
    ],
    correct: 2,
    explanation: "Rising accounting profit with weaker cash conversion deserves investigation."
  }
];

let current = 0;
let score = 0;
let answered = false;

const counter = document.getElementById("quiz-counter");
const fill = document.getElementById("quiz-progress-fill");
const question = document.getElementById("quiz-question");
const type = document.getElementById("question-type");
const answers = document.getElementById("answer-grid");
const feedback = document.getElementById("quiz-feedback");
const nextButton = document.getElementById("next-question");
const scoreNumber = document.getElementById("score-number");

function renderQuestion() {
  answered = false;
  const item = quiz[current];
  counter.textContent = `${current + 1} / ${quiz.length}`;
  fill.style.width = `${((current) / quiz.length) * 100}%`;
  question.textContent = item.question;
  type.textContent = item.type.toUpperCase();
  feedback.classList.add("hidden");
  nextButton.classList.add("hidden");
  answers.innerHTML = "";

  item.answers.forEach((answer, index) => {
    const btn = document.createElement("button");
    btn.className = "answer-btn";
    btn.textContent = answer;
    btn.addEventListener("click", () => selectAnswer(index, btn));
    answers.appendChild(btn);
  });
}

function selectAnswer(index, selectedButton) {
  if (answered) return;
  answered = true;

  const item = quiz[current];
  const buttons = [...document.querySelectorAll(".answer-btn")];

  buttons[item.correct].classList.add("correct");

  if (index === item.correct) {
    score++;
    scoreNumber.textContent = score;
    feedback.textContent = `Correct. ${item.explanation}`;
  } else {
    selectedButton.classList.add("wrong");
    feedback.textContent = `Not quite. ${item.explanation}`;
  }

  feedback.classList.remove("hidden");
  nextButton.classList.remove("hidden");
}

nextButton.addEventListener("click", () => {
  if (current < quiz.length - 1) {
    current++;
    renderQuestion();
  } else {
    fill.style.width = "100%";
    const state = getState();
    state.coins += score * 4;
    saveState(state);
    feedback.textContent = `Quiz complete: ${score}/${quiz.length}. You earned ${score * 4} MindCoins.`;
    feedback.classList.remove("hidden");
    nextButton.classList.add("hidden");
    answers.innerHTML = "";
    question.textContent = score >= 4 ? "Strong result." : "Review the concepts you missed.";
    type.textContent = "RESULT";
  }
});

renderQuestion();
