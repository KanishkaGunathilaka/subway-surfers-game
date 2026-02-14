import React, { useEffect, useRef } from 'react';
import './GameCanvas.css';

const GameCanvas = ({ isPlaying, selectedCharacter, settings, onGameOver, onStatsUpdate, onPowerupChange }) => {
  const canvasRef = useRef(null);
  const gameRef = useRef(null);
  const animationRef = useRef(null);
  const isPlayingRef = useRef(isPlaying);
  const settingsRef = useRef(settings);

  // Update refs whenever props change
  useEffect(() => {
    isPlayingRef.current = isPlaying;
    settingsRef.current = settings;
    // Focus canvas when game starts
    if (isPlaying && canvasRef.current) {
      canvasRef.current.focus();
    }
  }, [isPlaying, settings]);

  // Initialize game only once
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = 800;
    canvas.height = 600;

    // Load images
    const playerImage = new Image();
    playerImage.src = require('../assets/main_car.png');
    
    const obstacleImages = [
      require('../assets/car2.png'),
      require('../assets/car3.png'),
      require('../assets/car4.png'),
      require('../assets/car5.png')
    ].map(src => {
      const img = new Image();
      img.src = src;
      return img;
    });

    // Character colors based on selection (kept for backwards compatibility)
    const characterColors = ['#FF1493', '#00BFFF', '#32CD32', '#FF6347'];

    // Game state
    const game = {
      player: {
        x: 400,
        y: 450,
        width: 80,
        height: 84,
        lane: 1, // 0: left, 1: center, 2: right
        isJumping: false,
        isSliding: false,
        jumpVelocity: 0,
        color: characterColors[selectedCharacter],
        image: playerImage
      },
      obstacles: [],
      coins: [],
      powerups: [],
      score: 0,
      coinsCollected: 0,
      distance: 0,
      speed: 5,
      gameOver: false,
      isPaused: false,
      activePowerup: null,
      powerupTimer: 0,
      obstacleTimer: 0,
      coinTimer: 0,
      powerupSpawnTimer: 0
    };

    gameRef.current = game;

    const lanes = [250, 400, 550];
    const JUMP_POWER = -15;
    const GRAVITY = 0.8;
    const GROUND_Y = 450;

    // Handle keyboard input
    const handleKeyDown = (e) => {
      const game = gameRef.current;
      if (!game || !isPlayingRef.current || game.gameOver) return;

      // Handle pause/resume with spacebar
      if (e.code === 'Space') {
        game.isPaused = !game.isPaused;
        e.preventDefault();
        return;
      }

      // Skip other controls if paused
      if (game.isPaused) return;

      const controls = settingsRef.current.controlType === 'wasd' 
        ? { left: 'a', right: 'd', up: 'w', down: 's' }
        : { left: 'ArrowLeft', right: 'ArrowRight', up: 'ArrowUp', down: 'ArrowDown' };

      if (e.key === controls.left && game.player.lane > 0) {
        game.player.lane--;
        e.preventDefault();
      } else if (e.key === controls.right && game.player.lane < 2) {
        game.player.lane++;
        e.preventDefault();
      } else if (e.key === controls.up && !game.player.isJumping) {
        game.player.isJumping = true;
        game.player.jumpVelocity = JUMP_POWER;
        e.preventDefault();
      } else if (e.key === controls.down && !game.player.isSliding) {
        game.player.isSliding = true;
        setTimeout(() => {
          if (game) game.player.isSliding = false;
        }, 500);
        e.preventDefault();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    // Spawn obstacle
    const spawnObstacle = () => {
      const lane = Math.floor(Math.random() * 3);
      game.obstacles.push({
        x: lanes[lane],
        y: -50,
        width: 80,
        height: 84,
        lane: lane,
        image: obstacleImages[Math.floor(Math.random() * obstacleImages.length)]
      });
    };

    // Spawn coin
    const spawnCoin = () => {
      const lane = Math.floor(Math.random() * 3);
      game.coins.push({
        x: lanes[lane],
        y: -30 - Math.random() * 200,
        width: 25,
        height: 25,
        lane: lane,
        rotation: 0
      });
    };

    // Spawn powerup
    const spawnPowerup = () => {
      const lane = Math.floor(Math.random() * 3);
      const types = ['jetpack', 'magnet', 'multiplier'];
      const type = types[Math.floor(Math.random() * types.length)];
      game.powerups.push({
        x: lanes[lane],
        y: -50,
        width: 35,
        height: 35,
        lane: lane,
        type: type
      });
    };

    // Collision detection
    const checkCollision = (obj1, obj2) => {
      return obj1.x < obj2.x + obj2.width &&
             obj1.x + obj1.width > obj2.x &&
             obj1.y < obj2.y + obj2.height &&
             obj1.y + obj1.height > obj2.y;
    };

    // Draw player
    const drawPlayer = () => {
      const p = game.player;
      if (p.image && p.image.complete) {
        if (p.isSliding) {
          ctx.drawImage(p.image, p.x - 40, p.y + 30, p.width, p.height / 2);
        } else {
          ctx.drawImage(p.image, p.x - 40, p.y, p.width, p.height);
        }
      }
    };

    // Draw obstacles
    const drawObstacles = () => {
      game.obstacles.forEach(obs => {
        if (obs.image && obs.image.complete) {
          ctx.drawImage(obs.image, obs.x - 40, obs.y, obs.width, obs.height);
        }
      });
    };

    // Draw coins
    const drawCoins = () => {
      game.coins.forEach(coin => {
        coin.rotation += 0.1;
        ctx.save();
        ctx.translate(coin.x, coin.y);
        ctx.rotate(coin.rotation);
        ctx.fillStyle = '#FFD700';
        ctx.beginPath();
        ctx.arc(0, 0, coin.width / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFA500';
        ctx.beginPath();
        ctx.arc(0, 0, coin.width / 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    };

    // Draw powerups
    const drawPowerups = () => {
      game.powerups.forEach(powerup => {
        ctx.fillStyle = '#FFD700';
        ctx.fillRect(powerup.x - 17, powerup.y, powerup.width, powerup.height);
        ctx.fillStyle = '#000';
        ctx.font = '20px Arial';
        const icons = { jetpack: '🚀', magnet: '🧲', multiplier: '2X' };
        ctx.fillText(icons[powerup.type], powerup.x - 15, powerup.y + 25);
      });
    };

    // Draw background
    const drawBackground = () => {
      // Sky gradient
      const gradient = ctx.createLinearGradient(0, 0, 0, 600);
      gradient.addColorStop(0, '#87CEEB');
      gradient.addColorStop(1, '#E0F6FF');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 800, 600);

      // Train tracks (lanes)
      ctx.strokeStyle = '#333';
      ctx.lineWidth = 3;
      lanes.forEach(lane => {
        ctx.beginPath();
        ctx.moveTo(lane - 30, 0);
        ctx.lineTo(lane - 30, 600);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(lane + 30, 0);
        ctx.lineTo(lane + 30, 600);
        ctx.stroke();
      });

      // Railway ties
      for (let i = 0; i < 12; i++) {
        const y = (i * 60 + (game.distance * 2) % 60);
        ctx.fillStyle = '#654321';
        ctx.fillRect(200, y, 400, 10);
      }

      // Buildings in background
      ctx.fillStyle = 'rgba(100, 100, 100, 0.3)';
      ctx.fillRect(50, 100, 100, 400);
      ctx.fillRect(650, 150, 100, 350);
    };

    // Draw pause overlay
    const drawPauseOverlay = () => {
      if (game.isPaused) {
        // Semi-transparent overlay
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(0, 0, 800, 600);
        
        // PAUSED text
        ctx.fillStyle = '#FFF';
        ctx.font = 'bold 60px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('PAUSED', 400, 250);
        
        // Resume instruction
        ctx.font = '24px Arial';
        ctx.fillText('Press SPACE to Resume', 400, 320);
      }
    };

    // Game loop
    const gameLoop = () => {
      if (!isPlayingRef.current) {
        animationRef.current = requestAnimationFrame(gameLoop);
        return;
      }

      const game = gameRef.current;

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw background
      drawBackground();

      // Skip game updates if paused
      if (!game.isPaused) {
        // Update player position
        game.player.x = lanes[game.player.lane];

        // Handle jumping
        if (game.player.isJumping) {
          game.player.jumpVelocity += GRAVITY;
          game.player.y += game.player.jumpVelocity;

          if (game.player.y >= GROUND_Y) {
            game.player.y = GROUND_Y;
            game.player.isJumping = false;
            game.player.jumpVelocity = 0;
          }
        }

        // Update obstacles
        game.obstacleTimer++;
        if (game.obstacleTimer > 60) {
          spawnObstacle();
          game.obstacleTimer = 0;
        }

        game.obstacles = game.obstacles.filter(obs => {
          obs.y += game.speed;
          
          // Check collision with player
          if (checkCollision(game.player, obs) && !game.player.isJumping) {
            game.gameOver = true;
            onGameOver({
              score: game.score,
              coins: game.coinsCollected,
              distance: Math.floor(game.distance)
            });
            return false;
          }

          return obs.y < 650;
        });

        // Update coins
        game.coinTimer++;
        if (game.coinTimer > 30) {
          spawnCoin();
          game.coinTimer = 0;
        }

        game.coins = game.coins.filter(coin => {
          coin.y += game.speed;

          // Check collision with player
          if (checkCollision(game.player, coin)) {
            game.coinsCollected = (game.coinsCollected || 0) + 1;
            game.score += 10;
            return false;
          }

          return coin.y < 650;
        });

        // Update powerups
        game.powerupSpawnTimer++;
        if (game.powerupSpawnTimer > 300) {
          spawnPowerup();
          game.powerupSpawnTimer = 0;
        }

        game.powerups = game.powerups.filter(powerup => {
          powerup.y += game.speed;

          // Check collision with player
          if (checkCollision(game.player, powerup)) {
            game.activePowerup = powerup.type;
            game.powerupTimer = 300; // 5 seconds at 60fps
            onPowerupChange({ name: powerup.type.toUpperCase(), timeLeft: 5 });
            return false;
          }

          return powerup.y < 650;
        });

        // Update powerup timer
        if (game.powerupTimer > 0) {
          game.powerupTimer--;
          const timeLeft = Math.ceil(game.powerupTimer / 60);
          onPowerupChange({ name: game.activePowerup.toUpperCase(), timeLeft });
          
          if (game.powerupTimer === 0) {
            game.activePowerup = null;
            onPowerupChange(null);
          }
        }

        // Update score and distance
        game.score += 1;
        game.distance += 0.1;
        game.speed = Math.min(5 + game.distance / 500, 12);
      }

      // Draw everything
      drawObstacles();
      drawCoins();
      drawPowerups();
      drawPlayer();

      // Draw pause overlay if paused
      drawPauseOverlay();

      // Update stats
      onStatsUpdate({
        score: game.score,
        coins: game.coinsCollected || 0,
        distance: Math.floor(game.distance)
      });

      // Continue loop
      if (!game.gameOver) {
        animationRef.current = requestAnimationFrame(gameLoop);
      }
    };

    // Start game loop immediately
    animationRef.current = requestAnimationFrame(gameLoop);

    // Cleanup
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCharacter]); // Only re-initialize when character changes

  return <canvas ref={canvasRef} className="game-canvas" tabIndex={0} />;
};

export default GameCanvas;
