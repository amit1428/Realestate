const fs = require('fs');
const path = require('path');

function processDirectory(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            processDirectory(fullPath);
        } else if (fullPath.endsWith('.jsx') || fullPath.endsWith('.js') || fullPath.endsWith('.php')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            let modified = false;

            // Replace Mansionify variants
            const replacements = [
                { regex: /Mansionify Realty/g, replacement: "Sai pride HOME'S" },
                { regex: /Mansionify/g, replacement: "Sai pride HOME'S" },
                { regex: /mansionify\.realty/g, replacement: "saipridehomes.com" },
                { regex: /mansionify\.com/g, replacement: "saipridehomes.com" },
                
                // Button in Home.jsx
                { regex: /from-\[#6366F1\] to-\[#D946EF\] hover:from-\[#4F46E5\] hover:to-\[#C026D3\]/g, replacement: 'from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700' },
                { regex: /bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700/g, replacement: 'bg-primary-500 hover:bg-primary-600' } // Fallback to simpler button
            ];

            for (const r of replacements) {
                if (r.regex.test(content)) {
                    content = content.replace(r.regex, r.replacement);
                    modified = true;
                }
            }

            if (modified) {
                fs.writeFileSync(fullPath, content, 'utf8');
                console.log('Updated: ' + fullPath);
            }
        }
    }
}

processDirectory(path.join(__dirname, 'resources'));
processDirectory(path.join(__dirname, 'routes'));
processDirectory(path.join(__dirname, 'config'));
