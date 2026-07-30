const container = document.querySelector("#container");
const resizeBtn = document.querySelector("#resizeBtn");

function createGrid(size) {
  // Remove old grid
  container.innerHTML = "";

  const squareSize = 960 / size;

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement("div");

    square.classList.add("square");

    square.style.width = `${squareSize}px`;
    square.style.height = `${squareSize}px`;

    square.addEventListener("mouseenter", () => {
      square.classList.add("hovered");
    });

    container.appendChild(square);
  }
}

// Create default 16x16 grid
createGrid(16);


// Button click
resizeBtn.addEventListener("click", () => {
  let size = prompt("Enter number of squares per side (max 100):");

  size = Number(size);

  if (size > 0 && size <= 100) {
    createGrid(size);
  } else {
    alert("Please enter a number between 1 and 100.");
  }
});