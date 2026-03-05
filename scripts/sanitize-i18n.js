const fs = require('fs');
const path = require('path');

const enPath = path.join(__dirname, '../i18n/en.json');
const hiPath = path.join(__dirname, '../i18n/hi.json');

function sanitize(filePath) {
    const content = fs.readFileSync(filePath, 'utf8');
    // Try to parse to check for syntax errors
    let json;
    try {
        json = JSON.parse(content);
    } catch (e) {
        console.error(`Error parsing ${filePath}:`, e.message);
        // Attempt to fix common issues if any
        return;
    }

    // Sort keys and remove duplicates (JSON.parse already does this, keeping last)
    const sorted = Object.keys(json).sort().reduce((acc, key) => {
        acc[key] = json[key];
        return acc;
    }, {});

    fs.writeFileSync(filePath, JSON.stringify(sorted, null, 2), 'utf8');
    console.log(`Sanitized ${filePath}. Total keys: ${Object.keys(sorted).length}`);
}

sanitize(enPath);
sanitize(hiPath);
