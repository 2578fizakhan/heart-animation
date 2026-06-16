const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

const mouse = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    radius: 100
};

window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

class Particle {
    constructor(offsetX, offsetY) {

        this.offsetX = offsetX;
        this.offsetY = offsetY;

        this.x = mouse.x + offsetX;
        this.y = mouse.y + offsetY;

        this.size = Math.random() * 2 + 1;
        this.density = Math.random() * 15 + 5;
    }

    update() {

        const targetX = mouse.x + this.offsetX;
        const targetY = mouse.y + this.offsetY;

        const dx = targetX - this.x;
        const dy = targetY - this.y;

        this.x += dx * 0.08;
        this.y += dy * 0.08;

        const mx = mouse.x - this.x;
        const my = mouse.y - this.y;

        const distance = Math.sqrt(mx * mx + my * my);

        if (distance < mouse.radius) {

            const force = (mouse.radius - distance) / mouse.radius;

            this.x -= (mx / distance) * force * this.density * 2;
            this.y -= (my / distance) * force * this.density * 2;
        }
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);

        ctx.fillStyle = "#ff0033";
        ctx.shadowBlur = 20;
        ctx.shadowColor = "#ff0033";

        ctx.fill();
    }
}

function createHeart() {

    particles = [];

    const scale = 12;

    for (let t = 0; t < Math.PI * 2; t += 0.03) {

        const x = 16 * Math.pow(Math.sin(t), 3);

        const y =
            13 * Math.cos(t) -
            5 * Math.cos(2 * t) -
            2 * Math.cos(3 * t) -
            Math.cos(4 * t);

        particles.push(
            new Particle(
                x * scale,
                -y * scale
            )
        );
    }
}

function animate() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((particle) => {
        particle.update();
        particle.draw();
    });

    requestAnimationFrame(animate);
}

createHeart();
animate();

window.addEventListener("resize", () => {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});