console.log("Score.js is working");
console.log(answers);
const scoreDisplay = document.getElementById("score-display");
//updateAnswerCount();
function updateAnswerCount() {
    scoreText = "Completed Flows: " + answers.length + "/" + (gt.length);
    scoreDisplay.textContent = scoreText;
}
