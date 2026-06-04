function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    return choices[Math.floor(Math.random() * choices.length)];
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    let round = 1;

    const humanScoreEl = document.getElementById("human-score");
    const computerScoreEl = document.getElementById("computer-score");
    const resultBox = document.getElementById("result-box");
    const gameOverDiv = document.getElementById("game-over");
    const gameOverResult = document.getElementById("game-over-result");
    const playAgainBtn = document.getElementById("play-again");
    const infoBar = document.getElementById("info-bar");
    const buttons = document.querySelectorAll(".choice-btn");

    function setButtons(disabled) {
        buttons.forEach(btn => (btn.disabled = disabled));
    }

    function updateScoreboard() {
        humanScoreEl.textContent = humanScore;
        computerScoreEl.textContent = computerScore;
    }

    function showResult({ outcomeClass, outcomeText, detail, roundNum }) {
        resultBox.innerHTML = `
      <div class="result-round">Round ${roundNum}</div>
      <div class="result-outcome ${outcomeClass}">${outcomeText}</div>
      <div class="result-detail">${detail}</div>
    `;
    }

    function playRound(humanSelection) {
        const computerSelection = getComputerChoice();
        let outcomeClass, outcomeText;

        if (humanSelection === computerSelection) {
            outcomeClass = "draw";
            outcomeText = "Draw — no points.";
        } else if (
            (humanSelection === "rock" && computerSelection === "scissors") ||
            (humanSelection === "paper" && computerSelection === "rock") ||
            (humanSelection === "scissors" && computerSelection === "paper")
        ) {
            outcomeClass = "win";
            outcomeText = "You win this round!";
            humanScore++;
        } else {
            outcomeClass = "lose";
            outcomeText = "CPU wins this round.";
            computerScore++;
        }

        const emojis = { rock: "🪨", paper: "📄", scissors: "✂️" };
        const detail = `You: ${emojis[humanSelection]} ${humanSelection}  ·  CPU: ${emojis[computerSelection]} ${computerSelection}`;

        showResult({ outcomeClass, outcomeText, detail, roundNum: round });
        updateScoreboard();

        if (humanScore === 5 || computerScore === 5) {
            endGame();
        } else {
            round++;
            infoBar.textContent = `Round ${round} — You ${humanScore}  ·  CPU ${computerScore}`;
        }
    }

    function endGame() {
        setButtons(true);
        gameOverDiv.classList.add("show");

        if (humanScore > computerScore) {
            gameOverResult.textContent = "You Win!";
            gameOverResult.className = "game-over-result win";
        } else if (computerScore > humanScore) {
            gameOverResult.textContent = "CPU Wins.";
            gameOverResult.className = "game-over-result lose";
        } else {
            gameOverResult.textContent = "It's a Tie.";
            gameOverResult.className = "game-over-result draw";
        }
    }

    function resetGame() {
        humanScore = 0;
        computerScore = 0;
        round = 1;

        updateScoreboard();
        gameOverDiv.classList.remove("show");
        setButtons(false);
        infoBar.textContent = "Round 1 of ∞ — first to 5 points wins";
        resultBox.innerHTML = `
      <div class="result-round">Round 1</div>
      <div class="result-outcome draw">Make your move.</div>
    `;
    }

    buttons.forEach(btn => {
        btn.addEventListener("click", () => playRound(btn.dataset.choice));
    });

    playAgainBtn.addEventListener("click", resetGame);
}

document.addEventListener("DOMContentLoaded", playGame);