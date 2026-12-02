import { adaptive } from "@/shared/styles/adaptive";
import { globalStyle, style } from "@vanilla-extract/css";
import { dvw } from "@/shared/styles/css";
import { vars } from "../../styles/styles.css";

export const experienceSection = style({
  position: "relative",
  margin: "0 auto",
  overflow: "visible",
  ...adaptive({
    desktop: {
      maxWidth: "1400px",
      marginTop: "-80px",
      padding: "40px 72px 160px",
    },
    belowDesktop: {
      maxWidth: dvw.desktop(1400),
      marginTop: dvw.desktop(-80),
      padding: `${dvw.desktop(40)} ${dvw.desktop(72)} ${dvw.desktop(160)}`,
    },
    tablet: {
      maxWidth: "100%",
      marginTop: dvw.md(-50),
      padding: `${dvw.md(32)} ${dvw.md(40)} ${dvw.md(100)}`,
    },
    sm: { marginTop: 0, padding: `${dvw.sm(64)} ${dvw.sm(16)} ${dvw.sm(80)}` },
  }),
});

export const sectionHead = style({
  position: "relative",
  zIndex: 4,
});

export const sectionTitle = style({
  marginTop: "28px",
  marginBottom: "20px",

  color: vars.color.text,

  lineHeight: 0.88,
  letterSpacing: "-0.07em",
  textShadow: "2px 0 #262836",
  ...adaptive({
    desktop: { fontSize: "100px" },
    belowDesktop: { fontSize: dvw.desktop(100) },
    tablet: { fontSize: dvw.md(72) },
    sm: { fontSize: dvw.sm(54) },
  }),
});

export const sectionText = style({
  maxWidth: "680px",
  margin: 0,

  color: vars.color.muted,

  fontSize: "18px",
  lineHeight: 1.55,
});

export const journeyBackground = style({
  position: "sticky",
  top: "12dvh",
  zIndex: 0,
  color: "rgba(38, 40, 54, 0.06)",
  fontFamily: "'Syne Tactile', system-ui",
  fontWeight: 900,
  lineHeight: 1,
  letterSpacing: "-0.08em",
  textAlign: "right",
  whiteSpace: "nowrap",
  pointerEvents: "none",
  ...adaptive({
    desktop: { fontSize: "230px", height: "230px", marginBottom: "-230px" },
    belowDesktop: {
      fontSize: dvw.desktop(230),
      height: dvw.desktop(230),
      marginBottom: dvw.desktop(-230),
    },
    tablet: {
      fontSize: dvw.md(120),
      height: dvw.md(120),
      marginBottom: dvw.md(-120),
    },
    sm: { fontSize: dvw.sm(82), height: dvw.sm(82), marginBottom: dvw.sm(-82) },
    "(prefers-reduced-motion: reduce)": { position: "relative", top: 0 },
  }),
});

export const experienceList = style({
  position: "relative",
  zIndex: 3,

  display: "grid",
  gap: "0",

  ...adaptive({
    desktop: {
      maxWidth: "850px",
      margin: "84px 64px 0",
      paddingBottom: "40px",
    },
    belowDesktop: {
      maxWidth: dvw.desktop(850),
      margin: `${dvw.desktop(84)} ${dvw.desktop(64)} 0`,
      paddingBottom: dvw.desktop(40),
    },
    tablet: {
      maxWidth: "100%",
      margin: `${dvw.md(64)} ${dvw.md(20)} 0`,
      paddingBottom: dvw.md(32),
    },
    sm: { margin: `${dvw.sm(48)} 0 0`, paddingBottom: dvw.sm(24) },
  }),
});

export const experienceItem = style({
  position: "relative",
  background: vars.color.bgSoft,
  borderStyle: "solid",
  borderColor: "rgba(43, 38, 35, 0.45)",
  "::before": {
    content: '""',
    position: "absolute",
    inset: 0,
    background: `url('@/assets/images/texture-2.jpg') no-repeat center / cover`,
    opacity: 0.024,
    pointerEvents: "none",
  },

  transformOrigin: "50% 50%",
  willChange: "transform",
  ...adaptive({
    desktop: {
      padding: "32px",
      borderWidth: "1px",
      boxShadow: "10px 12px 0 rgba(111, 98, 88, 0.09)",
    },
    belowDesktop: {
      padding: dvw.desktop(32),
      borderWidth: dvw.desktop(1),
      boxShadow: `${dvw.desktop(10)} ${dvw.desktop(12)} 0 rgba(111, 98, 88, 0.09)`,
    },
    tablet: {
      padding: dvw.md(24),
      borderWidth: dvw.md(1),
      boxShadow: `${dvw.md(8)} ${dvw.md(10)} 0 rgba(111, 98, 88, 0.09)`,
    },
    sm: {
      padding: dvw.sm(20),
      borderWidth: dvw.sm(1),
      boxShadow: `${dvw.sm(6)} ${dvw.sm(8)} 0 rgba(111, 98, 88, 0.09)`,
    },
  }),
});

