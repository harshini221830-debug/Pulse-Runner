
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const groundY = 400;
const keys = {};

const Levels = window.PulseRunner.Levels;

let player;
let pulse;
let currentLevel;

let gameRunning = false;
let score = 0;
let lives = 3;
let timeLeft = 60;

let timerInterval = null;
let animationFrame = 0;
let frameCount = 0;
let collisionLocked = false;

// STAR FIELD
const stars = [];

for (let i = 0; i < 120; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        speed: Math.random() * 0.5 + 0.1
    });
}

// BACKGROUND THEMES
const themes = {
    moon: {
        top: "#06152f",
        bottom: "#174d76",
        planet: "#438fc1",
        glow: "#00dfff",
        nebula: "rgba(0,180,255,0.22)"
    },
    laser: {
        top: "#24091e",
        bottom: "#651b43",
        planet: "#e34b60",
        glow: "#ff365e",
        nebula: "rgba(255,35,85,0.25)"
    },
    asteroid: {
        top: "#111027",
        bottom: "#57304b",
        planet: "#b66b55",
        glow: "#ff9a52",
        nebula: "rgba(255,100,50,0.25)"
    },
    station: {
        top: "#071c36",
        bottom: "#193b59",
        planet: "#7aa9bd",
        glow: "#42eaff",
        nebula: "rgba(0,180,255,0.20)"
    },
    crystal: {
        top: "#170b38",
        bottom: "#421d6d",
        planet: "#a56aff",
        glow: "#d46aff",
        nebula: "rgba(180,70,255,0.25)"
    },
    twin: {
        top: "#080c36",
        bottom: "#37216c",
        planet: "#b68cff",
        glow: "#8d73ff",
        nebula: "rgba(100,70,255,0.28)"
    },
    nebula: {
        top: "#160716",
        bottom: "#49122c",
        planet: "#8c3658",
        glow: "#ff416e",
        nebula: "rgba(255,25,80,0.30)"
    },
    final: {
        top: "#100c2d",
        bottom: "#593c23",
        planet: "#ffcf65",
        glow: "#ffdc73",
        nebula: "rgba(255,170,50,0.28)"
    }
};

// DRAW PLANET
function drawPlanet(x, y, radius, color) {
    ctx.save();

    ctx.shadowColor = color;
    ctx.shadowBlur = 30;

    const gradient = ctx.createRadialGradient(
        x - radius * 0.3,
        y - radius * 0.3,
        2,
        x,
        y,
        radius
    );

    gradient.addColorStop(0, "#ffffff");
    gradient.addColorStop(0.2, color);
    gradient.addColorStop(1, "#100d35");

    ctx.fillStyle = gradient;

    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

    ctx.save();

    ctx.strokeStyle = color;
    ctx.globalAlpha = 0.6;
    ctx.lineWidth = 4;

    ctx.beginPath();
    ctx.ellipse(
        x, y, radius * 1.5, radius * 0.3,
        -0.2, 0, Math.PI * 2
    );
    ctx.stroke();

    ctx.restore();
}

// DRAW SPACE BACKGROUND
function drawSpaceBackground() {
    const theme = themes[currentLevel.theme] || themes.moon;

    const background = ctx.createLinearGradient(
        0, 0, 0, canvas.height
    );

    background.addColorStop(0, theme.top);
    background.addColorStop(1, theme.bottom);

    ctx.fillStyle = background;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const nebula = ctx.createRadialGradient(
        500, 180, 10,
        500, 180, 350
    );

    nebula.addColorStop(0, theme.nebula);
    nebula.addColorStop(1, "rgba(0,0,0,0)");

    ctx.fillStyle = nebula;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    stars.forEach(function(star) {
        star.y += star.speed;

        if (star.y > canvas.height) {
            star.y = 0;
            star.x = Math.random() * canvas.width;
        }

        ctx.fillStyle = "#ffffff";
        ctx.globalAlpha = 0.5 + Math.random() * 0.5;

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
    });

    ctx.globalAlpha = 1;

    drawPlanet(680, 110, 55, theme.planet);

    if (currentLevel.theme === "twin") {
        drawPlanet(120, 170, 30, "#ff8dba");
    }

    if (currentLevel.theme === "asteroid") {
        drawPlanet(150, 100, 25, "#d18c55");
    }

    if (currentLevel.theme === "crystal") {
        drawCrystalDecoration(120, 130);
        drawCrystalDecoration(740, 220);
    }

    if (currentLevel.theme === "station") {
        drawStationDecoration();
    }
}

