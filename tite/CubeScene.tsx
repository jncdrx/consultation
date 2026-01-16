'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, PresentationControls } from '@react-three/drei';
import { Model } from './Model';

export default function CubeScene() {
  return (
    <div className="w-full h-screen bg-gradient-to-b from-blue-200 via-purple-100 to-pink-200">
      <Canvas camera={{ position: [0, 0, 3], fov: 75 }} shadows>
        {/* Lighting */}
        <ambientLight intensity={0.8} />
        <directionalLight 
          position={[10, 10, 5]} 
          intensity={1.5}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <pointLight position={[-10, 10, 5]} intensity={0.5} />

        {/* Model */}
        <PresentationControls
          global
          rotation={[0, 0, 0]}
          polar={[0, Math.PI / 4]}
          azimuth={[-Math.PI / 4, Math.PI / 4]}
          config={{ mass: 2, tension: 400 }}
          snap={{ mass: 4, tension: 400 }}
        >
          <Model scale={2} />
        </PresentationControls>

        {/* Controls */}
        <OrbitControls />
      </Canvas>
    </div>
  );
}
