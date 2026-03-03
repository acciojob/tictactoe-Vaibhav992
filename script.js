//your JS code here. If required.
let player1 = "";
let player2 = "";
let currentPlayer = "";
let gameActive = true;

const submitBtn = document.getElementById("submit");
const message = document.querySelector(".message");
const cells = document.querySelectorAll(".cell");

submitBtn.addEventListener("click", function () {
  player1 = document.getElementById("player-1").value;
  player2 = document.getElementById("player-2").value;

  if (player1 === "" || player2 === "") return;

  document.getElementById("start-screen").style.display = "none";
  document.getElementById("game").style.display = "block";

  currentPlayer = player1;
  message.textContent = `${currentPlayer}, you're up`;
});

cells.forEach(cell => {
  cell.addEventListener("click", function () {

    if (!gameActive || this.textContent !== "") return;

    if (currentPlayer === player1) {
      this.textContent = "x";
      currentPlayer = player2;
    } else {
      this.textContent = "o";
      currentPlayer = player1;
    }

    checkWinner();
    if (gameActive)
      message.textContent = `${currentPlayer}, you're up`;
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
    ["3", "5", "7"]
  ];

  winPatterns.forEach(pattern => {
    const [a, b, c] = pattern;

    const cellA = document.getElementById(a).textContent;
    const cellB = document.getElementById(b).textContent;
    const cellC = document.getElementById(c).textContent;

    if (cellA !== "" && cellA === cellB && cellB === cellC) {
      gameActive = false;
      const winner = cellA === "x" ? player1 : player2;
      message.textContent = `${winner} congratulations you won!`;
    }
  });
}