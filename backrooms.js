// THE BACKROOMS - Main Engine
// Reality integrity: COMPROMISED

class BackroomsEngine {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.rooms = [];
        this.entities = [];
        this.sanity = 100;
        this.realityIntegrity = 100;
        this.playerPosition = { x: 0, y: 1.6, z: 0 };
        this.playerVelocity = { x: 0, z: 0 };
        this.mouseMovement = { x: 0, y: 0 };
        this.keys = {};
        this.roomSize = 20;
        this.audioContext = null;
        this.humSound = null;
        this.time = 0;
        this.glitchIntensity = 0;
        this.messages = [
            "You hear footsteps behind you. When you turn, there's nothing.",
            "The walls seem closer than before.",
            "Did that hallway just... move?",
            "You feel like you've been here before.",
            "Something is watching.",
            "The hum grows louder.",
            "You are not supposed to be here.",
            "It knows you're here.",
            "There is no escape.",
            "You've been walking for hours... or has it been minutes?",
            "The fluorescent lights flicker in patterns. Is it morse code?",
            "You smell almond water nearby.",
            "Your shadow is facing the wrong direction.",
            "The carpet is wetter here."
        ];

        this.init();
    }

    init() {
        // Scene setup
        this.scene = new THREE.Scene();
        this.scene.fog = new THREE.Fog(0xd4c5a0, 10, 50);

        // Camera
        this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        this.camera.position.set(0, 1.6, 0);

        // Renderer
        this.renderer = new THREE.WebGLRenderer({ antialias: false });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        document.getElementById('canvas-container').appendChild(this.renderer.domElement);

        // Generate initial rooms
        this.generateRooms();

        // Add ambient lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
        this.scene.add(ambientLight);

        // Event listeners
        document.addEventListener('keydown', (e) => this.keys[e.key.toLowerCase()] = true);
        document.addEventListener('keyup', (e) => this.keys[e.key.toLowerCase()] = false);
        document.addEventListener('mousemove', (e) => this.onMouseMove(e));

        window.addEventListener('resize', () => this.onResize());

        // Start button
        document.getElementById('start-btn').addEventListener('click', () => {
            this.start();
        });

        // Spawn entities
        this.spawnEntities();

        // Start ambient audio
        this.initAudio();

        // Random events
        setInterval(() => this.randomEvent(), 15000);
    }

    start() {
        document.getElementById('intro').style.display = 'none';
        this.renderer.domElement.requestPointerLock();
        this.animate();
    }

    generateRooms() {
        const roomConfigs = [
            { width: 20, height: 3, depth: 30 },
            { width: 15, height: 3, depth: 15 },
            { width: 40, height: 3, depth: 20 },
            { width: 10, height: 3, depth: 50 }
        ];

        // Generate a grid of interconnected rooms
        for (let x = -3; x <= 3; x++) {
            for (let z = -3; z <= 3; z++) {
                const config = roomConfigs[Math.floor(Math.random() * roomConfigs.length)];
                this.createRoom(x * 25, 0, z * 25, config);
            }
        }
    }

    createRoom(offsetX, offsetY, offsetZ, config) {
        const room = new THREE.Group();
        room.position.set(offsetX, offsetY, offsetZ);

        // Yellowed wallpaper texture
        const wallMaterial = new THREE.MeshStandardMaterial({
            color: 0xe8dcc0,
            roughness: 0.9,
            metalness: 0.1
        });

        const ceilingMaterial = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            roughness: 0.8,
            metalness: 0.1
        });

        const carpetMaterial = new THREE.MeshStandardMaterial({
            color: 0x8b7355,
            roughness: 1.0,
            metalness: 0
        });

        // Floor
        const floor = new THREE.Mesh(
            new THREE.PlaneGeometry(config.width, config.depth),
            carpetMaterial
        );
        floor.rotation.x = -Math.PI / 2;
        floor.receiveShadow = true;
        room.add(floor);

        // Ceiling
        const ceiling = new THREE.Mesh(
            new THREE.PlaneGeometry(config.width, config.depth),
            ceilingMaterial
        );
        ceiling.rotation.x = Math.PI / 2;
        ceiling.position.y = config.height;
        room.add(ceiling);

        // Walls
        const wallThickness = 0.2;

        // North wall
        const northWall = new THREE.Mesh(
            new THREE.BoxGeometry(config.width, config.height, wallThickness),
            wallMaterial
        );
        northWall.position.z = -config.depth / 2;
        northWall.position.y = config.height / 2;
        northWall.castShadow = true;
        northWall.receiveShadow = true;
        room.add(northWall);

        // South wall
        const southWall = new THREE.Mesh(
            new THREE.BoxGeometry(config.width, config.height, wallThickness),
            wallMaterial
        );
        southWall.position.z = config.depth / 2;
        southWall.position.y = config.height / 2;
        southWall.castShadow = true;
        southWall.receiveShadow = true;
        room.add(southWall);

        // East wall with random openings
        if (Math.random() > 0.3) {
            const eastWall = new THREE.Mesh(
                new THREE.BoxGeometry(wallThickness, config.height, config.depth),
                wallMaterial
            );
            eastWall.position.x = config.width / 2;
            eastWall.position.y = config.height / 2;
            eastWall.castShadow = true;
            eastWall.receiveShadow = true;
            room.add(eastWall);
        }

        // West wall with random openings
        if (Math.random() > 0.3) {
            const westWall = new THREE.Mesh(
                new THREE.BoxGeometry(wallThickness, config.height, config.depth),
                wallMaterial
            );
            westWall.position.x = -config.width / 2;
            westWall.position.y = config.height / 2;
            westWall.castShadow = true;
            westWall.receiveShadow = true;
            room.add(westWall);
        }

        // Add fluorescent lights
        this.addLights(room, config);

        // Random pillars
        if (Math.random() > 0.6) {
            const pillar = new THREE.Mesh(
                new THREE.BoxGeometry(0.5, config.height, 0.5),
                wallMaterial
            );
            pillar.position.set(
                (Math.random() - 0.5) * config.width * 0.8,
                config.height / 2,
                (Math.random() - 0.5) * config.depth * 0.8
            );
            pillar.castShadow = true;
            room.add(pillar);
        }

        this.scene.add(room);
        this.rooms.push(room);
    }

    addLights(room, config) {
        const numLights = Math.floor(Math.random() * 3) + 2;

        for (let i = 0; i < numLights; i++) {
            // Light fixture
            const fixture = new THREE.Mesh(
                new THREE.BoxGeometry(3, 0.1, 0.3),
                new THREE.MeshBasicMaterial({ color: 0x333333 })
            );
            fixture.position.set(
                (Math.random() - 0.5) * config.width * 0.8,
                config.height - 0.1,
                (Math.random() - 0.5) * config.depth * 0.8
            );

            // Point light
            const light = new THREE.PointLight(0xffffcc, 0.8, 20);
            light.position.copy(fixture.position);
            light.position.y -= 0.2;
            light.castShadow = true;
            light.userData.flickerSpeed = Math.random() * 0.1 + 0.05;
            light.userData.baseIntensity = 0.8;

            room.add(fixture);
            room.add(light);
        }
    }

    spawnEntities() {
        // Spawn a few lurking entities
        for (let i = 0; i < 3; i++) {
            const entity = this.createEntity(
                (Math.random() - 0.5) * 100,
                1,
                (Math.random() - 0.5) * 100
            );
            this.entities.push(entity);
        }
    }

    createEntity(x, y, z) {
        // Shadow entity
        const geometry = new THREE.BoxGeometry(0.6, 2, 0.6);
        const material = new THREE.MeshStandardMaterial({
            color: 0x000000,
            transparent: true,
            opacity: 0.7,
            emissive: 0x330000,
            emissiveIntensity: 0.2
        });

        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(x, y, z);
        mesh.castShadow = true;

        this.scene.add(mesh);

        return {
            mesh: mesh,
            velocity: { x: 0, z: 0 },
            target: null,
            awarenessRadius: 30,
            chaseSpeed: 0.03,
            wanderSpeed: 0.01,
            state: 'wander'
        };
    }

    updateEntities() {
        this.entities.forEach(entity => {
            const dx = this.camera.position.x - entity.mesh.position.x;
            const dz = this.camera.position.z - entity.mesh.position.z;
            const distance = Math.sqrt(dx * dx + dz * dz);

            if (distance < entity.awarenessRadius) {
                // Chase player
                entity.state = 'chase';
                const angle = Math.atan2(dz, dx);
                entity.mesh.position.x += Math.cos(angle) * entity.chaseSpeed;
                entity.mesh.position.z += Math.sin(angle) * entity.chaseSpeed;

                if (distance < 3) {
                    this.sanity -= 0.5;
                    this.glitchIntensity = Math.min(1, this.glitchIntensity + 0.1);

                    if (distance < 1.5) {
                        this.showWarning('IT FOUND YOU');
                        this.sanity = Math.max(0, this.sanity - 5);
                    }
                }
            } else {
                // Wander
                entity.state = 'wander';
                if (Math.random() < 0.02) {
                    entity.velocity.x = (Math.random() - 0.5) * entity.wanderSpeed;
                    entity.velocity.z = (Math.random() - 0.5) * entity.wanderSpeed;
                }
                entity.mesh.position.x += entity.velocity.x;
                entity.mesh.position.z += entity.velocity.z;
            }

            // Make entities phase in and out
            entity.mesh.material.opacity = 0.3 + Math.sin(this.time * 0.001) * 0.4;
        });

        document.getElementById('entities').textContent =
            this.entities.filter(e => e.state === 'chase').length;
    }

    onMouseMove(event) {
        if (document.pointerLockElement === this.renderer.domElement) {
            this.mouseMovement.x += event.movementX * 0.002;
            this.mouseMovement.y += event.movementY * 0.002;
            this.mouseMovement.y = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, this.mouseMovement.y));
        }
    }

    updateCamera() {
        this.camera.rotation.order = 'YXZ';
        this.camera.rotation.y = -this.mouseMovement.x;
        this.camera.rotation.x = -this.mouseMovement.y;
    }

    updateMovement() {
        const speed = this.keys['shift'] ? 0.15 : 0.08;
        const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion);
        const right = new THREE.Vector3(1, 0, 0).applyQuaternion(this.camera.quaternion);

        forward.y = 0;
        right.y = 0;
        forward.normalize();
        right.normalize();

        if (this.keys['w']) {
            this.camera.position.add(forward.multiplyScalar(speed));
        }
        if (this.keys['s']) {
            this.camera.position.add(forward.multiplyScalar(-speed));
        }
        if (this.keys['a']) {
            this.camera.position.add(right.multiplyScalar(-speed));
        }
        if (this.keys['d']) {
            this.camera.position.add(right.multiplyScalar(speed));
        }

        // Keep camera at eye level
        this.camera.position.y = 1.6;

        // Update HUD
        document.getElementById('position').textContent =
            `X:${Math.floor(this.camera.position.x)} Z:${Math.floor(this.camera.position.z)}`;
    }

    initAudio() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.createAmbientHum();
        } catch (e) {
            console.log('Audio not available');
        }
    }

    createAmbientHum() {
        if (!this.audioContext) return;

        // Create oscillators for the fluorescent hum
        const oscillator1 = this.audioContext.createOscillator();
        const oscillator2 = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator1.type = 'sine';
        oscillator2.type = 'sine';
        oscillator1.frequency.value = 120; // 60Hz hum and harmonic
        oscillator2.frequency.value = 180;

        gainNode.gain.value = 0.03;

        oscillator1.connect(gainNode);
        oscillator2.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        oscillator1.start();
        oscillator2.start();

        // Random pitch variations
        setInterval(() => {
            if (Math.random() < 0.3) {
                oscillator1.frequency.value = 120 + (Math.random() - 0.5) * 10;
                oscillator2.frequency.value = 180 + (Math.random() - 0.5) * 15;
            }
        }, 2000);
    }

    updateLights() {
        this.scene.traverse((object) => {
            if (object instanceof THREE.PointLight && object.userData.flickerSpeed) {
                // Flicker effect
                const flicker = Math.sin(this.time * object.userData.flickerSpeed) * 0.2 +
                               (Math.random() < 0.05 ? Math.random() * 0.3 : 0);
                object.intensity = object.userData.baseIntensity + flicker;
            }
        });
    }

    updateSanity() {
        // Gradual sanity drain
        this.sanity = Math.max(0, this.sanity - 0.005);

        // Update sanity bar
        const sanityFill = document.getElementById('sanity-fill');
        sanityFill.style.width = this.sanity + '%';

        // Sanity effects
        if (this.sanity < 50) {
            this.glitchIntensity = Math.max(this.glitchIntensity, 0.2);
        }
        if (this.sanity < 25) {
            this.glitchIntensity = Math.max(this.glitchIntensity, 0.5);
            if (Math.random() < 0.001) {
                this.showMessage(this.messages[Math.floor(Math.random() * this.messages.length)]);
            }
        }
        if (this.sanity <= 0) {
            this.showWarning('REALITY COLLAPSED');
            setTimeout(() => location.reload(), 3000);
        }

        // Reality integrity
        this.realityIntegrity = Math.max(0, this.realityIntegrity - 0.002);
        document.getElementById('reality').textContent = Math.floor(this.realityIntegrity) + '%';
    }

    applyGlitchEffect() {
        const overlay = document.getElementById('glitch-overlay');
        overlay.style.opacity = this.glitchIntensity;

        // Camera glitch
        if (Math.random() < this.glitchIntensity * 0.1) {
            this.camera.position.x += (Math.random() - 0.5) * 0.5;
            this.camera.position.z += (Math.random() - 0.5) * 0.5;
        }

        // Fog glitch
        if (Math.random() < this.glitchIntensity * 0.05) {
            this.scene.fog.near = 5 + Math.random() * 10;
            this.scene.fog.far = 30 + Math.random() * 40;
        }

        this.glitchIntensity *= 0.95; // Decay
    }

    randomEvent() {
        const events = [
            () => {
                this.showMessage("You hear something in the distance...");
                this.spawnEntities();
            },
            () => {
                this.showMessage("The lights flicker more intensely.");
                this.glitchIntensity = 0.8;
            },
            () => {
                this.showMessage("Time feels... wrong.");
                this.sanity -= 10;
            },
            () => {
                this.showMessage(this.messages[Math.floor(Math.random() * this.messages.length)]);
            }
        ];

        events[Math.floor(Math.random() * events.length)]();
    }

    showMessage(text) {
        const msg = document.getElementById('messages');
        msg.textContent = text;
        msg.style.opacity = 1;
        setTimeout(() => {
            msg.style.opacity = 0;
        }, 4000);
    }

    showWarning(text) {
        const warning = document.getElementById('warning');
        warning.textContent = text;
        warning.style.display = 'block';
        setTimeout(() => {
            warning.style.display = 'none';
        }, 2000);
    }

    onResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        this.time = performance.now();

        this.updateMovement();
        this.updateCamera();
        this.updateEntities();
        this.updateLights();
        this.updateSanity();
        this.applyGlitchEffect();

        // Update time display
        const minutes = Math.floor(this.time / 60000);
        document.getElementById('time').textContent = minutes + ' MIN';

        this.renderer.render(this.scene, this.camera);
    }
}

// Initialize when page loads
window.addEventListener('load', () => {
    new BackroomsEngine();
});
