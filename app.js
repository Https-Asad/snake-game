const board = document.querySelector('.board')
const scoreEl = document.getElementById('score')
const highScoreEl = document.getElementById('high-score')
const timeEl = document.getElementById('time')

const blockHeight = 30
const blockWidth = 30
const blocks = {} 
let direction = 'down'
let IntervalId = null;
let timerInterval = null;
let gameStarted = false; 

let score = 0;
let highScore = localStorage.getItem('snake-high-score') || 0;
let time = 0;

highScoreEl.innerText = highScore;

const cols = Math.floor(board.clientWidth / blockWidth)
const rows = Math.floor(board.clientHeight / blockHeight)

let food;
let snake;

for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement('div')
        block.classList.add('block')
        board.appendChild(block)
        blocks[`${row}-${col}`] = block
    }
}

function updateTimer() {
    time++;
    timeEl.innerText = time;
}

function resetGame() {
    clearInterval(IntervalId);
    clearInterval(timerInterval);
    
    IntervalId = null;
    timerInterval = null;
    gameStarted = false; 

    score = 0;
    time = 0;
    scoreEl.innerText = score;
    timeEl.innerText = time;

    const startX = Math.floor(Math.random() * (rows - 4)) + 2;
    const startY = Math.floor(Math.random() * (cols - 4)) + 2;
    snake = [{ x: startX, y: startY }];
    food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };
    direction = ['up', 'down', 'left', 'right'][Math.floor(Math.random() * 4)];

    document.querySelectorAll('.snake').forEach(el => el.classList.remove('snake'));
    document.querySelectorAll('.food').forEach(el => el.classList.remove('food'));
    
    blocks[`${snake[0].x}-${snake[0].y}`].classList.add('snake');
    blocks[`${food.x}-${food.y}`].classList.add('food');
}
function render() {
    let head = { ...snake[0] }; 

    if (direction === 'left') head.y -= 1;
    else if (direction === 'right') head.y += 1;
    else if (direction === 'up') head.x -= 1;
    else if (direction === 'down') head.x += 1;

    const hitWall = head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols;
    const hitSelf = snake.some(segment => segment.x === head.x && segment.y === head.y);

    if (hitWall || hitSelf) {
        if (score > highScore) {
            highScore = score;
            localStorage.setItem('snake-high-score', highScore);
            highScoreEl.innerText = highScore;
        }
        alert(`Game Over! Score: ${score}`);
        resetGame();
        return; 
    }

    document.querySelectorAll('.snake').forEach(el => el.classList.remove('snake'));
    document.querySelectorAll('.food').forEach(el => el.classList.remove('food'));

    if (blocks[`${food.x}-${food.y}`]) {
        blocks[`${food.x}-${food.y}`].classList.add('food');
    }

    snake.unshift(head);
    if (head.x === food.x && head.y === food.y) {
        score += 10;
        scoreEl.innerText = score;
        food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) };
    } else {
        snake.pop(); 
    }

    snake.forEach((segment) => {
        if (blocks[`${segment.x}-${segment.y}`]) {
            blocks[`${segment.x}-${segment.y}`].classList.add('snake');
        }
    });
}

resetGame();

addEventListener('keydown', (e) => {
    if (!gameStarted) {
        gameStarted = true;
        IntervalId = setInterval(render,150);
        timerInterval = setInterval(updateTimer, 1000);
    }

    if (e.key === 'ArrowUp' && direction !== 'down') direction = 'up';
    else if (e.key === 'ArrowDown' && direction !== 'up') direction = 'down';
    else if (e.key === 'ArrowLeft' && direction !== 'right') direction = 'left';
    else if (e.key === 'ArrowRight' && direction !== 'left') direction = 'right';
});