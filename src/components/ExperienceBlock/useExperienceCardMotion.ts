import { useRef } from "react";
import { useMotionValue, useScroll, useSpring, useTransform } from "motion/react";

const cardAngles = [-2.8, 2.2, -1.6, 1.8];
const cardSpeeds = [1, 0.85, 1.15, 0.9, 1.1, 0.8, 1.2];

export function useExperienceCardMotion(index: number, compact: boolean, reducedMotion: boolean | null) {
  const cardRef = useRef<HTMLDivElement>(null);
  const itemRef = useRef<HTMLElement>(null);
  const hoverTarget = useMotionValue(0);
  const hoverOffset = useSpring(hoverTarget, { stiffness: 80, damping: 24, mass: 0.7 });
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });
  const speed = cardSpeeds[index % cardSpeeds.length];
  const horizontalOffsets = index === 0
    ? compact ? [8, 3, 1, -7] : [20, 6, 2, -24]
    : compact ? [8, -7] : [20, -24];
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 30, mass: 0.6 });
  const x = useTransform(
    smoothProgress,
    index === 0 ? [0, 0.35, 0.7, 1] : [0, 1],
    horizontalOffsets.map((offset) => offset * speed),
  );
  const verticalDistance = compact ? 8 : index === 0 ? 18 : 12;
  const verticalOffset = useTransform(smoothProgress, [0, 1], [0, verticalDistance * speed]);
  const y = useTransform(verticalOffset, (offset) => `calc(${offset} * min(1dvw, 23px))`);
  const centeredX = useTransform([x, hoverOffset], ([scrollX, offset]) => {
    const width = window.innerWidth;
    const distance = Number(scrollX) * Math.min(width, 2300) / 100 + Number(offset);
    if (compact || !cardRef.current || !itemRef.current) return `${distance}px`;

    const card = cardRef.current.getBoundingClientRect();
    const inset = (width - Math.min(width, 2300)) / 2 + 32;
    const left = card.left + itemRef.current.offsetLeft;
    const minX = inset - left;
    const maxX = width - inset - left - itemRef.current.offsetWidth;
    return `${Math.max(minX, Math.min(maxX, distance))}px`;
  });
  const rotate = cardAngles[index % cardAngles.length];

  const centerOnHover = () => {
    if (reducedMotion || !window.matchMedia("(min-width: 1025px) and (hover: hover) and (pointer: fine)").matches || !itemRef.current) return;
    const bounds = itemRef.current.getBoundingClientRect();
    hoverTarget.set(hoverOffset.get() + window.innerWidth / 2 - (bounds.left + bounds.width / 2));
  };

  const restorePosition = () => {
    hoverTarget.set(0);
  };

  return { cardRef, itemRef, centeredX, y, rotate, centerOnHover, restorePosition };
}
