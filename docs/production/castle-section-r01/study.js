import { finish } from "./finish.js";
// Review geometry only. One unit = one chess square.
import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
export function castle() {
  const root = new T.Group(),
    parts = [],
    fires = [];
  const stone = 0x333945,
    edge = 0x565963,
    dark = 0x11131b,
    iron = 0x1a1515;
  let yaw = 0;
  function add(g, x, y, z, color, a = 0) {
    g.rotateZ(a).translate(x, y, z).rotateY(yaw);
    const c = new Float32Array(g.attributes.position.count * 3);
    c.fill(color === 0x4e85a2 ? 1 : 0.5);
    g.setAttribute("color", new T.BufferAttribute(c, 3));
    if (color === 0x281913) oak.push(g);
    else if (color === iron) metal.push(g);
    else if (color === 0x4e85a2) glass.push(g);
    else parts.push(g);
  }
  const oak = [],
    metal = [],
    glass = [];
  function box(x, y, z, w, h, d, c = stone, a = 0) {
    add(new T.BoxGeometry(w, h, d), x, y, z, c, a);
  }
  function cyl(x, y, z, r, h, c = stone, top = r) {
    add(new T.CylinderGeometry(top, r, h, 12), x, y, z, c);
  }
  function pier(x, z, h, r) {
    cyl(x, h / 2, z, r, h);
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      cyl(x + r * Math.cos(a), h / 2, z + r * Math.sin(a), r * 0.34, h, stone);
    }
    for (const [y, r0, t] of [
      [0.19, 1.78, 0.38],
      [0.44, 1.53, 0.12],
      [0.58, 1.39, 0.14],
      [h - 0.28, 1.42, 0.12],
      [h - 0.12, 1.65, 0.24],
    ])
      cyl(x, y, z, r * r0, t, edge);
  }
  function arch(x, y, z, w, h, r, c = stone) {
    for (const sign of [-1, 1]) {
      let a = w,
        b = 0;
      for (let i = 1; i <= 10; i++) {
        const t = i / 10,
          u = w * (Math.cos(t * 1.21) - t * Math.cos(1.21)),
          v = (h * Math.sin(t * 1.21)) / Math.sin(1.21);
        box(
          x + (sign * (a + u)) / 2,
          y + (b + v) / 2,
          z,
          Math.hypot(u - a, v - b) + 0.025,
          r,
          r * 1.5,
          c,
          Math.atan2(v - b, sign * (u - a)),
        );
        a = u;
        b = v;
      }
    }
  }
  function fire(x, y, z, s) {
    fires.push(
      new T.Vector3(x, y, z).applyAxisAngle(new T.Vector3(0, 1, 0), yaw),
    );
    box(x, (y - 0.5 * s) / 2, z, 0.64 * s, y - 0.5 * s, 0.64 * s, stone);
    for (const d of [0.15, y - 0.57 * s])
      box(x, d, z, 0.83 * s, 0.16, 0.83 * s, edge);
    cyl(x, y - 0.33 * s, z, 0.16 * s, 0.33 * s, iron, 0.43 * s);
    cyl(x, y - 0.13 * s, z, 0.47 * s, 0.065 * s, iron);
    for (let i = 0; i < 12; i++) {
      const t = (i * Math.PI) / 6;
      cyl(
        x + 0.42 * s * Math.cos(t),
        y - 0.18 * s,
        z + 0.42 * s * Math.sin(t),
        0.022 * s,
        0.29 * s,
        iron,
      );
    }
  }
  function windowBay(x, y, z, w, h) {
    box(x, y + h / 2, z, w, h, 0.1, 0x4e85a2);
    for (const d of [-0.5, 0, 0.5])
      box(x + d * w, y + h / 2, z + 0.09, 0.065, h, 0.16, dark);
    arch(x, y + h, z + 0.1, w / 2, 0.69, 0.11, edge);
    for (let i = 0; i < 7; i++)
      box(
        x,
        y + h + 0.05 + i * 0.085,
        z,
        w * (1 - (i / 7) ** 1.7),
        0.09,
        0.09,
        0x4e85a2,
      );
  }
  box(0, 12.7, 0, 22, 0.5, 34, dark);
  for (const side of [0, 1]) {
    yaw = side * Math.PI;
    if (side) {
      box(0, 6, -16, 22, 13, 0.5, dark);
      box(0, 2.75, -13, 5.1, 5.5, 0.4, 0x281913);
      for (let i = -10; i <= 10; i++)
        box(i * 0.24, 2.75, -12.78, 0.025, 5.5, 0.1, iron);
      for (const h of [0.5, 2, 4.2, 5.4])
        box(0, h, -12.69, 5.1, 0.1, 0.12, iron);
      box(0, 2.8, -12.6, 0.12, 5.6, 0.08, iron);
      for (let i = -1; i < 2; i++) windowBay(i * 1.12, 5.65, -13, 0.87, 1.45);
      for (const sign of [-1, 1]) {
        for (let j = 0; j < 4; j++)
          for (let i = 0; i < 8; i++)
            add(
              new T.SphereGeometry(0.042, 7, 5),
              sign * (0.23 + i * 0.3),
              [0.5, 2, 4.2, 5.4][j],
              -12.613,
              iron,
            );
        const ring = new T.TorusGeometry(0.17, 0.035, 8, 20);
        add(ring, sign * 0.39, 1.66, -12.56, iron);
        box(sign * 0.39, 1.86, -12.6, 0.14, 0.2, 0.25, iron);
      }
      for (const sign of [-1, 1]) {
        for (const z of [-10.85, -14.4]) pier(sign * 3.98, z, 5.45, 0.47);
        for (const x of [4, 7, 10]) pier(sign * x, -11, 2.42, 0.32);
        for (const x of [5.5, 8.5]) arch(sign * x, 2.4, -11, 1.5, 1.56, 0.32);
        box(sign * 7, 4.18, -11.3, 6, 0.42, 1, stone);
        for (let i = 0; i <= 12; i++)
          cyl(sign * (4 + i * 0.5), 4.7, -10.91, 0.08, 0.76);
        box(sign * 7, 5.1, -10.91, 6, 0.12, 0.36, edge);
        fire(sign * 3.95, 2.15, -10.1, 0.62);
        for (const z of [-3.55, -8.35]) fire(sign * 5.55, 1.62, z, 1);
      }
      arch(0, 5.45, -10.85, 4, 4.55, 0.52);
      arch(0, 5.45, -14.4, 4, 4.55, 0.52);
    }
    yaw += Math.PI / 2;
    box(0, 6, -10.35, 32, 13, 0.4, dark);
    for (let i = -2; i <= 2; i++) {
      const x = i * 4.4;
      pier(x, -6.96, 6.5, 0.48);
      pier(x, -9.82, 3.05, 0.25);
      fire(x, 1.85, -9.36, 0.49);
      if (i < 2) {
        arch(x + 2.2, 6.45, -6.96, 2.2, 3.2, 0.42);
        arch(x + 2.2, 3.05, -9.78, 2.2, 1.61, 0.23, edge);
        box(x + 2.2, 1.5, -10.08, 3.16, 3, 0.08, stone);
        windowBay(x + 2.2, 5.7, -10, 0.87, 2.7);
        arch(x + 2.2, 2.65, -7.8, 2.2, 1.85, 0.33);
      }
    }
    box(0, 4.73, -8.57, 21, 0.37, 2.65);
    for (let i = -20; i <= 20; i++) cyl(i * 0.5, 5.28, -7.3, 0.075, 0.8);
    box(0, 5.69, -7.3, 20, 0.12, 0.3, edge);
  }
  yaw = 0;
  for (let i = -2; i <= 2; i++) arch(0, 6.45, i * 4.4, 6.96, 5.86, 0.36);
  const material = finish(root, mergeGeometries(parts), fires);
  for (const [group, kind] of [
    [oak, 9],
    [metal, 5],
    [glass, 7],
  ])
    root.add(new T.Mesh(mergeGeometries(group), material(kind)));
  return root;
}
