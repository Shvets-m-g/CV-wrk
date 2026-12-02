import { forwardRef, useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

import * as s from "./ExperienceBlock.css";
import { experienceConfig } from "../../data/portfolioConfig";
import { ExperienceCard } from "./ExperienceCard";


export const ExperienceBlock = forwardRef<HTMLElement>(
  function ExperienceBlock(_, forwardedRef) {
    const sectionRef = useRef<HTMLElement | null>(null);
    const prefersReducedMotion = useReducedMotion();
    const [compact, setCompact] = useState(() => window.matchMedia("(max-width: 1024px)").matches);
    useEffect(() => {
      const media = window.matchMedia("(max-width: 1024px)");
      const update = () => setCompact(media.matches);
      media.addEventListener("change", update);
      return () => media.removeEventListener("change", update);
    }, []);
    const { scrollYProgress } = useScroll({
      target: sectionRef,
      offset: ["start end", "end start"],
    });
    const journeyProgress = useSpring(scrollYProgress, { stiffness: 60, damping: 24, mass: 0.6 });
    const journeyX = useTransform(journeyProgress, [0, 0.45, 1], ["0dvw", "5dvw", "-12dvw"]);
    const journeyY = useTransform(journeyProgress, [0, 0.7, 1], ["3dvw", "-3dvw", "-10dvw"]);

    const setRefs = (node: HTMLElement | null) => {
      sectionRef.current = node;

      if (typeof forwardedRef === "function") {
        forwardedRef(node);
      } else if (forwardedRef) {
        forwardedRef.current = node;
      }
    };

    return (
      <section
        ref={setRefs}
        className={s.experienceSection}
      >
        <motion.div
          aria-hidden="true"
          className={s.journeyBackground}
          style={{ x: prefersReducedMotion ? 0 : journeyX, y: prefersReducedMotion ? 0 : journeyY }}
        >
          JOURNEY
        </motion.div>

        <div className={s.experienceList}>
          {experienceConfig.map((item, index) => {
            return (
              <ExperienceCard
                key={item.id}
                index={index}
                item={item}
                reducedMotion={prefersReducedMotion}
                compact={compact}
              />
            );
          })}
        </div>
      </section>
    );
  },
);
