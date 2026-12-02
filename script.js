const board = document.querySelector(".board");
const startButton = document.querySelector(".btn-start");
const modal = document.querySelector(".modal");
const StartGameModal = document.querySelector(".start-game");
const GameOverModal = document.querySelector(".game-over");
const restartButton = document.querySelector(".btn-restart");
const highScoreElement = document.querySelector("#high_score");
const ScoreElement = document.querySelector("#score");
const timeElement = document.querySelector("#time");
const blockHeight = 50;
const blockWidth = 50;

let highScore = localStorage.getItem("highScore") || 0;
let score = 0;
let time = `00-00`;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);
let IntervalId = null;
let TimerIntervalId = null;

let food = {
  x: Math.floor(Math.random() * rows),
  y: Math.floor(Math.random() * cols),
};

const blocks = {};

let snake = [
  {
    x: 1,
    y: 3,
  },
];

let direction = "down";

for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    const block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);
    blocks[`${row}-${col}`] = block;
  }
}

function render() {
  let head = null;

  blocks[`${food.x}-${food.y}`].classList.add("food");

  if (direction === "left") {
    head = { x: snake[0].x, y: snake[0].y - 1 };
  } else if (direction === "right") {
    head = { x: snake[0].x, y: snake[0].y + 1 };
  } else if (direction === "down") {
    head = { x: snake[0].x + 1, y: snake[0].y };
  } else if (direction === "up") {
    head = { x: snake[0].x - 1, y: snake[0].y };
  }

  const hitSelf = snake.some(
    (segment) => segment.x === head.x && segment.y === head.y,
  );

  if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols || hitSelf) {
    clearInterval(IntervalId);

    modal.style.display = "flex";
    StartGameModal.style.display = "none";
    GameOverModal.style.display = "flex";

    return;
  }
  if (head.x == food.x && head.y == food.y) {
    blocks[`${food.x}-${food.y}`].classList.remove("food");
    food = {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols),
    };
    blocks[`${food.x}-${food.y}`].classList.add("food");

    snake.unshift(head);

    score += 10;
    ScoreElement.innerText = score;
    if (score > highScore) {
      highScore = score;
      highScoreElement.innerText = highScore;
      localStorage.setItem("highScore", highScore);
    }
  }

  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
  });

  snake.unshift(head);
  snake.pop();

  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.add("fill");
  });
}

startButton.addEventListener("click", () => {
  modal.style.display = "none";
  IntervalId = setInterval(() => {
    render();
  }, 300);
  TimerIntervalId = setInterval(() => {
    let [min, sec] = time.split("-").map(Number);

    if (sec == 59) {
      min += 1;
      sec = 0;
    } else {
      sec += 1;
    }
    time = `${min}-${sec}`;

    timeElement.innerText = time;
  }, 1000);
});

restartButton.addEventListener("click", restartGame);

function restartGame() {
  clearInterval(IntervalId);
  Object.values(blocks).forEach((block) => {
    block.classList.remove("fill", "food");
  });
  score = 0;
  time = `00-00`;
  timeElement.innerText = time;
  ScoreElement.innerText = score;
  direction = "down";
  highScoreElement.innerText = highScore;

  modal.style.display = "none";
  snake = [{ x: 1, y: 3 }];
  food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols),
  };
  IntervalId = setInterval(() => {
    render();
  }, 300);
}

addEventListener("keydown", (event) => {
  if (event.key == "ArrowUp" && direction !== "down") {
    direction = "up";
  } else if (event.key == "ArrowRight" && direction !== "left") {
    direction = "right";
  } else if (event.key == "ArrowDown" && direction !== "up") {
    direction = "down";
  } else if (event.key == "ArrowLeft" && direction !== "right") {
    direction = "left";
  }
});
