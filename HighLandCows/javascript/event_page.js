let currentEventID = 1;
let currentSeasonYear = 9;

let event_1DOM = document.getElementById("event_1");
event_1DOM.addEventListener("click", function () {
    let event = {
        name: "Moo Off",
        id: 1,
        info: `
        <h3>The Great Moo-Off</h3>
        <p>The Great Moo-Off is the most iconic event in the entire Highland Championship circuit and is often considered the spiritual heart of the tournament season. Thousands of spectators gather every year to witness competitors attempt to produce the loudest, deepest and most emotionally powerful “MOO” ever heard in the Highlands.<br>The discipline began centuries ago when farmers competed across valleys to see whose cattle calls carried the furthest through the mountains. Over time, the tradition evolved into a fully organized championship event with judges, cheering crowds and surprisingly intense rivalries between clans.<br>Competitors are scored on:</p>
        <ul>
        <li>Volume</li>
        <li>Vocal depth</li>
        <li>Breath control</li>
        <li>Emotional delivery</li>
        <li>Audience reaction</li>
        </ul>
        <p>Some participants spend months training their lungs in cold mountain air to increase vocal endurance, while others focus on achieving the perfect resonance technique known as “The Thunder Moo”.<br>The event heavily rewards calmness and mental endurance. Contestants who panic, lose rhythm or crack their voice during the performance rarely recover their score.<br>Despite its ridiculous appearance, The Great Moo-Off is taken extremely seriously throughout the Highlands.</p>
        `
    }
    handleEventChange(event);
});
let event_2DOM = document.getElementById("event_2");
event_2DOM.addEventListener("click", function () {
    let event = {
        name: "Fluff Styling",
        id: 2,
        info: `
            <h3 class=”subtitle”>Fluff Styling</h3>
            <p>Fluff Styling is where fashion, patience and cow-management collide in one of the most visually spectacular events of the season. Participants are given several hours to wash, groom, braid and decorate Highland cows before presenting them on the ceremonial runway stage.<br>What outsiders mistake for a “cute beauty contest” is actually one of the most technically demanding disciplines in the championship. Competitors must work under pressure while handling unpredictable animals, changing weather conditions and extremely judgmental style critics.<br>Contestants are judged on:<br></p>
            <ul>
            <li>Fluff symmetry</li>
            <li>Coat cleanliness</li>
            <li>Horn decoration</li>
            <li>Creativity</li>
            <li>Overall presentation</li>
            </ul>
            <p>Each year introduces new styling trends across the Highlands. Some stylists prefer traditional braided wool decorations, while others experiment with flowers, ribbons, glitter oils and clan-inspired patterns.<br>Backstage tensions are legendary. Stylists race between grooming stations while cows stubbornly refuse to cooperate, occasionally escaping mid-preparation and causing complete chaos.<br>Winning Fluff Styling brings enormous prestige, especially among younger fans and fashion-focused clans.</p>
        `
    }
    handleEventChange(event);
});
let event_3DOM = document.getElementById("event_3");
event_3DOM.addEventListener("click", function () {
    let event = {
        name: "Mountain Race",
        id: 3,
        info: `
            <h3 class=”subtitle”>Mountain Race</h3>
            <p>The Mountain Race is the ultimate test of physical endurance and survival instincts. Competitors must navigate steep hills, muddy trails, river crossings and dangerous rocky terrain while racing against both opponents and the brutal Highland weather.<br>The course changes slightly every season depending on storms, landslides and mountain conditions, meaning no competitor can rely entirely on memory or preparation.<br>Success in the Mountain Race depends on:<br></p>
            <ul>
            <li>Explosive speed</li>
            <li>Leg strength</li>
            <li>Endurance</li>
            <li>Terrain awareness</li>
            <li>Mental resilience</li>
            </ul>
            <p>Racers often train at high altitudes for months before the championship begins. Some even carry weighted barrels uphill daily to prepare for the extreme conditions.<br>The most feared section of the course is known as “The Widow’s Descent”, a steep downhill slope responsible for countless slips, tumbles and dramatic finishes over the years.<br>Spectators love the event for its unpredictability. Even heavily favored competitors can lose everything with a single bad step in the mud.</p>

        `
    }
    handleEventChange(event);
});
let event_4DOM = document.getElementById("event_4");
event_4DOM.addEventListener("click", function () {
    let event = {
        name: "Whiskey Barrell Kicking",
        id: 4,
        info: `
            <h3 class=”subtitle”>Whiskey Kicking</h3>
            <p>Whiskey Kicking is one of the oldest surviving Highland traditions and easily the loudest event in the championship arena. Participants compete to launch an empty whiskey barrel as far as possible using only a single kick and perfect technique.<br>What began centuries ago as a drunken village challenge slowly evolved into a respected competitive discipline celebrated across the region.<br>The event rewards:<br></p>
            <ul>
            <li>Raw leg strength</li>
            <li>Balance</li>
            <li>Timing</li>
            <li>Explosive movement</li>
            <li>Technical precision</li>
            </ul>
            <p>Barrels are carefully standardized before every tournament to ensure fairness, although competitors constantly debate whether humidity, temperature or barrel wood quality affect performance.<br>The crowd especially enjoys failed attempts. Poor technique often sends barrels spinning sideways into fences, spectators or occasionally back toward the competitor themselves.<br>Legend says one famous champion launched a barrel completely across a river during the Season 3 finals, a record that still remains unbeaten.<br>Despite its chaotic reputation, Whiskey Kicking requires far more skill and coordination than most newcomers expect.</p>

        `
    }
    handleEventChange(event);
});
let event_5DOM = document.getElementById("event_5");
event_5DOM.addEventListener("click", function () {
    let event = {
        name: "Bagpipe Napping",
        id: 5,
        info: `
            <h3 class=”subtitle”>The Bagpipe Test</h3>
            <p>The Bagpipe Test is feared by nearly every competitor and respected by every champion. Unlike the physically demanding disciplines, this event is purely psychological.<br>Contestants must stand beside an aggressively loud live bagpipe performance for as long as possible while maintaining focus, posture and emotional control. Leaving the marked circle, covering the ears or visibly breaking composure results in immediate disqualification.<br>The discipline was originally created by Highland military trainers who believed that true mental strength could only be measured through prolonged exposure to unbearable noise.<br>Competitors are judged on:<br></p>
            <ul>
            <li>Concentration</li>
            <li>Emotional stability</li>
            <li>Stress resistance</li>
            <li>Calmness under pressure</li>
            <li>Facial control</li>
            </ul>
            <p>The challenge becomes increasingly difficult as musicians intentionally alter rhythm, volume and tempo to mentally exhaust participants. Advanced performers are trained specifically to disrupt concentration and provoke emotional reactions.<br>Many physically strong athletes fail within minutes, while quieter and more patient competitors often dominate through sheer mental resilience.<br>Veteran competitors claim that after surviving The Bagpipe Test, every other discipline in the tournament feels easy by comparison.</p>

        `
    }
    handleEventChange(event);
});


