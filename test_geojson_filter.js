
import fs from 'fs';

const URL = 'https://apis.datos.gob.ar/georef/api/v2.0/calles.geojson?provincia=02&max=10';

async function testFetch() {
    const logFile = 'api_geojson_filter_log.txt';
    const log = (msg) => {
        console.log(msg);
        fs.appendFileSync(logFile, msg + '\n');
    };

    try {
        log(`Fetching from: ${URL}`);
        const response = await fetch(URL);
        log(`Status: ${response.status}`);

        if (response.ok) {
            const data = await response.json();
            log(`Type: ${data.type}`);
            log(`Features count: ${data.features ? data.features.length : 'undefined'}`);
            if (data.features && data.features.length > 0) {
                log(`First feature props: ${JSON.stringify(data.features[0].properties, null, 2)}`);
            }
        } else {
            const text = await response.text();
            log(`Error: ${text}`);
        }
    } catch (error) {
        log(`Error: ${error.message}`);
    }
}

testFetch();
