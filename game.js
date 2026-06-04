function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * choices.length);

    return choices[randomIndex];
}

function getHumanChoice() {
    const choice = prompt("Enter your choice (rock, paper, or scissors):");

    if (choice != null) {
        const validChoices = ["rock", "paper", "scissors"];
        if (validChoices.includes(choice.toLowerCase())) {
            return choice.toLowerCase();
        } else {
            alert("Invalid choice. Please enter rock, paper, or scissors.");
            return getHumanChoice();
        }
    } else {
        alert("Input cannot be empty. Please enter rock, paper, or scissors.");
        return getHumanChoice();
    }

    return choice.toLowerCase();
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanSelection, computerSelection) {
        console.log(`You chose: ${humanSelection}`);
        console.log(`Computer chose: ${computerSelection}`);

        if (humanSelection === computerSelection) {
            console.log("It's a draw! No points awarded.");
        } else if (
            (humanSelection === "rock" && computerSelection === "scissors") ||
            (humanSelection === "paper" && computerSelection === "rock") ||
            (humanSelection === "scissors" && computerSelection === "paper")
        ) {
            console.log(`You win! ${humanSelection} beats ${computerSelection}`);
            console.log(`You are awarded 1 point.`);
            humanScore++;
        } else {
            console.log(`You lose! ${computerSelection} beats ${humanSelection}`);
            console.log(`Computer is awarded 1 point.`);
            computerScore++;
        }
    }

    for (let i = 1; i <= 5; i++) {
        console.log(`Round ${i}.`);

        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();

        playRound(humanSelection, computerSelection);
    }

    console.log(`Final Score: You ${humanScore} - Computer ${computerScore}`);
    if (humanScore > computerScore) {
        console.log("Congratulations. You win!");
    } else if (humanScore < computerScore) {
        console.log("Sorry. Computer wins!");
    } else {
        console.log("It's a tie!");
    }

}