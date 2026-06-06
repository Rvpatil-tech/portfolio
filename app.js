/* ==========================================================================
   PARALLEL UNIVERSE - MAIN APPLICATION SCRIPT
   ========================================================================== */

// Global Variables
let lenis;
let scene, camera, renderer, starfield;
let projectNodes = [];
let raycaster, mouse;
let isZoomed = false;
let currentZoomedNode = null;
let defaultCamPos = { x: 0, y: 0, z: 28 };
let cameraTarget = new THREE.Vector3(0, 0, 0);
let preloaderFinished = false;

// Project Data — Constellation Gallery (9 Projects)
const projects = [
    {
        id: 0,
        title: "NeuroMail Agent",
        desc: "A voice-driven, emotionally intelligent email workspace that transforms inboxes into prioritized, empathetic productivity hubs. Combines AI-powered sentiment analysis, voice command navigation, and interactive knowledge graphs with Gmail integration and tone-adaptive drafting.",
        tags: ["AI Agent", "Voice UI", "Gmail API", "Deep-Space UX", "NLP"],
        github: "https://github.com/Rvpatil-tech/NeuroMail",
        pos: { x: -10, y: 6, z: 1 }
    },
    {
        id: 1,
        title: "SatyaSutra",
        desc: "An NLP-powered fake news classifier that detects misinformation with high accuracy. Built using TF-IDF vectorization and ML algorithms (Logistic Regression, Naive Bayes) with a Streamlit interface for instant article classification.",
        tags: ["NLP", "Fake News Detection", "Sklearn", "NLTK", "Streamlit"],
        github: "https://github.com/Rvpatil-tech/SatyaSutra--News-Classification-Model",
        pos: { x: -5, y: -5, z: -2 }
    },
    {
        id: 2,
        title: "TensorTalezz-RV",
        desc: "A proprietary Python library making ML simple, explainable, and educational. Train models in a single line of code with auto-preprocessing, explainability reports, responsible AI audits, and interactive learning modules.",
        tags: ["Python Library", "ML Framework", "AutoML", "Responsible AI", "Education"],
        github: "https://github.com/Rvpatil-tech/TensorTalezz-RV",
        pos: { x: 2, y: 7, z: -3 }
    },
    {
        id: 3,
        title: "ResultHub",
        desc: "A clean, accessible web application displaying Maharashtra SSC Board results. Focuses on usability—students check scores instantly without navigating complex portals. Lightweight, responsive, and fast.",
        tags: ["Web App", "Next.js", "SSC Results", "Accessibility", "Responsive"],
        github: "https://github.com/Kaivalya-2005/resulthub",
        pos: { x: 9, y: -4, z: 2 }
    },
    {
        id: 4,
        title: "Diseases Tracker",
        desc: "A collaborative ML project predicting heart disease, diabetes, and Parkinson's from patient health data. Provides real-time predictions through a Streamlit dashboard to assist healthcare professionals with early diagnosis.",
        tags: ["Machine Learning", "Healthcare", "Streamlit", "Python", "Team Project"],
        github: "https://github.com/ManasPatekar/Diseases_Tracker",
        pos: { x: 13, y: 5, z: -1 }
    },
    {
        id: 5,
        title: "Resilio",
        desc: "A production-grade decentralized identity ecosystem for verifiable credentials with blockchain integration. Features Wallet, Issuer Portal, and Verifier Gateway modules with Polygon/Ethereum anchoring, biometric auth, and selective disclosure.",
        tags: ["Blockchain", "DID", "Polygon", "Web3", "Biometric Auth"],
        github: "https://github.com/Rvpatil-tech/Resilio",
        pos: { x: -12, y: -2, z: -4 }
    },
    {
        id: 6,
        title: "Cert-Verify Portal",
        desc: "A secure Flask + Python web portal verifying certificates issued by Tensor Talezz. Features public QR-based verification, an admin dashboard, MongoDB-backed storage, auto ID generation, and a glassmorphic design.",
        tags: ["Flask", "Python", "MongoDB", "QR Code", "Glassmorphism"],
        github: "https://github.com/Rvpatil-tech/Cert-verify",
        pos: { x: 0, y: -8, z: 3 }
    },
    {
        id: 7,
        title: "Aura Revoir",
        desc: "A creative farewell website for the Batch of 2025 blending elegant design with interactive elements. Built with Next.js and Vercel, featuring farewell letters, signature walls, alumni connections, and a neon masquerade aesthetic.",
        tags: ["Next.js", "Vercel", "Creative", "Interactive", "Neon Aesthetic"],
        github: "https://github.com/Rvpatil-tech/Aura-Revoir",
        pos: { x: 6, y: 2, z: 5 }
    },
    {
        id: 8,
        title: "Sentinel (GODSEC)",
        desc: "A production-grade real-time fraud detection system with a hybrid ML ensemble + rules engine. Supports Kafka streaming, PyFlink processing, and Docker deployment. Features a React + Vite glassmorphic dashboard with APPROVE / MFA / BLOCK verdicts.",
        tags: ["Fraud Detection", "Kafka", "ML Ensemble", "React", "Docker"],
        github: "https://github.com/Rvpatil-tech/GODSEC",
        pos: { x: -7, y: 9, z: -1 }
    }
];

