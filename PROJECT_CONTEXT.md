# Bird Kingdom - Project Context & Development Guide

This document provides comprehensive context for development work on the Bird Kingdom ecological memory game.

## Project Overview

**Name**: Bird Kingdom  
**Type**: Browser-based 2D ecological memory game  
**Framework**: Phaser.js 3.70.0  
**Theme**: Bird species with realistic ecological traits  
**Core Mechanic**: Resource management through food/storage system

## Current State Summary

### ✅ Completed Features

- **Bird Theme System**: 8 unique bird species with ecological traits (eggs, hunger, foraging, storage)
- **Food Management**: Resource-based gameplay with card flip costs (10 food) and match rewards
- **Visual Assets**: Bird images with background scenery, proper scaling, and error handling
- **Modular Architecture**: Clean component separation (GameUnit, Card, CardGrid, GameAnimations, UIManager)
- **Game Loop**: Complete card matching with win conditions and celebration animations
- **UI System**: Food/storage displays, match tracking, new game functionality
- **Server Setup**: HTTP server configuration for local development with CORS handling

### 🔄 Active Systems

- **Resource Economy**: Players manage food (100 start) and storage capacity (100 start)
- **Strategic Gameplay**: Different birds provide different foraging/storage benefits
- **Visual Feedback**: Real-time UI updates, card spacing, match highlighting

## Technical Architecture

### Component Structure

```
GameScene (Orchestrator)
├── CardGrid (Grid Management)
│   └── Card[] (Individual Cards)
│       └── GameUnit (Bird Species)
├── GameAnimations (Visual Effects)
├── UIManager (Interface Elements)
└── Food Management System
```

### Key Classes & Responsibilities

#### GameScene.js

- **Purpose**: Main game orchestrator and state manager
- **Food Management**: `spendFood()`, `gainFood()`, `increaseStorage()`, `canAffordFlip()`
- **Game Flow**: Card click handling, match detection, win conditions
- **UI Integration**: Food displays, match tracking, background rendering

#### GameUnit.js (Bird Species System)

- **Base Class**: `GameUnit` with ecological traits (eggs, hunger, foraging, storage)
- **8 Species**: CaliforniaQuail, Bluejay, Hummingbird, VictoriaCrownPigeon, Turkey, Penguin, Robin, Budgie
- **Special Abilities**: Budgie has social learning bonus (+15% foraging success)
- **Methods**: `getDisplayName()`, `getImageKey()`, `getStats()`, `calculateForagingSuccess()`

#### Card.js (Individual Card Logic)

- **State Management**: `isFlipped`, `isMatched`, `isClickable`
- **Visual Handling**: Bird image loading with text fallback
- **Interaction**: Click detection, flip animation, match highlighting
- **Error Resilience**: Comprehensive error handling for missing assets

#### CardGrid.js (Grid & Layout)

- **Grid Generation**: Configurable difficulty (3×4, 5×5, 5×8)
- **Bird Instantiation**: Creates bird pairs and shuffles for matching
- **Positioning**: Calculates spacing and layout (30px spacing between cards)
- **Animation**: Grid entrance/exit animations

#### GameAnimations.js (Visual Effects)

- **Win Animations**: scatter, spiral, bounce, slide, wave, explosion
- **Extensible System**: Easy to add new animation types
- **Configurable**: Different effects for different win conditions

#### UIManager.js (User Interface)

- **Message System**: Win messages, game headers, instructions
- **Button Management**: New game button with hover effects
- **UI State**: Centralized management of interface elements

### Food Management Algorithm

```javascript
// Starting state
currentFood: 100
maxStorage: 100
foodPerFlip: 10

// Card flip cost
onCardClick() {
  if (currentFood >= foodPerFlip) {
    currentFood -= 10;
    // Flip card
  } else {
    // Block flip, show insufficient food
  }
}

// Match rewards
onMatch(bird) {
  const foodGain = bird.foraging;      // 15-110 range
  const storageBonus = bird.storage;   // 15-95 range

  currentFood = Math.min(maxStorage, currentFood + foodGain);
  maxStorage += storageBonus;
}
```

## Bird Species Data

| Species               | Eggs | Hunger | Foraging | Storage | Strategy Role                     |
| --------------------- | ---- | ------ | -------- | ------- | --------------------------------- |
| California Quail      | 12   | 45     | 75       | 60      | Balanced all-around               |
| Bluejay               | 8    | 35     | 95       | 40      | High food generation              |
| Hummingbird           | 2    | 85     | 110      | 15      | Maximum foraging, minimal storage |
| Victoria Crown Pigeon | 18   | 25     | 70       | 85      | Great for storage building        |
| Turkey                | 15   | 40     | 50       | 95      | Best storage capacity             |
| Penguin               | 10   | 20     | 60       | 90      | Excellent efficiency              |
| Robin                 | 14   | 50     | 80       | 45      | Good food generation              |
| Budgie                | 10   | 55     | 65       | 35      | Social learning bonus             |

## Asset Management

### Images

```
assets/images/
├── background.png              # Nature scenery background
├── californiaQuail.png         # California Quail sprite
├── blujay.png                  # Blue Jay sprite
├── hummingbird.png             # Hummingbird sprite
├── victoriaCrownedPigeon.png   # Victoria Crowned Pigeon sprite
├── turkey.png                  # Turkey sprite
├── penguin.png                 # Penguin sprite
├── robin.png                   # Robin sprite
└── budgie.png                  # Budgie sprite
```

