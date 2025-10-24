/**
 * GameAnimations Component - Handles all game animations, especially win animations
 */
class GameAnimations {
    constructor(scene) {
        this.scene = scene;
        this.centerX = 400;
        this.centerY = 300;
    }
    
    // Main animation controller - can easily switch between animation types
    animateCardsForWin(cards, animationType = 'scatter', onComplete = null) {
        switch (animationType) {
            case 'scatter':
                this.animateCardsScatter(cards, onComplete);
                break;
            case 'spiral':
                this.animateCardsSpiral(cards, onComplete);
                break;
            case 'bounce':
                this.animateCardsBounce(cards, onComplete);
                break;
            case 'slide':
                this.animateCardsSlide(cards, onComplete);
                break;
            default:
                this.animateCardsScatter(cards, onComplete);
        }
    }
    
    // Scatter animation - cards fly in random directions
    animateCardsScatter(cards, onComplete = null) {
        let completedAnimations = 0;
        
        cards.forEach((card, index) => {
            // Calculate random direction and distance
            const angle = Math.random() * Math.PI * 2;
            const distance = 200 + Math.random() * 300;
            const targetX = this.centerX + Math.cos(angle) * distance;
            const targetY = this.centerY + Math.sin(angle) * distance;
            
            // Add rotation for extra fun
            const rotation = (Math.random() - 0.5) * Math.PI * 4;
            
            this.scene.tweens.add({
                targets: card.container,
                x: targetX,
                y: targetY,
                rotation: rotation,
                scaleX: 0.8,
                scaleY: 0.8,
                alpha: 0.7,
                duration: 1500 + Math.random() * 500,
                delay: index * 100,
                ease: 'Back.easeOut',
                onComplete: () => {
                    completedAnimations++;
                    if (completedAnimations === cards.length && onComplete) {
                        onComplete();
                    }
                }
            });
        });
    }
    
    // Spiral animation - cards move in a spiral pattern
    animateCardsSpiral(cards, onComplete = null) {
        let completedAnimations = 0;
        
        cards.forEach((card, index) => {
            const spiralRadius = 150 + (index * 20);
            const spiralAngle = (index * 0.8) + (Math.PI * 4);
            const targetX = this.centerX + Math.cos(spiralAngle) * spiralRadius;
            const targetY = this.centerY + Math.sin(spiralAngle) * spiralRadius;
            
            this.scene.tweens.add({
                targets: card.container,
                x: targetX,
                y: targetY,
                rotation: spiralAngle,
                scaleX: 0.6,
                scaleY: 0.6,
                duration: 2000,
                delay: index * 150,
                ease: 'Power2.easeOut',
                onComplete: () => {
                    completedAnimations++;
                    if (completedAnimations === cards.length && onComplete) {
                        onComplete();
                    }
                }
            });
        });
    }
    
    // Bounce animation - cards bounce around the edges
    animateCardsBounce(cards, onComplete = null) {
        let completedAnimations = 0;
        
        cards.forEach((card, index) => {
            // Choose edge positions
            const edges = [
                { x: 100, y: 100 },   // top-left
                { x: 700, y: 100 },   // top-right
                { x: 100, y: 500 },   // bottom-left
                { x: 700, y: 500 },   // bottom-right
                { x: 50, y: 300 },    // left-middle
                { x: 750, y: 300 }    // right-middle
            ];
            
            const targetPos = edges[index % edges.length];
            
            this.scene.tweens.add({
                targets: card.container,
                x: targetPos.x,
                y: targetPos.y,
                scaleX: 0.7,
                scaleY: 0.7,
                duration: 1200,
                delay: index * 80,
                ease: 'Bounce.easeOut',
                onComplete: () => {
                    completedAnimations++;
                    if (completedAnimations === cards.length && onComplete) {
                        onComplete();
                    }
                }
            });
        });
    }
    
    // Slide animation - cards slide off to the sides
    animateCardsSlide(cards, onComplete = null) {
        let completedAnimations = 0;
        
        cards.forEach((card, index) => {
            const isLeftSide = index % 2 === 0;
            const targetX = isLeftSide ? -100 : 900;
            const targetY = card.container.y + (Math.random() - 0.5) * 200;
            
            this.scene.tweens.add({
                targets: card.container,
                x: targetX,
                y: targetY,
                rotation: isLeftSide ? -0.5 : 0.5,
                duration: 1000,
                delay: index * 100,
                ease: 'Power2.easeIn',
                onComplete: () => {
                    completedAnimations++;
                    if (completedAnimations === cards.length && onComplete) {
                        onComplete();
                    }
                }
            });
        });
    }
    
    // Additional animation types can be added here
    
    // Wave animation - cards move in a wave pattern
    animateCardsWave(cards, onComplete = null) {
        let completedAnimations = 0;
        
        cards.forEach((card, index) => {
            const waveAmplitude = 150;
            const waveFrequency = 0.5;
            const targetX = card.container.x;
            const targetY = this.centerY + Math.sin(index * waveFrequency) * waveAmplitude;
            
            this.scene.tweens.add({
                targets: card.container,
                x: targetX + (index % 2 === 0 ? -200 : 200),
                y: targetY,
                scaleX: 0.8,
                scaleY: 0.8,
                duration: 1500,
                delay: index * 100,
                ease: 'Sine.easeInOut',
                onComplete: () => {
                    completedAnimations++;
                    if (completedAnimations === cards.length && onComplete) {
                        onComplete();
                    }
                }
            });
        });
    }
    
    // Explosion animation - cards blast outward from center
    animateCardsExplosion(cards, onComplete = null) {
        let completedAnimations = 0;
        
        cards.forEach((card, index) => {
            const angle = (index / cards.length) * Math.PI * 2;
            const distance = 400 + Math.random() * 200;
            const targetX = this.centerX + Math.cos(angle) * distance;
            const targetY = this.centerY + Math.sin(angle) * distance;
            
            this.scene.tweens.add({
                targets: card.container,
                x: targetX,
                y: targetY,
                rotation: angle + Math.PI * 4,
                scaleX: 0.5,
                scaleY: 0.5,
                alpha: 0.8,
                duration: 1000,
                delay: 0, // All at once for explosion effect
                ease: 'Power3.easeOut',
                onComplete: () => {
                    completedAnimations++;
                    if (completedAnimations === cards.length && onComplete) {
                        onComplete();
                    }
                }
            });
        });
    }
    
    // Utility method to stop all running animations
    stopAllAnimations() {
        this.scene.tweens.killAll();
    }
    
    // Method to get available animation types
    getAvailableAnimations() {
        return ['scatter', 'spiral', 'bounce', 'slide', 'wave', 'explosion'];
    }
    
    // Method to get a random animation type
    getRandomAnimation() {
        const animations = this.getAvailableAnimations();
        return animations[Math.floor(Math.random() * animations.length)];
    }
}
