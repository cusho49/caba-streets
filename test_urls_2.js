
import fs from 'fs';

const URLS = [
    'https://apis.datos.gob.ar/georef/api/v2.0/calles?provincia=02&formato=json&campos=geometria',
    'https://apis.datos.gob.ar/georef/api/v2.0/calles?provincia=02&formato=json&campos=completo',
    'https://cdn.buenosaires.gob.ar/datosabiertos/datasets/transporte/calles/callejero.geojson',
    'https://cdn.buenosaires.gob.ar/datosabiertos/datasets/calles/callejero.geojson',
    'https://cdn.buenosaires.gob.ar/datosabiertos/datasets/urbanismo-e-infraestructura/calles/calles.geojson',
    'https://cdn.buenosaires.gob.ar/datosabiertos/datasets/transporte/calles/calles_caba.geojson'
];

async function testFetch() {
    const logFile = 'api_urls_2_log.txt';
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
                const getRes = await fetch(url);
                const text = await getRes.text();
                log(`First 200 chars: ${text.substring(0, 200)}`);

                if (text.includes('geometria') || text.includes('coordinates')) {
                    log('GEOMETRY FOUND!');
                }
            }
        } catch (error) {
            log(`Error: ${error.message}`);
        }
        log('---');
    }
}

testFetch();
