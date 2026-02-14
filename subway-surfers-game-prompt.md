# Subway Surfers-Style Game Generation Prompt

Generate a complete, immersive endless runner game environment inspired by Subway Surfers. Create all necessary game assets, animations, audio, and interface elements to replicate the vibrant, energetic experience of the official game.

---

## 1. GAME ENVIRONMENT & THEME

Create a dynamic urban subway/railway environment with the following characteristics:

**Setting:**
- Multiple parallel train tracks with trains passing by at intervals
- Urban subway platforms, tunnels, and above-ground railway sections
- Graffiti-covered walls, colorful buildings, and street art
- Dynamic lighting transitions (day, sunset, night scenes)
- Environmental hazards: oncoming trains, barriers, signs, light posts

**Visual Style:**
- Vibrant, saturated color palette (neon pinks, electric blues, bright yellows, vivid greens)
- Cartoonish, stylized 3D aesthetic with cel-shaded or toon-shader effects
- Graffiti-inspired texture work throughout the environment
- Smooth, polished surfaces mixed with gritty urban details
- Particle effects: dust clouds, sparks, confetti, coins glowing

**Procedural Generation Elements:**
- Seamlessly repeating track sections that vary in layout
- Random obstacle placement patterns
- Environmental variety packs (different cities/themes: New York, Tokyo, Rio, Paris)
- Power-up spawn locations

---

## 2. ANIMATED 3D MODELS

### Character Models (Playable)
Create fully rigged and animated 3D character models with:

**Base Character Specifications:**
- Stylized proportions: slightly oversized heads, expressive features
- Smooth topology optimized for mobile rendering
- Facial expressions: determined, excited, worried, victorious
- Hand-rigged with FK/IK bone structure
- Polygon count: 3,000-8,000 triangles per character

**Animation Set (60fps, looping where applicable):**
- **Running cycle:** Dynamic, energetic sprint with arms pumping
- **Jump:** Launch, air-time, landing with knee bend absorption
- **Roll/Slide:** Quick duck under obstacles, smooth transition
- **Left/Right dodge:** Quick lateral movements with body lean
- **Stumble/Hit:** Impact reaction when colliding with obstacles
- **Grinding:** Balanced pose on hoverboard, slight wobble
- **Jetpack flight:** Arms out, legs dangling, soaring pose
- **Celebration/Idle:** Victory dances, subtle breathing animations
- **Power-up collection:** Quick reach and grab motion

### Environment Models
- **Trains:** Multiple car types, animated wheels, varying colors/graffiti
- **Obstacles:** Barriers, signs, garbage bins, construction elements, barriers
- **Collectibles:** Rotating coins with glow effect, power-up boxes
- **Rails and beams:** For grinding mechanics, metallic materials
- **Platforms:** Varied height platforms, stairs, ramps
- **Background elements:** Buildings, billboards, crowd silhouettes

### Animated Elements
- Moving trains (left-to-right and right-to-left at varying speeds)
- Swinging construction barriers
- Opening and closing gates
- Flickering neon signs
- Birds taking flight
- Waving flags and banners

---

## 3. TEXTURE STYLES & MATERIALS

Apply these texture characteristics across all assets:

