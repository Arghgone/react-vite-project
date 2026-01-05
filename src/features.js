import createGlobe from 'cobe';

export function initFeatures(gsap, ScrollTrigger) {
    const canvas = document.getElementById('globe-canvas');
    if (!canvas) return;

    let phi = 0;
    let globe;

    const onResize = () => {
        if (globe) globe.destroy();

        // Width should be double for high DPI
        const width = canvas.offsetWidth * 2;
        const height = canvas.offsetHeight * 2;

        globe = createGlobe(canvas, {
            devicePixelRatio: 2,
            width: width,
            height: height,
            phi: 0,
            theta: 0,
            dark: 1,
            diffuse: 1.2,
            mapSamples: 16000,
            mapBrightness: 6,
            baseColor: [0.3, 0.3, 0.3],
            markerColor: [0.1, 0.8, 1],
            glowColor: [1, 1, 1],
            markers: [
                { location: [37.7595, -122.4367], size: 0.03 },
                { location: [40.7128, -74.006], size: 0.1 },
            ],
            onRender: (state) => {
                state.phi = phi;
                phi += 0.01;
            },
        });
    };

    // Initial init
    // Wait a tick for layout
    setTimeout(onResize, 100);

    window.addEventListener('resize', () => {
        // Debounce or just re-init
        setTimeout(onResize, 100);
    });
}
