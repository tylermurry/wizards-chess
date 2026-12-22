import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

// Static masonry shares one draw call. The warm pools are baked into vertex colors.
export function castle() {
  const hall = new T.Group(),
    parts = [],
    fires = [];
  const stone = 0x383644,
    trim = 0x625246,
    bronze = 0x936437;
  let turn = 0;
  function block(g, color, x, y, z, angle = 0) {
    g.rotateZ(angle).translate(x, y, z).rotateY(turn);
    const p = g.attributes.position,
      colors = [];
    for (let i = 0; i < p.count; i++) {
      const a = Math.abs(p.getX(i)),
        b = Math.abs(p.getZ(i)),
        h = p.getY(i);
      const d =
        (Math.max(a, b) - 6.65) ** 2 +
        (Math.min(a, b) - 3) ** 2 +
        (h - 1.8) ** 2;
      const c = new T.Color(color).multiplyScalar(
        0.46 + Math.max(0, 1 - h / 12) * 0.4,
      );
      const f = 1.1 / (0.6 + d * d * 0.25);
      colors.push(c.r + f, c.g + f * 0.26, c.b + f * 0.034);
    }
    g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    parts.push(g);
  }
  function box(x, y, z, w, h, d, c = stone, a = 0) {
    block(new T.BoxGeometry(w, h, d), c, x, y, z, a);
  }
  function rib(x, y, z, rise, span, width, color) {
    for (const sign of [-1, 1]) {
      let lastX = span,
        lastY = 0;
      for (let i = 1; i <= 12; i++) {
        const t = i / 12,
          X = span * Math.cos(t * 1.26) - span * t * 0.30582,
          Y = (rise * Math.sin(t * 1.26)) / Math.sin(1.26);
        box(
          x + (sign * (lastX + X)) / 2,
          y + (Y + lastY) / 2,
          z,
          Math.hypot(X - lastX, Y - lastY) + 0.015,
          width,
          width * 1.3,
          color,
          Math.atan2(Y - lastY, sign * (X - lastX)),
        );
        lastX = X;
        lastY = Y;
      }
    }
  }
  box(0, 13, 0, 21, 0.3, 21, 0x141423);
  for (let side = 0; side < 4; side++) {
    turn = (side * Math.PI) / 2;
    for (let row = 0; row < 6; row++) {
      for (let x = -4 - row; x <= 4 + row; x++)
        box(
          x,
          -0.14,
          -5 - row,
          0.99,
          0.24,
          0.99,
          (row + x) % 2 ? 0x3a3740 : 0x312f36,
        );
    }
    box(0, -0.19, -6.98, 14, 0.27, 6, 0x17151a);
    box(0, 6, -9.65, 20, 14, 0.35, 0x161522);
    for (const y of [0.2, 0.48, 5.3, 9.7, 10.1])
      box(0, y, -9.35, 19, 0.18, 0.38, trim);
    for (let i = -2; i <= 2; i++) {
      const x = i * 3;
      for (const s of [-1, 1]) {
        box(x + s * 0.38, 4.25, -9.37, 0.57, 5.9, 0.16, 0x263452);
        rib(x + s * 0.38, 7.2, -9.27, 1.1, 0.34, 0.1, trim);
        for (const y of [2, 4, 6, 7.2])
          box(x + s * 0.38, y, -9.26, 0.74, 0.075, 0.12, trim);
      }
      rib(x, 6.6, -9.08, 2.6, 1.23, 0.23, stone);
      if (i !== 2) rib(x + 1.5, 5, -7.15, 3.1, 1.5, 0.29, trim);
      for (const [y, r, h, c] of [
        [2.6, 0.38, 5.2, stone],
        [0.29, 0.63, 0.58, trim],
        [0.68, 0.5, 0.2, bronze],
        [4.76, 0.45, 0.16, bronze],
        [5, 0.57, 0.35, trim],
        [7.5, 0.27, 5, stone],
        [9.8, 0.46, 0.25, trim],
      ]) {
        block(new T.CylinderGeometry(r, r * 1.08, h, 10), c, x, y, -7.15);
      }
      if (Math.abs(i) !== 1) continue;
      box(x, 1.32, -6.63, 0.13, 0.14, 1, bronze);
      block(
        new T.CylinderGeometry(0.37, 0.14, 0.31, 12),
        bronze,
        x,
        1.48,
        -6.56,
      );
      fires.push(
        new T.Vector3(x, 1.87, -6.56).applyAxisAngle(
          new T.Vector3(0, 1, 0),
          turn,
        ),
      );
    }
    if (side < 2)
      for (let x = -6; x <= 6; x += 3) rib(0, 9.8, x, 2.97, 7.15, 0.34, trim);
  }
  hall.add(
    new T.Mesh(
      mergeGeometries(parts),
      new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false }),
    ),
  );
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const c = canvas.getContext("2d"),
    g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "#fff9cc");
  g.addColorStop(0.1, "#ffad39ac");
  g.addColorStop(0.35, "#ff621333");
  g.addColorStop(1, "#ff480000");
  c.fillStyle = g;
  c.fillRect(0, 0, 128, 128);
  const glow = new T.SpriteMaterial({
    map: new T.CanvasTexture(canvas),
    blending: T.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });
  const flames = fires.map((p) => {
    const sprite = new T.Sprite(glow);
    sprite.position.copy(p);
    hall.add(sprite);
    const flame = new T.Mesh(
      new T.OctahedronGeometry(0.23),
      new T.MeshBasicMaterial({ color: 0xffba38, toneMapped: false }),
    );
    flame.position.copy(p);
    hall.add(flame);
    return { sprite, flame };
  });
  hall.tick = (now, scale) =>
    flames.forEach(({ sprite, flame }, i) => {
      const t = now * 0.009 + i * 8,
        f = 1 + 0.09 * Math.sin(t) + 0.12 * Math.cos(2.73 * t);
      sprite.scale.setScalar((3 * f) / scale);
      flame.scale.set(0.76, 1.65 * f, 0.76);
      flame.rotation.z = 0.18 * Math.sin(t);
    });
  return hall;
}
