
const DATA_URL = '/callejero.geojson';

// Estimated offsets to correct "down and right" shift
// Shift UP (North) -> Increase Lat
// Shift LEFT (West) -> Decrease Lng
const LAT_OFFSET = 0.00055;
const LNG_OFFSET = -0.00055;

export async function fetchAllStreets() {
    try {
        console.log('Fetching streets from:', DATA_URL);
        const response = await fetch(DATA_URL);

        if (!response.ok) {
            throw new Error(`Failed to fetch data: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();

        if (!data.features) {
            throw new Error('Invalid GeoJSON format: missing features');
        }

        console.log(`Loaded ${data.features.length} streets.`);
        return processStreets(data.features);

    } catch (error) {
        console.error('Error fetching streets:', error);
        // Return empty array but log the error prominently
        return [];
    }
}

function processStreets(features) {
    const streetsByName = {};

    // Helper to normalize name for grouping (remove AV. prefix, CALLE, etc, and accents)
    const normalizeName = (name) => {
        if (!name) return '';
        let n = name.toUpperCase();

        // Remove accents
        n = n.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

        // Remove prefixes
        // Order matters: long words first to avoid partial matches if reckless
        // Regex: Start of line, (AVENIDA|AV|CALLE|PASAJE|PJE) followed by DOTs or SPACEs
        n = n.replace(/^(AVENIDA|AV|CALLE|PASAJE|PJE)[\.\s]+/i, '');

        // Remove suffixes (e.g. "SARMIENTO AV.", "HONDURAS, AV")
        // Regex: Separator (dot, space, comma), (AVENIDA|AV|CALLE|PASAJE|PJE), optional dot, End of line
        n = n.replace(/[\.\s,]+(AVENIDA|AV|CALLE|PASAJE|PJE)\.?$/i, '');

        return n.trim();
    };

    features.forEach(f => {
        const props = f.properties;
        const rawName = props.nomoficial;

        if (!rawName || !f.geometry) return;

        const normalizedName = normalizeName(rawName);

        if (!streetsByName[normalizedName]) {
            streetsByName[normalizedName] = {
                id: normalizedName, // Use normalized name as stable ID
                nombre: normalizedName, // Diplay name (can be improved later to be the "best" name)
                categoria: props.tipo_c, // Initial category
                coordinates: [],
                originalNames: new Set([rawName])
            };
        } else {
            streetsByName[normalizedName].originalNames.add(rawName);
        }

        const streetParams = streetsByName[normalizedName];

        // If this segment is an Avenue, upgrade the whole street to Avenue
        if (props.tipo_c === 'AVENIDA') {
            streetParams.categoria = 'AVENIDA';
            // Prefer the Avenue name for display if we haven't set it nicely yet, 
            // OR just keep using the normalized name?
            // User requested: "Si el juego pide hacer clic en la avenida Castro Barros..."
            // It's probably better to show "CASTRO BARROS" (normalized) but know it's an Avenue.
            // Or we could detect if it has "AV." in one of the originals and use that.
            // For now, let's keep the normalized name as the main name to avoid confusion 
            // or use the raw name of the Avenue segment.
            // Let's stick to normalized name for simplicity of display, or...
            // Actually, if I show "CASTRO BARROS" it's fine.
        }

        // Helper to apply offset to a single coordinate pair [lng, lat]
        const applyOffset = (coord) => {
            return [coord[0] + LNG_OFFSET, coord[1] + LAT_OFFSET];
        };

        // Helper to apply offset to an array of coordinates (LineString)
        const applyOffsetToLine = (lineCoords) => {
            return lineCoords.map(applyOffset);
        };

        if (f.geometry.type === 'LineString') {
            streetParams.coordinates.push(applyOffsetToLine(f.geometry.coordinates));
        } else if (f.geometry.type === 'MultiLineString') {
            f.geometry.coordinates.forEach(line => {
                streetParams.coordinates.push(applyOffsetToLine(line));
            });
        }
    });

    // Convert back to array
    return Object.values(streetsByName).map(s => {
        // Decide final display name: if it's an Avenue, try to find the "AV." version in originals, 
        // otherwise just use normalized or first available.
        // Actually, for "Castro Barros", user probably sees "Castro Barros" on signs. 
        // But "AV. RIVADAVIA" is iconic. 
        // Let's check if we have an original name starting with AV. and use it if category is AVENIDA.
        let displayName = s.nombre;
        if (s.categoria === 'AVENIDA') {
            const avName = Array.from(s.originalNames).find(n => /^AV\./i.test(n));
            if (avName) displayName = avName;
        }

        return {
            id: s.id,
            nombre: displayName,
            categoria: s.categoria,
            geometry: {
                type: 'MultiLineString',
                coordinates: s.coordinates
            }
        };
    });
}
