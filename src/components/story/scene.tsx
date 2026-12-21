"use client";

import { Billboard, PerformanceMonitor } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { skillGroups } from "@/data/profile";
import {
  buildFormations,
  rand,
  SKILL_SHAPES,
  SKILLS_STAGE,
  STAGES,
} from "@/lib/formations";
import type { Tier } from "@/lib/hooks";

/** Side of the screen for each shape: the opposite side from the chapter's text. */
const SIDES = [0, 1, 1, -1, 1, -1, -1, -1, -1, -1, 1, -1];

/** Written once per frame by Director and read by the beads and labels. */
const story = {
  uStage: { value: 0 },
  uTime: { value: 0 },
  /** A click sends out a ring: x, y and seconds since the click. */
  uRipple: { value: new THREE.Vector3(0, 0, 99) },
  uMouse: { value: new THREE.Vector3(0, 0, 99) },
  uPlace: { value: Array.from({ length: STAGES }, () => new THREE.Vector4(0, 0, 0, 1)) },
  uAngle: { value: new Array<number>(STAGES).fill(0) },
};

const vertexShader = /* glsl */ `
  precision highp sampler2D;
  uniform sampler2D uPlaces;
  uniform sampler2D uColors;
  uniform float uStage, uTime;
  uniform vec3 uMouse, uRipple;
  uniform vec4 uPlace[${STAGES}];
  uniform float uAngle[${STAGES}];
  attribute vec4 aSeed; // random direction, random delay
  attribute float aIndex;
  varying vec3 vColor, vNormalView, vView;
  varying float vFade;

  vec4 beadAt(int stage) {
    vec4 bead = texelFetch(uPlaces, ivec2(int(aIndex), stage), 0);
    vec3 p = bead.xyz;
    if (stage == 0) {
      float swell = sin(p.x * 0.55 + uTime * 0.55) * 0.42
        + sin(p.z * 0.7 - uTime * 0.42 + p.x * 0.25) * 0.38
        + sin((p.x + p.z) * 1.1 + uTime * 0.7) * 0.12;
      p.y += swell;
      bead.w *= 1.0 + swell * 0.55;
    }
    if (stage == 1) p *= 1.0 + 0.035 * sin(uTime * 0.8 + p.y * 1.2);
    float c = cos(uAngle[stage]), s = sin(uAngle[stage]);
    p.xz = mat2(c, -s, s, c) * p.xz;
    vec4 place = uPlace[stage];
    return vec4(p * place.w + place.xyz, bead.w * place.w);
  }

  void main() {
    float stage = clamp(uStage, 0.0, ${STAGES - 1}.0);
    int from = int(floor(stage));
    int to = min(from + 1, ${STAGES - 1});
    // Beads leave at slightly different times, so a shape pours into the next.
    float t = clamp((stage - float(from)) * 1.55 - aSeed.w * 0.55, 0.0, 1.0);
    t = t * t * t * (t * (t * 6.0 - 15.0) + 10.0);

    vec4 bead = mix(beadAt(from), beadAt(to), t);
    float flight = sin(t * 3.14159);
    bead.xyz += aSeed.xyz * flight * 0.95;

    // Beads drift away from the cursor.
    vec2 away = bead.xy - uMouse.xy;
    float near = exp(-dot(away, away) * 0.9) * uMouse.z;
    bead.xy += normalize(away + 0.0001) * near * 0.42;
    bead.z += near * 0.35;

    vec2 out2 = bead.xy - uRipple.xy;
    float ring = length(out2) - uRipple.z * 7.5;
    float push = exp(-ring * ring * 1.4) * exp(-uRipple.z * 1.5);
    bead.xy += normalize(out2 + 0.0001) * push * 0.55;
    bead.z += push * 1.1;

    vColor = mix(
      texelFetch(uColors, ivec2(int(aIndex), from), 0).rgb,
      texelFetch(uColors, ivec2(int(aIndex), to), 0).rgb, t);

    vec4 mv = modelViewMatrix * vec4(bead.xyz + position * bead.w, 1.0);
    vNormalView = normalMatrix * position;
    vView = -mv.xyz;
    vFade = smoothstep(14.0, 23.0, -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 vColor, vNormalView, vView;
  varying float vFade;
  void main() {
    vec3 n = normalize(vNormalView);
    vec3 v = normalize(vView);
    vec3 light = normalize(vec3(-0.45, 0.85, 0.55));
    float wrap = dot(n, light) * 0.5 + 0.5;
    float rim = pow(1.0 - max(dot(n, v), 0.0), 2.4);
    float shine = pow(max(dot(n, normalize(light + v)), 0.0), 60.0);

    vec3 shade = vColor * vColor * vec3(0.72, 0.78, 0.92);
    vec3 color = mix(shade, vColor, smoothstep(0.05, 0.62, wrap));
    color = mix(color, vec3(1.0), smoothstep(0.6, 1.0, wrap) * 0.38);
    color = mix(color, vec3(0.94, 0.97, 1.0), rim * 0.55) + shine * 0.55;
    gl_FragColor = vec4(mix(color, vec3(1.0), vFade), 1.0);
  }
`;

