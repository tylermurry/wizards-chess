import * as T from "three";
const V = (...a) => new T.Vector3(...a);
const cache = new WeakMap();
// Cut a carved surface in its own space. Both sides share the exact same seam,
// including interpolated texture coordinates and shading at every intersection.
export function installCuts(geo, cuts) {
  if (!cache.has(geo)) cache.set(geo, cuts);
}
export function carve(geo, part) {
  if (cache.has(geo)) return cache.get(geo);
  geo.computeBoundingBox();
  const box = geo.boundingBox,
    size = box.getSize(V()),
    center = box.getCenter(V());
  const large = part === "spine" || part === "mount";
  const cuts =
    part === "oath"
      ? 8
      : large
        ? size.length() > 0.4
          ? 4
          : 2
        : /^(arm|fore|calf|leg|hoof)/.test(part)
          ? 2
          : 1;
  if (cuts === 1 || size.length() < 0.14) return [{ shell: geo }];
  const { position: p } = geo.attributes,
    idx = geo.index;
  let faces = [];
  // Keep the posed model’s projection coordinates at newly cut edges.
  const base = ["position", "normal", "uv"];
  const exterior = geo.attributes.bindPoint
    ? [...base, "detail", "sideUV", "bindPoint"]
    : geo.attributes.detail && geo.attributes.sideUV
      ? [...base, "detail", "sideUV"]
      : base;
  const vertices = Array.from({ length: p.count }, (_, i) => {
    const values = [];
    for (const key of exterior) {
      const attr = geo.attributes[key];
      for (let k = 0; k < attr.itemSize; k++)
        values.push(attr.getComponent(i, k));
    }
    return values;
  });
  for (let i = 0; i < (idx?.count ?? p.count); i += 3)
    faces.push([0, 1, 2].map((j) => vertices[idx ? idx.getX(i + j) : i + j]));
  const result = [];
  function divide(polys, depth) {
    if (!polys.length) return;
    if (depth === 0) {
      const shell = [],
        inside = [];
      for (const f of polys)
        for (let j = 2; j < f.length; j++)
          (f.cap ? inside : shell).push(...f[0], ...f[j - 1], ...f[j]);
      function surface(data, layout = base) {
        const stride = layout.reduce(
          (sum, key) => sum + geo.attributes[key].itemSize,
          0,
        );
        const g = new T.BufferGeometry(),
          buf = new T.InterleavedBuffer(new Float32Array(data), stride);
        let start = 0;
        for (const name of layout) {
          const len = geo.attributes[name].itemSize;
          g.setAttribute(
            name,
            new T.InterleavedBufferAttribute(buf, len, start),
          );
          start += len;
        }
        g.computeBoundingBox();
        return g;
      }
      if (shell.length)
        result.push({
          shell: surface(shell, exterior),
          cap: inside.length ? surface(inside) : null,
        });
      return;
    }
    const axis = (
      depth === 3
        ? V(0.22, 1, -0.17)
        : depth === 2
          ? V(0.92, 0.37, -0.46)
          : size.z > size.y
            ? V(0.29, -0.32, 1)
            : V(-0.38, 1, 0.34)
    ).normalize();
    const offset =
      center.dot(axis) + size.length() * (depth === 2 ? 0.021 : -0.024);
    const distance = (a) =>
      axis.x * a[0] + axis.y * a[1] + axis.z * a[2] - offset;
    const halves = [[], []],
      segments = [];
    for (const face of polys) {
      const d = face.map(distance);
      if (d.every((x) => x >= 0)) {
        halves[0].push(face);
        continue;
      }
      if (d.every((x) => x <= 0)) {
        halves[1].push(face);
        continue;
      }
      const sides = [[], []],
        edge = [];
      for (let i = 0; i < face.length; i++) {
        const a = face[i],
          j = (i + 1) % face.length,
          b = face[j];
        if (d[i] >= 0) sides[0].push(a);
        if (d[i] <= 0) sides[1].push(a);
        if (d[i] === 0) edge.push(a);
        if (d[i] * d[j] < 0) {
          const f = d[i] / (d[i] - d[j]),
            v = a.map((x, k) => x + (b[k] - x) * f);
          sides[0].push(v);
          sides[1].push(v);
          edge.push(v);
        }
      }
      if (edge.length === 2) segments.push(edge);
      sides.forEach((s, k) => {
        s.cap = face.cap;
        halves[k].push(s);
      });
    }
    if (segments.length) {
      const mid = V();
      for (const [a, b] of segments) mid.add(V(...a)).add(V(...b));
      mid.multiplyScalar(0.5 / segments.length);
      for (const [a, b] of segments)
        for (let i = 0; i < 2; i++) {
          const normal = axis.clone().multiplyScalar(i ? 1 : -1);
          const tri = [mid, V(...a), V(...b)].map((v) => [
            ...v.toArray(),
            ...normal.toArray(),
            v.x + v.y * 0.41,
            v.z + v.y * 0.52,
          ]);
          if (
            V(...a)
              .sub(mid)
              .cross(V(...b).sub(mid))
              .dot(normal) < 0
          )
            tri.reverse();
          tri.cap = true;
          halves[i].push(tri);
        }
    }
    halves.forEach((h) => divide(h, depth - 1));
  }
  divide(faces, Math.log2(cuts));
  cache.set(geo, result);
  return result;
}
export function prepareBreak(unit) {
  unit.traverseVisible((m) => {
    if (m.isMesh && !m.material.transparent) carve(m.geometry, m.parent.name);
  });
}
export function splitStatue(unit, marble, dir, group, hit) {
  unit.awaken?.();
  unit.updateWorldMatrix(true, true);
  const random = unit.fragmentRandom ?? Math.random;
  const anchors = new Map(),
    pieces = [];
  const center = unit.position,
    origin = hit || center.clone().setY(0.68);
  unit.traverseVisible((m) => {
    if (!m.isMesh || m.material.transparent) return;
    const part = m.parent.name;
    for (const cut of carve(m.geometry, part)) {
      // Keep every inlay attached to its crown or weapon.
      const rigid = ["diadem", "blade", "head"].includes(part);
      let piece = rigid && anchors.get(m.parent);
      if (!piece) {
        piece = new T.Group();
        piece.name = part;
        pieces.push(piece);
        if (rigid) anchors.set(m.parent, piece);
      }
      for (const [geometry, material] of [
        [cut.shell, m.material],
        [cut.cap, marble],
      ]) {
        if (!geometry) continue;
        const surface = new T.Mesh(geometry, material);
        surface.castShadow = surface.receiveShadow = true;
        surface.applyMatrix4(m.matrixWorld);
        if (cut.contact) {
          if (geometry === cut.shell) surface.contact = cut.contact;
          else surface.interior = true;
        }
        piece.add(surface);
      }
    }
  });
  for (const piece of pieces) {
    const box = new T.Box3().setFromObject(piece);
    box.getCenter(piece.position);
    const d = piece.position.clone().sub(origin);
    const length = d.length(),
      energy = Math.exp(-length * 3);
    for (const child of piece.children) child.position.sub(piece.position);
    const radial = piece.position.clone().sub(center).setY(0);
    const lateral = V(dir.z, 0, -dir.x);
    const roll = random() - 0.5;
    const foot = /^(hoof|calf)/.test(piece.name);
    piece.delay = hit
      ? Math.min(0.32, length * 0.31) + (foot ? 0.065 : 0)
      : length * 0.09;
    piece.v = radial
      .multiplyScalar(1.24)
      .addScaledVector(dir, 0.26 + 0.69 * energy)
      .addScaledVector(lateral, roll * 0.43)
      .addScaledVector(d.normalize(), 0.36 * energy);
    piece.v.y = 0.04 + 0.44 * energy + roll * 0.14;
    piece.spin = V(dir.z, 0, -dir.x)
      .multiplyScalar(1.6 + energy * 4)
      .add(V(roll * 5, random() * 3 - 1.5, random() * 4 - 2));
    if (piece.name === "blade") piece.spin.multiplyScalar(1.35);
    // Use the actual carved profile for contact with the board, particularly
    // for long narrow weapons whose bounding boxes extend far beyond the blade.
    const support = [],
      point = V();
    for (const child of piece.children) {
      child.updateMatrix();
      if (child.interior) continue;
      if (child.contact) {
        for (let j = 0; j < child.contact.length; j += 3) {
          point.fromArray(child.contact, j).applyMatrix4(child.matrix);
          support.push(point.x, point.y, point.z);
        }
        continue;
      }
      const pos = child.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        point.fromBufferAttribute(pos, i).applyMatrix4(child.matrix);
        support.push(point.x, point.y, point.z);
      }
    }
    piece.support = new Float32Array(support);
    group.add(piece);
  }
  unit.visible = false;
}
const rotation = new T.Matrix4();
export function fall(dt, k, group) {
  for (const m of group.children) {
    let step = dt;
    if (m.delay > 0) {
      m.delay -= dt;
      if (m.delay >= 0) continue;
      step = -m.delay;
    }
    m.v.y -= step * 9.8;
    m.position.addScaledVector(m.v, step);
    m.rotation.x += m.spin.x * step;
    m.rotation.y += m.spin.y * step;
    m.rotation.z += m.spin.z * step;
    const e = rotation.makeRotationFromQuaternion(m.quaternion).elements;
    const a = m.support;
    let floor = 0;
    for (let i = 0; i < a.length; i += 3)
      floor = Math.max(
        floor,
        -(e[1] * a[i] + e[5] * a[i + 1] + e[9] * a[i + 2]),
      );
    m.scale.setScalar(1 - k);
    floor *= m.scale.x;
    if (m.position.y < floor) {
      m.position.y = floor;
      m.v.y = Math.abs(m.v.y) * 0.18;
      m.v.x *= 0.69;
      m.v.z *= 0.69;
      m.spin.multiplyScalar(0.62);
    }
  }
}
// Geometry is shared by every instance of the same carving.
export function sweep(group) {
  group.clear();
}
