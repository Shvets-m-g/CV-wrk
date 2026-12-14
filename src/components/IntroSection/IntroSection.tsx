import { useEffect, useRef, useState } from "react";

import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useInView,
} from "motion/react";

import { heroConfig, transitionConfig } from "../../data/portfolioConfig";

import * as s from "./IntroSection.css";
import { HeroVisual } from "../HeroScene/HeroVisual";
import { mq } from "@/shared/styles/css";

function IntroSection() {
  const { scrollY, scrollYProgress } = useScroll();
  const [isTabletOrSmaller, setIsTabletOrSmaller] = useState(() =>
    typeof window !== "undefined" && window.matchMedia(mq.tablet).matches,
  );
  useEffect(() => {
    const media = window.matchMedia(mq.tablet);
    const update = () => setIsTabletOrSmaller(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  const smoothMobileScroll = useSpring(scrollY, { stiffness: 45, damping: 20, mass: 1 });
  const mobileY = useTransform(smoothMobileScroll, [0, 600], [0, -60]);
  const mobileYSecondary = useTransform(smoothMobileScroll, [0, 600], [0, -40]);
  const heroRef = useRef<HTMLElement>(null);
  const introEdgeRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: introEdgeProgress } = useScroll({
    target: introEdgeRef,
    offset: ["start 50%", "start 25%"],
  });
  const introEdgeScale = useTransform(introEdgeProgress, [0, 1], [0, 1]);
  const isInView = useInView(heroRef, { amount: 0, initial: true });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    if (!isInView) {
      mouseX.set(0);
      mouseY.set(0);

      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;

      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [isInView, mouseX, mouseY]);

  const smoothX = useSpring(mouseX, {
    stiffness: 40,
    damping: 18,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 40,
    damping: 18,
  });

  const frontendScrollY = useTransform(scrollYProgress, [0, 0.35], [120, -70]);
  const frontendMouseX = useTransform(smoothX, [-1, 1], [-24, 24]);
  const frontendMouseY = useTransform(smoothY, [-1, 1], [-18, 18]);

  const frontendY = useTransform(
    [frontendScrollY, frontendMouseY],
    ([scroll, mouse]: number[]) => scroll + mouse,
  );

  const frontendScale = useTransform(scrollYProgress, [0, 0.35], [1, 1.08]);

  const frontend2ScrollY = useTransform(scrollYProgress, [0, 0.35], [90, -90]);
  const frontend2MouseX = useTransform(smoothX, [-1, 1], [30, -30]);
  const frontend2MouseY = useTransform(smoothY, [-1, 1], [16, -16]);

  const frontend2Y = useTransform(
    [frontend2ScrollY, frontend2MouseY],
    ([scroll, mouse]: number[]) => scroll + mouse,
  );

  const toResponsiveOffset = (value: number) =>
    window.innerWidth >= 1600 ? `${value}px` : `${value / 16}dvw`;
  const frontendXFluid = useTransform(frontendMouseX, toResponsiveOffset);
  const frontendYFluid = useTransform(frontendY, toResponsiveOffset);
  const frontend2XFluid = useTransform(frontend2MouseX, toResponsiveOffset);
  const frontend2YFluid = useTransform(frontend2Y, toResponsiveOffset);

  const frontend2Scale = useTransform(scrollYProgress, [0, 0.35], [1, 1.12]);

  const frontendOpacity = useTransform(
    scrollYProgress,
    [0, 0.22],
    [0.16, 0.05],
  );

  return (
    <div className={s.intro}>
      <div className={s.pageContainer}>
        <section>
          <HeroVisual />
          <section className={s.banner}>
            {heroConfig.banner} | <span>{heroConfig.since}</span>
          </section>
          <section ref={heroRef} className={s.hero}>
            <div className={s.heroIntro}>
              <span className={s.kicker}>{heroConfig.location}</span>
              <h1 className={s.title}>
                <span className={s.desktopTitle}>{heroConfig.titleDesktop}</span>
                <span className={s.mobileTitle}>{heroConfig.titleMobile}</span>
              </h1>
              <p className={s.text}>{heroConfig.text}</p>
            </div>

            <motion.div
              className={s.backgroundWord}
              animate={isInView ? { rotate: [4, 3.2, 4.6, 4] } : { rotate: 4 }}
              transition={
                isInView
                  ? { duration: 10, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0 }
              }
              style={isTabletOrSmaller ? { y: mobileY, opacity: 0.16 } : {
                x: frontendXFluid,
                y: frontendYFluid,
                scale: frontendScale,
                opacity: frontendOpacity,
              }}
            >
              <span
                className={s.backgroundWordDrift}
                style={{ animationPlayState: isInView ? "running" : "paused" }}
              >
                {heroConfig.backgroundWord}
              </span>
            </motion.div>

            <motion.div
              className={s.backgroundWordSecondary}
              animate={
                isInView ? { rotate: [-5, -4.3, -5.8, -5] } : { rotate: -5 }
              }
              transition={
                isInView
                  ? { duration: 12, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0 }
              }
              style={isTabletOrSmaller ? { y: mobileYSecondary, opacity: 0.16 } : {
                x: frontend2XFluid,
                y: frontend2YFluid,
                scale: frontend2Scale,
                opacity: frontendOpacity,
              }}
            >
              <span
                className={s.backgroundWordDriftSecondary}
                style={{ animationPlayState: isInView ? "running" : "paused" }}
              >
                {heroConfig.backgroundWord}
              </span>
            </motion.div>
          </section>
        </section>
        <div className={s.transition}>
          <span className={s.transitionLabel}>{transitionConfig.label}</span>
          <p className={s.transitionText}>{transitionConfig.text}</p>
          <p className={s.transitionDetail}>{transitionConfig.detail}</p>
        </div>
      </div>
      <motion.div
        ref={introEdgeRef}
        aria-hidden="true"
        className={s.introEdge}
        style={{ scaleY: introEdgeScale }}
      />
    </div>
  );
}

export default IntroSection;
