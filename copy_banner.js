const fs = require('fs');
const path = require('path');

const src = "C:\\Users\\Lenovo\\.gemini\\antigravity\\brain\\e7203c82-b685-4618-99e1-59277250d1cc\\ayurvedic_herbal_banner_1785399604954.png";
const destDir = path.join(__dirname, '..', 'public');
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}
fs.copyFileSync(src, path.join(destDir, 'herbal_banner.png'));
console.log("Successfully copied banner to public/herbal_banner.png");
