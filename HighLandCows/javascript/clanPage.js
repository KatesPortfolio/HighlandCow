let main = document.querySelector("main");
let contentClanHomepage = document.getElementById("content");
let cowInCompetition = document.getElementById("cowInCompetition");
let backButton = document.getElementById("backButton");
let h1ClanName = document.getElementById("clanName");
let tartanDiv = document.getElementById("tartan");
let crestDiv = document.getElementById("crest");
let clanHistory = document.getElementById("history");
let clanMembersDIV = document.getElementById("clanMembers");
let clanInfo = document.getElementById("clanInfo");
let seasonSkills = document.getElementById("seasonSkills");
let popUpCowInfo = document.getElementById("popUpCowInfo");

let closeButtonDiv = document.getElementById("closeButtonDiv");
let closeButton = document.getElementById("closeButton");
let buttonBack = document.getElementById("buttonBack");
let buttonForward = document.getElementById("buttonForward");
let choosenCow = null;
let currentSeason = "";

let popupNotCompeting = document.getElementById("popupNotCompeting");

let selectedClan;


let buttonMacThomas = document.getElementById("MT");
let buttonMacDowall = document.getElementById("MD");
let buttonMacQueen = document.getElementById("MQ");
let buttonMacLeod = document.getElementById("ML");
let buttonMacKinnon = document.getElementById("MK");

buttonMacThomas.addEventListener("click", function () {
    selectedClan = "MacThomas";
    currentSeason = 9;
    showClanHomePage(selectedClan);
    fillInfobox();
    drawLineDiagram();
    popUpCowInfo.style.display = "none";
});

buttonMacDowall.addEventListener("click", function () {
    selectedClan = "MacDowall";
    currentSeason = 9;
    showClanHomePage(selectedClan);
    fillInfobox();
    drawLineDiagram();
    popUpCowInfo.style.display = "none";
});

buttonMacQueen.addEventListener("click", function () {
    selectedClan = "MacQueen";
    currentSeason = 9;
    showClanHomePage(selectedClan);
    fillInfobox();
    drawLineDiagram();
    popUpCowInfo.style.display = "none";
});

buttonMacLeod.addEventListener("click", function () {
    selectedClan = "MacLeod";
    currentSeason = 9;
    showClanHomePage(selectedClan);
    fillInfobox();
    drawLineDiagram();
    popUpCowInfo.style.display = "none";
});

buttonMacKinnon.addEventListener("click", function () {
    selectedClan = "MacKinnon";
    currentSeason = 9;
    showClanHomePage(selectedClan);
    fillInfobox();
    drawLineDiagram();
    popUpCowInfo.style.display = "none";
});

let s1 = document.getElementById("s1");
let s2 = document.getElementById("s2");
let s3 = document.getElementById("s3");
let s4 = document.getElementById("s4");
let s5 = document.getElementById("s5");
let s6 = document.getElementById("s6");
let s7 = document.getElementById("s7");
let s8 = document.getElementById("s8");
let s9 = document.getElementById("s9");
let s10 = document.getElementById("s10");

let seasonButtons = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10];

function setActiveButton(buttonClicked) {

    for (let button of seasonButtons) {
        button.classList.remove("buttonActive");
    }
    buttonClicked.classList.add("buttonActive");
};

s1.addEventListener("click", function () {
    setActiveButton(s1);
    currentSeason = 0;
    drawAllArcs(choosenCow, currentSeason);
});

s2.addEventListener("click", function () {
    setActiveButton(s2);
    currentSeason = 1;
    drawAllArcs(choosenCow, currentSeason);
});

s3.addEventListener("click", function () {
    setActiveButton(s3);
    currentSeason = 2;
    drawAllArcs(choosenCow, currentSeason);
});

s4.addEventListener("click", function () {
    setActiveButton(s4);
    currentSeason = 3;
    drawAllArcs(choosenCow, currentSeason);
});

s5.addEventListener("click", function () {
    setActiveButton(s5);
    currentSeason = 4;
    drawAllArcs(choosenCow, currentSeason);
});

s6.addEventListener("click", function () {
    setActiveButton(s6);
    currentSeason = 5;
    drawAllArcs(choosenCow, currentSeason);
});

s7.addEventListener("click", function () {
    setActiveButton(s7);
    currentSeason = 6;
    drawAllArcs(choosenCow, currentSeason);
});

s8.addEventListener("click", function () {
    setActiveButton(s8);
    currentSeason = 7;
    drawAllArcs(choosenCow, currentSeason);
});

s9.addEventListener("click", function () {
    setActiveButton(s9);
    currentSeason = 8;
    drawAllArcs(choosenCow, currentSeason);
});

