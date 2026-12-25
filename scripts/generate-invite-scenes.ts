/* Draws the ready-made invite backgrounds: `node scripts/generate-invite-scenes.ts`. Colours are left as
   {lightness,chroma,hue shift}, filled in from a server's banner colour. GrytRS ships the same files. */
import { mkdirSync, writeFileSync } from "node:fs";

type Tint = (l: number, k?: number, dh?: number) => string;
const t: Tint = (l, k = 1, dh = 0) => `{${+l.toFixed(3)},${k},${+dh.toFixed(1)}}`;

// Four times as wide as tall, so a 32:9 screen shows the whole height. The middle 1600 is what a laptop sees.
const LEFT = -1200;
const RIGHT = 2800;
const WIDTH = RIGHT - LEFT;

const seeded = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const line = (f: (x: number) => number, step = 24) => {
  let p = "";
  for (let x = LEFT; x <= RIGHT + step; x += step) p += `${x},${Math.round(f(x))} `;
  return p.trim();
};
const land = (f: (x: number) => number, fill: string) => `<polygon points="${LEFT},1010 ${line(f)} ${RIGHT + 24},1010" fill="${fill}"/>`;
const sky = (stops: [number, string][]) =>
  `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient></defs><rect x="${LEFT}" width="${WIDTH}" height="1000" fill="url(#sky)"/>`;
const stars = (n: number, height: number, r: () => number) =>
  Array.from({ length: n }, () => `<circle cx="${Math.round(LEFT + r() * WIDTH)}" cy="${Math.round(r() * height)}" r="${(1 + r() * 1.6).toFixed(1)}" fill="#fff" opacity="${(0.25 + r() * 0.65).toFixed(2)}"/>`).join("");

