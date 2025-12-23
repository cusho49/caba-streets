import React from 'react';
import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const CABA_CENTER = [-34.6037, -58.3816];
const ZOOM_LEVEL = 13;

const MapBoard = ({ streets, target, guessedStreets, onStreetClick }) => {

    const onEachFeature = (feature, layer) => {
        layer.on({
            dblclick: (e) => {
                // Pass the simplified street object back
                onStreetClick({
                    id: feature.properties.id || feature.id, // Ensure ID exists
                    nombre: feature.properties.nombre,
                    categoria: feature.properties.categoria
                });
            }
        });

        // Bind tooltip if guessed (CORRECT or FAILED)
        const status = guessedStreets[feature.properties.id || feature.id];
        if (status === 'CORRECT' || status === 'FAILED') {
            layer.bindTooltip(feature.properties.nombre, {
                permanent: true,
                direction: 'center',
                className: `street-label ${status.toLowerCase()}`
            });
        }
    };

    const style = (feature) => {
        const id = feature.properties.id || feature.id;
        const status = guessedStreets[id];

        if (status === 'CORRECT') {
            return { color: '#4caf50', weight: 5, opacity: 1 };
        } else if (status === 'FAILED') {
            return { color: '#f44336', weight: 5, opacity: 1 };
        } else if (status === 'INCORRECT') {
            return { color: '#f44336', weight: 5, opacity: 1 }; // Red for incorrect guess
        }

        return {
            color: '#555',
            weight: 3,
            opacity: 0.6
        };
    };

    return (
        <MapContainer
            center={CABA_CENTER}
            zoom={ZOOM_LEVEL}
            style={{ height: '100%', width: '100%', background: '#e0e0e0' }}
            doubleClickZoom={false} // Disable default double click zoom
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {streets.length > 0 && (
                <GeoJSON
                    key={Object.keys(guessedStreets).length} // Force re-render when guesses change
                    data={streets.map(s => ({
                        type: "Feature",
                        id: s.id,
                        properties: { id: s.id, nombre: s.nombre, categoria: s.categoria },
                        geometry: s.geometry
                    }))}
                    style={style}
                    onEachFeature={onEachFeature}
                />
            )}
        </MapContainer>
    );
};

export default MapBoard;
