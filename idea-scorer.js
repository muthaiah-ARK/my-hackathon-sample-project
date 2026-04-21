// --- HELPER FUNCTIONS ---

const solvesRealProblem = (score) => score >= 7;

const isBuildable = (complexity) => complexity !== "high";

const hasWowFactor = (score) => score >= 6;

const isOriginal = (score) => score >= 5;

function scoreIdea(idea) {
  const { name, problemScore, complexity, wowScore, originality } = idea;

const passes = [
  solvesRealProblem(problemScore),
  isBuildable(complexity),
  hasWowFactor(wowScore),
  isOriginal(originality),
];

  const passCount = passes.filter(Boolean).length;

  const totalScore = problemScore + wowScore;
  const average = (totalScore / 2).toFixed(1);

  let verdict;

  if (passCount === 4) {
    verdict = "STRONG IDEA — build this!";
  } else if (passCount === 2) {
    verdict = "DECENT IDEA — needs improvement";
  } else {
    verdict = "RISKY IDEA — reconsider";
  }

  return {
    name,
    average,
    verdict,
    checks: {
      solvesRealProblem: passes[0],
      isBuildable: passes[1],
      hasWowFactor: passes[2],
      isOriginal: passes[3],
    },
  };
}

function displayResult(result) {
  console.log(`\n=== ${result.name.toUpperCase()} ===`);
  console.log(`Average Score : ${result.average}/10`);
  console.log(`Verdict       : ${result.verdict}`);
  console.log(`Solves Problem: ${result.checks.solvesRealProblem ? "YES" : "NO"}`);
  console.log(`Is Buildable  : ${result.checks.isBuildable ? "YES" : "NO"}`);
  console.log(`Has Wow Factor: ${result.checks.hasWowFactor ? "YES" : "NO"}`);
  console.log(`Is Original   : ${result.checks.isOriginal ? "YES" : "NO"}`);
}

const ideas = [
  { name: "AI Resume Screener", problemScore: 9, complexity: "medium", wowScore: 7, originality: 6 },
  { name: "Blockchain Todo App", problemScore: 3, complexity: "high", wowScore: 4, originality: 2 },
  { name: "Local Food Waste Tracker", problemScore: 8, complexity: "low", wowScore: 6, originality: 7 }
];

ideas.forEach((idea) => {
  const result = scoreIdea(idea);
  displayResult(result);
});