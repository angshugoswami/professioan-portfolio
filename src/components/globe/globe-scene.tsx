"use client";

import { Line } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { arc, hub, nodes, spherePoints } from "@/lib/globe";
import type { Tier } from "@/lib/hooks";

const dotVertex = /* glsl */ `
  uniform float uSize;
  varying float vFacing;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vFacing = normalize((modelViewMatrix * vec4(position, 0.0)).xyz).z;
    gl_PointSize = uSize;
    gl_Position = projectionMatrix * mv;
  }
`;
const dotFragment = /* glsl */ `
  varying float vFacing;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float edge = smoothstep(0.5, 0.36, d);
    // Dots towards the rim fade, which gives the sphere its roundness.
    gl_FragColor = vec4(vec3(0.0), edge * mix(0.1, 0.5, smoothstep(0.0, 0.9, vFacing)));
  }
`;

function Dots({ count, size }: { count: number; size: number }) {
  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(spherePoints(count).flat(), 3),
    );
    return g;
  }, [count]);
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: dotVertex,
        fragmentShader: dotFragment,
        uniforms: { uSize: { value: size } },
        transparent: true,
        depthWrite: false,
      }),
    [size],
  );
  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );
  return <points geometry={geometry} material={material} />;
}

const LIME = new THREE.Color("#BBDB48");

/** A lime pulse travelling along one connection. */
function Pulse({
  path,
  offset,
  speed,
}: {
  path: THREE.Vector3[];
  offset: number;
  speed: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = (clock.elapsedTime * speed + offset) % 1;
    const i = Math.min(Math.floor(t * (path.length - 1)), path.length - 2);
    const f = t * (path.length - 1) - i;
    ref.current.position.lerpVectors(path[i], path[i + 1], f);
    ref.current.scale.setScalar(Math.sin(t * Math.PI) * 0.9 + 0.1);
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.024, 12, 8]} />
      <meshBasicMaterial color={LIME} />
    </mesh>
  );
}

/** Marks a connected system: a lime disc with an ink centre, facing outwards. */
function Marker({ at, large }: { at: [number, number, number]; large?: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useEffect(() => {
    ref.current?.lookAt(new THREE.Vector3(...at).multiplyScalar(2));
  }, [at]);
  const s = large ? 1.4 : 1;
  return (
    <group ref={ref} position={at}>
      <mesh position={[0, 0, 0.002]}>
        <circleGeometry args={[0.034 * s, 24]} />
        <meshBasicMaterial color={LIME} />
      </mesh>
      <mesh position={[0, 0, 0.004]}>
        <circleGeometry args={[0.013 * s, 16]} />
        <meshBasicMaterial color="#000" />
      </mesh>
    </group>
  );
}

function Globe({ tier }: { tier: Tier }) {
  const group = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const paths = useMemo(
    () => nodes.map((n) => arc(hub, n, 80).map((p) => new THREE.Vector3(...p))),
    [],
  );
  const moving = tier === "high" || tier === "low";

  useEffect(() => {
    if (tier !== "high") return;
    const onMove = (e: PointerEvent) => {
      pointer.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      };
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [tier]);

  useFrame(({ clock }, delta) => {
    const g = group.current;
    if (!g) return;
    const scroll = Math.min(window.scrollY / window.innerHeight, 1);
    const ease = 1 - Math.exp(-Math.min(delta, 0.05) * 3);
    const spin = moving ? clock.elapsedTime * 0.06 : 0;
    g.rotation.y +=
      (-0.5 + spin + scroll * 0.6 + pointer.current.x * 0.12 - g.rotation.y) * ease;
    g.rotation.x +=
      (0.32 + pointer.current.y * 0.06 - scroll * 0.12 - g.rotation.x) * ease;
  });

  return (
    <group ref={group} rotation={[0.32, -0.5, 0]}>
      {/* Hides whatever is behind the sphere. */}
      <mesh renderOrder={-1}>
        <sphereGeometry args={[0.985, 48, 32]} />
        <meshBasicMaterial colorWrite={false} />
      </mesh>
      <Dots count={tier === "high" ? 2600 : 1500} size={tier === "high" ? 2.6 : 2.2} />
      {paths.map((path, i) => (
        <Line
          key={i}
          points={path}
          color="#000"
          lineWidth={1}
          transparent
          opacity={0.3}
        />
      ))}
      {moving &&
        paths.map((path, i) => <Pulse key={i} path={path} offset={i / 6} speed={0.22} />)}
      <Marker at={hub} large />
      {nodes.map((n, i) => (
        <Marker key={i} at={n} />
      ))}
    </group>
  );
}

export default function GlobeScene({ tier, visible }: { tier: Tier; visible: boolean }) {
  return (
    <Canvas
      dpr={tier === "high" ? [1, 2] : [1, 1.5]}
      frameloop={!visible ? "never" : tier === "still" ? "demand" : "always"}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      camera={{ fov: 30, position: [0, 0, 4.6] }}
      flat
      linear
      legacy
    >
      <Globe tier={tier} />
    </Canvas>
  );
}