s10.addEventListener("click", function () {
    setActiveButton(s10);
    currentSeason = 9;
    drawAllArcs(choosenCow, currentSeason);
});

closeButtonDiv.addEventListener("click", function () {
    popUpCowInfo.style.display = "none"
});


function membersClan(clanName) {
    let members = [];
    for (let person of allParticipants) {
        if (person.clan === clanName) {
            members.push(person)
        };
    };
    return members;
}

function showClanHomePage(clanName) {
    cowInCompetition.style.display = "none";
    contentClanHomepage.style.display = "flex";
    crestDiv.innerHTML = "";
    tartanDiv.innerHTML = "";
    clanMembersDIV.innerHTML = "";
    allMembersPictures(clanName);

    for (let clan of clans) {
        if (clan.name === clanName) {
            h1ClanName.textContent = `Clan ${clan.name}`;

            let crestImg = document.createElement("img");
            crestImg.src = clan.crest;
            crestImg.classList.add("picCrestAndTartan");
            crestDiv.append(crestImg);

            let tartanImg = document.createElement("img");
            tartanImg.src = clan.tartan;
            tartanImg.classList.add("tartanPic");
            tartanImg.classList.add("picCrestAndTartan");
            tartanDiv.append(tartanImg);
        }
    };

    for (let clan of claninfo) {
        if (clan.name === clanName) {
            clanHistory.textContent = clan.info;
        }
    }
    let players = membersClan(clanName);
    return players;
};


function allMembersPictures(clanName) {

    let allMembers = membersClan(clanName);

    for (let player of allMembers) {
        let imgDIV = document.createElement("div");
        imgDIV.classList.add("memberCard");
        imgDIV.style.textAlign = "center";

        let img = document.createElement("img");
        img.src = player.img;
        img.classList.add("cowMembers");
        let cowID = player.id;
        imgDIV.setAttribute("id", cowID);

        let cowName = document.createElement("p");
        cowName.style.fontSize = "18px";
        cowName.textContent = player.name;

        imgDIV.append(img);
        imgDIV.append(cowName);
        clanMembersDIV.append(imgDIV);

        imgDIV.addEventListener("click", function () {
            let player_id = Number(imgDIV.id);
            popUpCowInfo.style.display = "flex";
            choosenCow = player_id;
            setActiveButton(s10);
            currentSeason = 9;
            setClickedMember(img);
            personalInfo(player_id);
            drawAllArcs(player_id, currentSeason);
        });


        function setClickedMember(memberImg) {
            let allCowImages = document.querySelectorAll(".cowMembers");

            for (let img of allCowImages) {
                img.classList.remove("memberChoosen");
                if (img === memberImg) {
                    img.classList.add("memberChoosen");
                };
            };
        };
    };
};


function personalInfo(player_id) {
    let infoDiv = document.getElementById("cowInfo");
    let infoPic = document.getElementById("picOnCow");
    infoDiv.innerHTML = "";
    infoPic.innerHTML = "";

    let rightCow = allParticipants.find(function (cow) {
        return cow.id === player_id;
    });

    let cowName = rightCow.name;
    let cowClan = rightCow.clan;
    let cowAge = rightCow.age;
    let cowFurColor = rightCow.furcolor;

    let regionCow = clans.find(function (clan) {
        return clan.name === cowClan;
    });

    for (let region of locations) {
        if (region.id === regionCow.region) {
            regionName = region.name;
        };
    };

    let img = document.createElement("img");
    img.src = rightCow.img;
    img.classList.add("cowImg");

    let cownameP = document.createElement("p");
    cownameP.textContent = "Name: " + cowName;

    let cowAgeP = document.createElement("p");
    cowAgeP.textContent = "Age: " + cowAge;

    let cowFurColorP = document.createElement("p");
    cowFurColorP.textContent = "Fur color: " + cowFurColor;

    let cowregion = document.createElement("p");
    cowregion.textContent = "Region: " + regionName;

    infoDiv.append(cownameP, cowAgeP, cowFurColorP, cowregion);
    infoPic.append(img);

    for (let i = 0; i < seasonButtons.length; i++) {
        let button = seasonButtons[i];
        let playerScores = calculatePlayerSkills(player_id, i);
        let totalPoints = 0;

        for (let skill in playerScores) {
            totalPoints = totalPoints + playerScores[skill];
        };

        if (totalPoints === 0) {
            button.classList.add("memberNotCompeteSeasonButton");
        }
        else {
            button.classList.remove("memberNotCompeteSeasonButton");
        };
    };
};



