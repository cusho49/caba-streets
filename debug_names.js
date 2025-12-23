const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'public', 'callejero.geojson');

try {
    const data = fs.readFileSync(filePath, 'utf8');
    const json = JSON.parse(data);

    const maipu = json.features.filter(f => f.properties.nomoficial && f.properties.nomoficial.toUpperCase().includes('MAIP'));
    const castro = json.features.filter(f => f.properties.nomoficial && f.properties.nomoficial.toUpperCase().includes('CASTRO BARROS'));

    console.log('--- MAIPU Entries ---');
    // Use a Set to avoid duplicates and print unique raw names
    const uniqueMaipu = [...new Set(maipu.map(f => f.properties.nomoficial + ' (' + f.properties.tipo_c + ')'))];
    console.log(uniqueMaipu.join('\n'));

    console.log('\n--- CASTRO BARROS Entries ---');
    const uniqueCastro = [...new Set(castro.map(f => f.properties.nomoficial + ' (' + f.properties.tipo_c + ')'))];
    console.log(uniqueCastro.join('\n'));

} catch (err) {
    console.error('Error reading file:', err);
}
