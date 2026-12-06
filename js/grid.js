console.log("grid.js is working");
let gameBoard = document.getElementById("grid-container");
let gridSize = 5; 
let letters = ["C","R","Y","C","A","R","A","A","M","S","O","M","S","I","T","W","Y","L","E","N","L","E","D","E","A"]; 
function startGame(){
    document.querySelectorAll('.red_cell').forEach((element, index) => {
        redcell = document.querySelectorAll('.red_cell')[index];
        redcell.textContent = element.dataset.letter;
    });
    document.querySelectorAll('.blue_cell').forEach((element, index) => {
        let bluecell = document.querySelectorAll('.blue_cell')[index];
        bluecell.textContent = element.dataset.letter;
    });
    document.querySelectorAll('.green_cell').forEach((element, index) => {
        let greencell = document.querySelectorAll('.green_cell')[index];
        greencell.textContent = element.dataset.letter;
    });
    document.querySelectorAll('.pink_cell').forEach((element, index) => {
        let pinkcell = document.querySelectorAll('.pink_cell')[index];
        pinkcell.textContent = element.dataset.letter;
    });
    document.querySelectorAll('.orange_cell').forEach((element, index) => {
        let orangecell = document.querySelectorAll('.orange_cell')[index];
        orangecell.textContent = element.dataset.letter;
    });
}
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
        gameBoard.appendChild(cell);
    }
}

startGame();

