/**
 * Card Component - Handles individual card logic, states, and interactions
 */
class Card {
    constructor(scene, x, y, value, cardWidth = 80, cardHeight = 100) {
        this.scene = scene;
        this.x = x;
        this.y = y;
        this.value = value;
        this.cardWidth = cardWidth;
        this.cardHeight = cardHeight;
        
        // Card states
        this.isFlipped = false;
        this.isMatched = false;
        this.isClickable = true;
        
        // Validate required properties
        if (!this.scene || !this.value) {
            console.error('Card constructor missing required parameters:', { scene: !!this.scene, value: !!this.value });
            return;
        }
        
        // Create the card container and visual elements
        this.container = this.createCardContainer();
        
        if (!this.container) {
            console.error('Failed to create card container for', this.value.getDisplayName());
        }
    }
    
    createCardContainer() {
        // Create card container
        const container = this.scene.add.container(this.x, this.y);
        
        // Create card back (what's shown initially)
        this.cardBack = this.scene.add.image(0, 0, 'card-back')
            .setOrigin(0, 0)
            .setInteractive()
            .on('pointerdown', () => this.onClick());
            
        // Create card front (with number)
        this.cardFront = this.scene.add.image(0, 0, 'card-front')
            .setOrigin(0, 0)
            .setVisible(false);
            
        // Create matched card background (green)
        this.cardMatched = this.scene.add.image(0, 0, 'card-matched')
            .setOrigin(0, 0)
            .setVisible(false);
            
        // Add bird image to card front
        let birdImage;
        try {
            birdImage = this.scene.add.image(this.cardWidth/2, this.cardHeight/2, this.value.getImageKey())
                .setOrigin(0.5)
                .setVisible(false);
            
            // Scale the bird image to fit within the card with some padding
            const maxWidth = this.cardWidth - 16; // 8px padding on each side
            const maxHeight = this.cardHeight - 16; // 8px padding on top/bottom
            
            // Calculate scale to fit image within card bounds
            const scaleX = maxWidth / birdImage.width;
            const scaleY = maxHeight / birdImage.height;
            const scale = Math.min(scaleX, scaleY, 1); // Don't scale up beyond original size
            
            birdImage.setScale(scale);
            this.birdImage = birdImage;
        } catch (error) {
            console.warn('Failed to load bird image for', this.value.getImageKey(), '- using text fallback:', error);
            // Fallback to text display if image loading fails
            this.birdImage = this.scene.add.text(this.cardWidth/2, this.cardHeight/2, this.formatUnitName(this.value.getDisplayName()), {
                fontSize: '11px',
                fill: '#2c3e50',
                fontFamily: 'Arial',
                fontStyle: 'bold',
                align: 'center',
                wordWrap: { width: this.cardWidth - 10, useAdvancedWrap: true }
            }).setOrigin(0.5).setVisible(false);
        }
        
        // Add components to container
        container.add([this.cardBack, this.cardFront, this.cardMatched, this.birdImage]);
        
        return container;
    }
    
    // Format unit name for display on card
    formatUnitName(unitName) {
        // Split long names into multiple lines for better readability
        const words = unitName.split(' ');
        if (words.length > 1) {
            return words.join('\n');
        }
        return unitName;
    }
    
    onClick() {
        console.log('Card clicked:', this.value.getDisplayName(), 'isClickable:', this.isClickable, 'isFlipped:', this.isFlipped, 'isMatched:', this.isMatched);
        
        if (!this.isClickable || this.isFlipped || this.isMatched) {
            console.log('Card click blocked due to state');
            return;
        }
        
        // Notify the scene about the card click
        if (this.scene.onCardClick) {
            console.log('Calling scene.onCardClick');
            this.scene.onCardClick(this);
        } else {
            console.log('No onCardClick method found on scene');
        }
    }
    
    flip(faceUp, isMatched = false) {
        if (faceUp) {
            // Show front
            this.cardBack.setVisible(false);
            if (isMatched) {
                this.cardFront.setVisible(false);
                this.cardMatched.setVisible(true);
            } else {
                this.cardFront.setVisible(true);
                this.cardMatched.setVisible(false);
            }
            this.birdImage.setVisible(true);
            this.isFlipped = true;
        } else {
            // Show back
            this.cardBack.setVisible(true);
            this.cardFront.setVisible(false);
            this.cardMatched.setVisible(false);
            this.birdImage.setVisible(false);
            this.isFlipped = false;
        }
    }
    
    setMatched(matched = true) {
        this.isMatched = matched;
        if (matched) {
            this.flip(true, true);
        }
    }
    
    setClickable(clickable = true) {
        this.isClickable = clickable;
    }
    
    // Animation helpers
    animateTo(x, y, options = {}) {
        if (!this.container) {
            console.warn('Cannot animate card - container is undefined');
            return null;
        }
        
        const defaultOptions = {
            duration: 1000,
            ease: 'Power2.easeOut',
            onComplete: null
        };
        const config = { ...defaultOptions, ...options };
        
        return this.scene.tweens.add({
            targets: this.container,
            x: x,
            y: y,
            duration: config.duration,
            ease: config.ease,
            onComplete: config.onComplete
        });
    }
    
    animateScale(scaleX, scaleY, options = {}) {
        if (!this.container) {
            console.warn('Cannot animate card scale - container is undefined');
            return null;
        }
        
        const defaultOptions = {
            duration: 500,
            ease: 'Power2.easeOut',
            onComplete: null
        };
        const config = { ...defaultOptions, ...options };
        
        return this.scene.tweens.add({
            targets: this.container,
            scaleX: scaleX,
            scaleY: scaleY,
            duration: config.duration,
            ease: config.ease,
            onComplete: config.onComplete
        });
    }
    
    animateRotation(rotation, options = {}) {
        if (!this.container) {
            console.warn('Cannot animate card rotation - container is undefined');
            return null;
        }
        
        const defaultOptions = {
            duration: 1000,
            ease: 'Power2.easeOut',
            onComplete: null
        };
        const config = { ...defaultOptions, ...options };
        
        return this.scene.tweens.add({
            targets: this.container,
            rotation: rotation,
            duration: config.duration,
            ease: config.ease,
            onComplete: config.onComplete
        });
    }
    
    animateAlpha(alpha, options = {}) {
        if (!this.container) {
            console.warn('Cannot animate card alpha - container is undefined');
            return null;
        }
        
        const defaultOptions = {
            duration: 500,
            ease: 'Power2.easeOut',
            onComplete: null
        };
        const config = { ...defaultOptions, ...options };
        
        return this.scene.tweens.add({
            targets: this.container,
            alpha: alpha,
            duration: config.duration,
            ease: config.ease,
            onComplete: config.onComplete
        });
    }
    
    // Get current position
    getPosition() {
        console.log('erm', this.container)
        if (!this.container) {
            console.warn('Card container is undefined, returning default position');
            return { x: this.x, y: this.y };
        }

        return { x: this.container.x, y: this.container.y };
    }
    
    // Set position
    setPosition(x, y) {
        if (!this.container) {
            console.warn('Card container is undefined, cannot set position');
            return;
        }
        this.container.setPosition(x, y);
    }
    
    // Destroy the card
    destroy() {
        if (this.container) {
            this.container.destroy();
        } else {
            console.warn('Card container was undefined during destroy');
        }
    }
}
