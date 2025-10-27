const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const colors = ["#FF9933", "#FFFFFF", "#138808"]; // Indian flag colors: Saffron, White, Green

function drawWave(yOffset, color) {
  ctx.beginPath();
  ctx.moveTo(0, yOffset);
  for (let x = 0; x < canvas.width; x += 10) {
    const y = Math.sin((x + Date.now() * 0.002) * 0.05) * 20 + yOffset;
    ctx.lineTo(x, y);
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.shadowBlur = 10;
  ctx.shadowColor = color;
  ctx.stroke();
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawWave(canvas.height / 3, colors[0]); // saffron
  drawWave(canvas.height / 2, colors[1]); // white
  drawWave((canvas.height / 3) * 2, colors[2]); // green
  requestAnimationFrame(animate);
}

animate();

