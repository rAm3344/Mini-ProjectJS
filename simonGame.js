let gameSeq=[];
let userSeq=[];

let boxes=["yellow","red","purple","green"];

let started=false;
let level=0;

let h2=document.querySelector("h2");

document.addEventListener("keypress",function(){
    if(started==false){
        console.log("Game Started!");
        started=true;

        levelUp();
    }
});

 function gameFlash(box){
    box.classList.add("flash");

    setTimeout(function(){
        box.classList.remove("flash");
    },300);
 }
 function userFlash(box){
    box.classList.add("userFlash");

    setTimeout(function(){
        box.classList.remove("userFlash");
    },300);
 }

function levelUp(){ //change heading and flash karo boxes ko

    userSeq=[];
    level++;
    h2.innerText = `Level ${level}`;
    //random box choosing
    let randIdx=Math.floor(Math.random()*3);
    let randColor=boxes[randIdx];
    let randBox=document.querySelector(`.${randColor}`);

    gameSeq.push(randColor);
    console.log(gameSeq);
   
    gameFlash(randBox);

}

function checkAns(idx){
    //console.log("curr level ",level);
    if(userSeq[idx]=== gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp,1000);
        }
        //console.log("Same value");
    }else{
        h2.innerHTML=`Game Over Your score is <b>${level}<b> <br>Press any Key to Start !`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },150);
        reset();
    }
}

function boxPress(){
   let box=this;
   userFlash(box);

   userColor=box.getAttribute("id");
  userSeq.push(userColor);

  checkAns(userSeq.length-1);
   

}

let boxs=document.querySelectorAll(".box");

for(box of boxs){ //applying eventListener to each boxes 
    box.addEventListener("click",boxPress);
}

function reset(){
    started=false;
        gameSeq=[];
        userSeq=[];
        level=0;
}
