import { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { GAME_CONFIG } from '../utils/constants';

export function usePlayerControl(
	playerRef: React.MutableRefObject<THREE.Object3D | null>
) {
	const keysRef = useRef<Record<string, boolean>>({});
	const playerRotationRef = useRef({ x: 0, y: 0 });

	useEffect(() => {
		const handleKeyDown = (e: KeyboardEvent) => {
			keysRef.current[e.code] = true;
		};

		const handleKeyUp = (e: KeyboardEvent) => {
			keysRef.current[e.code] = false;
		};

		window.addEventListener('keydown', handleKeyDown);
		window.addEventListener('keyup', handleKeyUp);

		return () => {
			window.removeEventListener('keydown', handleKeyDown);
			window.removeEventListener('keyup', handleKeyUp);
		};
	}, []);

	const updatePlayer = (delta: number) => {
		if (!playerRef.current) return;

		const rotSpeed = 0.5 * delta; // 초 단위 프레임 간격
		if (keysRef.current['ArrowLeft'] || keysRef.current['KeyA'])
			playerRotationRef.current.y -= rotSpeed;
		if (keysRef.current['ArrowRight'] || keysRef.current['KeyD'])
			playerRotationRef.current.y += rotSpeed;

		const radius = 25;
		playerRef.current.position.x =
			Math.sin(playerRotationRef.current.y) * radius;
		playerRef.current.position.z =
			Math.cos(playerRotationRef.current.y) * radius;
		playerRef.current.position.y = GAME_CONFIG.playerHeight;

		const center = new THREE.Vector3(0, GAME_CONFIG.playerHeight, 0);
		playerRef.current.lookAt(center);
	};

	return { updatePlayer, playerRotationRef, keysRef };
}
