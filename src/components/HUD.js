import React from 'react';
import './HUD.css';

const HUD = ({ gameStats, powerup, onPause, isVisible }) => {
  if (!isVisible) return null;

  return (
    <div className="hud">
      <div className="hud-top">
        <div className="score-display">
          <span className="label">SCORE</span>
          <span>{gameStats.score}</span>
        </div>
        <div className="coins-display">
          <span className="coin-icon">🪙</span>
          <span>{gameStats.coins}</span>
        </div>
        <div className="distance-display">
          <span className="label">DISTANCE</span>
          <span>{gameStats.distance}m</span>
        </div>
      </div>
      {powerup && (
        <div className="powerup-display active">
          {powerup.name} - {powerup.timeLeft}s
        </div>
      )}
      <button onClick={onPause} className="btn-pause">
        ⏸
      </button>
    </div>
  );
};

export default HUD;
