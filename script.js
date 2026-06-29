const board = document.querySelector('.board');
const startButton = document.querySelector(".btn-start")
const modal = document.querySelector(".modal")
const startGameModal = document.querySelector(".game-start")
const gameOverModal = document.querySelector(".game-over")
const restartButton = document.querySelector('.btn-restart')
const highScoreDisplay = document.querySelector("#high-score");
const scoreDisplay = document.querySelector("#score");
const timeElement = document.querySelector("#timer");
const restartHighscoreDisplay = document.querySelector(".high-score-res");
const yourScoreDisplay = document.querySelector(".your-score");

const blockHeight = 50;
const blockWidth = 50;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);


let intervalId = null;
let timerIntervalId = null;

let highScore = localStorage.getItem('HighScore') ? localStorage.getItem('HighScore') : 0
let score = 0
let time = `00-00`

let food = {
    x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)
}
highScoreDisplay.innerText = highScore
restartHighscoreDisplay.innerText = highScore





const blocks = []
const snake = [
    { x: 1, y: 3 },
]
let direction = 'right'



for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
        const block = document.createElement('div');
        block.classList.add('block');
        board.appendChild(block);
        // block.innerText = `${row}-${col}`
        blocks[`${row}-${col}`] = block;
    }
}

function render() {
    let head = null
    highScoreDisplay.innerText = highScore;
    restartHighscoreDisplay.innerText = highScore;

    blocks[`${food.x}-${food.y}`].classList.add("food")

    if (direction === "left") {
        head = { x: snake[0].x, y: snake[0].y - 1 }
    } else if (direction === "right") {
        head = { x: snake[0].x, y: snake[0].y + 1 }
    } else if (direction === "down") {
        head = { x: snake[0].x + 1, y: snake[0].y }
    } else if (direction == "up") {
        head = { x: snake[0].x - 1, y: snake[0].y }
    }

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill')
    })

    if (head.x == food.x && head.y == food.y) {
        blocks[`${food.x}-${food.y}`].classList.remove("food")
        food = {
            x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols)
        }
        snake.unshift(head)
        score += 10
        scoreDisplay.innerText = score

        if (highScore < score) {
            highScore = score
            localStorage.setItem('HighScore', highScore)
        }


    }
    snake.unshift(head)
    snake.pop()

    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
        stopGame()
    }

    snake.forEach(segment => {
        blocks[`${segment.x}-${segment.y}`].classList.add('fill')
    })


}


addEventListener("keydown", (event) => {
    if (event.key == "ArrowUp") {
        direction = "up"
    } else if (event.key == "ArrowRight") {
        direction = "right"
    } else if (event.key == "ArrowLeft") {
        direction = "left"
    } else if (event.key == "ArrowDown") {
        direction = "down"
    }
})



startButton.addEventListener("click", () => {
    gamerun()
})

restartButton.addEventListener("click", () => {
    restartGame()
})

function stopGame() {
    clearInterval(intervalId);
    modal.style.display = "flex";
    const startGameModal = document.querySelector(".start-game");
    if (startGameModal) startGameModal.style.display = "none";
    gameOverModal.style.display = "flex";
    yourScoreDisplay.innerText = score
    score = 0
    time = `00-00`
    return;
}

function gamerun() {
    score = 0
    time = `00-00`
    scoreDisplay.innerText = score;
    timeElement.innerText = "0:00";
    intervalId = setInterval(() => {
        modal.style.display = "none"
        render()
    }, 300)

    timerIntervalId = setInterval(() => {
        let [min, sec] = time.split("-").map(Number)
        if (sec == 59) {
            min += 1
            sec = 0
        } else
            sec += 1
        time = `${min} -${sec} `
        timeElement.innerText = time
    }, 1000)
}

function restartGame() {
    clearInterval(intervalId);
    clearInterval(timerIntervalId);
    
    if (blocks[`${food.x}-${food.y}`]) {
        blocks[`${food.x}-${food.y}`].classList.remove("food");
    }
    
    snake.forEach(segment => {
        if (blocks[`${segment.x}-${segment.y}`]) {
            blocks[`${segment.x}-${segment.y}`].classList.remove('fill');
        }
    });
    
    snake.length = 0;
    snake.push({ x: 1, y: 3 });

    food = {
        x: Math.floor(Math.random() * rows),
        y: Math.floor(Math.random() * cols)
    };

    direction = 'right';
    modal.style.display = "none";
    gameOverModal.style.display = "none";
    
    gamerun();
}