import * as T from "three";
import { installCuts } from "../fracture.js";

function unpack({ array, stride, layout }) {
  const g = new T.BufferGeometry(),
    b = new T.InterleavedBuffer(array, stride);
  for (const [name, size, offset] of layout)
    g.setAttribute(name, new T.InterleavedBufferAttribute(b, size, offset));
  g.computeBoundingBox();
  g.computeBoundingSphere();
  return g;
}

// Each board surface is shared by both finishes and every promoted copy.
// A missing or blocked worker leaves the normal synchronous carve available.
export function warmCuts(board) {
  let worker;
  try {
    worker = new Worker("oath-worker.js");
    const surfaces = [];
    worker.onerror = () => worker.terminate();
    worker.onmessage = ({ data: { id, cuts } }) => {
      installCuts(
        surfaces[id],
        cuts.map(({ shell, cap, contact }) => ({
          shell: unpack(shell),
          cap: cap && unpack(cap),
          contact,
        })),
      );
      if (id === surfaces.length - 1) worker.terminate();
    };
    for (const role of "prbnq") {
      for (const mesh of board.piece(role, "w").restPose.children) {
        const g = mesh.geometry,
          attributes = {};
        for (const name of ["position", "normal", "uv", "detail", "sideUV"]) {
          let a = g.attributes[name];
          if (!a) continue;
          if (a.isInterleavedBufferAttribute) a = a.clone();
          attributes[name] = {
            array: a.array,
            itemSize: a.itemSize,
            normalized: a.normalized,
          };
        }
        worker.postMessage({
          id: surfaces.push(g) - 1,
          attributes,
          index: g.index?.array,
        });
      }
    }
  } catch {
    worker?.terminate();
  }
}
