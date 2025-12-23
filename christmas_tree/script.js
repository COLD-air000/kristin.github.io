// 3D Christmas Tree Application
class ChristmasTreeApp {
    constructor() {
        // Scene, camera, renderer
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        
        // Christmas tree components
        this.tree = null;
        this.treeTopStar = null;
        this.lights = [];
        
        // Particle systems
        this.snowParticles = null;
        this.lightParticles = [];
        
        // Interaction controls
        this.mouseX = 0;
        this.mouseY = 0;
        this.targetRotationX = 0;
        this.targetRotationY = 0;
        this.isMouseDown = false;
        
        // Animation control
        this.animationId = null;
        this.time = 0;
        
        // Music control
        this.musicPlaying = false;
        this.audioElement = null;
        
        // Initialize
        this.init();
    }
    
    // Initialization function
    async init() {
        await this.setupScene();
        this.createTree();
        this.createTreeTopStar();
        this.createLights();
        this.addSnowOnTree();
        this.createSnowEffect();
        this.createLightParticles();
        this.setupEventListeners();
        this.setupMusicControl();
        this.hideLoading();
        this.animate();
    }
    
    // Setup 3D Scene
    async setupScene() {
        // Create scene
        this.scene = new THREE.Scene();
        this.scene.fog = new THREE.Fog(0x0a0e27, 10, 50);
        
        // Setup camera
        this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        this.camera.position.set(0, 5, 15);
        this.camera.lookAt(0, 0, 0);
        
        // Setup renderer
        const canvas = document.getElementById('christmas-canvas');
        this.renderer = new THREE.WebGLRenderer({ 
            canvas: canvas,
            antialias: true,
            alpha: true
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        
        // Add ambient light
        const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
        this.scene.add(ambientLight);
        
        // Enhanced main spotlight with better positioning
        const spotLight = new THREE.SpotLight(0xffffff, 1.2);
        spotLight.position.set(3, 12, 3);
        spotLight.castShadow = true;
        spotLight.shadow.mapSize.width = 2048;
        spotLight.shadow.mapSize.height = 2048;
        spotLight.shadow.camera.near = 0.5;
        spotLight.shadow.camera.far = 50;
        spotLight.angle = Math.PI / 5;
        spotLight.penumbra = 0.4;
        spotLight.target.position.set(0, 2, 0);
        this.scene.add(spotLight);
        this.scene.add(spotLight.target);
        
        // Additional fill light for enhanced detail visibility
        const fillLight = new THREE.DirectionalLight(0xffffff, 0.3);
        fillLight.position.set(-5, 8, -5);
        this.scene.add(fillLight);
        
        // Add colored auxiliary lights
        const coloredLight1 = new THREE.PointLight(0xff6b6b, 0.5, 20);
        coloredLight1.position.set(-5, 5, -5);
        this.scene.add(coloredLight1);
        
        const coloredLight2 = new THREE.PointLight(0x4ecdc4, 0.5, 20);
        coloredLight2.position.set(5, 5, -5);
        this.scene.add(coloredLight2);
    }
    
    // Create High-End Christmas Tree
    createTree() {
        this.tree = new THREE.Group();
        
        // Enhanced tree trunk with higher detail
        const trunkGeometry = new THREE.CylinderGeometry(0.5, 0.7, 2, 16, 4);
        const trunkMaterial = new THREE.MeshStandardMaterial({ 
            color: 0x8b4513,
            roughness: 0.8,
            metalness: 0.1
        });
        const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
        trunk.position.y = -1;
        trunk.castShadow = true;
        trunk.receiveShadow = true;
        this.tree.add(trunk);
        
        // Tree layers (6 cone sections for ultra-lush crown)
        const leafColors = [
            0x2d5016, // Deep dark green (bottom)
            0x3a6324, // Dark forest green
            0x4a7c3a, // Forest green
            0x5a954f, // Medium green
            0x6baf65, // Bright green
            0x7cb342  // Light green (top)
        ];
        
        for (let i = 0; i < 6; i++) {
            const radius = 3.5 - i * 0.55; // More gradual radius decrease
            const height = 3.2 - i * 0.35;  // More gradual height decrease
            const geometry = new THREE.ConeGeometry(radius, height, 24, 8);
            
            const material = new THREE.MeshStandardMaterial({ 
                color: leafColors[i],
                roughness: 0.8,
                metalness: 0.2,
                transparent: true,
                opacity: 0.92
            });
            
            const leaves = new THREE.Mesh(geometry, material);
            leaves.position.y = 0.8 + i * 1.2; // Adjusted positioning
            leaves.castShadow = true;
            leaves.receiveShadow = true;
            
            // Add pine branch details (small cylinders/cones)
            const branchGroup = new THREE.Group();
            const branchCount = 15 + Math.floor(Math.random() * 10);
            
            for (let j = 0; j < branchCount; j++) {
                const branchAngle = Math.random() * Math.PI * 2;
                const branchHeight = Math.random() * height * 0.8 - height * 0.4;
                const branchRadius = radius * 0.8 * Math.random();
                
                // Create small branch protrusions
                const branchGeometry = new THREE.ConeGeometry(0.05 + Math.random() * 0.03, 0.2 + Math.random() * 0.2, 6);
                const branchMaterial = new THREE.MeshStandardMaterial({
                    color: leafColors[i],
                    roughness: 0.85,
                    metalness: 0.15
                });
                
                const branch = new THREE.Mesh(branchGeometry, branchMaterial);
                branch.position.set(
                    Math.cos(branchAngle) * branchRadius,
                    branchHeight,
                    Math.sin(branchAngle) * branchRadius
                );
                
                // Random branch orientation
                branch.rotation.x = (Math.random() - 0.5) * 0.8;
                branch.rotation.z = (Math.random() - 0.5) * 0.8;
                
                branchGroup.add(branch);
            }
            
            leaves.add(branchGroup);
            this.tree.add(leaves);
        }
        
        this.scene.add(this.tree);
    }
    
    // Add Snow Coverage on Tree
    addSnowOnTree() {
        const snowGroup = new THREE.Group();
        
        // Snow material
        const snowMaterial = new THREE.MeshLambertMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: 0.9
        });
        
        // Generate snow patches on each tree layer
        for (let layerIndex = 0; layerIndex < 6; layerIndex++) {
            const layerY = 0.8 + layerIndex * 1.2;
            const layerRadius = 3.5 - layerIndex * 0.55;
            const snowPatchCount = 15 + Math.floor(Math.random() * 10);
            
            for (let i = 0; i < snowPatchCount; i++) {
                // Generate positions mostly on top surfaces
                const angle = Math.random() * Math.PI * 2;
                const radius = Math.random() * layerRadius * 0.7; // Keep mostly within radius
                
                // Calculate position on cone surface
                const heightVariation = (Math.random() - 0.5) * 0.3;
                const x = Math.cos(angle) * radius;
                const z = Math.sin(angle) * radius;
                const y = layerY + heightVariation;
                
                // Create varied snow patch shapes
                const patchType = Math.random();
                let snowPatch;
                
                if (patchType < 0.4) {
                    // Flat snow patches
                    const geometry = new THREE.CircleGeometry(
                        0.1 + Math.random() * 0.15, 
                        6 + Math.floor(Math.random() * 6)
                    );
                    snowPatch = new THREE.Mesh(geometry, snowMaterial);
                    snowPatch.rotation.x = -Math.PI / 2 + (Math.random() - 0.5) * 0.4;
                } 
                else if (patchType < 0.7) {
                    // Small mounds
                    const geometry = new THREE.ConeGeometry(
                        0.08 + Math.random() * 0.12, 
                        0.05 + Math.random() * 0.1, 
                        6
                    );
                    snowPatch = new THREE.Mesh(geometry, snowMaterial);
                    snowPatch.rotation.z = (Math.random() - 0.5) * 0.3;
                } 
                else {
                    // Tiny snow balls
                    const geometry = new THREE.SphereGeometry(
                        0.03 + Math.random() * 0.07, 
                        6, 
                        4
                    );
                    snowPatch = new THREE.Mesh(geometry, snowMaterial);
                }
                
                // Position and random rotation
                snowPatch.position.set(x, y, z);
                snowPatch.rotation.y = Math.random() * Math.PI * 2;
                
                // Add slight transparency variation
                snowPatch.material = snowMaterial.clone();
                snowPatch.material.opacity = 0.7 + Math.random() * 0.2;
                
                snowPatch.castShadow = true;
                snowPatch.receiveShadow = true;
                
                snowGroup.add(snowPatch);
            }
        }
        
        // Add extra snow on tree top (around star base)
        const topSnowCount = 20;
        for (let i = 0; i < topSnowCount; i++) {
            const angle = Math.random() * Math.PI * 2;
            const radius = Math.random() * 0.8;
            
            const geometry = new THREE.SphereGeometry(
                0.02 + Math.random() * 0.05, 
                6, 
                4
            );
            const snow = new THREE.Mesh(geometry, snowMaterial);
            
            snow.position.set(
                Math.cos(angle) * radius,
                4.8 + Math.random() * 0.4,
                Math.sin(angle) * radius
            );
            
            snow.material = snowMaterial.clone();
            snow.material.opacity = 0.6 + Math.random() * 0.3;
            
            snow.castShadow = true;
            snow.receiveShadow = true;
            
            snowGroup.add(snow);
        }
        
        // Merge snow patches for performance optimization
        const mergedGeometry = new THREE.BufferGeometry();
        const geometries = [];
        
        snowGroup.traverse((child) => {
            if (child.isMesh && child.geometry) {
                child.updateMatrixWorld();
                const geometry = child.geometry.clone();
                geometry.applyMatrix4(child.matrixWorld);
                geometries.push(geometry);
            }
        });
        
        if (geometries.length > 0) {
            // Use BufferGeometryUtils if available, otherwise add as group
            try {
                mergedGeometry = THREE.BufferGeometryUtils.mergeBufferGeometries(geometries);
                const mergedMesh = new THREE.Mesh(mergedGeometry, snowMaterial);
                mergedMesh.castShadow = true;
                mergedMesh.receiveShadow = true;
                this.tree.add(mergedMesh);
            } catch (e) {
                // Fallback to group if merge fails
                this.tree.add(snowGroup);
            }
        } else {
            this.tree.add(snowGroup);
        }
    }
    
