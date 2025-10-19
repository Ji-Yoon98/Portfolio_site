import * as THREE from 'three';
import { Project } from '../types';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export const PROJECTS = [
	{
		pos: new THREE.Vector3(-2, 6, -18),
		color: 0xff0080,
		label: 'React Project',
	},
	{
		pos: new THREE.Vector3(12, 8, -12),
		color: 0x00ff80,
		label: 'Node.js API',
	},
	{ pos: new THREE.Vector3(-12, 6, -12), color: 0x0080ff, label: 'Web App' },
	{ pos: new THREE.Vector3(14, 8, 6), color: 0xffff00, label: 'AI Model' },
	{ pos: new THREE.Vector3(-14, 6, 6), color: 0xff00ff, label: 'Mobile App' },
	{ pos: new THREE.Vector3(-2, 8, 18), color: 0x00ffff, label: '3D Graphics' },
];

export const GAME_CONFIG = {
	moveSpeed: 0.15,
	gravity: 0.02,
	cameraRadius: 12,
	interactionDistance: 3,
	playerHeight: 3,
};

export function addLights(scene: THREE.Scene) {
	const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
	scene.add(ambientLight);

	const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
	directionalLight.position.set(10, 10, 10);
	directionalLight.castShadow = false; // 그림자 비활성화
	scene.add(directionalLight);
}

// export function createPlayer(): THREE.Mesh {
// 	const playerGeometry = new THREE.SphereGeometry(0.5, 32, 32);
// 	const playerMaterial = new THREE.MeshStandardMaterial({
// 		color: 0x00ff88,
// 		emissive: 0x00ff88,
// 		emissiveIntensity: 0.6,
// 	});
// 	return new THREE.Mesh(playerGeometry, playerMaterial);
// }

export function createPlayer(scene: THREE.Scene): THREE.Group {
	const loader = new GLTFLoader();
	const group = new THREE.Group(); // 회전 담당
	scene.add(group);

	loader.load(
		'/image/player.glb',
		(gltf) => {
			const model = gltf.scene;
			model.scale.set(1.5, 1.5, 1.5);

			// 플레이어를 눕히되, 그룹 회전에는 영향 주지 않음
			model.rotation.set(Math.PI / 6, Math.PI / 0.2, -Math.PI / 2.8);

			model.traverse((child) => {
				if ((child as THREE.Mesh).isMesh) {
					const mesh = child as THREE.Mesh;
					mesh.castShadow = true;
					mesh.receiveShadow = true;
				}
			});

			group.add(model);
		},
		undefined,
		(err) => console.error('🚨 GLTF load error:', err)
	);

	return group;
}

export function createCodeBlock(project: Project): THREE.Mesh {
	const geom = new THREE.BoxGeometry(1.5, 1.5, 1.5);
	const mat = new THREE.MeshStandardMaterial({
		color: project.color,
		emissive: project.color,
		emissiveIntensity: 0.4,
	});
	const mesh = new THREE.Mesh(geom, mat);
	mesh.position.copy(project.pos);
	mesh.castShadow = false; // 그림자 비활성화
	mesh.receiveShadow = false; // 그림자 비활성화
	return mesh;
}

export function createFloatingParticle() {
	const geom = new THREE.OctahedronGeometry(0.4);
	const mat = new THREE.MeshStandardMaterial({
		color: 0x00ffff,
		emissive: 0x00ffff,
		emissiveIntensity: 0.5,
	});
	const mesh = new THREE.Mesh(geom, mat);
	mesh.position.set(
		(Math.random() - 0.5) * 60,
		Math.random() * 15 + 3,
		(Math.random() - 0.5) * 60
	);
	return mesh;
}