let eventTitleDOM = document.getElementById("eventName");
const seasonRowDOM = document.getElementById("seasonRow");
const monthRow = document.getElementById("monthRow");
let monthChartDOM = document.getElementById("monthChart");
let eventInfoDOM = document.getElementById("event_info");

const clanColors = {
    "MacThomas": "#3C4360",
    "MacDowall": "#6C82BC",
    "MacQueen": "#C80000",
    "MacLeod": "#C8C800",
    "MacKinnon": "#5D5B2C",
};

function seasonButtons() {

    for (let season of allSeasons) {

        let seasonButtonDOM =
            document.createElement("button");

        if (season.year === 9) {

            seasonButtonDOM.innerHTML =
                "Current Season";

        } else {

            seasonButtonDOM.innerHTML =
                `Season ${season.year + 1}`;
        }

        seasonButtonDOM.addEventListener("click", () => {

            document.querySelectorAll("#seasonRow button")
                .forEach(button => {
                    button.classList.remove("active");
                });

            seasonButtonDOM.classList.add("active");

            handleSeasonChange(season.year);
        });

        seasonRowDOM.append(seasonButtonDOM);
        if (season.year === currentSeasonYear) {
            seasonButtonDOM.classList.add("active");
        }
    }
}

function handleEventChange(event) {

    eventInfoDOM.innerHTML = ``;

    currentEventID = event.id;
    let eventInformation = event.info;

    eventTitleDOM.innerHTML = event.name;

    handleSeasonChange(currentSeasonYear);
    eventInfoDOM.innerHTML = `${eventInformation}`

}

