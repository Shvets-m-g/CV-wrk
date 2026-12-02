import { useState } from "react";
import { motion } from "motion/react";
import clsx from "clsx";
import { workBlockConfig } from "../../data/portfolioConfig";

import * as s from "./MyWorkBlock.css";

const INTRO_TITLE = "my work == [reaction]".split("");

function AnimatedTitleLayer({ className, decorative = false }: { className: string; decorative?: boolean }) {
  return (
    <div className={clsx(s.title, className)} aria-hidden={decorative || undefined}>
      {INTRO_TITLE.map((letter, index) => (
        <span key={index} className={s.letter}>{letter === " " ? "\u00A0" : letter}</span>
      ))}
      <span aria-hidden="true" className={s.mobileTitleBreak} />
    </div>
  );
}

const responsiveCursor = (position: { x: number; y: number; rotate: number }) =>
  window.innerWidth >= 1600
    ? position
    : { ...position, x: `${position.x / 16}dvw`, y: `${position.y / 16}dvw` };

const CURSORS = [
  {
    className: s.cursorOne,
    idle: { x: 0, y: 0, rotate: -8 },
    active: { x: -26, y: -34, rotate: -18 },
  },
  {
    className: s.cursorTwo,
    idle: { x: 0, y: 0, rotate: 8 },
    active: { x: 32, y: -24, rotate: 16 },
  },
  {
    className: s.cursorThree,
    idle: { x: 0, y: 0, rotate: -2 },
    active: { x: -18, y: 34, rotate: -12 },
  },
  {
    className: s.cursorFour,
    idle: { x: 0, y: 0, rotate: 12 },
    active: { x: 28, y: 26, rotate: 22 },
  },
];

export const MyWorkBlock = () => {
  const [isHover, setIsHover] = useState(false);

  return (
    <>
      <section className={s.workSection}>
        <motion.div
          className={s.titleContainer}
          onMouseEnter={() => {
            if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) setIsHover(true);
          }}
          onMouseLeave={() => setIsHover(false)}
        >
          <AnimatedTitleLayer className={s.titleBack} decorative />
          <AnimatedTitleLayer className={s.titleFront} />

          {CURSORS.map((cursor, index) => (
            <motion.svg
              key={index}
              className={clsx(s.cursor, cursor.className)}
              viewBox="0 0 16 16"
              xmlns="http://www.w3.org/2000/svg"
              animate={responsiveCursor(isHover ? cursor.active : cursor.idle)}
              transition={{
                type: "spring",
                stiffness: 120 - index * 12,
                damping: 16 + index * 2,
                mass: 1 + index * 0.15,
              }}
            >
              <path
                fill="currentColor"
                d="M4 0v13l3.31-3.47 2.69 6.47 1.37-0.63-2.72-6.37h4.35l-9-9z"
              />
            </motion.svg>
          ))}
        </motion.div>

        <div className={s.sideNote}>
          {workBlockConfig.lines.map((line, index) => (
            <span key={line}>{index > 0 && <br />}{line}</span>
          ))}
        </div>
      </section>
    </>
  );
};
