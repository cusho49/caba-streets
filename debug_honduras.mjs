import { readFile } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const filePath = join(__dirname, 'public', 'callejero.geojson');

async function run() {
    try {
        console.log("Reading file...");
        const data = await readFile(filePath, 'utf8');
        const json = JSON.parse(data);

        console.log("Searching for HONDURAS...");
        const matches = json.features
            .map(f => f.properties.nomoficial)
            .filter(n => n && n.toUpperCase().includes('HONDURAS'));

        const unique = [...new Set(matches)];
        console.log("Unique raw names:");
        unique.forEach(n => console.log(`"${n}"`));

        // Test normalization logic directly here
        const normalizeName = (name) => {
            if (!name) return '';
            let n = name.toUpperCase();
            n = n.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
            n = n.replace(/^(AVENIDA|AV|CALLE|PASAJE|PJE)[\.\s]+/i, '');
            return n.trim();
        };

        console.log("\nNormalization Verification:");
        unique.forEach(n => {
            console.log(`"${n}" -> "${normalizeName(n)}"`);
        });

    } catch (err) {
        console.error('Error:', err);
    }
}

run();
