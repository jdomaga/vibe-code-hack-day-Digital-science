# Bird Kingdom - Ecological Memory Game

A 2D single-player bird-themed card matching memory game with resource management mechanics, built with Phaser.js for browser play.

## Project Structure

```
ds-hack-day-1/
├── index.html              # Main HTML file - Game titled "Bird Kingdom"
├── package.json            # Project configuration and dev scripts
├── src/
│   ├── game.js            # Main game configuration (Phaser setup)
│   ├── scenes/
│   │   └── GameScene.js   # Main game scene with food management
│   ├── components/        # Modular game components
│   │   ├── GameUnit.js    # Bird species with ecological traits
│   │   ├── Card.js        # Individual card logic and bird image display
│   │   ├── CardGrid.js    # Grid management and layout
│   │   ├── GameAnimations.js # Win animations system
│   │   └── UIManager.js   # UI elements and messages
├── assets/
│   └── images/            # Bird images and background assets
│       ├── background.png # Nature background image
│       ├── californiaQuail.png
│       ├── blujay.png
│       ├── hummingbird.png
│       ├── victoriaCrownedPigeon.png
│       ├── turkey.png
│       ├── penguin.png
│       ├── robin.png
│       └── budgie.png
├── prompts.md             # AI collaboration prompts
└── CardMatchingProjectOverview.md  # Original project overview
```

## Quick Start

1. **Local server** (recommended): Run `npm start` and visit `http://localhost:8080`
2. **Alternative**: Run `npm run python` and visit `http://localhost:8000`
3. **Direct**: Simply open `index.html` in your web browser (may have CORS issues with images)

> **Note**: A local server is required for proper image loading due to CORS restrictions.

## Current Features

### Core Gameplay

- ✅ Bird-themed card matching with 8 unique species
- ✅ Beautiful bird images on cards with fallback to text
- ✅ Nature background scenery
- ✅ Card spacing with visible gaps for better UX
- ✅ Match detection and visual feedback

### Food Management System

- ✅ **Resource Management**: Players start with 100 food and 100 storage capacity
- ✅ **Card Flip Cost**: Each card flip costs 10 food (prevents unlimited attempts)
- ✅ **Match Rewards**: Matching birds provides food and storage bonuses based on ecological traits
- ✅ **Strategic Gameplay**: Players must balance food spending with resource gains
- ✅ **Real-time UI**: Food counter and storage capacity displayed with live updates

### Game Systems

- ✅ Win condition detection and celebration animations
- ✅ Multiple win animation types (scatter, spiral, bounce, slide)
- ✅ New Game button with full restart functionality
- ✅ Modular component architecture
- ✅ Grid layout with configurable difficulty

## Game Rules

### Basic Gameplay

- Click cards to flip them and reveal birds (costs 10 food per flip)
- Find matching pairs of the same bird species
- Match birds to gain food and increase storage capacity
- Game is won when all pairs are matched

### Food Management

- **Starting Resources**: 100 food, 100 storage capacity
- **Card Flip Cost**: 10 food per card flip
- **Match Rewards**:
  - **Food Gain**: Based on bird's foraging ability (varies by species)
  - **Storage Increase**: Based on bird's storage capacity (permanent upgrade)
- **Strategy**: Balance exploration costs with rewards to sustain progress

### Bird Species & Traits

Each bird has unique ecological characteristics that affect rewards:

| Bird Species          | Eggs | Hunger | Foraging | Storage | Strategy                          |
| --------------------- | ---- | ------ | -------- | ------- | --------------------------------- |
| California Quail      | 12   | 45     | 75       | 60      | Balanced all-around bird          |
| Bluejay               | 8    | 35     | 95       | 40      | High foraging, great for food     |
| Hummingbird           | 2    | 85     | 110      | 15      | Maximum foraging, minimal storage |
| Victoria Crown Pigeon | 18   | 25     | 70       | 85      | Great for storage building        |
| Turkey                | 15   | 40     | 50       | 95      | Best storage capacity             |
| Penguin               | 10   | 20     | 60       | 90      | Excellent efficiency              |
| Robin                 | 14   | 50     | 80       | 45      | Good food generation              |
| Budgie                | 10   | 55     | 65       | 35      | Social learning bonus             |

