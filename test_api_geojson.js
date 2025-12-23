
import fs from 'fs';

const BASE_URL = 'https://apis.datos.gob.ar/georef/api/calles';

async function testFetch() {
    const logFile = 'api_geojson_log.txt';
    const log = (msg) => {
        console.log(msg);
        fs.appendFileSync(logFile, msg + '\n');
    };

    // Try requesting geojson format
    const url = `${BASE_URL}?provincia=02&max=10&inicio=0&formato=geojson`;

    try {
        log(`Fetching from: ${url}`);
        const response = await fetch(url);
        log(`Response status: ${response.status}`);

        if (response.ok) {
            const data = await response.json();
            log(`Type: ${data.type}`);
            log(`Features count: ${data.features ? data.features.length : 'undefined'}`);

            if (data.features && data.features.length > 0) {
                const f = data.features[0];
                log(`First feature geometry type: ${f.geometry ? f.geometry.type : 'MISSING'}`);
                log(`First feature properties: ${JSON.stringify(f.properties, null, 2)}`);
            }
        } else {
            const text = await response.text();
            log(`Error body: ${text}`);
        }
    } catch (error) {
        log(`Fetch error: ${error.message}`);
    }
}

testFetch();
