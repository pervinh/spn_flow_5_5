console.log("grid.js is working");
let board = document.getElementById("game-container");
let gridSize = 5; 
let letters = ["C","R","Y","C","A","R","A","A","M","S","O","M","S","I","T","W","Y","L","E","N","L","E","D","E","A"]; 

for (let i = 0; i < gridSize; i++) {
    for (let j = 0; j < gridSize; j++) {
        const cell = document.createElement("div");    
        if ((i === 0 && j === 2) || (i === 2 && j === 1)) {
            cell.classList.add("red_cell");
        } 
        else if ((i === 0 && j === 0) || (i === 3 && j === 1)) {
            cell.classList.add("blue_cell");
        }
        else if ((i === 4 && j === 2) || (i === 3 && j === 4)) {
            cell.classList.add("green_cell");
        }
        else if ((i === 0 && j === 3) || (i === 3 && j === 2)) {
            cell.classList.add("pink_cell");
        }       
        else if ((i === 1 && j === 3) || (i === 2 && j === 2)) {
            cell.classList.add("orange_cell");
        }   
        else{
            cell.classList.add("cell");
        }
        cell.dataset.letter = letters[i * gridSize + j]; 
        cell.dataset.row = i;
        cell.dataset.col = j;
        board.appendChild(cell);
    }
}