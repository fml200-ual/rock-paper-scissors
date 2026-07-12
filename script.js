let humanScore = 0;
let computerScore = 0;

let getComputerChoice = () => {

    let resultado = Math.random();
    if (0 <= resultado < 0.33) {
        console.log("rock");
        return "rock";
    } else if (0.33 <= resultado < 0.66) {
        console.log("paper");
        return "paper";
    } else {
        console.log("scissors");
        return "scissors";
    }
}

let getHumanChoice = () => {
    let choice = prompt("rock, paper or scissors?");
    console.log(choice);
    return choice;
}



let playGame = () => {
    let playRound = (humanChoice, computerChoice) => {
        let humanChoiceLower = humanChoice.toLowerCase();
        let computerChoiceLower = computerChoice.toLowerCase();


        if (humanChoiceLower === computerChoiceLower) {
            return "It's a tie!";
        } else if (
            (humanChoiceLower === "rock" && computerChoiceLower === "scissors") ||
            (humanChoiceLower === "paper" && computerChoiceLower === "rock") ||
            (humanChoiceLower === "scissors" && computerChoiceLower === "paper")
        ) {
            humanScore++;
            return `You win! ${humanChoice} beats ${computerChoice}.`;
        } else {
            computerScore++;
            return `You lose! ${computerChoice} beats ${humanChoice}.`;
        }
    }

    for( let i = 0; i < 5; i++) {
        console.log(playRound(getHumanChoice(), getComputerChoice()));
    }

    if (humanScore > computerScore) {
        console.log(`You won the game! Final score: You ${humanScore} - Computer ${computerScore}`);
    } else if (humanScore < computerScore) {
        console.log(`You lost the game! Final score: You ${humanScore} - Computer ${computerScore}`);
    } else {
        console.log(`The game is a tie! Final score: You ${humanScore} - Computer ${computerScore}`);
    }
}

playGame();