**Color Philosophy:**
- Primary palette: Hot pink (#FF1493), electric blue (#00BFFF), lime green (#32CD32), sunset orange (#FF6347)
- High contrast ratios for gameplay clarity
- Gradient overlays on large surfaces
- Cel-shading with pronounced edge highlights

**Texture Types:**

**Urban Graffiti:**
- Spray-painted tags, murals, and street art
- Layered paint effects with drips and splatters
- Bold typography and bubble letters
- Stencil art patterns

**Metallic Surfaces:**
- Brushed aluminum on train cars
- Rusty, worn metal on barriers and signs
- Reflective but stylized (not photorealistic)
- Scratches and dents for character

**Concrete & Asphalt:**
- Stylized, not gritty realistic
- Cracks filled with glowing neon (for sci-fi variants)
- Simple normal maps for surface detail
- Cartoon-style shadows painted in

**UI Elements:**
- Smooth gradients with subtle rainbow shimmer
- Bold outlines (3-5px black borders)
- Drop shadows for depth
- Icon styles: flat design with long-shadow effects

---

## 4. MENU SYSTEM DESIGN

Create a complete UI/UX system with these screens:

### Main Menu (Launch Screen)
**Layout:**
- Animated background: trains passing, coins floating
- Large logo treatment with 3D extrusion effect
- Character preview: selected character performing idle/dance animation
- Prominent "PLAY" button (pulsing, glowing effect)

**Menu Options:**
- 🎮 **PLAY** - Primary large button, centered
- 👤 **CHARACTERS** - Character and skin selection
- 🛹 **HOVERBOARDS** - Vehicle customization
- ⚙️ **SETTINGS** - Game options
- 🏆 **MISSIONS** - Daily challenges and achievements
- 🏪 **SHOP** - In-game store for cosmetics
- 📊 **LEADERBOARDS** - Global/friend rankings

**Visual Effects:**
- Parallax scrolling background layers
- Animated menu transitions (slide, fade, bounce)
- Hover effects: scale up, glow, color shift
- Background music visualizer bars

### Character Selection Screen
**Layout:**
- Horizontal carousel of 3D character models
- Character preview pod: rotating platform with spotlight
- Character name and special ability display
- Stats bars: speed, jump, power (stylized, not gameplay-affecting)
- "SELECT" and "UNLOCK" buttons

**Skins Display:**
- Grid or carousel below main character
- Locked skins shown in silhouette with lock icon
- Price tags (coins or premium currency)
- Preview rotation on hover/tap

### Settings Menu
**Options to Include:**
- Audio: Master, Music, SFX sliders with icon indicators
- Graphics: Quality presets (Low, Medium, High, Ultra)
- Controls: Swipe sensitivity, tilt option toggle
- Notifications: Toggle for daily missions, events
- Language selection with flag icons
- Account: Login, sync progress (cloud icon)

**Design Elements:**
- Clean, organized sections with clear typography
- Toggle switches with satisfying animation
- Slider bars with colorful fill
- "BACK" button with arrow icon

### Pause Screen (In-Game)
- Semi-transparent overlay darkening game view
- Blurred background (motion blur effect)
- Resume button (largest, centered)
- Restart, Settings, Exit options
- Current score and coin display
- Minimal animation to maintain pause feel

### Game Over / Results Screen
**Content:**
- Final score with typewriter/counter animation
- Coins collected this run
- Distance traveled (in meters)
- Missions completed (checkmarks animating in)
- New high score celebration (fireworks, confetti particles)

**Actions:**
- "PLAY AGAIN" (primary button)
- "UPGRADE" (to shop/character screen)
- "SHARE" (score sharing functionality)
- "WATCH AD" for continue option

---

## 5. MUSIC & SOUND DESIGN

### Background Music Composition

**Musical Characteristics:**
Generate or compose tracks with these qualities:

**Genre & Style:**
- Electronic dance music (EDM) with hip-hop influences
- Tempo: 128-140 BPM (upbeat, driving rhythm)
- 4/4 time signature for consistent running feel
- Layered synths, punchy drums, bass drops

**Instrumentation:**
- Synthesizers: Bright leads, pulsing pads, arpeggiated sequences
- Drums: Punchy kick, snappy snare, hi-hats with rolls
- Bass: Sub-bass with rhythmic patterns
- Melodic elements: Catchy hooks, whistles, vocal chops
- Percussion: Hand claps, shakers, electronic blips

**Track Structure:**
- **Intro Theme:** 15-20 seconds, energetic opening for menus
- **Main Game Loops:** 2-3 minute seamless loops that layer in intensity
- **Power-Up Stinger:** 5-second high-energy burst when collecting power-ups
- **Game Over Theme:** 10-second descending melody, slightly melancholic
- **Victory/High Score:** 20-second celebratory fanfare with buildups

**Dynamic Music System:**
- Base layer playing continuously
- Add percussion layers when speed increases
- Tension swells when near-miss with obstacles
- Triumphant melody layer when reaching milestones

### Sound Effects (SFX)

Create crisp, satisfying sound effects for:

**Character Actions:**
- Footstep rhythm (sneaker on concrete)
- Jump whoosh (ascending pitch)
- Land thump (low frequency impact)
- Slide scrape (quick metallic drag)
- Roll soundscape (tumbling, muffled)

**Interactions:**
- Coin collect: Bright "bling" or "cha-ching" (vary pitch per coin)
- Power-up pickup: Futuristic "power-up" sound (ascending arpeggio)
- Obstacle hit: Heavy "boom" with reverberation
- Train pass: Rumble with doppler effect

**UI Sounds:**
- Button press: Satisfying click or "boop"
- Menu navigate: Soft "tick" or "whoosh"
- Purchase confirm: Cash register "cha-ching"
- Mission complete: Celebratory chime cascade

**Ambient Environment:**
- Distant train horns
- City ambience (muffled traffic, voices)
- Wind rushing past (increases with speed)
- Occasional graffiti spray can rattle

---

## 6. CHASER CHARACTER (INSPECTOR & DOG)

Create an imposing antagonist that pursues the player:

### Inspector Character Design

**Visual Appearance:**
- Stocky, authoritative figure in uniform (cap, badge, epaulettes)
- Mustached, stern expression, furrowed brow
- Slightly exaggerated proportions: broad shoulders, sturdy build
- Uniform colors: Navy blue, gold accents, polished buttons
- Carries: Flashlight or baton (optional)

**Animations:**
- **Running:** Determined sprint, arms pumping aggressively, slightly slower than player
- **Rage buildup:** Face reddening, steam from ears (cartoonish)
- **Nearly caught:** Lunging reach animation
- **Frustrated:** Fist shake when player escapes, shoe stomp
- **Climbing:** Scrambling over obstacles the player dodged

**Behavioral AI:**
- Spawns behind player at start, X meters back
- Gradually closes distance if player makes mistakes
- Maintains pressure: always visible in peripheral vision or catching up
- Cannot be outrun permanently (rubber-band AI)
- If player stumbles: rapid burst speed to catch up
- Phases through some obstacles player must dodge

### Dog Character (Inspector's Partner)

**Visual Appearance:**
- Fierce yet cartoonish guard dog (Doberman or German Shepherd style)
- Exaggerated features: big teeth, alert ears, intense eyes
- Collar with badge/tag
- Running on all fours, tongue out during sprint

**Animations:**
- Four-legged sprint cycle (galloping)
- Barking animation (head lunge forward)
- Jumping over obstacles
- Skidding to turn corners
- Sniffing/tracking pose at game start

**Behavioral Mechanics:**
- Accompanies inspector, sometimes takes lead
- Barks to signal danger/proximity
- More agile, can take shortcuts
- Creates urgency through aggressive posture

**Distance Mechanics:**
- Safe zone: Chaser far behind (relaxed music)
- Warning zone: Getting closer (music intensifies, screen edge vignette)
- Danger zone: About to catch (screen shake, heartbeat sound)
- Caught: Contact triggers game over sequence

**Catch Animation:**
- Inspector grabs player by shoulder/collar
- Screen zoom-in on inspector's triumphant expression
- Player's defeated posture
- Transition to game over screen with whistle blow

---

## 7. CHARACTER SKINS & CUSTOMIZATION

Create diverse, unlockable skins to enhance personalization:

### Skin Categories & Examples

#### Default/Starter Characters (3-5)
- **Jake:** Classic street kid, red hoodie, blue jeans, white sneakers
- **Tricky:** Female skater, pink hair, crop top, shorts, knee pads
- **Fresh:** Cool kid, backwards cap, oversized jacket, gold chain
- **Spike:** Punk rocker, mohawk, leather jacket, ripped jeans
- **Yutani:** Tech-savvy, futuristic visor, neon-trimmed outfit

#### Themed Collections

**Holiday Skins:**
- Winter: Santa outfit, elf costume, snowman hoodie
- Halloween: Vampire, zombie, witch, mummy wrappings
- Summer: Beach outfit, swimming gear, tropical shirt
- Lunar New Year: Traditional costume, dragon motif

**Cultural/Regional:**
- Ninja (Japanese): Black gi, mask, shinobi gear
- Capoeira Dancer (Brazilian): White clothing, colorful ribbons
- Mariachi (Mexican): Traditional suit, sombrero
- B-Boy (Hip Hop): Track suit, chunky sneakers, boombox accessory

**Occupation/Role:**
- Firefighter: Helmet, reflective gear, hose accessory
- Astronaut: Space suit, bubble helmet, NASA patches
- Pirate: Tricorn hat, eye patch, torn vest
- Superhero: Cape, mask, emblem chest piece
- Zombie: Tattered clothes, greenish skin, exposed bones (cartoonish)

**Fantasy/Sci-Fi:**
- Robot: Metallic body, glowing joints, antenna
- Alien: Green skin, antennae, UFO motif
- Knight: Armor, helmet, shield emblem
- Wizard: Robes, pointy hat, magical staff
- Cyborg: Half-human, half-machine aesthetic

**Animal Costumes:**
- Tiger onesie: Stripes, hood with ears and face
- Dragon suit: Scales, tail, wings
- Shark hoodie: Fin, teeth pattern
- Unicorn: Horn, rainbow mane, pastel colors

### Skin Rarity System
- **Common:** Slight color variations, basic accessories
- **Rare:** Unique outfits, special textures
- **Epic:** Animated elements (glowing parts, flowing capes)
- **Legendary:** Full particle effects, unique animations, special trail effects

### Visual Customization Elements
- **Each skin should include:**
  - Unique outfit/texture
  - Custom color palette
  - Special accessory or prop
  - Modified animations (where appropriate)
  - Unique trail effect when running (sparkles, fire, electricity)
  - Hoverboard skin match (coordinated aesthetic)

### Unlock Mechanisms (for reference)
- Purchase with coins (earned in-game)
- Premium currency (optional)
- Mission completion rewards
- Limited-time events
- Achievement unlocks (e.g., "Run 100km total")

---

## 8. HOVERBOARD DESIGNS

In addition to character skins, create collectible hoverboards:

**Design Variety:**
- Classic skateboard shapes with futuristic hover tech
- Themed designs matching character skin collections
- Neon underglow effects, LED strips
- Particle trails (flames, sparkles, electricity, clouds)
- Special animations when grinding rails

**Hoverboard Examples:**
- **Starter Board:** Simple, red with flames
- **Neon Rider:** Tron-style with glowing blue lines
- **Dragon Spirit:** Chinese dragon artwork, smoke trail
- **Starboard:** Space theme, star particles
- **Lowrider:** Hydraulic bounce effect, gold rims

**Functionality:**
- Acts as one-time crash protection
- Speed boost on activation
- Enhanced grinding ability
- Visual flair during gameplay

---

## 9. POWER-UPS & COLLECTIBLES

### Power-Up Types

**Jetpack:**
- Visual: Rocket pack strapped to character's back
- Effect: Fly above obstacles, auto-collect coins
- Duration: 10-15 seconds
- Animation: Character in flight pose, rocket flames
- Sound: Jet engine roar, wind rushing
- Trail: Flame/smoke particles

**Coin Magnet:**
- Visual: Magnetic horseshoe icon circling character
- Effect: Auto-attract nearby coins
- Duration: 20-30 seconds
- Visual feedback: Coins arc toward player with trails
- Sound: Magnetic "woom" sound, coins jingling

**2x Multiplier:**
- Visual: "2X" icon above character, golden glow aura
- Effect: Double score for duration
- Duration: 20-30 seconds
- Visual: Screen edges golden tint, sparkles

**Super Sneakers/Jump Boost:**
- Visual: Glowing sneakers, spring-like effects
- Effect: Higher, longer jumps
- Duration: 20-30 seconds
- Animation: Extra bouncy landings, floaty air-time

**Pogo Stick:**
- Visual: Character riding pogo stick
- Effect: Continuous bouncing, avoid ground obstacles
- Duration: Until crash or end of pogo section
- Animation: Rhythmic bouncing, spring compression

### Collectible Coins
- **Standard coins:** Golden, rotating, glow effect
- **Coin lines:** Guide player through safe paths
- **Coin clusters:** Bonus collection zones
- **Special tokens:** Mystery boxes (random reward)

---

## 10. GAMEPLAY MECHANICS SUMMARY

Ensure the generated content supports these core mechanics:

**Movement:**
- Three lanes (left, center, right)
- Swipe left/right to change lanes
- Swipe up to jump
- Swipe down to roll/slide
- Tilt device for subtle lane adjustment (optional)

**Progression:**
- Gradually increasing speed
- Score based on distance traveled
- Multiplier system for combos/near-misses
- Mission objectives (collect X coins, jump X times, etc.)

**Obstacles:**
- Static barriers in lanes
- Moving trains across lanes
- Overhead barriers requiring slide
- Gaps requiring jump
- High barriers requiring jetpack or super jump

**Victory Condition:**
- Endless runner (no "win", only high scores)
- Session ends when caught or crashed
- Missions provide goals within runs

---

## 11. VISUAL EFFECTS & POLISH

Add these effects for premium feel:

**Particle Systems:**
- Dust clouds on landing
- Coin sparkles on collection
- Speed lines when moving fast
- Impact sparks on collisions
- Confetti on milestone achievements

**Screen Effects:**
- Motion blur at high speeds
- Chromatic aberration for impact
- Screen shake on near-misses
- Vignette when chaser approaches
- Slow-motion for close calls (bullet-time moment)

**Lighting:**
- Dynamic directional light (sun position changes)
- Point lights on neon signs
- Volumetric fog in tunnels
- Rim lighting on character for silhouette clarity
- Color grading per environment theme

**Camera:**
- Third-person follow cam, slightly elevated
- Smooth lerp following player movement
- FOV increase with speed
- Camera shake on impacts
- Tilt on sharp turns

---

## 12. TECHNICAL SPECIFICATIONS

**Performance Targets:**
- 60 FPS on target platforms
- Mobile-optimized: 30-60 FPS depending on device
- Quick load times (under 5 seconds to gameplay)
- Smooth frame-pacing, no stutters

**Art Asset Guidelines:**
- Texture resolutions: 512x512 to 2048x2048
- Atlas packing for UI elements
- LOD (Level of Detail) models for distant objects
- Compressed audio (OGG or AAC, 128-256kbps)
- Modular environment pieces for easy recombination

**Platform Considerations:**
- Touch controls for mobile (swipe gestures)
- Keyboard/controller support for PC
- Scalable graphics settings
- Cloud save integration

---

## FINAL DELIVERABLE CHECKLIST

Ensure the following are generated:

### 3D Models & Animations:
- [ ] 5+ fully rigged and animated playable characters
- [ ] Complete animation set for each character (12+ animations)
- [ ] Inspector and dog chaser models with animations
- [ ] Environment assets (trains, obstacles, platforms, decorations)
- [ ] 20+ character skins with variants
- [ ] 10+ hoverboard designs with particle effects

### Textures & Materials:
- [ ] Vibrant, graffiti-inspired textures
- [ ] Material sets for metal, concrete, glass, fabric
- [ ] UI element textures with outlined style
- [ ] Particle textures (smoke, sparks, sparkles)

### User Interface:
- [ ] Main menu with animated background
- [ ] Character selection carousel interface
- [ ] Settings menu with all options
- [ ] Pause screen overlay
- [ ] Game over/results screen with score display
- [ ] HUD elements (score, coins, distance, power-up timers)

### Audio Assets:
- [ ] 3-5 background music tracks (EDM style, 2-3 min loops)
- [ ] Menu theme music (15-20 sec)
- [ ] 20+ sound effects (character actions, collisions, UI)
- [ ] Ambient sound layers
- [ ] Power-up jingles and stingers

### Gameplay Elements:
- [ ] Power-up models and effects (jetpack, magnet, multiplier, sneakers)
- [ ] Collectible coin models with animations
- [ ] Particle systems for all effects
- [ ] Camera setup and movement profiles
- [ ] Lighting configurations for different times of day

---

## TONE & STYLE REFERENCE

**Capture this feeling:**
- **Energetic & Exciting:** Constant forward momentum, adrenaline rush
- **Colorful & Vibrant:** Eye-catching visuals, joyful color explosions
- **Urban & Street-Smart:** Graffiti culture, street sports, youth appeal
- **Accessible & Fun:** Easy to understand, difficult to master
- **Personality-Driven:** Characters with attitude, swagger, and charm

**Avoid:**
- Realistic, gritty visuals (keep it cartoonish and fun)
- Dark, muted color palettes
- Overly complex interfaces
- Slow, methodical pacing
- Generic, bland character designs

---

## EXAMPLE USAGE SCENARIO

When generating content, imagine:
"A young player launches the game and sees a vibrant main menu with their character dancing confidently on a graffiti-covered subway platform. Upbeat EDM music with catchy synth melodies pumps through the speakers. They select their character—a new robot skin with glowing blue circuits—and tap 'PLAY.'

The game begins: their character sprints forward along three parallel train tracks. Colorful coins line the path, obstacles appear in rhythmic patterns. The character jumps, rolls, dodges left and right with smooth, responsive animations. Behind them, the inspector and dog chase relentlessly, visible in the distance but always approaching.

The character collects a jetpack—whoosh!—rockets fire, and they soar above the tracks, coins auto-collecting with satisfying 'bling' sounds. The music intensifies with added percussion. Speed increases, the environment blurs slightly, and neon signs whiz past.

A near-miss with a barrier triggers a brief slow-motion effect—the player's heart races. They recover, slide under an overhead obstacle, and land smoothly. The chase continues, the inspector gaining ground. Eventually, a collision—the game over screen appears with their final score animating upward, confetti falling, and the option to try again immediately."

This complete experience is what all generated assets should support.

---

**END OF PROMPT**

Generate all assets, animations, audio, and interface elements as described to create a complete, polished, and immersive Subway Surfers-style gaming experience.
