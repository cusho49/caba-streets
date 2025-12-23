import React, { useState, useEffect } from 'react';
import MapBoard from './MapBoard';
import HUD from './HUD';
import { fetchAllStreets } from '../../utils/dataProcessor';
import './GameScreen.css';

const GameScreen = ({ onExit }) => {
    const [streets, setStreets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [targetStreet, setTargetStreet] = useState(null);
    const [score, setScore] = useState({
        correct: 0,
        incorrect: 0,
        pending: 0,
        avenuesDone: 0,
        avenuesTotal: 0,
        streetsDone: 0,
        streetsTotal: 0,
        totalDone: 0,
        total: 0
    });
    const [mode, setMode] = useState('BOTH'); // 'STREETS', 'AVENUES', 'BOTH'
    const [attempts, setAttempts] = useState(0);
    const [guessedStreets, setGuessedStreets] = useState({}); // { id: 'CORRECT' | 'INCORRECT' | 'FAILED' | 'SKIPPED' }
    const [pendingQueue, setPendingQueue] = useState([]);

    useEffect(() => {
        const loadData = async () => {
            const data = await fetchAllStreets();
            setStreets(data);

            // Initialize counts
            const avenues = data.filter(s => s.categoria === 'AVENIDA');
            const streetsOnly = data.filter(s => s.categoria !== 'AVENIDA'); // Assuming others are streets

            setScore(prev => ({
                ...prev,
                avenuesTotal: avenues.length,
                streetsTotal: streetsOnly.length,
                total: data.length,
                pending: data.length
            }));

            setLoading(false);
            startNewRound(data, 'BOTH', {});
        };
        loadData();
    }, []);

    const startNewRound = (allStreets, currentMode, currentGuessed) => {
        // Filter available streets based on mode and not yet guessed (CORRECT, FAILED, SKIPPED)
        // We pass currentGuessed explicitly because state updates might be async
        let available = allStreets.filter(s => {
            const status = currentGuessed[s.id];
            return status !== 'CORRECT' && status !== 'FAILED' && status !== 'SKIPPED';
        });

        if (currentMode === 'AVENUES') {
            available = available.filter(s => s.categoria === 'AVENIDA');
        } else if (currentMode === 'STREETS') {
            available = available.filter(s => s.categoria !== 'AVENIDA');
        }

        if (available.length === 0) {
            alert('¡Juego terminado para este modo!');
            setTargetStreet(null); // No more targets
            return;
        }

        const randomIndex = Math.floor(Math.random() * available.length);
        setTargetStreet(available[randomIndex]);
        setAttempts(0);
    };

    const cleanIncorrectGuesses = (currentGuessed) => {
        const cleaned = { ...currentGuessed };
        Object.keys(cleaned).forEach(key => {
            if (cleaned[key] === 'INCORRECT') {
                delete cleaned[key];
            }
        });
        return cleaned;
    };

    const handleStreetClick = (street) => {
        if (!targetStreet || guessedStreets[street.id] === 'CORRECT' || guessedStreets[street.id] === 'FAILED') return;

        if (street.id === targetStreet.id) {
            // Correct!
            handleCorrect(street);
        } else {
            // Incorrect
            handleIncorrect(street);
        }
    };

    const handleCorrect = (street) => {
        const newGuessed = { ...guessedStreets, [street.id]: 'CORRECT' };
        setGuessedStreets(newGuessed);

        // Update score
        setScore(prev => ({
            ...prev,
            correct: prev.correct + 1,
            pending: prev.pending - 1,
            totalDone: prev.totalDone + 1,
            avenuesDone: street.categoria === 'AVENIDA' ? prev.avenuesDone + 1 : prev.avenuesDone,
            streetsDone: street.categoria !== 'AVENIDA' ? prev.streetsDone + 1 : prev.streetsDone
        }));

        // Next round
        setTimeout(() => {
            const cleaned = cleanIncorrectGuesses(newGuessed);
            setGuessedStreets(cleaned);
            startNewRound(streets, mode, cleaned);
        }, 1000);
    };

    const handleIncorrect = (street) => {
        const newAttempts = attempts + 1;
        setAttempts(newAttempts);

        if (newAttempts >= 3) {
            // Failed 3 times, reveal answer
            const newGuessed = { ...guessedStreets, [targetStreet.id]: 'FAILED' }; // Mark target as failed
            setGuessedStreets(newGuessed);

            setScore(prev => ({
                ...prev,
                incorrect: prev.incorrect + 1,
                pending: prev.pending - 1,
                totalDone: prev.totalDone + 1,
                avenuesDone: targetStreet.categoria === 'AVENIDA' ? prev.avenuesDone + 1 : prev.avenuesDone,
                streetsDone: targetStreet.categoria !== 'AVENIDA' ? prev.streetsDone + 1 : prev.streetsDone
            }));

            setTimeout(() => {
                const cleaned = cleanIncorrectGuesses(newGuessed);
                setGuessedStreets(cleaned);
                startNewRound(streets, mode, cleaned);
            }, 2000);
        } else {
            // Mark as incorrect to show red
            const newGuessed = { ...guessedStreets, [street.id]: 'INCORRECT' };
            setGuessedStreets(newGuessed);
        }
    };

    const handleSkip = () => {
        if (!targetStreet) return;
        // Mark current target as skipped/failed so it's not picked again immediately
        const newGuessed = { ...guessedStreets, [targetStreet.id]: 'SKIPPED' };
        setGuessedStreets(newGuessed);

        setScore(prev => ({
            ...prev,
            pending: prev.pending - 1,
            totalDone: prev.totalDone + 1,
            avenuesDone: targetStreet.categoria === 'AVENIDA' ? prev.avenuesDone + 1 : prev.avenuesDone,
            streetsDone: targetStreet.categoria !== 'AVENIDA' ? prev.streetsDone + 1 : prev.streetsDone
        }));

        const cleaned = cleanIncorrectGuesses(newGuessed);
        setGuessedStreets(cleaned);
        startNewRound(streets, mode, cleaned);
    };

    const handleModeChange = (newMode) => {
        setMode(newMode);

        // Update score pending/total for the new mode, but PRESERVE progress
        setScore(prev => {
            const avenues = streets.filter(s => s.categoria === 'AVENIDA');
            const streetsOnly = streets.filter(s => s.categoria !== 'AVENIDA');

            let totalForMode = 0;
            let doneForMode = 0;

            if (newMode === 'AVENUES') {
                totalForMode = avenues.length;
                doneForMode = prev.avenuesDone;
            } else if (newMode === 'STREETS') {
                totalForMode = streetsOnly.length;
                doneForMode = prev.streetsDone;
            } else {
                totalForMode = streets.length;
                doneForMode = prev.totalDone;
            }

            return {
                ...prev,
                pending: totalForMode - doneForMode,
                total: totalForMode
            };
        });

        // Start new round with CURRENT guesses (don't reset)
        startNewRound(streets, newMode, guessedStreets);
    };

    if (loading) {
        return <div className="loading">Cargando mapa de CABA...</div>;
    }

    return (
        <div className="game-screen">
            <HUD
                target={targetStreet}
                score={score}
                mode={mode}
                onModeChange={handleModeChange}
                onSkip={handleSkip}
            />
            <MapBoard
                streets={streets}
                target={targetStreet}
                guessedStreets={guessedStreets}
                onStreetClick={handleStreetClick}
            />
        </div>
    );
};

export default GameScreen;
