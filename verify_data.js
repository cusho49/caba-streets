
import fs from 'fs';
import { fetchAllStreets } from './src/utils/dataProcessor.js';

async function verify() {
    const logFile = 'verify_log.txt';
    const log = (msg) => {
        console.log(msg);
        fs.appendFileSync(logFile, msg + '\n');
    };

    log('Starting verification...');
    try {
        const streets = await fetchAllStreets();
        log(`Total streets processed: ${streets.length}`);

        if (streets.length > 0) {
            const first = streets[0];
            log(`First street: ${JSON.stringify(first, null, 2)}`);

            if (first.id && first.nombre && first.categoria && first.geometry) {
                log('VERIFICATION SUCCESS: Data structure is correct.');
            } else {
                log('VERIFICATION FAILED: Missing fields in processed data.');
            }
        } else {
            log('VERIFICATION FAILED: No streets returned.');
        }
    } catch (error) {
        log(`VERIFICATION ERROR: ${error.message}`);
    }
}

verify();
