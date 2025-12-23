
import fs from 'fs';

const URLS = [
    'https://apis.datos.gob.ar/georef/api/v2.0/calles.geojson', // From search result
    'https://cdn.buenosaires.gob.ar/datosabiertos/datasets/ministerio-de-desarrollo-urbano-y-transporte/calles/calles.geojson',
    'https://cdn.buenosaires.gob.ar/datosabiertos/datasets/calles/calles.geojson',
    'https://cdn.buenosaires.gob.ar/datosabiertos/datasets/transporte/calles/calles.geojson',
    'https://public.openerp.com/calles_caba.geojson' // Random guess, unlikely
];

async function testFetch() {
    const logFile = 'api_urls_log.txt';
    const log = (msg) => {
        console.log(msg);
        fs.appendFileSync(logFile, msg + '\n');
    };

    for (const url of URLS) {
        try {
            log(`Testing: ${url}`);
            const response = await fetch(url, { method: 'HEAD' });
            log(`Status: ${response.status}`);

            if (response.ok) {
                log('SUCCESS! URL is valid.');
                // Try to see if it's actually GeoJSON
                const getRes = await fetch(url);
                const text = await getRes.text();
                log(`First 100 chars: ${text.substring(0, 100)}`);
                break; // Found one!
            }
        } catch (error) {
            log(`Error: ${error.message}`);
        }
        log('---');
    }
}

testFetch();
