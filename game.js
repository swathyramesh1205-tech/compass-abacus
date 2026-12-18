// Get the canvas element and create its 2D context
const canvas = document.getElementById("gamecanvas");
const ctx = canvas.getContext("2d");

// Set the canvas width and height
canvas.width = 900;
canvas.height = 560;

// Draw the ocean background and outer parchment map border
function drawOceanBackground() {
  // Parchment border around the sea chart
  ctx.fillStyle = "#e8d5ae";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Soft ocean fill inside the chart frame
  ctx.fillStyle = "#c9dbd5";
  ctx.fillRect(36, 70, canvas.width - 72, canvas.height - 106);

  // Double ink border
  ctx.strokeStyle = "#4a321c";
  ctx.lineWidth = 3;
  ctx.strokeRect(36, 70, canvas.width - 72, canvas.height - 106);

  ctx.lineWidth = 1;
  ctx.strokeRect(42, 76, canvas.width - 84, canvas.height - 118);
}

// Draw latitude, longitude, and rhumb grid lines
function drawGridLines() {
  const left = 36;
  const top = 70;
  const right = canvas.width - 36;
  const bottom = canvas.height - 36;

  ctx.strokeStyle = "rgba(74, 50, 28, 0.22)";
  ctx.lineWidth = 1;

  // Vertical longitude lines
  for (let x = left + 90; x < right; x += 90) {
    ctx.beginPath();
    ctx.moveTo(x, top);
    ctx.lineTo(x, bottom);
    ctx.stroke();
  }

  // Horizontal latitude lines
  for (let y = top + 75; y < bottom; y += 75) {
    ctx.beginPath();
    ctx.moveTo(left, y);
    ctx.lineTo(right, y);
    ctx.stroke();
  }

  // Faint diagonal rhumb lines from the compass rose center
  const roseX = 780;
  const roseY = 445;
  ctx.strokeStyle = "rgba(74, 50, 28, 0.14)";
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    ctx.beginPath();
    ctx.moveTo(roseX, roseY);
    ctx.lineTo(roseX + Math.cos(angle) * 700, roseY + Math.sin(angle) * 700);
    ctx.stroke();
  }
}

// Draw coordinate labels, sea route dashes, and a distance scale bar
function drawNavigationMarkings() {
  ctx.fillStyle = "#4a321c";
  ctx.font = "12px Georgia, serif";
  ctx.textAlign = "center";

  // Longitude degree labels along the bottom margin
  const longitudes = ["30°W", "20°W", "10°W", "0°", "10°E", "20°E", "30°E", "40°E"];
  for (let i = 0; i < longitudes.length; i++) {
    const x = 126 + i * 90;
    ctx.fillText(longitudes[i], x, canvas.height - 14);
  }

  // Latitude degree labels along the left margin
  const latitudes = ["45°N", "30°N", "15°N", "0°", "15°S"];
  ctx.textAlign = "right";
  for (let i = 0; i < latitudes.length; i++) {
    const y = 148 + i * 75;
    ctx.fillText(latitudes[i], 32, y);
  }

  // Dotted sea-route path across the chart
  ctx.save();
  ctx.setLineDash([6, 6]);
  ctx.strokeStyle = "#7a3b2e";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(95, 430);
  ctx.lineTo(260, 355);
  ctx.lineTo(470, 295);
  ctx.lineTo(680, 175);
  ctx.stroke();
  ctx.restore();

  // Small X markers at route waypoints
  const points = [
    [95, 430],
    [260, 355],
    [470, 295],
    [680, 175]
  ];
  ctx.strokeStyle = "#7a3b2e";
  ctx.lineWidth = 2;
  for (let i = 0; i < points.length; i++) {
    const px = points[i][0];
    const py = points[i][1];
    ctx.beginPath();
    ctx.moveTo(px - 5, py - 5);
    ctx.lineTo(px + 5, py + 5);
    ctx.moveTo(px + 5, py - 5);
    ctx.lineTo(px - 5, py + 5);
    ctx.stroke();
  }

  // Scale bar in the bottom-left corner
  ctx.fillStyle = "#4a321c";
  ctx.fillRect(64, 488, 60, 6);
  ctx.strokeStyle = "#4a321c";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(64, 488, 120, 6);
  ctx.font = "11px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("100 LEAGUES", 124, 480);
}

// Draw a decorative compass rose on the sea chart
function drawCompassDecoration(cx, cy, radius) {
  ctx.save();
  ctx.translate(cx, cy);

  // Outer brass rings
  ctx.fillStyle = "rgba(232, 213, 174, 0.75)";
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#4a321c";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(0, 0, radius - 8, 0, Math.PI * 2);
  ctx.stroke();

  // 4 diagonal secondary points
  for (let i = 0; i < 4; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 2 + Math.PI / 4);
    ctx.fillStyle = "#9c7444";
    ctx.beginPath();
    ctx.moveTo(0, -(radius - 12));
    ctx.lineTo(6, 0);
    ctx.lineTo(-6, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // 4 main cardinal points (N, E, S, W)
  for (let i = 0; i < 4; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 2);

    ctx.fillStyle = i === 0 ? "#8c2d19" : "#4a321c";
    ctx.beginPath();
    ctx.moveTo(0, -(radius - 2));
    ctx.lineTo(9, 0);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#d9c298";
    ctx.beginPath();
    ctx.moveTo(0, -(radius - 2));
    ctx.lineTo(-9, 0);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Center pin
  ctx.fillStyle = "#4a321c";
  ctx.beginPath();
  ctx.arc(0, 0, 4, 0, Math.PI * 2);
  ctx.fill();

  // Cardinal direction letters
  ctx.fillStyle = "#4a321c";
  ctx.font = "bold 12px Georgia, serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("N", 0, -(radius + 11));
  ctx.fillText("S", 0, radius + 11);
  ctx.fillText("E", radius + 11, 0);
  ctx.fillText("W", -(radius + 11), 0);

  ctx.restore();
}

// Draw the chart title heading at the top
function drawHeading() {
  ctx.fillStyle = "#3e2714";
  ctx.font = "bold 26px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("G1388: Compass Abacus", canvas.width / 2, 44);
}

// Draw the complete Stage 3 sea-chart scene
function drawSeaChart() {
  drawOceanBackground();
  drawGridLines();
  drawNavigationMarkings();
  drawCompassDecoration(780, 445, 50);
  drawHeading();
}

drawSeaChart();
