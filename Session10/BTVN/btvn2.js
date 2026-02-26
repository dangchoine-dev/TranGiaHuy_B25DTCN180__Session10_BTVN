const player = {
  name: "De Bruyne",
  position: "Midfielder",
  goals: 8,
  assists: 25,
  matchesPlayed: 35
};

function addPerformanceScore(player) {
  player.performancePerMatch = Number(((player.goals + player.assists) / player.matchesPlayed).toFixed(2));
  player.isKeyPlayer = player.performancePerMatch >= 1.0;
  console.log(player);
}

addPerformanceScore(player);