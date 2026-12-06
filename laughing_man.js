const SQUARE_COUNT = 3;
const TIMER_SPEED = 10;
const SPEED = 2;
//First Square
const firstSquare = document.querySelector("#square");

firstSquare.style.left = "225px"; //width/2 - boxwidth/2
firstSquare.style.top = "175px";

firstSquare.addEventListener("click", ()=>{
    alert("OMG YOU CLICKED ME");
});

//helper function: returns a random color
function getColor(){
    let r = parseInt(Math.random() * 256);
    let g = parseInt(Math.random() * 256);
    let b = parseInt(Math.random() * 256);
    return "rgb(" + r + "," + g + "," + b + ")";
};

function mouseHover(event){
    if(this.id === "square"){
        if (event.type === "mouseover"){
            this.style.backgroundColor = getColor();
        }
    }
    else{
        if (event.type === "mouseover"){
            this.src = "Orochimaru.jpg";
        }
        else{
            this.src = "laughing_man.jpg";
        }
    }
};
//All other Squares
let box = document.querySelector("#box");
for(let i =0;i<SQUARE_COUNT;i++){
    let square = document.createElement("img");
    square.src="laughing_man.jpg";
    square.alt="Catch the laughing man";
    square.className = "square";
    square.style.left = "225px";
    square.style.top = "175px";
    square.addEventListener("mouseover", mouseHover);
    square.addEventListener("mouseout", mouseHover);
    box.appendChild(square);
}

function changeColor(event) {
    let r = parseInt(Math.random() * 256);
    let g = parseInt(Math.random() * 256);
    let b = parseInt(Math.random() * 256);
    box.style.borderColor = "rgb(" + r + "," + g + "," + b + ")";
};

Array.from(box.children).forEach(
    (element) =>{
        let dx = SPEED * (Math.random()*2-1);
        let dy = SPEED * (Math.random()*2-1);
        let x = parseInt(element.style.left);
        let y = parseInt(element.style.top);
        setInterval(()=>{
             if(x<=0 || x >= 450){
                dx *=-1;
                element.style.backgroundColor = getColor();
                element.style.borderColor = getColor();
            }
            if(y<=0 || y >= 350){
                dy*=-1;
                element.style.backgroundColor = getColor();
                element.style.borderColor = getColor();
            }
            x = x+dx;
            y = y+dy;
            element.style.left = x+"px";
            element.style.top = y+"px";
        },TIMER_SPEED);
    }
);