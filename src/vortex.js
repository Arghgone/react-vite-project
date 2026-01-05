export function initVortex() {
    const canvas = document.getElementById('vortex-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];

    const particleCount = 200;
    const particlePropCount = 9;
    const particlePropsLength = particleCount * particlePropCount;
    const rangeY = 100;
    const baseTTL = 50;
    const rangeTTL = 150;
    const baseSpeed = 0.1;
    const rangeSpeed = 2;
    const baseRadius = 1;
    const rangeRadius = 4;
    const baseHue = 220;
    const rangeHue = 100;
    const noiseSteps = 8;
    const xOff = 0.00125;
    const yOff = 0.00125;
    const zOff = 0.0005;
    const backgroundColor = 'hsla(260,40%,5%,1)';

    let tick = 0;
    // Simplex noise would be better, but simple math swirl works for minimal dependency if needed.
    // Using simple radial vortex logic for now to avoid large noise deps imports manually.

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }

    function initParticles() {
        tick = 0;
        particles = [];
        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: 0,
                vy: 0,
                life: Math.random() * rangeTTL + baseTTL,
                hue: baseHue + Math.random() * rangeHue,
                size: baseRadius + Math.random() * rangeRadius
            });
        }
    }

    function draw() {
        tick++;
        ctx.fillStyle = backgroundColor;
        ctx.fillRect(0, 0, width, height);

        ctx.save();

        // Swirling logic
        const cx = width / 2;
        const cy = height / 2;

        particles.forEach((p, i) => {
            // Calculate distance from center
            const dx = p.x - cx;
            const dy = p.y - cy;
            const dist = Math.sqrt(dx * dx + dy * dy);

            // Swirl force
            const angle = Math.atan2(dy, dx) + (0.02 * (1000 / (dist + 100)));
            const targetX = cx + Math.cos(angle) * dist;
            const targetY = cy + Math.sin(angle) * dist;

            // Move towards target
            p.x += (targetX - p.x) * 0.1;
            p.y += (targetY - p.y) * 0.1;

            // Slight inward pull for black hole effect or outward for nebula
            // Let's do slight mix

            // Draw
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${p.hue}, 50%, 50%, 0.8)`;
            ctx.fill();
            ctx.closePath();

            // Regenerate if out of bounds (optional) 
            // p.life--;
        });

        ctx.restore();
        requestAnimationFrame(draw);
    }

    window.addEventListener('resize', resize);
    resize();
    initParticles();
    draw();
}