function Beads({ count, detail }: { count: number; detail: number }) {
  const { geometry, material } = useMemo(() => {
    const ball = new THREE.SphereGeometry(1, detail, Math.round(detail * 0.7));
    const g = new THREE.InstancedBufferGeometry();
    g.index = ball.index;
    g.setAttribute("position", ball.getAttribute("position"));
    g.instanceCount = count;
    const index = new Float32Array(count);
    const seed = new Float32Array(count * 4);
    for (let i = 0; i < count; i++) {
      index[i] = i;
      seed.set(
        [rand(i, 5) * 2 - 1, rand(i, 6) * 2 - 1, rand(i, 7) * 2 - 1, rand(i, 8)],
        i * 4,
      );
    }
    g.setAttribute("aIndex", new THREE.InstancedBufferAttribute(index, 1));
    g.setAttribute("aSeed", new THREE.InstancedBufferAttribute(seed, 4));

    const { places, colors } = buildFormations(count);
    const texture = (data: Float32Array<ArrayBuffer>) => {
      const t = new THREE.DataTexture(
        data,
        count,
        STAGES,
        THREE.RGBAFormat,
        THREE.FloatType,
      );
      t.needsUpdate = true;
      return t;
    };
    return {
      geometry: g,
      // Built by hand: passing uniforms as a prop copies them, which would cut
      // the link to `story`.
      material: new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: {
          ...story,
          uPlaces: { value: texture(places) },
          uColors: { value: texture(colors) },
        },
      }),
    };
  }, [count, detail]);

  useEffect(
    () => () => {
      geometry.dispose();
      material.uniforms.uPlaces.value.dispose();
      material.uniforms.uColors.value.dispose();
      material.dispose();
    },
    [geometry, material],
  );

  return <mesh geometry={geometry} material={material} frustumCulled={false} />;
}

const LABEL_HEIGHT = 0.44;

/** Draws a skill name on a white tag in an in-memory canvas: no image or font files. */
function makeLabel(text: string) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d")!;
  const font = `500 46px ${getComputedStyle(document.body).fontFamily}`;
  ctx.font = font;
  canvas.width = Math.ceil(ctx.measureText(text).width) + 76;
  canvas.height = 96;
  ctx.font = font;
  ctx.fillStyle = "#fff";
  ctx.strokeStyle = "#B9C8E6";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(3, 3, canvas.width - 6, 90, 45);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#14213D";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 38, 51);
  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 4;
  return { texture, width: (canvas.width / canvas.height) * LABEL_HEIGHT };
}

function Label({
  text,
  group,
  angle,
  y,
}: {
  text: string;
  group: number;
  /** Direction around the shape, and height. */
  angle: number;
  y: number;
}) {
  const ref = useRef<THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>>(null);
  const label = useMemo(() => makeLabel(text), [text]);
  // Longer names circle closer in, so every name ends at about the same distance.
  const radius = Math.min(2.45, 3.35 - label.width / 2);
  useEffect(() => () => label.texture.dispose(), [label]);

  useFrame(() => {
    if (!ref.current) return;
    const away = Math.abs(story.uStage.value - SKILLS_STAGE - group);
    const shown = THREE.MathUtils.smoothstep(1 - away, 0.6, 0.95);
    ref.current.visible = shown > 0.01;
    ref.current.material.opacity = shown;
    ref.current.scale.setScalar(0.7 + shown * 0.3);
  });

  return (
    <Billboard position={[Math.cos(angle) * radius, y, Math.sin(angle) * radius]}>
      <mesh ref={ref} visible={false} renderOrder={2}>
        <planeGeometry args={[label.width, LABEL_HEIGHT]} />
        <meshBasicMaterial
          map={label.texture}
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>
    </Billboard>
  );
}

/** Skill names circle their group's shape, passing behind it as well as in front. */
function SkillLabels() {
  const ref = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!ref.current) return;
    const place = story.uPlace.value[SKILLS_STAGE];
    ref.current.position.set(place.x, place.y, place.z);
    ref.current.scale.setScalar(place.w);
    ref.current.rotation.y = story.uTime.value * 0.16;
  }, -1);

  return (
    <group ref={ref}>
      {skillGroups.slice(0, SKILL_SHAPES).flatMap((g, group) =>
        g.skills.map((skill, i) => {
          const count = g.skills.length;
          // Spread over the full height, stepping so that neighbours are far apart.
          const slot = (i * (count % 3 === 0 ? 4 : 3)) % count;
          const y = count > 1 ? (slot / (count - 1) - 0.5) * 4.6 : 0;
          return (
            <Label
              key={skill}
              text={skill}
              group={group}
              angle={(i / count) * Math.PI * 2}
              y={y}
            />
          );
        }),
      )}
    </group>
  );
}

