import { vars } from "../../styles/styles.css";
import { adaptive } from "@/shared/styles/adaptive";
import { style } from "@vanilla-extract/css";
import { dvw } from "@/shared/styles/css";

export const container = style({
  position: "relative",
  zIndex: 2,

  width: "100%",
  overflow: "visible",
  pointerEvents: "none",
  ...adaptive({
    desktop: { height: "416px" },
    belowDesktop: { height: dvw.desktop(416) },
    sm: { height: dvw.sm(160) },
  }),
});

export const finalContainer = style([
  container,
  {
    ...adaptive({
      desktop: { height: "240px" },
      belowDesktop: { height: dvw.desktop(240) },
      sm: { height: dvw.sm(160) },
    }),
  },
]);

export const waves = style({
  width: "100%",
  height: "100%",
  overflow: "visible",
  ...adaptive({
    belowCanvas: {
      width: "calc(100% + 240px)",
      marginLeft: "-120px",
    },
    belowDesktop: {
      width: `calc(100% + ${dvw.desktop(240)})`,
      marginLeft: dvw.desktop(-120),
    },
  }),
});

export const finalWaves = style([
  waves,
  {
    ...adaptive({
      desktop: { height: "416px" },
      belowDesktop: { height: dvw.desktop(416) },
      sm: { height: "100%" },
    }),
  },
]);

export const line = style({
  fill: "none",

  stroke: "#ffb386",
  strokeWidth: 6.8,
  strokeLinecap: "round",

  ...adaptive({
    desktop: { filter: `drop-shadow(0 8px 0 ${vars.color.waveBlue})` },
    belowDesktop: { filter: `drop-shadow(0 ${dvw.desktop(8)} 0 ${vars.color.waveBlue})` },
    sm: { strokeWidth: 12, filter: `drop-shadow(0 ${dvw.sm(16)} 0 #594fe0)` },
  }),
});

export const lineDark = style([
  line,
  {
    stroke: vars.color.text,
    ...adaptive({
      desktop: { filter: `drop-shadow(0 8px 0 ${vars.color.violet})` },
      belowDesktop: { filter: `drop-shadow(0 ${dvw.desktop(8)} 0 ${vars.color.violet})` },
      sm: { filter: `drop-shadow(0 ${dvw.sm(16)} 0 ${vars.color.violet})` },
    }),
  },
]);
