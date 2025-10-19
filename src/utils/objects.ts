import * as THREE from 'three';

// 빛나는 데이터 코어 오브젝트 생성 함수
function createDataCore(
	position: THREE.Vector3,
	color: THREE.Color,
	size: number
) {
	const geometry = new THREE.IcosahedronGeometry(size, 0); // 각진 구 형태
	const material = new THREE.MeshStandardMaterial({
		color: color,
		emissive: color, // 이 색상으로 빛을 발산합니다.
		emissiveIntensity: 2.5, // 빛의 세기
		roughness: 0.3,
	});
	const core = new THREE.Mesh(geometry, material);
	core.position.copy(position);
	core.castShadow = true;
	return core;
}

// 정보 패널 오브젝트 생성 함수
function createInfoPanel(
	position: THREE.Vector3,
	color: THREE.Color,
	size: { x: number; y: number; z: number }
) {
	const geometry = new THREE.BoxGeometry(size.x, size.y, size.z);
	const material = new THREE.MeshStandardMaterial({
		color: color,
		emissive: color,
		emissiveIntensity: 1.5,
	});
	const panel = new THREE.Mesh(geometry, material);
	panel.position.copy(position);
	panel.castShadow = true;
	return panel;
}

export function addConceptObjects(scene: THREE.Scene) {
	const core1 = createDataCore(
		new THREE.Vector3(0, 2, 0),
		new THREE.Color(0x00ffff),
		1
	);
	const panel1 = createInfoPanel(
		new THREE.Vector3(-10, 3, -5),
		new THREE.Color(0xff00ff),
		{ x: 3, y: 4, z: 0.5 }
	);
	const core2 = createDataCore(
		new THREE.Vector3(12, 1, 3),
		new THREE.Color(0x00ff7f),
		0.8
	);
	const panel2 = createInfoPanel(
		new THREE.Vector3(8, 2.5, -10),
		new THREE.Color(0xffff00),
		{ x: 5, y: 2, z: 0.5 }
	);

	scene.add(core1, panel1, core2, panel2);
}
