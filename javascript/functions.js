
let clanNames = [
    "MacThomas",
    "MacDowall",
    "MacQueen",
    "MacLeod",
    "MacKinnon"
];

let allSeasons = [];
for (let game of seasons) {
    if (game.year === 9) {
        let filteredDays = [];
        for (let competition of game.competitionDays) {
            if (competition.date.month < 8) {
                filteredDays.push(competition);
            }
        }
        let halfSeason = {
            year: game.year,
            coaches: game.coaches,
            trainers: game.trainers,
            competitionDays: filteredDays
        };
        allSeasons.push(halfSeason);
        console.log(halfSeason)
    } else {
        allSeasons.push(game);
    }
};

let allParticipants = [];
for (let person of participants) {
    allParticipants.push(person)
};

function getPoints(placement) {
    if (placement === 1) return 15;
    if (placement === 2) return 10;
    if (placement === 3) return 6;
    if (placement === 4) return 3;
    if (placement === 5) return 1;
    if (placement === 6) return 0;
}
