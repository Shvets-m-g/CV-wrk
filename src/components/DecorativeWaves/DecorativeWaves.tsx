import { animate, motion, useInView, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { mq } from "@/shared/styles/css";

import * as s from "./DecorativeWaves.css";

type DecorativeWavesProps = {
  lines?: number;
  side?: "left" | "right";
  dark?: boolean;
};

const getWavePath = (
  index: number,
  phase = 0,
  side: "left" | "right" = "left",
  parallel = false,
) => {
  const y = 80 + index * (parallel ? 65 : 42);
  const shapeIndex = index;
  const horizontalShift = parallel ? index * 55 : 0;

  const wave1 = parallel ? 62 : 82;
  const wave2 = parallel ? 26 : 34;
  const wave3 = parallel ? 81 : 108;

  if (side === "right") {
    return `
      M 1420 ${y}

      C ${1200 - horizontalShift} ${y + Math.sin(shapeIndex * 0.8 + phase) * wave1}
        ${1190 - horizontalShift} ${y - Math.cos(shapeIndex * 0.4 + phase) * wave2}
        ${1010 - horizontalShift} ${y}

      S ${740 - horizontalShift} ${y + Math.sin(shapeIndex * 0.65 + phase) * wave3}
        ${520 - horizontalShift} ${y - Math.cos(shapeIndex * 0.7 + phase) * wave2}

      S ${320 - horizontalShift} ${y + Math.sin(shapeIndex * 0.9 + phase) * wave1}
        20 ${y}
    `;
  }

  return `
    M 20 ${y}

    C ${120 + horizontalShift} ${y + Math.sin(shapeIndex * 0.8 + phase) * wave1}
      ${250 + horizontalShift} ${y - Math.cos(shapeIndex * 0.4 + phase) * wave2}
      ${430 + horizontalShift} ${y}

    S ${700 + horizontalShift} ${y + Math.sin(shapeIndex * 0.65 + phase) * wave3}
      ${920 + horizontalShift} ${y - Math.cos(shapeIndex * 0.7 + phase) * wave2}

    S ${1120 + horizontalShift} ${y + Math.sin(shapeIndex * 0.9 + phase) * wave1}
      1420 ${y}
  `;
};

function WaveLine({ index, side, dark, isInView, progress, parallel }: { index: number; side: "left" | "right"; dark: boolean; isInView: boolean; progress: MotionValue<number>; parallel: boolean }) {
  const start = index * 0.055;
  const end = start + 0.55;
  const current = getWavePath(index, 0, side, parallel);
  const pathLength = useTransform(progress, [start, end], [0, 1]);
  const opacity = useTransform(progress, [start, start + 0.12, end], dark ? [0, 0.9, 0.8] : [0, 0.55, 0.42]);
  const path = useMotionValue(current);

  useEffect(() => {
    path.set(current);
    if (!isInView) return;

    const controls = animate(path, [current, getWavePath(index, 0.7, side, parallel), getWavePath(index, 1.4, side, parallel), current], {
      duration: 7 + index * 0.35,
      repeat: Infinity,
      ease: "easeInOut",
    });
    return () => controls.stop();
  }, [current, index, isInView, parallel, path, side]);

  return <>
    <motion.path className={dark ? s.lineSecondaryDark : s.lineSecondary} d={path} style={{ pathLength, opacity }} />
    <motion.path className={dark ? s.lineDark : s.line} d={path} style={{ pathLength, opacity }} />
  </>;
}

export const DecorativeWaves = ({ lines = 2, side = "left", dark = false }: DecorativeWavesProps) => {
  const ref = useRef<HTMLElement | null>(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [isMobile, setIsMobile] = useState(() => typeof window !== "undefined" && window.matchMedia(mq.sm).matches);
  const isInView = useInView(ref, { initial: true });

  useEffect(() => {
    const media = window.matchMedia(mq.sm);
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const touchMedia = window.matchMedia("(hover: none) and (pointer: coarse)");
    const updateTouchDevice = () => setIsTouchDevice(touchMedia.matches);

    updateTouchDevice();
    touchMedia.addEventListener("change", updateTouchDevice);

    return () => touchMedia.removeEventListener("change", updateTouchDevice);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.5 });

  const yValue = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const y = useTransform(yValue, (value) =>
    window.innerWidth >= 1600 ? `${value}px` : `${value / 16}dvw`,
  );

  const rotate = useTransform(scrollYProgress, [0, 0.5, 1], [-1.5, 1, -0.8]);

  const scaleY = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1.08, 0.95]);

  return (
    <motion.section
      ref={ref}
      className={dark ? s.finalContainer : s.container}
      style={isTouchDevice ? undefined : { y, rotate, scaleY }}
    >
      <motion.svg
        className={dark ? s.finalWaves : s.waves}
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
      >
        {Array.from({ length: lines }, (_, index) => <WaveLine key={index} index={index} side={side} dark={dark} isInView={isInView} progress={isTouchDevice ? smoothProgress : scrollYProgress} parallel={isMobile} />)}
      </motion.svg>
    </motion.section>
  );
};