const scenes: Record<string, () => string> = {
  hills() {
    const moon = `<circle cx="1120" cy="400" r="128" fill="${t(0.94, 0.16, 12)}"/><circle cx="1084" cy="370" r="21" fill="${t(0.86, 0.22, 12)}"/><circle cx="1162" cy="446" r="31" fill="${t(0.86, 0.22, 12)}"/>`;
    return (
      sky([[0, t(0.17, 0.5)], [0.45, t(0.36, 0.85)], [0.74, t(0.62, 0.8, 18)], [0.86, t(0.78, 0.5, 40)]]) +
      stars(300, 480, seeded(7)) + moon +
      land((x) => 700 + 55 * Math.sin(x / 170) + 22 * Math.sin(x / 63), t(0.5, 0.75, 8)) +
      land((x) => 795 + 48 * Math.sin(x / 130 + 2) + 20 * Math.sin(x / 48 + 4), t(0.35, 0.7)) +
      land((x) => 885 + 38 * Math.sin(x / 110 + 4) + 16 * Math.sin(x / 41 + 1), t(0.2, 0.5))
    );
  },
  waves() {
    let out = sky([[0, t(0.88, 0.3, -20)], [0.5, t(0.74, 0.6, -8)]]) + `<circle cx="1180" cy="300" r="120" fill="${t(0.97, 0.12, 12)}"/>`;
    for (let i = 0; i < 7; i++) {
      const wave = (x: number) => 400 + i * 92 + (44 - i * 2) * Math.sin(x / (205 - i * 9) + i * 1.7);
      out += land(wave, t(0.7 - i * 0.075, 0.85, -i * 3));
      out += `<polyline points="${line((x) => wave(x) + 5)}" fill="none" stroke="${t(0.86 - i * 0.06, 0.5)}" stroke-width="5" opacity=".6"/>`;
    }
    return out;
  },
  city() {
    const r = seeded(23);
    let out = sky([[0, t(0.16, 0.45)], [0.6, t(0.34, 0.8)], [0.9, t(0.6, 0.75, 25)]]) + stars(210, 420, r) + `<circle cx="640" cy="230" r="74" fill="${t(0.93, 0.15, 12)}"/>`;
    const rows: [number, number, number][] = [[0.42, 560, 0.7], [0.3, 650, 0.6], [0.17, 740, 0.4]];
    rows.forEach(([l, base, k], row) => {
      let blocks = "";
      let lit = "";
      for (let x = LEFT; x < RIGHT; ) {
        const w = Math.round(60 + r() * 80);
        const y = Math.round(base - r() * 230);
        blocks += `M${x} ${y}h${w + 1}V1000h-${w + 1}z`;
        if (r() > 0.72) blocks += `M${Math.round(x + w / 2 - 2)} ${y - 46}h4v46h-4z`;
        if (row) for (let wy = y + 18; wy < 985; wy += 26) for (let wx = x + 12; wx < x + w - 14; wx += 20) if (r() > 0.68) lit += `M${wx} ${wy}h9v13h-9z`;
        x += w + (row ? Math.round(r() * 12) : 0);
      }
      out += `<path d="${blocks}" fill="${t(l, k)}"/>${lit && `<path d="${lit}" fill="#ffd9a0" opacity="${row === 1 ? 0.5 : 0.8}"/>`}`;
    });
    return out;
  },
  space() {
    const bands = [250, 330, 390, 480, 560, 620].map((y, i) => `<path d="M820 ${y}q140 ${i % 2 ? 36 : -30} 270 0t290 0v${26 + i * 5}q-150 ${i % 2 ? 30 : -26}-290 0t-270 0z" fill="${t(i % 2 ? 0.56 : 0.75, 0.8, i * 5)}"/>`).join("");
    const ring = (sweep: 0 | 1, l: number) => `<path transform="rotate(-18 1090 470)" d="M690 470a400 92 0 0 ${sweep} 800 0" fill="none" stroke="${t(l, 0.4, 30)}" stroke-width="18"/>`;
    return (
      sky([[0, t(0.13, 0.35)], [1, t(0.25, 0.65, -15)]]) + stars(520, 1000, seeded(41)) + ring(1, 0.62) +
      `<clipPath id="planet"><circle cx="1090" cy="470" r="250"/></clipPath><g clip-path="url(#planet)"><rect x="840" y="220" width="500" height="500" fill="${t(0.66, 0.85)}"/>${bands}<circle cx="1020" cy="400" r="290" fill="none" stroke="${t(0.2, 0.5)}" stroke-width="170" opacity=".38"/></g>` +
      ring(0, 0.86) +
      `<circle cx="330" cy="230" r="62" fill="${t(0.74, 0.5, 12)}"/><path d="M330 168a62 62 0 0 1 0 124 84 84 0 0 0 0-124z" fill="${t(0.5, 0.5, 12)}"/><circle cx="470" cy="800" r="26" fill="${t(0.82, 0.25, -40)}"/><circle cx="2150" cy="300" r="44" fill="${t(0.6, 0.5, -30)}"/><circle cx="-620" cy="620" r="80" fill="${t(0.45, 0.6, 20)}"/>`
    );
  },
  forest() {
    const r = seeded(11);
    let out = sky([[0, t(0.9, 0.2, 10)], [0.55, t(0.8, 0.4)], [1, t(0.6, 0.5)]]) + `<circle cx="560" cy="330" r="92" fill="${t(0.98, 0.06, 12)}"/>`;
    for (const [l, y, k, size] of [[0.7, 470, 0.45, 46], [0.55, 580, 0.6, 64], [0.38, 690, 0.6, 86], [0.22, 810, 0.45, 118]]) {
      const ground = (x: number) => y + 90 + 18 * Math.sin(x / 150 + y);
      let trees = "";
      for (let x = LEFT - 40; x < RIGHT + 40; ) {
        const h = size * (1.3 + r() * 1.1);
        const w = h * 0.42;
        const n = (v: number) => Math.round(v);
        trees += `M${n(x)} ${n(ground(x) - h)}l${n(w * 0.5)} ${n(h * 0.42)}h${-n(w * 0.18)}l${n(w * 0.42)} ${n(h * 0.36)}h${-n(w * 0.2)}l${n(w * 0.36)} ${n(h * 0.4)}h${-n(w * 1.8)}l${n(w * 0.36)} ${-n(h * 0.4)}h${-n(w * 0.2)}l${n(w * 0.42)} ${-n(h * 0.36)}h${-n(w * 0.18)}z`;
        x += w * (1 + r() * 0.9);
      }
      out += land((x) => ground(x) - 20, t(l, k)) + `<path d="${trees}" fill="${t(l, k)}"/>`;
    }
    return out;
  },
  contours() {
    const rings = 76;
    let out = `<rect x="${LEFT}" width="${WIDTH}" height="1000" fill="${t(0.2, 0.6)}"/>`;
    for (let i = rings; i > 0; i--) {
      const points: string[] = [];
      for (let a = 0; a < 360; a += 5) {
        const q = (a * Math.PI) / 180;
        const radius = i * 34 * (1 + 0.16 * Math.sin(3 * q + i * 0.09) + 0.1 * Math.sin(5 * q - i * 0.13));
        points.push(`${Math.round(1080 + radius * Math.cos(q) * 1.25)},${Math.round(440 + radius * Math.sin(q))}`);
      }
      const near = Math.max(0, 38 - i);
      out += `<polygon points="${points.join(" ")}" fill="${t(0.24 + near * 0.0105, 0.75, near * 0.7)}" stroke="${t(0.46 + near * 0.01, 0.7)}" stroke-width="${i % 5 ? 1.6 : 4}"/>`;
    }
    return out;
  },
};

const dir = new URL("../src/assets/invite-scenes/", import.meta.url);
mkdirSync(dir, { recursive: true });
for (const [name, draw] of Object.entries(scenes)) {
  writeFileSync(new URL(`${name}.svg`, dir), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${LEFT} 0 ${WIDTH} 1000" preserveAspectRatio="xMidYMid slice">${draw()}</svg>\n`);
}
