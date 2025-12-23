
const DATA_URL = 'https://cdn.buenosaires.gob.ar/datosabiertos/datasets/calles/callejero.geojson';

async function testFetch() {
    try {
        console.log('Fetching from:', DATA_URL);
        const response = await fetch(DATA_URL);
        console.log('Status:', response.status);
        if (!response.ok) {
            console.error('Failed to fetch');
            return;
        }
        const data = await response.json();
        console.log('Data keys:', Object.keys(data));
        if (data.features) {
            console.log('Features count:', data.features.length);
            if (data.features.length > 0) {
                console.log('First feature properties:', data.features[0].properties);
            }
        } else {
            console.error('No features found');
        }
    } catch (error) {
        console.error('Error:', error.message);
    }
}

testFetch();