// Initialize on DOM Ready
document.addEventListener("DOMContentLoaded", () => {
    initCustomCursor();
    initLenisSmoothScroll();
    initSoundSwitcher();
    initPreloader();
    initMobileNav();
});

/* ==========================================================================
   SMOOTH SCROLL (LENIS)
   ========================================================================== */
function initLenisSmoothScroll() {
    lenis = new Lenis({
        duration: 1.6,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // expo.out
        smoothWheel: true,
        lerp: 0.09,
        syncTouch: true,
        syncTouchLerp: 0.06
    });

    lenis.on("scroll", ScrollTrigger.update);

    // Sync with GSAP ticker
    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Stop scrolling initially for preloader
    lenis.stop();
}

/* ==========================================================================
   CUSTOM CURSOR (Glow trail following system pointer)
   ========================================================================== */
function initCustomCursor() {
    const cursorGlow = document.querySelector(".custom-cursor-glow");
    if (!cursorGlow) return;

    window.addEventListener("mousemove", (e) => {
        gsap.to(cursorGlow, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.18,
            ease: "power2.out"
        });
    });

    setupHoverListeners();
}

function setupHoverListeners() {
    const hoverables = document.querySelectorAll(
        "a, button, .load-line, .case-card-item, .footer-social-badge, .nav-link-item, input, textarea, .close-card-btn, #canvas-container"
    );
    hoverables.forEach(el => {
        el.addEventListener("mouseenter", () => document.body.classList.add("hovering"));
        el.addEventListener("mouseleave", () => document.body.classList.remove("hovering"));
    });
}

/* ==========================================================================
   PRELOADER CONTROLLER
   ========================================================================== */
function initPreloader() {
    // 1. Setup continuous mechanical rotations for preloader gears
    gsap.to(".gear1", { rotation: 360, duration: 30, repeat: -1, ease: "none" }); // center large
    gsap.to(".gear-tl", { rotation: 360, duration: 15, repeat: -1, ease: "none" }); // top left
    gsap.to(".gear-tr", { rotation: -360, duration: 15, repeat: -1, ease: "none" }); // top right
    gsap.to(".gear-bl", { rotation: -360, duration: 25, repeat: -1, ease: "none" }); // bottom left
    gsap.to(".gear-br", { rotation: 360, duration: 25, repeat: -1, ease: "none" }); // bottom right

    // Scale entry animations
    gsap.fromTo(".gear-center", { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 2, ease: "power3.out" });
    gsap.fromTo(".corner-gear", { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 0.65, duration: 2, ease: "power3.out", stagger: 0.1 });

    // 2. Animate SVG Loader Circle path
    gsap.fromTo(".load-circle-svg path", 
        { strokeDashoffset: 1460 },
        { 
            strokeDashoffset: 0, 
            duration: 3.5, 
            ease: "power1.inOut",
            onComplete: () => {
                // Reveal preloader button
                const btn = document.querySelector(".pre-button");
                if (btn) {
                    btn.classList.add("active");
                    gsap.to(btn, { opacity: 1, duration: 0.6 });
                }
            }
        }
    );

    // Failsafe timer (3.5 seconds) to ensure preloader button activates regardless of asset delays
    setTimeout(() => {
        const btn = document.querySelector(".pre-button");
        if (btn && !btn.classList.contains("active")) {
            btn.classList.add("active");
            gsap.to(btn, { opacity: 1, duration: 0.6 });
        }
    }, 3500);

    // 3. Click Handler to warp/enter
    const preloaderBtn = document.querySelector(".load-line");
    if (preloaderBtn) {
        preloaderBtn.addEventListener("click", () => {
            const btnText = document.querySelector(".pre-button");
            if (!btnText || !btnText.classList.contains("active")) return; // Only enter when finished loading

            // Play ambient music
            const audio = document.getElementById("ambient-audio");
            const soundBtn = document.querySelector(".sound-switcher");
            if (audio && soundBtn) {
                audio.play().then(() => {
                    soundBtn.classList.add("playing");
                }).catch(err => console.log("Audio autoplay prevented."));
            }

            // Warp Entrance Timeline
            const warpTl = gsap.timeline({
                onComplete: () => {
                    const preloadScreen = document.querySelector(".preload");
                    if (preloadScreen) preloadScreen.classList.add("fade-out");
                    document.body.classList.remove("vh");
                    document.documentElement.classList.remove("vh");
                    
                    // Start Lenis smooth scroll
                    if (lenis) lenis.start();
                    
                    // Initialize Three.js constellation gallery
                    try {
                        initThreeJS();
                    } catch(err) {
                        console.error("ThreeJS initialization error:", err);
                    }

                    // Setup Scroll animations
                    initScrollAnimations();
                    
                    preloaderFinished = true;
                    setupHoverListeners();
                }
            });

            // Expand gears outwards and fade out preload overlay
            warpTl.to(".gears-assembly, .corner-gear", {
                scale: 2.5,
                opacity: 0,
                duration: 1.4,
                ease: "power2.inOut"
            });

            warpTl.to(".preload", {
                backgroundColor: "transparent",
                duration: 1.0
            }, 0.4);
        });
    }
}

