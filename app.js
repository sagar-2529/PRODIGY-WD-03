let boxes=document.querySelectorAll(".box");
    let turnO=true;
const msg=document.getElementById("msg");
const ngame=document.querySelector(".ngame");
let vsComputer = false;


    const winPatterns=[
        [0,1,2],[3,4,5],[6,7,8],[0,4,8],[2,4,6],[0,3,6],[1,4,7],[2,5,8]
    ];
    boxes.forEach((box)=>{
        box.addEventListener("click",() =>{
            console.log("box was clicked");
            // box.innerText="abc";
            if(turnO===true){
                box.innerText="O";
                turnO=false;
            }
            else{
                box.innerText="X";
                turnO=true;
            }
            box.disabled=true;
            checkWinner();
            if (vsComputer && !turnO) {
            setTimeout(computerMove, 500); // delay AI move
        }
        })
    })

    const checkWinner=() => {
        for(let pattern of
             winPatterns){
            let pos1=boxes[pattern[0]].innerText;
            let pos2=boxes[pattern[1]].innerText;
            let pos3=boxes[pattern[2]].innerText;
                if(pos1!="" && pos2!="" && pos3!=""){
                    if(pos1==pos2 && pos2==pos3){
                    
                    disableboxes();
                    showwinner(pos1);
                    }
                }
        }
        let isDraw = true;
boxes.forEach((box) => {
    if (box.innerText === "") {
        isDraw = false; 
    }
});
if (isDraw) {
    msg.innerText = "Game Draw!";
    disableboxes();
}
    }

    const showwinner=(winner) =>{
        msg.innerText=`Winner is ${winner}`;

    }
    const disableboxes =() => {
        for(let box of boxes){
            box.disabled=true;
        }
    }
    const enableboxes=()=> {
        for(let box of boxes){
            box.disabled=false;
            box.innerText="";
        }
    }

   function newGame() {
    turnO = true;
    enableboxes();
    msg.innerText = "";
}

 
    ngame.addEventListener("click",newGame);

    const vsComputerBtn = document.getElementById("vsComputerBtn");
        vsComputerBtn.addEventListener("click", () => {
        vsComputer = true;  
        newGame();           
});

function computerMove() {
    let empty = [];
    boxes.forEach((box) => {
        if (box.innerText === "") empty.push(box);
    });

    if (empty.length === 0) return;

    let move = empty[Math.floor(Math.random() * empty.length)];
    move.innerText = "X";
    move.disabled = true;
    turnO = true;
    checkWinner();
}