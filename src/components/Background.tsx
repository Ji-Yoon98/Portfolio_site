import * as THREE from 'three';

// 별 배경
export function setupBackground(scene: THREE.Scene) {
	const starsGeometry = new THREE.BufferGeometry();
	const starsMaterial = new THREE.PointsMaterial({
		color: 0xffffff,
		size: 0.1,
		sizeAttenuation: true, // 거리에 따라 크기가 작아지게
	});

	const starsVertices: number[] = [];
	for (let i = 0; i < 500; i++) {
		// 안개 범위(far: 250)를 고려하여 별을 더 넓게 퍼뜨립니다.
		const x = (Math.random() - 0.5) * 100;
		const y = (Math.random() - 0.5) * 100;
		const z = (Math.random() - 0.5) * 100;
		starsVertices.push(x, y, z);
	}

	starsGeometry.setAttribute(
		'position',
		new THREE.BufferAttribute(new Float32Array(starsVertices), 3)
	);

	const stars = new THREE.Points(starsGeometry, starsMaterial);
	scene.add(stars);
}

// 지면
export function setupGround(scene: THREE.Scene) {
	const size = 100;
	const segments = 100;
	const geometry = new THREE.SphereGeometry(
		50,
		64,
		64,
		0,
		Math.PI * 2,
		0,
		Math.PI / 2
	);
	geometry.rotateX(Math.PI);

	const pos = geometry.attributes.position as THREE.BufferAttribute;
	const center = new THREE.Vector2(0, 0);

	for (let i = 0; i < pos.count; i++) {
		const x = pos.getX(i);
		const z = pos.getZ(i);

		// 거리 기반 높이 — 중심이 가장 높고 멀수록 낮아짐
		const dist = Math.sqrt(x * x + z * z);
		const hillHeight = Math.max(
			0,
			12 - dist * 0.5 - Math.max(0, 1.5 - dist) ** 2 * 0.2
		);

		// 약간의 랜덤 노이즈로 자연스럽게
		const noise = (Math.random() - 0.5) * 1.5;

		pos.setY(i, hillHeight + noise);
	}

	pos.needsUpdate = true;
	geometry.computeVertexNormals();

	const material = new THREE.MeshStandardMaterial({
		color: 0x223b6d,
		flatShading: true,
		roughness: 0.8,
		metalness: 0.2,
		emissive: 0x0a1122,
	});

	const mesh = new THREE.Mesh(geometry, material);
	mesh.receiveShadow = true;
	scene.add(mesh);
}