/* ==========================================================================
   SOUND CONTROLLER
   ========================================================================== */
function initSoundSwitcher() {
    const soundBtn = document.querySelector(".sound-switcher");
    const audio = document.getElementById("ambient-audio");
    
    audio.volume = 0.45; // Set volume profile

    soundBtn.addEventListener("click", () => {
        if (audio.paused) {
            audio.play();
            soundBtn.classList.add("playing");
        } else {
            audio.pause();
            soundBtn.classList.remove("playing");
        }
    });
}

/* ==========================================================================
   MOBILE NAVIGATION
   ========================================================================== */
function initMobileNav() {
    const toggle = document.querySelector(".menu-toggle-btn");
    const drawer = document.querySelector(".mobile-nav-drawer");
    const links = document.querySelectorAll(".mob-link");

    if (!toggle || !drawer) return;

    toggle.addEventListener("click", () => {
        toggle.classList.toggle("active");
        drawer.classList.toggle("hidden");
    });

    links.forEach(link => {
        link.addEventListener("click", () => {
            toggle.classList.remove("active");
            drawer.classList.add("hidden");
        });
    });
}

/* ==========================================================================
   THREE.JS CONSTELLATION GALLERY (Fully Programmatic textures)
   ========================================================================== */
const textureCache = {};
function getCachedTexture(colorStr) {
    if (textureCache[colorStr]) return textureCache[colorStr];

    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext("2d");
    
    // Smooth radial gradient for particle glow
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.25, colorStr);
    grad.addColorStop(1, "rgba(0, 0, 0, 0)");
    
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
    
    const texture = new THREE.CanvasTexture(canvas);
    textureCache[colorStr] = texture;
    return texture;
}

function initThreeJS() {
    const container = document.getElementById("canvas-container");
    if (!container) return;

    const w = container.clientWidth;
    const h = container.clientHeight;

    // Scene
    scene = new THREE.Scene();

    // Camera
    camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 1000);
    camera.position.set(defaultCamPos.x, defaultCamPos.y, defaultCamPos.z);

    // Renderer
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Raycaster & Mouse coordinates
    raycaster = new THREE.Raycaster();
    mouse = new THREE.Vector2(-9999, -9999);

    // Light setups
    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambient);

    const point = new THREE.PointLight(0xe1d9c1, 1.5, 60);
    point.position.set(5, 10, 10);
    scene.add(point);

    // Build Starfield particles & active project stars
    build3DStarfield();
    buildConstellationWeb();

    // Event hooks
    window.addEventListener("resize", onResizeCanvas);
    container.addEventListener("mousemove", onMouseMoveCanvas);
    container.addEventListener("click", onClickCanvas);
    container.addEventListener("touchstart", onTouchStartCanvas, { passive: true });

    document.getElementById("close-card-btn").addEventListener("click", exitProjectNodeZoom);

    // Run animation cycle
    animateThree();
}

