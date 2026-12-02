import { adaptive } from "@/shared/styles/adaptive";
import { globalStyle, style } from "@vanilla-extract/css";
import { dvw } from "@/shared/styles/css";
import { vars } from "../../styles/styles.css";

export const finalSection = style({
  position: "relative",
  overflow: "visible",
  display: "flex",
  alignItems: "flex-end",

  ...adaptive({
    desktop: { padding: "0 80px 30px" },
    belowDesktop: { padding: `0 ${dvw.desktop(80)} ${dvw.desktop(30)}` },
    tablet: { padding: `0 ${dvw.md(40)} ${dvw.md(30)}` },
    sm: { padding: `0 0 ${dvw.sm(72)}`, overflow: "visible" },
  }),
});

export const finalContactsBar = style({
  width: "100%",

  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  flexWrap: "wrap",
  ...adaptive({
    desktop: { gap: "20px", padding: "14px 80px" },
    belowDesktop: {
      gap: dvw.desktop(20),
      padding: `${dvw.desktop(14)} ${dvw.desktop(80)}`,
    },
    tablet: { gap: dvw.md(16), padding: `${dvw.md(14)} 0` },
    sm: {
      gap: dvw.sm(14),
      padding: `${dvw.sm(12)} 0`,
      justifyContent: "flex-start",
    },
  }),
});

globalStyle(`${finalContactsBar} span`, {
  color: vars.color.muted,
  fontSize: "12px",
  fontWeight: 800,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
});

globalStyle(`${finalContactsBar} a`, {
  background: vars.color.violet,
  color: "#fff",
  textDecoration: "none",
  fontWeight: 800,
  fontFamily: "Manrope !important",
  overflowWrap: "anywhere",
  maxWidth: "100%",
  transform: "rotate(-1deg)",
  transition:
    "transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease",
  ...adaptive({
    desktop: {
      padding: "10px 15px",
      fontSize: "70px",
      boxShadow: `6px 6px 0 ${vars.color.peach}`,
    },
    belowDesktop: {
      padding: `${dvw.desktop(10)} ${dvw.desktop(15)}`,
      fontSize: dvw.desktop(70),
      boxShadow: `${dvw.desktop(6)} ${dvw.desktop(6)} 0 ${vars.color.peach}`,
    },
    tablet: {
      padding: `${dvw.md(8)} ${dvw.md(12)}`,
      fontSize: dvw.md(36),
      boxShadow: `${dvw.md(5)} ${dvw.md(5)} 0 ${vars.color.peach}`,
    },
    sm: {
      padding: `${dvw.sm(8)} ${dvw.sm(10)}`,
      fontSize: dvw.sm(26),
      lineHeight: 1.1,
      boxShadow: `${dvw.sm(4)} ${dvw.sm(4)} 0 ${vars.color.peach}`,
    },
  }),
});

export const emailLink = style({});

globalStyle(`${finalContactsBar} a${emailLink}`, {
  whiteSpace: "nowrap",
  overflowWrap: "normal",
  ...adaptive({
    sm: {
      fontSize: dvw.sm(25),
      padding: `${dvw.sm(10)} ${dvw.sm(12)}`,
    },
  }),
});

globalStyle(`${finalContactsBar} > a:nth-child(2)`, {
  background: vars.color.lavender,
  color: vars.color.darkViolet,
  transform: "rotate(1.5deg)",
  ...adaptive({
    desktop: { boxShadow: `6px 6px 0 ${vars.color.violet}` },
    belowDesktop: {
      boxShadow: `${dvw.desktop(6)} ${dvw.desktop(6)} 0 ${vars.color.violet}`,
    },
    tablet: { boxShadow: `${dvw.md(5)} ${dvw.md(5)} 0 ${vars.color.violet}` },
    sm: {
      fontSize: dvw.sm(32),
      boxShadow: `${dvw.sm(4)} ${dvw.sm(4)} 0 ${vars.color.violet}`,
    },
  }),
});

export const githubGroup = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  flexWrap: "wrap",
  maxWidth: "100%",
  ...adaptive({
    desktop: { gap: "28px" },
    belowDesktop: { gap: dvw.desktop(28) },
    tablet: { gap: dvw.md(14) },
    sm: { gap: dvw.sm(10), justifyContent: "flex-start" },
  }),
});

