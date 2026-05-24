"use client";

import { useEffect, useRef, useState, Suspense } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF, Environment } from "@react-three/drei";
import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

const CARS = [
  {
    id: "porsche",
    model: "/models/porsche.glb",
    name: "Porsche 911 GT3",
    tag: "01 — Sports",
    spec1: "502 hp · Flat-Six",
    spec2: "0–60 in 3.2s · PDK",
    desc: "Naturally aspirated perfection. The GT3 is the purest connection between driver and machine — track-bred, road-legal.",
    accentColor: "#C17A3A",
    scale: 2.0,
    bgText: "GT3",
    rotationY: 0,
    centerOffset: [0, 0.05, -0.056] as [number, number, number],
  },
  {
    id: "aston",
    model: "/models/aston.glb",
    name: "Aston Martin DB11",
    tag: "02 — Grand Tourer",
    spec1: "503 hp · Twin-Turbo V8",
    spec2: "0–60 in 3.7s · ZF Auto",
    desc: "British elegance meets raw performance. The DB11 is a grand tourer in every sense of the word.",
    accentColor: "#4a8aba",
    scale: 2.0,
    bgText: "DB11",
    rotationY: Math.PI,
    centerOffset: [0, 0, 0] as [number, number, number],
  },
  {
    id: "lancia",
    model: "/models/lancia.glb",
    name: "Ferrari-FF- Carbon",
    tag: "03 — Rally Classic",
    spec1: "325 hp · Supercharged",
    spec2: "0–60 in 4.8s · RWD",
    desc: "The last rear-wheel drive car to win the World Rally Championship. A legend on any surface.",
    accentColor: "#c1a83a",
    bgText: "037",
  scale: 1.8,              // ← Up from 1.2 to match Porsche/Aston
  centerOffset: [0, 0, 0],  // ← Slight downward centering
  rotationY: 0,            // Face forward

  },
];

function CarModel({ car, visible }: { car: typeof CARS[0]; visible: boolean }) {
  const { scene } = useGLTF(car.model);
  const outerRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!outerRef.current) return;
    const t = state.clock.elapsedTime;
    outerRef.current.position.y = Math.sin(t * 0.65) * 0.12 - 0.8;
    outerRef.current.rotation.y = car.rotationY + Math.sin(t * 0.2) * 0.08;
    outerRef.current.visible = visible;
  });

  return (
    <group ref={outerRef}>
      <group ref={innerRef} position={car.centerOffset}>
        <primitive object={scene} scale={car.scale} />
      </group>
    </group>
  );
}

