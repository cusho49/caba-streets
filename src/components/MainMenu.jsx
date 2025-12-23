import React from 'react';
import './MainMenu.css';

const MainMenu = ({ onStartGame }) => {
    return (
        <div className="main-menu">
            <h1 className="title">Juego de Calles CABA</h1>
            <div className="menu-options">
                <button className="menu-btn primary" onClick={onStartGame}>
                    Calles y Avenidas de CABA
                </button>
                <button className="menu-btn disabled">Barrios</button>
                <button className="menu-btn disabled">Localidades del Conurbano</button>
                <button className="menu-btn disabled">Rutas Nacionales</button>
                <button className="menu-btn secondary">Ajustes</button>
            </div>

            <div className="donation-card">
                <div className="donation-content">
                    <span className="donation-icon">💖</span>
                    <div className="donation-text">
                        <p className="donation-title">
                            ¿Te gusta mi trabajo? No pongo publicidad ni cobro por hacerlo. Si querés, podés ayudarme a seguir mejorandolo y hacer nuevos con tu contribución :)
                        </p>
                        <p className="donation-alias">Alias: <strong>facu.noselli.mp</strong></p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MainMenu;
