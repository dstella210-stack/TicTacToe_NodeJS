import { createInterface } from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { setTimeout } from "timers/promises";

let rl = createInterface({ input, output });
let board = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
const playerX = "X";
const playerO = "O";

const RED = "\x1b[31m";
const RESET = "\x1b[0m";

let gameOver = false;

function colorSpace(space) {
   return space == playerX
   ? `${RED}${playerX}${RESET}`
   : space == playerO
   ? `${RED}${playerO}${RESET}`
   : space;
}

function displayGame() {
  console.log(`\n ╭───┬───┬───╮`);  
  console.log(` │ ${colorSpace(board[0])} │ ${colorSpace(board[1])} │ ${colorSpace(board[2])} │`);
  console.log(` ├───┼───┼───┤`);
  console.log(` │ ${colorSpace(board[3])} │ ${colorSpace(board[4])} │ ${colorSpace(board[5])} │`);
  console.log(` ├───┼───┼───┤`);
  console.log(` │ ${colorSpace(board[6])} │ ${colorSpace(board[7])} │ ${colorSpace(board[8])} │`);
  console.log(` ╰───┴───┴───╯\n`);
}

const winConditions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

async function userMove() {
  let validMove = false;
  while (!validMove) {
    let move = await rl.question("Choose a board space! (0-8): ");
    move = Number(move) - 1;
    if (move < 0 || move > 8 || isNaN(move)) {
      console.log("Not a valid board spot! Try again!");
    } else if (board[move] == playerX || board[move] == playerO) {
      console.log("That spot if occupied. Try somewhere else!");
    } else {
      board[move] = playerX;
      validMove = true;
    }
  }
}

function checkWin(player) {
  for (let conditions of winConditions) {
    let [a, b, c] = conditions;
    if (board[a] == player && board[b] == player && board[c] == player) {
      return true;
    }
  }
  return false;
}

function checkTie() {
    for (let space of board) {
        if (space != playerX && space != playerO) {
            return false;
        }
    }
    return true;
}

function cpuMoveLogic(player) {
    for (let conditions of winConditions) {
        let [a, b, c] = conditions;
        if (board[a] == player && board[b] == player && board[c] != playerX && board[c] != playerO) {
            return c;
            }
        if (board[a] == player && board[c] == player && board[b] != playerX && board[b] != playerO) {
            return b;
            }
        if (board[b] == player && board[c] == player && board[a] != playerX && board[a] != playerO) {
            return a;
        }

        }
        return -1;
     }

function cpuMove() {
  let move = cpuMoveLogic(playerO);
  if (move == -1) {
    move = cpuMoveLogic(playerX);
  }
  if (move == -1) {
  let openSpace = [];
  for (let spaces in board) {
    if (board[spaces] != playerX && board[spaces] != playerO) {
      openSpace.push(spaces);
    }
  }
  let index = Math.floor(Math.random() * openSpace.length);
  move = openSpace[index];
}
  console.log("CPUs Turn....");
  board[move] = playerO;
}

async function main() {
  displayGame();

  while (!gameOver) {
    await userMove();
    console.clear();
    displayGame();

    if (checkWin(playerX)) {
      console.log("Player X wins!");
      gameOver = true;
    }
    cpuMove();
    displayGame();
    if (checkWin(playerO)) {
      console.log("Player 0 wins!");
      gameOver = true;
    } else if (checkTie()) {
        console.log("It's a tie!! Play again!");
        gameOver = true;
    }
  }

  rl.close();
}

main();
