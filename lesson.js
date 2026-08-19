const concepts = [
  {
    title: "Revenue",
    category: "Accounting",
    description: "Revenue is the total income a company generates from its normal business activities before expenses are deducted.",
    formula: null,
    example: "If a company sells €10M of products, its revenue is €10M before costs are deducted."
  },
  {
    title: "Operating Margin",
    category: "Financial Analysis",
    description: "Operating Margin shows what percentage of revenue remains as operating profit after COGS and operating expenses.",
    formula: "Operating Margin = Operating Income ÷ Revenue × 100",
    example: "€20M operating income on €100M revenue gives a 20% operating margin."
  },
  {
    title: "Free Cash Flow",
    category: "Cash Flow",
    description: "Free Cash Flow is the cash remaining after operating cash flow is reduced by capital expenditures.",
    formula: "FCF = OCF − CapEx",
    example: "€120M OCF minus €50M CapEx gives €70M FCF."
  },
  {
    title: "Net Debt",
    category: "Capital Structure",
    description: "Net Debt adjusts a company’s debt for the cash it already holds.",
    formula: "Net Debt = Debt − Cash",
    example: "€500M debt and €200M cash results in €300M net debt."
  },
  {
    title: "Earnings Quality",
    category: "Financial Analysis",
    description: "Earnings Quality asks how sustainable and cash-supported a company’s reported profit really is.",
    formula: null,
    example: "If net income rises while OCF collapses and receivables surge, an analyst may question the quality of the earnings."
  }
];

let currentConcept = 0;
let masteredThisSession = 0;
let reviewQueue = [];

const title = document.getElementById("concept-title");
const category = document.getElementById("concept-category");
const description = document.getElementById("concept-description");
const formulaBox = document.getElementById("formula-box");
const example = document.getElementById("concept-example");
const progressLabel = document.getElementById("concept-progress");
const lessonFill = document.getElementById("lesson-progress-fill");
const lessonText = document.getElementById("lesson-progress-text");

function renderConcept() {
  const concept = concepts[currentConcept];
  title.textContent = concept.title;
  category.textContent = concept.category;
  description.textContent = concept.description;
  example.textContent = concept.example;
  progressLabel.textContent = `Concept ${currentConcept + 1} / ${concepts.length}`;

  if (concept.formula) {
    formulaBox.textContent = concept.formula;
    formulaBox.classList.remove("hidden");
  } else {
    formulaBox.classList.add("hidden");
  }

  const percentage = Math.round((masteredThisSession / concepts.length) * 100);
  lessonFill.style.width = `${percentage}%`;
  lessonText.textContent = `${masteredThisSession} / ${concepts.length} mastered`;
}

function completeLesson() {
  const state = getState();
  state.masteredConcepts = Math.min(state.totalConcepts, state.masteredConcepts + masteredThisSession);
  state.coins += masteredThisSession * 5;
  saveState(state);

  alert(`Lesson complete! +${masteredThisSession * 5} MindCoins`);
  window.location.href = "index.html";
}

document.getElementById("know-btn").addEventListener("click", () => {
  masteredThisSession += 1;

  if (currentConcept < concepts.length - 1) {
    currentConcept += 1;
    renderConcept();
  } else if (reviewQueue.length > 0) {
    const nextIndex = reviewQueue.shift();
    currentConcept = nextIndex;
    renderConcept();
  } else {
    completeLesson();
  }
});

document.getElementById("again-btn").addEventListener("click", () => {
  if (!reviewQueue.includes(currentConcept)) reviewQueue.push(currentConcept);

  if (currentConcept < concepts.length - 1) {
    currentConcept += 1;
    renderConcept();
  } else if (reviewQueue.length > 0) {
    currentConcept = reviewQueue.shift();
    renderConcept();
  }
});

renderConcept();
