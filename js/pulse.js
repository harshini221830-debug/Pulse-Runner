
window.PulseRunner = window.PulseRunner || {};

window.PulseRunner.Pulse = class Pulse {

    constructor(safeDuration = 3000, dangerDuration = 2000) {
        this.safeDuration = safeDuration;
        this.dangerDuration = dangerDuration;
        this.startTime = performance.now();
        this.isSafe = true;
    }

    update() {
        const currentTime = performance.now();
        const cycleDuration = this.safeDuration + this.dangerDuration;
        const elapsed = (currentTime - this.startTime) % cycleDuration;

        this.isSafe = elapsed < this.safeDuration;
    }

    drawStatus() {
        const status = document.getElementById("pulseStatus");

        if (this.isSafe) {
            status.textContent = "⚡ SAFE WINDOW";
            status.style.color = "#00ff99";
        } else {
            status.textContent = "⚠ DANGER WINDOW";
            status.style.color = "#ff4444";
        }
    }

    reset(safeDuration, dangerDuration) {
        this.safeDuration = safeDuration;
        this.dangerDuration = dangerDuration;
        this.startTime = performance.now();
        this.isSafe = true;
    }
};

console.log("Pulse Runner: Pulse system loaded!");
