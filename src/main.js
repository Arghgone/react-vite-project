import './style.css';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { initScrollVideo } from './scroll-video.js';
import { startBiography } from './biography.js';
import { init3DCards } from './projects.js';
import { initMatrixText } from './matrix-text.js';
import { initFeatures } from './features.js';
import { initVortex } from './vortex.js';

gsap.registerPlugin(ScrollTrigger);

console.log('Portfolio initialized');
initScrollVideo();
startBiography(gsap, ScrollTrigger);
init3DCards(gsap, ScrollTrigger);
initMatrixText(gsap, ScrollTrigger);
initFeatures(gsap, ScrollTrigger);
initVortex();

// Initialize Lenis for smooth scrolling
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smooth: true,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Scroll Intersection Observer
const observerOptions = {
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
    }
  });
}, observerOptions);

document.querySelectorAll('.section-title, .about-text p, .project-item, .contact-link').forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});
