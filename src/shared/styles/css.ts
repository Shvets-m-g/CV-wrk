
export const bp = {
  sm: 767,
  md: 1200,
};

export const vw = {
  sm: (px: number) => `${(px / 375) * 100}vw`,
  md: (px: number) => `${(px / 768) * 100}vw`,
  lg: (px: number) => `${(px / 1440) * 100}vw`,
};

export const dvw = {
  sm: (px: number) => `${(px / 375) * 100}dvw`,
  md: (px: number) => `${(px / 768) * 100}dvw`,
  desktop: (px: number) => `${(px / 1600) * 100}dvw`,
  lg: (px: number) => `${(px / 1440) * 100}dvw`,
};

export const mq = {
  sm: `screen and (max-width: ${bp.sm}px)`,
  md: `screen and (max-width: ${bp.md}px)`,
  tablet: "screen and (max-width: 1024px)",
  belowDesktop: "screen and (max-width: 1599px)",
  desktop: "screen and (min-width: 1600px)",
  belowCanvas: "screen and (max-width: 1799px)",
};
