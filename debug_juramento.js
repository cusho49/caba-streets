import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const filePath = join(__dirname, 'public', 'callejero.geojson');

try {
    const data = readFileSync(filePath, 'utf8');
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
