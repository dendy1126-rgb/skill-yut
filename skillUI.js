// skillUI.js

// Skill state management
let skills = [];
let selectedSkill = null;
let target = null;
let cooldowns = {};

// Function to initialize skills
function initSkills(skillList) {
    skills = skillList;
    renderSkillButtons();
}

// Function to render skill buttons
function renderSkillButtons() {
    const skillContainer = document.getElementById('skill-container');
    skillContainer.innerHTML = '';

    skills.forEach(skill => {
        const button = document.createElement('button');
        button.innerText = skill.name;
        button.onclick = () => selectSkill(skill);
        skillContainer.appendChild(button);
    });
}

// Function to select a skill
function selectSkill(skill) {
    if (cooldowns[skill.name]) {
        alert(`${skill.name} is on cooldown!`);
        return;
    }

    selectedSkill = skill;
    target = null; // Reset target on skill change
    console.log(`Selected skill: ${skill.name}`);
}

// Function to select a target
function selectTarget(targetEntity) {
    if (!selectedSkill) {
        alert('Please select a skill first.');
        return;
    }

    target = targetEntity;
    useSkill();
}

// Function to use the selected skill
function useSkill() {
    if (!target) {
        alert('No target selected!');
        return;
    }

    console.log(`Using skill: ${selectedSkill.name} on target: ${target.name}`);
    manageCooldown(selectedSkill);
}

// Function to manage cooldowns
function manageCooldown(skill) {
    cooldowns[skill.name] = true;
    setTimeout(() => {
        cooldowns[skill.name] = false;
        console.log(`${skill.name} is ready to use again.`);
    }, skill.cooldown);
}

// Initialize with example skills
const exampleSkills = [
    { name: 'Fireball', cooldown: 3000 },
    { name: 'Heal', cooldown: 2000 },
];

initSkills(exampleSkills);