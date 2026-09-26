import type { CSSProperties } from "react";

/** Sets an element's place in a staggered CSS animation (read as `--order` in cards.css). */
export const stagger = (order: number) => ({ "--order": order }) as CSSProperties;
