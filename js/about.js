document.addEventListener("DOMContentLoaded", () => {
    // Select all major blocks on the about page
    const sections = document.querySelectorAll(".about-detailed, .quote-block, .timeline-item");
    
    sections.forEach((section, index) => {
        // Set initial invisible styles via JS to respect clean CSS rules
        section.style.opacity = "0";
        section.style.transform = "translateY(20px)";
        section.style.transition = "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)";
        
        // Stagger the animation so each item pops up slightly after the previous one
        setTimeout(() => {
            section.style.opacity = "1";
            section.style.transform = "translateY(0)";
        }, index * 200); // 200ms delay between elements
    });
});
document.addEventListener("DOMContentLoaded", () => {
    // --- Interactive Neon Anime Particles ---
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    
    // Set up style properties so canvas stays fixed in the background
    canvas.style.position = "fixed";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.width = "100vw";
    canvas.style.height = "100vh";
    canvas.style.zIndex = "1";             // Sits safely behind text cards but above the background gradient
    canvas.style.pointerEvents = "none";    // Lets clicks pass right through to buttons and links
    document.body.appendChild(canvas);

    let particlesArray = [];
    const colors = ['#a855f7', '#06b6d4', '#f472b6']; // Matches your theme: Neon Purple, Cyan, Sakura Pink

    // Adjust canvas layout if browser window size changes
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    // Particle Object Template
    class Particle {
        constructor(x, y) {
            this.x = x;
            this.y = y;
            this.size = Math.random() * 3 + 1; // Randomized sparkle size
            this.speedX = Math.random() * 2 - 1; // Subtle drifting sideways
            this.speedY = Math.random() * 2 - 1; // Subtle drifting vertically
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.alpha = 1; // Opacity tracking for smooth fade out
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.alpha -= 0.015; // Speed at which the sparkle fades away
            if (this.size > 0.2) this.size -= 0.05;
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = this.alpha;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            // Gives particles a brilliant anime glow effect matching your headers
            ctx.shadowBlur = 10;
            ctx.shadowColor = this.color;
            ctx.fill();
            ctx.restore();
        }
    }

    // Trigger particles whenever user moves their cursor across the layout
    window.addEventListener("mousemove", (event) => {
        // Only spawn a few particles per movement frame so it stays clean and subtle
        for (let i = 0; i < 2; i++) {
            particlesArray.push(new Particle(event.clientX, event.clientY));
        }
    });

    // Handle touch movements for mobile users
    window.addEventListener("touchmove", (event) => {
        if (event.touches.length > 0) {
            particlesArray.push(new Particle(event.touches[0].clientX, event.touches[0].clientY));
        }
    });

    // Main animation loop engine
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
            
            // Remove faded particles so your system memory stays perfectly clean
            if (particlesArray[i].alpha <= 0) {
                particlesArray.splice(i, 1);
                i--;
            }
        }
        requestAnimationFrame(animate);
    }
    animate();
});