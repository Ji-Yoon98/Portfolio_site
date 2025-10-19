import { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { CameraControl } from '../types';
import { GAME_CONFIG } from '../utils/constants';

export function useCameraControl() {
	const cameraControlRef = useRef<CameraControl>({
		angle: { x: -0.5, y: 0 },
		isDragging: false,
		lastPos: { x: 0, y: 0 },
		radius: GAME_CONFIG.cameraRadius,
	});

	useEffect(() => {
		const handleMouseDown = (e: MouseEvent) => {
			cameraControlRef.current.isDragging = true;
			cameraControlRef.current.lastPos = { x: e.clientX, y: e.clientY };
		};

		const handleMouseUp = () => {
			cameraControlRef.current.isDragging = false;
		};

		const handleMouseMove = (e: MouseEvent) => {
			if (!cameraControlRef.current.isDragging) return;

			const dx = e.clientX - cameraControlRef.current.lastPos.x;
			const dy = e.clientY - cameraControlRef.current.lastPos.y;

			cameraControlRef.current.angle.x = Math.min(
				Math.max(cameraControlRef.current.angle.x + dy * 0.003, -Math.PI / 2.2),
				Math.PI / 3
			);
			cameraControlRef.current.angle.y -= dx * 0.003;
			cameraControlRef.current.lastPos = { x: e.clientX, y: e.clientY };
		};

		const handleWheel = (e: WheelEvent) => {
			cameraControlRef.current.radius = Math.min(
				Math.max(cameraControlRef.current.radius + e.deltaY * 0.01, 5),
				25
			);
		};

		window.addEventListener('mousedown', handleMouseDown);
		window.addEventListener('mouseup', handleMouseUp);
		window.addEventListener('mousemove', handleMouseMove);
		window.addEventListener('wheel', handleWheel);

		return () => {
			window.removeEventListener('mousedown', handleMouseDown);
			window.removeEventListener('mouseup', handleMouseUp);
			window.removeEventListener('mousemove', handleMouseMove);
			window.removeEventListener('wheel', handleWheel);
		};
	}, []);

	return cameraControlRef;
}
