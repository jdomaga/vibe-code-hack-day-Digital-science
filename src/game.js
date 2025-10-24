// Main game configuration and initialization
class CardMatchingGame {
    constructor() {
        this.config = {
            type: Phaser.AUTO,
            width: 800,
            height: 800, // Increased from 600 to 800 to accommodate UI elements
            parent: 'game', // This corresponds to the div id in HTML
            backgroundColor: '#34495e',
            physics: {
                default: 'arcade',
                arcade: {
                    gravity: { y: 0 }, // No gravity needed for card game
                    debug: false
                }
            },
            scene: [GameScene] // We'll create this scene next
        };
        
        // Initialize the game
        this.game = new Phaser.Game(this.config);
        
        // Game state
        this.gameState = {
            difficulty: 'easy', // easy, medium, hard
            gridSize: { easy: { rows: 2, cols: 3 }, medium: { rows: 3, cols: 4 }, hard: { rows: 4, cols: 5 } },
            currentGrid: null,
            flippedCards: [],
            matchedPairs: 0,
            totalPairs: 0,
            gameWon: false
        };
    }
    
    // Get grid dimensions based on difficulty
    getGridDimensions(difficulty = 'easy') {
        return this.gameState.gridSize[difficulty];
    }
    
    // Calculate total pairs needed for victory
    calculateTotalPairs(difficulty = 'easy') {
        const { rows, cols } = this.getGridDimensions(difficulty);
        return (rows * cols) / 2;
    }
}

// Initialize the game when the page loads
window.addEventListener('load', () => {
    window.cardGame = new CardMatchingGame();
});
