import { adaptive } from "@/shared/styles/adaptive";
import { keyframes, style } from "@vanilla-extract/css";
import { dvw } from "@/shared/styles/css";

const float = keyframes({
  from: { transform: "translate3d(0, 0, 0)" },
  to: { transform: "translate3d(12px, -10px, 0)" },
});

export const heroVisual = style({
  position: "absolute",
  top: "8%",
  right: "2%",
  width: "35dvw",
  height: "35dvw",
  zIndex: -1,
  pointerEvents: "none",
  animation: `${float} 12s cubic-bezier(0.45, 0, 0.55, 1) infinite alternate`,

  background: `
    radial-gradient(ellipse 42% 42% at 50% 45%, rgba(244, 239, 232, 0.28), transparent 100%),
    radial-gradient(ellipse 30% 32% at 68% 34%, rgba(216, 243, 245, 0.09), transparent 100%),
    radial-gradient(ellipse 34% 29% at 35% 70%, rgba(200, 184, 168, 0.2), transparent 100%)
  `,

  filter: `
    drop-shadow(0 ${dvw.desktop(44)} ${dvw.desktop(110)} rgba(43, 38, 35, 0.08))
    drop-shadow(0 ${dvw.desktop(24)} ${dvw.desktop(80)} rgba(200, 184, 168, 0.12))
  `,
  ...adaptive({
    "(prefers-reduced-motion: reduce)": { animation: "none" },
    "(min-width: 1600px)": {
      width: "560px",
      height: "560px",
      filter: "drop-shadow(0 44px 110px rgba(43, 38, 35, 0.08)) drop-shadow(0 24px 80px rgba(200, 184, 168, 0.12))",
    },
    "(max-width: 767px)": {
      top: "auto",
      bottom: "20%",
      right: "-10%",
      width: "80dvw",
      height: "80dvw",
    },
    "(max-width: 767px) and (orientation: landscape)": {
      top: "5%",
      bottom: "auto",
      right: "0",
      width: "45dvw",
      height: "45dvw",
    },
  }),
});
