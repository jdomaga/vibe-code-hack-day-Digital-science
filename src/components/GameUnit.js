/**
 * Base class for all game units
 * Represents a bird unit with ecological traits and visual assets
 */
class GameUnit {
    constructor(name, eggs, hunger, foraging, storage, description = '', imageKey = '') {
        this.name = name;
        this.eggs = eggs;           // Number of eggs the bird can lay
        this.hunger = hunger;       // How quickly the bird gets hungry
        this.foraging = foraging;   // Ability to find food
        this.storage = storage;     // Ability to store food/resources
        this.description = description;
        this.imageKey = imageKey; // Key for the image asset
    }
    
    /**
     * Get formatted display name for cards
     */
    getDisplayName() {
        return this.name;
    }
    
    /**
     * Get image key for asset loading
     */
    getImageKey() {
        return this.imageKey;
    }
    
    /**
     * Get ecological stats as formatted string
     */
    getStats() {
        return `Eggs: ${this.eggs} | Hunger: ${this.hunger} | Foraging: ${this.foraging} | Storage: ${this.storage}`;
    }
    
    /**
     * Get full unit info including stats
     */
    getFullInfo() {
        return `${this.name}\n${this.getStats()}`;
    }
    
    /**
     * Calculate foraging success rate
     */
    calculateForagingSuccess() {
        // Higher foraging means better success rate
        return Math.min(95, this.foraging * 2); // Cap at 95% success
    }
    
    /**
     * Calculate how much food can be stored
     */
    getStorageCapacity() {
        return this.storage * 10; // Each storage point = 10 food units
    }
    
    /**
     * Check if bird can survive (has low hunger)
     */
    canSurvive() {
        return this.hunger <= 80; // Survives if hunger is 80 or below
    }
    
    /**
     * Calculate reproduction potential
     */
    getReproductionRate() {
        return this.eggs; // Direct correlation with egg count
    }
    
    /**
     * Create a copy of this unit (useful for game instances)
     */
    clone() {
        return new this.constructor();
    }
}

/**
 * California Quail - Quick ground bird with balanced stats
 */
class CaliforniaQuail extends GameUnit {
    constructor() {
        super(
            'California Quail',
            12,   // Moderate egg production
            45,   // Moderate hunger level
            75,   // Good foraging ability
            60,   // Decent storage capacity
            'Swift ground birds with distinctive feather plumes',
            'californiaQuail' // Image key
        );
    }
}

/**
 * Bluejay - Intelligent aerial unit with high foraging
 */
class Bluejay extends GameUnit {
    constructor() {
        super(
            'Bluejay',
            8,    // Lower egg production
            35,   // Low hunger level
            95,   // Excellent foraging ability
            40,   // Lower storage capacity
            'Clever birds known for their intelligence and agility',
            'blujay' // Image key
        );
    }
}

/**
 * Hummingbird - Tiny but incredibly fast unit
 */
class Hummingbird extends GameUnit {
    constructor() {
        super(
            'Hummingbird',
            2,    // Very low egg production
            85,   // High hunger level (fast metabolism)
            110,  // Highest foraging ability
            15,   // Very low storage capacity
            'Tiny birds with incredible speed and precision',
            'hummingbird' // Image key
        );
    }
}

/**
 * Victoria Crown Pigeon - Majestic bird with high reproduction and storage
 */
class VictoriaCrownPigeon extends GameUnit {
    constructor() {
        super(
            'Victoria Crown Pigeon',
            18,   // High egg production
            25,   // Low hunger level
            70,   // Good foraging ability
            85,   // High storage capacity
            'Large, regal pigeons with impressive crowns',
            'victoriaCrownedPigeon' // Image key
        );
    }
}

/**
 * Turkey - Large ground bird with high storage capacity
 */
class Turkey extends GameUnit {
    constructor() {
        super(
            'Turkey',
            15,   // Good egg production
            40,   // Moderate hunger level
            50,   // Lower foraging ability
            95,   // Highest storage capacity
            'Large, sturdy ground birds with impressive size',
            'turkey' // Image key
        );
    }
}

/**
 * Penguin - Hardy aquatic bird with excellent survival traits
 */
class Penguin extends GameUnit {
    constructor() {
        super(
            'Penguin',
            10,   // Moderate egg production
            20,   // Very low hunger level (efficient)
            60,   // Moderate foraging ability
            90,   // Excellent storage capacity
            'Tough aquatic birds adapted to harsh conditions',
            'penguin' // Image key
        );
    }
}

/**
 * Robin - Common songbird with balanced abilities
 */
class Robin extends GameUnit {
    constructor() {
        super(
            'Robin',
            14,   // Good egg production
            50,   // Moderate hunger level
            80,   // High foraging ability
            45,   // Moderate storage capacity
            'Cheerful songbirds with surprising tenacity',
            'robin' // Image key
        );
    }
}

/**
 * Budgie - Small parrot with special communication abilities
 */
class Budgie extends GameUnit {
    constructor() {
        super(
            'Budgie',
            10,   // Moderate egg production
            55,   // Moderate hunger level
            65,   // Good foraging ability
            35,   // Lower storage capacity
            'Small, colorful parrots with remarkable intelligence',
            'budgie' // Image key
        );
    }
    
    /**
     * Special ability: Social Learning - improved foraging through communication
     */
    calculateForagingSuccess() {
        // Budgies get bonus foraging success due to social learning
        const baseSuccess = super.calculateForagingSuccess();
        const socialBonus = 15; // 15% bonus for social learning
        return Math.min(95, baseSuccess + socialBonus);
    }
}

// Export the classes for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        GameUnit,
        CaliforniaQuail,
        Bluejay,
        Hummingbird,
        VictoriaCrownPigeon,
        Turkey,
        Penguin,
        Robin,
        Budgie
    };
}
