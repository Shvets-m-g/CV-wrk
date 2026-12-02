import { adaptive } from "@/shared/styles/adaptive";
import { style } from "@vanilla-extract/css";
import { dvw } from "@/shared/styles/css";

export const heroVisual = style({
  position: "absolute",
  top: "8%",
  right: "2%",
  width: "35dvw",
  height: "35dvw",
  zIndex: 2,
  pointerEvents: "none",

  background: `
    radial-gradient(circle at 50% 45%, rgba(244, 239, 232, 0.28), transparent 52%),
    radial-gradient(circle at 68% 34%, rgba(216, 243, 245, 0.12), transparent 42%),
    radial-gradient(circle at 35% 70%, rgba(200, 184, 168, 0.18), transparent 48%)
  `,

  filter: `
    drop-shadow(0 ${dvw.desktop(44)} ${dvw.desktop(110)} rgba(43, 38, 35, 0.08))
    drop-shadow(0 ${dvw.desktop(24)} ${dvw.desktop(80)} rgba(200, 184, 168, 0.12))
  `,
  ...adaptive({
    "(min-width: 1600px)": {
      width: "560px",
      height: "560px",
      filter: "drop-shadow(0 44px 110px rgba(43, 38, 35, 0.08)) drop-shadow(0 24px 80px rgba(200, 184, 168, 0.12))",
    },
    "(max-width: 767px)": {
      top: "auto",
      bottom: "10%",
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
