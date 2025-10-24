/**
 * UIManager Component - Handles all UI elements like buttons, messages, and overlays
 */
class UIManager {
    constructor(scene) {
        this.scene = scene;
        this.uiElements = {};
        this.centerX = 400;
        this.centerY = 400; // Updated for 800px height canvas
    }
    
    // Create and show win message with animation
    showWinMessage(onComplete = null) {
        const winText = this.scene.add.text(this.centerX, this.centerY, 'Congratulations!\nYou Won!', {
            fontSize: '48px',
            fill: '#f39c12',
            fontFamily: 'Arial',
            fontStyle: 'bold',
            align: 'center',
            stroke: '#2c3e50',
            strokeThickness: 3
        }).setOrigin(0.5).setAlpha(0).setScale(0.5);
        
        // Store reference
        this.uiElements.winMessage = winText;
        
        // Animate the win text appearing
        this.scene.tweens.add({
            targets: winText,
            alpha: 1,
            scaleX: 1,
            scaleY: 1,
            duration: 1000,
            ease: 'Bounce.easeOut',
            onComplete: () => {
                if (onComplete) onComplete();
            }
        });
        
        return winText;
    }
    
    // Create new game button
    createNewGameButton(onClickCallback = null) {
        const buttonWidth = 200;
        const buttonHeight = 60;
        const buttonX = this.centerX;
        const buttonY = 420;
        
        // Create button background
        const buttonBg = this.scene.add.graphics()
            .fillStyle(0x3498db) // Blue background
            .fillRoundedRect(-buttonWidth/2, -buttonHeight/2, buttonWidth, buttonHeight, 10)
            .lineStyle(3, 0x2c3e50) // Dark border
            .strokeRoundedRect(-buttonWidth/2, -buttonHeight/2, buttonWidth, buttonHeight, 10)
            .setPosition(buttonX, buttonY)
            .setInteractive(new Phaser.Geom.Rectangle(-buttonWidth/2, -buttonHeight/2, buttonWidth, buttonHeight), Phaser.Geom.Rectangle.Contains)
            .setAlpha(0);
        
        // Create button text
        const buttonText = this.scene.add.text(buttonX, buttonY, 'New Game', {
            fontSize: '24px',
            fill: '#ecf0f1',
            fontFamily: 'Arial',
            fontStyle: 'bold'
        }).setOrigin(0.5).setAlpha(0);
        
        // Animate button appearance
        this.scene.tweens.add({
            targets: [buttonBg, buttonText],
            alpha: 1,
            duration: 500,
            delay: 500,
            ease: 'Power2.easeOut'
        });
        
        // Add hover effects
        this.addButtonHoverEffects(buttonBg, buttonText);
        
        // Add click handler with debugging
        buttonBg.on('pointerdown', () => {
            console.log('New Game button clicked in UIManager');
            if (onClickCallback) {
                console.log('Executing callback function');
                onClickCallback();
            } else {
                console.log('No callback function provided');
            }
        });
        
        // Store references
        this.uiElements.newGameButton = {
            background: buttonBg,
            text: buttonText
        };
        
        return this.uiElements.newGameButton;
    }
    
    // Add hover effects to button
    addButtonHoverEffects(buttonBg, buttonText) {
        buttonBg.on('pointerover', () => {
            this.scene.tweens.add({
                targets: [buttonBg, buttonText],
                scaleX: 1.1,
                scaleY: 1.1,
                duration: 200,
                ease: 'Power2.easeOut'
            });
        });
        
        buttonBg.on('pointerout', () => {
            this.scene.tweens.add({
                targets: [buttonBg, buttonText],
                scaleX: 1,
                scaleY: 1,
                duration: 200,
                ease: 'Power2.easeOut'
            });
        });
    }
    
