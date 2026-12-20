import * as T from "three";
// Partition each posed sculpture into local cells. Preserve original surface UVs,
// trim and normals. Recessed stone cores give the fractured shells volume.
export function splitStatue(unit, marble, dir, group) {
  unit.updateWorldMatrix(true, true);
  const cells = new Map(),
    p = new T.Vector3(),
    center = new T.Vector3(),
    o = unit.position;
  const local = new T.Matrix4().makeRotationY(-unit.rotation.y);
  unit.traverse((mesh) => {
    if (!mesh.isMesh || mesh.material.transparent) return;
    const geo = mesh.geometry,
      attr = geo.attributes,
      indices = geo.index,
      normalMatrix = new T.Matrix3().getNormalMatrix(mesh.matrixWorld);
    for (let i = 0; i < (indices?.count ?? attr.position.count); i += 3) {
      const ids = indices
        ? [indices.getX(i), indices.getX(i + 1), indices.getX(i + 2)]
        : [i, i + 1, i + 2];
      center.set(0, 0, 0);
      for (let k of ids) center.add(p.fromBufferAttribute(attr.position, k));
      center
        .multiplyScalar(1 / 3)
        .applyMatrix4(mesh.matrixWorld)
        .sub(o)
        .applyMatrix4(local);
      let key = [
        Math.floor(center.x * 3 + 0.1),
        Math.floor(center.y * 3.4 + center.x * 0.54),
        Math.floor(center.z * 3 + center.y * 0.4),
      ].join("/");
      if (!cells.has(key)) cells.set(key, new Map());
      let cell = cells.get(key);
      if (!cell.has(mesh.material))
        cell.set(mesh.material, { position: [], normal: [], uv: [] });
      const data = cell.get(mesh.material);
      for (let k of ids) {
        p.fromBufferAttribute(attr.position, k).applyMatrix4(mesh.matrixWorld);
        data.position.push(p.x, p.y, p.z);
        p.fromBufferAttribute(attr.normal, k).applyNormalMatrix(normalMatrix);
        data.normal.push(p.x, p.y, p.z);
        data.uv.push(attr.uv.getX(k), attr.uv.getY(k));
      }
    }
  });
  for (let cell of cells.values()) {
    let piece = new T.Group();
    for (let [mat, data] of cell) {
      let geo = new T.BufferGeometry();
      for (let key in data)
        geo.setAttribute(
          key,
          new T.Float32BufferAttribute(data[key], key === "uv" ? 2 : 3),
        );
      const shell = new T.Mesh(geo, mat);
      shell.userData.shard = true;
      piece.add(shell);
    }
    let box = new T.Box3().setFromObject(piece),
      size = box.getSize(new T.Vector3());
    box.getCenter(piece.position);
    for (let child of piece.children) child.position.sub(piece.position);
    const core = new T.Mesh(new T.DodecahedronGeometry(1), marble);
    core.userData.shard = true;
    core.scale.copy(size).multiplyScalar(0.39);
    piece.add(core);
    piece.rad = Math.min(0.13, size.length() * 0.21);
    piece.v = piece.position.clone().sub(o);
    piece.v.y = 0;
    piece.v.multiplyScalar(3.5).addScaledVector(dir, 0.2 + Math.random() * 1.4);
    piece.v.y = 0.42 + Math.random() * 1.6;
    group.add(piece);
  }
}
export function sweep(group) {
  group.traverse((m) => {
    if (m.userData.shard) m.geometry.dispose();
  });
  group.clear();
}
