const DEFAULT_STATE = {
  masteredConcepts: 36,
  totalConcepts: 50,
  streak: 7,
  coins: 145,
  lastRewardDate: null
};

function getState() {
  const saved = localStorage.getItem("marketmind-state");
  return saved ? { ...DEFAULT_STATE, ...JSON.parse(saved) } : { ...DEFAULT_STATE };
}

function saveState(state) {
  localStorage.setItem("marketmind-state", JSON.stringify(state));
}

function updateDashboard() {
  const state = getState();
  const progress = Math.min(100, Math.round((state.masteredConcepts / state.totalConcepts) * 100));

  const progressText = document.getElementById("progress-text");
  const progressFill = document.getElementById("progress-fill");
  const progressPercent = document.getElementById("progress-percent");
  const streak = document.getElementById("streak-count");
  const coins = document.getElementById("coin-count");

  if (progressText) progressText.textContent = `${state.masteredConcepts} / ${state.totalConcepts} concepts mastered`;
  if (progressFill) progressFill.style.width = `${progress}%`;
  if (progressPercent) progressPercent.textContent = `${progress}%`;
  if (streak) streak.textContent = state.streak;
  if (coins) coins.textContent = state.coins;
}

function setupDailyReward() {
  const button = document.getElementById("claim-reward");
  if (!button) return;

  const state = getState();
  const today = new Date().toISOString().slice(0, 10);

  if (state.lastRewardDate === today) {
    button.textContent = "Claimed ✓";
    button.disabled = true;
    return;
  }

  button.addEventListener("click", () => {
    const fresh = getState();
    fresh.coins += 15;
    fresh.lastRewardDate = today;
    saveState(fresh);
    button.textContent = "+15 claimed ✓";
    button.disabled = true;
    updateDashboard();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  updateDashboard();
  setupDailyReward();
});
