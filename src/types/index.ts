import * as THREE from 'three';

export interface Project {
	pos: THREE.Vector3;
	color: number;
	label: string;
}

export interface CameraControl {
	angle: { x: number; y: number };
	isDragging: boolean;
	lastPos: { x: number; y: number };
	radius: number;
}

export interface FloatingParticle {
	mesh: THREE.Mesh;
	rotX: number;
	rotZ: number;
}
