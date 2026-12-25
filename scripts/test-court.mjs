import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DefaultLoadingManager } from "three";
import {
  geometry,
  prelate,
} from "../docs/production/solstice-export-r01/bundle/prelate.js";
import { queen } from "../docs/production/lily-export-r01/bundle/queen.js";
import { king } from "../docs/production/regent-export-r01/bundle/king.js";
import { courtSurface } from "../board/court.js";

// Run the production loaders against the committed models without a server.
globalThis.ProgressEvent ??= class extends Event {};
DefaultLoadingManager.setURLModifier(
  (file) =>
    "data:model/gltf-binary;base64," +
    readFileSync(new URL("../dist/" + file, import.meta.url)).toString(
      "base64",
    ),
);
for (const [role, file, loader] of [
  ["p", "rank"],
  ["p", "pawn", prelate],
  ["q", "lily", queen],
  ["k", "regent", king],
  ["r", "lion", prelate],
  ["b", "solstice", prelate],
]) {
  for (const suffix of role === "p" ? [""] : ["", "-cinematic"]) {
    const name = file + suffix;
    const { geometry: g, skeleton } = loader
      ? (await loader(name, null)).model.getObjectByProperty(
          "isSkinnedMesh",
          true,
        )
      : { geometry: await geometry(name) };
    const kinds = Array.from({ length: g.attributes.detail.count }, (_, i) =>
      g.attributes.detail.getX(i),
    );
    const result = courtSurface(g, role, skeleton);
    const { detail, skinIndex, skinWeight } = result.attributes;
    const panels = new Set();
    for (let i = 0; i < detail.count; i++) {
      const raw = detail.getX(i),
        kind = Math.round(raw);
      if (i < kinds.length) assert.equal(kind, kinds[i]);
      else assert.ok(kind === 26 || kind === 27);
      panels.add((raw - kind) * 16);
      if (kind === 26 || kind === 27) {
        assert.equal(skeleton.bones[skinIndex.getX(i)].name, "Body");
        assert.equal(skinWeight.getX(i), 1);
      }
    }
    const expected = {
      p: [0],
      q: [0, 1, 2, 3],
      k: [0, 1, 2, 3, 4, 5],
      b: [0, 1],
      r: [0, 1],
    };
    assert.deepEqual(panels, new Set(expected[role]), name);
    if (role === "p")
      assert.equal(
        (g.index.count - result.index.count) / 3,
        file === "rank" ? 192 : 1088,
        name,
      );
    else if (role === "q") assert.ok(detail.count > kinds.length, name);
    else assert.equal(result.index.count, g.index.count, name);
  }
}
console.log(
  "Court panels, queen collar weights and pawn fittings passed on board and cinematic models",
);

// Exercise the same message boundary as a browser worker, including transfer
// of shared interleaved attributes. Compare a mirrored, two-skin Outrider.
import { MeshStandardMaterial, Scene, Vector3 } from "three";
import { mounted } from "../docs/production/dawn-export-r01/bundle/dawn.js";
import { freezeDefender } from "../board/fragments.js";
import { simulate, prepareDebris } from "../board/fight-bake.js";
import { release } from "../docs/production/sun-capture-r01/debris.js";
import { duration } from "../camera.js";
const { model } = await mounted("dawn-cinematic", null);
model.position.set(1.5, 0, -2.5);
model.rotation.y = 0.73;
model.scale.x *= -1;
const shell = new MeshStandardMaterial(),
  marble = new MeshStandardMaterial();
function prepare() {
  return prepareDebris(new Scene(), freezeDefender(model, shell), marble, {
    dir: new Vector3(1, 0, 0),
    aim: new Vector3(1.4, 0.7, -2.5),
  });
}
const fallback = prepare();
const previous = globalThis.Worker;
globalThis.Worker = class {
  postMessage(message) {
    const { data, buffers } = simulate(structuredClone(message));
    this.onmessage({ data: structuredClone(data, { transfer: buffers }) });
  }
  terminate() {}
};
const worker = prepare();
globalThis.Worker = previous;
assert(worker.group && !worker.group.visible);
assert(!fallback.group);
for (const t of [release, release + 0.215, duration, release + 0.61]) {
  worker.seek(t);
  fallback.seek(t);
  function sample({ group }) {
    group.updateMatrixWorld(true);
    return group.children.map((piece) =>
      piece.children.map((m) => [
        m.matrixWorld.elements,
        m.material === marble,
        m.geometry.index?.count,
        Object.entries(m.geometry.attributes).map(([name, a]) => [
          name,
          a.count,
          a.getX(0),
        ]),
      ]),
    );
  }
  assert.deepEqual(sample(worker), sample(fallback));
}
worker.dispose();
fallback.dispose();
console.log(
  "Mounted fragment transforms and surfaces match synchronous playback",
);