function clanPointsPerMonth(clan, year) {
    let thisYear = allSeasons.find(function (season) {
        return season.year === year;
    });
    let members = membersClan(clan);
    let monthScores = { 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 };

    for (let competition of thisYear.competitionDays) {

        let month = competition.date.month;

        for (let event of competition.events) {
            let sortedScores = [];

            for (let score of event.scores) {
                sortedScores.push(score);
            };

            sortedScores.sort(function (a, b) {
                return b.score - a.score;
            });

            let placement = 1;

            for (let score of sortedScores) {

                let foundPlayer = members.find(function (member) {
                    return member.id === score.participantId;
                });

                if (foundPlayer) {
                    let points = getPoints(placement);

                    monthScores[month] = monthScores[month] + points;
                }
                placement++;
            }
        }
    }

    let monthNames = { 2: "Feb", 3: "Mar", 4: "Apr", 5: "May", 6: "Jun", 7: "Jul" };

    let allScores = [];

    for (let month in monthScores) {
        allScores.push({
            month: monthNames[month],
            points: monthScores[month]
        });
    };
    return allScores;
};

function fillInfobox() {

    let infoText = clanPointsPerMonth(selectedClan, 9);
    let contentInfobox = document.getElementById("contentInfobox");

    contentInfobox.innerHTML = "";

    for (let text of infoText) {
        let divInfo = document.createElement("div");
        divInfo.style.display = "flex";

        let pMonthDiv = document.createElement("div");
        pMonthDiv.style.width = "50%";
        let pMonth = document.createElement("p");
        pMonth.textContent = text.month;
        pMonthDiv.append(pMonth);

        let pPointsDiv = document.createElement("div");
        pPointsDiv.style.width = "50%";
        let pPoints = document.createElement("p");
        pPoints.textContent = text.points;
        pPointsDiv.append(pPoints);

        divInfo.append(pMonthDiv, pPointsDiv);
        contentInfobox.append(divInfo);
    };
};


function drawLineDiagram() {
    document.getElementById("svgElement").innerHTML = "";
    let points = clanPointsPerMonth(selectedClan, 9);

    let months = points.map(function (m) {
        return m.month;
    });

    let highestScore = 0;

    for (let score of points) {
        if (score.points > highestScore) {
            highestScore = score.points;
        }
    };

    let hSvg = 400;
    let wSvg = 900;
    let wPad = 50;
    let hPad = 50;

    let svg = d3.select("#svgElement")
        .append("svg")
        .attr("height", hSvg)
        .attr("width", wSvg)
        .style("border", "1px solid black")
        .style("background-color", "#719188")
        .style("color", "white");

    let xScale = d3.scaleBand()
        .domain(months)
        .range([wPad, wSvg - wPad]);

    let yScale = d3.scaleLinear()
        .domain([0, highestScore + 10])
        .range([hSvg - hPad, hPad]);

    let xAxel = d3.axisBottom(xScale);
    let yAxel = d3.axisLeft(yScale);

    let dMaker = d3.line()
        .x(d => xScale(d.month) + xScale.bandwidth() / 2)
        .y(d => yScale(d.points));

    svg.append("g")
        .call(xAxel)
        .attr("transform", `translate(0, ${hSvg - hPad})`);

    svg.append("g")
        .call(yAxel)
        .attr("transform", `translate(${wPad}, 0)`);

    svg.append("g")
        .selectAll("rect")
        .data([points])
        .enter()
        .append("path")
        .attr("fill", "none")
        .attr("stroke-width", 2)
        .attr("stroke", "white")
        .attr("d", dMaker);

    svg.append("g")
        .selectAll("circle")
        .data(points)
        .enter()
        .append("circle")
        .attr("cx", setX)
        .attr("cy", setY)
        .attr("r", 6)
        .attr("fill", "white");


    function setX(d) {
        let placement = xScale(d.month) + xScale.bandwidth() / 2;
        return placement;
    };

    function setY(d) {
        let placement = yScale(d.points);
        return placement;
    };
};


function calculatePlayerSkills(player_id, year) {

    let thisYear = allSeasons.find(function (season) {
        return season.year === year;
    });

    let skillTotals = {
        "Mental endurance": {
            totalScore: 0,
            participations: 0
        },
        "Lugn-capacity": {
            totalScore: 0,
            participations: 0
        },
        "Personal-hygien": {
            totalScore: 0,
            participations: 0
        },
        "Speed": {
            totalScore: 0,
            participations: 0
        },
        "Leg-strength": {
            totalScore: 0,
            participations: 0
        }
    };

    for (let day of thisYear.competitionDays) {

        for (let event of day.events) {
            let rightDiscipline = disciplines.find(function (disc) {
                return foundDisc = disc.id === event.disciplineId;
            });

            let foundScore = event.scores.find(function (score) {
                return score.participantId === player_id;
            });

            if (foundScore) {
                let rawScore = foundScore.score;

                for (let skill in rightDiscipline.skillFactors) {
                    let factor = rightDiscipline.skillFactors[skill];

                    let factorizedScore = rawScore * factor;

                    skillTotals[skill].totalScore = skillTotals[skill].totalScore + factorizedScore;

                    skillTotals[skill].participations++;
                };
            };
        };
    };

    let averageSkills = {
        "Mental endurance": 0,
        "Lugn-capacity": 0,
        "Personal-hygien": 0,
        "Speed": 0,
        "Leg-strength": 0
    };

    for (let skill in skillTotals) {
        let total = skillTotals[skill].totalScore;

        let participations = skillTotals[skill].participations;

        if (participations > 0) {
            averageSkills[skill] = Math.round(total / participations);
        };
    };
    return averageSkills;
};


