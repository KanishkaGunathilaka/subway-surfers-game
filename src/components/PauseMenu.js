import React from 'react';
import './PauseMenu.css';

const PauseMenu = ({ onResume, onRestart, onQuit }) => {
  return (
    <div className="menu overlay pause-menu">
      <h2>PAUSED</h2>
      <div className="menu-buttons">
        <button onClick={onResume} className="btn btn-primary">
          ▶ RESUME
        </button>
        <button onClick={onRestart} className="btn btn-secondary">
          🔄 RESTART
        </button>
        <button onClick={onQuit} className="btn btn-secondary">
          🏠 MAIN MENU
        </button>
      </div>
    </div>
  );
};

export default PauseMenu;
