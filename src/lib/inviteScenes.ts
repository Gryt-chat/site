const files = import.meta.glob<string>("../assets/invite-scenes/*.svg", { query: "?raw", import: "default" });
const load = (name: string) => files[`../assets/invite-scenes/${name}.svg`];

export const DEFAULT_SCENE = "hills";
export const DEFAULT_COLOUR = "#968ff8";

export function isColour(value: unknown): value is string {
  return typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value);
}

/** The hue and strength of a hex colour, in OKLCH. */
export function tintOf(hex: string): { hue: number; chroma: number } {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  const l = Math.cbrt(0.4122 * r + 0.5363 * g + 0.0514 * b);
  const m = Math.cbrt(0.2119 * r + 0.6807 * g + 0.1074 * b);
  const s = Math.cbrt(0.0883 * r + 0.2817 * g + 0.63 * b);
  const a = 1.978 * l - 2.4286 * m + 0.4506 * s;
  const bb = 0.0259 * l + 0.7828 * m - 0.8087 * s;
  return { hue: ((Math.atan2(bb, a) * 180) / Math.PI + 360) % 360, chroma: Math.min(Math.hypot(a, bb), 0.26) };
}

/** A ready-made background in shades of one colour, as an image address. An unknown name gets the default. */
export async function sceneUrl(name: string | undefined, colour: string): Promise<string> {
  const svg = await (load(name ?? DEFAULT_SCENE) ?? load(DEFAULT_SCENE))();
  const { hue, chroma } = tintOf(colour);
  const drawn = svg.replace(/\{([\d.]+),([\d.]+),(-?[\d.]+)\}/g, (_, l, k, dh) => `oklch(${l} ${(chroma * k).toFixed(3)} ${(hue + Number(dh)).toFixed(1)})`);
  return `data:image/svg+xml,${encodeURIComponent(drawn)}`;
}

/** The colour most of a picture has. Greys count for little, so a dark edge doesn't beat the logo. */
export function commonColour(pixels: Uint8ClampedArray): string | null {
  const bins = new Map<number, [number, number, number, number]>();
  for (let i = 0; i < pixels.length; i += 4) {
    const [r, g, b, alpha] = pixels.subarray(i, i + 4);
    if (alpha < 128) continue;
    const weight = 0.05 + (Math.max(r, g, b) - Math.min(r, g, b)) / 255;
    const key = ((r >> 5) << 6) | ((g >> 5) << 3) | (b >> 5);
    const bin = bins.get(key) ?? [0, 0, 0, 0];
    bins.set(key, [bin[0] + weight, bin[1] + weight * r, bin[2] + weight * g, bin[3] + weight * b]);
  }
  const top = [...bins.values()].sort((x, y) => y[0] - x[0])[0];
  if (!top) return null;
  return `#${[1, 2, 3].map((i) => Math.round(top[i] / top[0]).toString(16).padStart(2, "0")).join("")}`;
}

/** The colour of a server's icon, or null from a server that doesn't let this page read it. */
export async function iconColour(url: string, signal: AbortSignal): Promise<string | null> {
  try {
    const res = await fetch(url, { signal });
    if (!res.ok) return null;
    const picture = await createImageBitmap(await res.blob());
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 48;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.drawImage(picture, 0, 0, 48, 48);
    return commonColour(ctx.getImageData(0, 0, 48, 48).data);
  } catch {
    return null;
  }
}
