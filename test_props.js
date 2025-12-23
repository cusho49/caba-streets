
import fs from 'fs';

const URL = 'https://cdn.buenosaires.gob.ar/datosabiertos/datasets/calles/callejero.geojson';

async function testFetch() {
    const logFile = 'api_props_log.txt';
    const log = (msg) => {
        console.log(msg);
        fs.appendFileSync(logFile, msg + '\n');
    };

    try {
        const response = await fetch(URL);
        const data = await response.json();

        if (data.features && data.features.length > 0) {
            log(`First feature properties: ${JSON.stringify(data.features[0].properties, null, 2)}`);
            // Check if there are different categories
            const categories = new Set();
            for (let i = 0; i < Math.min(data.features.length, 1000); i++) {
                if (data.features[i].properties.tipo_c) {
                    categories.add(data.features[i].properties.tipo_c);
                }
            }
            log(`Categories found (first 1000): ${Array.from(categories).join(', ')}`);
        }
    } catch (error) {
        log(`Error: ${error.message}`);
    }
}

testFetch();
