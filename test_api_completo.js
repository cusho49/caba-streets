
import fs from 'fs';

const BASE_URL = 'https://apis.datos.gob.ar/georef/api/calles';

async function testFetch() {
    const logFile = 'api_completo_log.txt';
    const log = (msg) => {
        console.log(msg);
        fs.appendFileSync(logFile, msg + '\n');
    };

    const url = `${BASE_URL}?provincia=02&max=10&inicio=0&campos=completo`;

    try {
        log(`Fetching from: ${url}`);
        const response = await fetch(url);
        log(`Response status: ${response.status}`);

        const data = await response.json();
        log(`Total: ${data.total}`);

        if (data.calles && data.calles.length > 0) {
            log(`First street keys: ${Object.keys(data.calles[0]).join(', ')}`);
            if (data.calles[0].geometria) {
                log('GEOMETRIA FOUND!');
            } else {
                log('GEOMETRIA NOT FOUND');
            }
        }
    } catch (error) {
        log(`Fetch error: ${error.message}`);
    }
}

testFetch();
