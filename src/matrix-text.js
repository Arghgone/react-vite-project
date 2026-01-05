export function initMatrixText(gsap, ScrollTrigger) {
    const target = document.getElementById('matrix-target');
    if (!target) return;

    const text = "PROJECTS";
    const letterAnimationDuration = 500;
    const letterInterval = 100;

    // Helpers
    const getRandomChar = () => Math.random() > 0.5 ? "1" : "0";

    // Build DOM
    target.innerHTML = '';
    const charElements = [];
    text.split('').forEach(char => {
        const span = document.createElement('span');
        span.textContent = char; // Place holder
        span.className = 'matrix-char';
        // Initially hide or set to random? Let's just set to random start
        span.textContent = getRandomChar();
        target.appendChild(span);
        charElements.push({ span, finalChar: char, isSpace: char === ' ' });
    });

    const animate = () => {
        charElements.forEach((item, index) => {
            // Stagger start
            setTimeout(() => {
                if (item.isSpace) {
                    item.span.innerHTML = '&nbsp;';
                    return;
                }

                item.span.classList.add('is-matrix');

                // Flicker loop
                const interval = setInterval(() => {
                    item.span.textContent = getRandomChar();
                }, 50);

                // End loop
                setTimeout(() => {
                    clearInterval(interval);
                    item.span.textContent = item.finalChar;
                    item.span.classList.remove('is-matrix');
                    item.span.classList.add('is-final');
                }, letterAnimationDuration);

            }, index * letterInterval);
        });
    };

    // Trigger animation on scroll
    ScrollTrigger.create({
        trigger: '#projects-title',
        start: 'top 60%',
        onEnter: () => animate()
    });
}
