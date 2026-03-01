let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset");
let newgamebtn=document.querySelector("#new-btn");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

const reset =()=>{
    turnO=true;
    enableBoxes();
    msgContainer.classList.add("hide");
    i=0;
}

let turnO = true;


const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];
let i=0;
boxes.forEach((box) => {
    box.addEventListener("click", () => { 
        if (turnO) {
            box.style.color="#FFA552"
            box.innerText = "X"
            turnO = false;   
        }else {
            box.style.color="#BA5624"
            box.innerText = "O"
            turnO = true;
        }
        i++;
        box.disabled = true;
        checkwinner();
        if(i===9 && !checkwinner()){
            matchdraw();
        }
    });
});

const showWinner=(winner)=>{
    msg.innerText=`Congratulation,Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
}

const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}

const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}

const matchdraw=()=>{
    msg.innerText="Match was Drawn"
    msgContainer.classList.remove("hide");

}

const checkwinner = () => {
    for (let pattern of winPatterns) {
        let pos1val=boxes[pattern[0]].innerText; 
        let pos2val=boxes[pattern[1]].innerText;
        let pos3val=boxes[pattern[2]].innerText;

        if(pos1val!="" && pos2val !=""&&pos3val!=""){
            if(pos1val===pos2val&&pos2val===pos3val){
                console.log("winner",pos1val);
                showWinner(pos1val);
            }
        }
        
        
    }
}
newgamebtn.addEventListener("click",reset);
resetbtn.addEventListener("click",reset);