// DECORATIVE CRYSTALS
function drawCrystalDecoration(x, y) {
    ctx.save();

    ctx.fillStyle = "#c879ff";
    ctx.shadowColor = "#e35bff";
    ctx.shadowBlur = 20;

    ctx.beginPath();
    ctx.moveTo(x, y - 25);
    ctx.lineTo(x + 12, y);
    ctx.lineTo(x, y + 25);
    ctx.lineTo(x - 12, y);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
}

// SPACE STATION DETAILS
function drawStationDecoration() {
    ctx.fillStyle = "#527c9c";
    ctx.fillRect(20, 200, 65, 12);
    ctx.fillRect(35, 185, 35, 40);

    ctx.fillStyle = "#00eaff";
    ctx.fillRect(25, 204, 12, 4);
    ctx.fillRect(55, 204, 12, 4);
}

// SPACE FLOOR
function drawSpaceFloor() {
    const theme = themes[currentLevel.theme] || themes.moon;

    const floor = ctx.createLinearGradient(
        0, groundY, 0, canvas.height
    );

    floor.addColorStop(0, theme.bottom);
    floor.addColorStop(1, "#08091d");

    ctx.fillStyle = floor;
    ctx.fillRect(0, groundY, canvas.width, 50);

    ctx.shadowColor = theme.glow;
    ctx.shadowBlur = 18;

    ctx.strokeStyle = theme.glow;
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.moveTo(0, groundY);
    ctx.lineTo(canvas.width, groundY);
    ctx.stroke();

    ctx.shadowBlur = 0;

    for (let x = 20; x < canvas.width; x += 70) {
        ctx.fillStyle = theme.glow;
        ctx.fillRect(x, groundY + 15, 25, 3);
    }
}

// DRAW SPIKES
function drawSpike(obstacle) {
    const x = obstacle.x;
    const y = obstacle.y;
    const w = obstacle.width;
    const h = obstacle.height;

    ctx.save();

    ctx.shadowColor = "#ff245d";
    ctx.shadowBlur = 18;

    const gradient = ctx.createLinearGradient(
        x, y, x, y + h
    );

    gradient.addColorStop(0, "#ffb3d1");
    gradient.addColorStop(1, "#d9004c");

    ctx.fillStyle = gradient;

    const spikeCount = Math.max(1, Math.floor(w / 15));
    const spikeWidth = w / spikeCount;

    ctx.beginPath();
    ctx.moveTo(x, y + h);

    for (let i = 0; i < spikeCount; i++) {
        ctx.lineTo(
            x + i * spikeWidth + spikeWidth / 2, y
        );
        ctx.lineTo(
            x + (i + 1) * spikeWidth, y + h
        );
    }

    ctx.closePath();
    ctx.fill();

    ctx.restore();
}

// DRAW LASERS
function drawLaser(obstacle) {
    const active = !pulse.isSafe;

    ctx.save();

    ctx.fillStyle = "#667b9b";
    ctx.fillRect(
        obstacle.x - 5,
        obstacle.y - 5,
        obstacle.width + 10,
        7
    );

    ctx.fillRect(
        obstacle.x - 5,
        obstacle.y + obstacle.height - 2,
        obstacle.width + 10,
        7
    );

    if (active) {
        ctx.shadowColor = "#ff1744";
        ctx.shadowBlur = 25;
        ctx.fillStyle = "#ff1744";
    } else {
        ctx.shadowColor = "#42ffcf";
        ctx.shadowBlur = 10;
        ctx.fillStyle = "rgba(66,255,207,0.35)";
    }

    ctx.fillRect(
        obstacle.x,
        obstacle.y,
        obstacle.width,
        obstacle.height
    );

    ctx.restore();
}

