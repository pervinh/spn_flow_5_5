console.log("grid.js is working");
let gameBoard = document.getElementById("grid-container");
let gridSize = 11; 
let hintLetters = true;
let letters = ["","","","","","","","","","","",
   "", "G","T","O","M","Z","A","R","U","S","D",
"","O","N","E","B","A","G","E","R","R","E",
"","O","O","T","S","L","N","T","S","I","S",
"","D","B","Y","E","S","A","H","I","A","P",
"","M","E","T","U","T","R","E","N","I","U",
"","E","N","S","C","K","I","T","G","R","O",
"","D","T","R","E","A","N","R","A","P","Y",
"","N","A","N","I","D","T","T","E","N","H",
"","U","L","G","M","E","H","H","E","D","T",
"","F","S","I","I","D","D","L","E","W","I"]; 
function startGame(){
    document.querySelectorAll('.cell').forEach((element, index) => {
        cell = document.querySelectorAll('.cell')[index];
        //if (cell.classList.contains("bookend")) {
        //    cell.style.backgroundColor = bookendColor;}
        cell.textContent = element.dataset.letter;
        //showLetters(false);
    });
}
function showHintLetters() {
    if (hintLetters) {
        const hintCells = [
            [2, 3], [3, 0], [4, 4], [5, 4], [3,9],
            [4, 5], [8, 2], [8, 3], [9, 5], [4,0]
        ];
        hintCells.forEach(([row, col]) => {
            const cell = document.querySelector(
                `.cell[data-row="${row}"][data-col="${col}"]`
            );

            if (cell) {
                cell.style.color = "";
            }
        });
    }
}


for (let i = 0; i < gridSize; i++) {
    for (let j = 0; j < gridSize; j++) {
        const cell = document.createElement("div");  
        if (i == 0 && j == 0) {
        //empty corner cell, do nothing
        }
        if (i == 0) {
            cell.classList.add("row-header");
            cell.textContent = j;
        } 
        else if (j == 0) {
            cell.classList.add("col-header");
            cell.textContent = i;
        }
        else {         
            if ((i === 1 && j === 1) || (i === 2 && j === 8)){
                cell.classList.add("bookend");
                cell.dataset.bookendIndex = 0;
            }
            else if((i===3 && j===5) || (i===6 && j===8)){
                cell.classList.add("bookend");
                cell.dataset.bookendIndex = 1;
            }
            else if((i===1 && j===10) || (i===6 && j===9)){
                cell.classList.add("bookend");
                cell.dataset.bookendIndex = 2;
            }
            else if((i===7 && j===3) || (i===9 && j===2)){
                cell.classList.add("bookend");
                cell.dataset.bookendIndex = 3;
            }
            else if((i===6 && j===3) || (i===5 && j===10)){
                cell.classList.add("bookend");
                cell.dataset.bookendIndex = 4;
            }
            else if((i===3 && j===7) || (i===7 && j===9)){
                cell.classList.add("bookend");
                cell.dataset.bookendIndex = 5;
            }
            else if((i===8 && j===7) || (i===9 && j===9)) {
                cell.classList.add("bookend");
                cell.dataset.bookendIndex = 6;
            }
            else if((i===1 && j===2) || (i===2 && j===3)) {
                cell.classList.add("bookend");
                cell.dataset.bookendIndex = 7;
            }
            cell.classList.add("cell");
            cell.dataset.letter = letters[i * gridSize + j]; 
            cell.dataset.row = i-1;
            cell.dataset.col = j-1;
        }
        gameBoard.appendChild(cell);       
    }
}


startGame();
//showLetters(false);