    // Create Cinema-Quality Tree Top Star
    createTreeTopStar() {
        const starGroup = new THREE.Group();
        
        // Create 2D star shape with extrusion
        const starShape = new THREE.Shape();
        const outerRadius = 0.8;
        const innerRadius = 0.35;
        const points = 5;
        
        for (let i = 0; i < points * 2; i++) {
            const angle = (i * Math.PI) / points;
            const radius = i % 2 === 0 ? outerRadius : innerRadius;
            const x = Math.cos(angle - Math.PI / 2) * radius;
            const y = Math.sin(angle - Math.PI / 2) * radius;
            
            if (i === 0) {
                starShape.moveTo(x, y);
            } else {
                starShape.lineTo(x, y);
            }
        }
        starShape.closePath();
        
        // Extrude the star shape to create 3D star
        const extrudeSettings = {
            steps: 2,
            depth: 0.3,
            bevelEnabled: true,
            bevelThickness: 0.05,
            bevelSize: 0.05,
            bevelSegments: 3
        };
        
        const starGeometry = new THREE.ExtrudeGeometry(starShape, extrudeSettings);
        const starMaterial = new THREE.MeshStandardMaterial({ 
            color: 0xffdf00,
            roughness: 0.1,
            metalness: 0.3,
            emissive: 0xffdf00,
            emissiveIntensity: 1.2
        });
        
        const starMesh = new THREE.Mesh(starGeometry, starMaterial);
        starMesh.castShadow = true;
        starGroup.add(starMesh);
        
        // Create pulsating light points at star tips
        const tipLights = [];
        for (let i = 0; i < points; i++) {
            const angle = (i * 2 * Math.PI) / points;
            
            // Tiny sphere at each tip
            const tipGeometry = new THREE.SphereGeometry(0.08, 8, 8);
            const tipMaterial = new THREE.MeshStandardMaterial({
                color: 0xffffff,
                emissive: 0xffffff,
                emissiveIntensity: 0.8
            });
            
            const tipMesh = new THREE.Mesh(tipGeometry, tipMaterial);
            tipMesh.position.set(
                Math.cos(angle - Math.PI / 2) * outerRadius,
                0.15,
                Math.sin(angle - Math.PI / 2) * outerRadius
            );
            starGroup.add(tipMesh);
            
            // Pulsating point light at each tip
            const tipLight = new THREE.PointLight(0xffdf00, 0.8, 8);
            tipLight.position.copy(tipMesh.position);
            tipLight.userData = {
                baseIntensity: 0.8,
                pulseSpeed: 0.03 + Math.random() * 0.02,
                phase: Math.random() * Math.PI * 2
            };
            starGroup.add(tipLight);
            tipLights.push(tipLight);
        }
        
        // Create halo sprite effect
        const spriteGeometry = new THREE.PlaneGeometry(3, 3);
        const spriteMaterial = new THREE.SpriteMaterial({
            map: this.createGlowTexture(),
            color: 0xffdf00,
            blending: THREE.AdditiveBlending,
            opacity: 0.6
        });
        
        const haloSprite = new THREE.Sprite(spriteMaterial);
        haloSprite.position.y = 0.2;
        starGroup.add(haloSprite);
        
        // Main star light
        const starLight = new THREE.PointLight(0xffdf00, 1.5, 15);
        starLight.position.set(0, 0.2, 0);
        starGroup.add(starLight);
        
        // Spotlight from star to tree top
        const spotLight = new THREE.SpotLight(0xffdf00, 0.5, 20, Math.PI / 8, 0.3, 2);
        spotLight.position.set(0, 0.2, 0);
        spotLight.target.position.set(0, -1, 0);
        starGroup.add(spotLight);
        starGroup.add(spotLight.target);
        
        // Star dust particles
        this.createStarDustParticles(starGroup);
        
        // Position the entire star assembly
        starGroup.position.y = 5.5;
        this.treeTopStar = starGroup;
        this.tree.add(this.treeTopStar);
        
        // Store references for animation
        this.starTipLights = tipLights;
        this.starHalo = haloSprite;
    }
    
