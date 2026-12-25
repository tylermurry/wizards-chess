import { simulate } from "./fight-bake.js";
import * as T from "three";
import { ConvexHull } from "three/addons/math/ConvexHull.js";
import { carve } from "../fracture.js";

// Only extreme points can touch a plane, regardless of a chunk's rotation.
// Keep the full rendered surface and send a much smaller floor contact set.
function support(shell, cap) {
  const points = [];
  for (const geo of [shell, cap]) {
    if (!geo) continue;
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++)
      points.push(new T.Vector3().fromBufferAttribute(p, i));
  }
  const hull = new ConvexHull().setFromPoints(points);
  const vertices = new Set();
  for (const f of hull.faces) {
    let e = f.edge;
    do {
      vertices.add(e.head().point);
      e = e.next;
    } while (e !== f.edge);
  }
  if (vertices.size < 4) return null;
  const xyz = new Float32Array(vertices.size * 3);
  let i = 0;
  for (const v of vertices) {
    v.toArray(xyz, i);
    i += 3;
  }
  return xyz;
}
self.onmessage = ({ data }) => {
  if (data.fight) {
    const result = simulate(data);
    self.postMessage(result.data, result.buffers);
    return;
  }
  const { id, attributes, index } = data;
  const geo = new T.BufferGeometry();
  for (const [name, { array, itemSize, normalized }] of Object.entries(
    attributes,
  ))
    geo.setAttribute(name, new T.BufferAttribute(array, itemSize, normalized));
  if (index) geo.setIndex(new T.BufferAttribute(index, 1));
  const buffers = [];
  function pack(g) {
    if (!g) return null;
    const { array, stride } = g.attributes.position.data;
    buffers.push(array.buffer);
    return {
      array,
      stride,
      layout: Object.entries(g.attributes).map(([name, a]) => [
        name,
        a.itemSize,
        a.offset,
      ]),
    };
  }
  const cuts = carve(geo, "oath").map(({ shell, cap }) => {
    let contact = null;
    try {
      contact = support(shell, cap);
    } catch {
      /* Degenerate shards use all vertices. */
    }
    if (contact) buffers.push(contact.buffer);
    return { shell: pack(shell), cap: pack(cap), contact };
  });
  self.postMessage({ id, cuts }, buffers);
};
