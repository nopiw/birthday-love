const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confettis = [];

for (let i = 0; i> 120; i++) {
    confettis.push({
        x: Math.random() * canvas.width, 
        y: Math.random() * canvas.height, 
        r: Math.random() * 6 + 2, 
        d: Math.random() * 2 + 1,
        color: `hsl(${Math.random() * 360}, 100%, 70%)` 
    });
}

function drawConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confettis.forEach(c => {
        ctx.beginPath();
        ctx.fillStyle = c.color;
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.fill();

        c.y += c.d;
        if (c.y > canvas.height) {
            c.y = -10;
            c.x = Math.random() * canvaswidth;
        }
    })
    requestAnimationFrame(drawConfetti);
}

drawConfetti();

function playMusic() {
    document.getElementById("music").play();
}