export const linkedinLink = style({});

globalStyle(`${finalContactsBar} a${linkedinLink}`, {
  background: "#e8e4fa",
  color: vars.color.darkViolet,
  transform: "rotate(-1deg)",
  ...adaptive({
    desktop: { boxShadow: `6px 6px 0 ${vars.color.violet}` },
    belowDesktop: {
      boxShadow: `${dvw.desktop(6)} ${dvw.desktop(6)} 0 ${vars.color.violet}`,
    },
    tablet: { boxShadow: `${dvw.md(5)} ${dvw.md(5)} 0 ${vars.color.violet}` },
    sm: {
      fontSize: dvw.sm(32),
      boxShadow: `${dvw.sm(4)} ${dvw.sm(4)} 0 ${vars.color.violet}`,
    },
  }),
});

export const githubNote = style({
  display: "flex",
  alignItems: "center",
  color: vars.color.mutedViolet,
  maxWidth: "100%",
  ...adaptive({
    desktop: { gap: "8px" },
    belowDesktop: { gap: dvw.desktop(8) },
    tablet: { gap: dvw.md(8) },
    sm: { gap: dvw.sm(6) },
  }),
});

globalStyle(`${finalContactsBar} ${githubNote} span`, {
  fontFamily: '"Syne Mono", monospace',
  fontWeight: 400,
  lineHeight: 1.25,
  letterSpacing: 0,
  textTransform: "none",
  ...adaptive({
    desktop: { maxWidth: "140px", fontSize: "18px" },
    belowDesktop: { maxWidth: dvw.desktop(140), fontSize: dvw.desktop(18) },
    tablet: { maxWidth: dvw.md(110), fontSize: dvw.md(14) },
    sm: { maxWidth: dvw.sm(110), fontSize: dvw.sm(13) },
  }),
});

globalStyle(`${githubNote} svg`, {
  flexShrink: 0,
  ...adaptive({
    desktop: { width: "64px" },
    belowDesktop: { width: dvw.desktop(64) },
    tablet: { width: dvw.md(40) },
    sm: { width: dvw.sm(32) },
  }),
});

export const githubLink = style({});

globalStyle(`${finalContactsBar} a${githubLink}`, {
  background: vars.color.peach,
  color: vars.color.darkViolet,
  transform: "rotate(-1.5deg)",
  ...adaptive({
    desktop: { boxShadow: `6px 6px 0 ${vars.color.lavender}` },
    belowDesktop: {
      boxShadow: `${dvw.desktop(6)} ${dvw.desktop(6)} 0 ${vars.color.lavender}`,
    },
    tablet: { boxShadow: `${dvw.md(5)} ${dvw.md(5)} 0 ${vars.color.lavender}` },
    sm: {
      fontSize: dvw.sm(32),
      boxShadow: `${dvw.sm(4)} ${dvw.sm(4)} 0 ${vars.color.lavender}`,
    },
  }),
});

globalStyle(`${finalContactsBar} a:hover`, {
  ...adaptive({
    desktop: {
      transform: "translateY(-4px) rotate(0deg)",
      boxShadow: `8px 10px 0 ${vars.color.peach}`,
    },
    belowDesktop: {
      transform: `translateY(${dvw.desktop(-4)}) rotate(0deg)`,
      boxShadow: `${dvw.desktop(8)} ${dvw.desktop(10)} 0 ${vars.color.peach}`,
    },
    tablet: {
      transform: `translateY(${dvw.md(-3)}) rotate(0deg)`,
      boxShadow: `${dvw.md(6)} ${dvw.md(8)} 0 ${vars.color.peach}`,
    },
    sm: {
      transform: `translateY(${dvw.sm(-2)}) rotate(0deg)`,
      boxShadow: `${dvw.sm(4)} ${dvw.sm(6)} 0 ${vars.color.peach}`,
    },
  }),
});

globalStyle(`${finalContactsBar} > a:nth-child(2):hover`, {
  ...adaptive({
    desktop: { boxShadow: `8px 10px 0 ${vars.color.violet}` },
    belowDesktop: {
      boxShadow: `${dvw.desktop(8)} ${dvw.desktop(10)} 0 ${vars.color.violet}`,
    },
    tablet: { boxShadow: `${dvw.md(6)} ${dvw.md(8)} 0 ${vars.color.violet}` },
    sm: { boxShadow: `${dvw.sm(4)} ${dvw.sm(6)} 0 ${vars.color.violet}` },
  }),
});

