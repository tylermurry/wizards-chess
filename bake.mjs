import sharp from "sharp";
import { pattern, surface, centers } from "./patterns.js";
import fs from "node:fs";
fs.mkdirSync("dist/stone", { recursive: true });
for (const t of process.argv[2] || "pkbnrqh") {
  const {
    data,
    info: { width: w, height: h },
  } = await sharp("art/" + t + ".png")
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const [front, side, back] = centers[t],
    scale = h / 350;
  // Extend valid stone texels beyond the cutout to pad the seams of each UV island.
  let valid = new Uint8Array(w * h);
  for (let j = 0; j < w * h; j++) {
    let [r, g, b] = [data[j * 3], data[j * 3 + 1], data[j * 3 + 2]];
    if (g <= Math.max(r, b) * 1.12 + 6) {
      valid[j] = 1;
      data[j * 3 + 1] = Math.min(g, r + 1);
    }
  }
  for (let k = 0; k < 2; k++) {
    for (let i = w + 1; i < w * h - 1; i++)
      if (!valid[i] || valid[i] > 1) {
        let a =
          valid[i - 1] && (!valid[i - w] || valid[i - 1] < valid[i - w])
            ? i - 1
            : i - w;
        if (
          valid[a] &&
          valid[a] < 254 &&
          (!valid[i] || valid[i] > valid[a] + 1)
        ) {
          valid[i] = valid[a] + 1;
          for (let q = 0; q < 3; q++) data[i * 3 + q] = data[a * 3 + q];
        }
      }
    for (let i = w * h - w - 2; i >= 0; i--)
      if (!valid[i] || valid[i] > 1) {
        let a =
          valid[i + 1] && (!valid[i + w] || valid[i + 1] < valid[i + w])
            ? i + 1
            : i + w;
        if (
          valid[a] &&
          valid[a] < 254 &&
          (!valid[i] || valid[i] > valid[a] + 1)
        ) {
          valid[i] = valid[a] + 1;
          for (let q = 0; q < 3; q++) data[i * 3 + q] = data[a * 3 + q];
        }
      }
  }
  const n = 512,
    W = n * 4,
    atlas = Buffer.alloc(W * W * 3, 90);
  const parts = pattern(t);
  for (let i = 0; i < parts.length; i++) {
    let part = parts[i];
    for (let y = 0; y < n; y++)
      for (let x = 0; x < n; x++) {
        const [X, Y, Z, c] = surface(
          part,
          Math.max(0, Math.min(1, (x - 4) / (n - 9))),
          Math.max(0, Math.min(1, (y - 4) / (n - 9))),
        );
        const offset = ((Math.floor(i / 4) * n + y) * W + (i % 4) * n + x) * 3;
        const ix = Math.round((c >= 0 ? front + X : back - X) * scale),
          iz = Math.round((side + Z) * scale),
          iy = Math.round(Y * scale);
        const f = (iy * w + ix) * 3,
          s = (iy * w + iz) * 3;
        let weight = Math.max(
          0,
          Math.min(1, (Math.abs(c) * 1.98 - 0.54) / part.wrap),
        );
        weight = weight * weight * (3 - 2 * weight);
        if (part.id === "cape") {
          let dx = Math.min(63, Math.abs(X) * 0.86);
          let cx = Math.round((back - Math.sign(X) * dx) * scale);
          let ref = 3 * (iy * w + cx);
          for (let k = 0; k < 3; k++) atlas[offset + k] = data[ref + k];
          continue;
        }
        if (part.id === "tail") weight = 0;
        if (part.id === "hair" && c > 0) weight = 0;
        for (let k = 0; k < 3; k++)
          atlas[offset + k] = Math.min(
            255,
            Math.round(data[f + k] * weight + data[s + k] * (1 - weight)),
          );
      }
  }
  await sharp(atlas, { raw: { width: W, height: W, channels: 3 } })
    .webp({ quality: 91, effort: 3 })
    .toFile("dist/stone/" + t + ".webp");
  console.log(t, parts.length);
}