    // Create glowing texture for halo
    createGlowTexture() {
        const canvas = document.createElement('canvas');
        canvas.width = 256;
        canvas.height = 256;
        const context = canvas.getContext('2d');
        
        // Create radial gradient
        const gradient = context.createRadialGradient(128, 128, 0, 128, 128, 128);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
        gradient.addColorStop(0.2, 'rgba(255, 223, 0, 0.6)');
        gradient.addColorStop(0.5, 'rgba(255, 223, 0, 0.3)');
        gradient.addColorStop(1, 'rgba(255, 223, 0, 0)');
        
        context.fillStyle = gradient;
        context.fillRect(0, 0, 256, 256);
        
        const texture = new THREE.CanvasTexture(canvas);
        return texture;
    }
    
    // Create star dust particles
    createStarDustParticles(parentGroup) {
        const particleCount = 30;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const velocities = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);
        
        for (let i = 0; i < particleCount; i++) {
            const i3 = i * 3;
            const angle = Math.random() * Math.PI * 2;
            const radius = Math.random() * 0.3;
            
            positions[i3] = Math.cos(angle) * radius;
            positions[i3 + 1] = Math.random() * 0.5 - 0.25;
            positions[i3 + 2] = Math.sin(angle) * radius;
            
            velocities[i3] = (Math.random() - 0.5) * 0.01;
            velocities[i3 + 1] = Math.random() * 0.02 + 0.01;
            velocities[i3 + 2] = (Math.random() - 0.5) * 0.01;
            
            // Golden color
            colors[i3] = 1.0;
            colors[i3 + 1] = 0.87;
            colors[i3 + 2] = 0.0;
        }
        
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('velocity', new THREE.BufferAttribute(velocities, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        
        const material = new THREE.PointsMaterial({
            size: 0.03,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending,
            vertexColors: true
        });
        
        const particles = new THREE.Points(geometry, material);
        parentGroup.add(particles);
        this.starDustParticles = particles;
    }
    
    // Create Premium Christmas Lights System
    createLights() {
        // Enhanced color palette with festive colors
        const lightColors = [
            0xff0000, // Red
            0x00ff00, // Green
            0x0000ff, // Blue
            0xffff00, // Yellow
            0xff8800, // Orange
            0xff66b2, // Pink
            0x9933ff, // Purple
            0x00ffff, // Cyan
            0xff1493, // Deep Pink
            0xffd700  // Gold
        ];
        
        const lightPositions = [];
        const lightCount = 45; // Increased to 45 lights
        
        // Generate strategic light positions on the tree
        for (let i = 0; i < lightCount; i++) {
            const angle = Math.random() * Math.PI * 2;
            const height = Math.random() * 6 + 0.5; // Adjusted for 6-layer tree
            const radius = (3.5 - height / 2) * 0.8;
            
            lightPositions.push({
                x: Math.cos(angle) * radius,
                y: height,
                z: Math.sin(angle) * radius
            });
        }
        
        // Create premium crystal-like lights
        lightPositions.forEach((pos, index) => {
            const color = lightColors[index % lightColors.length];
            
            // Use IcosahedronGeometry for crystal-like appearance
            const geometry = new THREE.IcosahedronGeometry(0.08, 1);
            const material = new THREE.MeshStandardMaterial({ 
                color: color,
                emissive: color,
                emissiveIntensity: 0.6,
                metalness: 0.9,
                roughness: 0.1
            });
            
            const light = new THREE.Mesh(geometry, material);
            light.position.set(pos.x, pos.y, pos.z);
            
            // Enhanced animation data
            light.userData = {
                originalColor: color,
                flickerSpeed: Math.random() * 0.03 + 0.01,
                flickerPhase: Math.random() * Math.PI * 2,
                rotationSpeed: Math.random() * 0.02 + 0.005,
                baseScale: 0.8 + Math.random() * 0.4,
                phaseOffset: Math.random() * Math.PI * 2
            };
            
            // Enhanced point light source
            const pointLight = new THREE.PointLight(color, 0.8, 5);
            pointLight.position.copy(light.position);
            pointLight.userData = light.userData; // Share animation data
            
            const lightGroup = new THREE.Group();
            lightGroup.add(light);
            lightGroup.add(pointLight);
            
            this.tree.add(lightGroup);
            this.lights.push(lightGroup);
        });
    }
    
    // Create Snow Effect
    createSnowEffect() {
        const particleCount = 500;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const velocities = new Float32Array(particleCount * 3);
        
        for (let i = 0; i < particleCount; i++) {
            const i3 = i * 3;
            positions[i3] = (Math.random() - 0.5) * 30;
            positions[i3 + 1] = Math.random() * 20 + 10;
            positions[i3 + 2] = (Math.random() - 0.5) * 30;
            
            velocities[i3] = (Math.random() - 0.5) * 0.02;
            velocities[i3 + 1] = -Math.random() * 0.05 - 0.02;
            velocities[i3 + 2] = (Math.random() - 0.5) * 0.02;
        }
        
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('velocity', new THREE.BufferAttribute(velocities, 3));
        
        const material = new THREE.PointsMaterial({
            color: 0xffffff,
            size: 0.1,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending
        });
        
        this.snowParticles = new THREE.Points(geometry, material);
        this.scene.add(this.snowParticles);
    }
    
    // Create Decorative Light Particles
    createLightParticles() {
        const particleCount = 100;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);
        
        for (let i = 0; i < particleCount; i++) {
            const i3 = i * 3;
            positions[i3] = (Math.random() - 0.5) * 20;
            positions[i3 + 1] = Math.random() * 15;
            positions[i3 + 2] = (Math.random() - 0.5) * 20;
            
            const color = new THREE.Color();
            color.setHSL(Math.random(), 1, 0.5);
            colors[i3] = color.r;
            colors[i3 + 1] = color.g;
            colors[i3 + 2] = color.b;
        }
        
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        
        const material = new THREE.PointsMaterial({
            size: 0.05,
            transparent: true,
            opacity: 0.6,
            blending: THREE.AdditiveBlending,
            vertexColors: true
        });
        
        const particles = new THREE.Points(geometry, material);
        this.scene.add(particles);
        this.lightParticles.push(particles);
    }
    
