document.addEventListener('DOMContentLoaded', () => {
    // DOM elements
    const gridContainer = document.querySelector('.grid-container');
    const gridSizeSlider = document.getElementById('grid-size');
    const gridValueDisplay = document.getElementById('grid-value');
    const clearBtn = document.getElementById('clear-btn');
    const resetBtn = document.getElementById('reset-btn');
    const colorPicker = document.getElementById('color-picker');

    const eraserBtn = document.getElementById('eraser-btn');
    
    // Drawing state variables
    let currentColor = '#000000';
    let currentMode = 'color';
    let isDrawing = false;
    
    // Initialize the grid with default size
    let gridSize = parseInt(gridSizeSlider.value);
    createGrid(gridSize);
    
    // Update grid size display when slider changes
    gridSizeSlider.addEventListener('input', (e) => {
        gridSize = parseInt(e.target.value);
        gridValueDisplay.textContent = `${gridSize} x ${gridSize}`;
    });
    
    // Create new grid when slider is released
    gridSizeSlider.addEventListener('change', (e) => {
        gridSize = parseInt(e.target.value);
        createGrid(gridSize);
    });
    
    // Clear button - clears all colored cells
    clearBtn.addEventListener('click', () => {
        createGrid(gridSize);
    });
    
    
    // Color picker - updates current color
    colorPicker.addEventListener('input', (e) => {
        currentColor = e.target.value;
        currentMode = 'color';
        updateActiveButton();
    });
    
    
    // Eraser button
    eraserBtn.addEventListener('click', () => {
        currentMode = 'eraser';
        updateActiveButton();
    });
    
    // Function to create the grid
    function createGrid(size) {
        // Clear existing grid
        gridContainer.innerHTML = '';
        
        // Set CSS grid properties
        gridContainer.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
        gridContainer.style.gridTemplateRows = `repeat(${size}, 1fr)`;
        
        // Create grid cells
        for (let i = 0; i < size * size; i++) {
            const cell = document.createElement('div');
            cell.classList.add('grid-cell');
            
            // Add drawing event listeners
            cell.addEventListener('mousedown', () => {
                isDrawing = true;
                drawOnCell(cell);
            });
            
            cell.addEventListener('mouseenter', () => {
                if (isDrawing) {
                    drawOnCell(cell);
                }
            });
            
            // Add to grid container
            gridContainer.appendChild(cell);
        }
    }
    
    // Function to draw on a cell
    function drawOnCell(cell) {
        if (currentMode === 'color') {
            cell.style.backgroundColor = currentColor;
        } else if (currentMode === 'rainbow') {
            // Generate random RGB color
            const r = Math.floor(Math.random() * 256);
            const g = Math.floor(Math.random() * 256);
            const b = Math.floor(Math.random() * 256);
            cell.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
        } else if (currentMode === 'eraser') {
            cell.style.backgroundColor = 'white';
        }
    }
    
    // Function to update the active button state
    function updateActiveButton() {
        // Remove active class from all mode buttons
        rainbowBtn.classList.remove('active');
        eraserBtn.classList.remove('active');
        
        // Add active class to current mode button
        if (currentMode === 'rainbow') {
            rainbowBtn.classList.add('active');
        } else if (currentMode === 'eraser') {
            eraserBtn.classList.add('active');
        }
    }
    
    // Stop drawing when mouse is released anywhere on the page
    document.addEventListener('mouseup', () => {
        isDrawing = false;
    });
    
    // Prevent default drag behavior on grid cells
    gridContainer.addEventListener('dragstart', (e) => {
        e.preventDefault();
    });
});