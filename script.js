const Gameboard = (() => {
  let board = ["", "", "", "", "", "", "", "", ""];

  const setCell = (index, symbol) => {
    if (board[index] === "") {
      board[index] = symbol;
      return true;
    }
    return false;
  };

  const getBoard = () => board;
  const reset = () => (board = ["", "", "", "", "", "", "", "", ""]);

  return { setCell, getBoard, reset };
})();

const Game = (() => {
  let currentPlayer = "X";
  let gameOver = false;

  const winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const checkWinner = (board) => {
    for (const combo of winningCombos) {
      const [a, b, c] = combo;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a];
      }
    }
    return board.includes("") ? null : "Tie";
  };

  const playRound = (index) => {
    if (gameOver || !Gameboard.setCell(index, currentPlayer)) return;
    DisplayController.render();
    const result = checkWinner(Gameboard.getBoard());

    if (result) {
      DisplayController.showMessage(
        result === "Tie" ? "It’s a tie!" : `${result} wins!`
      );
      gameOver = true;
      return;
    }
    currentPlayer = currentPlayer === "X" ? "O" : "X";
  };

  const resetGame = () => {
    Gameboard.reset();
    currentPlayer = "X";
    gameOver = false;
    DisplayController.render();
    DisplayController.showMessage("");
  };

  return { playRound, resetGame };
})();

const DisplayController = (() => {
  const boardDiv = document.getElementById("board");
  const messageDiv = document.getElementById("message");
  const resetBtn = document.getElementById("resetBtn");

  const render = () => {
    const board = Gameboard.getBoard();
    boardDiv.innerHTML = "";
    board.forEach((cell, index) => {
      const cellDiv = document.createElement("div");
      cellDiv.classList.add("cell");
      cellDiv.textContent = cell;
      cellDiv.addEventListener("click", () => Game.playRound(index));
      boardDiv.appendChild(cellDiv);
    });
  };

  const showMessage = (msg) => (messageDiv.textContent = msg);

  resetBtn.addEventListener("click", Game.resetGame);

  render();

  return { render, showMessage };
})();
