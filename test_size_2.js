
import fs from 'fs';

const URL = 'https://cdn.buenosaires.gob.ar/datosabiertos/datasets/calles/callejero.geojson';

async function testFetch() {
    const logFile = 'api_size_2_log.txt';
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