globalStyle(`${finalContactsBar} a${githubLink}:hover`, {
  ...adaptive({
    desktop: { boxShadow: `8px 10px 0 ${vars.color.lavender}` },
    belowDesktop: {
      boxShadow: `${dvw.desktop(8)} ${dvw.desktop(10)} 0 ${vars.color.lavender}`,
    },
    tablet: { boxShadow: `${dvw.md(6)} ${dvw.md(8)} 0 ${vars.color.lavender}` },
    sm: { boxShadow: `${dvw.sm(4)} ${dvw.sm(6)} 0 ${vars.color.lavender}` },
  }),
});

globalStyle(`${finalContactsBar} a:focus-visible`, {
  outlineStyle: "solid",
  outlineColor: "#493b82",
  ...adaptive({
    desktop: { outlineWidth: "3px", outlineOffset: "3px" },
    belowDesktop: {
      outlineWidth: dvw.desktop(3),
      outlineOffset: dvw.desktop(3),
    },
    tablet: { outlineWidth: dvw.md(3), outlineOffset: dvw.md(3) },
    sm: { outlineWidth: dvw.sm(3), outlineOffset: dvw.sm(3) },
  }),
});

export const finalFrontend = style({
  position: "absolute",
  left: "50%",
  bottom: "150px",
  zIndex: 0,

  transform: "translateX(-50%)",

  fontWeight: 900,
  lineHeight: 0.8,
  letterSpacing: "-0.1em",

  color: "rgba(111, 98, 88, 0.36)",
  filter: "blur(0.5px)",

  whiteSpace: "nowrap",
  pointerEvents: "none",
  ...adaptive({
    desktop: { fontSize: "340px" },
    belowDesktop: { fontSize: dvw.desktop(340) },
    tablet: { fontSize: dvw.md(169) },
    sm: { fontSize: dvw.sm(110) },
  }),
});

export const finalName = style({
  position: "relative",
  zIndex: 2,

  width: "100%",
  display: "flex",
  flexDirection: "column",

  lineHeight: 0.78,
});

export const finalFirstName = style({
  display: "block",

  fontWeight: 900,
  letterSpacing: "-0.09em",

  color: "#2e2a27",
  textShadow: "0 18px 55px rgba(43,38,35,0.08)",
  ...adaptive({
    desktop: { fontSize: "220px" },
    belowDesktop: { fontSize: dvw.desktop(220) },
    tablet: { fontSize: dvw.md(131) },
    sm: { fontSize: dvw.sm(78) },
  }),
});

export const finalLastName = style({
  display: "block",
  alignSelf: "flex-end",

  fontWeight: 900,
  letterSpacing: "-0.09em",

  color: "#6f6258",
  textShadow: "0 18px 55px rgba(43,38,35,0.08)",
  ...adaptive({
    desktop: { fontSize: "250px" },
    belowDesktop: { fontSize: dvw.desktop(250) },
    tablet: { fontSize: dvw.md(138) },
    sm: { fontSize: dvw.sm(86) },
  }),
});

export const text = style({
  maxWidth: "800px",
  margin: "100px 0 200px",
  padding: "20px 0 70px 70px",

  color: vars.color.text,
  fontSize: "18px",
  lineHeight: 1.7,
});

export const sectionHead = style({
  position: "relative",
  zIndex: 2,

  padding: "0 5vw",
});

export const sectionLabel = style({
  display: "inline-flex",

  padding: "8px 16px",

  background: "rgba(255,255,255,0.55)",

  color: vars.color.muted,

  fontSize: "14px",
  fontWeight: 700,
});

