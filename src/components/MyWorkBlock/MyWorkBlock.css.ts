import { adaptive } from "@/shared/styles/adaptive";
import { globalStyle, style } from "@vanilla-extract/css";
import { dvw } from "@/shared/styles/css";
import { vars } from "../../styles/styles.css";

export const title = style({
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "flex-end",

  fontFamily: "Syne Tactile !important",
  lineHeight: 0.92,

  color: vars.color.text,
  textTransform: "uppercase",
  textAlign: "right",
  ...adaptive({
    desktop: {
      margin: "28px 0 18px",
      fontSize: "82px",
      letterSpacing: "3.4px",
    },
    belowDesktop: {
      margin: `${dvw.desktop(28)} 0 ${dvw.desktop(18)}`,
      fontSize: dvw.desktop(82),
      letterSpacing: dvw.desktop(3.4),
    },
    tablet: {
      margin: `${dvw.md(20)} 0 ${dvw.md(14)}`,
      fontSize: dvw.md(46),
      letterSpacing: dvw.md(1),
    },
    sm: {
      width: "100%",
      margin: `${dvw.sm(16)} 0 ${dvw.sm(12)}`,
      fontSize: dvw.sm(36),
      letterSpacing: dvw.sm(0.5),
    },
  }),
});

export const titleFront = style({
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "flex-end",

  fontFamily: "Syne Tactile !important",
  lineHeight: 0.92,

  color: vars.color.text,
  textTransform: "uppercase",
  textAlign: "right",
  ...adaptive({
    desktop: { fontSize: "80px" },
    belowDesktop: { fontSize: dvw.desktop(80) },
    tablet: { fontSize: dvw.md(46) },
    sm: { fontSize: dvw.sm(36) },
  }),
});

export const titleBack = style({
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "flex-end",
  position: "absolute",

  fontFamily: "Syne Tactile !important",
  lineHeight: 0.92,

  color: "#5761a6",
  textTransform: "uppercase",
  textAlign: "right",
  ...adaptive({
    desktop: {
      right: "-4px",
      top: "-3px",
      textShadow: `1px 0 ${vars.color.waveBlue}`,
    },
    belowDesktop: {
      right: dvw.desktop(-4),
      top: dvw.desktop(-3),
      textShadow: `${dvw.desktop(1)} 0 ${vars.color.waveBlue}`,
    },
    tablet: {
      right: dvw.md(-3),
      top: dvw.md(-2),
      textShadow: `${dvw.md(1)} 0 ${vars.color.waveBlue}`,
    },
    sm: {
      width: "100%",
      right: dvw.sm(-2),
      top: dvw.sm(-2),
      textShadow: `${dvw.sm(1)} 0 ${vars.color.waveBlue}`,
    },
  }),
});

export const titleContainer = style({
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "flex-end",

  position: "relative",
  zIndex: 3,
  ...adaptive({
    desktop: { margin: "28px 0 18px" },
    belowDesktop: { margin: `${dvw.desktop(28)} 0 ${dvw.desktop(18)}` },
    tablet: { margin: `${dvw.md(20)} 0 ${dvw.md(14)}` },
    sm: { margin: `${dvw.sm(16)} 0 ${dvw.sm(12)}` },
  }),
});

export const letter = style({
  display: "inline-flex",
  transition: "transform 0.35s ease",
  willChange: "transform",
});

export const mobileTitleBreak = style({
  display: "none",
  ...adaptive({
    sm: { display: "block", flexBasis: "100%", height: 0, order: 1 },
  }),
});

globalStyle(`${title} ${letter}:nth-child(n + 12)`, {
  ...adaptive({ sm: { order: 2 } }),
});

const offsetLetter = (index: number, offset: number, rotation = 0) => {
  const transform = (distance: string) =>
    `rotate(${rotation}deg) translateY(${distance})`;
  globalStyle(`${titleBack} ${letter}:nth-child(${index})`, {
    ...adaptive({
      desktop: { transform: transform(`${offset}px`) },
      belowDesktop: { transform: transform(dvw.desktop(offset)) },
      tablet: { transform: transform(dvw.md(offset)) },
      sm: { transform: transform(dvw.sm(offset)) },
    }),
  });
};

offsetLetter(1, -6, -8);
offsetLetter(2, 5, 7);

globalStyle(`${titleBack}  ${letter}:nth-child(4)`, {
  transform: "rotate(-5deg)",
});

offsetLetter(5, 4);

globalStyle(`${titleBack}  ${letter}:nth-child(6)`, {
  transform: "rotate(6deg)",
});

