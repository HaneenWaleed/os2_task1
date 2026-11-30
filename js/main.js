// stars background
const canvas = document.getElementById("starsCanvas");
const ctx = canvas.getContext("2d");
let width, height;
function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);
const STAR_COUNT = 150;
const stars = [];
class Star {
    constructor() {
        this.baseX = Math.random() * width;
        this.baseY = Math.random() * height;
        this.x = this.baseX;
        this.y = this.baseY;
        if (Math.random() < 0.9) {
            this.size = Math.random() * 0.4 + 0.2;
        } else {
            this.size = Math.random() * 0.5 + 0.8;
        }
        this.opacity = Math.random();
        this.twinkle = Math.random() * Math.PI * 2;
        this.twinkleSpeed = Math.random() * 0.03 + 0.01;
        this.float = Math.random() < 0.2;
        this.floatRadius = Math.random() * 3 + 1;
        this.angle = Math.random() * Math.PI * 2;
        this.floatSpeed = Math.random() * 0.004 + 0.001;
        this.falling = Math.random() < 0.5;
        this.fallSpeed = Math.random() * 0.2 + 0.08;
    }
    update() {
        this.twinkle += this.twinkleSpeed;
        this.opacity = 0.2 + ((Math.sin(this.twinkle) + 1) / 2) * 0.8;
        if (this.float && !this.falling) {
            this.angle += this.floatSpeed;
            this.x =
                this.baseX +
                Math.cos(this.angle) * this.floatRadius;
            this.y =
                this.baseY +
                Math.sin(this.angle) * this.floatRadius;
        }
        if (this.falling) {
            this.y += this.fallSpeed;
            if (this.y > height + 20) {
                this.y = -20;
                this.x = Math.random() * width;
            }
        }
    }
    draw() {
        const pulse =
            this.size + Math.sin(this.twinkle) * 0.05;
        ctx.beginPath();
        ctx.fillStyle =
            `rgba(255,255,255,${this.opacity})`;
        ctx.shadowColor = "#ffffff";
        ctx.shadowBlur = this.size * 8;
        ctx.arc(
            this.x,
            this.y,
            pulse,
            0,
            Math.PI * 2
        );
        ctx.fill();
        ctx.shadowBlur = 0;
    }
}
for (let i = 0; i < STAR_COUNT; i++) {
    stars.push(new Star());
}
function animate() {
    ctx.clearRect(0, 0, width, height);
    stars.forEach(star => {
        star.update();
        star.draw();
    });
    requestAnimationFrame(animate);
}
animate();
// end stars background

// cursor light
let cursorLight = document.querySelector(".cursor-light");
let mouseX = -100;
let mouseY = -100;

let currentX = mouseX;
let currentY = mouseY;

window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

})

function animationCursor(){
    currentX += (mouseX - currentX)*0.1;
    currentY += (mouseY - currentY)*0.1;
    cursorLight.style.left = currentX + "px";
    cursorLight.style.top = currentY + "px";

    requestAnimationFrame(animationCursor);
}
animationCursor();
// end cursor light


// progress bar
const progressBar = document.querySelector(".pageHeight");
window.addEventListener("scroll",()=>{
    let scrollTop = window.scrollY;
    let totalHeight = document.documentElement.scrollHeight;
    let pageHeight = totalHeight - window.innerHeight;
    let process = (scrollTop / pageHeight) *100;
    progressBar.style.width = `${process}%`;
});