function handleSeasonChange(seasonYear) {

    currentSeasonYear = seasonYear;

    monthRow.innerHTML = "";

    updateMonthButtons(
        currentEventID,
        currentSeasonYear
    );
}

function updateMonthButtons(eventID, year) {
    let monthArrayForSeason = createMonths(year);
    console.log(monthArrayForSeason);
    const monthNames = [
        "",
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"
    ]

    for (let monthIndex of monthArrayForSeason) {
        if (monthNames[monthIndex.month] === "") {
            continue
        }
        let chosenMonth = monthIndex.month;
        let monthButton = document.createElement("button");
        monthButton.classList.add("monthButton");
        monthButton.textContent = monthNames[monthIndex.month];
        monthRow.append(monthButton);
        monthButton.addEventListener("click", function () {

            let monthData = getEventResultsByMonth(
                eventID,
                year,
                chosenMonth
            );

            drawScatterPlot(monthData);

            document.querySelectorAll("#monthRow button")
                .forEach(button => {
                    button.classList.remove("active");
                });

            monthButton.classList.add("active");
        });

    }
}

function createMonths(year) {

    let thisYear = allSeasons.find(season => {
        return season.year === year;
    });

    if (!thisYear) {
        return [];
    }

    let uniqueMonths = [];

    for (let competition of thisYear.competitionDays) {

        let month = competition.date.month;

        if (!uniqueMonths.includes(month)) {
            uniqueMonths.push(month);
        }
    }

    let monthObjects = uniqueMonths.map(month => {
        return {
            month: month
        };
    });

    return monthObjects;
};

function getEventResultsByMonth(eventID, seasonYear, month) {

    let chosenSeason = allSeasons.find(season => {
        return season.year === seasonYear;
    });

    if (!chosenSeason) {
        return [];
    }

    let monthData = [];

    console.log(chosenSeason);
    for (let day of chosenSeason.competitionDays) {

        if (day.date.month !== month) {
            continue;
        }

        let specificEvent = day.events.find(event => {
            return event.disciplineId === eventID;
        });

        if (!specificEvent) {
            continue;
        }
        console.log(specificEvent);

        let sortedScores = specificEvent.scores
            .slice()
            .sort((a, b) => {
                return b.score - a.score;
            });

        for (let index = 0; index < sortedScores.length; index++) {

            let scoreObject = sortedScores[index];

            let participant = allParticipants.find(player => {
                return player.id === scoreObject.participantId;
            });

            if (!participant) {
                continue;
            }

            let clanColor = "";
            let clanName = participant.clan.toLowerCase();

            if (clanName === "macthomas") {
                clanColor = "#3C4360";
            } else if (clanName === "macdowall") {
                clanColor = "#6C82BC";
            } else if (clanName === "macqueen") {
                clanColor = "#C80000";
            } else if (clanName === "macleod") {
                clanColor = "#C8C800";
            } else if (clanName === "mackinnon") {
                clanColor = "#5D5B2C";
            } else {
                clanColor = "#888888";
            }

            monthData.push({

                participantName: participant.name,

                clan: participant.clan,

                color: clanColor,

                day: day.date.day,

                month: day.date.month,

                placement: index + 1,

                points: getPoints(index + 1),

                rawScore: scoreObject.score

            });
        }
    }
    return monthData;
}