### Asset Loading Strategy

- Dynamic image loading with try-catch error handling
- Text fallback for missing images ensures game playability
- Automatic scaling to fit card dimensions (80×100px with 8px padding)
- Background scaling to cover full canvas while maintaining aspect ratio

## Development Environment

### Server Requirements

```bash
# Primary method (Node.js http-server)
npm start                    # Runs on localhost:8080

# Alternative (Python)
npm run python              # Runs on localhost:8000

# Manual
http-server -p 8080 -a localhost --cors -c-1
```

### File Structure

```
src/
├── game.js                 # Phaser initialization & config
├── scenes/
│   └── GameScene.js       # Main game scene
└── components/
    ├── GameUnit.js        # Bird species definitions
    ├── Card.js            # Individual card component
    ├── CardGrid.js        # Grid management
    ├── GameAnimations.js  # Win animations
    └── UIManager.js       # UI elements
```

## Development Patterns

### Error Handling

```javascript
// Image loading with fallback
try {
  birdImage = this.scene.add.image(x, y, bird.getImageKey());
} catch (error) {
  console.warn("Failed to load bird image, using text fallback");
  birdImage = this.scene.add.text(x, y, bird.getDisplayName());
}
```

### Component Communication

```javascript
// Scene → Card communication
card.onClick() → scene.onCardClick(card)

// Card → Grid communication
cardGrid.setAllCardsClickable(false)

// Scene → UI communication
uiManager.showWinMessage()
```

### State Management

```javascript
// Game state in GameScene
this.flippedCards = [];
this.isCheckingMatch = false;
this.matchedUnits = [];
this.currentFood = 100;
this.maxStorage = 100;
```

## Performance Considerations

### Asset Optimization

- Images compressed for web delivery
- Fallback text rendering for missing assets
- Efficient scaling calculations

### Animation Performance

- Phaser tween system for smooth animations
- Configurable animation duration and easing
- Cleanup of destroyed card containers

### Memory Management

- Proper cleanup of Phaser objects on scene restart
- Container destruction in card.destroy()
- Tween cleanup before grid destruction

## Common Development Tasks

### Adding New Bird Species

1. Create new class extending `GameUnit` in `GameUnit.js`
2. Add image asset to `assets/images/`
3. Add species to `birdUnitClasses` array in `CardGrid.js`
4. Update bird species table in documentation

### Implementing New Animation

1. Add method to `GameAnimations.js`
2. Update `animateCardsForWin()` switch statement
3. Add to `getAvailableAnimations()` array

### Modifying Food Economy

1. Adjust constants in `GameScene.js` constructor
2. Modify reward calculation in `checkForMatch()`
3. Update UI displays in `createFoodDisplay()`

### Adding UI Elements

1. Create method in `UIManager.js`
2. Store reference in `this.uiElements`
3. Add cleanup in `removeUIElement()` or `clearAllUI()`

## Testing Scenarios

### Functional Testing

- Card flip cost deduction (10 food per flip)
- Match reward calculation (foraging + storage bonuses)
- Win condition detection (all pairs matched)
- New game restart (state reset)

### Edge Cases

- Insufficient food for card flip (should block interaction)
- Missing image assets (should fallback to text)
- Multiple rapid clicks (should be debounced)
- Animation interruption (should cleanup properly)

### Visual Testing

- Card spacing visibility (30px gaps)
- Background scaling on different screen sizes
- Food counter updates in real-time
- Animation completion callbacks

## Git Workflow

### Recent Commits

- `feat: adding bird images and changing to bird theming`
- Implementation of complete food management system
- Conversion from fantasy to bird theme

### Recommended Commit Messages

- `feat: add new bird species`
- `fix: resolve image loading error`
- `refactor: improve food management algorithm`
- `style: update card spacing and layout`
- `docs: update README with new features`

## Future Development Roadmap

### Immediate Priorities

- [ ] Difficulty selection menu
- [ ] Sound effects (bird calls)
- [ ] Card flip animations

### Medium-term Features

- [ ] Win condition variations (time trials, resource challenges)
- [ ] More bird species with unique abilities
- [ ] Seasonal events and migrations

### Long-term Vision

- [ ] Bird encyclopedia/collection system
- [ ] Achievement system
- [ ] Multiplayer variations
- [ ] Mobile responsive design

## Debugging Tips

### Common Issues

1. **CORS Errors**: Ensure local server is running, not opening file directly
2. **Missing Images**: Check asset paths and file naming consistency
3. **Animation Glitches**: Verify container cleanup and tween management
4. **Food Display Issues**: Check UI update timing and method calls

### Debug Console Commands

```javascript
// Check current food state
window.cardGame.game.scene.scenes[0].currentFood;

// List all cards
window.cardGame.game.scene.scenes[0].cardGrid.getAllCards();

// Force win condition
window.cardGame.game.scene.scenes[0].handleGameWin();
```

### Performance Monitoring

- Browser DevTools for FPS and memory usage
- Phaser debug mode for render statistics
- Console logging for state transitions

---

_Last Updated: October 24, 2025_  
_Current Version: Bird Kingdom v1.0 with Food Management System_
