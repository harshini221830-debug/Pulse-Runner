
window.PulseRunner = window.PulseRunner || {};

window.PulseRunner.Levels = {

    currentLevel: 0,
    unlockedLevel: 1,

    data: [

        {
            id: 1,
            name: "First Contact",
            description: "Explore the mysterious blue moon.",
            theme: "moon",
            difficulty: "Easy",
            safeDuration: 3000,
            dangerDuration: 2000,
            energy: 100,
            goal: 740,
            obstacles: [
                { type: "spike", x: 240, y: 375, width: 45, height: 25 },
                { type: "spike", x: 430, y: 375, width: 45, height: 25 },
                { type: "crystal", x: 330, y: 325, width: 20, height: 25 }
            ]
        },

        {
            id: 2,
            name: "Laser Planet",
            description: "Escape the dangerous red planet.",
            theme: "laser",
            difficulty: "Easy",
            safeDuration: 2800,
            dangerDuration: 2200,
            energy: 90,
            goal: 740,
            obstacles: [
                { type: "spike", x: 190, y: 375, width: 45, height: 25 },
                { type: "laser", x: 350, y: 310, width: 12, height: 90 },
                { type: "crystal", x: 285, y: 320, width: 20, height: 25 },
                { type: "spike", x: 520, y: 375, width: 55, height: 25 }
            ]
        },

        {
            id: 3,
            name: "Asteroid Galaxy",
            description: "Navigate through a dangerous asteroid field.",
            theme: "asteroid",
            difficulty: "Medium",
            safeDuration: 2600,
            dangerDuration: 2400,
            energy: 85,
            goal: 740,
            obstacles: [
                { type: "asteroid", x: 230, y: 300, width: 42, height: 42, speed: 2, minY: 250, maxY: 350, direction: 1 },
                { type: "spike", x: 390, y: 375, width: 50, height: 25 },
                { type: "asteroid", x: 550, y: 290, width: 38, height: 38, speed: 3, minY: 240, maxY: 345, direction: -1 },
                { type: "crystal", x: 450, y: 300, width: 20, height: 25 }
            ]
        },

        {
            id: 4,
            name: "Space Station",
            description: "Escape the abandoned space station.",
            theme: "station",
            difficulty: "Medium",
            safeDuration: 2300,
            dangerDuration: 2700,
            energy: 80,
            goal: 740,
            obstacles: [
                { type: "laser", x: 210, y: 300, width: 12, height: 100 },
                { type: "spike", x: 310, y: 375, width: 55, height: 25 },
                { type: "laser", x: 440, y: 280, width: 12, height: 120 },
                { type: "asteroid", x: 580, y: 300, width: 45, height: 45, speed: 2, minY: 270, maxY: 340, direction: 1 }
            ]
        },

        {
            id: 5,
            name: "Crystal Planet",
            description: "Cross the glowing crystal world.",
            theme: "crystal",
            difficulty: "Hard",
            safeDuration: 2200,
            dangerDuration: 2800,
            energy: 75,
            goal: 740,
            obstacles: [
                { type: "spike", x: 160, y: 375, width: 50, height: 25 },
                { type: "platform", x: 270, y: 330, width: 90, height: 15 },
                { type: "asteroid", x: 400, y: 285, width: 40, height: 40, speed: 3, minY: 260, maxY: 350, direction: 1 },
                { type: "spike", x: 510, y: 375, width: 60, height: 25 },
                { type: "crystal", x: 620, y: 310, width: 20, height: 25 }
            ]
        },

        {
            id: 6,
            name: "Twin Galaxy",
            description: "Survive the two-planet energy storm.",
            theme: "twin",
            difficulty: "Hard",
            safeDuration: 1800,
            dangerDuration: 3200,
            energy: 70,
            goal: 740,
            obstacles: [
                { type: "spike", x: 140, y: 375, width: 55, height: 25 },
                { type: "laser", x: 260, y: 290, width: 12, height: 110 },
                { type: "asteroid", x: 370, y: 285, width: 42, height: 42, speed: 4, minY: 240, maxY: 340, direction: 1 },
                { type: "spike", x: 500, y: 375, width: 55, height: 25 },
                { type: "laser", x: 630, y: 300, width: 12, height: 100 }
            ]
        },

        {
            id: 7,
            name: "Dark Nebula",
            description: "Escape the dangerous dark universe.",
            theme: "nebula",
            difficulty: "Very Hard",
            safeDuration: 1600,
            dangerDuration: 3400,
            energy: 50,
            goal: 740,
            obstacles: [
                { type: "asteroid", x: 160, y: 290, width: 45, height: 45, speed: 4, minY: 240, maxY: 350, direction: 1 },
                { type: "spike", x: 280, y: 375, width: 60, height: 25 },
                { type: "laser", x: 400, y: 270, width: 14, height: 130 },
                { type: "asteroid", x: 530, y: 280, width: 45, height: 45, speed: 5, minY: 240, maxY: 350, direction: -1 },
                { type: "spike", x: 650, y: 375, width: 50, height: 25 },
                { type: "crystal", x: 330, y: 310, width: 20, height: 25 }
            ]
        },

        {
            id: 8,
            name: "Final Galaxy",
            description: "Complete the ultimate cosmic challenge.",
            theme: "final",
            difficulty: "Extreme",
            safeDuration: 1300,
            dangerDuration: 3700,
            energy: 40,
            goal: 740,
            obstacles: [
                { type: "spike", x: 130, y: 375, width: 55, height: 25 },
                { type: "laser", x: 240, y: 270, width: 14, height: 130 },
                { type: "asteroid", x: 340, y: 280, width: 48, height: 48, speed: 5, minY: 240, maxY: 350, direction: 1 },
                { type: "spike", x: 450, y: 375, width: 65, height: 25 },
                { type: "laser", x: 560, y: 260, width: 14, height: 140 },
                { type: "asteroid", x: 650, y: 285, width: 48, height: 48, speed: 6, minY: 240, maxY: 350, direction: -1 },
                { type: "crystal", x: 510, y: 300, width: 20, height: 25 }
            ]
        }
    ],

    getCurrentLevel: function() {
        return this.data[this.currentLevel];
    },

    unlockNextLevel: function() {
        if (this.currentLevel < 7) {
            this.currentLevel++;

            this.unlockedLevel = Math.max(
                this.unlockedLevel,
                this.currentLevel + 1
            );

            return this.getCurrentLevel();
        }

        return null;
    },

  restartLevel: function() {
    this.currentLevel = 0;
    return this.getCurrentLevel();

},

    selectLevel: function(levelNumber) {
        if (levelNumber >= 1 && levelNumber <= this.unlockedLevel) {
            this.currentLevel = levelNumber - 1;
            return this.getCurrentLevel();
        }

        return null;
    }
};

console.log("Pulse Runner: All 8 themed levels loaded!");
