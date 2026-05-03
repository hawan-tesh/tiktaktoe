let boxes = document.getElementsByClassName("box");

let mode = 1;
let turn = "X";
let gameOver = false;

let name1 = "Player 1";
let name2 = "Player 2";

let score1 = 0;
let score2 = 0;
let draw = 0;

/* choose computer */
function showSingle(){

    mode = 1;

    document.getElementById("menu").style.display = "none";
    document.getElementById("nameBox").style.display = "block";

    document.getElementById("player2").style.display = "none";
}

/* choose two players */
function showTwo(){

    mode = 2;

    document.getElementById("menu").style.display = "none";
    document.getElementById("nameBox").style.display = "block";

    document.getElementById("player2").style.display = "block";
}

/* start game */
function startGame(){

    name1 = document.getElementById("player1").value;

    if(name1==""){
        name1="Player 1";
    }

    if(mode==1){
        name2="Computer";
    }else{
        name2 = document.getElementById("player2").value;

        if(name2==""){
            name2="Player 2";
        }
    }

    document.getElementById("nameBox").style.display = "none";
    document.getElementById("game").style.display = "block";

    updateTurn();
    updateScore();
}

/* play move */
function play(index){

    if(boxes[index].innerHTML!="" || gameOver){
        return;
    }

    boxes[index].innerHTML = turn;

    if(checkWin()){
        showWinner();
        gameOver = true;
        return;
    }

    if(checkDraw()){
        draw++;
        updateScore();
        document.getElementById("result").innerHTML="Draw!";
        gameOver=true;
        return;
    }

    changeTurn();

    if(mode==1 && turn=="O"){
        setTimeout(computerMove,500);
    }
}

/* computer move */
function computerMove(){

    let order = [4,0,2,6,8,1,3,5,7];

    for(let i=0;i<order.length;i++){

        if(boxes[order[i]].innerHTML==""){
            boxes[order[i]].innerHTML="O";
            break;
        }
    }

    if(checkWin()){
        showWinner();
        gameOver=true;
        return;
    }

    if(checkDraw()){
        draw++;
        updateScore();
        document.getElementById("result").innerHTML="Draw!";
        gameOver=true;
        return;
    }

    turn="X";
    updateTurn();
}

function changeTurn(){

    if(turn=="X"){
        turn="O";
    }else{
        turn="X";
    }

    updateTurn();
}

function updateTurn(){

    if(turn=="X"){
        document.getElementById("turn").innerHTML = name1 + " Turn";
    }else{
        document.getElementById("turn").innerHTML = name2 + " Turn";
    }
}

function checkWin(){

    let b=boxes;

    if(b[0].innerHTML==turn && b[1].innerHTML==turn && b[2].innerHTML==turn){mark(0,1,2);return true;}
    if(b[3].innerHTML==turn && b[4].innerHTML==turn && b[5].innerHTML==turn){mark(3,4,5);return true;}
    if(b[6].innerHTML==turn && b[7].innerHTML==turn && b[8].innerHTML==turn){mark(6,7,8);return true;}

    if(b[0].innerHTML==turn && b[3].innerHTML==turn && b[6].innerHTML==turn){mark(0,3,6);return true;}
    if(b[1].innerHTML==turn && b[4].innerHTML==turn && b[7].innerHTML==turn){mark(1,4,7);return true;}
    if(b[2].innerHTML==turn && b[5].innerHTML==turn && b[8].innerHTML==turn){mark(2,5,8);return true;}

    if(b[0].innerHTML==turn && b[4].innerHTML==turn && b[8].innerHTML==turn){mark(0,4,8);return true;}
    if(b[2].innerHTML==turn && b[4].innerHTML==turn && b[6].innerHTML==turn){mark(2,4,6);return true;}

    return false;
}

function mark(a,b,c){
    boxes[a].classList.add("win");
    boxes[b].classList.add("win");
    boxes[c].classList.add("win");
}

function checkDraw(){

    for(let i=0;i<9;i++){
        if(boxes[i].innerHTML==""){
            return false;
        }
    }

    return true;
}

function showWinner(){

    if(turn=="X"){
        score1++;
        document.getElementById("result").innerHTML = name1 + " Wins!";
    }else{
        score2++;
        document.getElementById("result").innerHTML = name2 + " Wins!";
    }

    updateScore();
}

function updateScore(){

    document.getElementById("score1").innerHTML = name1 + ": " + score1;
    document.getElementById("score2").innerHTML = name2 + ": " + score2;
    document.getElementById("draw").innerHTML = "Draw: " + draw;
}

function restart(){

    for(let i=0;i<9;i++){
        boxes[i].innerHTML="";
        boxes[i].classList.remove("win");
    }

    turn="X";
    gameOver=false;

    document.getElementById("result").innerHTML="";
    updateTurn();
}

function resetGame(){

    score1=0;
    score2=0;
    draw=0;

    restart();
    updateScore();
}

function backMenu(){

    resetGame();

    document.getElementById("game").style.display="none";
    document.getElementById("nameBox").style.display="none";
    document.getElementById("menu").style.display="block";
}