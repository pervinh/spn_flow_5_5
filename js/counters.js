/*
counterContainer = document.getElementById("counters-container");
let flowLengths = [0,0,0,0,0,0,0,0];
for (let i = 0; i < bookendColorMap.length; i++) {
    const counterCell = document.createElement("div");
    counterCell.classList.add("counter-cell");
    counterCell.textContent = flowLengths[i]+"/"+ gt[i].length;
    counterCell.style.backgroundColor = bookendColorMap[i];
    counterContainer.appendChild(counterCell); 
} 

function updateCounterText(flowIndex,flowLength){
    document.querySelectorAll(".counter-cell")[flowIndex].textContent = flowLength+"/"+ gt[flowIndex].length;
}

function restartCounterText(){
    document.querySelectorAll('.counter-cell').forEach((element, index) => {
    let counterCell = document.querySelectorAll('.counter-cell')[index];
    counterCell.textContent = flowLengths[index]+"/"+ gt[index].length;})
}
    */