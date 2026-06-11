"use client";

import { useRef, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Center } from "@react-three/drei";
import * as THREE from "three";

interface ArchitecturalModelProps {
  scrollProgress: number;
}

function ArchitecturalModel({ scrollProgress }: ArchitecturalModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const waterRef = useRef<THREE.Mesh>(null);
  const { size } = useThree();

  // Gentle floating and scroll-driven rotation
  useFrame((state) => {
    if (!groupRef.current) return;
    
    const time = state.clock.getElapsedTime();
    
    // Slow baseline rotation
    const baseRotationY = time * 0.05;
    // Scroll-driven rotation (up to 90 degrees/1.57 rad extra)
    const scrollRotationY = scrollProgress * Math.PI * 0.5;
    
    groupRef.current.rotation.y = baseRotationY + scrollRotationY;
    
    // Subtle tilt based on scroll
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      0.15 + (scrollProgress * 0.1),
      0.1
    );

    // Subtle floating animation
    groupRef.current.position.y = Math.sin(time * 0.8) * 0.05;

    // Water ripple effect (animate normal map/roughness or scale)
    if (waterRef.current) {
      const waterMat = waterRef.current.material as THREE.MeshStandardMaterial;
      if (waterMat) {
        waterMat.roughness = 0.15 + Math.sin(time * 2) * 0.05;
      }
    }
  });

  return (
    <group ref={groupRef} rotation={[0.15, 0, 0]} scale={1.2}>
      <Center>
        {/* -- BASE GROUND SLAB -- */}
        <mesh castShadow receiveShadow position={[0, -1.2, 0]}>
          <boxGeometry args={[7, 0.25, 5]} />
          <meshStandardMaterial 
            color="#D8C3A5" // --stone
            roughness={0.8}
            metalness={0.1}
          />
        </mesh>

        {/* -- WATER POOL INTERIOR -- */}
        <mesh ref={waterRef} position={[0, -1.05, 0.5]}>
          <boxGeometry args={[6.6, 0.06, 3.6]} />
          <meshStandardMaterial 
            color="#5C7A78" // Deep water teal
            roughness={0.1}
            metalness={0.9}
            transparent
            opacity={0.85}
          />
        </mesh>

        {/* -- POOL BORDER / SECONDARY PLINTH -- */}
        <mesh castShadow receiveShadow position={[-2, -1.0, -1.5]}>
          <boxGeometry args={[2.5, 0.3, 1.8]} />
          <meshStandardMaterial 
            color="#EDE3D2" // --mist
            roughness={0.9}
          />
        </mesh>

        {/* -- BRONZE SLENDER COLUMNS -- */}
        {/* Column 1 */}
        <mesh castShadow position={[-3.1, -0.1, 2.1]}>
          <cylinderGeometry args={[0.04, 0.04, 2.0, 16]} />
          <meshStandardMaterial 
            color="#8A6A3E" // --bronze
            roughness={0.25}
            metalness={0.95}
          />
        </mesh>
        {/* Column 2 */}
        <mesh castShadow position={[3.1, -0.1, 2.1]}>
          <cylinderGeometry args={[0.04, 0.04, 2.0, 16]} />
          <meshStandardMaterial 
            color="#8A6A3E"
            roughness={0.25}
            metalness={0.95}
          />
        </mesh>
        {/* Column 3 */}
        <mesh castShadow position={[-3.1, -0.1, -2.1]}>
          <cylinderGeometry args={[0.04, 0.04, 2.0, 16]} />
          <meshStandardMaterial 
            color="#8A6A3E"
            roughness={0.25}
            metalness={0.95}
          />
        </mesh>
        {/* Column 4 */}
        <mesh castShadow position={[3.1, -0.1, -2.1]}>
          <cylinderGeometry args={[0.04, 0.04, 2.0, 16]} />
          <meshStandardMaterial 
            color="#8A6A3E"
            roughness={0.25}
            metalness={0.95}
          />
        </mesh>

        {/* -- FLOOR TO CEILING LUXURY GLASS WALLS -- */}
        {/* Rear Wall */}
        <mesh position={[0, -0.1, -1.2]} castShadow>
          <boxGeometry args={[4.8, 1.9, 0.08]} />
          <meshStandardMaterial 
            color="#CFDCDD" // Clear glass
            roughness={0.0}
            metalness={0.1}
            transparent
            opacity={0.35}
          />
        </mesh>
        {/* Side Wall */}
        <mesh position={[-2.4, -0.1, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
          <boxGeometry args={[2.4, 1.9, 0.08]} />
          <meshStandardMaterial 
            color="#CFDCDD"
            roughness={0.0}
            metalness={0.1}
            transparent
            opacity={0.35}
          />
        </mesh>

        {/* -- FLOATING INTERIOR WALL (Bronze accent) -- */}
        <mesh castShadow position={[1.2, -0.1, -0.4]}>
          <boxGeometry args={[0.15, 1.9, 2.2]} />
          <meshStandardMaterial 
            color="#8A6A3E" // --bronze
            roughness={0.3}
            metalness={0.8}
          />
        </mesh>

        {/* -- UPPER SUSPENDED ROOF SLAB -- */}
        <mesh castShadow receiveShadow position={[0, 0.9, 0]}>
          <boxGeometry args={[6.8, 0.2, 4.8]} />
          <meshStandardMaterial 
            color="#FFF8EE" // --surface
            roughness={0.95}
            metalness={0.05}
          />
        </mesh>

        {/* -- ROOF DECK ACCESS OVERHANG -- */}
        <mesh castShadow receiveShadow position={[1.8, 1.05, 0.8]}>
          <boxGeometry args={[2.4, 0.1, 1.6]} />
          <meshStandardMaterial 
            color="#D8C3A5" // --stone
            roughness={0.9}
          />
        </mesh>
      </Center>
    </group>
  );
}

interface ThreeArchitecturalFragmentProps {
  scrollProgress?: number;
}

export default function ThreeArchitecturalFragment({ scrollProgress = 0 }: ThreeArchitecturalFragmentProps) {
  return (
    <div className="w-full h-full min-h-[400px] md:min-h-[600px] relative">
      <Canvas
        shadows
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ pointerEvents: "none" }}
      >
        {/* Soft, warm studio lighting */}
        <ambientLight intensity={1.5} color="#FFF8EE" />
        
        {/* Main dramatic sun light */}
        <directionalLight
          castShadow
          position={[10, 15, 5]}
          intensity={2.8}
          color="#FFF8EE"
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-far={50}
          shadow-camera-left={-10}
          shadow-camera-right={10}
          shadow-camera-top={10}
          shadow-camera-bottom={-10}
          shadow-bias={-0.0005}
        />

        {/* Ground reflected secondary light */}
        <directionalLight
          position={[-8, -10, -5]}
          intensity={0.6}
          color="#C8A96A" // --champagne warm fill
        />

        {/* Spotlighting for dramatic concrete highlights */}
        <spotLight
          position={[0, 8, 2]}
          angle={0.4}
          penumbra={0.8}
          intensity={2.0}
          color="#C8A96A"
          castShadow
        />

        {/* Cinematic fog to blend edges */}
        <fog attach="fog" args={["#F5EFE4", 8, 24]} />

        {/* Render Model */}
        <ArchitecturalModel scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}
