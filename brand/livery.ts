// Livery mark: Next coat. The family ring (ink) and, behind it, the same ring in the accent: the
// thing that stays, and the next look it will wear. Only what shows of the rear ring is drawn, a
// stroke of its own with round ends that keeps clear of the ring in front.
// 48-unit grid, 4-unit margin; stroke 4 units, 5.5 in the small variant.
//
//                 radius   rear ring to the right by   clear at the ends of the arc
//   4 units       12       11                          3
//   5.5 units     11.5     11.5                        3.5
//
// The two rings stand either side of x = 24, so the pair is centred on the grid, and at 4 units the
// lengths of ring and arc balance there too. The small variant moves the rings apart: at 16 px a
// whole column of pixels stays empty between them.

export const name = 'Next coat';
export const zh = '换装';
export const rationale =
  'A ring, and behind it the same ring in another colour, as Livery puts another style on a project that stays the same.';

const n = (v: number): string => String(Math.round(v * 1000) / 1000);

export const livery = (stroke: number): string => {
  const [r, shift, clear] = stroke > 4 ? [11.5, 11.5, 3.5] : [12, 11, 3];
  const front = 24 - shift / 2;
  const rear = 24 + shift / 2;
  // The arc ends where the centre lines of the two strokes are a stroke width and `clear` apart.
  const reach = r + stroke + clear;
  const half = Math.acos((reach * reach - shift * shift - r * r) / (2 * shift * r));
  const x = n(rear + r * Math.cos(half));
  const y = r * Math.sin(half);
  return (
    `<circle class="ink" cx="${n(front)}" cy="24" r="${r}"/>` +
    `<path class="accent" d="M${x} ${n(24 - y)}A${r} ${r} 0 0 1 ${x} ${n(24 + y)}"/>`
  );
};
