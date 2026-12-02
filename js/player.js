
window.PulseRunner = window.PulseRunner || {};

window.PulseRunner.Player = class Player {

    constructor() {
        this.x = 80;
        this.y = 355;

        this.width = 35;
        this.height = 45;

        this.speed = 5.5;
        this.jumpPower = -13;
        this.gravity = 0.6;

        this.velocityY = 0;
        this.grounded = true;

        this.facing = 1;
        this.animation = 0;
        this.particles = [];
        this.isMoving = false;
    }

    update(keys, groundY, canMove) {

        this.isMoving = false;

        if (canMove) {

            if (keys["ArrowLeft"] || keys["a"]) {
                this.x -= this.speed;
                this.facing = -1;
                this.isMoving = true;
            }

            if (keys["ArrowRight"] || keys["d"]) {
                this.x += this.speed;
                this.facing = 1;
                this.isMoving = true;
            }

            if (
                (keys[" "] || keys["ArrowUp"] || keys["w"]) &&
                this.grounded
            ) {
                this.velocityY = this.jumpPower;
                this.grounded = false;
            }
        }

        // GRAVITY
        this.velocityY += this.gravity;
        this.y += this.velocityY;

        // GROUND COLLISION
        if (this.y + this.height >= groundY) {
            this.y = groundY - this.height;
            this.velocityY = 0;
            this.grounded = true;
        }

        // CANVAS BOUNDARIES
        if (this.x < 0) {
            this.x = 0;
        }

        if (this.x + this.width > 800) {
            this.x = 800 - this.width;
        }

        // ANIMATION
        if (this.isMoving && this.grounded) {
            this.animation += 0.25;
        }

        // ENERGY PARTICLES
        if (this.isMoving && Math.random() < 0.35) {
            this.particles.push({
                x: this.x + 17,
                y: this.y + 35,
                size: Math.random() * 3 + 1,
                life: 1
            });
        }

        this.particles.forEach(function(particle) {
            particle.x -= 1.5;
            particle.y += 0.4;
            particle.life -= 0.04;
        });

        this.particles = this.particles.filter(function(particle) {
            return particle.life > 0;
        });
    }

    draw(ctx) {

        // DRAW ENERGY PARTICLES
        this.particles.forEach(function(particle) {
            ctx.save();

            ctx.globalAlpha = particle.life;
            ctx.fillStyle = "#00eaff";
            ctx.shadowColor = "#00eaff";
            ctx.shadowBlur = 12;

            ctx.beginPath();
            ctx.arc(
                particle.x,
                particle.y,
                particle.size,
                0,
                Math.PI * 2
            );

            ctx.fill();
            ctx.restore();
        });

        ctx.save();

        // POSITION CHARACTER
        ctx.translate(this.x + this.width / 2, this.y);
        ctx.scale(this.facing, 1);

        const legMovement = this.isMoving && this.grounded
            ? Math.sin(this.animation) * 5
            : 0;

        const armMovement = this.isMoving && this.grounded
            ? Math.sin(this.animation) * 3
            : 0;

        // JETPACK FLAME
        if (!this.grounded) {

            ctx.shadowColor = "#ff8c00";
            ctx.shadowBlur = 18;

            ctx.fillStyle = "#ff9d00";

            ctx.beginPath();
            ctx.moveTo(-9, 27);
            ctx.lineTo(-4, 43 + Math.random() * 6);
            ctx.lineTo(0, 29);
            ctx.fill();

            ctx.fillStyle = "#ffffff";

            ctx.beginPath();
            ctx.moveTo(-7, 28);
            ctx.lineTo(-4, 37);
            ctx.lineTo(-2, 28);
            ctx.fill();
        }

        // BACKPACK
        ctx.shadowColor = "#00cfff";
        ctx.shadowBlur = 10;

        ctx.fillStyle = "#345b8c";
        ctx.fillRect(-18, 15, 7, 19);

        ctx.fillStyle = "#00eaff";
        ctx.fillRect(-17, 20, 4, 7);

        // LEFT ARM
        ctx.save();
        ctx.translate(-10, 22);
        ctx.rotate(armMovement * 0.05);

        ctx.fillStyle = "#8bdfff";
        ctx.fillRect(-3, 0, 7, 17);

        ctx.restore();

        // RIGHT ARM
        ctx.save();
        ctx.translate(10, 22);
        ctx.rotate(-armMovement * 0.05);

        ctx.fillStyle = "#8bdfff";
        ctx.fillRect(-3, 0, 7, 17);

        ctx.restore();

        // BODY
        ctx.fillStyle = "#b9eaff";
        ctx.fillRect(-10, 16, 20, 21);

        // BODY OUTLINE
        ctx.strokeStyle = "#00eaff";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(-10, 16, 20, 21);

        // CHEST ENERGY CORE
        ctx.shadowColor = "#00ffff";
        ctx.shadowBlur = 18;

        ctx.fillStyle = "#00ffff";

        ctx.beginPath();
        ctx.arc(0, 25, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#ffffff";

        ctx.beginPath();
        ctx.arc(0, 25, 2, 0, Math.PI * 2);
        ctx.fill();

        // HELMET
        ctx.shadowColor = "#00cfff";
        ctx.shadowBlur = 18;

        ctx.fillStyle = "#d7f5ff";

        ctx.beginPath();
        ctx.arc(0, 10, 14, 0, Math.PI * 2);
        ctx.fill();

        // HELMET VISOR
        ctx.fillStyle = "#102d55";

        ctx.beginPath();
        ctx.ellipse(0, 10, 10, 8, 0, 0, Math.PI * 2);
        ctx.fill();

        // VISOR LIGHT
        ctx.fillStyle = "#00eaff";
        ctx.shadowColor = "#00eaff";
        ctx.shadowBlur = 10;

        ctx.fillRect(2, 7, 5, 2);

        ctx.fillStyle = "#ffffff";
        ctx.fillRect(4, 6, 2, 2);

        // HELMET HIGHLIGHT
        ctx.shadowBlur = 0;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(-7, 1, 4, 2);

        // ANIMATED LEGS
        ctx.fillStyle = "#91dfff";

        ctx.fillRect(-9, 36 + legMovement, 7, 9);
        ctx.fillRect(2, 36 - legMovement, 7, 9);

        // BOOTS
        ctx.fillStyle = "#24528a";

        ctx.fillRect(-10, 42 + legMovement, 9, 4);
        ctx.fillRect(1, 42 - legMovement, 9, 4);

        // BOOT GLOW
        ctx.fillStyle = "#00eaff";
        ctx.fillRect(-9, 43 + legMovement, 7, 2);
        ctx.fillRect(2, 43 - legMovement, 7, 2);

        ctx.restore();
    }
};

console.log("Pulse Runner: Astronaut robot loaded!");
