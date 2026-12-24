import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import * as T from "three";
function head(g) {
  const result = g.clone(),
    { position: p, detail: d } = result.attributes;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i),
      x = p.getX(i),
      z = p.getZ(i);
    // Recess the upper gorget and its welt beneath the high collar.
    if (
      (d.getX(i) === 13 || d.getX(i) === 2) &&
      Math.abs(x) < 0.06 &&
      y > 1.105 &&
      y < 1.15
    ) {
      p.setY(i, 1.105 + 0.16 * (y - 1.105));
      continue;
    }
    if (y < 1.116) continue;
    const face = d.getX(i) === 21;
    if (!face && y < 1.245) continue;
    const cheek = Math.exp(-(((y - 1.202) / 0.032) ** 2));
    const jaw = Math.exp(-(((y - 1.177) / 0.016) ** 2));
    const weight = T.MathUtils.smoothstep(y, 1.119, 1.155);
    p.setXYZ(
      i,
      x * (1 + 0.065 * cheek - 0.145 * jaw),
      y - 0.022 * weight + 0.003 * jaw + 0.003 * jaw * (x / 0.044) ** 2,
      z + 0.003 * cheek,
    );
  }
  return result;
}
function collar() {
  const parts = [];
  const N = 128;
  function point(a, t) {
    const front = Math.max(0, Math.cos(a));
    const r = 0.071 - 0.024 * Math.sin(t * 2.7) + 0.015 * t;
    const y = 1.094 + t * (0.08 - 0.055 * front ** 2);
    return new T.Vector3(Math.sin(a) * r, y, Math.cos(a) * r * 0.91 - 0.006);
  }
  const vertices = [],
    idx = [];
  for (let j = 0; j <= 16; j++)
    for (let i = 0; i < N; i++) {
      vertices.push(...point((i * Math.PI * 2) / N, j / 16).toArray());
      let a = j * N + i,
        b = j * N + ((i + 1) % N);
      if (j) idx.push(a - N, a, b, b, b - N, a - N);
    }
  let geo = new T.BufferGeometry();
  geo.setIndex(idx);
  geo.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
  geo.computeVertexNormals();
  // Both sides of the open cloth collar are visible.
  const lining = geo.clone().setIndex(idx.reverse());
  for (let i = 0; i < lining.attributes.normal.array.length; i++)
    lining.attributes.normal.array[i] *= -1;
  parts.push(geo, lining);
  for (let t of [0.25, 0.91, 1]) {
    const curve = new T.CatmullRomCurve3(
      Array.from({ length: N }, (_, i) => point((2 * Math.PI * i) / N, t)),
      true,
    );
    parts.push(
      new T.TubeGeometry(curve, N, t === 1 ? 0.0016 : 0.0009, 6, true),
    );
  }
  return parts;
}

// Distances in model space before the crown and portrait are seated.
function portrait(g) {
  const out = head(g);
  const { position: p, detail: d } = out.attributes,
    base = g.attributes.position;
  const smooth = T.MathUtils.smoothstep;
  for (let i = 0; i < p.count; i++) {
    const m = d.getX(i),
      x = base.getX(i),
      y = base.getY(i),
      z = base.getZ(i),
      u = Math.abs(x);
    if ((m === 13 || m === 2) && u < 0.06 && y > 1.105 && y < 1.15) {
      p.setY(i, 1.099 + 0.12 * (y - 1.105));
      continue;
    }
    if (m !== 21) continue;
    const gauss = (a, b, s, t) =>
      Math.exp(-(((u - a) / s) ** 2 + ((y - b) / t) ** 2));
    if (y < 1.154) {
      if (z > -0.05) {
        const low = 1 - smooth(y, 1.136, 1.154);
        p.setY(i, p.getY(i) - low * 0.02);
        d.setY(i, 0.94);
      }
      continue;
    }
    const front = smooth(z, -0.016, 0.056);
    const jaw = gauss(0, 1.178, 0.2, 0.024),
      cheek = gauss(0, 1.207, 0.2, 0.029);
    const chin = gauss(0, 1.166, 0.05, 0.014);
    const mouth = gauss(0.018, 1.191, 0.011, 0.011) * front;
    const eyes = gauss(0.022, 1.234, 0.016, 0.012) * front;
    const nose = gauss(0, 1.212, 0.014, 0.016) * front;
    const brow = gauss(0.009, 1.245, 0.016, 0.01) * front;
    const [w, h, tip, smile, eye, lift, fill] = [
      -0.045, 0.045, -0.001, 0.001, -0.035, 0.001, 0.001,
    ];
    const locks =
      smooth(u, 0.038, 0.064) *
      smooth(y, 1.178, 1.21) *
      (1 - smooth(y, 1.236, 1.263));
    const X =
      p.getX(i) *
      (1 + w * cheek + h * jaw + eye * eyes + 0.028 * mouth + locks * 0.015);
    const Y =
      p.getY(i) + smile * mouth + lift * brow + -0.003 * chin + 0.003 * eyes;
    const Z =
      p.getZ(i) + tip * nose + fill * gauss(0.032, 1.199, 0.02, 0.022) * front;
    // Queen r09 A, Cold stare.
    const [squint, tilt, furrow, corner] = [0.29, 0.11, 0.003, -0.0006];
    const lid = gauss(0.022, 1.237, 0.023, 0.016) * front;
    const ridge = gauss(0.014, 1.248, 0.021, 0.015) * front;
    const lip = gauss(0.017, 1.191, 0.012, 0.012) * front;
    const dy =
      lid * (tilt * (u - 0.021) - squint * (y - 1.237)) -
      furrow * ridge +
      lip * corner;
    const dz = furrow * 0.42 * ridge - 0.001 * lid;
    p.setXYZ(i, X, Y + dy, Z + dz);
  }
  return out;
}

// Keep the collar in the same draw and fracture surface as the queen.
// In a moving rig the torso carries it independently of head rotation.
export function queenSurface(source, skeleton) {
  const g = portrait(source);
  const body = skeleton?.bones.findIndex((b) => b.name === "Body");
  if (body === -1) throw Error("Missing queen torso");
  const parts = collar();
  for (const [j, part] of parts.entries()) {
    const count = part.attributes.position.count;
    for (const [name, a] of Object.entries(g.attributes)) {
      if (part.attributes[name]) continue;
      const attr = new T.BufferAttribute(
        new a.array.constructor(count * a.itemSize),
        a.itemSize,
        a.normalized,
      );
      part.setAttribute(name, attr);
      for (let i = 0; i < count; i++) {
        if (name === "detail") attr.setXYZ(i, j < 2 ? 26 : 27, 1, 0);
        if (name === "skinIndex") attr.setX(i, body);
        if (name === "skinWeight") attr.setX(i, 1);
      }
    }
  }
  return mergeGeometries([g, ...parts]);
}
