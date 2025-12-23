
import fs from 'fs';

const URL = 'https://apis.datos.gob.ar/georef/api/v2.0/calles.geojson?provincia=02';

async function testFetch() {
    const logFile = 'api_size_log.txt';
    const log = (msg) => {
        console.log(msg);
        fs.appendFileSync(logFile, msg + '\n');
    };

    try {
        log(`Fetching HEAD from: ${URL}`);
        const response = await fetch(URL, { method: 'HEAD' });
        log(`Status: ${response.status}`);
        log(`Content-Length: ${response.headers.get('content-length')}`);

    } catch (error) {
        log(`Error: ${error.message}`);
    }
}

testFetch();
