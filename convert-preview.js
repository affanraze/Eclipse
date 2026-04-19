// Script to convert SVG preview to PNG
// Run with: node convert-preview.js

import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const svgPath = path.join(__dirname, 'public', 'preview.svg');
const pngPath = path.join(__dirname, 'public', 'preview.png');

// Read SVG and convert to PNG (1200x630 - optimal for WhatsApp)
const svgBuffer = fs.readFileSync(svgPath);

sharp(svgBuffer, { density: 300 })
  .png()
  .resize(1200, 630, {
    fit: 'contain',
    background: { r: 0, g: 0, b: 0, alpha: 1 }
  })
  .toFile(pngPath)
  .then(() => {
    console.log('✓ Preview image created successfully!');
    console.log(`  PNG: ${pngPath}`);
    console.log('  Size: 1200x630px (optimal for social media)');
  })
  .catch(err => {
    console.error('Error converting SVG to PNG:', err);
  });
