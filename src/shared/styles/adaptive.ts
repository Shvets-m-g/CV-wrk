import type { StyleRule } from "@vanilla-extract/css";
import { mq } from "./css";

type MediaStyles = NonNullable<StyleRule["@media"]>;

export const adaptive = (styles: MediaStyles): Pick<StyleRule, "@media"> => ({
  "@media": Object.fromEntries(
    Object.entries(styles).map(([breakpoint, rules]) => [
      mq[breakpoint as keyof typeof mq] ?? breakpoint,
      rules,
    ]),
  ),
});
