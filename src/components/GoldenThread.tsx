"use client";

import { useRef, useMemo, useCallback } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const PARTICLE_COUNT = 180;
const PULSE_SPEED = 1.2;

/* Build a soft circular gradient texture so each particle renders as
   a fuzzy dot instead of a flat square. This is the fix for the
   "white blob with pixelated edges" — it was 600 saffron squares
   stacking with additive blending until they saturated. */
function makeCircleTexture(): THREE.Texture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.25, "rgba(255,255,255,0.55)");
  g.addColorStop(0.6, "rgba(255,255,255,0.12)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function ThreadParticles({
  pulseDirection,
  pulseActive,
}: {
  pulseDirection: "left-to-right" | "right-to-left" | null;
  pulseActive: boolean;
}) {
  const meshRef = useRef<THREE.Points>(null);
  const pulseRef = useRef(0);
  const circleTexture = useMemo(() => makeCircleTexture(), []);

  const { positions, colors, sizes, curve } = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const col = new Float32Array(PARTICLE_COUNT * 3);
    const sz = new Float32Array(PARTICLE_COUNT);

    // Gentle S-curve between left and right panes
    const curvePoints = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4, 0, 0),
      new THREE.Vector3(-1.5, 0.8, 0.3),
      new THREE.Vector3(0, -0.3, -0.2),
      new THREE.Vector3(1.5, 0.6, 0.3),
      new THREE.Vector3(4, 0, 0),
    ]);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const t = i / PARTICLE_COUNT;
      const point = curvePoints.getPoint(t);

      // Add organic scatter around the curve
      const scatter = 0.15;
      pos[i * 3] = point.x + (Math.random() - 0.5) * scatter;
      pos[i * 3 + 1] = point.y + (Math.random() - 0.5) * scatter;
      pos[i * 3 + 2] = point.z + (Math.random() - 0.5) * scatter * 0.5;

      // Saffron color: #E89B4A → r:0.91, g:0.61, b:0.29
      col[i * 3] = 0.91;
      col[i * 3 + 1] = 0.61;
      col[i * 3 + 2] = 0.29;

      sz[i] = Math.random() * 2 + 1;
    }

    return { positions: pos, colors: col, sizes: sz, curve: curvePoints };
  }, []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    const geometry = meshRef.current.geometry;
    const posAttr = geometry.attributes.position as THREE.BufferAttribute;
    const colAttr = geometry.attributes.color as THREE.BufferAttribute;
    const sizeAttr = geometry.attributes.size as THREE.BufferAttribute;

    // Ambient shimmer
    const time = state.clock.getElapsedTime();

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const t = i / PARTICLE_COUNT;
      const point = curve.getPoint(t);
      const scatter = 0.15;

      posAttr.array[i * 3] =
        point.x +
        Math.sin(time * 0.5 + i * 0.1) * scatter * 0.3 +
        (Math.random() - 0.5) * 0.01;
      posAttr.array[i * 3 + 1] =
        point.y +
        Math.cos(time * 0.3 + i * 0.15) * scatter * 0.3;

      // Base shimmer — gentle, never blows up
      let size = 1.0 + Math.sin(time * 2 + i * 0.5) * 0.25;

      // Pulse highlight — small boost only
      if (pulseActive && pulseDirection) {
        const pulseT =
          pulseDirection === "left-to-right" ? pulseRef.current : 1 - pulseRef.current;
        const dist = Math.abs(t - pulseT);
        if (dist < 0.1) {
          const intensity = 1 - dist / 0.1;
          size += intensity * 1.2;
          // Brighten slightly toward cream — but keep saffron base
          colAttr.array[i * 3] = 0.91 + intensity * 0.06;
          colAttr.array[i * 3 + 1] = 0.61 + intensity * 0.2;
          colAttr.array[i * 3 + 2] = 0.29 + intensity * 0.15;
        } else {
          colAttr.array[i * 3] = 0.91;
          colAttr.array[i * 3 + 1] = 0.61;
          colAttr.array[i * 3 + 2] = 0.29;
        }
      }

      sizeAttr.array[i] = size;
    }

    // Advance pulse
    if (pulseActive) {
      pulseRef.current += delta * PULSE_SPEED;
      if (pulseRef.current > 1) {
        pulseRef.current = 0;
      }
    } else {
      pulseRef.current = 0;
    }

    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
    sizeAttr.needsUpdate = true;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={PARTICLE_COUNT}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={PARTICLE_COUNT}
          array={colors}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={PARTICLE_COUNT}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.18}
        map={circleTexture}
        alphaTest={0.01}
        vertexColors
        transparent
        opacity={0.85}
        blending={THREE.NormalBlending}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
}

export default function GoldenThread({
  pulseDirection,
  pulseActive,
}: {
  pulseDirection: "left-to-right" | "right-to-left" | null;
  pulseActive: boolean;
}) {
  const handleCreated = useCallback(({ gl }: { gl: THREE.WebGLRenderer }) => {
    gl.setClearColor(0x000000, 0);
  }, []);

  return (
    <div className="absolute inset-0 z-10 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        onCreated={handleCreated}
        style={{ background: "transparent" }}
        gl={{ alpha: true, antialias: true }}
      >
        <ThreadParticles
          pulseDirection={pulseDirection}
          pulseActive={pulseActive}
        />
      </Canvas>
    </div>
  );
}
