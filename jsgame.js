let butn = document.querySelectorAll(".box");
let rest = document.querySelector("#reset");
let wincont = document.querySelector(".winmessage");
let strt = document.querySelector("#strt");
let msg = document.querySelector("#win");

let turn0 = true; // 0's turn
const winpattern = [
    [0,1,2] ,
    [3,4,5],
    [6,7,8] ,
     [0,3,6],
     [1,4,7],
     [2,5,8],
     [0,4,8],
     [2,4,6]
    ]; //winning patterns
// 2-D array

butn.forEach((box)=> {
    box.addEventListener("click",() => {
    box.style.backgroundColor = "#895737";
    box.style.color = "white";

    if(turn0){
        box.innerText = "O"; // o's turn
        turn0 = false;
        
    }
    else{
        box.innerText = "X";  //x's turn
        box.style.color = "#FFDDE2";
        turn0 = true;
    }
    box.disabled = true;
    findwin();
    console.log("clicked");
    });
    
});

// enable disable and winner part 

function wingame  (argu) {
    msg.innerText = `congratulations , the winner is ${argu}`;
    wincont.classList.remove("hid");
    disable();

}
const disable = ()=> {
    for( let but of butn){
        but.disabled = true;
    }
}

const enable = ()=> {
    for( let but of butn){
        but.disabled = false;
        but.innerText = "";
        but.style.backgroundColor ="#d3e7eb";
    }
}

const resetgame = ()=> {
    turn0 = true;
    enable();
    wincont.classList.add("hid");
}


// findinng the winner part 

function findwin() {
    for(let pattern of winpattern){

        let pat1 = butn[pattern[0]].innerText;
        let pat2 = butn[pattern[1]].innerText;
        let pat3 = butn[pattern[2]].innerText;

        console.log(pattern[0],pattern[1],pattern[2]);
        console.log(butn[pattern[0]].innerText,
            butn[pattern[1]].innerText,
            butn[pattern[2]].innerText);


        if(pat1 !="" && pat2 !="" && pat3 !="" ){
            if(pat1 == pat2 && pat2 == pat3){
                console.log("Winner");
                wingame(pat1);
            }
         }
    }
}


// reset button
rest.addEventListener("click",resetgame);

// start button
strt.addEventListener("click",resetgame);


/* 
    function wingame  (argu) {
    msg.innerText = `congratulations , the winner is ${argu}`;
    wincont.classList[1].remove("hid");
    disable();

}
const disable = ()=> {
    for( let but of butn){
        but.disabled = true;
    }
}

const enable = ()=> {
    for( let but of butn){
        but.disabled = false;
        but.innerText = "";
    }
}

const resetgame = ()=> {
    turn0 = true;
    enable();
}

 */

