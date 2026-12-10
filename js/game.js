console.log("game.js is working");
let isDragging = false;
let selectedCell = null;
let lastSelectedCell = null;
let selectedColor = null;
let selectedLetters = [];
let currentFlow = [];
let answers = [];
let word = "";
let gt = ["GOODBYESTRANGER","LAZARUSRISING","DESPAIR","READINGISFUNDEMENTAL","STUCKINTHEMIDDLEWITHYOU","THETRAP","THEEND","TOMBSTONE"];
let colorIndex = 0;
let flowIndex = 0;
let previousFlows = [];
let numberOfRemovedFlows = 0;
let answerColorIndices = [];
let scoreText = "";
let numberOfAllAnswers = 0;
let gameOver = false;
let showLettersInFlow = false;
let bookendColorMap = [
    "#008000", // Green
    "#FF0000", // Red
    "#0000FF", // Blue
    "#aa1e35", // Pink
    "#FFA500",  // Orange
    "#6205f7",  // Yellow
    "#800080",  // Purple
    "#415757",  // Cyan
];
let ColorMap = {
    "G": "#008000", // Green
    "R": "#FF0000", // Red
    "B": "#0000FF", // Blue
    "P": "#aa1e35", // Pink
    "O": "#FFA500",  // Orange
    "Y": "#6205f7",  // Yellow
    "M": "#800080",  // Purple
    "C": "#415757",  // Cyan
};


function colorBookEnds() {
    document.querySelectorAll('.cell.bookend').forEach((cell) => {
        const bookendColorIndex = Number(cell.dataset.bookendIndex);
        cell.style.backgroundColor = bookendColorMap[bookendColorIndex];
    });
}
function showLetters(condition){
    if(!condition){
        document.querySelectorAll('.cell:not(.bookend)').forEach(cell => {
        cell.style.color = "transparent";
        });
    }
    else{
        document.querySelectorAll('.cell:not(.bookend)').forEach(cell => {
        cell.style.color = "";
        });
    }
}



function checkColor(cell1,cell2){
    if (cell2.hasClass("bookend")){
        let currentColor = cell2.css("background-color");
        let previousColor = cell1.css("background-color");
        return currentColor == previousColor;
    }
    else{
        return false;
    }
}

function isNeighbor(cell1, cell2) {

    let row1 = Number(cell1.data("row"));
    let col1 = Number(cell1.data("col"));

    let row2 = Number(cell2.data("row"));
    let col2 = Number(cell2.data("col"));

    return Math.abs(row1 - row2) +
           Math.abs(col1 - col2) === 1;
}

function checkFinalResults(words){
    const normalize = word => word.toLowerCase().split('').sort().join('');
    const normalizedWords = new Set(words.map(normalize));
    const result = gt.every(word => normalizedWords.has(normalize(word)));
    console.log(result);
    if(result){
        showLetters(true);
        gameOver = true;
        setTimeout(() => {
        alert("Congratulations :)");
        }, 100);
    }
    else{
        setTimeout(() => {
        alert("some answers are wrong :(");
        }, 100);
    }
}
function resetGame() {
    selectedLetters.length = 0;
    answers.length = 0;
    word = "";
    lastSelectedCell = null;
    isDragging = false;
    previousFlows.length = 0;
    $(".cell").removeClass("selected");
    $(".cell").css("background-color", "");
    $(".cell").css("border", "");
    //$(".cell.bookend").css("background-color", bookendColor);
        //document.querySelectorAll('.cell').forEach((element, index) => {
        //let cell = document.querySelectorAll('.cell')[index];
        //cell.textContent = [];
    //document.querySelectorAll('.counter-cell').textContent = 
    updateAnswerCount();
    numberOfAllAnswers = 0;
    colorBookEnds();
    showLetters(false);
    showHintLetters();
    gameOver = false;  
   // restartCounterText();
}
function resetCell(cell) {
    cell.removeClass("selected");
    cell.css("background-color", "");
    if (cell.hasClass("bookend")) {
        const bookendColorIndex = Number(cell[0].dataset.bookendIndex);
        cell.css("background-color", bookendColorMap[bookendColorIndex]);
    }
    else{
        cell.css("color", "transparent");
    }
    cell.css("border", "");
    cell.textContent = "";
    selectedLetters.length = 0;
}

function resetFlow(selectedFlow) {
    lastSelectedCell = null;
    for (let i = 0; i < selectedFlow.length; i++) {
        let row = selectedFlow[i][0];
        let col = selectedFlow[i][1];
        let cell = $(".cell[data-row='" + row + "'][data-col='" + col + "']");
        resetCell(cell);
        currentFlow = []; 
        showHintLetters();      
    }
}

