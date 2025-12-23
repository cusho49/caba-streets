const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'public', 'callejero.geojson');

try {
    console.log("Reading file...");
    const data = fs.readFileSync(filePath, 'utf8');
    const json = JSON.parse(data);

    console.log("Searching for JURAMENTO...");
    const matches = json.features
        .map(f => f.properties.nomoficial)
        .filter(n => n && n.toUpperCase().includes('JURAMENTO'));

    const unique = [...new Set(matches)];
    console.log("Unique raw names found:");
    unique.forEach(n => console.log(`'${n}'`));

} catch (err) {
    console.error('Error:', err.message);
}
