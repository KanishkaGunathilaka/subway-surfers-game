# Subway Surfers - React Game

An exciting endless runner game inspired by Subway Surfers, built with React and HTML5 Canvas.

## Features

- 🎮 **Endless Runner Gameplay** - Run, jump, slide, and dodge obstacles
- 👤 **Multiple Characters** - Choose from different characters with unique colors
- 🪙 **Coin Collection** - Collect coins as you run
- 🚀 **Power-ups** - Jetpack, Coin Magnet, and Score Multiplier
- 👮 **Chaser System** - Inspector chases you throughout the game
- 🎯 **High Score Tracking** - Compete with yourself to beat your high score
- ⚙️ **Settings** - Customize controls, music, and sound effects
- 📱 **Responsive Design** - Works on desktop and mobile devices

## Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```

3. **Open in Browser**
   - The game will automatically open at `http://localhost:3000`

## How to Play

### Controls

**Keyboard (Arrow Keys) - Default:**
- ⬅️ **Left Arrow** - Move to left lane
- ➡️ **Right Arrow** - Move to right lane
- ⬆️ **Up Arrow** - Jump
- ⬇️ **Down Arrow** - Slide

**Alternative (WASD):**
- **A** - Move left
- **D** - Move right
- **W** - Jump
- **S** - Slide

### Gameplay

- **Objective:** Run as far as you can while avoiding obstacles
- **Scoring:** Distance traveled + coins collected = your score
- **Obstacles:** Jump over or slide under barriers
- **Coins:** Collect golden coins for extra points
- **Power-ups:** 
  - 🚀 **Jetpack** - Fly above obstacles and auto-collect coins
  - 🧲 **Magnet** - Auto-attract nearby coins
  - **2X** - Double your score multiplier
- **Chaser:** The inspector is always behind you - don't let them catch you!

## Game Components

### Main Components

- **App.js** - Main application component managing game state
- **MainMenu.js** - Start screen with play, characters, and settings options
- **CharacterMenu.js** - Character selection screen
- **SettingsMenu.js** - Game settings (volume, controls)
- **GameCanvas.js** - Main game rendering and logic using HTML5 Canvas
- **HUD.js** - In-game heads-up display showing score, coins, and distance
- **PauseMenu.js** - Pause screen overlay
- **GameOverMenu.js** - Game over screen with final statistics

### Game Features

1. **Dynamic Difficulty** - Game speed increases as you progress
2. **Procedural Generation** - Obstacles, coins, and power-ups spawn randomly
3. **Smooth Animations** - 60 FPS gameplay with Canvas rendering
4. **Character Customization** - Multiple characters with different visual styles
5. **Persistent High Score** - Saved to browser localStorage

## Project Structure

```
copilot-game/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── CharacterMenu.js/css
│   │   ├── GameCanvas.js/css
│   │   ├── GameOverMenu.js/css
│   │   ├── HUD.js/css
│   │   ├── MainMenu.js/css
│   │   ├── PauseMenu.js/css
│   │   └── SettingsMenu.js/css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## Technologies Used

- **React 18** - UI framework
- **HTML5 Canvas** - Game rendering
- **CSS3** - Styling and animations
- **localStorage** - High score persistence

## Future Enhancements

- 🎵 Background music and sound effects
- 🏆 Daily missions and achievements
- 🌍 Multiple themed environments (different cities)
- 🛹 Hoverboard system
- 👥 Multiplayer leaderboards
- 📦 More power-ups and obstacles
- 🎨 More character skins and customizations

## Credits

Inspired by the original Subway Surfers game by SYBO Games and Kiloo.

## License

This is a fan-made educational project. All rights to the Subway Surfers concept belong to their respective owners.

---

**Enjoy the game! 🎮🏃‍♂️**
