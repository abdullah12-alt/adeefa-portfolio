class ThreeScene {
    constructor() {
        this.container = document.getElementById('three-container');
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        
        this.blocks = [];
        this.mouseX = 0;
        this.mouseY = 0;
        this.scrollPos = 0;

        this.init();
    }

    init() {
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.container.appendChild(this.renderer.domElement);

        this.camera.position.z = 15;

        this.createArchitecture();
        this.addLights();
        this.addEventListeners();
        this.animate();
    }

    createArchitecture() {
        const material = new THREE.MeshPhongMaterial({
            color: 0xc5a059,
            wireframe: true,
            transparent: true,
            opacity: 0.3
        });

        // Create abstract floor plan elements
        for (let i = 0; i < 40; i++) {
            const width = Math.random() * 5 + 1;
            const height = Math.random() * 8 + 1;
            const depth = Math.random() * 5 + 1;
            
            const geometry = new THREE.BoxGeometry(width, height, depth);
            const mesh = new THREE.Mesh(geometry, material);
            
            mesh.position.x = (Math.random() - 0.5) * 40;
            mesh.position.y = (Math.random() - 0.5) * 20;
            mesh.position.z = (Math.random() - 0.5) * 15;
            
            mesh.rotation.x = Math.random() * Math.PI;
            mesh.rotation.y = Math.random() * Math.PI;
            
            this.scene.add(mesh);
            this.blocks.push({
                mesh: mesh,
                originalX: mesh.position.x,
                originalY: mesh.position.y,
                originalZ: mesh.position.z,
                speed: Math.random() * 0.01
            });
        }
    }

    addLights() {
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        this.scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
        directionalLight.position.set(5, 10, 7);
        this.scene.add(directionalLight);
    }

    addEventListeners() {
        window.addEventListener('resize', () => this.onResize());
        window.addEventListener('mousemove', (e) => {
            this.mouseX = (e.clientX / window.innerWidth) - 0.5;
            this.mouseY = (e.clientY / window.innerHeight) - 0.5;
        });
        window.addEventListener('scroll', () => {
            this.scrollPos = window.scrollY / window.innerHeight;
        });
    }

    onResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        const time = Date.now() * 0.0005;

        this.blocks.forEach((block, i) => {
            // Gentle rotation
            block.mesh.rotation.y += block.speed;
            block.mesh.rotation.x += block.speed / 2;

            // React to mouse
            block.mesh.position.x = block.originalX + (this.mouseX * 2);
            block.mesh.position.y = block.originalY + (this.mouseY * 2);

            // React to scroll
            block.mesh.position.z = block.originalZ + (this.scrollPos * 10);
            
            // Subtle floating motion
            block.mesh.position.y += Math.sin(time + i) * 0.01;
        });

        // Camera subtle movement
        this.camera.position.x += (this.mouseX * 5 - this.camera.position.x) * 0.05;
        this.camera.position.y += (-this.mouseY * 5 - this.camera.position.y) * 0.05;
        this.camera.lookAt(this.scene.position);

        this.renderer.render(this.scene, this.camera);
    }
}

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    new ThreeScene();
});
