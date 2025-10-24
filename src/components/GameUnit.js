/**
 * Base class for all game units
 * Represents a fantasy unit with combat stats
 */
class GameUnit {
    constructor(name, health, attack, armour, description = '') {
        this.name = name;
        this.health = health;
        this.attack = attack;
        this.armour = armour;
        this.description = description;
    }
    
    /**
     * Get formatted display name for cards
     */
    getDisplayName() {
        return this.name;
    }
    
    /**
     * Get combat stats as formatted string
     */
    getStats() {
        return `HP: ${this.health} | ATK: ${this.attack} | ARM: ${this.armour}`;
    }
    
    /**
     * Get full unit info including stats
     */
    getFullInfo() {
        return `${this.name}\n${this.getStats()}`;
    }
    
    /**
     * Calculate damage dealt to another unit
     */
    calculateDamage(targetUnit) {
        const baseDamage = this.attack;
        const mitigatedDamage = Math.max(1, baseDamage - targetUnit.armour);
        return mitigatedDamage;
    }
    
    /**
     * Take damage from an attack
     */
    takeDamage(damage) {
        this.health = Math.max(0, this.health - damage);
        return this.health <= 0;
    }
    
    /**
     * Check if unit is alive
     */
    isAlive() {
        return this.health > 0;
    }
    
    /**
     * Create a copy of this unit (useful for game instances)
     */
    clone() {
        return new this.constructor();
    }
}

/**
 * Dragon Knight - Heavy melee unit with high health and armor
 */
class DragonKnight extends GameUnit {
    constructor() {
        super(
            'Dragon Knight',
            120,  // High health
            85,   // Good attack
            25,   // High armor
            'Elite heavy cavalry riding armored dragons'
        );
    }
}

/**
 * Elven Archer - Ranged unit with high attack but low armor
 */
class ElvenArcher extends GameUnit {
    constructor() {
        super(
            'Elven Archer',
            70,   // Moderate health
            95,   // High attack
            10,   // Low armor
            'Swift archers with deadly precision'
        );
    }
}

/**
 * Dwarven Ironbreaker - Tank unit with highest armor
 */
class DwarvenIronbreaker extends GameUnit {
    constructor() {
        super(
            'Dwarven Ironbreaker',
            100,  // Good health
            70,   // Moderate attack
            35,   // Highest armor
            'Heavily armored dwarven warriors'
        );
    }
}

/**
 * War Wizard - Magical unit with high attack but very low armor
 */
class WarWizard extends GameUnit {
    constructor() {
        super(
            'War Wizard',
            60,   // Low health
            110,  // Highest attack
            5,    // Very low armor
            'Powerful spellcasters wielding destructive magic'
        );
    }
}

/**
 * Orc Berserker - High damage unit with moderate stats
 */
class OrcBerserker extends GameUnit {
    constructor() {
        super(
            'Orc Berserker',
            90,   // Good health
            90,   // High attack
            15,   // Low armor
            'Savage warriors driven by bloodlust'
        );
    }
}

/**
 * Pegasus Rider - Fast unit with balanced stats
 */
class PegasusRider extends GameUnit {
    constructor() {
        super(
            'Pegasus Rider',
            80,   // Moderate health
            80,   // Good attack
            20,   // Moderate armor
            'Aerial cavalry mounted on winged horses'
        );
    }
}

/**
 * Troll Siege Engine - Massive unit with high health but slow attack
 */
class TrollSiegeEngine extends GameUnit {
    constructor() {
        super(
            'Troll Siege Engine',
            150,  // Highest health
            60,   // Lower attack
            30,   // High armor
            'Massive trolls carrying siege equipment'
        );
    }
}

/**
 * Undead Necromancer - Support unit with life steal abilities
 */
class UndeadNecromancer extends GameUnit {
    constructor() {
        super(
            'Undead Necromancer',
            75,   // Moderate health
            75,   // Moderate attack
            12,   // Low armor
            'Dark sorcerers commanding undead legions'
        );
    }
    
    /**
     * Special ability: Life steal on attacks
     */
    calculateDamage(targetUnit) {
        const damage = super.calculateDamage(targetUnit);
        // Heal for 25% of damage dealt (capped at max health)
        const healing = Math.floor(damage * 0.25);
        this.health = Math.min(this.health + healing, 75); // 75 is base health
        return damage;
    }
}

// Export the classes for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        GameUnit,
        DragonKnight,
        ElvenArcher,
        DwarvenIronbreaker,
        WarWizard,
        OrcBerserker,
        PegasusRider,
        TrollSiegeEngine,
        UndeadNecromancer
    };
}