/** Turns scroll and cursor into the story's position. Runs before everything else. */
function Director({ tier }: { tier: Tier }) {
  const { invalidate, size } = useThree();
  const pointer = useRef({ x: 0, y: 0, active: false });
  const ripple = useRef({ x: 0, y: 0 });
  const eased = useRef({ x: 0, y: 0 });
  const started = useRef(false);
  const sections = useRef<HTMLElement[]>([]);

  useEffect(() => {
    sections.current = [...document.querySelectorAll<HTMLElement>("[data-chapter]")];
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
        active: true,
      };
    };
    const onScroll = () => invalidate();
    const onPress = (e: PointerEvent) => {
      ripple.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      };
      story.uRipple.value.z = 0;
    };
    if (tier !== "still")
      window.addEventListener("pointerdown", onPress, { passive: true });
    if (tier === "high")
      window.addEventListener("pointermove", onMove, { passive: true });
    if (tier === "still") window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", onPress);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, [tier, invalidate]);

  useFrame(({ camera }, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const still = tier === "still";
    const height = window.innerHeight;

    // Each chapter adds one stage as its top edge crosses the lower part of the screen.
    let stage = 0;
    sections.current.forEach((el, i) => {
      if (i === 0) return;
      const top = el.getBoundingClientRect().top / height;
      // Steps inside a pinned chapter change over a shorter distance.
      const [start, distance] =
        el.dataset.chapter === "step" ? [0.68, 0.42] : [0.95, 0.75];
      stage += Math.min(Math.max((start - top) / distance, 0), 1);
    });
    if (still) stage = Math.round(stage);
    const ease = still || !started.current ? 1 : 1 - Math.exp(-delta * 4.5);
    started.current = true;
    story.uStage.value += (stage - story.uStage.value) * ease;
    if (!still) story.uTime.value += delta;
    const time = story.uTime.value;

    const angle = story.uAngle.value;
    angle[1] = time * 0.12;
    angle[2] = time * 0.16;
    angle[3] = -0.55 + Math.sin(time * 0.3) * 0.16;
    angle[4] = time * 0.28;
    angle[5] = 0.3 + Math.sin(time * 0.45) * 0.28;
    angle[6] = time * 0.2;
    angle[7] = Math.sin(time * 0.35) * 0.5;
    angle[8] = -0.25 + Math.sin(time * 0.45) * 0.25;
    angle[9] = 0.45 + Math.sin(time * 0.4) * 0.35;
    angle[10] = Math.sin(time * 0.35) * 0.3;
    angle[11] = 0.25 + Math.sin(time * 0.5) * 0.12;

    // Wide screens: shape beside the text. Narrow screens: shape above it.
    const stacked = size.width < 1024;
    const viewHeight = 2 * 14 * Math.tan(THREE.MathUtils.degToRad(17.5));
    const viewWidth = viewHeight * (size.width / size.height);
    const place = story.uPlace.value;
    for (let i = 1; i < STAGES; i++) {
      if (stacked) place[i].set(0, viewHeight * 0.17, 0, Math.min(viewWidth / 6.9, 0.72));
      else place[i].set(SIDES[i] * Math.min(viewWidth * 0.235, 3.9), -0.15, 0, 1);
    }
    // Skill names circle wider than the beads, so give them room.
    for (let i = 0; i < SKILL_SHAPES; i++) {
      place[SKILLS_STAGE + i].w = stacked ? Math.min(viewWidth / 8, 0.72) : 0.95;
    }
    place[STAGES - 1].y += Math.sin(time * 0.7) * 0.12;

    story.uRipple.value.set(
      (ripple.current.x * viewWidth) / 2,
      (ripple.current.y * viewHeight) / 2,
      story.uRipple.value.z + delta,
    );

    const p = pointer.current;
    const follow = 1 - Math.exp(-delta * 3);
    eased.current.x += (p.x - eased.current.x) * follow;
    eased.current.y += (p.y - eased.current.y) * follow;
    const { x, y } = eased.current;
    story.uMouse.value.set(
      (x * viewWidth) / 2,
      (y * viewHeight) / 2,
      story.uMouse.value.z > 1
        ? 0
        : story.uMouse.value.z + ((p.active ? 1 : 0) - story.uMouse.value.z) * follow,
    );
    camera.position.set(x * 0.5, 1.7 + y * 0.25, 13.9);
    camera.lookAt(0, 0, 0);
  }, -2);

  return null;
}

export default function Scene({ tier }: { tier: Tier }) {
  const [declined, setDeclined] = useState(false);
  const high = tier === "high" && !declined;

  return (
    <Canvas
      dpr={high ? [1, 2] : [1, 1.5]}
      frameloop={tier === "still" ? "demand" : "always"}
      gl={{ antialias: true, powerPreference: high ? "high-performance" : "low-power" }}
      camera={{ fov: 35, near: 0.1, far: 50, position: [0, 1.7, 13.9] }}
      flat
      linear
      legacy
    >
      <color attach="background" args={["#ffffff"]} />
      {high && <PerformanceMonitor flipflops={2} onFallback={() => setDeclined(true)} />}
      <Director tier={tier} />
      <Beads count={high ? 1900 : 800} detail={high ? 18 : 12} />
      <SkillLabels />
    </Canvas>
  );
}
