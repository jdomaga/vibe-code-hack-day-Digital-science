# Card Matching Memory Game

A 2D single-player card matching memory game built with Phaser.js for browser play.

## Project Structure

```
ds-hack-day-1/
├── index.html              # Main HTML file
├── package.json            # Project configuration
├── src/
│   ├── game.js            # Main game configuration
│   ├── scenes/
│   │   ├── GameScene.js   # Original monolithic scene (legacy)
│   │   └── GameScene_New.js # Refactored modular scene
│   ├── components/        # Reusable game components
│   │   ├── Card.js        # Individual card logic and states
│   │   ├── CardGrid.js    # Grid management and layout
│   │   ├── GameAnimations.js # Win animations system
│   │   └── UIManager.js   # UI elements and messages
│   └── objects/           # Future game objects
├── assets/
│   └── images/            # Game assets (sprites, textures)
├── prompts.md             # AI collaboration prompts
└── CardMatchingProjectOverview.md  # Project overview
```

## Quick Start

1. **Open in browser**: Simply open `index.html` in your web browser
2. **Local server** (recommended): Run `npm run start` or `python3 -m http.server 8000` and visit `http://localhost:8000`

## Current Features

- ✅ Basic Phaser.js setup and configuration
- ✅ Responsive game canvas with styling
- ✅ Card grid generation based on difficulty
- ✅ Fantasy-themed card matching with medieval units
- ✅ Two-card selection limit with match detection
- ✅ Matched cards turn green and stay revealed
- ✅ Win condition detection and animations
- ✅ Multiple win animation types (scatter, spiral, bounce, slide)
- ✅ New Game button with full restart functionality
- ✅ Modular component architecture
- ✅ 8 different fantasy units for matching

## Next Steps

- [ ] Add difficulty selection menu
- [ ] Improve card graphics and animations
- [ ] Add sound effects
- [ ] Add score/time tracking
- [ ] Add more animation types
- [ ] Add card flip animations

## Game Rules

- Click cards to flip them over
- Find matching pairs of fantasy units
- Game is won when all pairs are matched
- Fantasy units include: Dragon Knight, Elven Archer, Dwarven Ironbreaker, War Wizard, Orc Berserker, Pegasus Rider, Troll Siege Engine, Undead Necromancer
- Different difficulties change the grid size:
  - Easy: 2×3 (6 cards, 3 pairs)
  - Medium: 3×4 (12 cards, 6 pairs)
  - Hard: 4×5 (20 cards, 10 pairs)## Development

The game uses Phaser.js 3.70.0 loaded via CDN. All game logic is in vanilla JavaScript with ES6 classes.

### Key Files

- `src/game.js`: Main game initialization and configuration
- `src/scenes/GameScene.js`: modular game scene
- `src/components/Card.js`: Individual card component with states and animations
- `src/components/CardGrid.js`: Grid layout and management system
- `src/components/GameAnimations.js`: All win animation systems
- `src/components/UIManager.js`: UI elements, buttons, and messages
- `index.html`: HTML structure and script loading

### Component Architecture

The game has been refactored into a modular component system:

#### **Card.js**

- Handles individual card logic, states, and interactions
- Methods: `flip()`, `setMatched()`, `animateTo()`, `onClick()`
- Self-contained with its own visual elements and state management

#### **CardGrid.js**

- Manages grid layout, card creation, and grid-level operations
- Methods: `createGrid()`, `animateGridEntrance()`, `isGridComplete()`
- Handles shuffling, positioning, and grid-wide utilities

#### **GameAnimations.js**

- Contains all win animation systems (scatter, spiral, bounce, slide, wave, explosion)
- Methods: `animateCardsForWin()`, `getRandomAnimation()`
- Easily extensible for new animation types

#### **UIManager.js**

- Handles all UI elements: buttons, messages, headers
- Methods: `showWinMessage()`, `createNewGameButton()`, `createMessage()`
- Centralized UI state management

### AI Collaboration

See `prompts.md` for structured prompts when working with AI assistants on this project.