    // Remove new game button with animation
    removeNewGameButton(onComplete = null) {
        if (this.uiElements.newGameButton) {
            const { background, text } = this.uiElements.newGameButton;
            
            this.scene.tweens.add({
                targets: [background, text],
                alpha: 0,
                scaleX: 0.8,
                scaleY: 0.8,
                duration: 300,
                ease: 'Power2.easeIn',
                onComplete: () => {
                    background.destroy();
                    text.destroy();
                    this.uiElements.newGameButton = null;
                    if (onComplete) onComplete();
                }
            });
        } else if (onComplete) {
            onComplete();
        }
    }
    
    // Create game title and difficulty info
    createGameHeader(difficulty = 'easy') {
        // Game title
        const title = this.scene.add.text(this.centerX, 50, 'Card Matching Memory Game', {
            fontSize: '24px',
            fill: '#ecf0f1',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        
        // Difficulty info
        const gridDims = this.getGridDimensions(difficulty);
        const difficultyText = this.scene.add.text(this.centerX, 80, `Difficulty: ${difficulty.toUpperCase()} (${gridDims.rows}x${gridDims.cols})`, {
            fontSize: '16px',
            fill: '#bdc3c7',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        
        // Instructions - positioned at bottom of larger canvas
        const instructions = this.scene.add.text(this.centerX, 750, 'Click cards to flip them and find matching pairs!', {
            fontSize: '14px',
            fill: '#95a5a6',
            fontFamily: 'Arial'
        }).setOrigin(0.5);
        
        this.uiElements.gameHeader = {
            title,
            difficultyText,
            instructions
        };
        
        return this.uiElements.gameHeader;
    }
    
    // Update difficulty display
    updateDifficultyDisplay(difficulty) {
        if (this.uiElements.gameHeader && this.uiElements.gameHeader.difficultyText) {
            const gridDims = this.getGridDimensions(difficulty);
            this.uiElements.gameHeader.difficultyText.setText(`Difficulty: ${difficulty.toUpperCase()} (${gridDims.rows}x${gridDims.cols})`);
        }
    }
    
    // Helper method to get grid dimensions
    getGridDimensions(difficulty) {
        const gridSizes = {
            easy: { rows: 3, cols: 4 },
            medium: { rows: 5, cols: 5 },
            hard: { rows: 5, cols: 8 }
        };
        return gridSizes[difficulty] || gridSizes.easy;
    }
    
    // Create a generic message with animation
    createMessage(text, x = this.centerX, y = this.centerY, style = {}, options = {}) {
        const defaultStyle = {
            fontSize: '24px',
            fill: '#ecf0f1',
            fontFamily: 'Arial',
            align: 'center'
        };
        const textStyle = { ...defaultStyle, ...style };
        
        const defaultOptions = {
            fadeIn: true,
            duration: 500,
            ease: 'Power2.easeOut',
            onComplete: null
        };
        const animOptions = { ...defaultOptions, ...options };
        
        const message = this.scene.add.text(x, y, text, textStyle).setOrigin(0.5);
        
        if (animOptions.fadeIn) {
            message.setAlpha(0);
            this.scene.tweens.add({
                targets: message,
                alpha: 1,
                duration: animOptions.duration,
                ease: animOptions.ease,
                onComplete: animOptions.onComplete
            });
        }
        
        return message;
    }
    
    // Remove specific UI element
    removeUIElement(elementName, onComplete = null) {
        if (this.uiElements[elementName]) {
            const element = this.uiElements[elementName];
            
            if (element.destroy) {
                element.destroy();
            } else if (typeof element === 'object') {
                Object.values(element).forEach(item => {
                    if (item && item.destroy) item.destroy();
                });
            }
            
            this.uiElements[elementName] = null;
            
            if (onComplete) onComplete();
        }
    }
    
    // Clear all UI elements
    clearAllUI() {
        Object.keys(this.uiElements).forEach(elementName => {
            this.removeUIElement(elementName);
        });
        this.uiElements = {};
    }
    
    // Clear messages by text content
    clearMessagesByContent(searchText) {
        this.scene.children.list.forEach(child => {
            if (child.type === 'Text' && child.text.includes(searchText)) {
                child.destroy();
            }
        });
    }
}
