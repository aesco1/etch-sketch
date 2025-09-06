let gridSize = 16;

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
        square.addEventListener('mouseenter', () => {
            square.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;
        });
    });
}

//prompt for size off button click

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
    createGrid(gridSize);
    
}

createGrid(gridSize);