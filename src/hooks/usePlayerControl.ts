import { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { GAME_CONFIG } from '../utils/constants';

export function usePlayerControl(
	playerRef: React.MutableRefObject<THREE.Mesh | null>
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

	// ✅ delta를 매개변수로 반드시 추가해야 함
	const updatePlayer = (delta: number) => {
		if (!playerRef.current) return;

		const rotSpeed = 0.5 * delta; // ✅ delta는 초 단위 프레임 간격
		if (keysRef.current['ArrowLeft'] || keysRef.current['KeyA'])
			playerRotationRef.current.y -= rotSpeed;
		if (keysRef.current['ArrowRight'] || keysRef.current['KeyD'])
			playerRotationRef.current.y += rotSpeed;

		const radius = 15;
		playerRef.current.position.x =
			Math.sin(playerRotationRef.current.y) * radius;
		playerRef.current.position.y = GAME_CONFIG.playerHeight;
		playerRef.current.position.z =
			Math.cos(playerRotationRef.current.y) * radius;
	};

	return { updatePlayer, playerRotationRef };
}
