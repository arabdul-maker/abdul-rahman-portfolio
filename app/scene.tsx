
"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function Core() {
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!group.current) return;

    group.current.rotation.y += delta * 0.18;
    group.current.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.25) * 0.12;
  });

  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[1.05, 1]} />
        <meshStandardMaterial
          color="#39e58c"
          wireframe
          transparent
          opacity={0.7}
          emissive="#16a765"
          emissiveIntensity={0.45}
        />
      </mesh>

      <mesh scale={0.48}>
        <icosahedronGeometry args={[1, 2]} />
        <meshStandardMaterial
          color="#75f0b1"
          metalness={0.7}
          roughness={0.2}
          emissive="#167c4a"
          emissiveIntensity={0.7}
        />
      </mesh>

      <mesh scale={1.18}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial
          color="#39e58c"
          wireframe
          transparent
          opacity={0.12}
        />
      </mesh>
    </group>
  );
}

function Orbit({ radius, rotation, speed }: {
  radius: number;
  rotation: [number, number, number];
  speed: number;
}) {
  const orbit = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (orbit.current) {
      orbit.current.rotation.z += delta * speed;
    }
  });

  return (
    <group rotation={rotation} ref={orbit}>
      <mesh>
        <torusGeometry args={[radius, 0.006, 8, 120]} />
        <meshBasicMaterial
          color="#39e58c"
          transparent
          opacity={0.5}
        />
      </mesh>

      <mesh position={[radius, 0, 0]}>
        <sphereGeometry args={[0.055, 12, 12]} />
        <meshBasicMaterial color="#a7ffd0" />
      </mesh>

      <mesh position={[-radius, 0, 0]}>
        <sphereGeometry args={[0.035, 12, 12]} />
        <meshBasicMaterial color="#39e58c" />
      </mesh>
    </group>
  );
}

function SceneObjects() {
  return (
    <>
      <ambientLight intensity={0.8} />

      <pointLight
        position={[3, 3, 3]}
        intensity={2}
        color="#39e58c"
      />

      <pointLight
        position={[-3, -2, 2]}
        intensity={1.2}
        color="#75f0b1"
      />

      <Float
        speed={1.1}
        rotationIntensity={0.12}
        floatIntensity={0.35}
      >
        <Core />
      </Float>

      <Orbit
        radius={1.55}
        rotation={[0.8, 0.4, 0.2]}
        speed={0.16}
      />

      <Orbit
        radius={1.85}
        rotation={[1.2, 0.8, -0.4]}
        speed={-0.12}
      />

      <Orbit
        radius={2.1}
        rotation={[0.3, 1.1, 0.7]}
        speed={0.08}
      />

      <Sparkles
        count={45}
        scale={5}
        size={1.8}
        speed={0.25}
        opacity={0.65}
        color="#75f0b1"
      />
    </>
  );
}

export default function HeroScene() {
  return (
    <div className="hero-scene" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 6.5], fov: 45 }}
        dpr={[1, 1.25]}
        gl={{
          alpha: true,
          antialias: false,
          powerPreference: "low-power",
        }}
      >
        <Suspense fallback={null}>
          <SceneObjects />
        </Suspense>
      </Canvas>
    </div>
  );
}