### Difficulty Levels

- **Easy**: 3×4 grid (12 cards, 6 pairs)
- **Medium**: 5×5 grid (25 cards, 12 pairs)
- **Hard**: 5×8 grid (40 cards, 20 pairs)

## Development

The game uses Phaser.js 3.70.0 loaded via CDN. All game logic is in vanilla JavaScript with ES6 classes.

### Key Files

- `src/game.js`: Main game initialization and Phaser configuration
- `src/scenes/GameScene.js`: Main game scene with food management system
- `src/components/GameUnit.js`: Bird species definitions with ecological traits
- `src/components/Card.js`: Individual card component with bird image display
- `src/components/CardGrid.js`: Grid layout and management system
- `src/components/GameAnimations.js`: Win animation systems
- `src/components/UIManager.js`: UI elements, buttons, and messages
- `index.html`: HTML structure and script loading

### Component Architecture

#### **GameUnit.js** - Bird Species System

- Base `GameUnit` class with ecological traits (eggs, hunger, foraging, storage)
- 8 specialized bird classes with unique characteristics
- Methods: `getDisplayName()`, `getImageKey()`, `getStats()`, `calculateForagingSuccess()`
- Special abilities (e.g., Budgie's social learning bonus)

#### **Card.js** - Card Display & Interaction

- Handles individual card logic, states, and interactions
- Bird image loading with fallback to text display
- Methods: `flip()`, `setMatched()`, `onClick()`, animation helpers
- Error handling for missing image assets

#### **CardGrid.js** - Grid Management

- Manages grid layout, card creation, and grid-level operations
- Bird unit instantiation and shuffling
- Methods: `createGrid()`, `animateGridEntrance()`, `isGridComplete()`
- Configurable spacing and positioning

#### **GameScene.js** - Core Game Logic

- Main game orchestrator with food management system
- Methods: `spendFood()`, `gainFood()`, `increaseStorage()`, `canAffordFlip()`
- Match detection with ecological reward calculation
- UI management for food/storage displays

#### **GameAnimations.js** - Visual Effects

- Multiple win animation systems (scatter, spiral, bounce, slide, wave, explosion)
- Methods: `animateCardsForWin()`, `getRandomAnimation()`
- Easily extensible for new animation types

#### **UIManager.js** - User Interface

- All UI elements: buttons, messages, headers, food displays
- Methods: `showWinMessage()`, `createNewGameButton()`, `createMessage()`
- Centralized UI state management

## Next Steps

- [ ] Add difficulty selection menu
- [ ] Add sound effects (bird calls, match sounds)
- [ ] Add card flip animations
- [ ] Implement win condition variations (time trials, minimum food challenges)
- [ ] Add more bird species and ecological behaviors
- [ ] Create seasonal migration events
- [ ] Add bird encyclopedia/collection tracker
- [ ] Implement achievements system

## Technical Notes

### Server Requirements

The game requires a local HTTP server for proper image loading due to browser CORS restrictions. The included npm scripts handle this automatically.

### Asset Management

- Bird images are loaded dynamically with error handling
- Fallback text display ensures game playability even with missing assets
- Background image scales automatically to fit different screen sizes

### Food Management Algorithm

```javascript
// Card flip cost
currentFood -= 10;

// Match rewards (per bird species)
foodGain = bird.foraging; // 15-110 range
storageIncrease = bird.storage; // 15-95 range
```

### AI Collaboration

See `prompts.md` for structured prompts when working with AI assistants on this project.

## Recent Updates

- **Complete Bird Theme Transformation**: Converted from fantasy medieval theme to realistic bird species
- **Image Asset Integration**: Added 8 bird species images with proper scaling and error handling
- **Food Management System**: Implemented resource-based gameplay with card flip costs and match rewards
- **Ecological Traits**: Each bird species has unique characteristics affecting gameplay strategy
- **Background Enhancement**: Added nature scenery background for immersive experience
- **UI Improvements**: Enhanced spacing, added food/storage displays, improved visual feedback
