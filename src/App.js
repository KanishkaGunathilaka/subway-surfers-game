import React, { useState, useEffect } from 'react';
import './App.css';
import MainMenu from './components/MainMenu';
import CharacterMenu from './components/CharacterMenu';
import SettingsMenu from './components/SettingsMenu';
import GameCanvas from './components/GameCanvas';
import HUD from './components/HUD';
import PauseMenu from './components/PauseMenu';
import GameOverMenu from './components/GameOverMenu';

function App() {
  const [gameState, setGameState] = useState('mainMenu'); // mainMenu, characterSelect, settings, playing, paused, gameOver
  const [selectedCharacter, setSelectedCharacter] = useState(0);
  const [settings, setSettings] = useState({
    musicVolume: 70,
    sfxVolume: 80,
    controlType: 'keyboard'
  });
  const [highScore, setHighScore] = useState(0);
  const [gameStats, setGameStats] = useState({
    score: 0,
    coins: 0,
    distance: 0
  });
  const [powerup, setPowerup] = useState(null);
  const [gameKey, setGameKey] = useState(0);

  // Load high score from localStorage
  useEffect(() => {
    const savedHighScore = localStorage.getItem('subwaySurfersHighScore');
    if (savedHighScore) {
      setHighScore(parseInt(savedHighScore));
    }
  }, []);

  // Save high score when it changes
  useEffect(() => {
    if (gameStats.score > highScore) {
      setHighScore(gameStats.score);
      localStorage.setItem('subwaySurfersHighScore', gameStats.score.toString());
    }
  }, [gameStats.score, highScore]);

  const handlePlayClick = () => {
    setGameState('playing');
    setGameStats({ score: 0, coins: 0, distance: 0 });
    setPowerup(null);
    setGameKey(prev => prev + 1);
  };

  const handleCharacterClick = () => {
    setGameState('characterSelect');
  };

  const handleSettingsClick = () => {
    setGameState('settings');
  };

  const handleBackToMainMenu = () => {
    setGameState('mainMenu');
  };

  const handleCharacterSelect = (characterId) => {
    setSelectedCharacter(characterId);
  };

  const handleSettingsChange = (newSettings) => {
    setSettings(newSettings);
  };

  const handlePause = () => {
    setGameState('paused');
  };

  const handleResume = () => {
    setGameState('playing');
  };

  const handleRestart = () => {
    setGameState('playing');
    setGameStats({ score: 0, coins: 0, distance: 0 });
    setPowerup(null);
    setGameKey(prev => prev + 1);
  };

  const handleGameOver = (finalStats) => {
    setGameStats(finalStats);
    setGameState('gameOver');
  };

  const handleGameStatsUpdate = (stats) => {
    setGameStats(stats);
  };

  const handlePowerupChange = (newPowerup) => {
    setPowerup(newPowerup);
  };

  return (
    <div className="App">
      <div className="game-container">
        {/* Main Menu */}
        {gameState === 'mainMenu' && (
          <MainMenu
            onPlay={handlePlayClick}
            onCharacters={handleCharacterClick}
            onSettings={handleSettingsClick}
            highScore={highScore}
          />
        )}

        {/* Character Selection */}
        {gameState === 'characterSelect' && (
          <CharacterMenu
            selectedCharacter={selectedCharacter}
            onSelectCharacter={handleCharacterSelect}
            onBack={handleBackToMainMenu}
          />
        )}

        {/* Settings */}
        {gameState === 'settings' && (
          <SettingsMenu
            settings={settings}
            onSettingsChange={handleSettingsChange}
            onBack={handleBackToMainMenu}
          />
        )}

        {/* Game Canvas */}
        {(gameState === 'playing' || gameState === 'paused' || gameState === 'gameOver') && (
          <>
            <GameCanvas
              key={gameKey}
              isPlaying={gameState === 'playing'}
              selectedCharacter={selectedCharacter}
              settings={settings}
              onGameOver={handleGameOver}
              onStatsUpdate={handleGameStatsUpdate}
              onPowerupChange={handlePowerupChange}
            />
            <HUD
              gameStats={gameStats}
              powerup={powerup}
              onPause={handlePause}
              isVisible={gameState === 'playing'}
            />
          </>
        )}

        {/* Pause Menu */}
        {gameState === 'paused' && (
          <PauseMenu
            onResume={handleResume}
            onRestart={handleRestart}
            onQuit={handleBackToMainMenu}
          />
        )}

        {/* Game Over Menu */}
        {gameState === 'gameOver' && (
          <GameOverMenu
            finalStats={gameStats}
            highScore={highScore}
            isNewHighScore={gameStats.score === highScore}
            onPlayAgain={handleRestart}
            onMainMenu={handleBackToMainMenu}
          />
        )}
      </div>
    </div>
  );
}

export default App;