// DRAW ASTEROIDS
function drawAsteroid(obstacle) {
    const x = obstacle.x + obstacle.width / 2;
    const y = obstacle.y + obstacle.height / 2;

    ctx.save();

    ctx.translate(x, y);
    ctx.rotate(frameCount * 0.015);

    ctx.shadowColor = "#ff9a52";
    ctx.shadowBlur = 15;

    ctx.fillStyle = "#9a6850";

    ctx.beginPath();

    const radius = obstacle.width / 2;

    for (let i = 0; i < 9; i++) {
        const angle = (i / 9) * Math.PI * 2;
        const r = radius * (i % 2 === 0 ? 1 : 0.78);

        const px = Math.cos(angle) * r;
        const py = Math.sin(angle) * r;

        if (i === 0) {
            ctx.moveTo(px, py);
        } else {
            ctx.lineTo(px, py);
        }
    }

    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#59423e";

    ctx.beginPath();
    ctx.arc(-7, -4, 5, 0, Math.PI * 2);
    ctx.arc(7, 5, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
}

// DRAW ENERGY CRYSTALS
function drawEnergyCrystal(obstacle) {
    if (obstacle.collected) return;

    const centerX = obstacle.x + obstacle.width / 2;
    const centerY = obstacle.y + obstacle.height / 2;
    const pulseSize = Math.sin(frameCount * 0.08) * 3;

    ctx.save();

    ctx.translate(centerX, centerY);
    ctx.rotate(Math.sin(frameCount * 0.04) * 0.15);

    ctx.shadowColor = "#00ffff";
    ctx.shadowBlur = 20;

    ctx.fillStyle = "#00eaff";

    ctx.beginPath();
    ctx.moveTo(0, -14 - pulseSize);
    ctx.lineTo(10, 0);
    ctx.lineTo(0, 14 + pulseSize);
    ctx.lineTo(-10, 0);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(-2, -7, 4, 14);

    ctx.restore();
}

// DRAW PLATFORM
function drawPlatform(obstacle) {
    ctx.save();

    ctx.shadowColor = "#c56bff";
    ctx.shadowBlur = 15;

    ctx.fillStyle = "#783db7";
    ctx.fillRect(
        obstacle.x,
        obstacle.y,
        obstacle.width,
        obstacle.height
    );

    ctx.fillStyle = "#e2aaff";
    ctx.fillRect(
        obstacle.x,
        obstacle.y,
        obstacle.width,
        4
    );

    ctx.restore();
}

// DRAW ALL LEVEL OBJECTS
function drawObstacles() {
    currentLevel.obstacles.forEach(function(obstacle) {
        if (obstacle.type === "spike") drawSpike(obstacle);
        if (obstacle.type === "laser") drawLaser(obstacle);
        if (obstacle.type === "asteroid") drawAsteroid(obstacle);
        if (obstacle.type === "crystal") drawEnergyCrystal(obstacle);
        if (obstacle.type === "platform") drawPlatform(obstacle);
    });
}

// FINISH PORTAL
function drawGoalPortal() {
    const theme = themes[currentLevel.theme] || themes.moon;

    ctx.save();

    ctx.shadowColor = theme.glow;
    ctx.shadowBlur = 25;

    ctx.strokeStyle = theme.glow;
    ctx.lineWidth = 5;

    ctx.beginPath();
    ctx.ellipse(
        currentLevel.goal, 355, 22, 43,
        0, 0, Math.PI * 2
    );
    ctx.stroke();

    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.ellipse(
        currentLevel.goal, 355, 12, 32,
        0, 0, Math.PI * 2
    );
    ctx.stroke();

    ctx.restore();

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 13px Arial";
    ctx.textAlign = "center";
    ctx.fillText("EXIT", currentLevel.goal, 300);
    ctx.textAlign = "left";
}

// COMPLETE BACKGROUND
function drawBackground() {
    drawSpaceBackground();
    drawSpaceFloor();
    drawObstacles();
    drawGoalPortal();
}

// LOAD LEVEL
function loadLevel() {
    currentLevel = Levels.getCurrentLevel();

    player = new window.PulseRunner.Player();

    pulse = new window.PulseRunner.Pulse(
        currentLevel.safeDuration,
        currentLevel.dangerDuration
    );

    currentLevel.obstacles.forEach(function(obstacle) {
        obstacle.collected = false;

        if (obstacle.type === "asteroid") {
            obstacle.direction = obstacle.direction || 1;
        }
    });

    document.getElementById("level").textContent =
        "Level: " + currentLevel.id + " - " + currentLevel.name;

    document.getElementById("score").textContent =
        "Score: " + score;

    document.getElementById("lives").textContent =
        "Lives: " + lives;

    drawBackground();
    player.draw(ctx);
}

// UPDATE MOVING ASTEROIDS
function updateObstacles() {
    currentLevel.obstacles.forEach(function(obstacle) {
        if (obstacle.type !== "asteroid") return;

        obstacle.y += obstacle.speed * obstacle.direction;

        if (obstacle.y <= obstacle.minY) {
            obstacle.direction = 1;
        }

        if (obstacle.y >= obstacle.maxY) {
            obstacle.direction = -1;
        }
    });
}

// RECTANGLE COLLISION
function isColliding(a, b) {
    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );
}

