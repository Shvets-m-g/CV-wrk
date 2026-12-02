import { vars } from "../../styles/styles.css";
import { adaptive } from "@/shared/styles/adaptive";
import { globalStyle, style } from "@vanilla-extract/css";
import { dvw } from "@/shared/styles/css";

export const posterSpacing = style({
  width: "min(100%, 1600px)",
  marginInline: "auto",
  zIndex: 24,
  position: "relative",
  ...adaptive({
    desktop: { padding: "140px 0 32px" },
    belowDesktop: { padding: `${dvw.desktop(140)} 0 ${dvw.desktop(32)}` },
    tablet: { padding: `${dvw.md(80)} 0 ${dvw.md(24)}` },
    sm: { padding: `${dvw.sm(64)} 0 ${dvw.sm(12)}` },
  }),
});

export const poster = style({
  position: "relative",
  width: "100%",
  zIndex: 12,
  background: vars.color.text,
  overflow: "hidden",
  textAlign: "left",
  border: `1px solid ${vars.color.text}`,
  ...adaptive({
    desktop: {
      height: "360px",
      maxWidth: "1300px",
      padding: "28px 0",
      boxShadow: `10px 10px 0 ${vars.color.lavender}`,
    },
    belowDesktop: {
      height: dvw.desktop(360),
      maxWidth: dvw.desktop(1300),
      padding: `${dvw.desktop(28)} 0`,
      boxShadow: `${dvw.desktop(10)} ${dvw.desktop(10)} 0 ${vars.color.lavender}`,
    },
    tablet: {
      height: dvw.md(270),
      maxWidth: "100%",
      padding: `${dvw.md(20)} 0`,
      boxShadow: `${dvw.md(8)} ${dvw.md(8)} 0 ${vars.color.lavender}`,
    },
    sm: {
      height: dvw.sm(180),
      padding: `${dvw.sm(16)} 0`,
      boxShadow: `${dvw.sm(6)} ${dvw.sm(6)} 0 ${vars.color.lavender}`,
    },
  }),
});

globalStyle(`${poster}::before`, {
  content: '""',
  position: "absolute",
  inset: 0,
  opacity: 0.03,
  background: "url('@/assets/images/texture-2.jpg') no-repeat center / cover",
  pointerEvents: "none",
});

export const titleContainer = style({
  position: "absolute",
  left: 0,
  right: 0,
  zIndex: 12,
  color: "#d6d0c8",
  textShadow: "4px 2px #201414",
  textTransform: "uppercase",
  lineHeight: 0.8,
  fontFamily: '"Syne Tactile", system-ui',
  ...adaptive({
    desktop: { bottom: "24px" },
    belowDesktop: { bottom: dvw.desktop(24) },
    tablet: { bottom: dvw.md(24) },
    sm: { bottom: dvw.sm(24) },
  }),
});

export const title = style({
  display: "block",
  color: "#e5ddd4",
  letterSpacing: "0.1em",
  ...adaptive({
    desktop: { paddingLeft: "50px", fontSize: "160px" },
    belowDesktop: { paddingLeft: dvw.desktop(50), fontSize: dvw.desktop(160) },
    tablet: { paddingLeft: dvw.md(32), fontSize: dvw.md(86) },
    sm: { paddingLeft: dvw.sm(22), fontSize: dvw.sm(40) },
  }),
});
export const titleLine = style({ display: "block", whiteSpace: "nowrap" });

export const tagline = style({
  writingMode: "vertical-lr",
  color: vars.color.mutedViolet,
  position: "absolute",
  left: 0,
  right: 0,
  ...adaptive({
    desktop: { fontSize: "28px", bottom: "24px" },
    belowDesktop: { fontSize: dvw.desktop(28), bottom: dvw.desktop(24) },
    tablet: { fontSize: dvw.md(17), bottom: dvw.md(20) },
    sm: {
      fontSize: dvw.sm(8),
      top: dvw.sm(8),
      bottom: dvw.sm(8),
      right: "auto",
      lineHeight: 1.05,
    },
  }),
});

export const description = style({
  position: "absolute",
  textAlign: "right",
  color: vars.color.mutedViolet,
  lineHeight: "1.1em",
  ...adaptive({
    desktop: { fontSize: "20px", left: "150px", right: "46px", top: "4px" },
    belowDesktop: {
      fontSize: dvw.desktop(20),
      left: dvw.desktop(150),
      right: dvw.desktop(46),
      top: dvw.desktop(4),
    },
    tablet: {
      fontSize: dvw.md(14),
      left: dvw.md(80),
      right: dvw.md(24),
      top: dvw.md(8),
    },
    sm: {
      fontSize: dvw.sm(10),
      left: dvw.sm(40),
      right: dvw.sm(14),
      top: dvw.sm(10),
    },
  }),
});

export const waves = style({
  width: "100%",
  height: "100%",
  display: "block",
  pointerEvents: "none",
  ...adaptive({
    desktop: { marginTop: "60px" },
    belowDesktop: { marginTop: dvw.desktop(60) },
    tablet: { marginTop: dvw.md(45) },
    sm: { marginTop: dvw.sm(28) },
  }),
});

export const waveLine = style({
  fill: "none",
  stroke: vars.color.waveBlue,
  strokeWidth: 1.5,
  strokeLinecap: "round",
  vectorEffect: "non-scaling-stroke",
});
