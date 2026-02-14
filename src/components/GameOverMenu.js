import React from 'react';
import './GameOverMenu.css';

const GameOverMenu = ({ finalStats, highScore, isNewHighScore, onPlayAgain, onMainMenu }) => {
  return (
    <div className="menu overlay game-over-menu">
      <h2>GAME OVER</h2>
      <div className="game-over-stats">
        <div className="stat">
          <span className="stat-label">FINAL SCORE</span>
          <span className="stat-value">{finalStats.score}</span>
        </div>
        <div className="stat">
          <span className="stat-label">COINS COLLECTED</span>
          <span className="stat-value">{finalStats.coins}</span>
        </div>
        <div className="stat">
          <span className="stat-label">DISTANCE</span>
          <span className="stat-value">{finalStats.distance}m</span>
        </div>
        {isNewHighScore && (
          <div className="new-high-score">
            🎉 NEW HIGH SCORE! 🎉
          </div>
        )}
      </div>
      <div className="menu-buttons">
        <button onClick={onPlayAgain} className="btn btn-primary">
          🎮 PLAY AGAIN
        </button>
        <button onClick={onMainMenu} className="btn btn-secondary">
          🏠 MAIN MENU
        </button>
      </div>
    </div>
  );
};

export default GameOverMenu;
