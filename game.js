// Get the canvas element and its 2D drawing context
const canvas = document.getElementById("gamecanvas");
const ctx = canvas.getContext("2d");

// Draw a simple sea-chart parchment welcome screen
function drawInitialChart() {
  ctx.fillStyle = "#f2e2be";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "#8b6b43";
  ctx.lineWidth = 3;
  ctx.strokeRect(16, 16, canvas.width - 32, canvas.height - 32);

  ctx.fillStyle = "#3e2714";
  ctx.font = "22px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("Sea Chart Ready", canvas.width / 2, canvas.height / 2);
}

drawInitialChart();
