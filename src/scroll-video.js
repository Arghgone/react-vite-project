import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initScrollVideo() {
    const root = document.querySelector('.hsv-root');
    if (!root) return;

    const container = document.querySelector('.hsv-media');
    const triggerEl = document.querySelector('[data-sticky-scroll]');
    const headline = document.querySelector('.hsv-headline');
    const overlayEl = document.querySelector('.hsv-overlay');
    const overlayContent = document.querySelector('.hsv-overlay-content');
    const overlayCaption = document.querySelector('.hsv-caption');

    // Create Darken Overlay
    const overlayDarken = document.createElement('div');
    Object.assign(overlayDarken.style, {
        position: 'absolute',
        inset: '0',
        background: 'rgba(0,0,0,0)',
        pointerEvents: 'none',
        zIndex: '1'
    });
    container.appendChild(overlayDarken);

    // Configuration
    const config = {
        initialSize: 360,
        targetWidth: '92vw',
        targetHeight: '92vh',
        borderRadius: 0,
        blur: 10
    };

    // Initial States
    gsap.set(container, {
        width: config.initialSize,
        height: config.initialSize,
        borderRadius: 20,
        clipPath: 'inset(0 0 0 0)'
    });

    gsap.set(overlayEl, { clipPath: 'inset(100% 0 0 0)' });
    gsap.set(overlayContent, { filter: `blur(${config.blur}px)`, scale: 1.05, y: 30 });
    gsap.set(overlayCaption, { y: 30 });

    // Main Timeline
    const mainTl = gsap.timeline({
        scrollTrigger: {
            trigger: triggerEl,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.1
        }
    });

    // Expansion Animation
    mainTl
        .to(container, {
            width: config.targetWidth,
            height: config.targetHeight,
            borderRadius: config.borderRadius,
            ease: 'expo.out'
        }, 0)
        .to(overlayDarken, {
            backgroundColor: 'rgba(0,0,0,0.4)',
            ease: 'power2.out'
        }, 0)
        .to(overlayEl, {
            clipPath: 'inset(0% 0 0 0)',
            backdropFilter: `blur(${config.blur}px)`,
            ease: 'expo.out'
        }, 0.35)
        .to(overlayCaption, { y: 0, ease: 'expo.out' }, 0.4)
        .to(overlayContent, {
            y: 0,
            filter: 'blur(0px)',
            scale: 1,
            ease: 'expo.out'
        }, 0.4);

    // Headline Exit Animation
    if (headline) {
        const heroTl = gsap.timeline({
            scrollTrigger: {
                trigger: headline,
                start: 'top top',
                end: 'top+=420 top',
                scrub: 1.1
            }
        });

        const elements = headline.querySelectorAll('.hsv-anim');
        elements.forEach((el, i) => {
            heroTl.to(el, {
                rotationX: 80,
                y: -36,
                scale: 0.86,
                opacity: 0,
                filter: 'blur(4px)',
                transformOrigin: 'center top',
                ease: 'power3.inOut'
            }, i * 0.08);
        });
    }
}
