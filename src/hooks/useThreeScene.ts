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
	const playerRef = useRef<THREE.Group | null>(null);
	const codeBlocksRef = useRef<THREE.Mesh[]>([]);
	const floatingParticlesRef = useRef<
		Array<{ mesh: THREE.Mesh; rotX: number; rotZ: number }>
	>([]);

	const { updatePlayer, playerRotationRef, keysRef } =
		usePlayerControl(playerRef);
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

		const player = createPlayer(scene);
		player.position.set(0, 0, 0);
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

			const now = performance.now();
			const delta = (now - lastTime) / 1000;
			lastTime = now;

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

			if (
				!keysRef.current['ArrowLeft'] &&
				!keysRef.current['KeyA'] &&
				!keysRef.current['ArrowRight'] &&
				!keysRef.current['KeyD']
			) {
				playerRotationRef.current.y = ctrl.angle.y;
			} else {
				// ✅ 방향키가 눌려있으면 angle.y를 플레이어 각도로 맞춤
				ctrl.angle.y = playerRotationRef.current.y;
			}

			updatePlayer(delta);

			// ✅ 플레이어 위치에서 산(원점)으로의 방향 계산
			const playerPos = playerRef.current!.position;
			const cameraDistance = ctrl.radius * 2.5;

			// ✅ 플레이어에서 산으로의 기본 방향
			const dirToMountain = new THREE.Vector3(
				-playerPos.x,
				0,
				-playerPos.z
			).normalize();

			// ✅ angle.y로 이 방향을 좌우로 회전
			const rotatedDirToMountain = new THREE.Vector3(
				dirToMountain.x * Math.cos(ctrl.angle.y) -
					dirToMountain.z * Math.sin(ctrl.angle.y),
				0,
				dirToMountain.x * Math.sin(ctrl.angle.y) +
					dirToMountain.z * Math.cos(ctrl.angle.y)
			).normalize();

			const backOffset = rotatedDirToMountain.multiplyScalar(
				cameraDistance * 0.3
			);

			// 플레이어 반대 방향 (뒤쪽)
			const playerDirection = new THREE.Vector3(
				playerPos.x,
				0,
				playerPos.z
			).normalize();
			const behindOffset = playerDirection.multiplyScalar(cameraDistance * 0.7);

			const cameraHeight = 12 + Math.sin(ctrl.angle.x) * 5;

			const targetCam = new THREE.Vector3(
				playerPos.x + backOffset.x + behindOffset.x,
				playerPos.y + cameraHeight,
				playerPos.z + backOffset.z + behindOffset.z
			);

			camera.position.lerp(targetCam, 0.08);

			// 카메라는 플레이어와 산의 중간 지점을 바라봄
			const lookTarget = new THREE.Vector3(
				playerPos.x * 0.7,
				playerPos.y + 1,
				playerPos.z * 0.7
			);
			camera.lookAt(lookTarget);

			renderer.render(scene, camera);
		};

		animate();

		return () => {
			window.removeEventListener('resize', handleResize);
		};
	}, [updatePlayer]);

	return { sceneRef, cameraRef, rendererRef, playerRef };
}
