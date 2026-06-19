const fs = require('fs');
const path = require('path');

const srcFile = 'C:\\Users\\zahoor\\.gemini\\antigravity\\scratch\\learnify\\public\\images\\TalhaMalik.png';
const destFile = 'C:\\Users\\zahoor\\.gemini\\antigravity\\brain\\26dce04b-7765-4755-87fe-22e08553fb2c\\TalhaMalik.png';

if (fs.existsSync(srcFile)) {
    fs.copyFileSync(srcFile, destFile);
    console.log('Successfully copied TalhaMalik.png to brain artifacts directory.');
} else {
    console.warn('Source file not found:', srcFile);
}
