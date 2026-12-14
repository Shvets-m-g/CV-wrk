import { adaptive } from "@/shared/styles/adaptive";
import { globalStyle, keyframes, style } from "@vanilla-extract/css";

import { bp, dvw } from "@/shared/styles/css";
import { vars } from "../../styles/styles.css";

const landscape = {
  sm: `screen and (max-width: ${bp.sm}px) and (orientation: landscape)`,
  md: `screen and (min-width: ${bp.sm + 1}px) and (max-width: ${bp.md}px) and (orientation: landscape)`,
};

export const intro = style({ position: "relative", overflow: "hidden" });

export const pageContainer = style({
  position: "relative",
  margin: "0 auto",
  overflow: "hidden",
  zIndex: 1,
  borderBottom: `${dvw.desktop(1)} solid ${vars.color.text}`,
  background: vars.color.bgSoft,
});

globalStyle(`${pageContainer}::before`, {
  content: "",
  position: "absolute",
  inset: 0,
  opacity: 0.024,
  height: "100%",
  width: "100%",
  background: `url('@/assets/images/texture-2.jpg') no-repeat center / cover`,
});

export const introEdge = style({
  height: dvw.desktop(10),
  marginLeft: dvw.desktop(10),
  background: vars.color.peach,
  transformOrigin: "top",
  ...adaptive({
    sm: { height: dvw.sm(10), marginLeft: dvw.sm(10) },
    "(prefers-reduced-motion: reduce)": { transform: "none !important" },
  }),
});

export const transition = style({
  maxWidth: dvw.desktop(900),
  margin: 0,
  padding: `${dvw.desktop(128)} ${dvw.desktop(72)}`,
  color: vars.color.text,
  ...adaptive({
    sm: { maxWidth: "100%", padding: `${dvw.sm(72)} ${dvw.sm(20)}` },
  }),
});

export const transitionLabel = style({
  display: "block",
  color: vars.color.muted,
  fontFamily: "monospace",
  fontSize: dvw.desktop(12),
  letterSpacing: "0.06em",
  ...adaptive({
    md: { fontSize: dvw.md(12) },
    sm: { fontSize: dvw.sm(12) },
  }),
});

export const transitionText = style({
  margin: `${dvw.desktop(20)} 0 0`,
  fontFamily: '"Manrope", sans-serif',
  fontSize: dvw.desktop(40),
  fontWeight: 700,
  lineHeight: 1.2,
  letterSpacing: "-0.04em",
  ...adaptive({
    sm: { marginTop: dvw.sm(20), fontSize: dvw.sm(24) },
  }),
});

export const transitionDetail = style({
  margin: `${dvw.desktop(20)} 0 0`,
  // fontFamily: '"Manrope", sans-serif',
  fontSize: dvw.desktop(20),
  lineHeight: 1.4,
  ...adaptive({
    sm: { marginTop: dvw.sm(16), fontSize: dvw.sm(16) },
    "screen and (min-width: 1600px)": { marginTop: "20px", fontSize: "19px" },
  }),
});

export const hero = style({
  position: "relative",
  height: "68dvh",
  maxHeight: dvw.lg(720),
  minHeight: "max-content",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",

  padding: `${dvw.desktop(72)} ${dvw.desktop(72)} 0`,

  ...adaptive({
    md: {
      height: "82dvh",
      maxHeight: dvw.md(650),
      padding: `${dvw.md(56)} ${dvw.md(40)} 0`,
    },

    sm: {
      height: "auto",
      minHeight: `calc(100svh - ${dvw.sm(94)})`,
      maxHeight: "none",
      padding: `${dvw.sm(44)} ${dvw.sm(20)} 0`,
      justifyContent: "flex-start",
    },

    [landscape.md]: {
      height: "100dvh",
      maxHeight: dvw.md(650),
      padding: `${dvw.md(36)} ${dvw.md(40)} 0`,
    },

    [landscape.sm]: {
      minHeight: "100svh",
      padding: `${dvw.sm(24)} ${dvw.sm(20)} 0`,
    },
  }),
});

export const heroIntro = style({
  position: "relative",
  zIndex: 3,
  maxWidth: dvw.lg(650),

  ...adaptive({
    md: {
      maxWidth: `min(${dvw.md(650)}, ${dvw.md(650)})`,
    },

    sm: {
      maxWidth: "100%",
    },

    [landscape.sm]: {
      maxWidth: dvw.sm(232.5),
    },
  }),
});

