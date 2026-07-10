// Get elements
const choices = document.querySelectorAll(".choice");
const result = document.getElementById("result");
const playerChoiceDisplay = document.getElementById("player-choice");
const computerChoiceDisplay = document.getElementById("computer-choice");
const playerScoreDisplay = document.getElementById("player-score");
const computerScoreDisplay = document.getElementById("computer-score");
const resetBtn = document.getElementById("reset");

let playerScore = 0;
let computerScore = 0;

// Computer choice
function getComputerChoice() {
    return Math.floor(Math.random() * 3);
}

// Convert number → text
function convertChoice(choice) {
    if (choice === 0) return "rock";
    if (choice === 1) return "paper";
    return "scissors";
}

// Game logic
function play(player) {
    const computer = getComputerChoice();

    const playerText = convertChoice(player);
    const computerText = convertChoice(computer);

    playerChoiceDisplay.textContent = playerText;
    computerChoiceDisplay.textContent = computerText;

    if (player === computer) {
        result.textContent = "Draw!";
    } 
    else if (
        (player === 0 && computer === 2) ||
        (player === 1 && computer === 0) ||
        (player === 2 && computer === 1)
    ) {
        result.textContent = "You win!";
        playerScore++;
    } 
    else {
        result.textContent = "You lose!";
        computerScore++;
    }

    playerScoreDisplay.textContent = playerScore;
    computerScoreDisplay.textContent = computerScore;
}

// Event listeners (THIS replaces your while loop)
choices.forEach(choice => {
    choice.addEventListener("click", () => {
        if (choice.id === "rock") play(0);
        if (choice.id === "paper") play(1);
        if (choice.id === "scissors") play(2);
    });
});

// Reset button
resetBtn.addEventListener("click", () => {
    playerScore = 0;
    computerScore = 0;
    playerScoreDisplay.textContent = 0;
    computerScoreDisplay.textContent = 0;
    result.textContent = "Make your move!";
    playerChoiceDisplay.textContent = "-";
    computerChoiceDisplay.textContent = "-";
});