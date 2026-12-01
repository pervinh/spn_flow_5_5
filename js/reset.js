console.log("Reset.js is working");
const button = document.getElementById("reset-button");
button.textContent = "⟳";
button.addEventListener("click", function() {
    resetGame();
    
});