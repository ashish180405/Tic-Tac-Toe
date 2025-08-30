const boxes = document.querySelectorAll(".box");
const reset = document.querySelector(".resetGame");
const msgContainer = document.querySelector(".msgContainer");
const newGame = document.querySelector(".newGame");
const winnerMsg = document.querySelector(".winnerMsg");
let count = 0;

let turn0 = true;

let winPatterns = [[0,1,2], [3,4,5], [6,7,8], 
           [0,3,6], [1,4,7], [2,5,8],
           [0,4,8], [2,4,6]];

boxes.forEach( (box) => {
    box.addEventListener("click", () => {
        if(turn0){
            box.innerHTML = 'X';
            turn0 = false;
        }else{
            box.innerHTML = 'O';
            turn0 = true;
        }
        box.disabled = true;
        count++;

        checkWinner();
        checkDrow();
    }); 
} )

const resetBtn = () => {
    turn0 = true;
    enableBtn();
    msgContainer.classList.add("hide");
    count = 0;
}

const disableBtn = () => {
    for(let box of boxes){
        box.disabled = true;
    }
}
const enableBtn = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerHTML = "";
    }
}

const showWinner = (winner) => {
    winnerMsg.innerHTML = `Congratulation winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBtn();
}

const checkDrow = () => {
    if(count == 9){
        winnerMsg.innerHTML = `Match is a Drow! Try again.`
        msgContainer.classList.remove("hide");
        disableBtn();
    }
}

const checkWinner = () => {
    for(let patterns of winPatterns){
        let pos1Val = boxes[patterns[0]].innerText;
        let pos2Val = boxes[patterns[1]].innerText;
        let pos3Val = boxes[patterns[2]].innerText;

        if(pos1Val != "" && pos2Val != "" && pos3Val != ""){
            if(pos1Val === pos2Val && pos2Val === pos3Val){
                showWinner(pos1Val);
            }
        }
    }
};

newGame.addEventListener("click", resetBtn);
reset.addEventListener("click", resetBtn);