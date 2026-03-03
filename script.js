let player1 = "";
let player2 = "";
let currentPlayer = "";
let gameActive = false;

const submitBtn = document.getElementById("submit");
const message = document.querySelector(".message");
const cells = document.querySelectorAll(".cell");

submitBtn.addEventListener("click", function () {
  player1 = document.getElementById("player-1").value;
  player2 = document.getElementById("player-2").value;

  if (player1 === "" || player2 === "") return;

  currentPlayer = player1;
  gameActive = true;

  message.textContent = `${currentPlayer}, you're up`;
});

cells.forEach((cell) => {
  cell.addEventListener("click", function () {
    if (!gameActive) return;
    if (this.textContent !== "") return;

    if (currentPlayer === player1) {
      this.textContent = "x";
      currentPlayer = player2;
    } else {
      this.textContent = "o";
      currentPlayer = player1;
    }

    checkWinner();

    if (gameActive) {
      message.textContent = `${currentPlayer}, you're up`;
    }
  });
});

function checkWinner() {
  const winPatterns = [
    ["1", "2", "3"],
    ["4", "5", "6"],
    ["7", "8", "9"],
    ["1", "4", "7"],
    ["2", "5", "8"],
    ["3", "6", "9"],
    ["1", "5", "9"],
    ["3", "5", "7"],
  ];

  for (let pattern of winPatterns) {
    const a = document.getElementById(pattern[0]).textContent;
    const b = document.getElementById(pattern[1]).textContent;
    const c = document.getElementById(pattern[2]).textContent;

    if (a !== "" && a === b && b === c) {
      gameActive = false;

      const winner = a === "x" ? player1 : player2;
      message.textContent = `${winner} congratulations you won!`;

      return;
    }
  }
}