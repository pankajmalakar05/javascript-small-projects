// script.js
const boxes = document.querySelectorAll(".box");
const resetBtn = document.getElementById("reset-btn");
const newGameBtn = document.getElementById("new-btn");
const msgContainer = document.getElementById("msg-container");
const msg = document.getElementById("msg");
const startBtn = document.getElementById("start-btn");
const gameContainer = document.querySelector(".game-container");
const setupScreen = document.querySelector(".setup");
const playerXInput = document.getElementById("playerX");
const playerOInput = document.getElementById("playerO");
const scoreX = document.getElementById("score-x");
const scoreO = document.getElementById("score-o");
const clickSound = document.getElementById("click-sound");
const winSound = document.getElementById("win-sound");
const drawSound = document.getElementById("draw-sound");

let turnX = true;
let count = 0;
let scores = { X: 0, O: 0 };
let players = { X: "Player X", O: "Player O" };

const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const startGame = () => {
  const xName = playerXInput.value.trim() || "Player X";
  const oName = playerOInput.value.trim() || "Player O";
  players.X = xName;
  players.O = oName;
  scoreX.innerText = `X (${xName}): 0`;
  scoreO.innerText = `O (${oName}): 0`;
  setupScreen.classList.add("hide");
  gameContainer.classList.remove("hide");
};

const resetBoard = () => {
  turnX = true;
  count = 0;
  boxes.forEach((box) => {
    box.innerText = "";
    box.disabled = false;
    box.classList.remove("win");
  });
  msgContainer.classList.add("hide");
};

const showWinner = (winner, winBoxes) => {
  msg.innerText = `${players[winner]} wins!`;
  msgContainer.classList.remove("hide");
  scores[winner]++;
  scoreX.innerText = `X (${players.X}): ${scores.X}`;
  scoreO.innerText = `O (${players.O}): ${scores.O}`;
  winSound.play();
  winBoxes.forEach((i) => boxes[i].classList.add("win"));
  boxes.forEach((box) => (box.disabled = true));
};

const checkWinner = () => {
  for (let pattern of winPatterns) {
    const [a, b, c] = pattern;
    if (
      boxes[a].innerText &&
      boxes[a].innerText === boxes[b].innerText &&
      boxes[b].innerText === boxes[c].innerText
    ) {
      showWinner(boxes[a].innerText, pattern);
      return true;
    }
  }
  return false;
};

const checkDraw = () => {
  if (count === 9) {
    msg.innerText = "It's a Draw!";
    msgContainer.classList.remove("hide");
    drawSound.play();
  }
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    box.innerText = turnX ? "X" : "O";
    box.disabled = true;
    clickSound.play();
    count++;
    if (!checkWinner()) {
      checkDraw();
    }
    turnX = !turnX;
  });
});

resetBtn.addEventListener("click", resetBoard);
newGameBtn.addEventListener("click", resetBoard);
startBtn.addEventListener("click", startGame);