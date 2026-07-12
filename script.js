let humanScore = 0;
let computerScore = 0;

let getComputerChoice = () => {

    let resultado = Math.random();
    if (0 <= resultado < 0.33) {
        return "rock";
    } else if (0.33 <= resultado < 0.66) {
        return "paper";
    } else {
        return "scissors";
    }
}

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

const buttons = document.querySelector('.buttons');
const results = document.querySelector('.results');

buttons.addEventListener('click', function (event) {
    let target = event.target;
    let result = "";

    switch (target.id) {
        case 'rock':
            result = playRound('rock', getComputerChoice());
            break;

        case 'paper':
            result = playRound('paper', getComputerChoice());
            break;

        case 'scissors':
            result = playRound('scissors', getComputerChoice());
            break;
        
        default:
            break;
    }

    let paragraph = document.createElement('p');
    paragraph.textContent = result;
    results.appendChild(paragraph);

    let finalResult = document.createElement('p');
    if (humanScore === 5) {
        finalResult.textContent = `You win the game! Puntuation: ${humanScore} - ${computerScore}`;
        results.appendChild(finalResult);
    } else if (computerScore === 5) {
        finalResult.textContent = `You lose the game! Puntuation: ${humanScore} - ${computerScore}`;
        results.appendChild(finalResult);
    } 
    
});

