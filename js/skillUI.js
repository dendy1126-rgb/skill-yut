// skillUI.js

/**
 * Skill Panel UI System
 * Supports selecting skills, targeting pieces, cooldown display, and status indicators.
 */

class SkillPanel {
    constructor() {
        this.skills = [];
        this.selectedSkill = null;
        this.cooldowns = {};
        this.targetedPieces = [];
    }

    addSkill(skill) {
        this.skills.push(skill);
        this.cooldowns[skill.name] = 0;
    }

    selectSkill(skillName) {
        this.selectedSkill = this.skills.find(skill => skill.name === skillName);
        console.log(`Selected skill: ${this.selectedSkill.name}`);
    }

    targetPiece(piece) {
        if (!this.targetedPieces.includes(piece)) {
            this.targetedPieces.push(piece);
            console.log(`Targeted piece: ${piece}`);
        }
    }

    useSkill() {
        if (this.selectedSkill && this.targetedPieces.length > 0) {
            this.cooldowns[this.selectedSkill.name] = this.selectedSkill.cooldown;
            console.log(`Using skill: ${this.selectedSkill.name} on ${this.targetedPieces.join(', ')}`);
            this.targetedPieces = []; // Clear targets after use
        } else {
            console.log('No skill selected or no targets available.');
        }
    }

    updateCooldowns() {
        for (const skillName in this.cooldowns) {
            if (this.cooldowns[skillName] > 0) {
                this.cooldowns[skillName]--;
                console.log(`Cooldown for ${skillName}: ${this.cooldowns[skillName]} seconds remaining`);
            }
        }
    }

    getStatusIndicators() {
        return Object.entries(this.cooldowns).map(([skill, time]) => ({ skill, remaining: time }));
    }
}

// Example usage
const skillPanel = new SkillPanel();
skillPanel.addSkill({ name: 'Fireball', cooldown: 5 });
skillPanel.addSkill({ name: 'Ice Blast', cooldown: 3 });

// Selecting a skill
skillPanel.selectSkill('Fireball');

// Targeting pieces
skillPanel.targetPiece('Enemy1');
skillPanel.targetPiece('Enemy2');

// Using selected skill
skillPanel.useSkill();

// Updating cooldowns
setInterval(() => {
    skillPanel.updateCooldowns();
}, 1000);

// Retrieving status indicators
setInterval(() => {
    console.log(skillPanel.getStatusIndicators());
}, 5000);
