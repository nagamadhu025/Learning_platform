const fs = require('fs');

try {
    const out = fs.readFileSync('output.json', 'utf-16le');
    console.log(out);
} catch (e) {
    console.error(e);
}
