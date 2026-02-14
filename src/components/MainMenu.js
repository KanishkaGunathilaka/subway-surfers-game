import React from 'react';
import './MainMenu.css';

const MainMenu = ({ onPlay, onCharacters, onSettings, highScore }) => {
  return (
    <div className="menu main-menu">
      <h1 className="game-title">
        SUBWAY<br />SURFERS
      </h1>
      <div className="menu-buttons">
        <button onClick={onPlay} className="btn btn-primary">
          🎮 PLAY
        </button>
        <button onClick={onCharacters} className="btn btn-secondary">
          👤 CHARACTERS
        </button>
        <button onClick={onSettings} className="btn btn-secondary">
          ⚙️ SETTINGS
        </button>
      </div>
      <div className="high-score">
        HIGH SCORE: <span>{highScore}</span>
      </div>
    </div>
  );
};

export default MainMenu;
