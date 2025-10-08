document.body.style.background = "#fff";

let selectedColor = "green";
let selectedShape = "circle"; // default shape

const colorGreen = document.getElementById("color-green");
const colorRed = document.getElementById("color-red");
const colorBlue = document.getElementById("color-blue");
const resetBtn = document.getElementById("reset-btn");
const shapeSelect = document.getElementById("shape-select"); // 🔹 use existing dropdown
const controls = document.getElementById("controls");

const highlightColor = (selected) => {
  colorGreen.style.border =
    selected === "green" ? "3px solid black" : "1px solid #888";
  colorRed.style.border =
    selected === "red" ? "3px solid black" : "1px solid #888";
  colorBlue.style.border =
    selected === "blue" ? "3px solid black" : "1px solid #888";
};

colorGreen.onclick = () => {
  selectedColor = "green";
  highlightColor("green");
};
colorRed.onclick = () => {
  selectedColor = "red";
  highlightColor("red");
};
colorBlue.onclick = () => {
  selectedColor = "blue";
  highlightColor("blue");
};
highlightColor(selectedColor);

const shrinkShape = (shape, radius) => {
  const shrinkInterval = setInterval(() => {
    radius -= 2;
    if (radius <= 0) {
      clearInterval(shrinkInterval);
      shape.remove();
    } else {
      shape.style.width = `${radius * 2}px`;
      shape.style.height = `${radius * 2}px`;

      const left =
        parseInt(shape.style.left, 10) +
        (parseInt(shape.style.width, 10) - radius * 2) / 2;
      const top =
        parseInt(shape.style.top, 10) +
        (parseInt(shape.style.height, 10) - radius * 2) / 2;

      shape.style.left = `${left}px`;
      shape.style.top = `${top}px`;
    }
  }, 20);
};

document.body.onclick = (event) => {
  if (controls.contains(event.target)) return;

  const radius = Math.floor(Math.random() * (200 - 10 + 1)) + 10;
  const size = radius * 2;

  const shape = document.createElement("div");
  shape.classList.add("shape");
  shape.style.position = "absolute";
  shape.style.left = `${event.clientX - radius}px`;
  shape.style.top = `${event.clientY - radius}px`;
  shape.style.width = `${size}px`;
  shape.style.height = `${size}px`;
  shape.style.background = selectedColor;
  shape.style.pointerEvents = "none";

  if (selectedShape === "circle") {
    shape.style.borderRadius = "50%";
  } else if (selectedShape === "square") {
    shape.style.borderRadius = "0";
  } else if (selectedShape === "star") {
    shape.style.background = "transparent";
    shape.style.clipPath =
      "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, " +
      "50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)";
    shape.style.backgroundColor = selectedColor;
  }

  document.body.appendChild(shape);
  shrinkShape(shape, radius);
};

resetBtn.onclick = () => {
  document.querySelectorAll(".shape").forEach((shape) => shape.remove());

  // reset color + shape
  selectedColor = "green";
  selectedShape = "circle";
  highlightColor("green");
  shapeSelect.value = "circle"; // reset dropdown
};

shapeSelect.onchange = () => {
  selectedShape = shapeSelect.value;
};