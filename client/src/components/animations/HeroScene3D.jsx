import React, { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useTheme } from '../../context/ThemeContext';

// Centered rotating holographic aura with orbital wireframe rings and central geometry
function CenteredHoloAura({ accent }) {
  const outerRingRef = useRef();
  const innerRingRef = useRef();
  const wireframeCageRef = useRef();
  const octahedronRef = useRef();

  useFrame((state, delta) => {
    // Smooth continuous rotation on fixed center (NO position translation drift)
    if (outerRingRef.current) {
      outerRingRef.current.rotation.x += delta * 0.18;
      outerRingRef.current.rotation.y += delta * 0.22;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.x -= delta * 0.25;
      innerRingRef.current.rotation.z += delta * 0.2;
    }
    if (wireframeCageRef.current) {
      wireframeCageRef.current.rotation.y += delta * 0.15;
      wireframeCageRef.current.rotation.z -= delta * 0.12;
    }
    if (octahedronRef.current) {
      octahedronRef.current.rotation.y += delta * 0.3;
      octahedronRef.current.rotation.x += delta * 0.2;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Outer Slate-Blue Orbital Ring */}
      <mesh ref={outerRingRef} position={[0, 0, 0]}>
        <torusGeometry args={[2.55, 0.014, 16, 120]} />
        <meshBasicMaterial
          color={accent.primaryLight}
          transparent
          opacity={0.28}
        />
      </mesh>

      {/* Inner Teal Tilted Orbital Ring */}
      <mesh ref={innerRingRef} position={[0, 0, 0]} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[2.75, 0.012, 16, 120]} />
        <meshBasicMaterial
          color={accent.secondaryLight}
          transparent
          opacity={0.26}
        />
      </mesh>

      {/* Centered Symmetrical Geodesic Wireframe Aura */}
      <mesh ref={wireframeCageRef} position={[0, 0, 0]}>
        <icosahedronGeometry args={[2.25, 1]} />
        <meshBasicMaterial
          color="#64748B"
          wireframe
          transparent
          opacity={0.22}
        />
      </mesh>

      {/* Subtle Inner Octahedral Accent centered right behind portrait */}
      <mesh ref={octahedronRef} position={[0, 0, -0.4]}>
        <octahedronGeometry args={[1.6, 0]} />
        <meshBasicMaterial
          color={accent.primary}
          wireframe
          transparent
          opacity={0.14}
        />
      </mesh>
    </group>
  );
}

// Particle constellation symmetrically distributed around origin
function FloatingParticles({ count = 65, color = '#7DD3FC' }) {
  const points = useRef();

  const particlesPosition = React.useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Generate spherical distribution around origin
      const radius = 2.0 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = (radius * Math.cos(phi)) * 0.7; // slight flat disk depth
    }
    return positions;
  }, [count]);

  useFrame((state, delta) => {
    if (points.current) {
      points.current.rotation.y += delta * 0.08;
      points.current.rotation.x += delta * 0.04;
    }
  });

  return (
    <points ref={points} position={[0, 0, 0]}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          itemSize={3}
          array={particlesPosition}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        color={color}
        sizeAttenuation
        transparent
        opacity={0.5}
      />
    </points>
  );
}

// Graceful CSS/SVG animated fallback
function FallbackVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center pointer-events-none">
      {/* Ambient Radial Glow */}
      <div className="absolute w-72 h-72 rounded-full bg-sky-600/15 blur-3xl animate-pulse" />
      <div className="absolute w-56 h-56 rounded-full bg-teal-500/15 blur-2xl animate-pulse" />

      {/* Analytical geometric ring */}
      <div className="relative w-64 h-64 border border-sky-500/25 rounded-full animate-spin [animation-duration:28s] flex items-center justify-center">
        <div className="w-52 h-52 border border-teal-400/25 rounded-full animate-spin [animation-duration:18s] [animation-direction:reverse] flex items-center justify-center" />
      </div>
    </div>
  );
}

export const HeroScene3D = () => {
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setHasWebGL(false);
    } catch (e) {
      setHasWebGL(false);
    }
  }, []);

  const { currentAccent } = useTheme();

  if (!hasWebGL) {
    return <FallbackVisual />;
  }

  return (
    <div className="w-full h-full relative flex items-center justify-center">
      <Suspense fallback={<FallbackVisual />}>
        <Canvas
          camera={{ position: [0, 0, 6], fov: 45 }}
          gl={{ alpha: true, antialias: true }}
          className="w-full h-full"
        >
          <ambientLight intensity={0.85} />
          <directionalLight position={[4, 4, 4]} intensity={1.1} color={currentAccent.primaryLight} />
          <pointLight position={[-4, -3, 3]} intensity={1.2} color={currentAccent.secondary} />
          <CenteredHoloAura accent={currentAccent} />
          <FloatingParticles count={65} color={currentAccent.primaryLight} />
        </Canvas>
      </Suspense>
    </div>
  );
};

export default HeroScene3D;
