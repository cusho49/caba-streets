
import fs from 'fs';

const BASE_URL = 'https://apis.datos.gob.ar/georef/api/calles';

async function testFetch() {
    const logFile = 'api_error_log.txt';
    const log = (msg) => {
        console.log(msg);
        fs.appendFileSync(logFile, msg + '\n');
    };

    const url = `${BASE_URL}?provincia=02&max=10&inicio=0&campos=id,nombre,categoria,geometria`;

    try {
        log(`Fetching from: ${url}`);
        const response = await fetch(url);
        log(`Response status: ${response.status}`);

        const text = await response.text();
        log(`Response body: ${text}`);

    } catch (error) {
        log(`Fetch error: ${error.message}`);
    }
}

testFetch();