export const experienceCard = style({
  position: "relative",
});

globalStyle(`${experienceList} ${experienceCard}:not(:first-child)`, {
  ...adaptive({
    desktop: { marginTop: "58px" },
    belowDesktop: { marginTop: dvw.desktop(58) },
    tablet: { marginTop: dvw.md(58) },
    sm: { marginTop: dvw.sm(40) },
  }),
});

globalStyle(`${experienceList} ${experienceCard}:nth-child(2)`, {
  ...adaptive({
    desktop: { marginTop: "160px" },
    belowDesktop: { marginTop: dvw.desktop(160) },
    tablet: { marginTop: dvw.md(160) },
    sm: { marginTop: dvw.sm(48) },
  }),
});

globalStyle(`${experienceList} ${experienceCard}:nth-child(3)`, {
  ...adaptive({
    desktop: { marginTop: "110px" },
    belowDesktop: { marginTop: dvw.desktop(110) },
    tablet: { marginTop: dvw.md(110) },
    sm: { marginTop: dvw.sm(44) },
  }),
});

globalStyle(
  `${experienceList} ${experienceCard}:nth-child(odd) ${experienceItem}`,
  {
    width: "94%",
  },
);

globalStyle(
  `${experienceList} ${experienceCard}:nth-child(even) ${experienceItem}`,
  {
    width: "94%",
    marginLeft: "6%",
  },
);

export const experienceItemMeta = style({
  color: vars.color.mutedViolet,
  fontFamily: '"Manrope", sans-serif',
  fontWeight: 700,
  letterSpacing: "0.08em",
  ...adaptive({
    desktop: { fontSize: "12px" },
    belowDesktop: { fontSize: dvw.desktop(12) },
    tablet: { fontSize: dvw.md(12) },
    sm: { fontSize: dvw.sm(11) },
  }),
});

export const experienceItemHeading = style({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "baseline",
  ...adaptive({
    desktop: { gap: "8px 20px", marginTop: "18px" },
    belowDesktop: {
      gap: `${dvw.desktop(8)} ${dvw.desktop(20)}`,
      marginTop: dvw.desktop(18),
    },
    tablet: { gap: `${dvw.md(8)} ${dvw.md(16)}`, marginTop: dvw.md(16) },
    sm: { gap: `${dvw.sm(6)} ${dvw.sm(12)}`, marginTop: dvw.sm(14) },
  }),
});

export const experienceItemYear = style({
  color: vars.color.muted,
  fontFamily: '"Syne Tactile", system-ui !important',
  fontWeight: 900,
  letterSpacing: "-0.03em",
  lineHeight: 1.2,
  overflowWrap: "anywhere",
  ...adaptive({
    desktop: { fontSize: "18px" },
    belowDesktop: { fontSize: dvw.desktop(18) },
    tablet: { fontSize: dvw.md(16) },
    sm: { fontSize: dvw.sm(14) },
  }),
});

export const experienceItemTitle = style({
  margin: 0,
  color: vars.color.text,

  fontFamily: '"Manrope", sans-serif',
  fontWeight: 800,

  lineHeight: 1,
  letterSpacing: "-0.05em",
  overflowWrap: "anywhere",
  ...adaptive({
    desktop: { maxWidth: "720px", fontSize: "46px" },
    belowDesktop: { maxWidth: dvw.desktop(720), fontSize: dvw.desktop(46) },
    tablet: { maxWidth: "100%", fontSize: dvw.md(38) },
    sm: { fontSize: dvw.sm(30) },
  }),
});

export const experienceItemText = style({
  margin: 0,
  color: vars.color.text,

  lineHeight: 1.6,
  ...adaptive({
    desktop: { maxWidth: "620px", marginTop: "18px", fontSize: "17px" },
    belowDesktop: {
      maxWidth: dvw.desktop(620),
      marginTop: dvw.desktop(18),
      fontSize: dvw.desktop(17),
    },
    tablet: { maxWidth: "100%", marginTop: dvw.md(16), fontSize: dvw.md(16) },
    sm: { marginTop: dvw.sm(14), fontSize: dvw.sm(15) },
  }),
});

export const experienceItemHighlight = style({
  color: "#5b4d77",
  fontWeight: 700,
});

globalStyle(`${experienceList} ${experienceCard}:nth-child(1)`, {
  zIndex: "4",
});

globalStyle(`${experienceList} ${experienceCard}:nth-child(2)`, {
  zIndex: "3",
});

globalStyle(`${experienceList} ${experienceCard}:nth-child(3)`, {
  zIndex: "2",
});

globalStyle(`${experienceList} ${experienceCard}:nth-child(4)`, {
  zIndex: "1",
});
