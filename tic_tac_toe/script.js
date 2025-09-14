/**
 * @file This file contains the game logic for a Tic-Tac-Toe game.
 * It includes features for playing against another human or a bot.
 */

const newGameScreen = document.querySelector('#new-game-screen');
const gameContainer = document.querySelector('#game-container');
const humanButton = document.querySelector('#human-button');
const botButton = document.querySelector('#bot-button');
const board = document.querySelector('.board');
const resetButton = document.querySelector('.reset');
const playerX = document.querySelector('#player-x');
const playerO = document.querySelector('#player-o');
const winnerModal = document.querySelector('#winner-modal');
const winnerMessage = document.querySelector('#winner-message');
const newGameButton = document.querySelector('#new-game-button');
const gameStatus = document.querySelector('.game-status');

let currentPlayer = 'X';
let gameActive = true;
// The current state of the game board, represented as an array of 9 cells.
// Each cell can be 'X', 'O', or an empty string ''.
let gameState = ['', '', '', '', '', '', '', '', ''];
let isBotEnabled = false;
let bot = null;
const botPlayer = 'O';

/**
 * Represents a bot player.
 */
class Bot {
    /**
     * @param {string} player The player symbol ('X' or 'O').
     */
    constructor(player) {
        this.player = player;
    }

    /**
     * Gets the bot's next move.
     * @param {Array<string>} gameState The current state of the board.
     * @returns {number} The index of the cell the bot wants to play.
     */
    getMove(gameState) {
        // To be implemented by subclasses
    }
}

/**
 * A bot that makes random moves.
 */
class RandomBot extends Bot {
    /**
     * Gets a random available cell.
     * @param {Array<string>} gameState The current state of the board.
     * @returns {number} The index of the cell to play.
     */
    getMove(gameState) {
        alert("To be implemented");
    }
}

/**
 * Checks if a player has won the game.
 * @param {Array<string>} board The current state of the board.
 * @param {string} player The player to check for a win.
 * @returns {boolean} True if the player has won, false otherwise.
 */
function isWinning(board, player) {
    // To be implemented.
    // ...

    // Check rows

    // Check columns

    // Check diagonals
}

/**
 * Makes a move on the board.
 * @param {string} player The player making the move.
 * @param {number} index The index of the cell to move to.
 */
function makeMove(player, index) {
    // To be implemented.

    // If the cell is already occupied or the game is over, return.

    // Update gameState
    gameState[index] = player;

    // Update the game board UI.
    // Hint: You can use querySelector to find the cell by its data-index attribute.
    // Example: document.querySelector(`[data-index='${index}']`)
    

    // Check winning and switch players if the game is still active.
    if (!checkWinning()) {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        updatePlayerHighlight();
    }
}

/**
 * Makes a move for the bot.
 */
function makeBotMove() {
    if (!isBotEnabled || currentPlayer !== botPlayer || !gameActive) {
        return;
    }

    const botMove = bot.getMove(gameState);
    if (botMove !== undefined) {
        makeMove(botPlayer, botMove);
    }
}

/**
 * Handles a click on a cell.
 * @param {Event} event The click event.
 */
function handleCellClick(event) {
    const clickedCellIndex = parseInt(event.target.getAttribute('data-index'));
    makeMove(currentPlayer, clickedCellIndex);

    if (isBotEnabled && gameActive) {
        setTimeout(makeBotMove, 500);
    }
}

/**
 * Checks if the game has been won or is a draw.
 * @returns {boolean} True if the game is over, false otherwise.
 */
function checkWinning() {
    if (isWinning(gameState, currentPlayer)) {
        gameActive = false;
        winnerMessage.textContent = `Player ${currentPlayer} has won!`;
        winnerModal.classList.remove('hidden');
        return true;
    }

    let roundDraw = !gameState.includes('');
    if (roundDraw) {
        gameActive = false;
        winnerMessage.textContent = 'Game ended in a draw!';
        winnerModal.classList.remove('hidden');
        return true;
    }

    return false;
}

/**
 * Updates the player highlight to indicate the current player.
 */
function updatePlayerHighlight() {
    if (currentPlayer === 'X') {
        playerX.classList.add('current-player');
        playerO.classList.remove('current-player');
    } else {
        playerO.classList.add('current-player');
        playerX.classList.remove('current-player');
    }
}

/**
 * Resets the game to its initial state.
 */
function handleReset() {
    gameActive = true;
    currentPlayer = 'X';
    gameState = Array(9).fill('');
    document.querySelectorAll('.cell').forEach(cell => cell.textContent = '');
    updatePlayerHighlight();
    winnerModal.classList.add('hidden');
}

/**
 * Starts a new game.
 * @param {boolean} isBot Whether the game is against a bot.
 */
function startGame(isBot) {
    isBotEnabled = isBot;
    if (isBotEnabled) {
        bot = new RandomBot(botPlayer);
    } else {
        bot = null;
    }
    newGameScreen.classList.add('hidden');
    gameContainer.classList.remove('hidden');
    gameStatus.textContent = isBot ? 'Playing with Bot' : 'Playing with Human';
    handleReset();
}

humanButton.addEventListener('click', () => startGame(false));
botButton.addEventListener('click', () => startGame(true));
newGameButton.addEventListener('click', () => {
    winnerModal.classList.add('hidden');
    newGameScreen.classList.remove('hidden');
    gameContainer.classList.add('hidden');
});

/**
 * Creates the game board.
 */
function createBoard() {
    for (let i = 0; i < 9; i++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');
        cell.setAttribute('data-index', i);
        cell.addEventListener('click', handleCellClick);
        board.appendChild(cell);
    }
}

createBoard();
resetButton.addEventListener('click', handleReset);