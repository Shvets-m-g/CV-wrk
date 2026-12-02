import { motion, useScroll, useTransform } from "motion/react";
import * as s from "./styles.css";

export const HeroVisual = () => {
  const { scrollYProgress } = useScroll();
  const yValue = useTransform(scrollYProgress, [0, 0.45], [0, -90]);
  const xValue = useTransform(scrollYProgress, [0, 0.45], [0, 28]);
  const toResponsiveOffset = (value: number) =>
    window.innerWidth >= 1600 ? `${value}px` : `${value / 16}dvw`;
  const y = useTransform(yValue, toResponsiveOffset);
  const x = useTransform(xValue, toResponsiveOffset);
  const rotate = useTransform(scrollYProgress, [0, 0.45], [0, 4]);
  const scale = useTransform(scrollYProgress, [0, 0.45], [1, 0.94]);

  return <motion.div aria-hidden="true" className={s.heroVisual} style={{ x, y, rotate, scale }} />;
};
