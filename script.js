let gridSize = 16;
let isPainting = false;

document.getElementById("promptButton").addEventListener('click', handleClick);

function createGrid(size){
    const container = document.querySelector('.grid-container')

    container.innerHTML ='';

    //create rows
    for(let i = 0; i < size; i++){
        const rowDiv = document.createElement('div');
        rowDiv.classList.add('grid-row');

        //create cols in each row
        for(let col = 0; col < size; col++){
            const square = document.createElement('div');
            square.classList.add('grid-square');
            rowDiv.appendChild(square);
        }

        container.appendChild(rowDiv);
    }
    
    addHoverEffect();
}

function addHoverEffect(){
    const squares = document.querySelectorAll('.grid-square');

    squares.forEach(square => {
        //interaction count for each square
        square.dataset.interactions ='0';

        square.addEventListener('mousedown', (e) => {
            if (e.button === 0){ //left mouse button
                isPainting = true;
                paintSquare(square);
                e.preventDefault();
            }
        });

        //paint when entering a square while mouse is held down
        square.addEventListener('mouseenter', () =>{
            if(isPainting){
                paintSquare(square);
            }
        });
    });

    document.addEventListener('mouseup', (e) =>{
        if (e.button === 0){
            isPainting = false;
        }
    });

    // Reset if mouse leaves the window
    document.addEventListener('mouseleave', () =>{
        isPainting = false;
    });

    // Reset if user switches tabs/windows
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            isPainting = false;
        }
    });
}

function paintSquare(square){
    let interactions = parseInt(square.dataset.interactions);

    //only increase if below 10 interactions
    if (interactions >= 10) return;

    if (interactions === 0){
        const red = Math.floor(Math.random() * 256);
        const green = Math.floor(Math.random() * 256);
        const blue = Math.floor(Math.random() * 256);

        square.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;
    }
    
    interactions++;
    square.dataset.interactions = interactions;

    //10% more opaque than other time
    const opacity = interactions * .1;
    square.style.opacity = opacity;
    
}

function handleClick(){
    let size = prompt("Enter your grid dimensions:");

    if(size === null) return;
    size = parseInt(size);

    if (isNaN(size) || size <= 0) {
        alert("Please enter a valid positive number!");
        return;
    }
    
    if (size > 100) {
        alert("SETTING TO MAX OF 100");
        size = 100;
    }
    gridSize = size;
    createGrid(gridSize)
    
}

createGrid(gridSize);