export const kicker = style({
  display: "inline-flex",
  padding: `${dvw.desktop(8)} 0`,

  color: "#000",

  fontFamily: "Manrope, sans-serif",
  fontSize: dvw.desktop(16),
  fontWeight: 800,
  letterSpacing: "0.08em",
  textTransform: "uppercase",

  ...adaptive({
    md: {
      padding: `${dvw.md(8)} 0`,
      fontSize: dvw.md(14),
      letterSpacing: "0.08em",
    },

    sm: {
      padding: `${dvw.sm(6)} 0`,
      fontSize: dvw.sm(12),
      letterSpacing: "0.08em",
    },

    [landscape.sm]: {
      padding: `${dvw.sm(4)} 0`,
      fontSize: dvw.sm(10),
    },
  }),
});

export const desktopTitle = style({
  ...adaptive({ sm: { display: "none" } }),
});

export const mobileTitle = style({
  display: "none",
  ...adaptive({ sm: { display: "inline" } }),
});

export const title = style({
  margin: `${dvw.desktop(28)} 0 ${dvw.desktop(18)}`,

  color: vars.color.text,

  fontFamily: '"Manrope", sans-serif',
  fontSize: dvw.desktop(72),
  lineHeight: 0.92,
  letterSpacing: dvw.desktop(-4.32),

  ...adaptive({
    md: {
      margin: `${dvw.md(26)} 0 ${dvw.md(18)}`,
      fontSize: dvw.md(72),
      letterSpacing: "-0.06em",
    },

    sm: {
      margin: `${dvw.sm(22)} 0 ${dvw.sm(16)}`,
      fontSize: dvw.sm(54),
      letterSpacing: "-0.07em",
    },

    [landscape.md]: {
      margin: `${dvw.md(18)} 0 ${dvw.md(12)}`,
      fontSize: dvw.md(58),
      lineHeight: 0.9,
    },

    [landscape.sm]: {
      margin: `${dvw.sm(12)} 0 ${dvw.sm(8)}`,
      fontSize: dvw.sm(34),
      lineHeight: 0.9,
      letterSpacing: "-0.07em",
    },
  }),
});

export const text = style({
  maxWidth: `min(${dvw.desktop(620)}, 100%)`,
  margin: 0,
  whiteSpace: "pre-line",

  color: vars.color.muted,

  fontSize: dvw.desktop(18),
  lineHeight: 1.6,

  ...adaptive({
    md: {
      maxWidth: `min(${dvw.md(460.8)}, ${dvw.md(460)})`,
      fontSize: dvw.md(18),
    },

    sm: {
      maxWidth: "100%",
      fontSize: dvw.sm(16),
      lineHeight: 1.6,
    },

    [landscape.md]: {
      maxWidth: `min(${dvw.md(422.4)}, ${dvw.md(420)})`,
      fontSize: dvw.md(15),
      lineHeight: 1.45,
    },

    [landscape.sm]: {
      maxWidth: dvw.sm(217.5),
      fontSize: dvw.sm(12),
      lineHeight: 1.45,
    },
  }),
});

const backgroundWordBase = {
  position: "absolute",
  zIndex: 0,

  color: vars.color.accent,
  opacity: 0.08,

  fontFamily: '"Syne Tactile", sans-serif',
  fontWeight: 900,
  lineHeight: 0.8,
  fontSize: dvw.lg(520),
  letterSpacing: dvw.lg(-54),

  whiteSpace: "nowrap",
  pointerEvents: "none",

  willChange: "transform, opacity",
} as const;

const mobileWordDrift = keyframes({
  "0%, 100%": { transform: "translate(0, 0)" },
  "33%": { transform: `translate(${dvw.sm(10)}, ${dvw.sm(-5)})` },
  "66%": { transform: `translate(${dvw.sm(-8)}, ${dvw.sm(5)})` },
});

const subtleWordDrift = keyframes({
  "0%, 100%": { transform: "translate(0, 0)" },
  "33%": { transform: `translate(${dvw.sm(4)}, ${dvw.sm(-2)})` },
  "66%": { transform: `translate(${dvw.sm(-3)}, ${dvw.sm(2)})` },
});

export const backgroundWordDrift = style({
  display: "inline-block",
  ...adaptive({
    "screen and (max-width: 1024px) and (hover: none) and (pointer: coarse)": {
      animation: `${mobileWordDrift} 16s ease-in-out infinite`,
      willChange: "transform",
    },
    sm: { animation: `${subtleWordDrift} 22s ease-in-out infinite`, willChange: "transform" },
    "(prefers-reduced-motion: reduce)": { animation: "none" },
  }),
});

export const backgroundWordDriftSecondary = style([
  backgroundWordDrift,
  {
    ...adaptive({
      "screen and (max-width: 1024px) and (hover: none) and (pointer: coarse)":
        {
          animationDuration: "20s",
          animationDirection: "reverse",
        },
    }),
  },
]);

