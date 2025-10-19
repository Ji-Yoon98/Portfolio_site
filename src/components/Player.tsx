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

		const gravity = 0.02;

		const update = () => {
			if (!playerRef.current) return;

			const pos = playerRef.current.position;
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
