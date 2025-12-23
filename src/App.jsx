import React, { useState } from 'react'
import 'leaflet/dist/leaflet.css'

import MainMenu from './components/MainMenu';
import GameScreen from './components/Game/GameScreen';
import './index.css';

function App() {
  console.log('App component rendering');
  const [screen, setScreen] = useState('MENU'); // 'MENU', 'GAME'

  return (
    <div className="app-container">
      {screen === 'MENU' && (
        <MainMenu onStartGame={() => setScreen('GAME')} />
      )}
      {screen === 'GAME' && (
        <GameScreen onExit={() => setScreen('MENU')} />
      )}
    </div>
  )
}

export default App
