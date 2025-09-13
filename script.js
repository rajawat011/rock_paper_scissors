let result = document.getElementById("result");
let computerScore = 0;
let playerScore = 0;
 document.getElementById("score").innerText = "computerScore : 0 || playerScore : 0 "


function play(move) {
    let moves = ['rock', 'paper', 'scissors'];
    let computerMove = moves[Math.floor(Math.random() * 3)];

    if(computerMove === move) {
        result.innerText = "It's Tie! try again"
    } else if (computerMove === "rock" && move === "paper") {
        result.innerText = `You Won! computer chose ${computerMove} and you chose ${move}`
        playerScore++; 
    } else if (computerMove === "paper" && move === "scissors") {
        result.innerText = `You Won! computer chose ${computerMove} and you chose ${move}`
        playerScore++;
    } else if (computerMove === "scissors" && move === "rock") {
        result.innerText = `You Won! computer chose ${computerMove} and you chose ${move}`
        playerScore++;
    } else {
        result.innerText = `You Lose! computer chose ${computerMove} and you chose ${move}`;
        computerScore++;
    }
    document.getElementById("score").innerText = `computerScore : ${computerScore} || playerScore : ${playerScore}`
}






