
import fs from 'fs';
import https from 'https';
import path from 'path';

const fileUrl = 'https://cdn.buenosaires.gob.ar/datosabiertos/datasets/barrios/barrios.geojson';
const output = path.join(process.cwd(), 'public', 'barrios.geojson');

console.log(`Downloading ${fileUrl} to ${output}...`);

const file = fs.createWriteStream(output);

https.get(fileUrl, (response) => {
    if (response.statusCode !== 200) {
        console.error(`Failed to download: ${response.statusCode} ${response.statusMessage}`);
        return;
    }

    response.pipe(file);

    file.on('finish', () => {
        file.close();
        console.log('Download completed successfully.');
    });
}).on('error', (err) => {
    fs.unlink(output, () => { });
    console.error(`Error downloading file: ${err.message}`);
});
