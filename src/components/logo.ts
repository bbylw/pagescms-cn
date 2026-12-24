/**
 * The site's mark, drawn once for every place it appears: the docs header
 * (Logo.astro) and the social cards (src/pages/og/_card.ts). The geometry
 * mirrors the landing page mark: a page with a folded corner, three ruled
 * lines and a vermilion commit dot.
 */
export const logo = {
  /** The drawing's box; callers size it by height and keep the ratio. */
  width: 32,
  height: 32,
  /** Open strokes, drawn in the surrounding text colour. */
  strokes: [
    { d: "M6 2.5h13.5L26 9v20.5H6z", width: 1.5 },
    { d: "M19.5 2.5V9H26", width: 1.5 },
    { d: "M10.5 15h8.5M10.5 19h8.5M10.5 23h4.5", width: 1.3 },
  ],
  /** The commit dot, filled with the brand accent. */
  dot: { cx: 25.2, cy: 25.2, r: 3.4 },
};
