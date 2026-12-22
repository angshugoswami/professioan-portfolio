"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { Tier } from "@/lib/hooks";

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  varying float vLift;
  varying float vFar;
  void main() {
    vec3 p = position;
    float w = sin(p.x * 0.55 + uTime * 0.5) * 0.35
            + sin(p.z * 0.8 - uTime * 0.35) * 0.25
            + sin((p.x + p.z) * 0.3 + uTime * 0.25) * 0.4;
    p.y += w;
    vLift = w;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vFar = smoothstep(4.0, 22.0, -mv.z);
    gl_PointSize = uSize * (8.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;
const fragment = /* glsl */ `
  varying float vLift;
  varying float vFar;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    // Crests are lime, troughs fade to a quiet grey.
    float crest = smoothstep(0.1, 0.8, vLift);
    vec3 color = mix(vec3(0.42), vec3(0.733, 0.859, 0.282), crest);
    float alpha = smoothstep(0.5, 0.3, d) * mix(0.55, 0.9, crest) * (1.0 - vFar);
    gl_FragColor = vec4(color, alpha);
  }
`;

function Field({ tier }: { tier: Tier }) {
  const [cols, rows] = tier === "high" ? [140, 60] : [80, 36];
  const geometry = useMemo(() => {
    const pts: number[] = [];
    for (let i = 0; i < cols; i++)
      for (let j = 0; j < rows; j++)
        pts.push((i / (cols - 1) - 0.5) * 34, 0, -(j / (rows - 1)) * 22 + 3);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, [cols, rows]);
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: vertex,
        fragmentShader: fragment,
        uniforms: { uTime: { value: 4 }, uSize: { value: tier === "high" ? 3.4 : 3 } },
        transparent: true,
        depthWrite: false,
      }),
    [tier],
  );
  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );
  const ref = useRef<THREE.Points>(null);
  useFrame((_, dt) => {
    const m = ref.current?.material as THREE.ShaderMaterial | undefined;
    if (m && tier !== "still") m.uniforms.uTime.value += Math.min(dt, 0.05);
  });
  return <points ref={ref} geometry={geometry} material={material} />;
}

export default function FieldScene({ tier, visible }: { tier: Tier; visible: boolean }) {
  return (
    <Canvas
      dpr={tier === "high" ? [1, 2] : [1, 1.5]}
      frameloop={!visible ? "never" : tier === "still" ? "demand" : "always"}
      gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
      camera={{ fov: 45, position: [0, 2.6, 6], rotation: [-0.32, 0, 0] }}
      flat
      linear
      legacy
    >
      <Field tier={tier} />
    </Canvas>
  );
}
