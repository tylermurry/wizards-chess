// Classify whole connected panels using the export bounds in millimeters.
export function mark(g, role) {
  const { position: p, detail: d } = g.attributes,
    idx = g.index.array;
  const parent = Int32Array.from({ length: p.count }, (_, i) => i);
  function root(i) {
    while (parent[i] !== i) {
      parent[i] = parent[parent[i]];
      i = parent[i];
    }
    return i;
  }
  for (let i = 0; i < idx.length; i += 3) {
    const a = root(idx[i]);
    parent[root(idx[i + 1])] = a;
    parent[root(idx[i + 2])] = a;
  }
  const groups = new Map();
  for (let j = 0; j < p.count; j++) {
    const id = root(j);
    if (!groups.has(id))
      groups.set(id, [
        d.getX(j),
        Infinity,
        -Infinity,
        Infinity,
        -Infinity,
        Infinity,
        -Infinity,
      ]);
    const row = groups.get(id);
    for (const [k, v] of [p.getX(j), p.getY(j), p.getZ(j)].entries()) {
      row[k * 2 + 1] = Math.min(row[k * 2 + 1], Math.round(v * 1000));
      row[k * 2 + 2] = Math.max(row[k * 2 + 2], Math.round(v * 1000));
    }
  }
  const labels = new Map();
  for (const [id, [m, l, r, b, t, z, f]] of groups) {
    let id2 = 0;
    // 1: decorated shell, 2: sword fittings, 3: plain royal plates.
    if (role === "b" && [11, 22, 25].includes(m)) id2 = 1;
    if (role === "r" && m === 16 && l < 0 && r > 0 && t > 830) id2 = 1;
    if (role === "q" || role === "k") {
      const king = role === "k";
      if (
        king &&
        (m === 21 ||
          (m === 11 &&
            ((b < 450 && t > 820) || (l < 0 && r > 0 && b > 860 && b < 900))))
      )
        id2 = 1;
      if (
        !king &&
        ((m === 11 && b < 200 && t > 740) || (m === 13 && b < 180 && t > 740))
      )
        id2 = 1;
      if (
        m === 2 &&
        (t - b > 280 ||
          b < 60 ||
          (king && l > -55 && r < 70 && b > 410 && t < 870 && z > 98))
      )
        id2 = 1;
      if (m === 5 || (m === 2 && l < -50 && f > 128 && b > 480 && t < 830))
        id2 = 2;
      if (king && m === 11 && l < 0 && r > 0 && b >= 480 && b < 600) id2 = 3;
      if (king && m === 24) id2 = 1;
      if (
        id2 === 0 &&
        (m === 1 || m === 11 || m === 13) &&
        b > 690 &&
        t < 1120 &&
        (l > 45 || r < -45)
      )
        id2 = 3;
    }
    if (
      role === "k" &&
      m === 11 &&
      b < 410 &&
      t > 1000 &&
      (l > 150 || r < -150)
    )
      id2 = 4;
    if (
      role === "k" &&
      m === 2 &&
      b > 360 &&
      b < 405 &&
      t > 680 &&
      t < 720 &&
      (l > 230 || r < -230)
    )
      id2 = 5;
    labels.set(id, id2);
  }
  // Store the panel in the fractional part of the float material ID.
  // All labels are below 8 so rounding still gives the original material.
  // This also preserves the label through capture and worker cut buffers.
  for (let j = 0; j < p.count; j++)
    d.setX(j, d.getX(j) + labels.get(root(j)) / 16);
}