function drawSkillArc(playerID, year, skillName, chartDiv) {

    let playerScores = calculatePlayerSkills(playerID, year);
    let totalSkills = 0;

    for (let skill in playerScores) {
        totalSkills = totalSkills + playerScores[skill];
    };

    if (totalSkills === 0) {

        let cowName = document.getElementById("cowName");

        let foundCow = allParticipants.find(function (cow) {
            return cow.id === playerID;
        });

        if (foundCow) {
            cowName.textContent = foundCow.name;
        }

        popupNotCompeting.style.display = "block";
        return;

    } else {
        popupNotCompeting.style.display = "none";
    };


    let rawSkillValue = playerScores[skillName];

    let highestSkillValue = -Infinity;
    let lowestSkillValue = Infinity;

    for (let skill in playerScores) {

        let value = playerScores[skill];

        if (value > highestSkillValue) {
            highestSkillValue = value;
        };

        if (value < lowestSkillValue) {
            lowestSkillValue = value;
        };
    };

    let scaleSkill = d3.scaleLinear()
        .domain([lowestSkillValue - 500, highestSkillValue])
        .range([10, 50]);

    let gaugeValue = scaleSkill(rawSkillValue);

    gaugeValue = Math.round(gaugeValue);


    let wSvg = 160;
    let hSvg = 150;

    let svg = d3.select(chartDiv)
        .append("svg")
        .attr("width", wSvg)
        .attr("height", hSvg);


    let startAngle = -Math.PI / 2;
    let endAngle = Math.PI / 2;


    let angleScale = d3.scaleLinear()
        .domain([0, 50])
        .range([startAngle, endAngle]);


    let backgroundArc = d3.arc()
        .innerRadius(35)
        .outerRadius(55)
        .startAngle(startAngle)
        .endAngle(endAngle);


    svg.append("g")
        .attr("transform", `translate(${wSvg / 2}, ${hSvg - 30})`)
        .append("path")
        .attr("d", backgroundArc)
        .attr("fill", "white");


    let colorScale = d3.scaleQuantize()
        .domain([10, 50])
        .range([
            "#E53935",
            "#FF9800",
            "#3498DB",
            "#4CAF50",
            "#ffd700"
        ]);


    let gaugeColor = colorScale(gaugeValue);

    let valueArc = d3.arc()
        .innerRadius(35)
        .outerRadius(55)
        .startAngle(startAngle)
        .endAngle(angleScale(gaugeValue));


    svg.append("g")
        .attr("transform", `translate(${wSvg / 2}, ${hSvg - 30})`)
        .append("path")
        .attr("d", valueArc)
        .attr("fill", gaugeColor);


    svg.append("g")
        .attr("transform", `translate(${wSvg / 2}, ${hSvg - 30})`)
        .append("text")
        .text(gaugeValue)
        .attr("text-anchor", "middle")
        .attr("y", -10)
        .style("font-size", "24px")
        .style("font-weight", "bold");


    svg.append("text")
        .text(skillName)
        .attr("x", wSvg / 2)
        .attr("y", 30)
        .attr("text-anchor", "middle")
        .style("font-size", "16px")
        .style("font-weight", "bold");
};




function drawAllArcs(player_id, year) {

    document.getElementById("chartOne").innerHTML = "";
    document.getElementById("chartTwo").innerHTML = "";
    document.getElementById("chartThree").innerHTML = "";
    document.getElementById("chartFour").innerHTML = "";
    document.getElementById("chartFive").innerHTML = "";

    drawSkillArc(player_id, year, "Mental endurance", "#chartOne");
    drawSkillArc(player_id, year, "Lugn-capacity", "#chartTwo");
    drawSkillArc(player_id, year, "Personal-hygien", "#chartThree");
    drawSkillArc(player_id, year, "Speed", "#chartFour");
    drawSkillArc(player_id, year, "Leg-strength", "#chartFive");
};