import React, { useState } from 'react';
import './SettingsMenu.css';

const SettingsMenu = ({ settings, onSettingsChange, onBack }) => {
  const [localSettings, setLocalSettings] = useState(settings);

  const handleMusicChange = (e) => {
    const newSettings = { ...localSettings, musicVolume: parseInt(e.target.value) };
    setLocalSettings(newSettings);
    onSettingsChange(newSettings);
  };

  const handleSfxChange = (e) => {
    const newSettings = { ...localSettings, sfxVolume: parseInt(e.target.value) };
    setLocalSettings(newSettings);
    onSettingsChange(newSettings);
  };

  const handleControlChange = (e) => {
    const newSettings = { ...localSettings, controlType: e.target.value };
    setLocalSettings(newSettings);
    onSettingsChange(newSettings);
  };

  return (
    <div className="menu settings-menu">
      <h2>SETTINGS</h2>
      <div className="settings-options">
        <div className="setting-item">
          <label>Music Volume</label>
          <input
            type="range"
            min="0"
            max="100"
            value={localSettings.musicVolume}
            onChange={handleMusicChange}
          />
          <span>{localSettings.musicVolume}%</span>
        </div>
        <div className="setting-item">
          <label>SFX Volume</label>
          <input
            type="range"
            min="0"
            max="100"
            value={localSettings.sfxVolume}
            onChange={handleSfxChange}
          />
          <span>{localSettings.sfxVolume}%</span>
        </div>
        <div className="setting-item">
          <label>Controls</label>
          <select value={localSettings.controlType} onChange={handleControlChange}>
            <option value="keyboard">Keyboard (Arrow Keys)</option>
            <option value="wasd">WASD Keys</option>
          </select>
        </div>
      </div>
      <button onClick={onBack} className="btn btn-secondary">
        ← BACK
      </button>
    </div>
  );
};

export default SettingsMenu;
