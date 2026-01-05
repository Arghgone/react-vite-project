export function init3DCards(gsap, ScrollTrigger) {
    // --- 3D Card Tilt Logic (Aceternity style) ---
    const containers = document.querySelectorAll('.card-3d-container');

    containers.forEach(container => {
        const body = container.querySelector('.card-3d-body');

        container.addEventListener('mousemove', (e) => {
            const rect = container.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -10; // Max 10deg rotation
            const rotateY = ((x - centerX) / centerX) * 10;

            body.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        container.addEventListener('mouseleave', () => {
            body.style.transform = `rotateX(0deg) rotateY(0deg)`;
        });
    });

    // --- Scroll Animations (Staggered Entry) ---
    const rows = document.querySelectorAll('.build-row');

    rows.forEach((row, i) => {
        // Alternate direction: even (0) -> from left (-100), odd (1) -> from right (100)
        const xStart = i % 2 === 0 ? -100 : 100;

        gsap.fromTo(row,
            {
                opacity: 0,
                x: xStart,
                filter: 'blur(10px)'
            },
            {
                opacity: 1,
                x: 0,
                filter: 'blur(0px)',
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: row,
                    start: 'top 80%', // animate when top of row hits 80% viewport
                    end: 'top 50%',
                    scrub: 1 // smooth scrubbing
                }
            }
        );
    });
}