export const sectionTitle = style({
  margin: 0,
  color: vars.color.text,
  fontFamily: "Manrope  !important",
  lineHeight: 0.92,
  letterSpacing: "-0.06em",
  ...adaptive({
    desktop: { marginTop: "32px", marginBottom: "20px", fontSize: "100px" },
    belowDesktop: {
      marginTop: dvw.desktop(32),
      marginBottom: dvw.desktop(20),
      fontSize: dvw.desktop(100),
    },
    tablet: {
      marginTop: dvw.md(32),
      marginBottom: dvw.md(20),
      fontSize: dvw.md(56),
    },
    sm: {
      marginTop: dvw.sm(24),
      marginBottom: dvw.sm(16),
      fontSize: dvw.sm(38),
      lineHeight: 1.02,
    },
  }),
});

export const sectionText = style({
  margin: 0,

  color: vars.color.muted,

  lineHeight: 1.8,
  ...adaptive({
    desktop: { maxWidth: "560px", whiteSpace: "nowrap", fontSize: "20px" },
    belowDesktop: {
      maxWidth: dvw.desktop(560),
      whiteSpace: "nowrap",
      fontSize: dvw.desktop(20),
    },
    tablet: { maxWidth: "100%", whiteSpace: "normal", fontSize: dvw.md(16) },
    sm: { fontSize: dvw.sm(16), lineHeight: 1.6 },
  }),
});

export const experienceSection = style({
  padding: "110px 0",

  borderTop: `1px solid ${vars.color.border}`,
});

export const experienceList = style({
  display: "grid",
  gap: "18px",

  marginTop: "48px",
});

export const experienceItem = style({
  display: "grid",
  gridTemplateColumns: "120px 1fr",
  gap: "28px",

  padding: "28px",

  background: "rgba(255,255,255,0.42)",
  border: "1px solid rgba(255,255,255,0.68)",
  boxShadow: "0 22px 70px rgba(43,38,35,0.06)",

  ...adaptive({
    "(max-width: 680px)": {
      gridTemplateColumns: "1fr",
      gap: "12px",
    },
  }),
});

globalStyle(`${experienceItem} > span`, {
  color: vars.color.accent,

  fontSize: "14px",
  fontWeight: 800,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
});

globalStyle(`${experienceItem} h3`, {
  margin: 0,

  color: vars.color.text,

  fontSize: "26px",
  lineHeight: 1.1,
});

globalStyle(`${experienceItem} p`, {
  margin: "12px 0 0",

  color: vars.color.muted,

  fontSize: "16px",
  lineHeight: 1.7,
});

export const contactsSectionContainer = style({
  width: "100%",
  paddingBottom: "3dvh",
  overflow: "hidden",
  ...adaptive({
    belowDesktop: {
      paddingBottom: "12dvh",
    },
  }),
});

export const contactsSection = style({
  margin: "0 auto",
  ...adaptive({
    desktop: {
      maxWidth: "1400px",
      borderTop: `1px solid ${vars.color.border}`,
      minHeight: "67dvh",
    },
    belowDesktop: {
      maxWidth: dvw.desktop(1400),
      borderTop: `${dvw.desktop(1)} solid ${vars.color.border}`,
    },
    tablet: {
      maxWidth: "100%",
      padding: `0 ${dvw.md(40)}`,
      borderTop: `${dvw.md(1)} solid ${vars.color.border}`,
    },
    sm: {
      padding: `0 ${dvw.sm(20)}`,
      borderTop: `${dvw.sm(1)} solid ${vars.color.border}`,
    },
  }),
});

export const contactsLinks = style({
  display: "flex",
  flexWrap: "wrap",
  ...adaptive({
    desktop: { gap: "14px", marginTop: "34px" },
    belowDesktop: { gap: dvw.desktop(14), marginTop: dvw.desktop(34) },
    tablet: { gap: dvw.md(14), marginTop: dvw.md(28) },
    sm: { gap: dvw.sm(12), marginTop: dvw.sm(24) },
  }),
});

globalStyle(`${contactsLinks} a`, {
  padding: "14px 18px",

  background: vars.color.text,
  color: vars.color.white,

  textDecoration: "none",

  fontSize: "14px",
  fontWeight: 800,
});

export const floatingContact = style({
  position: "fixed",
  top: 0,
  left: 0,
  zIndex: 1,
  pointerEvents: "auto",
});

export const mobileFloatingContact = style({
  position: "fixed",
  left: "50%",
  bottom: 20,
  zIndex: 20,
  transform: "translateX(-50%)",
  pointerEvents: "auto",
});
