// Step 1: Player choice
let humanScore = 0;
let computerScore = 0;
function getHumanChoice() {
  return prompt('Rock, Paper, or Scissors?').toLowerCase();
}

const playerChoice = getHumanChoice();
// Step 2 Computer choice
function getComputerChoice() {
  const choices = ['rock', 'paper', 'scissors'];
  return choices[Math.floor(Math.random() * 3)];
}
const computerChoice = getComputerChoice();
// Step 3 Compare
function playRound(humanChoice, computerChoice) {
  let results = '';

  if (humanChoice === computerChoice) {
    results = "It's a tie!";
  } else if (
    (humanChoice === 'rock' && computerChoice === 'scissors') ||
    (humanChoice === 'paper' && computerChoice === 'rock') ||
    (humanChoice === 'scissors' && computerChoice === 'paper')
  ) {
    results = 'You win!';
    humanScore++;
  } else {
    results = 'Computer wins!';
    computerScore++;
  }

  console.log(
    `You chose ${humanChoice}, computer chose ${computerChoice}. ${results}`
  );
  return results;
}
playRound(playerChoice, computerChoice);
