console.log("game.js is working");
let isDragging = false;
let selectedCell = null;
let lastSelectedCell = null;
let selectedColor = null;
let selectedLetters = [];
let currentFlow = [];
let answers = [];
let word = "";
let gt = ["CROWLEY","SAM","MARY","DEAN","CASTIEL"];
let colorMap = {
    "red_cell": "#FF0000",
    "blue_cell": "#0000FF",
    "green_cell": "#00FF00",
    "pink_cell": "#5d12b3",
    "orange_cell": "#FFA500"
};
let colorIndex = 0;
let previousFlows = [];
let numberOfRemovedFlows = 0;
let answerColorIndices = [];
let scoreText = "";
let numberOfAllAnswers = 0;



function printFinalResults(){
    document.querySelectorAll('.cell').forEach((element, index) => {
        let cell = document.querySelectorAll('.cell')[index];
        cell.textContent = element.dataset.letter;
    });
    }

function isWrongColor(cell1,cell2){
    if (cell2.hasClass("red_cell") || cell2.hasClass("blue_cell") || cell2.hasClass("green_cell") || cell2.hasClass("pink_cell") || cell2.hasClass("orange_cell")){
        let currentColor = cell2.css("background-color");
        let previousColor = cell1.css("background-color");
        return currentColor !== previousColor;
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
    reverse_gt = gt.map(word => word.split("").reverse().join(""));
    check_count = 0;
    for (let i = 0; i < words.length; i++) {
        if (gt.includes(words[i]) || reverse_gt.includes(words[i])) {
            check_count++;
            console.log(words[i] + " is a valid word!");
        }
        else {
            console.log(words[i] + " is not a valid word.");
        }
        if (check_count === gt.length) {
            console.log("All words found!");
            printFinalResults();
        }
    }
}
function resetGame() {
    selectedLetters.length = 0;
    answers.length = 0;
    word = "";
    lastSelectedCell = null;
    isDragging = false;
    previousFlows.length = 0;
    $(".cell, .red_cell, .blue_cell, .green_cell, .pink_cell, .orange_cell").removeClass("selected");
    $(".cell, .red_cell, .blue_cell, .green_cell, .pink_cell, .orange_cell").css("background-color", "");
    $(".cell, .red_cell, .blue_cell, .green_cell, .pink_cell, .orange_cell").css("border", "");
        document.querySelectorAll('.cell').forEach((element, index) => {
        let cell = document.querySelectorAll('.cell')[index];
        cell.textContent = [];
    updateAnswerCount();
    numberOfAllAnswers = 0;
    });
}
function resetCell(cell) {
    cell.removeClass("selected");
    cell.css("background-color", "");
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
        let redcell = $(".red_cell[data-row='" + row + "'][data-col='" + col + "']");
        resetCell(redcell);
        let bluecell = $(".blue_cell[data-row='" + row + "'][data-col='" + col + "']");
        resetCell(bluecell);
        let greencell = $(".green_cell[data-row='" + row + "'][data-col='" + col + "']");
        resetCell(greencell);
        let pinkcell = $(".pink_cell[data-row='" + row + "'][data-col='" + col + "']");
        resetCell(pinkcell);
        let orangecell = $(".orange_cell[data-row='" + row + "'][data-col='" + col + "']");
        resetCell(orangecell);
    }

}

$(document).ready(function() {
    updateAnswerCount();
    $(".cell, .red_cell, .blue_cell, .green_cell, .pink_cell, .orange_cell").mousedown(function(event) {
        event.preventDefault();
        isDragging = true;
        console.log("mousedown event triggered");
        selectedCell = $(event.currentTarget);
        //console.log("current answers", answers);
        colorIndex = numberOfAllAnswers % Object.keys(colorMap).length; 
        selectedColor = colorMap[Object.keys(colorMap)[colorIndex]];
        //numberOfRemovedFlows = 0;
        if ((selectedCell.length && selectedCell[0] !== lastSelectedCell) && (!selectedCell.hasClass("selected"))){
            selectedCell.css("background-color", selectedColor);
            lastSelectedCell = selectedCell[0];
            selectedLetters.push(selectedCell.data("letter"));
            selectedCell.addClass("selected");
            selectedCell.css("border", "3px white solid");
            currentFlow.push([selectedCell.data("row"), selectedCell.data("col")]);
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

    $(".cell, .red_cell, .blue_cell, .green_cell, .pink_cell, .orange_cell").mousemove((event) => {
        event.preventDefault();
        if (isDragging) {
            console.log("mousemove event triggered");
            const cell = $(event.currentTarget);
            if (!cell.hasClass("selected") && !cell.hasClass("red_cell") && !cell.hasClass("blue_cell") && !cell.hasClass("green_cell") && !cell.hasClass("pink_cell") && !cell.hasClass("orange_cell")) {
                if ((cell.length && cell[0] !== lastSelectedCell) ){
                    if (isNeighbor($(lastSelectedCell), cell) && !isWrongColor($(lastSelectedCell), cell)) {
                        lastSelectedCell = cell[0];
                        cell.css("background-color", selectedColor);
                        cell.css("border", "3px white solid");
                        selectedLetters.push(cell.data("letter"));
                        //console.log("Selected letters:", selectedLetters);
                        cell.addClass("selected");
                        currentFlow.push([cell.data("row"), cell.data("col")]);
                    }
                    else{
                        resetFlow(currentFlow);
                    }
                }
            }
        }
    });
    // Relase Mouse Event
    $(".cell,.red_cell, .blue_cell, .green_cell, .pink_cell, .orange_cell").mouseup(function() {
        event.preventDefault();
        if (isDragging) {
            isDragging = false;
            console.log("mouseup event triggered");
            let finalCell = $(event.currentTarget);
            
            //if((finalCell .hasClass("cell")) || isWrongColor($(lastSelectedCell), finalCell)){
            //    resetFlow(currentFlow);
            //    finalCell = null;
            //}
            if(finalCell .hasClass("cell")){
                resetFlow(currentFlow);
                finalCell = null;
            }

            else if (finalCell.hasClass("selected")) {
                resetFlow(currentFlow);
                finalCell = null;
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
