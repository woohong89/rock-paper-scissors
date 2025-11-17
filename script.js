// Score variables
let humanScore = 0;
let computerScore = 0;

// Get DOM elements (the divs we'll update)
const resultsDiv = document.getElementById('results');
const scoreDiv = document.getElementById('score');

// Computer choice function (unchanged)
function getComputerChoice() {
  const choices = ['rock', 'paper', 'scissors'];
  return choices[Math.floor(Math.random() * 3)];
}

// Play one round - REFACTORED
function playRound(humanChoice) {
  // Get computer's choice
  const computerChoice = getComputerChoice();

  let roundResult = '';

  // Determine winner
  if (humanChoice === computerChoice) {
    roundResult = `It's a tie! Both chose ${humanChoice}`;
  } else if (
    (humanChoice === 'rock' && computerChoice === 'scissors') ||
    (humanChoice === 'paper' && computerChoice === 'rock') ||
    (humanChoice === 'scissors' && computerChoice === 'paper')
  ) {
    roundResult = `You win this round! ${humanChoice} beats ${computerChoice}`;
    humanScore++;
  } else {
    roundResult = `Computer wins this round! ${computerChoice} beats ${humanChoice}`;
    computerScore++;
  }

  // Update the results div on the page
  resultsDiv.textContent = roundResult;

  // Update the score div on the page
  scoreDiv.textContent = `Score - You: ${humanScore} | Computer: ${computerScore}`;

  // Check if someone won the game (reached 5 points)
  if (humanScore === 5) {
    resultsDiv.textContent = `🎉 YOU WON THE GAME! Final Score: ${humanScore} - ${computerScore}`;
    disableButtons();
  } else if (computerScore === 5) {
    resultsDiv.textContent = `😢 Computer won the game. Final Score: ${humanScore} - ${computerScore}`;
    disableButtons();
  }
}

// Disable buttons when game is over
function disableButtons() {
  document.getElementById('rock').disabled = true;
  document.getElementById('paper').disabled = true;
  document.getElementById('scissors').disabled = true;
}

// Event listeners for buttons
document.getElementById('rock').addEventListener('click', () => {
  playRound('rock');
});

document.getElementById('paper').addEventListener('click', () => {
  playRound('paper');
});

document.getElementById('scissors').addEventListener('click', () => {
  playRound('scissors');
});
