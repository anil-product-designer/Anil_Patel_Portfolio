/**
 * Cinematic 3D Architectural Background Environment
 * Uses Three.js PBR materials (physical glass, brushed dark metal, wireframe
 * ribs), procedural studio PMREM reflections, volumetric violet lighting,
 * cursor parallax, scroll depth, and a graceful 2D fallback.
 */

document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('architectural-bg');
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function initFallback2D() {
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        let width = window.innerWidth;
        let height = window.innerHeight;
        let dpr = Math.min(window.devicePixelRatio || 1, 2);

        const resize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        window.addEventListener('resize', resize);
        resize();

        let t = 0;
        const draw = () => {
            t += 0.008;
            ctx.fillStyle = '#07070b';
            ctx.fillRect(0, 0, width, height);

            const g1 = ctx.createRadialGradient(width * 0.78, height * 0.25, 0, width * 0.78, height * 0.25, width * 0.55);
            g1.addColorStop(0, 'rgba(124, 58, 237, 0.10)');
            g1.addColorStop(1, 'rgba(7, 7, 11, 0)');
            ctx.fillStyle = g1;
            ctx.fillRect(0, 0, width, height);

            ctx.strokeStyle = 'rgba(168, 85, 247, 0.07)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(width * 0.8, height * 0.35, Math.min(width, height) * 0.28, t, t + Math.PI * 1.4);
            ctx.stroke();

            if (!prefersReducedMotion && !document.hidden) {
                requestAnimationFrame(draw);
            }
        };
        draw();
    }

    function createRadialTexture(innerColor, midColor) {
        const c = document.createElement('canvas');
        c.width = 256;
        c.height = 256;
        const g = c.getContext('2d');
        const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
        grad.addColorStop(0, innerColor);
        grad.addColorStop(0.38, midColor);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        g.fillStyle = grad;
        g.fillRect(0, 0, 256, 256);
        const tex = new window.THREE.CanvasTexture(c);
        return tex;
    }

    function buildStudioEnvironment(THREE, renderer) {
        const pmrem = new THREE.PMREMGenerator(renderer);
        pmrem.compileEquirectangularShader();

        const envScene = new THREE.Scene();
        envScene.background = new THREE.Color(0x050508);

        const panelGeo = new THREE.PlaneGeometry(10, 10);
        const topLight = new THREE.Mesh(panelGeo, new THREE.MeshBasicMaterial({ color: 0xe9d5ff, side: THREE.DoubleSide }));
        topLight.position.set(0, 8, 2);
        topLight.rotation.x = Math.PI / 2;
        envScene.add(topLight);

        const rimLeft = new THREE.Mesh(panelGeo, new THREE.MeshBasicMaterial({ color: 0x7c3aed, side: THREE.DoubleSide }));
        rimLeft.position.set(-9, 1, -2);
        rimLeft.rotation.y = Math.PI / 2;
        envScene.add(rimLeft);

        const rimRight = new THREE.Mesh(panelGeo, new THREE.MeshBasicMaterial({ color: 0xa855f7, side: THREE.DoubleSide }));
        rimRight.position.set(9, -1, 3);
        rimRight.rotation.y = -Math.PI / 2;
        envScene.add(rimRight);

        const envRT = pmrem.fromScene(envScene, 0.04);
        pmrem.dispose();
        return envRT.texture;
    }

    function initThreeScene() {
        const THREE = window.THREE;
        if (!THREE) {
            initFallback2D();
            return;
        }

        let renderer;
        try {
            renderer = new THREE.WebGLRenderer({
                canvas,
                antialias: true,
                alpha: false,
                powerPreference: 'high-performance'
            });
        } catch (err) {
            initFallback2D();
            return;
        }

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(window.innerWidth, window.innerHeight, false);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.05;
        renderer.outputColorSpace = THREE.SRGBColorSpace;

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x07070c);
        scene.fog = new THREE.FogExp2(0x07070c, 0.045);

        const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
        camera.position.set(0, 0, 14);

        scene.environment = buildStudioEnvironment(THREE, renderer);

        // Lighting: subtle cool ambient + crisp key rim + violet volumetric accents
        const hemiLight = new THREE.HemisphereLight(0xc4b5fd, 0x090910, 0.35);
        scene.add(hemiLight);

        const keyLight = new THREE.DirectionalLight(0xf5f3ff, 1.4);
        keyLight.position.set(6, 8, 7);
        scene.add(keyLight);

        const violetLight = new THREE.PointLight(0x7c3aed, 18, 28, 1.6);
        violetLight.position.set(-5.5, 2.5, 4);
        scene.add(violetLight);

        const purpleRim = new THREE.PointLight(0xa855f7, 14, 24, 1.6);
        purpleRim.position.set(6, -3, 3);
        scene.add(purpleRim);

        // Materials
        const glassMat = new THREE.MeshPhysicalMaterial({
            color: 0x1a162b,
            metalness: 0.05,
            roughness: 0.08,
            transmission: 0.82,
            ior: 1.48,
            thickness: 1.4,
            clearcoat: 1.0,
            clearcoatRoughness: 0.06,
            attenuationColor: new THREE.Color(0x7c3aed),
            attenuationDistance: 4.0,
            transparent: true,
            opacity: 0.92
        });

        const metalMat = new THREE.MeshStandardMaterial({
            color: 0x141320,
            metalness: 0.92,
            roughness: 0.2
        });

        const polishedAccentMat = new THREE.MeshStandardMaterial({
            color: 0x261d42,
            metalness: 0.88,
            roughness: 0.16
        });

        const wireMat = new THREE.LineBasicMaterial({
            color: 0xa855f7,
            transparent: true,
            opacity: 0.14
        });

        // Root rig for responsive framing & parallax
        const worldGroup = new THREE.Group();
        scene.add(worldGroup);

        // 1. Primary Sculptural Glass & Metal Ring Cluster (Right / Upper-Right periphery)
        const rightCluster = new THREE.Group();
        const outerArc = new THREE.Mesh(new THREE.TorusGeometry(3.1, 0.08, 24, 120, Math.PI * 1.35), metalMat);
        outerArc.rotation.set(0.4, 0.3, -0.5);
        rightCluster.add(outerArc);

        const glassTorus = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.34, 32, 96), glassMat);
        glassTorus.rotation.set(-0.6, 0.4, 0.2);
        rightCluster.add(glassTorus);

        const coreGeo = new THREE.IcosahedronGeometry(1.15, 1);
        const glassCore = new THREE.Mesh(coreGeo, glassMat);
        rightCluster.add(glassCore);

        const coreWire = new THREE.LineSegments(new THREE.EdgesGeometry(coreGeo), wireMat);
        coreWire.scale.setScalar(1.18);
        rightCluster.add(coreWire);

        worldGroup.add(rightCluster);

        // 2. Architectural Curved Rib & Monolith Cluster (Left / Lower-Left periphery)
        const leftCluster = new THREE.Group();
        const leftArc = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.06, 20, 100, Math.PI * 1.15), polishedAccentMat);
        leftArc.rotation.set(0.8, -0.5, 0.9);
        leftCluster.add(leftArc);

        const octaGeo = new THREE.OctahedronGeometry(1.35, 0);
        const octaMesh = new THREE.Mesh(octaGeo, metalMat);
        octaMesh.scale.set(0.85, 1.35, 0.85);
        leftCluster.add(octaMesh);

        const octaWire = new THREE.LineSegments(new THREE.EdgesGeometry(octaGeo), wireMat);
        octaWire.scale.set(1.02, 1.56, 1.02);
        leftCluster.add(octaWire);

        worldGroup.add(leftCluster);

        // 3. Deep Background Architectural Ring (Subtle depth anchor)
        const deepCluster = new THREE.Group();
        const deepRing = new THREE.Mesh(new THREE.TorusGeometry(5.4, 0.04, 16, 128), metalMat);
        deepRing.rotation.set(1.1, 0.2, 0.3);
        deepCluster.add(deepRing);
        worldGroup.add(deepCluster);

        // 4. Soft Volumetric Violet Glow Sprites (Low opacity for text contrast)
        const glowTex = createRadialTexture('rgba(168, 85, 247, 0.22)', 'rgba(124, 58, 237, 0.06)');
        const glowSpriteMat1 = new THREE.SpriteMaterial({ map: glowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.45 });
        const glowSprite1 = new THREE.Sprite(glowSpriteMat1);
        glowSprite1.scale.set(12, 12, 1);
        rightCluster.add(glowSprite1);

        const glowSpriteMat2 = new THREE.SpriteMaterial({ map: glowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.3 });
        const glowSprite2 = new THREE.Sprite(glowSpriteMat2);
        glowSprite2.scale.set(10, 10, 1);
        leftCluster.add(glowSprite2);

        // 5. Subtle Ambient Floating Particles
        const particleCount = window.innerWidth < 768 ? 60 : 110;
        const pPositions = new Float32Array(particleCount * 3);
        for (let i = 0; i < particleCount; i++) {
            pPositions[i * 3] = (Math.random() - 0.5) * 26;
            pPositions[i * 3 + 1] = (Math.random() - 0.5) * 16;
            pPositions[i * 3 + 2] = (Math.random() - 0.5) * 12 - 2;
        }
        const pGeo = new THREE.BufferGeometry();
        pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
        const pTex = createRadialTexture('rgba(241, 240, 255, 0.85)', 'rgba(168, 85, 247, 0.25)');
        const pMat = new THREE.PointsMaterial({
            size: 0.14,
            map: pTex,
            transparent: true,
            opacity: 0.32,
            depthWrite: false,
            blending: THREE.AdditiveBlending
        });
        const particles = new THREE.Points(pGeo, pMat);
        worldGroup.add(particles);

        // Responsive Framing (adapts position & camera distance per viewport)
        function applyResponsiveLayout() {
            const w = window.innerWidth;
            const h = window.innerHeight;
            const aspect = w / Math.max(h, 1);

            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
            renderer.setSize(w, h, false);
            camera.aspect = aspect;

            if (w < 600) {
                camera.fov = 52;
                camera.position.z = 16.5;
                rightCluster.position.set(2.2, 2.4, -2.5);
                rightCluster.scale.setScalar(0.68);
                leftCluster.position.set(-2.2, -3.2, -3.5);
                leftCluster.scale.setScalar(0.65);
                deepCluster.position.set(0, 0, -7);
            } else if (w < 1024) {
                camera.fov = 46;
                camera.position.z = 15;
                rightCluster.position.set(3.8, 1.4, -1.5);
                rightCluster.scale.setScalar(0.84);
                leftCluster.position.set(-3.8, -2.2, -2.8);
                leftCluster.scale.setScalar(0.8);
                deepCluster.position.set(0, 0, -6.5);
            } else if (w > 1600) {
                camera.fov = 38;
                camera.position.z = 13.5;
                rightCluster.position.set(6.2, 0.8, -0.5);
                rightCluster.scale.setScalar(1.1);
                leftCluster.position.set(-6.0, -1.8, -2.2);
                leftCluster.scale.setScalar(1.0);
                deepCluster.position.set(0.5, -0.4, -6);
            } else {
                camera.fov = 42;
                camera.position.z = 14;
                rightCluster.position.set(5.0, 0.8, -0.8);
                rightCluster.scale.setScalar(0.95);
                leftCluster.position.set(-5.0, -1.8, -2.5);
                leftCluster.scale.setScalar(0.9);
                deepCluster.position.set(0, -0.2, -6);
            }

            camera.updateProjectionMatrix();
        }

        window.addEventListener('resize', applyResponsiveLayout);
        applyResponsiveLayout();

        // Cursor parallax (desktop pointer) & scroll depth
        const targetMouse = { x: 0, y: 0 };
        const smoothMouse = { x: 0, y: 0 };
        const isPointerFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

        if (isPointerFine && !prefersReducedMotion) {
            window.addEventListener('pointermove', (e) => {
                targetMouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
                targetMouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
            }, { passive: true });
        }

        let scrollProgress = 0;
        let smoothScroll = 0;
        const updateScroll = () => {
            const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
            scrollProgress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
        };
        window.addEventListener('scroll', updateScroll, { passive: true });
        updateScroll();

        const clock = new THREE.Clock();
        let animId = null;

        function renderFrame() {
            const elapsed = clock.getElapsedTime();

            // Smooth damping
            smoothMouse.x += (targetMouse.x - smoothMouse.x) * 0.035;
            smoothMouse.y += (targetMouse.y - smoothMouse.y) * 0.035;
            smoothScroll += (scrollProgress - smoothScroll) * 0.05;

            // Slow cinematic float & rotation
            glassTorus.rotation.x = -0.6 + elapsed * 0.06;
            glassTorus.rotation.y = 0.4 + elapsed * 0.09;
            outerArc.rotation.z = -0.5 - elapsed * 0.04;
            glassCore.rotation.y = elapsed * 0.11;
            coreWire.rotation.y = -elapsed * 0.07;

            octaMesh.rotation.y = elapsed * 0.08;
            octaWire.rotation.y = elapsed * 0.08;
            leftArc.rotation.z = 0.9 + elapsed * 0.05;
            deepRing.rotation.z = 0.3 - elapsed * 0.02;

            // Vertical float
            rightCluster.position.y += Math.sin(elapsed * 0.45) * 0.0025;
            leftCluster.position.y += Math.cos(elapsed * 0.38) * 0.002;
            particles.rotation.y = elapsed * 0.015;

            // Gentle ambient light breathing
            violetLight.intensity = 17 + Math.sin(elapsed * 0.7) * 2.5;
            purpleRim.intensity = 13 + Math.cos(elapsed * 0.55) * 2.0;

            // Parallax + scroll depth
            worldGroup.rotation.y = smoothMouse.x * 0.08 + smoothScroll * 0.18;
            worldGroup.rotation.x = -smoothMouse.y * 0.05 - smoothScroll * 0.1;
            worldGroup.position.z = smoothScroll * 1.4;

            renderer.render(scene, camera);

            if (!prefersReducedMotion && !document.hidden) {
                animId = requestAnimationFrame(renderFrame);
            }
        }

        document.addEventListener('visibilitychange', () => {
            if (!document.hidden && !prefersReducedMotion && animId === null) {
                clock.getDelta();
                animId = requestAnimationFrame(renderFrame);
            } else if (document.hidden && animId !== null) {
                cancelAnimationFrame(animId);
                animId = null;
            }
        });

        renderFrame();
    }

    if (window.THREE) {
        initThreeScene();
    } else {
        const script = document.createElement('script');
        script.src = 'https://unpkg.com/three@0.160.0/build/three.min.js';
        script.async = true;
        script.onload = initThreeScene;
        script.onerror = initFallback2D;
        document.head.appendChild(script);
    }
});
