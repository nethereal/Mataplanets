import * as THREE from 'three';
import { GLTFLoader } from 'three-stdlib';
import gsap from 'gsap';
import { 
    vertexShader as starVertex, 
    fragmentShader as starFragment, 
    sunGlowVertex, 
    sunGlowFragment,
    ringVertex,
    ringFragment
} from '../../glsl/stars/shaders.js';

export class SceneManager {
    constructor(canvas) {
        this.canvas = canvas;
        this.mouse = { x: 0, y: 0 };
        this.targetMouse = { x: 0, y: 0 };
        this.cameraPath = null;
        this.targetPath = null;
        this.planets = {};
        this.init();
        this.animate();
    }

    init() {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color('#000002');
        // Extreme fog range to eliminate 'fading in' effect while maintaining starfield contrast
        this.scene.fog = new THREE.Fog('#000002', 1000, 100000);

        // Standard 45 FOV and MASSIVE Far plane for stars (200k)
        this.camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 10, 200000);
        this.camera.position.set(0, 0, 800);
        
        this.renderer = new THREE.WebGLRenderer({
            canvas: this.canvas, alpha: true, antialias: true, powerPreference: 'high-performance'
        });
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.0;
        this.renderer.outputColorSpace = THREE.SRGBColorSpace;

        // Cinematic Lighting: Low Ambient for deep space contrast
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.1);
        this.scene.add(ambientLight);

        // SUN LIGHT: High-intensity warm light
        this.sunLight = new THREE.PointLight(0xfff5ee, 25, 200000, 1.2);
        this.sunLight.position.set(0, 0, 0);
        this.scene.add(this.sunLight);

        // Headlight for Heroic Framing
        this.dirLight = new THREE.DirectionalLight(0xffffff, 1.8);
        this.scene.add(this.dirLight);
        this.scene.add(this.dirLight.target);

        this.scene.add(this.camera);

        this.createStarfield();
        this.createPathSplines();
        this.loadPlanets();

        window.addEventListener('resize', () => this.onWindowResize());
    }

    createPathSplines() {
        // High-isolation hotspots: Standardized corners with major breathing room
        // SYNC: 'start' and 'sun' share the same position to defer outward movement
        this.hotspots = [
            { id: 'start', scrollP: 0.0, pos: new THREE.Vector3(0, 0, 0), offset: new THREE.Vector3(800, 400, 3000), scale: 1.0 },
            { id: 'sun', scrollP: 0.1, pos: new THREE.Vector3(0, 0, 0), offset: new THREE.Vector3(800, 400, 3000), scale: 1.0 },
            { id: 'mercury', scrollP: 0.2, pos: new THREE.Vector3(1500, 500, -8000), offset: new THREE.Vector3(-400, 200, 1500), scale: 0.25 },
            { id: 'venus', scrollP: 0.3, pos: new THREE.Vector3(-2000, -800, -16000), offset: new THREE.Vector3(500, -250, 2000), scale: 0.35 },
            { id: 'earth', scrollP: 0.4, pos: new THREE.Vector3(2500, 1000, -24000), offset: new THREE.Vector3(-600, 300, 2500), scale: 0.45 },
            { id: 'mars', scrollP: 0.5, pos: new THREE.Vector3(-3000, -1200, -32000), offset: new THREE.Vector3(500, -250, 2200), scale: 0.4 },
            { id: 'jupiter', scrollP: 0.6, pos: new THREE.Vector3(4000, 2000, -42000), offset: new THREE.Vector3(-1500, 600, 5000), scale: 2.2 },
            { id: 'saturn', scrollP: 0.7, pos: new THREE.Vector3(-5000, -2500, -54000), offset: new THREE.Vector3(1800, -700, 6000), scale: 1.8 },
            { id: 'nodes', scrollP: 0.8, pos: new THREE.Vector3(6000, 3000, -66000), offset: new THREE.Vector3(-1000, 400, 4000), scale: 1.0 },
            { id: 'ngo', scrollP: 0.9, pos: new THREE.Vector3(-7000, -3500, -78000), offset: new THREE.Vector3(1200, -500, 4500), scale: 1.0 },
            { id: 'footer', scrollP: 1.0, pos: new THREE.Vector3(0, 0, -90000), offset: new THREE.Vector3(0, 0, 5000), scale: 1.0 }
        ];

        // BUILD SMOOTH SPLINES: 11 Points for 11 Snap Positions (0.0 to 1.0)
        const camPoints = [];
        const lookPoints = [];

        this.hotspots.forEach(h => {
            camPoints.push(h.pos.clone().add(h.offset));
            lookPoints.push(h.pos.clone());
        });

        this.cameraSpline = new THREE.CatmullRomCurve3(camPoints, false, 'catmullrom', 0.5);
        this.lookAtSpline = new THREE.CatmullRomCurve3(lookPoints, false, 'catmullrom', 0.5);

        this.targetProgress = 0;
        this.currentProgress = 0;
        this.currentLookAt = new THREE.Vector3(0, 0, 0);
    }

    loadPlanets() {
        const texLoader = new THREE.TextureLoader();
        
        this.hotspots.forEach(h => {
            if (h.id === 'start' || h.id === 'nodes' || h.id === 'ngo' || h.id === 'footer') return;

            let material;
            let geometry = new THREE.SphereGeometry(h.scale * 400, 64, 64);

            switch(h.id) {
                case 'sun':
                    material = new THREE.MeshBasicMaterial({ map: texLoader.load('/textures/8k_sun.jpg') });
                    break;
                case 'mercury':
                    material = new THREE.MeshStandardMaterial({ map: texLoader.load('/textures/8k_mercury.jpg'), roughness: 0.8 });
                    break;
                case 'venus':
                    material = new THREE.MeshStandardMaterial({ map: texLoader.load('/textures/8k_venus_surface.jpg'), roughness: 0.9 });
                    break;
                case 'earth':
                    material = new THREE.MeshStandardMaterial({ 
                        map: texLoader.load('/textures/8k_earth_daymap.jpg'), 
                        roughness: 0.7, metalness: 0.1 
                    });
                    // Earth Cloud Layer: High Visibility Alpha mapping
                    const cloudGeo = new THREE.SphereGeometry(h.scale * 415, 64, 64);
                    const cloudTex = texLoader.load('/textures/8k_earth_clouds.jpg');
                    const cloudMat = new THREE.MeshStandardMaterial({ 
                        map: cloudTex,
                        alphaMap: cloudTex, 
                        transparent: true, 
                        opacity: 1.0, // Full opacity for the cloud parts
                        depthWrite: false
                    });
                    const clouds = new THREE.Mesh(cloudGeo, cloudMat);
                    clouds.position.copy(h.pos);
                    this.scene.add(clouds);
                    this.planets['earth_clouds'] = clouds;
                    break;
                case 'mars':
                    material = new THREE.MeshStandardMaterial({ map: texLoader.load('/textures/8k_mars.jpg'), roughness: 0.9 });
                    break;
                case 'jupiter':
                    material = new THREE.MeshStandardMaterial({ map: texLoader.load('/textures/8k_jupiter.jpg'), roughness: 0.8 });
                    break;
                case 'saturn':
                    material = new THREE.MeshStandardMaterial({ map: texLoader.load('/textures/8k_saturn.jpg'), roughness: 0.8 });
                    // Procedural Saturn Rings: Accurate Mapping
                    const ringGeo = new THREE.RingGeometry(h.scale * 550, h.scale * 1000, 128);
                    const ringMat = new THREE.ShaderMaterial({ 
                        uniforms: { uNoise: { value: texLoader.load('/textures/noise.png') } },
                        vertexShader: ringVertex,
                        fragmentShader: ringFragment,
                        side: THREE.DoubleSide, 
                        transparent: true
                    });
                    const rings = new THREE.Mesh(ringGeo, ringMat);
                    rings.position.copy(h.pos);
                    rings.rotation.x = Math.PI / 2.2;
                    this.scene.add(rings);
                    this.planets['saturn_rings'] = rings;
                    break;
            }

            const model = new THREE.Mesh(geometry, material);
            model.position.copy(h.pos);
            this.scene.add(model);
            this.planets[h.id] = model;

            if (h.id === 'sun') {
                const glowSize = h.scale * 1200;
                const sunGlowGeo = new THREE.SphereGeometry(glowSize, 64, 64);
                const sunMat = new THREE.ShaderMaterial({
                    uniforms: { 
                        uColor: { value: new THREE.Color(0xffaa44) },
                        uSunPos: { value: h.pos.clone() },
                        uGlowRadius: { value: glowSize }
                    },
                    vertexShader: sunGlowVertex,
                    fragmentShader: sunGlowFragment,
                    transparent: true,
                    side: THREE.BackSide,
                    blending: THREE.AdditiveBlending,
                    depthWrite: false
                });
                this.sunGlowMesh = new THREE.Mesh(sunGlowGeo, sunMat);
                this.scene.add(this.sunGlowMesh);
            }
        });
    }

    createStarfield() {
        const count = 20000;
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);
        const sizes = new Float32Array(count);
        const offsets = new Float32Array(count);

        const stellarColors = [
            new THREE.Color('#9bb0ff'), new THREE.Color('#aabfff'), new THREE.Color('#cad7ff'),
            new THREE.Color('#f8f7ff'), new THREE.Color('#fff4ea'), new THREE.Color('#ffd2a1'),
            new THREE.Color('#ffcc6f')
        ];

        for (let i = 0; i < count; i++) {
            const radius = 100000 + Math.random() * 80000;
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2.0 * Math.random() - 1.0);
            
            positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
            positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
            positions[i * 3 + 2] = radius * Math.cos(phi);

            const color = stellarColors[Math.floor(Math.random() * stellarColors.length)].clone();
            const intensity = 0.6 + Math.random() * 0.9;
            colors[i * 3] = color.r * intensity;
            colors[i * 3 + 1] = color.g * intensity;
            colors[i * 3 + 2] = color.b * intensity;

            // Pinprick sizes (Increased for visibility)
            sizes[i] = Math.pow(Math.random(), 2) * 20 + 10;
            offsets[i] = Math.random();
        }

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
        geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
        geometry.setAttribute('aOffset', new THREE.BufferAttribute(offsets, 1));
        
        this.starMaterial = new THREE.ShaderMaterial({
            uniforms: { uTime: { value: 0 } },
            vertexShader: starVertex,
            fragmentShader: starFragment,
            transparent: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending
        });

        this.stars = new THREE.Points(geometry, this.starMaterial);
        this.scene.add(this.stars);
    }

    update() {
        const time = performance.now() * 0.001;
        
        // Management System: Smooth Transitions
        this.mouse.x += (this.targetMouse.x - this.mouse.x) * 0.04;
        this.mouse.y += (this.targetMouse.y - this.mouse.y) * 0.04;

        const diff = this.targetProgress - this.currentProgress;
        const adaptiveEase = Math.abs(diff) > 0.05 ? 0.05 : 0.025; 
        this.currentProgress += diff * adaptiveEase;
        
        // SAMPLE PATH: Mathematical Perfection for position
        const sampleT = Math.max(0.1, Math.min(0.999, this.currentProgress));
        const targetPos = this.cameraSpline.getPoint(sampleT);
        
        // TARGET LOOK: Linear focus shift for accuracy (Eliminates 'looking elsewhere' swing)
        let targetLook = new THREE.Vector3(0, 0, 0);
        for (let i = 0; i < this.hotspots.length - 1; i++) {
            const h = this.hotspots[i];
            const nextH = this.hotspots[i+1];
            if (this.currentProgress >= h.scrollP && this.currentProgress <= nextH.scrollP) {
                const t = (this.currentProgress - h.scrollP) / (nextH.scrollP - h.scrollP);
                const smoothT = t * t * (3 - 2 * t);
                targetLook.lerpVectors(h.pos, nextH.pos, smoothT);
                break;
            }
        }

        let activeDwell = 0;
        this.hotspots.forEach(h => {
            const dist = Math.abs(this.currentProgress - h.scrollP);
            const model = this.planets[h.id];
            if (model) {
                // Keep all planets visible as requested (No fading/popping)
                model.visible = true;
                model.rotation.y += 0.001;

                // SPECIAL MESH MANAGEMENT (Clouds, Rings, Glow)
                if (h.id === 'sun' && this.sunGlowMesh) this.sunGlowMesh.visible = true;
                
                if (h.id === 'earth' && this.planets['earth_clouds']) {
                    this.planets['earth_clouds'].visible = true;
                    // Atmospheric drift (Clouds move at a slightly different speed)
                    this.planets['earth_clouds'].rotation.y += 0.0012;
                }

                if (h.id === 'saturn' && this.planets['saturn_rings']) {
                    this.planets['saturn_rings'].visible = true;
                    this.planets['saturn_rings'].rotation.z += 0.0005; // Subtle ring spin
                }
            }
            if (dist < 0.1) activeDwell = Math.max(activeDwell, 1 - dist / 0.1);
        });

        this.currentLookAt.lerp(targetLook, 0.05);

        // Management System: Dynamic Headlight
        this.dirLight.position.copy(this.camera.position).add(new THREE.Vector3(100, 100, 0));
        this.dirLight.target.position.copy(this.currentLookAt);

        // Cinematic Loiter: Increased orbital drift for station-keeping feel
        const driftX = Math.sin(time * 0.35) * 130 * activeDwell;
        const driftY = Math.cos(time * 0.25) * 65 * activeDwell;
        
        this.camera.position.copy(targetPos).add(new THREE.Vector3(
            driftX + this.mouse.x * 25, 
            driftY - this.mouse.y * 25, 
            0
        ));
        
        this.camera.lookAt(this.currentLookAt);

        // Update Shader Uniforms
        if (this.starMaterial) this.starMaterial.uniforms.uTime.value = time;
        
        this.renderer.render(this.scene, this.camera);
    }

    animate() {
        requestAnimationFrame(() => this.animate());
        this.update();
    }

    onMouseMove(x, y) {
        this.targetMouse.x = (x / window.innerWidth) * 2 - 1;
        this.targetMouse.y = (y / window.innerHeight) * 2 - 1;
    }

    setCameraProgress(progress) {
        // Direct progress mapping for aggressive snapping
        this.targetProgress = progress;
    }

    updateCamera(x, y, z, lookAt = new THREE.Vector3(0, 0, 0)) {
        gsap.to(this.camera.position, { x, y, z, duration: 2, ease: 'power2.out', onUpdate: () => this.camera.lookAt(lookAt) });
    }
}
