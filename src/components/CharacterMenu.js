import React from 'react';
import './CharacterMenu.css';

const characters = [
  { id: 0, name: 'JAKE', description: 'Classic Runner', color: '#FF1493', unlocked: true },
  { id: 1, name: 'TRICKY', description: 'Speed Skater', color: '#00BFFF', unlocked: true },
  { id: 2, name: 'FRESH', description: 'Cool Kid', color: '#32CD32', unlocked: true },
  { id: 3, name: 'SPIKE', description: 'Unlock: 5000 coins', color: '#FF6347', unlocked: false }
];

const CharacterMenu = ({ selectedCharacter, onSelectCharacter, onBack }) => {
  return (
    <div className="menu character-menu">
      <h2>SELECT CHARACTER</h2>
      <div className="character-grid">
        {characters.map((char) => (
          <div
            key={char.id}
            className={`character-card ${char.id === selectedCharacter ? 'active' : ''} ${
              !char.unlocked ? 'locked' : ''
            }`}
            onClick={() => char.unlocked && onSelectCharacter(char.id)}
          >
            <div
              className="character-preview"
              style={{ background: char.color }}
            >
              {char.unlocked ? char.name : '🔒'}
            </div>
            <p>{char.description}</p>
          </div>
        ))}
      </div>
      <button onClick={onBack} className="btn btn-secondary">
        ← BACK
      </button>
    </div>
  );
};

export default CharacterMenu;
