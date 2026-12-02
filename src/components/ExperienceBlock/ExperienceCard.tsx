import { motion } from "motion/react";
import { experienceConfig } from "../../data/portfolioConfig";
import * as s from "./ExperienceBlock.css";
import { useExperienceCardMotion } from "./useExperienceCardMotion";

type ExperienceCardProps = {
  index: number;
  item: (typeof experienceConfig)[number];
  reducedMotion: boolean | null;
  compact: boolean;
};

export function ExperienceCard({ index, item, reducedMotion, compact }: ExperienceCardProps) {
  const { cardRef, itemRef, centeredX, y, rotate, centerOnHover, restorePosition } = useExperienceCardMotion(index, compact, reducedMotion);
  const [company] = item.title.split(" · ");
  const highlight = item.highlight;
  const highlightIndex = highlight ? item.text.indexOf(highlight) : -1;

  return (
    <div
      ref={cardRef}
      className={s.experienceCard}
      style={{ zIndex: experienceConfig.length - index }}
    >
      <motion.article
        ref={itemRef}
        className={s.experienceItem}
        onHoverStart={centerOnHover}
        onHoverEnd={restorePosition}
        style={reducedMotion ? { x: 0, y: 0, rotate: 0 } : { x: centeredX, y, rotate }}
      >
        <div className={s.experienceItemMeta}>
          <span>[ EXPERIENCE / {String(index + 1).padStart(2, "0")} ]</span>
        </div>
        <div className={s.experienceItemHeading}>
          <h3 className={s.experienceItemTitle}>{company}</h3>
          <span className={s.experienceItemYear}>[{item.year}]</span>
        </div>
        <p className={s.experienceItemText}>
          {highlightIndex >= 0 ? (
            <>
              {item.text.slice(0, highlightIndex)}
              <span className={s.experienceItemHighlight}>{highlight}</span>
              {item.text.slice(highlightIndex + highlight.length)}
            </>
          ) : (
            item.text
          )}
        </p>
      </motion.article>
    </div>
  );
}
