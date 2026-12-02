import { forwardRef, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { contactsConfig } from "../../data/portfolioConfig";
import * as s from "./FinalStyle.css";

export const FinalSection = forwardRef<HTMLElement>(
  function FinalSection(_, ref) {
    const sectionRef = useRef<HTMLDivElement>(null);
    const prefersReducedMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({
      target: sectionRef,
      offset: ["start end", "end end"],
    });
    const contactsOffset = useTransform(scrollYProgress, [0, 1], [0, -26]);
    const contactsY = useTransform(contactsOffset, (value) =>
      window.innerWidth >= 1600 ? `${value}px` : `${value / 16}dvw`,
    );

    return (
      <section ref={ref} className={s.contactsSectionContainer}>
        <div ref={sectionRef} className={s.contactsSection}>
          <h2 className={s.sectionTitle}>{contactsConfig.title}</h2>
          <p className={s.sectionText}>{contactsConfig.text}</p>
          <div className={s.contactsLinks}></div>
          <div className={s.finalSection}>
            <motion.div
              className={s.finalContactsBar}
              style={{ y: prefersReducedMotion ? 0 : contactsY }}
            >
              <a className={s.emailLink} href={`mailto:${contactsConfig.email}`}>
                {contactsConfig.email}
              </a>

              <a
                href={`https://t.me/${contactsConfig.telegram.replace("@", "")}`}
                target="_blank"
                rel="noreferrer"
              >
                {contactsConfig.telegram}
              </a>

              <a className={s.linkedinLink} href={contactsConfig.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>

              <div className={s.githubGroup}>
                <a className={s.githubLink} href={contactsConfig.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
                <div className={s.githubNote} aria-hidden="true">
                  <svg viewBox="0 0 70 30" fill="none">
                    <path d="M68 6 C 50 5, 39 25, 7 16 M17 8 L6 16 L17 23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>{contactsConfig.githubNote}</span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    );
  },
);
