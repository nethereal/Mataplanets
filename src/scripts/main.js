import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SceneManager } from './three/SceneManager';

gsap.registerPlugin(ScrollTrigger);

class App {
    constructor() {
        this.initScroll();
        this.initScene();
        this.initScrollAnimations();
        this.addEventListeners();
    }

    initScroll() {
        this.lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            wheelMultiplier: 1,
            smoothTouch: false,
            touchMultiplier: 2,
            infinite: false,
        });

        this.lenis.on('scroll', ScrollTrigger.update);

        gsap.ticker.add((time) => {
            this.lenis.raf(time * 1000);
        });

        gsap.ticker.lagSmoothing(0);
    }

    initScene() {
        console.log('Initializing Hadal Ridge WebGL Scene...');
        const canvas = document.getElementById('webgl-canvas');
        if (canvas) {
            this.sceneManager = new SceneManager(canvas);
        }
    }

    initScrollAnimations() {
        if (!this.sceneManager) return;

        // Progress tracker for the 3D scene (driven by scroll position)
        ScrollTrigger.create({
            trigger: 'main',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.1, 
            onUpdate: (self) => {
                this.sceneManager.setCameraProgress(self.progress);
            }
        });

        // SECTION LOCK MANAGER: Atomic Movement
        this.isAnimating = false;
        this.currentSection = 0;
        this.totalSections = 10;

        const goToSection = (index) => {
            if (this.isAnimating) return;
            const target = Math.max(0, Math.min(this.totalSections, index));
            if (target === this.currentSection) return;

            this.isAnimating = true;
            this.currentSection = target;

            // Use GSAP for the atomic scroll jump to ensure perfect synchronization
            gsap.to(window, {
                scrollTo: target * window.innerHeight,
                duration: 1.2,
                ease: "power4.inOut",
                overwrite: true,
                onComplete: () => {
                    // Small delay to prevent input bounce
                    setTimeout(() => { this.isAnimating = false; }, 200);
                }
            });
        };

        // Master Input Interceptor (Observer)
        import('gsap/Observer').then(({ Observer }) => {
            gsap.registerPlugin(Observer);
            
            Observer.create({
                target: window,
                type: 'wheel,touch,pointer',
                onUp: () => goToSection(this.currentSection + 1),
                onDown: () => goToSection(this.currentSection - 1),
                tolerance: 10,
                preventDefault: true
            });
        });

        // Keyboard Navigation (Prevent Default)
        window.addEventListener('keydown', (e) => {
            if (['ArrowDown', 'PageDown', ' '].includes(e.key)) {
                e.preventDefault();
                goToSection(this.currentSection + 1);
            }
            if (['ArrowUp', 'PageUp'].includes(e.key)) {
                e.preventDefault();
                goToSection(this.currentSection - 1);
            }
        }, { passive: false });
    }

    addEventListeners() {
        // Handle Mouse Parallax
        window.addEventListener('mousemove', (e) => {
            if (this.sceneManager) {
                this.sceneManager.onMouseMove(e.clientX, e.clientY);
            }
        });

        // Handle "INSIDE" keyboard sequence for Backstage Experience
        let keys = [];
        const secret = 'INSIDE';
        
        window.addEventListener('keydown', (e) => {
            keys.push(e.key.toUpperCase());
            keys = keys.slice(-secret.length);
            
            if (keys.join('') === secret) {
                this.toggleBackstage();
            }
        });
    }

    toggleBackstage() {
        console.log('Activating Backstage Experience...');
        this.backstageActive = !this.backstageActive;
        
        if (this.sceneManager) {
            this.sceneManager.toggleWireframe(this.backstageActive);
        }

        window.dispatchEvent(new CustomEvent('backstage-toggle', { 
            detail: { active: this.backstageActive } 
        }));
    }
}

// Start the application
window.addEventListener('DOMContentLoaded', () => {
    new App();
});
