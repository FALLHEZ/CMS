"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, useGLTF } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function Porsche() {
  const { scene } = useGLTF("/models/car.glb");

  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!ref.current) return;

    ref.current.rotation.y =
      Math.sin(state.clock.elapsedTime * 0.3) * 0.08;

    ref.current.position.y =
      Math.sin(state.clock.elapsedTime * 1.2) * 0.08;
  });

  return (
    <primitive
      ref={ref}
      object={scene}
      scale={2}
      position={[0, -1, 0]}
    />
  );
}

function CameraRig() {
  const cameraTarget = useRef(12);

  useFrame(({ camera }) => {
    camera.position.z = THREE.MathUtils.lerp(
      camera.position.z,
      cameraTarget.current,
      0.05
    );

    camera.lookAt(0, 0, 0);

    // expose globally for GSAP
    (window as any).__cameraTarget = cameraTarget;
  });

  return null;
}

export default function CarScene() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{
          position: [0, 1.5, 12],
          fov: 40,
        }}
      >
        <CameraRig />

        <ambientLight intensity={2} />

        <directionalLight
          position={[5, 5, 5]}
          intensity={4}
        />

        <directionalLight
          position={[-5, 3, -5]}
          intensity={2}
          color="#1D9E75"
        />

        <Environment preset="city" />

        <Suspense fallback={null}>
          <Porsche />
        </Suspense>
      </Canvas>
    </div>
  );
}

useGLTF.preload("/models/car.glb");