let hSvg = 650;
let wSvg = 1200;

let wPad = 60;
let hPad = 60;

let monthChartSVG = d3.select("#monthChart")
    .append("svg")
    .attr("height", hSvg)
    .attr("width", wSvg)
    .style("border", "1px solid grey")
    .style("background-color", "white");

const yScale = d3.scaleLinear()
    .domain([-1, 15])
    .range([(hSvg - hPad) - 8, hPad]);

let yAxisGroup = monthChartSVG
    .append("g")
    .attr("transform", `translate(${wPad}, 0)`)
    .call(
        d3.axisLeft(yScale)
            .tickValues([0, 1, 3, 6, 10, 15]));

let xAxisGroup = monthChartSVG
    .append("g")
    .attr(
        "transform",
        `translate(0, ${hSvg - hPad})`
    );


let circlesGroup =
    monthChartSVG.append("g");


function drawScatterPlot(monthData) {

    if (!monthData || monthData.length === 0) {
        return;
    }

    const currentMonthNum =
        monthData[0].month;

    const [minDay, maxDay] =
        d3.extent(monthData, d => d.day);

    const xScale = d3.scaleLinear()
        .domain([minDay - 1, maxDay + 1])
        .range([wPad, wSvg - wPad]);


    xAxisGroup
        .transition()
        .duration(250)
        .call(
            d3.axisBottom(xScale)
                .tickValues(
                    monthData.map(d => d.day)
                )
                .tickFormat(
                    d => `${d}/${currentMonthNum}`
                )
        );


    let circles = circlesGroup
        .selectAll("circle")
        .data(monthData);


    circles.exit().remove();


    let circlesEnter = circles
        .enter()
        .append("circle")
        .attr("r", 8);


    circlesEnter
        .merge(circles)
        .transition()
        .duration(500)
        .attr("cx", d => xScale(d.day))
        .attr("cy", d => yScale(d.points))
        .attr("fill", d => d.color);


    circlesEnter
        .append("title")
        .text(d =>
            `${d.participantName} (${d.clan})`
        );

};


function startPage() {

    let current_event = {
        name: "Moo Off",
        id: 1,
        info: `
            <h3 class=”subtitle”>The Great Moo-off</h3>
            <p>The Great Moo-Off is the most iconic event in the entire Highland Championship circuit and is often considered the spiritual heart of the tournament season. Thousands of spectators gather every year to witness competitors attempt to produce the loudest, deepest and most emotionally powerful “MOO” ever heard in the Highlands.<br>The discipline began centuries ago when farmers competed across valleys to see whose cattle calls carried the furthest through the mountains. Over time, the tradition evolved into a fully organized championship event with judges, cheering crowds and surprisingly intense rivalries between clans.<br>Competitors are scored on:<br></p>
            <ul>
            <li>Volume</li>
            <li>Vocal depth</li>
            <li>Breath control</li>
            <li>Emotional delivery</li>
            <li>Audience reaction</li>
            </ul>
            <p>Some participants spend months training their lungs in cold mountain air to increase vocal endurance, while others focus on achieving the perfect resonance technique known as “The Thunder Moo”.<br>The event heavily rewards calmness and mental endurance. Contestants who panic, lose rhythm or crack their voice during the performance rarely recover their score.<br>Despite its ridiculous appearance, The Great Moo-Off is taken extremely seriously throughout the Highlands.</p>
            `
    }
    handleEventChange(current_event)

    let currentMonths = createMonths(currentSeasonYear);

    let latestMonth =
        currentMonths[currentMonths.length - 1].month;

    let startMonthData = getEventResultsByMonth(
        currentEventID,
        currentSeasonYear,
        latestMonth
    );
    let monthButtons =
        document.querySelectorAll("#monthRow button");

    monthButtons[monthButtons.length - 1]
        .classList.add("active");

    drawScatterPlot(startMonthData);
}
startPage();
seasonButtons();