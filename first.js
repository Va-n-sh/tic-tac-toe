let resetBtn = document.querySelector("#resetBtn");
let boxes = document.querySelectorAll(".box");
let msg = document.querySelector("#msg");
let newBtn = document.querySelector("#newBtn");
let msgContainer = document.querySelector(".msg-container");
let timer = document.querySelector("#timer");
let turnInfo = document.querySelector("#turn-info");
let xWinsDisplay = document.querySelector("#xWins");
let oWinsDisplay = document.querySelector("#oWins");


let turnO = true; // playerX, playerO
let count = 0;
let timeleft = 10;
let timeInterval;
let xWins = 0;
let oWins = 0;

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 4, 6],
    [2, 5, 8],
    [3, 4, 5],
    [6, 7, 8]
];

const disableBoxes = () =>{
    boxes.forEach((box) => {
        box.disabled = true;
    })
};

const enableBoxes = () =>{
    boxes.forEach((box) => {
        box.disabled = false;
        box.innerText = "";
        box.classList.remove("x","o", "neon");
    })
};

const resetGame = () =>{
    clearInterval(timeInterval);
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
    count = 0;
}

const startTimer = () =>{
    timeleft = (count >= 4)? 5 : 10;
    clearInterval(timeInterval);
    timer.innerText = `Time Left : ${timeleft}`;

    timeInterval = setInterval(() => {
        timeleft--;
        timer.innerText = `Time Left : ${timeleft}`;

        if(timeleft === 0) {
            clearInterval(timeInterval);
            let winner = (turnO)? "X" : "O";
            showWinner(winner);
            disableBoxes();
            if(winner === "X"){
                xWins++;
                xWinsDisplay.innerText = xWins;
            } else {
                oWins++;
                oWinsDisplay.innerText = oWins;
            }
            clearInterval(timeInterval);
        }
    }, 1000) //setInterval(something, x millisecond) means x functions runs in every x millisecond
}

const checkWinner = () => {
    for(let pattern of winPatterns) {
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;
        if(pos1 !== "" && pos1 === pos2 && pos2 === pos3){
            showWinner(pos1);
            if(pos1 === "X"){
                xWins++;
                xWinsDisplay.innerText = xWins;
            } else {
                oWins++;
                oWinsDisplay.innerText = oWins;
            }
            disableBoxes();
            return;
        }
    }
    if(count === 9){
        clearInterval(timeInterval);
        msgContainer.classList.remove("hide");
        msg.innerText = "It's a DRAW";
        count = 0;
    }
}


boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if(turnO === true){
            box.classList.add("o", "neon");
            box.innerText = "O";
            turnInfo.innerText = "X";
            turnO = false;
        } else {
            box.classList.add("x", "neon");
            box.innerText = "X";
            turnO = true;
            turnInfo.innerText = "O";
        }
        count++;
        box.disabled = true;
        checkWinner();
        if(!msgContainer.classList.contains("hide")){
            return;
        }
        startTimer();
    } );
});



const showWinner = (winner) => {
    msg.innerText = `Congratulations! Player ${winner} Won 🎉 `;
    msgContainer.classList.remove("hide");
    clearInterval(timeInterval);
}


newBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", () => {
    resetGame();
    xWins = 0;
    oWins = 0;
    xWinsDisplay.innerText = 0;
    oWinsDisplay.innerText = 0;
})

startTimer();