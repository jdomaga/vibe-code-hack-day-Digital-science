/**
 * CardGrid Component - Manages card grid layout, creation, and grid-level operations
 */
class CardGrid {
    constructor(scene, difficulty = 'easy', cardWidth = 80, cardHeight = 100, cardSpacing = 10) {
        this.scene = scene;
        this.difficulty = difficulty;
        this.cardWidth = cardWidth;
        this.cardHeight = cardHeight;
        this.cardSpacing = cardSpacing;
        
        this.cards = [];
        this.gridDimensions = this.getGridDimensions();
    }
    
    getGridDimensions() {
        const gridSizes = {
            easy: { rows: 3, cols: 4 },
            medium: { rows: 5, cols: 5 },
            hard: { rows: 5, cols: 8 }
        };
        return gridSizes[this.difficulty] || gridSizes.easy;
    }
    
    calculateGridLayout(canvasWidth = 800, canvasHeight = 800, offsetY = 300) {
        const { rows, cols } = this.gridDimensions;
        
        // Calculate total grid dimensions
        const totalGridWidth = cols * this.cardWidth + (cols - 1) * this.cardSpacing;
        const totalGridHeight = rows * this.cardHeight + (rows - 1) * this.cardSpacing;
        
        // Calculate starting position to center the grid horizontally and position below UI
        const startX = (canvasWidth - totalGridWidth) / 2;
        const startY = offsetY; // Position grid below the UI elements
        
        return {
            startX,
            startY,
            totalWidth: totalGridWidth,
            totalHeight: totalGridHeight,
            rows,
            cols
        };
    }
    
    generateCardValues() {
        const { rows, cols } = this.gridDimensions;
        const totalCards = rows * cols;
        const totalPairs = totalCards / 2;
        
        // Fantasy unit classes for matching
        const fantasyUnitClasses = [
            UndeadNecromancer,
            PegasusRider, 
            TrollSiegeEngine,
            OrcBerserker,
            WarWizard,
            DwarvenIronbreaker,
            ElvenArcher,
            DragonKnight
        ];
        
        // Create pairs by instantiating unit classes
        const values = [];
        for (let i = 0; i < totalPairs; i++) {
            const unitClassIndex = i % fantasyUnitClasses.length;
            const UnitClass = fantasyUnitClasses[unitClassIndex];
            const unit1 = new UnitClass();
            const unit2 = new UnitClass();
            values.push(unit1, unit2); // Add pair
        }
        
        // Shuffle the array using Phaser's utility
        return Phaser.Utils.Array.Shuffle(values);
    }
    
    createGrid() {
        // Clear existing cards
        this.destroyGrid();
        
        const layout = this.calculateGridLayout();
        const cardValues = this.generateCardValues();
        
        // Create cards in grid
        let cardIndex = 0;
        for (let row = 0; row < layout.rows; row++) {
            for (let col = 0; col < layout.cols; col++) {
                const x = layout.startX + col * (this.cardWidth + this.cardSpacing);
                const y = layout.startY + row * (this.cardHeight + this.cardSpacing);
                
                console.log(`Card ${cardIndex}: pos(${x}, ${y}), spacing: ${this.cardSpacing}, cardSize: ${this.cardWidth}x${this.cardHeight}`);
                
                const card = new Card(
                    this.scene, 
                    x, 
                    y, 
                    cardValues[cardIndex], 
                    this.cardWidth, 
                    this.cardHeight
                );
                
                this.cards.push(card);
                cardIndex++;
            }
        }
        
        console.log(`Created ${this.cards.length} cards in a ${layout.rows}x${layout.cols} grid`);
        return this.cards;
    }
    
    destroyGrid() {
        console.log(`Destroying grid with ${this.cards.length} cards`);
        
        // Stop any running tweens on the cards first
        this.cards.forEach((card, index) => {
            if (card && card.container) {
                // Kill any tweens targeting this card's container
                this.scene.tweens.killTweensOf(card.container);
                card.destroy();
            } else {
                console.warn(`Card at index ${index} is null or has no container`);
            }
        });
        
        this.cards = [];
        console.log('Grid destroyed successfully');
    }
    
    getCard(value) {
        return this.cards.find(card => card.value === value);
    }
    
    getCardByIndex(index) {
        return this.cards[index] || null;
    }
    
    getAllCards() {
        return [...this.cards];
    }
    
    getFlippedCards() {
        return this.cards.filter(card => card.isFlipped && !card.isMatched);
    }
    
    getMatchedCards() {
        return this.cards.filter(card => card.isMatched);
    }
    
    getUnmatchedCards() {
        return this.cards.filter(card => !card.isMatched);
    }
    
