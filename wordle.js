let cells = document.querySelectorAll(".gr");
let col = 0;
let row = 0;
let words = [ 
    "APPLE", "HOUSE", "PLANT", "MOUSE", "CHAIR",
    "BRICK", "TABLE", "BREAD", "SMILE", "WATER",
    "STONE", "LIGHT", "CLOUD", "GRASS", "SWEET",
    "TRAIN", "EARTH", "SOUND", "NIGHT", "RIVER",
    "HEART", "SUGAR", "FRAME", "GREEN", "BLACK",
    "WHITE", "BROWN", "SHIRT", "SHOES", "CLOCK",
    "FLAME", "BLADE", "POWER", "METAL", "SNAKE",
    "LEMON", "MONEY", "TRUTH", "PEACE", "BRAIN"
];


let ri = Math.floor(Math.random() * words.length); /*get random index from the array words and the index consists of words like idex=0 word="APPLE" etc*/
let word = words[ri];

function write(ch) { /* i use this function to write in the divs the letters i want and i treated it like a matrix*/
    if (col < 5 && row < 5) {
        cells[row * 5 + col].textContent = ch;
        col++;
    }
}

function enter() { /* i use this function for entering the guess and can only do it unless im at the end of the a row and if im not it will not work and if i am anything i type after the last col is not written*/
    if (col === 5 && row < 5) {
        verifword(word);
        row++;
        col = 0;
    }
}
function del(){
    cells[row * 5 + col].textContent="";
    col=col-1;
}

function verifword(word) { 
    let start = row * 5;

    let guess = [];
    let target = [];


    for (let i = 0; i < 5; i++) {
        guess[i] = cells[start + i].textContent;
        target[i] = word[i];
    }


    for (let i = 0; i < 5; i++) {
        if (guess[i] === target[i]) {
            cells[start + i].classList.add("green"); /* if the letter is in the right place its green*/
            guess[i] = "*";     
            target[i] = "#";    
        }
    }

    for (let i = 0; i < 5; i++) {
        if (guess[i] === "*") continue;

        let found = false;

        for (let j = 0; j < 5; j++) { 
            if (guess[i] === target[j]) {
                found = true;
                target[j] = "#"; 
                break;
            }
        }

        if (found) {
            cells[start + i].classList.add("yellow"); /*if the letter exists but isnt in the right place its yellow */
        } else {
            cells[start + i].classList.add("gray"); /* if the letter doesnt exist its gray*/
        }
    }
}


function addq(){ write("Q"); }
function addw(){ write("W"); }
function adde(){ write("E"); }
function addr(){ write("R"); }
function addt(){ write("T"); }
function addy(){ write("Y"); }
function addu(){ write("U"); }
function addi(){ write("I"); }
function addo(){ write("O"); }
function addp(){ write("P"); }

function adda(){ write("A"); }
function adds(){ write("S"); }
function addd(){ write("D"); }
function addf(){ write("F"); }
function addg(){ write("G"); }
function addh(){ write("H"); }
function addj(){ write("J"); }
function addk(){ write("K"); }
function addl(){ write("L"); }

function addz(){ write("Z"); }
function addx(){ write("X"); }
function addc(){ write("C"); }
function addv(){ write("V"); }
function addb(){ write("B"); }
function addn(){ write("N"); }
function addm(){ write("M"); }

