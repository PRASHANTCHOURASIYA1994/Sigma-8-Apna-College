let gameSequence = [];
let userSequence = [];
let level = 0;
let gameStarted = false;
let colours = ["red", "yellow", "green", "purple"];
let h2 = document.querySelector("h2");

// 1. Page load hote hi purana high score fetch karein (agar nahi hai toh 0)
let highestScore = localStorage.getItem("highestScore") || 0;

// 2. Screen par initial high score dikhayein
let hs = document.querySelector("#highestScore");
hs.innerHTML = `Your Highest score is <b>${highestScore}</b>.`;

document.addEventListener("keypress", function() {
    if(gameStarted == false) {
        gameStarted = true;
        levelUp();
    } 
});

function gameFlash(button) {
    button.classList.add("flash");
    setTimeout(() => button.classList.remove("flash"), 250);
}

function userFlash(button) {
    button.classList.add("userFlash");
    setTimeout(() => button.classList.remove("userFlash"), 250);
}

function levelUp() { 
    userSequence = [];
    level++;
    h2.innerText = `Level ${level}`;

    let randomIndex = Math.floor(Math.random() * 4);
    let randomColor = colours[randomIndex];
    let randomButton = document.querySelector(`.${randomColor}`); 
    gameFlash(randomButton);
    gameSequence.push(randomColor);
}

function checkSequence(index) {
    if(userSequence[index] === gameSequence[index]) {
        if(userSequence.length == gameSequence.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        // 3. Game Over par High Score check aur save karein
        if(level > highestScore) {
            highestScore = level;
            // LocalStorage mein save karein
            localStorage.setItem("highestScore", highestScore);
        }

        // 4. UI update karein
        hs.innerHTML = `Your Highest score is <b>${highestScore}</b>.`;
        h2.innerHTML = `Game Over! Your Score was <b>${level}</b><br> Press any key to start.`;

        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(() => document.querySelector("body").style.backgroundColor = "white", 150);
        
        GameReset();
    }
}

function userButtonPress() {
    let button = this;
    userFlash(button);
    let userColor = button.getAttribute("id");
    userSequence.push(userColor); 
    checkSequence(userSequence.length-1);
}

let allButtons = document.querySelectorAll(".btn");
for(let button of allButtons){
    button.addEventListener("click", userButtonPress);
}

function GameReset() {
    gameStarted = false;
    gameSequence = [];
    userSequence = [];
    level = 0;
}