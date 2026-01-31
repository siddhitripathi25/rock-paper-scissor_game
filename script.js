console.log("Game Started");

let playerScore = 0;
let computerScore = 0;

function playGame(playerMove) {
    const choices = ['rock', 'paper', 'scissors'];
    const randomNumber = Math.random();
    let computerMove;

    // Determine computer move
    if (randomNumber < 0.33) {
        computerMove = 'rock';
    } else if (randomNumber < 0.67) {
        computerMove = 'paper';
    } else {
        computerMove = 'scissors';
    }

    console.log("Player Move: " + playerMove);
    console.log("Computer Move: " + computerMove);

    let result;
    const outcomeElement = document.getElementById('outcome');
    const movesDisplay = document.getElementById('moves-display');
    const playerCards = document.querySelectorAll('.choice-card');

    // Reset animations
    playerCards.forEach(card => card.classList.remove('winner'));
    outcomeElement.classList.remove('winner');

    // Logic to determine winner
    if (playerMove === computerMove) {
        result = "It's a tie!";
        outcomeElement.style.color = "#fff"; // White for tie
    } else if (
        (playerMove === "rock" && computerMove === "scissors") ||
        (playerMove === "paper" && computerMove === "rock") ||
        (playerMove === "scissors" && computerMove === "paper")
    ) {
        result = "Player Wins!";
        playerScore++;
        outcomeElement.style.color = "#00fff2"; // Cyan for player win
        document.getElementById(playerMove).classList.add('winner'); // Highlight player's card
    } else {
        result = "Computer Wins!";
        computerScore++;
        outcomeElement.style.color = "#ff00ff"; // Magenta for computer win
    }

    // Update UI
    document.getElementById('player-score').innerText = playerScore;
    document.getElementById('computer-score').innerText = computerScore;

    // Update text with emojis
    const emojiMap = { 'rock': '✊', 'paper': '✋', 'scissors': '✌️' };
    movesDisplay.innerHTML = `You: ${emojiMap[playerMove]} <span style="margin: 0 10px; color: #555;">VS</span> Comp: ${emojiMap[computerMove]}`;

    outcomeElement.innerText = result;
    outcomeElement.classList.add('winner'); // Pulse animation on result

    // Check for game reset (optional, e.g. first to 10)
    // if (playerScore === 5 || computerScore === 5) { ... }
}