    // Setup Event Listeners
    setupEventListeners() {
        // Mouse controls
        const canvas = document.getElementById('christmas-canvas');
        
        canvas.addEventListener('mousedown', (e) => {
            this.isMouseDown = true;
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });
        
        canvas.addEventListener('mousemove', (e) => {
            if (this.isMouseDown) {
                const deltaX = e.clientX - this.mouseX;
                const deltaY = e.clientY - this.mouseY;
                
                this.targetRotationY += deltaX * 0.01;
                this.targetRotationX += deltaY * 0.01;
                
                this.mouseX = e.clientX;
                this.mouseY = e.clientY;
            }
        });
        
        canvas.addEventListener('mouseup', () => {
            this.isMouseDown = false;
        });
        
        canvas.addEventListener('mouseleave', () => {
            this.isMouseDown = false;
        });
        
        // Touch controls
        canvas.addEventListener('touchstart', (e) => {
            this.isMouseDown = true;
            this.mouseX = e.touches[0].clientX;
            this.mouseY = e.touches[0].clientY;
        });
        
        canvas.addEventListener('touchmove', (e) => {
            if (this.isMouseDown) {
                const deltaX = e.touches[0].clientX - this.mouseX;
                const deltaY = e.touches[0].clientY - this.mouseY;
                
                this.targetRotationY += deltaX * 0.01;
                this.targetRotationX += deltaY * 0.01;
                
                this.mouseX = e.touches[0].clientX;
                this.mouseY = e.touches[0].clientY;
            }
        });
        
        canvas.addEventListener('touchend', () => {
            this.isMouseDown = false;
        });
        
        // Window resize
        window.addEventListener('resize', () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }
    
    // Hide Loading
    hideLoading() {
        const loading = document.getElementById('loading');
        loading.classList.add('hidden');
    }
    
    // Setup Music Control
    setupMusicControl() {
        this.audioElement = document.getElementById('christmas-music');
        
        // Add loading state indicator
        this.audioElement.addEventListener('loadstart', () => {
            console.log('Loading music...');
        });
        
        this.audioElement.addEventListener('canplay', () => {
            console.log('Music ready to play');
            // Auto-play when page loads
            this.audioElement.volume = 0.3; // Set volume to 30%
            this.audioElement.play().then(() => {
                console.log('Music auto-playing successfully');
                this.musicPlaying = true;
            }).catch(e => {
                console.log('Auto-play blocked by browser, click anywhere to play:', e);
                // Add click listener to start music
                const startMusic = () => {
                    this.audioElement.volume = 0.3; // Set volume to 30%
                    this.audioElement.play().then(() => {
                        console.log('Music started by user interaction');
                        this.musicPlaying = true;
                    }).catch(e => {
                        console.error('Music play failed:', e);
                    });
                    document.removeEventListener('click', startMusic);
                };
                document.addEventListener('click', startMusic);
            });
        });
        
        this.audioElement.addEventListener('error', (e) => {
            console.error('Music loading error:', e);
        });
    }
    
    // Animation Loop
    animate() {
        this.animationId = requestAnimationFrame(() => this.animate());
        
        this.time += 0.01;
        
        // Tree auto-rotation
        if (!this.isMouseDown) {
            this.targetRotationY += 0.005;
        }
        
        // Smooth transition to target rotation
        this.tree.rotation.y += (this.targetRotationY - this.tree.rotation.y) * 0.1;
        this.tree.rotation.x += (this.targetRotationX - this.tree.rotation.x) * 0.1;
        
        // Limit X-axis rotation angle
        this.tree.rotation.x = Math.max(-Math.PI / 6, Math.min(Math.PI / 6, this.tree.rotation.x));
        
        // Enhanced tree top star animation
        if (this.treeTopStar) {
            this.treeTopStar.rotation.y += 0.02;
            this.treeTopStar.rotation.z = Math.sin(this.time) * 0.1;
            
            // Floating motion
            this.treeTopStar.position.y = 5.5 + Math.sin(this.time * 0.8) * 0.15;
            
            // Pulsating tip lights
            if (this.starTipLights) {
                this.starTipLights.forEach(light => {
                    const userData = light.userData;
                    const pulseFactor = Math.sin(this.time * userData.pulseSpeed + userData.phase) * 0.3 + 0.7;
                    light.intensity = userData.baseIntensity * pulseFactor;
                });
            }
            
            // Halo pulsing
            if (this.starHalo) {
                this.starHalo.material.opacity = 0.4 + Math.sin(this.time * 0.04) * 0.2;
                this.starHalo.scale.setScalar(1.0 + Math.sin(this.time * 0.03) * 0.1);
            }
            
            // Star dust animation
            if (this.starDustParticles) {
                const positions = this.starDustParticles.geometry.attributes.position;
                const velocities = this.starDustParticles.geometry.attributes.velocity;
                
                for (let i = 0; i < positions.count; i++) {
                    const i3 = i * 3;
                    positions.array[i3] += velocities.array[i3];
                    positions.array[i3 + 1] += velocities.array[i3 + 1];
                    positions.array[i3 + 2] += velocities.array[i3];
                    
                    // Reset particles that float too high
                    if (positions.array[i3 + 1] > 1.5) {
                        positions.array[i3] = (Math.random() - 0.5) * 0.6;
                        positions.array[i3 + 1] = -0.25;
                        positions.array[i3 + 2] = (Math.random() - 0.5) * 0.6;
                    }
                }
                
                positions.needsUpdate = true;
            }
        }
        
        // Premium light animation effects
        this.lights.forEach((lightGroup, index) => {
            const light = lightGroup.children[0];
            const pointLight = lightGroup.children[1];
            const userData = light.userData;
            
            // Breathing/flickering effect
            const flickerFactor = Math.sin(this.time * userData.flickerSpeed + userData.flickerPhase) * 0.3 + 0.7;
            
            // Scale pulsing
            const scaleFactor = userData.baseScale * (1 + Math.sin(this.time * 0.02 + userData.phaseOffset) * 0.2);
            light.scale.setScalar(scaleFactor);
            
            // Emissive intensity variation
            light.material.emissiveIntensity = 0.4 + flickerFactor * 0.8;
            
            // Point light intensity variation
            if (pointLight) {
                pointLight.intensity = 0.5 + flickerFactor * 0.8;
            }
            
            // Gentle rotation for crystal effect
            light.rotation.y += userData.rotationSpeed;
            light.rotation.x = Math.sin(this.time * 0.01 + userData.phaseOffset) * 0.2;
        });
        
        // Snow animation
        if (this.snowParticles) {
            const positions = this.snowParticles.geometry.attributes.position;
            const velocities = this.snowParticles.geometry.attributes.velocity;
            
            for (let i = 0; i < positions.count; i++) {
                const i3 = i * 3;
                positions.array[i3] += velocities.array[i3];
                positions.array[i3 + 1] += velocities.array[i3 + 1];
                positions.array[i3 + 2] += velocities.array[i3 + 2];
                
                // Reset out-of-range snowflakes
                if (positions.array[i3 + 1] < -5) {
                    positions.array[i3] = (Math.random() - 0.5) * 30;
                    positions.array[i3 + 1] = 20;
                    positions.array[i3 + 2] = (Math.random() - 0.5) * 30;
                }
            }
            
            positions.needsUpdate = true;
        }
        
        // Light particle animation
        this.lightParticles.forEach((particles, index) => {
            particles.rotation.y += 0.001;
            particles.rotation.x += 0.0005;
        });
        
        // Camera slight movement
        this.camera.position.y = 5 + Math.sin(this.time * 0.5) * 0.2;
        this.camera.position.x = Math.sin(this.time * 0.3) * 0.5;
        this.camera.lookAt(0, 0, 0);
        
        // Render scene
        this.renderer.render(this.scene, this.camera);
    }
    
    // Cleanup function
    dispose() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        
        if (this.audioElement) {
            this.audioElement.pause();
        }
        
        // Cleanup Three.js resources
        this.scene.traverse((object) => {
            if (object.geometry) {
                object.geometry.dispose();
            }
            if (object.material) {
                if (Array.isArray(object.material)) {
                    object.material.forEach(material => material.dispose());
                } else {
                    object.material.dispose();
                }
            }
        });
        
        this.renderer.dispose();
    }
}

// Initialize app when page loads
document.addEventListener('DOMContentLoaded', () => {
    const app = new ChristmasTreeApp();
    
    // Cleanup resources on page unload
    window.addEventListener('beforeunload', () => {
        app.dispose();
    });
});