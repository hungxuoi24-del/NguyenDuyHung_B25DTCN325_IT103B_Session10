const teamHistory = [
    {
        name: "Messi",
        position: "Forward",
        nationality: "Argentina",
        seasons: {
            "2022-2023": {matches: 34, goals: 21, assists: 14, yellowcards: 3,},
            "2023-2024": {matches: 32, goals: 25, assists: 15, yellowcards: 2,},
            "2024-2025": {matches: 28, goals: 18, assists: 12, yellowcards: 1,},
        },
    },
    {
        name: "Ronaldo",
        position: "Forward",
        nationality: "Portugal",
        seasons: {
            "2022-2023": {matches: 38, goals: 28, assists: 8, yellowcards: 5,},
            "2023-2024": {matches: 35, goals: 30, assists: 10, yellowcards: 4,},
            "2024-2025": {matches: 30, goals: 22, assists: 9, yellowcards: 3,},
        },
    },
];

function generatePlayerSeasonReport(playerName, teamHistory){

  let player = teamHistory.find(function(p){
    return p.name === playerName;
  });

  if(!player){
    return "Không tìm thấy cầu thủ " + playerName;
  }

  let seasonsArray = Object.values(player.seasons);

  let totals = seasonsArray.reduce(function(sum, season){
    sum.totalMatches += season.matches;
    sum.totalGoals += season.goals;
    sum.totalAssists += season.assists;
    sum.totalYellowCards += season.yellowcards;
    return sum;
  },{
    totalMatches: 0,
    totalGoals: 0,
    totalAssists: 0,
    totalYellowCards: 0
  });

  let averageGoalsPerMatch =
    (totals.totalGoals / totals.totalMatches).toFixed(2);

  let averageAssistsPerMatch =
    (totals.totalAssists / totals.totalMatches).toFixed(2);

  let bestSeason = seasonsArray[0];

  seasonsArray.forEach(function(season){
    if(season.goals > bestSeason.goals){
      bestSeason = season;
    }
    else if(
      season.goals === bestSeason.goals &&
      season.assists > bestSeason.assists
    ){
      bestSeason = season;
    }
  });

  return {
    name: player.name,
    position: player.position,
    nationality: player.nationality,

    careerStats: {
      totalMatches: totals.totalMatches,
      totalGoals: totals.totalGoals,
      totalAssists: totals.totalAssists,
      totalYellowCards: totals.totalYellowCards,
      averageGoalsPerMatch: Number(averageGoalsPerMatch),
      averageAssistsPerMatch: Number(averageAssistsPerMatch),

      bestSeaso: {
        goals: bestSeason.goals,
        assists: bestSeason.assists
      }
    }
  };
}


console.log(generatePlayerSeasonReport("Messi", teamHistory));