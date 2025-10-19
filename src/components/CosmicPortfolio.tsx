import React, { useRef, useState } from 'react';
import { PROJECTS } from '../utils/constants';
import { useThreeScene } from '../hooks/useThreeScene';

export default function CosmicPortfolio() {
	const containerRef = useRef<HTMLDivElement>(null);
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const [showModal, setShowModal] = useState(false);
	const [selectedProject, setSelectedProject] = useState<number | null>(null);

	useThreeScene(canvasRef);

	return (
		<div
			ref={containerRef}
			style={{
				position: 'relative',
				width: '100vw',
				height: '100vh',
				overflow: 'hidden',
			}}
		>
			<canvas
				ref={canvasRef}
				style={{ display: 'block', width: '100%', height: '100%' }}
			/>

			{showModal && selectedProject !== null && (
				<div
					style={{
						position: 'fixed',
						top: 0,
						left: 0,
						width: '100%',
						height: '100%',
						background: 'rgba(0, 0, 0, 0.9)',
						backdropFilter: 'blur(5px)',
						display: 'flex',
						justifyContent: 'center',
						alignItems: 'center',
						zIndex: 100,
					}}
					onClick={() => setShowModal(false)}
				>
					<div
						style={{
							background:
								'linear-gradient(135deg, rgba(0, 255, 136, 0.05) 0%, rgba(0, 128, 255, 0.05) 100%)',
							padding: '40px 50px',
							borderRadius: '12px',
							textAlign: 'center',
							border: '2px solid #00ff88',
							boxShadow: '0 0 40px rgba(0, 255, 136, 0.3)',
							color: '#00ff88',
							fontFamily: 'monospace',
							maxWidth: '600px',
						}}
						onClick={(e) => e.stopPropagation()}
					>
						<h1
							style={{
								fontSize: '28px',
								margin: '0 0 10px 0',
								textShadow: '0 0 20px rgba(0, 255, 136, 0.8)',
							}}
						>
							&gt; {PROJECTS[selectedProject].label}
						</h1>
						<div
							style={{
								height: '2px',
								background: 'linear-gradient(90deg, #00ff88, transparent)',
								margin: '15px 0',
							}}
						/>
						<p
							style={{
								fontSize: '14px',
								marginTop: '20px',
								color: '#00ff88',
								lineHeight: '1.8',
							}}
						>
							Project #{selectedProject + 1}
							<br />
							Status: ACTIVE
							<br />
							Type: {PROJECTS[selectedProject].label}
							<br />
							<span
								style={{
									fontSize: '12px',
									color: '#00aa55',
									marginTop: '10px',
									display: 'block',
								}}
							>
								Click to close or press ESC
							</span>
						</p>
					</div>
				</div>
			)}

			<div
				style={{
					position: 'absolute',
					bottom: '20px',
					left: '20px',
					color: '#00ff88',
					fontFamily: 'monospace',
					fontSize: '12px',
					textShadow: '0 0 10px rgba(0, 255, 136, 0.5)',
					pointerEvents: 'none',
				}}
			>
				<div>W/A/S/D: MOVE | SPACE: JUMP</div>
				<div>Mouse Drag: ROTATE | Wheel: ZOOM</div>
			</div>
		</div>
	);
}
