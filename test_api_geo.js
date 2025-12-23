
import fs from 'fs';

const BASE_URL = 'https://apis.datos.gob.ar/georef/api/calles';

async function testFetch() {
    const logFile = 'api_log_geo.txt';
    const log = (msg) => {
        console.log(msg);
        fs.appendFileSync(logFile, msg + '\n');
    };

    // Try adding campos=geometria
    const url = `${BASE_URL}?provincia=02&max=10&inicio=0&campos=id,nombre,categoria,geometria`;

    try {
        log(`Fetching from: ${url}`);
        const response = await fetch(url);
        log(`Response status: ${response.status}`);

        const data = await response.json();
        log(`Total: ${data.total}`);
        log(`Calles count: ${data.calles ? data.calles.length : 'undefined'}`);

        if (data.calles && data.calles.length > 0) {
            log(`First street: ${JSON.stringify(data.calles[0], null, 2)}`);
        }
    } catch (error) {
        log(`Fetch error: ${error.message}`);
    }
}

testFetch();
