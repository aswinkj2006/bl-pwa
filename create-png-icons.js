const fs = require('fs');
const path = require('path');
const { createCanvas } = require('canvas');

function drawIcon(canvas) {
  const ctx = canvas.getContext('2d');
  const size = canvas.width;
  
  const gradient = ctx.createLinearGradient(0, 0, size, size);
  gradient.addColorStop(0, '#0891b2');
  gradient.addColorStop(1, '#10b981');
  
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  
  ctx.fillStyle = 'rgba(16, 185, 129, 0.3)';
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size * 0.35, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = size * 0.03;
  ctx.lineCap = 'round';
  
  ctx.beginPath();
  ctx.moveTo(size * 0.39, size * 0.35);
  ctx.quadraticCurveTo(size * 0.5, size * 0.23, size * 0.61, size * 0.35);
  ctx.stroke();
  
  ctx.globalAlpha = 0.7;
  ctx.beginPath();
  ctx.moveTo(size * 0.35, size * 0.43);
  ctx.quadraticCurveTo(size * 0.5, size * 0.31, size * 0.65, size * 0.43);
  ctx.stroke();
  ctx.globalAlpha = 1;
  
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(size / 2, size * 0.59, size * 0.16, 0, Math.PI * 2);
  ctx.fill();
  
  ctx.strokeStyle = '#0891b2';
  ctx.lineWidth = size * 0.024;
  ctx.beginPath();
  ctx.moveTo(size * 0.45, size * 0.59);
  ctx.lineTo(size * 0.49, size * 0.63);
  ctx.lineTo(size * 0.55, size * 0.56);
  ctx.stroke();
}

const sizes = [192, 512];

sizes.forEach(size => {
  const canvas = createCanvas(size, size);
  drawIcon(canvas);
  
  const buffer = canvas.toBuffer('image/png');
  const filename = path.join(__dirname, 'assets', `icon-${size}.png`);
  fs.writeFileSync(filename, buffer);
  
  console.log(`Created ${filename}`);
});

console.log('\nPNG icons created successfully!');
