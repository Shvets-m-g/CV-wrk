import { adaptive } from "@/shared/styles/adaptive";
import { createTheme, globalStyle, style } from "@vanilla-extract/css";
import { dvw } from "@/shared/styles/css";

const colors = {
  bgSoft: "#f4efeb",
  bg: "#f5f1ed",
  bgDark: "#ebe5df",
  text: "#2b2623",
  muted: "#7a7168",
  accent: "#8e8172",
  white: "#ffffff",
  border: "rgba(255,255,255,0.4)",
  violet: "#6454a4",
  lavender: "#b9befc",
  peach: "#ffcfb5",
  waveBlue: "#6b7dff",
  mutedViolet: "#6b6375",
  darkViolet: "#302647",
};

export const [themeClass, vars] = createTheme({ color: colors });

globalStyle(":root", {
  letterSpacing: "0.18px",
  colorScheme: "light dark",
  color: colors.mutedViolet,
  background: colors.white,
  fontSynthesis: "none",
  textRendering: "optimizeLegibility",
  WebkitFontSmoothing: "antialiased",
  MozOsxFontSmoothing: "grayscale",
  ...adaptive({ tablet: { fontSize: "16px" } }),
});

globalStyle("html", {
  scrollBehavior: "smooth",
  overflowX: "clip",
});

globalStyle("body", {
  color: colors.text,
  padding: 0,
  overflowX: "clip",
  margin: 0,
  maxWidth: "100dvw",
  fontFamily: '"Syne Mono", monospace',
  letterSpacing: "-0.045em !important",
  lineHeight: "0.8 !important",
  fontWeight: 400,
});

globalStyle("*", {
  boxSizing: "border-box",
  scrollbarWidth: "thin",
  scrollbarColor: "rgba(40, 35, 30, 0.35) transparent",
});

globalStyle("*::-webkit-scrollbar", { width: "8px", height: "8px" });
globalStyle("*::-webkit-scrollbar-track", { background: "transparent" });
globalStyle("*::-webkit-scrollbar-thumb", {
  background: "rgba(40, 35, 30, 0.28)",
  borderRadius: "999px",
});
globalStyle("*::-webkit-scrollbar-thumb:hover", {
  background: "rgba(40, 35, 30, 0.45)",
});

export const appContainer = style([themeClass, {
  width: "100%",
  maxWidth: "1800px",
  margin: "0 auto",
}]);

export const designOutro = style({
  maxWidth: "1400px",
  margin: "0 auto",
  textAlign: "right",
  ...adaptive({
    desktop: { padding: "128px 72px" },
    belowDesktop: { padding: `${dvw.desktop(128)} ${dvw.desktop(72)}` },
    tablet: { padding: `${dvw.md(88)} ${dvw.md(40)}` },
    sm: { padding: `${dvw.sm(72)} ${dvw.sm(20)}` },
  }),
});

export const designOutroText = style({
  margin: 0,
  color: vars.color.mutedViolet,
  fontFamily: '"Manrope", sans-serif',
  fontWeight: 700,
  lineHeight: 1.2,
  letterSpacing: "-0.04em",
  ...adaptive({
    desktop: { fontSize: "40px" },
    belowDesktop: { fontSize: dvw.desktop(40) },
    tablet: { fontSize: dvw.md(30) },
    sm: { fontSize: dvw.sm(24) },
  }),
});

export const contactsSection = style({
  padding: "120px 5vw",

  background: "rgba(255,255,255,0.22)",
  borderTop: `1px solid ${vars.color.border}`,
});

export const contactsLinks = style({
  display: "flex",
  flexWrap: "wrap",
  gap: "14px",

  marginTop: "34px",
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
