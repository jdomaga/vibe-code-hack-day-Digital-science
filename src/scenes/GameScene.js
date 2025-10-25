/**
 * Refactored GameScene - Now uses modular components for cleaner, maintainable code
 */
class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
        
        // Game configuration
        this.cardWidth = 80;
        this.cardHeight = 100;
        this.cardSpacing = 30; // Increased spacing for more visible gaps
        this.difficulty = 'easy';
        
        // Game state
        this.flippedCards = [];
        this.isCheckingMatch = false;
        this.matchedUnits = []; // Track list of matched unit names
        
        // Food management system
        this.currentFood = 100;    // Starting food amount
        this.maxStorage = 100;     // Starting storage capacity
        this.foodPerFlip = 10;     // Food cost per card flip
        
        // Component instances
        this.cardGrid = null;
        this.gameAnimations = null;
        this.uiManager = null;
    }
    
    preload() {
        // Load background image
        this.load.image('background', 'assets/images/background.png');
        
        // Load bird images
        this.load.image('californiaQuail', 'assets/images/californiaQuail.png');
        this.load.image('blujay', 'assets/images/blujay.png');
        this.load.image('hummingbird', 'assets/images/hummingbird.png');
        this.load.image('victoriaCrownedPigeon', 'assets/images/victoriaCrownedPigeon.png');
        this.load.image('turkey', 'assets/images/turkey.png');
        this.load.image('penguin', 'assets/images/penguin.png');
        this.load.image('robin', 'assets/images/robin.png');
        this.load.image('budgie', 'assets/images/budgie.png');
    }
    
    create() {
        // Add background image
        this.createBackground();
        
        // Create card textures after images have loaded
        this.createCardTextures();
        
        // Initialize components
        this.initializeComponents();
        
        // Create UI
        this.uiManager.createGameHeader(this.difficulty);
        
        // Create matched units display
        this.createMatchedUnitsDisplay();
        
        // Create and display card grid
        this.startNewGame();
    }
    
    createCardTextures() {
        // Card back (face down) - with border for better spacing visibility
        this.add.graphics()
            .fillStyle(0x3498db)
            .fillRect(0, 0, this.cardWidth, this.cardHeight)
            .lineStyle(2, 0x2c3e50)
            .strokeRect(0, 0, this.cardWidth, this.cardHeight)
            .generateTexture('card-back', this.cardWidth, this.cardHeight);
            
        // Card front template - with border
        this.add.graphics()
            .fillStyle(0xecf0f1)
            .fillRect(0, 0, this.cardWidth, this.cardHeight)
            .lineStyle(2, 0x2c3e50)
            .strokeRect(0, 0, this.cardWidth, this.cardHeight)
            .generateTexture('card-front', this.cardWidth, this.cardHeight);
            
        // Matched card template (green) - with border
        this.add.graphics()
            .fillStyle(0x27ae60)
            .fillRect(0, 0, this.cardWidth, this.cardHeight)
            .lineStyle(2, 0x2c3e50)
            .strokeRect(0, 0, this.cardWidth, this.cardHeight)
            .generateTexture('card-matched', this.cardWidth, this.cardHeight);
    }
    
    createBackground() {
        // Add background image and scale it to fit the canvas
        const canvasWidth = this.sys.game.config.width;
        const canvasHeight = this.sys.game.config.height;
        
        this.background = this.add.image(canvasWidth / 2, canvasHeight / 2, 'background')
            .setOrigin(0.5, 0.5);
        
        // Scale the background to cover the entire canvas while maintaining aspect ratio
        const scaleX = canvasWidth / this.background.width;
        const scaleY = canvasHeight / this.background.height;
        const scale = Math.max(scaleX, scaleY); // Use Math.max to cover entire canvas
        
        this.background.setScale(scale);
        
        // Send background to back so other elements appear on top
        this.background.setDepth(-1);
        
        console.log('Background image added and scaled to fit canvas');
    }
    
    initializeComponents() {
        console.log('Initializing game components...');
        this.cardGrid = new CardGrid(this, this.difficulty, this.cardWidth, this.cardHeight, this.cardSpacing);
        this.gameAnimations = new GameAnimations(this);
        this.uiManager = new UIManager(this);
        console.log('Components initialized successfully');
    }
    
    createMatchedUnitsDisplay() {
        // Create food management display
        this.createFoodDisplay();
        
        // Create title for matched units
        this.matchedUnitsTitle = this.add.text(50, 200, 'Matched birds:', {
            fontSize: '16px',
            fill: '#ecf0f1',
            fontFamily: 'Arial',
            fontStyle: 'bold'
        });
        
        // Create count display
        this.matchedUnitsCount = this.add.text(180, 200, '(0)', {
            fontSize: '16px',
            fill: '#95a5a6',
            fontFamily: 'Arial'
        });
        
        // Create text object for the list of matched units
        this.matchedUnitsText = this.add.text(50, 225, '', {
            fontSize: '11px',
            fill: '#bdc3c7',
            fontFamily: 'Arial',
            lineSpacing: 2,
            wordWrap: { width: 350, useAdvancedWrap: true }
        });
        
        this.updateMatchedUnitsDisplay();
    }
    
    createFoodDisplay() {
        // Food counter
        this.foodTitle = this.add.text(50, 120, 'Food:', {
            fontSize: '16px',
            fill: '#f39c12',
            fontFamily: 'Arial',
            fontStyle: 'bold'
        });
        
        this.foodText = this.add.text(110, 120, `${this.currentFood}/${this.maxStorage}`, {
            fontSize: '16px',
            fill: '#f1c40f',
            fontFamily: 'Arial'
        });
        
        // Storage capacity display
        this.storageTitle = this.add.text(50, 145, 'Storage:', {
            fontSize: '16px',
            fill: '#3498db',
            fontFamily: 'Arial',
            fontStyle: 'bold'
        });
        
        this.storageText = this.add.text(130, 145, `${this.maxStorage}`, {
            fontSize: '16px',
            fill: '#5dade2',
            fontFamily: 'Arial'
        });
        
        // Cost per flip display
        this.costTitle = this.add.text(50, 170, 'Cost per flip:', {
            fontSize: '14px',
            fill: '#e67e22',
            fontFamily: 'Arial'
        });
        
        this.costText = this.add.text(160, 170, `${this.foodPerFlip} food`, {
            fontSize: '14px',
            fill: '#e74c3c',
            fontFamily: 'Arial'
        });
    }
    
    updateFoodDisplay() {
        if (this.foodText) {
            this.foodText.setText(`${this.currentFood}/${this.maxStorage}`);
        }
        if (this.storageText) {
            this.storageText.setText(`${this.maxStorage}`);
        }
    }
    
    canAffordFlip() {
        return this.currentFood >= this.foodPerFlip;
    }
    
    spendFood(amount) {
        this.currentFood = Math.max(0, this.currentFood - amount);
        this.updateFoodDisplay();
    }
    
    gainFood(amount) {
        this.currentFood = Math.min(this.maxStorage, this.currentFood + amount);
        this.updateFoodDisplay();
    }
    
    increaseStorage(amount) {
        this.maxStorage += amount;
        this.updateFoodDisplay();
    }
    
    updateMatchedUnitsDisplay() {
        // Update count
        this.matchedUnitsCount.setText(`(${this.matchedUnits.length})`);
        
        if (this.matchedUnits.length === 0) {
            this.matchedUnitsText.setText('None yet...');
        } else {
            // Create numbered list of matched units with stats
            const displayText = this.matchedUnits.map((unit, index) => 
                `${index + 1}. ${unit.getDisplayName()}\n   ${unit.getStats()}`
            ).join('\n\n');
            this.matchedUnitsText.setText(displayText);
        }
    }
    
    startNewGame() {
        console.log('Starting new game...');
        
        // Reset game state
        this.flippedCards = [];
        this.isCheckingMatch = false;
        this.matchedUnits = []; // Clear matched units list
        
        // Clear existing UI elements
        this.uiManager.clearMessagesByContent('Congratulations');
        this.uiManager.removeNewGameButton();
        
        // Update matched units display
        this.updateMatchedUnitsDisplay();
        
        console.log('Creating new card grid...');
        // Create new card grid with entrance animation
        this.cardGrid.createGrid();
        this.cardGrid.animateGridEntrance();
        
        console.log('New game started successfully!');
    }
    
    // Card click handler - called by Card component
    onCardClick(card) {
        // Prevent clicking if already checking a match or card conditions
        if (this.isCheckingMatch || card.isFlipped || card.isMatched) {
            return;
        }
        
        // Prevent selecting more than 2 cards
        if (this.flippedCards.length >= 2) {
            return;
        }
        
        // Check if player can afford to flip a card
        if (!this.canAffordFlip()) {
            console.log('Not enough food to flip card!');
            // Could add visual feedback here later
            return;
        }
        
        // Spend food for the flip
        this.spendFood(this.foodPerFlip);
        
        // Flip the card and add to flipped cards
        card.flip(true);
        this.flippedCards.push(card);
        
        console.log('Card clicked:', card.value, 'Flipped cards:', this.flippedCards.length);
        
        // Check for match when 2 cards are flipped
        if (this.flippedCards.length === 2) {
            this.isCheckingMatch = true;
            this.cardGrid.setAllCardsClickable(false); // Disable all clicks during check
            
            this.time.delayedCall(250, () => {
                this.checkForMatch();
            });
        }
    }
    
    checkForMatch() {
        const [card1, card2] = this.flippedCards;
        
        // Compare GameUnit instances by their class constructor name
        if (card1.value.constructor.name === card2.value.constructor.name) {
            // Match found!
            console.log('Match found!', card1.value.getDisplayName());
            
            // Add the matched unit object to our list for stats display
            this.matchedUnits.push(card1.value);
            this.updateMatchedUnitsDisplay();
            
            // Apply food and storage rewards based on bird traits
            const matchedBird = card1.value;
            const foragingBonus = matchedBird.foraging || 5; // Food gained
            const storageBonus = matchedBird.storage || 2;   // Storage capacity increase
            
            // Gain food from foraging
            this.gainFood(foragingBonus);
            
            // Increase storage capacity
            this.increaseStorage(storageBonus);
            
            console.log(`Matched ${matchedBird.getDisplayName()}! Gained ${foragingBonus} food, +${storageBonus} storage capacity`);
            
            // Mark cards as matched
            card1.setMatched(true);
            card2.setMatched(true);
            
            // Check for win condition
            if (this.cardGrid.isGridComplete()) {
                this.time.delayedCall(500, () => {
                    this.handleGameWin();
                });
            }
        } else {
            // No match, flip cards back
            console.log('No match');
            card1.flip(false);
            card2.flip(false);
        }
        
        // Reset for next turn
        this.flippedCards = [];
        this.isCheckingMatch = false;
        this.cardGrid.setAllCardsClickable(true); // Re-enable clicks
    }
    
    handleGameWin() {
        console.log('Game won! All pairs matched.');
        
        // Animate cards out of the way, then show win message
        const animationType = 'scatter'; // Can easily change: 'scatter', 'spiral', 'bounce', 'slide'
        
        this.gameAnimations.animateCardsForWin(
            this.cardGrid.getAllCards(),
            animationType,
            () => {
                // Show win message after animation
                this.uiManager.showWinMessage(() => {
                    // Show new game button after win message
                    this.uiManager.createNewGameButton(() => {
                        this.handleNewGameClick();
                    });
                });
            }
        );
    }
    
    handleNewGameClick() {
        console.log('New game button clicked - starting new game process');
        
        // Remove button and start new game
        this.uiManager.removeNewGameButton(() => {
            console.log('New game button removed, starting grid cleanup');
            
            // For debugging: try immediate cleanup first
            this.startNewGameImmediate();
        });
    }
    
    startNewGameImmediate() {
        console.log('Starting immediate new game (no animations)');
        this.cardGrid.destroyGrid();
        this.startNewGame();
    }
    
    // Clear matched units display when starting completely fresh
    clearMatchedUnitsDisplay() {
        if (this.matchedUnitsTitle) {
            this.matchedUnitsTitle.destroy();
        }
        if (this.matchedUnitsText) {
            this.matchedUnitsText.destroy();
        }
    }
    
    // Method to change difficulty (for future use)
    changeDifficulty(newDifficulty) {
        this.difficulty = newDifficulty;
        this.cardGrid.difficulty = newDifficulty;
        this.uiManager.updateDifficultyDisplay(newDifficulty);
    }
    
    // Method to change animation type (for future use)
    changeAnimationType(animationType) {
        this.animationType = animationType;
    }
    
    update() {
        // Game loop - currently not needed but available for future features
    }
}
