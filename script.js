
//Random choise for Computer

function computerChoise () {

//List: ids for the svgs, names for the logic(rules)
const options = ["Rock2", "Paper2", "Scissors2"]
const names = ["rock", "paper","scissors"];

//To get the random number
//Math.floor= rounding down; Math.random= random number 0-1; optionLength= 0,1,2 
const randomIndexComputer = Math.floor(Math.random() * options.length)


//choise: for the random choise
// name: for logical choise 
// options & names have now the same index => if random index is 0 = Rock2 & rock
const choise = options[randomIndexComputer];
const name = names [randomIndexComputer]


//Setting the pathes of the svgs back to black
//options(myArray), forEach(Executes a function for my Array, here the id)
//if checkts if svg includes a svg-element
//querySelectorAll("path") => searches for all path-elemnts in my svg
options.forEach( id => {
    const svg = document.getElementById(id);
    if (svg) {
        const paths = svg.querySelectorAll("path");
    
        paths.forEach(path => {
            path.style.fill = "black";
        });
    } 
});

const greenSvg = document.getElementById(choise)
    if (greenSvg) {
        const paths = greenSvg.querySelectorAll("path");
        paths.forEach( path => {
            path.style.fill = "red"
        });
    }

//return to be able to use "name" outside the function
    return name;
}



//Choise for Player


function playerChoise (clickId) {

    const svg2 = ["scissors", "paper", "rock"];

    svg2.forEach(id => {
        const svg = document.getElementById(id)
        if (svg) {
            const paths = svg.querySelectorAll("path")

            paths.forEach(path => {
                path.style.fill = "black";
            });
        }
    });

    const clickSvg = document.getElementById(clickId)
        if (clickSvg) {
            const paths = clickSvg.querySelectorAll("path")
            paths.forEach(path =>{
                path.style.fill = "green";
            });
        }      
}

// if you click on the svg => function "clickId" is active
//dyes the svg in green
document.getElementById("scissors").addEventListener("click", () => playerChoise("scissors"))
document.getElementById("paper").addEventListener("click", () => playerChoise("paper"))
document.getElementById("rock").addEventListener("click", () => playerChoise("rock"))


//Rules

//"rock" is the key and is the winner and superordinate against "scissors" which is the value 
const rules = {
    rock: "scissors",
    scissors: "paper",
    paper: "rock"
};

//Determine Winner


//Two input parameters(playerchoise, computerchoise)
//Who is the winner or draw
//gets the values from function "full round" and "name"
function determineWinner(player, computer) {
    if (player === computer) {
        return "draw";
    } else if (rules[player] === computer) {
        return "player"
    } else {
        return "computer"
    }
}

//Update Points

function updatePoints(winner) {
    if (winner === "player") {
        const score = document.getElementById("yourscore")
        score.textContent = parseInt(score.textContent) +1;
    }
    else if (winner === "computer") {
        const score = document.getElementById("computerscore")
        score.textContent = parseInt(score.textContent) +1;
    }
}

//passes playerChoice as an argument to fullRound and playerChoise to 
//Calls the determineWinner function and passes playerChoise & computerChoise
//Calls the updatePoints function and passes winner
function fullRound(playerChoice) {
    playerChoise(playerChoice);

    const computerChoice = computerChoise();

    const winner = determineWinner(playerChoice, computerChoice)
    updatePoints(winner);
}

// if you click on the svg => function "clickId" is active
//for the rules and point updating
document.getElementById("scissors").addEventListener("click", () => fullRound("scissors"));
document.getElementById("paper").addEventListener("click", () => fullRound("paper"));
document.getElementById("rock").addEventListener("click", () => fullRound("rock"));



//Reset the hole game and colors
document.getElementById("buttonNew").addEventListener("click", () => {
    document.getElementById("yourscore").textContent = "0";
    document.getElementById("computerscore").textContent = "0";
    

const allIds = ["scissors", "paper", "rock", "Rock2", "Paper2", "Scissors2"];
allIds.forEach(id =>{
    const svg = document.getElementById(id);
    if (svg) {
        const paths = svg.querySelectorAll("path")
        paths.forEach(path => {
            path.style.fill = "black";
        });
    }
});
});

