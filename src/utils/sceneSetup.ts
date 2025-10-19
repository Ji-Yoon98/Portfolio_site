import * as THREE from 'three';

export function setupScene(canvas: HTMLCanvasElement) {
	const scene = new THREE.Scene();
	const camera = new THREE.PerspectiveCamera(
		60,
		window.innerWidth / window.innerHeight,
		0.1,
		10000
	);
	const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
	renderer.setSize(window.innerWidth, window.innerHeight);
	renderer.shadowMap.enabled = true;
	renderer.setClearColor(0x050818); // 우주 톤
	scene.fog = new THREE.Fog(0x050818, 20, 120);

	camera.position.set(25, 20, 35);
	camera.lookAt(0, 5, 0);

	addStars(scene);

	return { scene, camera, renderer };
}

function addStars(scene: THREE.Scene) {
	const starGeometry = new THREE.BufferGeometry();
	const starCount = 2000;
	const positions = new Float32Array(starCount * 3);
	for (let i = 0; i < starCount * 3; i++) {
		positions[i] = (Math.random() - 0.5) * 2000;
	}
	starGeometry.setAttribute(
		'position',
		new THREE.BufferAttribute(positions, 3)
	);
	const starMaterial = new THREE.PointsMaterial({
		color: 0xffffff,
		size: 1.2,
		sizeAttenuation: true,
	});
	const stars = new THREE.Points(starGeometry, starMaterial);
	scene.add(stars);
}

export function addLights(scene: THREE.Scene) {
	const ambientLight = new THREE.AmbientLight(0x6688ff, 1.2);
	scene.add(ambientLight);

	const directionalLight = new THREE.DirectionalLight(0x00ffff, 1.5);
	directionalLight.position.set(20, 25, 15);
	directionalLight.castShadow = true;
	directionalLight.shadow.mapSize.width = 2048;
	directionalLight.shadow.mapSize.height = 2048;
	scene.add(directionalLight);

	const pointLight1 = new THREE.PointLight(0xff006e, 2, 100);
	pointLight1.position.set(-20, 15, -20);
	scene.add(pointLight1);

	const pointLight2 = new THREE.PointLight(0x00d9ff, 2, 100);
	pointLight2.position.set(20, 15, 20);
	scene.add(pointLight2);
}
