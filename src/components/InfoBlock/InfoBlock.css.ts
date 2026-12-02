import { vars } from "../../styles/styles.css";
import { adaptive } from "@/shared/styles/adaptive";
import { style } from "@vanilla-extract/css";
import { dvw } from "@/shared/styles/css";

export const section = style({
  margin: "0 auto",
  color: vars.color.text,
  ...adaptive({
    desktop: { maxWidth: "1400px", padding: "140px 72px 0" },
    belowDesktop: {
      maxWidth: dvw.desktop(1400),
      padding: `${dvw.desktop(140)} ${dvw.desktop(72)} 0`,
    },
    tablet: {
      maxWidth: "100%",
      padding: `${dvw.md(64)} ${dvw.md(40)} ${dvw.md(46.08)}`,
    },
    sm: { maxWidth: "100%", padding: `${dvw.sm(64)} ${dvw.sm(20)} 0` },
  }),
});

export const label = style({
  display: "block",
  color: vars.color.muted,
  width: "fit-content",
  maxWidth: "61%",
  fontFamily: '"Syne Mono", monospace',
  lineHeight: 1.2,
  letterSpacing: "0.06em",
  transform: "rotate(1deg)",
  transformOrigin: "left center",
  ...adaptive({
    desktop: { marginLeft: "39%", marginBottom: "-5px", fontSize: "18px" },
    belowDesktop: {
      marginLeft: "39%",
      marginBottom: dvw.desktop(-5),
      fontSize: dvw.desktop(18),
    },
    tablet: {
      marginLeft: "30%",
      maxWidth: "70%",
      marginBottom: dvw.md(4),
      fontSize: dvw.md(15),
    },
    sm: {
      marginLeft: "15%",
      maxWidth: "85%",
      marginBottom: dvw.sm(8),
      fontSize: dvw.sm(12),
    },
  }),
});

export const title = style({
  margin: 0,
  fontFamily: '"Manrope", sans-serif',
  lineHeight: 1.05,
  letterSpacing: "-0.05em",
  ...adaptive({
    desktop: { maxWidth: "800px", marginBottom: "20px", fontSize: "68px" },
    belowDesktop: {
      maxWidth: dvw.desktop(800),
      marginBottom: dvw.desktop(20),
      fontSize: dvw.desktop(68),
    },
    tablet: {
      maxWidth: "100%",
      marginBottom: dvw.md(20),
      fontSize: dvw.md(40),
    },
    sm: {
      maxWidth: "100%",
      marginBottom: dvw.sm(20),
      fontSize: dvw.sm(38),
    },
  }),
});

export const accent = style({ color: vars.color.mutedViolet });

export const text = style({
  margin: 0,
  color: vars.color.muted,
  lineHeight: 1.6,
  ...adaptive({
    desktop: { maxWidth: "680px", fontSize: "22px" },
    belowDesktop: {
      maxWidth: dvw.desktop(680),
      fontSize: dvw.desktop(22),
    },
    tablet: { maxWidth: "80dvw", fontSize: dvw.md(16) },
    sm: { maxWidth: "100%", fontSize: dvw.sm(16) },
  }),
});
