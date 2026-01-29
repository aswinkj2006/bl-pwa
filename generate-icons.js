const fs = require('fs');
const path = require('path');

const sizes = [192, 512];

const createSVG = (size) => {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#0891b2;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#10b981;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <rect width="${size}" height="${size}" fill="url(#bg-gradient)" />
  
  <circle cx="${size/2}" cy="${size/2}" r="${size * 0.35}" fill="rgba(16, 185, 129, 0.3)" />
  
  <path d="M ${size * 0.39} ${size * 0.35} Q ${size * 0.5} ${size * 0.23} ${size * 0.61} ${size * 0.35}" 
        stroke="#ffffff" stroke-width="${size * 0.03}" fill="none" stroke-linecap="round" />
  
  <path d="M ${size * 0.35} ${size * 0.43} Q ${size * 0.5} ${size * 0.31} ${size * 0.65} ${size * 0.43}" 
        stroke="#ffffff" stroke-width="${size * 0.03}" fill="none" stroke-linecap="round" opacity="0.7" />
  
  <circle cx="${size/2}" cy="${size * 0.59}" r="${size * 0.16}" fill="#ffffff" />
  
  <path d="M ${size * 0.45} ${size * 0.59} L ${size * 0.49} ${size * 0.63} L ${size * 0.55} ${size * 0.56}" 
        stroke="#0891b2" stroke-width="${size * 0.024}" fill="none" stroke-linecap="round" stroke-linejoin="round" />
</svg>`;
};

sizes.forEach(size => {
  const svg = createSVG(size);
  const filename = path.join(__dirname, 'assets', `icon-${size}.svg`);
  fs.writeFileSync(filename, svg);
  console.log(`Created ${filename}`);
});

console.log('\nSVG icons created successfully!');
console.log('Note: For production, convert these to PNG using an online converter or image processing tool.');
console.log('Alternatively, use the generate-icons.html page in a browser to download PNG icons.');
