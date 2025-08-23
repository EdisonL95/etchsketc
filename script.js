const grid = document.querySelector("#grid");
const size = 16; // 16x16
const squares = document.querySelectorAll(".square");

function generateGrid(size){
    for (let i = 0; i < size * size; i ++){
        const squareSize = grid.clientWidth / size;
        const square = document.createElement("div");
        square.classList.add("square");
        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;
        square.addEventListener('mouseover', () => {
            square.style.backgroundColor = "red";
        });
        grid.appendChild(square);
    }
}

generateGrid(size);

const reset = document.querySelector("#reset");
reset.addEventListener("click", () => {
   squares.forEach((square) => {
    square.style.backgroundColor = "white";
   })
});

const adjust = document.querySelector("#adjust");
adjust.addEventListener("click", () => {
    const size = prompt("Enter new grid size (e.g., 16):");
    const squares = document.querySelectorAll(".square");
    squares.forEach(square => square.remove());
    generateGrid(size);
});