offsetLetter(7, -3, -4);

globalStyle(`${titleBack}  ${letter}:nth-child(9)`, {
  transform: "rotate(-12deg)",
});

offsetLetter(10, 3, 10);

globalStyle(`${titleBack}  ${letter}:nth-child(12)`, {
  transform: "rotate(-5deg)",
});

offsetLetter(13, 5);

globalStyle(`${titleBack}  ${letter}:nth-child(14)`, {
  transform: "rotate(4deg)",
});

globalStyle(`${titleBack}  ${letter}:nth-child(15)`, {
  transform: "rotate(-6deg)",
});

offsetLetter(16, -4);

globalStyle(`${titleBack}  ${letter}:nth-child(17)`, {
  transform: "rotate(5deg)",
});

offsetLetter(18, 3);

globalStyle(`${titleBack}  ${letter}:nth-child(19)`, {
  transform: "rotate(-7deg)",
});

globalStyle(`${titleBack} ${title} span`, {
  scrollBehavior: "smooth",
  display: "inline-block",
});

export const workSection = style({
  position: "relative",

  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  zIndex: 13,
  ...adaptive({
    desktop: { marginTop: "-70px", padding: "60px 80px 80px" },
    belowDesktop: {
      marginTop: dvw.desktop(-70),
      padding: `${dvw.desktop(60)} ${dvw.desktop(80)} ${dvw.desktop(80)}`,
    },
    tablet: {
      marginTop: dvw.md(-50),
      padding: `${dvw.md(48)} ${dvw.md(40)} ${dvw.md(64)}`,
    },
    sm: {
      marginTop: dvw.sm(-35),
      minHeight: dvw.sm(220),
      padding: `${dvw.sm(36)} ${dvw.sm(20)} ${dvw.sm(54)} ${dvw.sm(65)}`,
    },
  }),

  overflow: "hidden",
});

export const cursor = style({
  position: "absolute",

  color: "#444",
  pointerEvents: "none",
  zIndex: 4,

  willChange: "transform",
  ...adaptive({
    desktop: { width: "44px", height: "44px" },
    belowDesktop: { width: dvw.desktop(44), height: dvw.desktop(44) },
    tablet: { width: dvw.md(28), height: dvw.md(28) },
    sm: { width: dvw.sm(18), height: dvw.sm(18) },
  }),
});

export const cursorOne = style({
  right: "76%",
  ...adaptive({
    desktop: { top: "-20px" },
    belowDesktop: { top: dvw.desktop(-20) },
    tablet: { top: dvw.md(-15) },
    sm: { top: dvw.sm(-10) },
  }),
});

export const cursorTwo = style({
  right: "10%",
  ...adaptive({
    desktop: { top: "-6px" },
    belowDesktop: { top: dvw.desktop(-6) },
    tablet: { top: dvw.md(-5) },
    sm: { top: dvw.sm(-4) },
  }),
});

export const cursorThree = style({
  right: "48%",
  ...adaptive({
    desktop: { bottom: "-50px" },
    belowDesktop: { bottom: dvw.desktop(-50) },
    tablet: { bottom: dvw.md(-32) },
    sm: { bottom: dvw.sm(-20) },
  }),
});

export const cursorFour = style({
  right: "44%",
  ...adaptive({
    desktop: { bottom: "-14px" },
    belowDesktop: { bottom: dvw.desktop(-14) },
    tablet: { bottom: dvw.md(-10) },
    sm: { bottom: dvw.sm(-8) },
  }),
});

export const text = style({
  marginTop: "20px",
  marginLeft: "auto",
  fontSize: "23px",
  lineHeight: "1.35em",
  textAlign: "end",
  letterSpacing: "1px",
  transform: "rotate(-1deg)",
});

export const sideNote = style({
  writingMode: "vertical-lr",
  color: "#301414",
  position: "absolute",
  left: "0",
  right: "0",
  ...adaptive({
    desktop: { fontSize: "32px", bottom: "24px" },
    belowDesktop: { fontSize: dvw.desktop(32), bottom: dvw.desktop(24) },
    tablet: { fontSize: dvw.md(21), bottom: dvw.md(20), left: dvw.md(8) },
    sm: {
      position: "absolute",
      left: dvw.sm(14),
      right: "auto",
      top: dvw.sm(20),
      bottom: "auto",
      writingMode: "vertical-lr",
      fontSize: dvw.sm(15),
      lineHeight: 1.1,
    },
  }),
});
