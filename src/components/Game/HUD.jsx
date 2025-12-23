import React from 'react';
import './HUD.css';

const HUD = ({ target, score, mode, onModeChange, onSkip }) => {
    return (
        <div className="hud-container">
            {/* Top Bar */}
            <div className="top-bar">
                <span className="target-label">
                    Encuentra la {target?.categoria === 'AVENIDA' ? 'avenida' : 'calle'}:
                </span>
                <span className="target-name">{target?.nombre || '...'}</span>
            </div>

            {/* Left Stats Panel */}
            <div className="stats-panel">
                <div className="stat-row">
                    <span>Avenidas:</span>
                    <span>{score.avenuesDone}/{score.avenuesTotal}</span>
                </div>
                <div className="stat-row">
                    <span>Calles:</span>
                    <span>{score.streetsDone}/{score.streetsTotal}</span>
                </div>
                <div className="stat-row total">
                    <span>Total:</span>
                    <span>{score.totalDone}/{score.total}</span>
                </div>

                <div className="score-indicators">
                    <div className="indicator correct">
                        <span>Correctas:</span>
                        <span>{score.correct}</span>
                    </div>
                    <div className="indicator incorrect">
                        <span>Incorrectas:</span>
                        <span>{score.incorrect}</span>
                    </div>
                    <div className="indicator pending">
                        <span>Pendientes:</span>
                        <span>{score.pending}</span>
                    </div>
                </div>
            </div>

            {/* Right Controls Panel */}
            <div className="controls-panel">
                <button
                    className={`control-btn ${mode === 'AVENUES' ? 'active' : ''}`}
                    onClick={() => onModeChange('AVENUES')}
                >
                    Solo Avenidas
                </button>
                <button
                    className={`control-btn ${mode === 'STREETS' ? 'active' : ''}`}
                    onClick={() => onModeChange('STREETS')}
                >
                    Solo Calles
                </button>
                <button
                    className={`control-btn ${mode === 'BOTH' ? 'active' : ''}`}
                    onClick={() => onModeChange('BOTH')}
                >
                    Preguntar ambas
                </button>
                <button className="control-btn skip" onClick={onSkip}>
                    Saltear
                </button>
            </div>
        </div>
    );
};

export default HUD;
