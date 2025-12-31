const container = document.querySelector(".container");
const button = document.querySelector("#resizeBtn");

const SIZE = 960;

function createGrid(count) {
  container.innerHTML = "";

  const squareSize = SIZE / count;

  for (let i = 0; i < count * count; i++) {
    const div = document.createElement("div");

    div.style.width = `${squareSize}px`;
    div.style.height = `${squareSize}px`;

    div.addEventListener("mouseenter", () => {
      div.style.backgroundColor = "black";
    });

    container.appendChild(div);
  }
}

button.addEventListener("click", () => {
  let input = prompt("Enter number of squares per side (max 100)");

  input = Number(input);

  if (input > 0 && input <= 100) {
    createGrid(input);
  }
});

createGrid(16);