$(document).ready(function() {
    colorBookEnds();
    updateAnswerCount();
    showLetters(false);
    showHintLetters();
    $(".cell.bookend").mousedown(function(event) {
        if (gameOver){
            return;
        }
        event.preventDefault();
        isDragging = true;
        console.log("mousedown event triggered");
        selectedCell = $(event.currentTarget);
        selectedColor = selectedCell.css("background-color");
        if ((selectedCell.length && selectedCell[0] !== lastSelectedCell) && (!selectedCell.hasClass("selected"))){
            selectedCell.css("background-color", selectedColor);
            lastSelectedCell = selectedCell[0];
            selectedLetters.push(selectedCell.data("letter"));
            selectedCell.addClass("selected");
            selectedCell.css("border", "3px white solid");
            currentFlow.push([selectedCell.data("row"), selectedCell.data("col")]);
            flowIndex = selectedCell[0].dataset.bookendIndex;
            //updateCounterText(flowIndex,currentFlow.length);
            //console.log("Selected letters:", selectedLetters);
        }
        else if (selectedCell.hasClass("selected")) {
            console.log("Cell is already selected. Resetting the flow.");
            console.log("Previous flows before reset:", previousFlows);
            console.log("Answers before reset:", answers);
            const flowToRemoveIndex = previousFlows.findIndex(flow => flow.some(cell => cell[0] === selectedCell.data("row") && cell[1] === selectedCell.data("col")));
            if (flowToRemoveIndex !== -1) {
                const flowToRemove = previousFlows[flowToRemoveIndex];
                resetFlow(flowToRemove);
                //updateCounterText(flowIndex,0);
                console.log("Reset flow index:", flowToRemoveIndex);
                previousFlows.splice(flowToRemoveIndex, 1);
                answers.splice(flowToRemoveIndex, 1);
                //answers[flowToRemoveIndex] = null; // Mark the answer as null instead of removing it
                console.log("Removed flow:", flowToRemove);
                console.log("Updated answers:", answers);
                updateAnswerCount();
            }
        }
    });

    $(".cell").mousemove((event) => {
        event.preventDefault();
        if (isDragging) {
            console.log("mousemove event triggered");
            const cell = $(event.currentTarget);
            if (!cell.hasClass("selected") && !cell.hasClass("bookend")) {
                if ((cell.length && cell[0] !== lastSelectedCell) ){
                    if (isNeighbor($(lastSelectedCell), cell)) {
                        lastSelectedCell = cell[0];
                        cell.css("background-color", selectedColor);
                        cell.css("border", "3px white solid");
                        selectedLetters.push(cell.data("letter"));
                        //console.log("Selected letters:", selectedLetters);
                        cell.addClass("selected");
                        currentFlow.push([cell.data("row"), cell.data("col")]);
                        //updateCounterText(flowIndex,currentFlow.length);
                        if(showLettersInFlow){
                            cell.css("color","");
                        }
                    }
                    else{
                        resetFlow(currentFlow);
                    }
                }
            }
        }
    });
    // Relase Mouse Event
    $(".cell").mouseup(function() {
        event.preventDefault();
        if (isDragging) {
            isDragging = false;
            console.log("mouseup event triggered");
            let finalCell = $(event.currentTarget);
                   
            if(!finalCell.hasClass("bookend")){
                //updateCounterText(flowIndex,0);
                resetFlow(currentFlow);
                finalCell = null;
                console.log("exit1")
            }
            else if((finalCell.hasClass("bookend")) && !checkColor($(lastSelectedCell), finalCell)){
                //updateCounterText(flowIndex,0);
                resetFlow(currentFlow);
                finalCell = null;
                console.log("exit2")
            }

            else if (finalCell.hasClass("selected")) {
                //updateCounterText(flowIndex,0);
                resetFlow(currentFlow);
                finalCell = null;
                console.log("exit3")
            }

            else if ((finalCell.length && finalCell[0] !== lastSelectedCell) && (!finalCell.hasClass("selected"))){
                if (isNeighbor($(lastSelectedCell), finalCell)) {
                    selectedLetters.push(finalCell.data("letter"));
                    finalCell.css("border", "3px white solid");
                    finalCell.css("background-color", selectedColor);
                    lastSelectedCell = finalCell[0];
                    finalCell.addClass("selected");
                    currentFlow.push([finalCell.data("row"), finalCell.data("col")]);

                    if (selectedLetters.length > 1) {
                       //updateCounterText(flowIndex,currentFlow.length);
                        word  = selectedLetters.join("");
                        answers.push(word);
                        selectedLetters.length = 0;
                        //console.log("Selected word:", word)
                        previousFlows.push(currentFlow.slice());
                        //console.log("Previous flows:", previousFlows);
                        currentFlow.length = 0;
                        console.log(answers); 
                        updateAnswerCount(); 
                        numberOfAllAnswers++;            
                    }

                    if ($(".cell").length === $(".cell.selected").length) {
                        console.log("Final answers:", answers);
                        checkFinalResults(answers);
                    }
                }
            }
        }
    }
)



})  