    getTotalPairs() {
        return this.cards.length / 2;
    }
    
    getMatchedPairsCount() {
        return this.getMatchedCards().length / 2;
    }
    
    setAllCardsClickable(clickable = true) {
        this.cards.forEach(card => card.setClickable(clickable));
    }
    
    flipAllCards(faceUp = false) {
        this.cards.forEach(card => card.flip(faceUp));
    }
    
    // Grid-wide animations
    animateGridEntrance(options = {}) {
        const defaultOptions = {
            duration: 800,
            delay: 50,
            ease: 'Back.easeOut',
            onComplete: null
        };
        const config = { ...defaultOptions, ...options };
        
        let completedAnimations = 0;
        
        this.cards.forEach((card, index) => {
            // Start cards from center and scale them in
            const originalPos = card.getPosition();
            card.setPosition(400, 300);
            card.container.setScale(0);
            card.container.setAlpha(0);
            
            this.scene.tweens.add({
                targets: card.container,
                x: originalPos.x,
                y: originalPos.y,
                scaleX: 1,
                scaleY: 1,
                alpha: 1,
                duration: config.duration,
                delay: index * config.delay,
                ease: config.ease,
                onComplete: () => {
                    completedAnimations++;
                    if (completedAnimations === this.cards.length && config.onComplete) {
                        config.onComplete();
                    }
                }
            });
        });
    }
    
    animateGridExit(options = {}) {
        const defaultOptions = {
            duration: 600,
            delay: 50,
            ease: 'Power2.easeIn',
            onComplete: null
        };
        const config = { ...defaultOptions, ...options };
        
        console.log('animateGridExit called with', this.cards.length, 'cards');
        
        if (this.cards.length === 0) {
            console.log('No cards to animate, calling onComplete immediately');
            if (config.onComplete) config.onComplete();
            return;
        }
        
        let completedAnimations = 0;
        const totalCards = this.cards.length;
        
        this.cards.forEach((card, index) => {
            // Check if card and container exist
            if (!card || !card.container) {
                console.warn('Card or container is null/undefined at index', index);
                completedAnimations++;
                if (completedAnimations === totalCards && config.onComplete) {
                    console.log('All animations completed (with errors), calling onComplete');
                    config.onComplete();
                }
                return;
            }
            
            console.log(`Starting exit animation for card ${index + 1}/${totalCards}`);
            
            this.scene.tweens.add({
                targets: card.container,
                alpha: 0,
                scaleX: 0,
                scaleY: 0,
                rotation: Math.PI * 2,
                duration: config.duration,
                delay: index * config.delay,
                ease: config.ease,
                onComplete: () => {
                    completedAnimations++;
                    console.log(`Card ${index + 1} animation completed. ${completedAnimations}/${totalCards} done`);
                    
                    if (completedAnimations === totalCards) {
                        console.log('All card exit animations completed, calling onComplete');
                        if (config.onComplete) {
                            config.onComplete();
                        }
                    }
                }
            });
        });
        
        // Fallback timeout in case animations get stuck
        this.scene.time.delayedCall(config.duration + (totalCards * config.delay) + 1000, () => {
            if (completedAnimations < totalCards) {
                console.warn('Animation timeout reached, forcing completion');
                if (config.onComplete) {
                    config.onComplete();
                }
            }
        });
    }
    
    // Simple alternative exit animation - more reliable
    animateGridExitSimple(onComplete = null) {
        console.log('Using simple grid exit animation');
        
        if (this.cards.length === 0) {
            console.log('No cards to animate in simple exit');
            if (onComplete) onComplete();
            return;
        }
        
        // Simply fade out all cards at once for reliability
        const validCards = this.cards.filter(card => card && card.container);
        console.log(`Animating ${validCards.length} valid cards out of ${this.cards.length} total cards`);
        
        if (validCards.length === 0) {
            console.log('No valid cards found, calling onComplete immediately');
            if (onComplete) onComplete();
            return;
        }
        
        // Create a group tween for all valid cards
        const targets = validCards.map(card => card.container);
        
        this.scene.tweens.add({
            targets: targets,
            alpha: 0,
            scaleX: 0.5,
            scaleY: 0.5,
            duration: 500,
            ease: 'Power2.easeIn',
            onComplete: () => {
                console.log('Simple exit animation completed');
                if (onComplete) onComplete();
            }
        });
    }
    
    // Utility methods
    findCardPair(value) {
        return this.cards.filter(card => card.value === value);
    }
    
    isGridComplete() {
        return this.getMatchedPairsCount() === this.getTotalPairs();
    }
    
    resetGrid() {
        this.cards.forEach(card => {
            card.flip(false);
            card.setMatched(false);
            card.setClickable(true);
        });
    }
}
