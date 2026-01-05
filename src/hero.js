import * as THREE from 'three';
import gsap from 'gsap';

export function initHero() {
    const heroContainer = document.querySelector('#hero-canvas');
    if (!heroContainer) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    heroContainer.appendChild(renderer.domElement);

    // Geometry - Abstract Shapes
    const geometry = new THREE.IcosahedronGeometry(2, 2); // Detailed shape
    const material = new THREE.MeshNormalMaterial({
        wireframe: true,
    });

    const sphere = new THREE.Mesh(geometry, material);
    scene.add(sphere);

    // Particles
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 700;
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 15; // Spread out
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.02,
        color: 0xffffff,
        transparent: true,
        opacity: 0.8,
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    camera.position.z = 5;

    // Mouse interactivity
    let mouseX = 0;
    let mouseY = 0;

    window.addEventListener('mousemove', (event) => {
        mouseX = event.clientX / window.innerWidth - 0.5;
        mouseY = event.clientY / window.innerHeight - 0.5;
    });

    // Animation Loop
    const clock = new THREE.Clock(); // Gsaps tick

    const animate = () => {
        const elapsedTime = clock.getElapsedTime();

        // Rotate sphere
        sphere.rotation.y = elapsedTime * 0.1;
        sphere.rotation.x = mouseY * 0.5;
        sphere.rotation.y += mouseX * 0.5;

        // Pulse
        const scale = 1 + Math.sin(elapsedTime * 0.5) * 0.1;
        sphere.scale.set(scale, scale, scale);

        // Rotate particles
        particlesMesh.rotation.y = -elapsedTime * 0.05;
        particlesMesh.rotation.x = mouseY * 0.1;

        renderer.render(scene, camera);
        requestAnimationFrame(animate);
    };

    animate();

    // Resize handler
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}
