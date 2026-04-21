// --- DATA ---

const participants = [
  { id: 1, name: "Priya",  role: "Frontend", xp: 85,  teamId: 1 },
  { id: 2, name: "Arjun",  role: "Backend",  xp: 72,  teamId: 1 },
  { id: 3, name: "Sneha",  role: "AI/ML",    xp: 91,  teamId: 2 },
  { id: 4, name: "Rohan",  role: "Frontend", xp: 60,  teamId: 2 },
  { id: 5, name: "Meera",  role: "Backend",  xp: 78,  teamId: 3 },
  { id: 6, name: "Dev",    role: "AI/ML",    xp: 55,  teamId: 3 },
  { id: 7, name: "Anika",  role: "Design",   xp: 88,  teamId: 1 },
  { id: 8, name: "Kiran", role: "Frontend", xp: 80, teamId: 4 },
  { id: 9, name: "Rahul", role: "Backend", xp: 85, teamId: 4 },
];

const teams = [
  { id: 1, name: "Team Nova",    idea: "AI Mental Health Companion" },
  { id: 2, name: "Team Spark",   idea: "Real-time Sign Language Translator" },
  { id: 3, name: "Team Horizon", idea: "Micro-loan Platform for Farmers" },
  { id: 4, name: "Team Alpha", idea: "AI Fitness Coach" },
];

function getTeamMembers(teamId) {
  return participants.filter(p => p.teamId === teamId);
}

function teamAverageXP(teamId) {
  const members = getTeamMembers(teamId);
  const total = members.reduce((sum, p) => sum + p.xp, 0);
  return (total / members.length).toFixed(1);
}

function bestByRole(role) {
  const roleMembers = participants.filter(p => p.role === role);
  return roleMembers.sort((a, b) => b.xp - a.xp)[0];
}

function generateLeaderboard() {
  return teams
    .map(team => ({
      teamName: team.name,
      idea: team.idea,
      avgXP: parseFloat(teamAverageXP(team.id)),
      memberCount: getTeamMembers(team.id).length,
    }))
    .sort((a, b) => b.avgXP - a.avgXP);
}

function addParticipant(name, role, xp, teamId) {
  const newPerson = {
    id: participants.length + 1,
    name,
    role,
    xp,
    teamId,
  };
  participants.push(newPerson);
  return newPerson;
}

function printLeaderboard() {
  console.log("=== HACKATHON TEAM LEADERBOARD ===\n");
  const board = generateLeaderboard();

  board.forEach((team, index) => {
    let medal;

    if (index === 0) medal = "GOLD";
    else if (index === 1) medal = "SILVER";
    else if (index === 2) medal = "BRONZE";
    else medal = "—";
    console.log(`${medal}  ${team.teamName}`);
    console.log(`   Idea    : ${team.idea}`);
    console.log(`   Avg XP  : ${team.avgXP}`);
    console.log(`   Members : ${team.memberCount}`);
    console.log();
  });
}

function printRoleLeaders() {
  console.log("=== TOP PERFORMERS BY ROLE ===\n");
  const roles = ["Frontend", "Backend", "AI/ML", "Design"];

  roles.forEach(role => {
    const best = bestByRole(role);
    if (best) {
      console.log(`${role.padEnd(10)} → ${best.name} (XP: ${best.xp})`);
    }
  });
}

printLeaderboard();
printRoleLeaders();

console.log("\n--- Adding new participant... ---\n");
addParticipant("Zara", "Design", 95, 2);

printLeaderboard();

console.log("\nBest Designer:");
console.log(bestByRole("Design"));

function findUnteamedParticipants(allParticipants, allTeams) {
  return allParticipants.filter(p =>
    !allTeams.some(team => team.id === p.teamId)
  );
}

addParticipant("Ghost", "AI/ML", 50, 99);

const unteamed = findUnteamedParticipants(participants, teams);

console.log("\nUnteamed Participants:");
unteamed.forEach(p => console.log(p.name));

function strongestOverall() {
  return participants.sort((a, b) => b.xp - a.xp)[0];
}

console.log("\nStrongest Overall:");
console.log(strongestOverall());

const strongTeams = generateLeaderboard().filter(team => team.avgXP > 80);

console.log("\nStrong Teams:");
strongTeams.forEach(t => console.log(t.teamName));
