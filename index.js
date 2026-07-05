let homeScore = 0;
let guestScore = 0;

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
    guestScore += 1;
    document.getElementById("guest-score").textContent = guestScore;
}

function point5(){
    guestScore += 2;
    document.getElementById("guest-score").textContent = guestScore;
}

function point6(){
    guestScore += 3;
    document.getElementById("guest-score").textContent = guestScore;
}

function resetScores() {
    homeScore = 0;
    guestScore = 0;
    document.getElementById("home-score").textContent = homeScore;
    document.getElementById("guest-score").textContent = guestScore;
}   