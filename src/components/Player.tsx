import React, { useEffect } from 'react';
import * as THREE from 'three';

interface PlayerProps {
	playerRef: React.RefObject<THREE.Mesh>;
	keysRef: React.MutableRefObject<Record<string, boolean>>;
	velocityRef: React.MutableRefObject<THREE.Vector3>;
}

export default function Player({
	playerRef,
	keysRef,
	velocityRef,
}: PlayerProps) {
	useEffect(() => {
		if (!playerRef.current) return;

		const moveSpeed = 0.15;
		const jumpPower = 0.4;
		const gravity = 0.02;

		const update = () => {
			if (!playerRef.current) return;

			const pos = playerRef.current.position;

			if (keysRef.current['ArrowUp'] || keysRef.current['KeyW'])
				pos.z -= moveSpeed;
			if (keysRef.current['ArrowDown'] || keysRef.current['KeyS'])
				pos.z += moveSpeed;
			if (keysRef.current['ArrowLeft'] || keysRef.current['KeyA'])
				pos.x -= moveSpeed;
			if (keysRef.current['ArrowRight'] || keysRef.current['KeyD'])
				pos.x += moveSpeed;

			if (keysRef.current['Space'] && pos.y <= 0.01) {
				velocityRef.current.y = jumpPower;
			}

			velocityRef.current.y -= gravity;
			pos.y += velocityRef.current.y;

			if (pos.y < 0) {
				pos.y = 0;
				velocityRef.current.y = 0;
			}
		};

		(window as any).updatePlayer = update;

		return () => {
			delete (window as any).updatePlayer;
		};
	}, [playerRef, keysRef, velocityRef]);

	return null;
}
