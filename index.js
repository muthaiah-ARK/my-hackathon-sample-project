// index.js — My First Hackathon Script

// 1. Variables — storing information
const projectName = "EcoTrack AI";
const teamSize = 3;
const hoursLeft = 6;

// 2. A function — a reusable block of instructions
function hackathonStatus(project, hours) {
  if (hours > 12) {
    return `${project}: Good pace — ${hours} hours remaining. Keep building!`;
  } else if (hours > 4) {
    return `${project}: Crunch time — ${hours} hours left. Focus on the demo!`;
  } else {
    return `${project}: FINAL HOUR — polish the pitch, freeze the code!`;
  }
}

// 3. A simple loop — doing something multiple times
const tasks = ["Build UI", "Connect API", "Write README", "Record demo video", "Test on mobile", "Prepare slides"];

console.log("=== HACKATHON DASHBOARD ===\n");
console.log(hackathonStatus(projectName, hoursLeft));
console.log(`\nTeam size: ${teamSize} people`);
console.log("\n--- TODAY'S TASKS ---");

tasks.forEach((task, index) => {
  console.log(`  ${index + 1}. ${task}`);
});

console.log("\nLet's build something great!");

function estimateProgress(taskList, completedTasks) {
  const total = taskList.length;
  const percentage = (completedTasks / total) * 100;
  return `Progress: ${completedTasks}/${total} tasks done (${percentage}%)`;
}

console.log(estimateProgress(tasks, 2));