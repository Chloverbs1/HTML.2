const gridElement = document.getElementById("grid");
const scoreElement = document.getElementById("score");
const ROWS = 10;
const COLS = 10;
let score = 0;
let grid = [];

// Create the 10x10 Grid
function createGrid() {
    for (let r = 0; r < ROWS; r++) {
        grid[r] = [];
        for (let c = 0; c < COLS; c++) {
            const cell = document.createElement("div");
            cell.classList.add("cell");
            cell.dataset.row = r;
            cell.dataset.col = c;
            
            // Add click listener to place a "Sponge Block"
            cell.addEventListener("click", () => placeBlock(r, c));
            
            gridElement.appendChild(cell);
            grid[r][c] = { element: cell, filled: false };
        }
    }
}

function placeBlock(r, c) {
    if (!grid[r][c].filled) {
        grid[r][c].filled = true;
        grid[r][c].element.classList.add("filled");
        checkLines();
    }
}

function checkLines() {
    // Check Rows
    for (let r = 0; r < ROWS; r++) {
        if (grid[r].every(cell => cell.filled)) {
            clearRow(r);
        }
    }
    // Check Columns
    for (let c = 0; c < COLS; c++) {
        let colFilled = true;
        for (let r = 0; r < ROWS; r++) {
            if (!grid[r][c].filled) colFilled = false;
        }
        if (colFilled) clearCol(c);
    }
}

function clearRow(r) {
    grid[r].forEach(cell => {
        cell.filled = false;
        cell.element.classList.remove("filled");
    });
    updateScore(100);
}

function clearCol(c) {
    for (let r = 0; r < ROWS; r++) {
        grid[r][c].filled = false;
        grid[r][c].element.classList.remove("filled");
    }
    updateScore(100);
}

function updateScore(pts) {
    score += pts;
    scoreElement.innerText = score;
}

createGrid();