import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { setupScene, addLights } from '../utils/sceneSetup';
import { setupBackground, setupGround } from '../components/Background';
import { usePlayerControl } from './usePlayerControl';
import { useCameraControl } from './useCameraControl';
import { Project, FloatingParticle } from '../types';
import {
	createCodeBlock,
	createPlayer,
	GAME_CONFIG,
	PROJECTS,
} from '../utils/constants';

export function useThreeScene(
	canvasRef: React.MutableRefObject<HTMLCanvasElement | null>
) {
	const sceneRef = useRef<THREE.Scene | null>(null);
	const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
	const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
	const playerRef = useRef<THREE.Mesh | null>(null);
	const codeBlocksRef = useRef<THREE.Mesh[]>([]);
	const floatingParticlesRef = useRef<
		Array<{ mesh: THREE.Mesh; rotX: number; rotZ: number }>
	>([]);

	const { updatePlayer } = usePlayerControl(playerRef);
	const cameraControlRef = useCameraControl();

	useEffect(() => {
		if (!canvasRef.current) return;

		const { scene, camera, renderer } = setupScene(canvasRef.current);
		sceneRef.current = scene;
		cameraRef.current = camera;
		rendererRef.current = renderer;

		addLights(scene);
		setupBackground(scene);
		setupGround(scene);

		const player = createPlayer();
		player.position.set(0, 0, 0);
		scene.add(player);
		playerRef.current = player;

		codeBlocksRef.current = PROJECTS.map((proj) => {
			const block = createCodeBlock(proj);
			scene.add(block);
			return block;
		});

		floatingParticlesRef.current = [];

		const handleResize = () => {
			camera.aspect = window.innerWidth / window.innerHeight;
			camera.updateProjectionMatrix();
			renderer.setSize(window.innerWidth, window.innerHeight);
		};

		window.addEventListener('resize', handleResize);

		// ✅ delta 계산용 변수 추가
		let lastTime = performance.now();

		const animate = () => {
			if (!playerRef.current) return;
			requestAnimationFrame(animate);

			// ✅ 프레임 간 시간 차 계산 (초 단위)
			const now = performance.now();
			const delta = (now - lastTime) / 1000;
			lastTime = now;

			// ✅ delta를 전달해서 updatePlayer 호출
			updatePlayer(delta);

			codeBlocksRef.current.forEach((block, idx) => {
				block.rotation.y += 0.003;
				const floatOffset =
					Math.sin(Date.now() * 0.0015 + PROJECTS[idx].pos.x) * 0.4;
				block.position.y = PROJECTS[idx].pos.y + floatOffset;
			});

			floatingParticlesRef.current.forEach((particle) => {
				particle.mesh.rotation.x += particle.rotX;
				particle.mesh.rotation.z += particle.rotZ;
			});

			const ctrl = cameraControlRef.current;
			const offsetX = Math.sin(ctrl.angle.y) * ctrl.radius;
			const offsetZ = Math.cos(ctrl.angle.y) * ctrl.radius;
			const offsetY = 6 + Math.sin(ctrl.angle.x) * 4;
			const targetCam = new THREE.Vector3(
				playerRef.current!.position.x + offsetX,
				playerRef.current!.position.y + offsetY,
				playerRef.current!.position.z + offsetZ
			);
			camera.position.lerp(targetCam, 0.1);
			camera.lookAt(
				playerRef.current!.position.x,
				playerRef.current!.position.y + 1,
				playerRef.current!.position.z
			);

			renderer.render(scene, camera);
		};

		animate();

		return () => {
			window.removeEventListener('resize', handleResize);
		};
	}, [updatePlayer]);

	return { sceneRef, cameraRef, rendererRef, playerRef };
}