function build3DStarfield() {
    const stars = 1500;
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(stars * 3);
    const colors = new Float32Array(stars * 3);

    // Programmatic textures to keep starfield 100% transparent and checkerboard-free
    const starTex = getCachedTexture("rgba(225, 217, 193, 0.6)");

    for (let i = 0; i < stars * 3; i += 3) {
        const r = 24 + Math.random() * 36;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos((Math.random() * 2) - 1);

        positions[i] = r * Math.sin(phi) * Math.cos(theta);
        positions[i + 1] = r * Math.sin(phi) * Math.sin(theta);
        positions[i + 2] = r * Math.cos(phi);

        const rnd = Math.random();
        if (rnd < 0.4) {
            colors[i] = 0.88;     // R (Champagne Gold)
            colors[i + 1] = 0.85; // G
            colors[i + 2] = 0.76; // B
        } else if (rnd < 0.75) {
            colors[i] = 0.54;     // R (Slate Gray)
            colors[i + 1] = 0.54; // G
            colors[i + 2] = 0.61; // B
        } else {
            colors[i] = 1.0;      // R (White)
            colors[i + 1] = 1.0;
            colors[i + 2] = 1.0;
        }
    }

    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
        size: 0.28,
        map: starTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        vertexColors: true
    });

    starfield = new THREE.Points(geo, mat);
    scene.add(starfield);
}

