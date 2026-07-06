let homeScore = 0;
let awayScore = 0;

function point1(){
    homeScore += 1;
    document.getElementById("home-score").textContent = homeScore;
}

function point2(){
    homeScore += 2;
    document.getElementById("home-score").textContent = homeScore;
}

function point3(){
    homeScore += 3;
    document.getElementById("home-score").textContent = homeScore;
}

function point4(){
    awayScore += 1;
    document.getElementById("away-score").textContent = awayScore;
}

function point5(){
    awayScore += 2;
    document.getElementById("away-score").textContent = awayScore;
}

function point6(){
    awayScore += 3;
    document.getElementById("away-score").textContent = awayScore;
}

function resetScores() {
    homeScore = 0;
    awayScore = 0;
    document.getElementById("home-score").textContent = homeScore;
    document.getElementById("away-score").textContent = awayScore;
}   