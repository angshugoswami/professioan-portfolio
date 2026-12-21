"use client";

import {
  m,
  type MotionValue,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useEffect, useState } from "react";
import { experience, projects } from "@/data/profile";
import { useReducedMotion } from "@/lib/hooks";

const STOPS = [
  { id: "top", label: "Start" },
  { id: "about", label: "Summary" },
  ...experience.map((role, i) => ({ id: `experience-${i + 1}`, label: role.company })),
  ...projects.map((project, i) => ({ id: `project-${i + 1}`, label: project.name })),
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

const LENGTH = 460;
const CENTER = 40;
const at = (i: number) => i / (STOPS.length - 1);

/** How far along the thread the reader is, from 0 to 1. */
function readPosition() {
  const line = window.innerHeight * 0.4;
  const tops = STOPS.map(({ id }) => {
    const top = document.getElementById(id)?.getBoundingClientRect().top;
    return top === undefined ? Infinity : top - line;
  });
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2)
    return 1;
  const i = Math.max(
    tops.findLastIndex((top) => top <= 0),
    0,
  );
  if (i === STOPS.length - 1) return 1;
  const start = i === 0 ? -line : 0;
  const from = i === 0 ? window.scrollY : start - tops[i];
  const span = i === 0 ? tops[1] + window.scrollY : tops[i + 1] - tops[i];
  return at(i + Math.min(Math.max(from / span, 0), 1));
}

function Stop({
  index,
  bend,
  current,
}: {
  index: number;
  bend: MotionValue<number>;
  current: boolean;
}) {
  const t = at(index);
  const x = useTransform(() => 2 * t * (1 - t) * bend.get());
  const { id, label } = STOPS[index];
  return (
    <m.li className="thread-stop" style={{ top: t * LENGTH, x }}>
      <a href={`#${id}`} aria-current={current ? "location" : undefined}>
        <span>{label}</span>
      </a>
    </m.li>
  );
}

/**
 * Chapter navigation as beads on a string. Scrolling plucks the string, and a
 * larger bead slides along it to show where you are in the story.
 */
export function StoryThread() {
  const reduced = useReducedMotion();
  const [current, setCurrent] = useState(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const pull = useTransform(() =>
    reduced ? 0 : Math.max(-34, Math.min(34, velocity.get() * -0.016)),
  );
  const bend = useSpring(pull, { stiffness: 210, damping: 7, mass: 0.7 });
  // Starts at 0 to match the server's HTML. The real position is read after mount,
  // because the page can open partway down (a #link or a reload).
  const position = useMotionValue(0);
  const eased = useSpring(position, { stiffness: 130, damping: 22 });

  useEffect(() => {
    const update = () => {
      const p = readPosition();
      position.set(p);
      setCurrent(Math.floor(p * (STOPS.length - 1) + 0.001));
    };
    const frame = requestAnimationFrame(update);
    const stop = scrollY.on("change", update);
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      stop();
      window.removeEventListener("resize", update);
    };
  }, [position, scrollY]);

  const path = useTransform(
    () => `M${CENTER} 0Q${CENTER + bend.get()} ${LENGTH / 2} ${CENTER} ${LENGTH}`,
  );
  const y = useTransform(() => (reduced ? position.get() : eased.get()) * LENGTH);
  const x = useTransform(() => {
    const t = y.get() / LENGTH;
    return 2 * t * (1 - t) * bend.get();
  });

  return (
    <nav aria-label="Story" className="thread" style={{ height: LENGTH }}>
      <svg aria-hidden width={CENTER * 2} height={LENGTH} className="absolute inset-0">
        <m.path d={path} fill="none" stroke="#B4C3E2" strokeWidth="1.5" />
      </svg>
      <ol>
        {STOPS.map(({ id }, i) => (
          <Stop key={id} index={i} bend={bend} current={i === current} />
        ))}
      </ol>
      <m.div aria-hidden className="thread-bead" style={{ x, y }} />
    </nav>
  );
}