function buildConstellationWeb() {
    // Color palette cycling — gold, slate, bronze for 9 projects
    const nodeColors = [
        { sphere: 0xe1d9c1, halo: "rgba(225, 217, 193, 0.85)" }, // gold
        { sphere: 0x8a8b9c, halo: "rgba(138, 139, 156, 0.85)" }, // slate
        { sphere: 0xb89c7c, halo: "rgba(184, 156, 124, 0.85)" }, // bronze
        { sphere: 0xe1d9c1, halo: "rgba(225, 217, 193, 0.85)" }, // gold
        { sphere: 0x8a8b9c, halo: "rgba(138, 139, 156, 0.85)" }, // slate
        { sphere: 0xb89c7c, halo: "rgba(184, 156, 124, 0.85)" }, // bronze
        { sphere: 0xe1d9c1, halo: "rgba(225, 217, 193, 0.85)" }, // gold
        { sphere: 0x8a8b9c, halo: "rgba(138, 139, 156, 0.85)" }, // slate
        { sphere: 0xb89c7c, halo: "rgba(184, 156, 124, 0.85)" }, // bronze
    ];

    // 1. Build Project Stars (all 9)
    projects.forEach((proj, idx) => {
        const group = new THREE.Group();
        group.position.set(proj.pos.x, proj.pos.y, proj.pos.z);
        group.userData = { id: proj.id, ...proj, isProject: true };

        const col = nodeColors[idx % nodeColors.length];

        // Core Sphere Mesh
        const sphereGeo = new THREE.SphereGeometry(0.38, 16, 16);
        const sphereMat = new THREE.MeshBasicMaterial({
            color: col.sphere,
            transparent: true,
            opacity: 0.95
        });
        const sphere = new THREE.Mesh(sphereGeo, sphereMat);
        group.add(sphere);

        // Programmatically generated Sprite halo texture
        const haloTex = getCachedTexture(col.halo);
        const spriteMat = new THREE.SpriteMaterial({
            map: haloTex,
            transparent: true,
            blending: THREE.AdditiveBlending,
            opacity: 0.9
        });
        const sprite = new THREE.Sprite(spriteMat);
        sprite.scale.set(2.6, 2.6, 1.0);
        group.add(sprite);

        projectNodes.push(group);
        scene.add(group);
    });

    // 2. Build Decorative (Background) Stars — more stars for a fuller galaxy
    const decorativeStars = [
        { x: -16, y: 4,  z: -2 },
        { x: -3,  y: 1,  z: -5 },
        { x: 4,   y: -11, z: -2 },
        { x: 11,  y: 8,  z: -3 },
        { x: 17,  y: -2, z: 1  },
        { x: -1,  y: 5,  z: 6  },
        { x: -9,  y: -9, z: -1 },
        { x: 8,   y: 10, z: 2  },
        { x: -15, y: 6,  z: 3  },
        { x: 3,   y: -3, z: -7 }
    ];

    decorativeStars.forEach((pos) => {
        const group = new THREE.Group();
        group.position.set(pos.x, pos.y, pos.z);
        group.userData = { isProject: false };

        const sphereGeo = new THREE.SphereGeometry(0.14, 8, 8);
        const sphereMat = new THREE.MeshBasicMaterial({
            color: 0xe1d9c1,
            transparent: true,
            opacity: 0.55
        });
        const sphere = new THREE.Mesh(sphereGeo, sphereMat);
        group.add(sphere);

        const haloTex = getCachedTexture("rgba(225, 217, 193, 0.35)");
        const spriteMat = new THREE.SpriteMaterial({
            map: haloTex,
            transparent: true,
            blending: THREE.AdditiveBlending,
            opacity: 0.45
        });
        const sprite = new THREE.Sprite(spriteMat);
        sprite.scale.set(1.1, 1.1, 1.0);
        group.add(sprite);

        scene.add(group);
    });

    // 3. Compile all star coordinates for organic linking
    // Indices 0-8: project nodes, 9-18: decorative stars
    const allStars = [...projects.map(p => p.pos), ...decorativeStars];

    const links = [
        // Project-to-project web
        [0, 1],   // NeuroMail → SatyaSutra
        [1, 2],   // SatyaSutra → TensorTalezz
        [2, 8],   // TensorTalezz → Sentinel
        [8, 0],   // Sentinel → NeuroMail (forms triangle)
        [3, 4],   // ResultHub → DiseasesTracker
        [4, 5],   // DiseasesTracker → Resilio
        [5, 6],   // Resilio → CertVerify
        [6, 7],   // CertVerify → AuraRevoir
        [7, 3],   // AuraRevoir → ResultHub (forms quad ring)
        [2, 4],   // TensorTalezz → DiseasesTracker (bridge)
        [0, 7],   // NeuroMail → AuraRevoir (bridge)
        [5, 8],   // Resilio → Sentinel (bridge)
        // Project-to-decorative anchors
        [0, 17],  // NeuroMail → deco 8
        [8, 9],   // Sentinel → deco 0
        [2, 10],  // TensorTalezz → deco 1
        [1, 15],  // SatyaSutra → deco 6
        [3, 11],  // ResultHub → deco 2
        [4, 12],  // DiseasesTracker → deco 3
        [5, 14],  // Resilio → deco 5
        [6, 16],  // CertVerify → deco 7
        [7, 13],  // AuraRevoir → deco 4
        [8, 18],  // Sentinel → deco 9
    ];

    const positions = [];
    links.forEach(([from, to]) => {
        const p1 = allStars[from];
        const p2 = allStars[to];
        positions.push(p1.x, p1.y, p1.z);
        positions.push(p2.x, p2.y, p2.z);
    });

    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));

    const lineMat = new THREE.LineBasicMaterial({
        color: 0xe1d9c1,
        transparent: true,
        opacity: 0.22,
        blending: THREE.AdditiveBlending
    });

    const lines = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(lines);
}

function onResizeCanvas() {
    const container = document.getElementById("canvas-container");
    if (!container) return;

    const w = container.clientWidth;
    const h = container.clientHeight;

    camera.aspect = w / h;
    camera.updateProjectionMatrix();

    renderer.setSize(w, h);
}

function onMouseMoveCanvas(e) {
    const rect = renderer.domElement.getBoundingClientRect();
    mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    checkIntersections(false);
}

