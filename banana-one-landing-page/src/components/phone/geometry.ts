/**
 * BANANA ONE silhouette: a continuous-curve rectangle with two soft corners and two
 * sweeping corners, echoing the curve of a banana. All phone renders share this.
 */
export interface Radii {
  tl: number;
  tr: number;
  br: number;
  bl: number;
}

export const BODY_W = 360;
export const BODY_H = 748;

/** Front view. The back view is its mirror image. */
export const FRONT_RADII: Radii = { tl: 44, tr: 86, br: 44, bl: 86 };
export const BACK_RADII: Radii = { tl: 86, tr: 44, br: 86, bl: 44 };

/** Shared viewBox: leaves room for side buttons. */
export const PHONE_VIEWBOX = '-8 -4 376 756';

export function squircle(x: number, y: number, w: number, h: number, r: Radii): string {
  const n = (v: number) => +v.toFixed(2);
  const a = (v: number) => v * 1.25; // where the curve leaves the straight edge
  const c = (v: number) => v * 0.36; // handle distance from the corner
  return [
    `M${n(x + a(r.tl))} ${n(y)}`,
    `L${n(x + w - a(r.tr))} ${n(y)}`,
    `C${n(x + w - c(r.tr))} ${n(y)} ${n(x + w)} ${n(y + c(r.tr))} ${n(x + w)} ${n(y + a(r.tr))}`,
    `L${n(x + w)} ${n(y + h - a(r.br))}`,
    `C${n(x + w)} ${n(y + h - c(r.br))} ${n(x + w - c(r.br))} ${n(y + h)} ${n(x + w - a(r.br))} ${n(y + h)}`,
    `L${n(x + a(r.bl))} ${n(y + h)}`,
    `C${n(x + c(r.bl))} ${n(y + h)} ${n(x)} ${n(y + h - c(r.bl))} ${n(x)} ${n(y + h - a(r.bl))}`,
    `L${n(x)} ${n(y + a(r.tl))}`,
    `C${n(x)} ${n(y + c(r.tl))} ${n(x + c(r.tl))} ${n(y)} ${n(x + a(r.tl))} ${n(y)}Z`,
  ].join('');
}

/** Body outline inset by `d` units, keeping corners concentric. */
export function insetBody(d: number, r: Radii): string {
  const s = (v: number) => Math.max(v - d, 4);
  return squircle(d, d, BODY_W - 2 * d, BODY_H - 2 * d, {
    tl: s(r.tl),
    tr: s(r.tr),
    br: s(r.br),
    bl: s(r.bl),
  });
}
