
import fs from 'fs';

const URL = 'https://cdn.buenosaires.gob.ar/datosabiertos/datasets/transporte/calles/calles.geojson';

async function testFetch() {
    const logFile = 'ba_data_log.txt';
    const log = (msg) => {
        console.log(msg);
        fs.appendFileSync(logFile, msg + '\n');
    };

    try {
        log(`Fetching from: ${URL}`);
        const response = await fetch(URL, { method: 'HEAD' }); // Try HEAD first to check existence
        log(`Response status: ${response.status}`);

        if (response.ok) {
            log('File exists!');
            // Fetch a small part if possible or just confirm it works
            // Since it's a static file, we can't limit query params usually.
            // But we can try to fetch the first few bytes with Range header if supported, or just fetch it all (might be large).

            // Let's try to fetch it all but abort if too large?
            // Or just assume if status is 200 it's good.
        } else {
            // Try GET if HEAD fails (some servers don't like HEAD)
            const responseGet = await fetch(URL, { method: 'GET' });
            log(`GET Response status: ${responseGet.status}`);
        }
    } catch (error) {
        log(`Fetch error: ${error.message}`);
    }
}

testFetch();