function onTouchStartCanvas(e) {
    if (e.touches.length > 0) {
        const rect = renderer.domElement.getBoundingClientRect();
        mouse.x = ((e.touches[0].clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((e.touches[0].clientY - rect.top) / rect.height) * 2 + 1;
        
        checkIntersections(true);
    }
}

// Click Canvas
function onClickCanvas() {
    checkIntersections(true);
}

function checkIntersections(isClick = false) {
    if (isZoomed && !isClick) return;

    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(
        projectNodes.map(node => node.children[0]) // check core sphere meshes
    );

    if (intersects.length > 0) {
        const hitMesh = intersects[0].object;
        const hitNode = hitMesh.parent;

        if (isClick) {
            zoomToProjectNode(hitNode);
        } else {
            // Hover animation states
            document.body.classList.add("hovering");
            gsap.to(hitNode.scale, { x: 1.35, y: 1.35, z: 1.35, duration: 0.3 });
            // Dynamic change halo to bright white-gold
            const goldHalo = getCachedTexture("rgba(255, 255, 255, 0.95)");
            hitNode.children[1].material.map = goldHalo;
            hitNode.children[1].material.needsUpdate = true;
        }
    } else {
        document.body.classList.remove("hovering");
        projectNodes.forEach((node, i) => {
            if (currentZoomedNode !== node) {
                gsap.to(node.scale, { x: 1.0, y: 1.0, z: 1.0, duration: 0.3 });
                const palette = [
                    "rgba(225, 217, 193, 0.8)",
                    "rgba(138, 139, 156, 0.8)",
                    "rgba(184, 156, 124, 0.8)"
                ];
                const baseColor = palette[i % 3];
                node.children[1].material.map = getCachedTexture(baseColor);
                node.children[1].material.needsUpdate = true;
            }
        });
    }
}

function zoomToProjectNode(node) {
    if (isZoomed) return;

    isZoomed = true;
    currentZoomedNode = node;
    const data = node.userData;

    // Adjust camera targets based on viewport widths
    const isMobile = window.innerWidth < 768;
    const targetX = data.pos.x + 2.5;
    const targetY = isMobile ? data.pos.y - 1.2 : data.pos.y + 0.8;
    const targetZ = data.pos.z + 5.5;

    // Scale core and lock color
    gsap.to(node.scale, { x: 1.5, y: 1.5, z: 1.5, duration: 0.4 });
    const goldHalo = getCachedTexture("rgba(255, 255, 255, 0.95)");
    node.children[1].material.map = goldHalo;
    node.children[1].material.needsUpdate = true;

    // GSAP Warp Camera position
    gsap.to(camera.position, {
        x: targetX,
        y: targetY,
        z: targetZ,
        duration: 1.8,
        ease: "power2.inOut",
        onUpdate: () => {
            cameraTarget.lerp(new THREE.Vector3(data.pos.x, data.pos.y, data.pos.z), 0.1);
        },
        onComplete: () => {
            cameraTarget.copy(new THREE.Vector3(data.pos.x, data.pos.y, data.pos.z));
            revealProjectOverlayCard(data);
        }
    });
}

function exitProjectNodeZoom() {
    if (!isZoomed || !currentZoomedNode) return;

    hideProjectOverlayCard();

    const idx = currentZoomedNode.userData.id;
    gsap.to(currentZoomedNode.scale, { x: 1.0, y: 1.0, z: 1.0, duration: 0.4 });
    const palette = ["rgba(225, 217, 193, 0.8)", "rgba(138, 139, 156, 0.8)", "rgba(184, 156, 124, 0.8)"];
    const baseColor = palette[idx % 3];
    currentZoomedNode.children[1].material.map = getCachedTexture(baseColor);
    currentZoomedNode.children[1].material.needsUpdate = true;

    // Warp camera back to standard view
    gsap.to(camera.position, {
        x: defaultCamPos.x,
        y: defaultCamPos.y,
        z: defaultCamPos.z,
        duration: 1.8,
        ease: "power2.inOut",
        onUpdate: () => {
            cameraTarget.lerp(new THREE.Vector3(0, 0, 0), 0.1);
        },
        onComplete: () => {
            cameraTarget.set(0, 0, 0);
            isZoomed = false;
            currentZoomedNode = null;
        }
    });
}

function revealProjectOverlayCard(data) {
    const overlay = document.getElementById("project-card-overlay");
    const title = document.getElementById("card-title");
    const desc = document.getElementById("card-desc");
    const tags = document.getElementById("card-tags");
    const github = document.getElementById("card-github");

    // Map content
    title.textContent = data.title;
    desc.textContent = data.desc;

    // Hide portal button for projects with no external link
    if (data.noLink) {
        github.style.display = "none";
    } else {
        github.style.display = "";
        github.href = data.github || "https://github.com/Rvpatil-tech";
    }

    // Pop tags
    tags.innerHTML = "";
    data.tags.forEach(t => {
        const span = document.createElement("span");
        span.className = "tech-tag";
        span.textContent = t;
        tags.appendChild(span);
    });

    overlay.classList.remove("hidden");
    
    // Zoom in card visually
    gsap.fromTo(".glass-card",
        { opacity: 0, scale: 0.85, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: "power3.out" }
    );
}

function hideProjectOverlayCard() {
    const overlay = document.getElementById("project-card-overlay");
    gsap.to(".glass-card", {
        opacity: 0,
        scale: 0.85,
        y: 30,
        duration: 0.4,
        ease: "power2.in",
        onComplete: () => {
            overlay.classList.add("hidden");
        }
    });
}

let clock = new THREE.Clock();

function animateThree() {
    requestAnimationFrame(animateThree);

    const time = clock.getElapsedTime();

    // Constant background rotation (space floating)
    if (starfield) {
        starfield.rotation.y = time * 0.01;
        starfield.rotation.x = Math.sin(time * 0.04) * 0.04;
    }

    // Dynamic camera floats when idle
    if (!isZoomed) {
        camera.position.x = defaultCamPos.x + Math.sin(time * 0.2) * 1.2;
        camera.position.y = defaultCamPos.y + Math.cos(time * 0.2) * 0.8;
        camera.lookAt(cameraTarget);
    } else {
        camera.lookAt(cameraTarget);
    }

    renderer.render(scene, camera);
}

/* ==========================================================================
   SCROLLTRIGGER ANIMATIONS
   ========================================================================== */
function initScrollAnimations() {
    gsap.registerPlugin(ScrollTrigger);

    // 1 & 2. Header scroll visual states & Active Section Highlighting
    const header = document.querySelector(".header");
    const navItems = document.querySelectorAll(".nav-link-item");
    const sections = document.querySelectorAll("section[id]");
    let prevScrollY = 0;

    window.addEventListener("scroll", () => {
        const currentScroll = window.scrollY;

        // Header logic
        if (currentScroll > 30) {
            header.classList.add("fix");
        } else {
            header.classList.remove("fix");
        }

        if (currentScroll > 120 && currentScroll > prevScrollY) {
            header.classList.add("out");
        } else {
            header.classList.remove("out");
        }
        prevScrollY = currentScroll;

        // Active section logic
        sections.forEach(current => {
            const h = current.offsetHeight;
            const top = current.offsetTop - 120;
            const id = current.getAttribute("id");

            if (currentScroll > top && currentScroll <= top + h) {
                navItems.forEach(item => {
                    item.classList.remove("active");
                    if (item.getAttribute("href") === `#${id}`) {
                        item.classList.add("active");
                    }
                });
            }
        });
    });

    // 3. Scrub planet connections (SVG Drawing)
    if (window.innerWidth > 992) {
        gsap.utils.toArray(".connection-path").forEach(path => {
            gsap.fromTo(path, 
                { strokeDashoffset: 1000 },
                {
                    strokeDashoffset: 0,
                    scrollTrigger: {
                        trigger: ".planet-section",
                        start: "top 45%",
                        end: "bottom 70%",
                        scrub: 1.2
                    }
                }
            );
        });

        // Floating Planet Parallax Coordinates
        gsap.from(".planet-1", { y: 60, scrollTrigger: { trigger: ".planet-items", scrub: 1.5 } });
        gsap.from(".planet-2", { y: -80, scrollTrigger: { trigger: ".planet-items", scrub: 1.2 } });
        gsap.from(".planet-3", { y: 100, scrollTrigger: { trigger: ".planet-items", scrub: 1.8 } });
        gsap.from(".planet-4", { y: -50, scrollTrigger: { trigger: ".planet-items", scrub: 1.0 } });
    }

    // 4. Staggered card entry for Cases
    gsap.from(".cases-list .item", {
        scrollTrigger: {
            trigger: "#cases",
            start: "top 75%",
            toggleActions: "play none none none"
        },
        opacity: 0,
        y: 80,
        stagger: 0.25,
        duration: 1.2,
        ease: "power3.out"
    });

    // 5. Mount section scrolling parallax
    if (document.querySelector(".mount-parallax")) {
        gsap.to(".mount-parallax", {
            yPercent: -15,
            ease: "none",
            scrollTrigger: {
                trigger: ".mount-section",
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });
    }

    // 6. Bio Information Fade in
    gsap.from(".about-images .image", {
        scrollTrigger: {
            trigger: "#author",
            start: "top 75%",
            toggleActions: "play none none none"
        },
        opacity: 0,
        y: 40,
        stagger: 0.15,
        duration: 1.0,
        ease: "power2.out"
    });

    gsap.from(".about-info", {
        scrollTrigger: {
            trigger: ".about-info",
            start: "top 80%",
            toggleActions: "play none none none"
        },
        opacity: 0,
        y: 30,
        duration: 1.0,
        ease: "power2.out"
    });

    // 7. Timeline chronicle slide ins
    const timelineItems = document.querySelectorAll(".timeline-card-item");
    timelineItems.forEach(item => {
        const box = item.querySelector(".timeline-card-box");
        const marker = item.querySelector(".timeline-dot-marker");
        const isLeft = item.classList.contains("left");

        gsap.from(box, {
            scrollTrigger: {
                trigger: item,
                start: "top 80%",
                toggleActions: "play none none none"
            },
            opacity: 0,
            x: isLeft ? -70 : 70,
            duration: 1.2,
            ease: "power3.out"
        });

        gsap.from(marker, {
            scrollTrigger: {
                trigger: item,
                start: "top 80%",
                toggleActions: "play none none none"
            },
            scale: 0,
            opacity: 0,
            duration: 0.6,
            delay: 0.2,
            ease: "back.out(1.8)"
        });
    });

    // 8. Contact & Uplinks
    gsap.from(".footer-form-wrapper", {
        scrollTrigger: {
            trigger: "#contacts",
            start: "top 80%",
            toggleActions: "play none none none"
        },
        opacity: 0,
        y: 40,
        duration: 1.0,
        ease: "power2.out"
    });

    gsap.from(".footer-grid-row", {
        scrollTrigger: {
            trigger: ".footer-grid-row",
            start: "top 90%",
            toggleActions: "play none none none"
        },
        opacity: 0,
        y: 30,
        duration: 1.0,
        ease: "power2.out"
    });
}

/* ==========================================================================
   PLANET ACHIEVEMENT POPUP
   ========================================================================== */
(function initPlanetPopups() {
    const popup = document.getElementById('planet-popup');
    const popupTitle = document.getElementById('planet-popup-title');
    const popupDetail = document.getElementById('planet-popup-detail');
    const popupClose = document.getElementById('planet-popup-close');

    if (!popup) return;

    document.querySelectorAll('.planet-clickable').forEach(planet => {
        planet.addEventListener('click', function () {
            const achievement = this.dataset.achievement;
            const detail = this.dataset.detail;
            popupTitle.textContent = achievement || 'Achievement';
            popupDetail.textContent = detail || '';
            popup.classList.remove('hidden');
            gsap.fromTo(popup,
                { scale: 0.7, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.8)' }
            );
        });
    });

    popupClose.addEventListener('click', function () {
        gsap.to(popup, {
            scale: 0.7, opacity: 0, duration: 0.25, ease: 'power2.in',
            onComplete: () => popup.classList.add('hidden')
        });
    });

    // Close if clicking outside
    document.addEventListener('click', function (e) {
        if (!popup.classList.contains('hidden') &&
            !popup.contains(e.target) &&
            !e.target.closest('.planet-clickable')) {
            gsap.to(popup, {
                scale: 0.7, opacity: 0, duration: 0.25, ease: 'power2.in',
                onComplete: () => popup.classList.add('hidden')
            });
        }
    });
})();

/* ==========================================================================
   TIMELINE SPACESHIP - Scroll-following animation
   ========================================================================== */
(function initTimelineSpaceship() {
    const spaceship = document.getElementById('timeline-spaceship');
    const timelineContainer = document.querySelector('.timeline-container');
    if (!spaceship || !timelineContainer) return;

    const dots = document.querySelectorAll('.timeline-dot-marker');
    let currentDotIndex = 0;

    // Move ship to a dot position relative to the timeline container
    function moveShipToDot(dotEl) {
        const containerRect = timelineContainer.getBoundingClientRect();
        const dotRect = dotEl.getBoundingClientRect();
        const relTop = dotRect.top - containerRect.top + dotRect.height / 2 - 30;
        spaceship.style.top = Math.max(0, relTop) + 'px';
    }

    // Observe each dot
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                moveShipToDot(entry.target);
            }
        });
    }, { threshold: 0.5 });

        dots.forEach(dot => observer.observe(dot));
})();


