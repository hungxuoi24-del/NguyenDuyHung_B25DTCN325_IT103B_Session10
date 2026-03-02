const players = [
    {name: "Messi", years: 18, salary: 100},
    {name: "Ronaldo", years: 20, salary: 95},
    {name: "Neymar", years: 12, salary: 90},
    {name: "Mbappe", years: 7, salary: 85},
    {name: "Haaland", years: 5, salary: 80},
    {name: "Modric", years: 22, salary: 70},
    {name: "Benzema", years: 19, salary: 75}
];

function analyzeSalary(minYears, teamPlayer){
    let filteredPlayers = teamPlayer.filter(function(player){
        return player.years >= minYears;
    });
    if(filteredPlayers.length === 0){
        return{
            totalSalary : 0,
            highestSalaryPlayer: null,
            lowestSalaryPlayer: null
        };
    }
    let totalSalary = filteredPlayers.reduce(function(sum, player){
        return sum + player.salary;
    }, 0);

    let highestSalaryPlayer = filteredPlayers[0];
    filteredPlayers.forEach(function(player){
        if(player.salary > highestSalaryPlayer.salary){
            highestSalaryPlayer = player;
        }
    });

    let lowestSalaryPlayer = filteredPlayers[0];
    filteredPlayers.forEach(function(player){
        if(player.salary < lowestSalaryPlayer.salary){
            lowestSalaryPlayer = player;
        }
    });
    return{
        totalSalary,
        highestSalaryPlayer,
        lowestSalaryPlayer
    };
}
console.log(analyzeSalary(10, players));
console.log(analyzeSalary(30, players));
