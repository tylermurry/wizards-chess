// The rank mesh is shared by both armies. Leave the approved index buffer intact.
export function withoutStraps(source) {
  const { position: p, detail: d } = source.attributes;
  const index = source.index.array,
    keep = [],
    counts = new Map();
  function fitting(i) {
    const kind = d.getX(i),
      x = Math.abs(p.getX(i)),
      y = p.getY(i),
      z = p.getZ(i);
    const band =
      y > 0.125 && y < 0.143 ? "ankle" : y > 0.229 && y < 0.247 ? "calf" : null;
    if (
      !band ||
      x < 0.04 ||
      x > 0.142 ||
      Math.abs(z) > 0.1 ||
      ![2, 5].includes(kind)
    )
      return null;
    return [Math.sign(p.getX(i)), band, kind === 5 ? "strap" : "stud"].join(
      "/",
    );
  }
  for (let i = 0; i < index.length; i += 3) {
    const a = index[i],
      b = index[i + 1],
      c = index[i + 2],
      label = fitting(a);
    if (label !== fitting(b) || label !== fitting(c))
      throw Error("Unexpected boundary in pawn fittings");
    if (label) counts.set(label, (counts.get(label) || 0) + 1);
    else keep.push(a, b, c);
  }
  if (counts.size !== 8)
    throw Error("Expected two straps and studs on each leg");
  const result = source.clone().setIndex(keep);
  // Lift baked strap occlusion on the greave rings, retaining the boot seam.
  const detail = result.attributes.detail;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i);
    if (
      d.getX(i) === 12 &&
      ((y > 0.106 && y < 0.143) || (y > 0.232 && y < 0.247))
    ) {
      detail.setY(i, Math.max(d.getY(i), y < 0.12 ? 0.83 : 0.97));
    }
  }
  return result;
}