// CHECK PLAYER COLLISIONS
function checkCollision() {
    if (collisionLocked) return false;

    for (const obstacle of currentLevel.obstacles) {

        if (obstacle.type === "crystal" && !obstacle.collected) {
            if (isColliding(player, obstacle)) {
                obstacle.collected = true;
                score += 25;

                document.getElementById("score").textContent =
                    "Score: " + score;
            }
            continue;
        }

        if (obstacle.type === "platform") continue;

        if (obstacle.type === "laser" && pulse.isSafe) continue;

        if (
            obstacle.type === "spike" ||
            obstacle.type === "laser" ||
            obstacle.type === "asteroid"
        ) {
            if (isColliding(player, obstacle)) {

                collisionLocked = true;
                lives--;

                document.getElementById("lives").textContent =
                    "Lives: " + lives;

                if (lives <= 0) {
                    endGame("MISSION FAILED!");
                } else {
                    loadLevel();

                    showMessage("LIFE LOST! TRY AGAIN!");

                    setTimeout(function() {
                        collisionLocked = false;

                        if (gameRunning) {
                            gameLoop();
                        }
                    }, 1000);
                }

                return true;
            }
        }
    }

    return false;
}

// SHOW MESSAGE
function showMessage(message) {
    drawBackground();
    player.draw(ctx);

    ctx.save();

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 27px Arial";
    ctx.textAlign = "center";
    ctx.shadowColor = "#00eaff";
    ctx.shadowBlur = 18;

    ctx.fillText(message, canvas.width / 2, 210);

    ctx.restore();
}

// LEVEL COMPLETE
function completeLevel() {
    gameRunning = false;
    clearInterval(timerInterval);

    score += 100;

    document.getElementById("score").textContent =
        "Score: " + score;

    if (currentLevel.id === 8) {
        showMessage("GALAXY SAVED! YOU WIN!");

        document.getElementById("startBtn").textContent =
            "PLAY AGAIN";
    } else {
        showMessage("LEVEL " + currentLevel.id + " COMPLETED!");

        Levels.unlockNextLevel();

        document.getElementById("startBtn").textContent =
            "NEXT LEVEL";
    }
}

// GAME OVER
function endGame(message) {
    gameRunning = false;
    collisionLocked = true;

    clearInterval(timerInterval);

    showMessage(message);

    document.getElementById("startBtn").textContent =
        "RESTART GAME";
}

// TIMER
function startTimer() {
    clearInterval(timerInterval);

    timerInterval = setInterval(function() {
        if (!gameRunning) return;

        timeLeft--;

        document.getElementById("timer").textContent =
            "Time: " + timeLeft;

        if (timeLeft <= 0) {
            endGame("TIME EXPIRED!");
        }
    }, 1000);
}

// ANIMATION FRAME
function gameLoop() {
    if (!gameRunning) return;

    frameCount++;

    pulse.update();
    updateObstacles();

    drawBackground();

    player.update(keys, groundY, pulse.isSafe);
    player.draw(ctx);

    pulse.drawStatus();

    if (checkCollision()) return;

    if (!gameRunning) return;

    if (player.x >= currentLevel.goal) {
        completeLevel();
        return;
    }

    animationFrame = requestAnimationFrame(gameLoop);
}

// KEYBOARD CONTROLS
document.addEventListener("keydown", function(event) {
    if (["ArrowLeft", "ArrowRight", "ArrowUp", " "].includes(event.key)) {
        event.preventDefault();
    }

    keys[event.key] = true;
});

document.addEventListener("keyup", function(event) {
    keys[event.key] = false;
});

// =========================================
// MOBILE TOUCH CONTROLS
// =========================================

function setupTouchButton(buttonId, key) {
    const button = document.getElementById(buttonId);

    if (!button) {
        console.log(buttonId + " not found!");
        return;
    }

    button.addEventListener("pointerdown", function(event) {
        event.preventDefault();

        keys[key] = true;

        button.setPointerCapture(event.pointerId);
    });

    button.addEventListener("pointerup", function(event) {
        event.preventDefault();

        keys[key] = false;
    });

    button.addEventListener("pointercancel", function() {
        keys[key] = false;
    });

    button.addEventListener("lostpointercapture", function() {
        keys[key] = false;
    });

    console.log(buttonId + " connected!");
}

setupTouchButton("leftBtn", "ArrowLeft");
setupTouchButton("rightBtn", "ArrowRight");
setupTouchButton("jumpBtn", "ArrowUp");

// START BUTTON
document.getElementById("startBtn").addEventListener("click", function() {
    if (gameRunning) return;

    const buttonText = this.textContent;

    if (
        buttonText === "RESTART GAME" ||
        buttonText === "PLAY AGAIN"
    ) {
        score = 0;
        lives = 3;
        timeLeft = 60;
        collisionLocked = false;

        Levels.restartLevel();
    }

    document.getElementById("timer").textContent =
        "Time: " + timeLeft;

    loadLevel();

    gameRunning = true;
    collisionLocked = false;

    this.textContent = "GAME RUNNING";

    startTimer();
    gameLoop();
});

// INITIALIZE
loadLevel();
pulse.drawStatus();

console.log("Pulse Runner: Keyboard and mobile controls loaded!");
