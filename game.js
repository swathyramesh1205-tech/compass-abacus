// Get the canvas element and create its 2D context
const canvas = document.getElementById("gamecanvas");
const ctx = canvas.getContext("2d");

// Set the canvas width and height
canvas.width = 900;
canvas.height = 560;

// Draw a simple background and heading
function drawCanvasSetup() {
  ctx.fillStyle = "#f2e2be";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#3e2714";
  ctx.font = "bold 26px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("G1388: Compass Abacus", canvas.width / 2, 48);
}

drawCanvasSetup();
