console.log("Game Started");

let playerScore = 0;
let computerScore = 0;
let roundCount = 0;
let currentStreak = 0;
let moveHistory = [];

const emojiMap = { 'rock': '✊', 'paper': '✋', 'scissors': '✌️' };

function playGame(playerMove) {
    const choices = ['rock', 'paper', 'scissors'];
    const randomNumber = Math.random();
    let computerMove;

    if (randomNumber < 0.33) {
        computerMove = 'rock';
    } else if (randomNumber < 0.67) {
        computerMove = 'paper';
    } else {
        computerMove = 'scissors';
    }

    roundCount++;
    console.log("Round:", roundCount);
    console.log("Player Move: " + playerMove);
    console.log("Computer Move: " + computerMove);

    let result;
    let resultColor;
    const outcomeElement = document.getElementById('outcome');
    const movesDisplay = document.getElementById('moves-display');
    const playerCards = document.querySelectorAll('.choice-card');
    
    playerCards.forEach(card => card.classList.remove('winner'));
    outcomeElement.classList.remove('winner');

    void outcomeElement.offsetWidth;

    if (playerMove === computerMove) {
        result = "It's a tie!";
        resultColor = "#fff";
        currentStreak = 0; 
    } else if (
        (playerMove === "rock" && computerMove === "scissors") ||
        (playerMove === "paper" && computerMove === "rock") ||
        (playerMove === "scissors" && computerMove === "paper")
    ) {
        result = "Player Wins!";
        playerScore++;
        resultColor = "#00fff2";
        currentStreak++;
        document.getElementById(playerMove).classList.add('winner'); 
    } else {
        result = "Computer Wins!";
        computerScore++;
        resultColor = "#ff00ff";
        currentStreak = 0;
    }

    const historyItem = {
        player: emojiMap[playerMove],
        computer: emojiMap[computerMove],
        result: result,
        color: resultColor
    };
    moveHistory.unshift(historyItem);
    if (moveHistory.length > 10) moveHistory.pop();

    updateUI(playerMove, computerMove, result, resultColor);
}

function updateUI(playerMove, computerMove, result, resultColor) {
    const outcomeElement = document.getElementById('outcome');
    const movesDisplay = document.getElementById('moves-display');
    const historyList = document.getElementById('history-list');

    document.getElementById('player-score').innerText = playerScore;
    document.getElementById('computer-score').innerText = computerScore;
    document.getElementById('round-count').innerText = roundCount;
    document.getElementById('streak-count').innerText = currentStreak;

    movesDisplay.innerHTML = `You: ${emojiMap[playerMove]} <span style="margin: 0 10px; color: #555;">VS</span> Comp: ${emojiMap[computerMove]}`;
    
    outcomeElement.innerText = result;
    outcomeElement.style.color = resultColor;
    outcomeElement.classList.add('winner');

    historyList.innerHTML = moveHistory.map(item => `
        <li>
            <span>${item.player} vs ${item.computer}</span>
            <span style="color: ${item.color}; font-weight: bold;">${item.result}</span>
        </li>
    `).join('');
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;
    roundCount = 0;
    currentStreak = 0;
    moveHistory = [];

    document.getElementById('player-score').innerText = '0';
    document.getElementById('computer-score').innerText = '0';
    document.getElementById('round-count').innerText = '0';
    document.getElementById('streak-count').innerText = '0';
    document.getElementById('outcome').innerText = '';
    document.getElementById('moves-display').innerText = 'Choose your weapon!';
    document.getElementById('history-list').innerHTML = '';
    
    const playerCards = document.querySelectorAll('.choice-card');
    playerCards.forEach(card => card.classList.remove('winner'));
    
    console.log("Game Reset");
}