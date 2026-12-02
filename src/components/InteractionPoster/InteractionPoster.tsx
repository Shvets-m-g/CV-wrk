import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef } from "react";
import { interactionPosterConfig } from "../../data/portfolioConfig";
import * as s from "./InteractionPoster.css";

const getWavePath = (index: number, phase = 0) => {
  const baseline = 40 + index * 55;
  const amplitude = 22;
  return `M 0 ${baseline}
    C 140 ${baseline - Math.sin(index * 0.35 + phase) * amplitude}
      180 ${baseline + Math.cos(index * 0.25 + phase) * amplitude}
      300 ${baseline}
    S 460 ${baseline - Math.sin(index * 0.4 + phase) * amplitude} 600 ${baseline}`;
};

const WaveLine = ({
  index,
  phase,
}: {
  index: number;
  phase: MotionValue<number>;
}) => {
  const path = useTransform(phase, (value) => getWavePath(index, value));
  return <motion.path className={s.waveLine} d={path} />;
};

export const InteractionPoster = () => {
  const posterRef = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: posterRef,
    offset: ["start end", "end start"],
  });
  const posterOffsetValue = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const titleOffsetValue = useTransform(scrollYProgress, [0, 1], [60, -68]);
  const posterOffset = useTransform(
    posterOffsetValue,
    (value) => `max(-60px, min(60px, ${value / 16}dvw))`,
  );
  const titleOffset = useTransform(
    titleOffsetValue,
    (value) => `max(-68px, min(60px, ${value / 16}dvw))`,
  );
  const titleRotation = useTransform(scrollYProgress, [0, 1], [-1.5, 1.5]);
  const wavePhase = useTransform(scrollYProgress, [0, 1], [0, Math.PI * 2]);

  return (
    <div className={s.posterSpacing}>
      <motion.div
        ref={posterRef}
        className={s.poster}
        style={reduceMotion ? undefined : { y: posterOffset }}
      >
        <motion.div
          className={s.titleContainer}
          style={
            reduceMotion ? undefined : { y: titleOffset, rotate: titleRotation }
          }
        >
          <span className={s.title}>
            <span className={s.titleLine}>USER INPUT==</span>
            <span className={s.titleLine}>[MOTION]</span>
          </span>
        </motion.div>
        <div className={s.tagline}>{interactionPosterConfig.tagline}</div>
        <div className={s.description}>
          {interactionPosterConfig.paragraphs.map((paragraph, index) => (
            <span key={paragraph}>
              {index > 0 && <br />}
              {paragraph}
            </span>
          ))}
        </div>
        <svg
          className={s.waves}
          viewBox="0 0 600 560"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {Array.from({ length: 4 }, (_, index) =>
            reduceMotion ? (
              <path key={index} className={s.waveLine} d={getWavePath(index)} />
            ) : (
              <WaveLine key={index} index={index} phase={wavePhase} />
            ),
          )}
        </svg>
      </motion.div>
    </div>
  );
};
