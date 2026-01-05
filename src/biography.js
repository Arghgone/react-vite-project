export function startBiography(gsap, ScrollTrigger) {
    const bigText = document.querySelector('.bio-huge-text');

    if (!bigText) return;

    // Animate text color/opacity on scroll
    // It starts dimmed (set in CSS) and lights up as you scroll
    gsap.fromTo(bigText,
        {
            color: '#333',
            y: 50,
            opacity: 0
        },
        {
            color: '#fff',
            y: 0,
            opacity: 1,
            scrollTrigger: {
                trigger: bigText,
                start: 'top 80%',
                end: 'top 40%',
                scrub: 1
            }
        }
    );

    // Parallax the image slightly inside its container
    const img = document.querySelector('.bio-overlap-image');
    if (img) {
        gsap.fromTo(img,
            { scale: 1.1 },
            {
                scale: 1,
                scrollTrigger: {
                    trigger: '.bio-visual-right',
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true
                }
            }
        );
    }
}
