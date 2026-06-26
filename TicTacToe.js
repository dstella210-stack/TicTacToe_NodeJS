import { createInterface } from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { setTimeout } from 'timers/promises';

 let rl = createInterface({input, output});
 let board = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
const playerX = "X";
const playerO = "O";

const RED = "\x1b[31m";
const RESET = "\x1b[0m";

let gameOver = false;

function displayGame() {
    console.log(`\n ╭───┬───┬───╮`);
    console.log(` │ ${board[0]} │ ${board[1]} │ ${board[2]} │`);
    console.log(` ├───┼───┼───┤`);
    console.log(` │ ${board[3]} │ ${board[4]} │ ${board[5]} │`);
    console.log(` ├───┼───┼───┤`);
    console.log(` │ ${board[6]} │ ${board[7]} │ ${board[8]} │`);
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

async function userMove(){
    let validMove = false;
    while (!validMove) {
    let move = await rl.question("Choose a board space! (0-8): " );
    move = Number(move) - 1;
    if (move < 0 || move > 8 || isNaN(move)) {
        console.log("Not a valid board spot! Try again!");
    } else if (board[move] == playerX || board[move] == playerO) {
        console.log("That spot if occupied. Try somewhere else!");
    } else {
        board[move] = `${RED}${playerX}${RESET}`;
        validMove = true;
    }
  }
}

function checkWin(player) {
    for (let conditions of winConditions) {
        let [a,b,c] = conditions;
        if (board[a] == playerX && board[b] == playerX && board[c] == playerX) {
            return true;
        }
    }
    return false;
}

    function cpuMove() {
    let openSpace = [];
    for (let spaces in board) {
        if (board[spaces] != playerX && board[spaces] != playerO) {
            openSpace.push(spaces);
        }
    }
    let index = Math.floor(Math.random() * openSpace.length);
    let move = openSpace[index];
    console.log("CPUs Turn....");
    board[move] = `${RED}${playerO}${RESET}`;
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
        } 
  }

  rl.close();
}

main();