function CameraRig() {
  const { camera } = useThree();

  useFrame(() => {
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 10, 0.07);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 1.2, 0.07);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

function CarCanvas({
  car,
  active,
}: {
  car: typeof CARS[0];
  active: boolean;
}) {
  return (
    <div
      className="absolute inset-0"
      style={{
        opacity: active ? 1 : 0,
        pointerEvents: active ? "auto" : "none",
        zIndex: active ? 3 : 2,
        transition: "opacity 0.8s ease-out",
      }}
    >
      <Canvas
        camera={{ position: [0, 1.2, 10], fov: 40 }}
        gl={{ antialias: true, alpha: true }}
      >
        <CameraRig />
        <ambientLight intensity={1.3} />
        <directionalLight position={[8, 8, 8]} intensity={2.5} />
        <directionalLight position={[-4, 2, -4]} intensity={1.6} color={car.accentColor} />
        <pointLight position={[0, 2, 4]} intensity={0.8} color={car.accentColor} />
        <Environment preset="city" />
        <Suspense fallback={null}>
          <CarModel car={car} visible={active} />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default function CarShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const uiRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: `+=${CARS.length * 200}%`,
        scrub: 2,
        pin: true,
        onUpdate: (self) => {
          const perCar = 1 / CARS.length;
          const newIndex = Math.min(CARS.length - 1, Math.floor(self.progress / perCar));
          
          setActiveIndex(newIndex);

          // Background fade to dark
          const progressInCar = (self.progress - newIndex * perCar) / perCar;
          const darkAmount = progressInCar > 0.8 ? (progressInCar - 0.8) / 0.2 : 0;
          
          if (bgRef.current) {
            const r = Math.round(232 - darkAmount * 224);
            const g = Math.round(237 - darkAmount * 229);
            const b = Math.round(242 - darkAmount * 234);
            bgRef.current.style.backgroundColor = `rgb(${r},${g},${b})`;
          }
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const ui = uiRefs.current[activeIndex];
    if (!ui) return;
    gsap.fromTo(
      ui.querySelectorAll(".anim-in"),
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.85, stagger: 0.07, ease: "power3.out" }
    );
  }, [activeIndex]);

  const car = CARS[activeIndex];

  return (
    <section ref={sectionRef} style={{ position: "relative" }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        
        {/* Background */}
        <div ref={bgRef} className="absolute inset-0" style={{ backgroundColor: "rgb(232,237,242)" }} />

        {/* Dot grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            opacity: 0.35,
            backgroundImage: "radial-gradient(circle, #9aacb8 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Ghost text */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
          style={{ zIndex: 1 }}
        >
          <h1
            style={{
              fontSize: "22vw",
              fontWeight: 900,
              letterSpacing: "-0.07em",
              color: "transparent",
              WebkitTextStroke: "1.5px rgba(15,31,24,0.13)",
              lineHeight: 1,
              textTransform: "uppercase",
              userSelect: "none",
            }}
          >
            {car.bgText}
          </h1>
        </div>

        {/* 3D canvases */}
        {CARS.map((c, i) => (
          <CarCanvas key={c.id} car={c} active={i === activeIndex} />
        ))}

        {/* UI overlay */}
        <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 10 }}>
          {CARS.map((c, i) => (
            <div
              key={c.id}
              ref={(el) => {
                uiRefs.current[i] = el;
              }}
              className="absolute inset-0"
              style={{
                opacity: i === activeIndex ? 1 : 0,
                pointerEvents: "none",
                transition: "opacity 0.8s ease-out",
              }}
            >
              {/* Top-left */}
              <div className="anim-in absolute top-24 left-10" style={{ zIndex: 20 }}>
                <p
                  style={{
                    fontSize: "11px",
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: c.accentColor,
                    marginBottom: "16px",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <span
                    style={{
                      width: "28px",
                      height: "1px",
                      background: c.accentColor,
                      display: "inline-block",
                    }}
                  />
                  {c.tag}
                </p>
                <h2
                  style={{
                    fontSize: "clamp(36px, 5.5vw, 68px)",
                    fontWeight: 900,
                    letterSpacing: "-0.04em",
                    color: "#0f1f18",
                    lineHeight: 1.0,
                  }}
                >
                  {c.name.split(" ").slice(0, 2).map((word, wi) => (
                    <span key={wi} style={{ display: "block" }}>
                      {word}
                    </span>
                  ))}
                  <span style={{ display: "block", color: c.accentColor }}>
                    {c.name.split(" ").slice(2).join(" ")}
                  </span>
                </h2>
              </div>

              {/* Bottom-left pill */}
              <div
                className="anim-in absolute bottom-10 left-10 flex items-center gap-4"
                style={{ zIndex: 20 }}
              >
                <span
                  style={{
                    border: `1px solid ${c.accentColor}55`,
                    borderRadius: "999px",
                    padding: "6px 16px",
                    fontSize: "12px",
                    letterSpacing: "0.04em",
                    color: "#0f1f18",
                    background: "rgba(255,255,255,0.4)",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  Vehicle
                </span>
                <span style={{ fontSize: "13px", color: "#5a7a6a", letterSpacing: "0.02em" }}>
                  3D / Interactive / Scroll-driven
                </span>
              </div>

              {/* Bottom-right info */}
             {/* Bottom-right booking panel */}
<div
  className="anim-in absolute bottom-10 right-10"
  style={{
    zIndex: 20,
    width: "340px",
    pointerEvents: "auto",
  }}
>
  <div
    style={{
      background: "rgba(255,255,255,0.58)",
      backdropFilter: "blur(18px)",
      border: "1px solid rgba(255,255,255,0.7)",
      borderRadius: "22px",
      padding: "28px",
      boxShadow: "0 24px 80px rgba(0,0,0,0.08)",
    }}
  >
    <p
      style={{
        fontSize: "11px",
        color: c.accentColor,
        textTransform: "uppercase",
        letterSpacing: "0.12em",
        marginBottom: "10px",
      }}
    >
      Selected Vehicle
    </p>

    <h3
      style={{
        fontSize: "28px",
        fontWeight: 900,
        color: "#0f1f18",
        marginBottom: "18px",
        lineHeight: 1,
      }}
    >
      $450
      <span
        style={{
          fontSize: "14px",
          color: "#6b7770",
          fontWeight: 500,
        }}
      >
        {" "}
        / day
      </span>
    </h3>

    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        marginBottom: "22px",
      }}
    >
      <div>
        <div style={{ fontSize: "11px", color: "#70807a" }}>
          Power
        </div>
        <div style={{ color: "#0f1f18", fontWeight: 700 }}>
          {c.spec1}
        </div>
      </div>

      <div style={{ textAlign: "right" }}>
        <div style={{ fontSize: "11px", color: "#70807a" }}>
          Performance
        </div>
        <div style={{ color: "#0f1f18", fontWeight: 700 }}>
          {c.spec2}
        </div>
      </div>
    </div>

    <div
  style={{
    display: "flex",
    gap: "10px",
    marginBottom: "10px",
  }}
>
  <button
  onClick={() => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = "/";
    }
  }}
  style={{
    flex: 1,
    padding: "16px",
    borderRadius: "14px",
    border: "1px solid rgba(15,31,24,0.12)",
    background: "rgba(255,255,255,0.45)",
    backdropFilter: "blur(12px)",
    color: "#0f1f18",
    fontWeight: 700,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    cursor: "pointer",
  }}
>
  ← Back
</button>
</div>

    <button
      style={{
        width: "100%",
        padding: "18px",
        border: "none",
        borderRadius: "14px",
        background: c.accentColor,
        color: "#fff",
        fontWeight: 800,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        cursor: "pointer",
      }}
    >
      Continue →
    </button>
  </div>
</div>
              {/* Bottom center dots */}
              <div
                className="anim-in absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
                style={{ zIndex: 20 }}
              >
                <div style={{ display: "flex", gap: "8px" }}>
                  {CARS.map((_, di) => (
                    <div
                      key={di}
                      style={{
                        width: di === activeIndex ? "24px" : "6px",
                        height: "6px",
                        borderRadius: "3px",
                        background: di === activeIndex ? c.accentColor : "rgba(15,31,24,0.2)",
                        transition: "all 0.4s cubic-bezier(0.34,1.56,0.64,1)",
                      }}
                    />
                  ))}
                </div>
                <div
                  style={{
                    width: "1px",
                    height: "36px",
                    background: `linear-gradient(to bottom, ${c.accentColor}, transparent)`,
                    animation: "scrollPulse 2s ease-in-out infinite",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scrollPulse {
          0%   { transform: scaleY(0); transform-origin: top; opacity: 1; }
          50%  { transform: scaleY(1); transform-origin: top; }
          51%  { transform-origin: bottom; }
          100% { transform: scaleY(0); transform-origin: bottom; opacity: 0.3; }
        }
      `}</style>
    </section>
  );
}

useGLTF.preload("/models/porsche.glb");
useGLTF.preload("/models/aston.glb");
useGLTF.preload("/models/lancia.glb");
