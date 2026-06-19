const fs = require('fs');
const path = require('path');

const brainDir = 'C:\\Users\\zahoor\\.gemini\\antigravity\\brain\\26dce04b-7765-4755-87fe-22e08553fb2c';
const destDir = 'C:\\Users\\zahoor\\.gemini\\antigravity\\scratch\\learnify\\public\\images';

if (!fs.existsSync(destDir)){
    fs.mkdirSync(destDir, { recursive: true });
}

// Find files in brain directory
const files = fs.readdirSync(brainDir);

// Map of image prefix to final filename
const mappings = {
    'hero_education_visual': 'hero.png',
    'google_workspace': 'google_workspace.png',
    'frontend_dev': 'frontend_dev.png',
    'mern_stack': 'mern_stack.png',
    'graphic_design': 'graphic_design.png',
    'ai_content': 'ai_content.png',
};

// Copy primary files
Object.entries(mappings).forEach(([prefix, targetName]) => {
    const matchingFiles = files
        .filter(f => f.startsWith(prefix) && f.endsWith('.png'))
        .map(f => ({
            name: f,
            time: fs.statSync(path.join(brainDir, f)).mtime.getTime()
        }))
        .sort((a, b) => b.time - a.time); // newest first

    if (matchingFiles.length > 0) {
        const sourceFile = path.join(brainDir, matchingFiles[0].name);
        const destFile = path.join(destDir, targetName);
        fs.copyFileSync(sourceFile, destFile);
        console.log(`Copied ${matchingFiles[0].name} -> ${targetName}`);
    } else {
        console.warn(`No matching file found for prefix: ${prefix}`);
    }
});

// Re-map duplicates for the courses that hit the quota limit
const fallbacks = [
    { src: 'google_workspace.png', dest: 'ms_office.png' },
    { src: 'frontend_dev.png', dest: 'computer_fundamentals.png' },
    { src: 'mern_stack.png', dest: 'fundamentals_ai.png' }
];

fallbacks.forEach(f => {
    const srcPath = path.join(destDir, f.src);
    const destPath = path.join(destDir, f.dest);
    if (fs.existsSync(srcPath)) {
        fs.copyFileSync(srcPath, destPath);
        console.log(`Fallback copy: ${f.src} -> ${f.dest}`);
    }
});