export const backgroundWord = style({
  ...backgroundWordBase,

  right: dvw.lg(-30),
  bottom: dvw.lg(10),

  ...adaptive({
    md: {
      right: dvw.md(-80),
      bottom: dvw.md(80),
      fontSize: dvw.md(380),
      letterSpacing: "-0.1em",
    },

    sm: {
      right: dvw.sm(-90),
      bottom: dvw.sm(11.25),
      fontSize: dvw.sm(220),
      letterSpacing: "-0.1em",
    },

    [landscape.md]: {
      right: dvw.md(-50),
      bottom: dvw.md(20),
      fontSize: dvw.md(300),
      letterSpacing: "-0.1em",
    },

    [landscape.sm]: {
      right: dvw.sm(-60),
      bottom: dvw.sm(20),
      fontSize: dvw.sm(150),
      letterSpacing: "-0.1em",
    },
  }),
});

export const backgroundWordSecondary = style({
  ...backgroundWordBase,

  right: dvw.lg(-1410),
  bottom: dvw.lg(420),

  ...adaptive({
    md: {
      right: dvw.md(-980),
      bottom: dvw.md(360),
      fontSize: dvw.md(380),
      letterSpacing: "-0.1em",
    },

    sm: {
      right: dvw.sm(-560),
      bottom: dvw.sm(168.75),
      fontSize: dvw.sm(220),
      letterSpacing: "-0.1em",
    },

    [landscape.md]: {
      right: dvw.md(-760),
      bottom: dvw.md(190),
      fontSize: dvw.md(300),
      letterSpacing: "-0.1em",
    },

    [landscape.sm]: {
      right: dvw.sm(-390),
      bottom: dvw.sm(135),
      fontSize: dvw.sm(150),
      letterSpacing: "-0.1em",
    },
  }),
});

export const banner = style({
  position: "relative",
  top: 0,
  zIndex: 30,

  overflow: "hidden",

  width: "100%",
  padding: `${dvw.lg(10)} ${dvw.lg(16)}`,

  background: "rgba(255,255,255,0.32)",

  color: vars.color.text,

  fontFamily: "Manrope, sans-serif",
  fontSize: dvw.lg(13),
  fontWeight: 700,
  letterSpacing: dvw.lg(1.04),

  transition: "opacity .45s ease",

  pointerEvents: "none",

  ...adaptive({
    md: {
      padding: `${dvw.md(10)} ${dvw.md(16)}`,
      fontSize: dvw.md(13),
      letterSpacing: "0.08em",
    },

    sm: {
      padding: `${dvw.sm(8)} ${dvw.sm(12)}`,
      fontSize: dvw.sm(11),
      letterSpacing: "0.08em",
      whiteSpace: "nowrap",
    },

    [landscape.sm]: {
      padding: `${dvw.sm(6)} ${dvw.sm(10)}`,
      fontSize: dvw.sm(9),
    },
  }),
});

const desktop = "screen and (min-width: 1600px)";

globalStyle(pageContainer, {
  ...adaptive({ [desktop]: { borderBottomWidth: "1px" } }),
});
globalStyle(introEdge, {
  ...adaptive({ [desktop]: { height: "10px", marginLeft: "10px" } }),
});
globalStyle(transition, {
  ...adaptive({ [desktop]: { maxWidth: "900px", padding: "128px 72px" } }),
});
globalStyle(transitionLabel, {
  ...adaptive({ [desktop]: { fontSize: "12px" } }),
});
globalStyle(transitionText, {
  ...adaptive({ [desktop]: { marginTop: "20px", fontSize: "40px" } }),
});
globalStyle(hero, {
  ...adaptive({ [desktop]: { maxHeight: "800px", padding: "72px 72px 0" } }),
});
globalStyle(heroIntro, {
  ...adaptive({ [desktop]: { maxWidth: "722.22px" } }),
});
globalStyle(kicker, {
  ...adaptive({ [desktop]: { padding: "8px 0", fontSize: "16px" } }),
});
globalStyle(title, {
  ...adaptive({
    [desktop]: {
      margin: "28px 0 18px",
      fontSize: "72px",
      letterSpacing: "-4.32px",
    },
  }),
});
globalStyle(text, {
  ...adaptive({ [desktop]: { maxWidth: "620px", fontSize: "18px" } }),
});
globalStyle(backgroundWord, {
  ...adaptive({
    [desktop]: {
      right: "-33.33px",
      bottom: "11.11px",
      fontSize: "577.78px",
      letterSpacing: "-60px",
    },
  }),
});
globalStyle(backgroundWordSecondary, {
  ...adaptive({
    [desktop]: {
      right: "-1566.67px",
      bottom: "466.67px",
      fontSize: "577.78px",
      letterSpacing: "-60px",
    },
  }),
});
globalStyle(banner, {
  ...adaptive({
    [desktop]: {
      padding: "11.11px 17.78px",
      fontSize: "14.44px",
      letterSpacing: "1.16px",
    },
  }),
});
