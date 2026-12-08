let hints = [
    "I need you",
    "You don't think you deserved to be saved.",
    "Why does this sound like a goodbye.",
    "Cursed or not.",
    "I love you. I love all of you.",
    "I heard your prayer",
    "Are you coming? Of course.",
    "I'm your huckleberry"
];

const hintsDisplay = document.querySelector('.hints-display');
hintsDisplay.innerHTML = '';
let titleLine = document.createElement('div');
titleLine.textContent = "Hints:";
titleLine.style.color = "#ffffff";
hintsDisplay.appendChild(titleLine);

hints.forEach((hint, index) => {
    const line = document.createElement('div');
    line.style.color = 'white';
    line.style.display = 'flex';
    line.style.alignItems = 'center';
    line.style.gap = '8px';

    const square = document.createElement('span');
    square.style.width = '25px';
    square.style.height = '25px';
    square.style.backgroundColor = bookendColorMap[index];
    square.style.flexShrink = '0';

    line.appendChild(square);
    line.appendChild(document.createTextNode(hint));

    hintsDisplay.appendChild(line);
});


