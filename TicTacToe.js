import { createInterface } from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

 let rl = createInterface({input, output});
 let board = [" ", " ", " ", " ", " ", " ", " ", " ", " "];
const playerX = "X";
const playerO = "O";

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


displayGame();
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
    let move = await rl.question("Choose a board space! (1-9): " );
    move = Number(move);
    if (move < 0 || move > 8) {
        console.log("Not a valid board spot! Try again!");
    } else if (board[move] != " ") {
        console.log("That spot if occupied. Try somewhere else!");
    } else {
        board[move] = playerX;
        validMove = true;
    }
  }
}

function checkWin() {
    

}

while(!gameOver) {

}
