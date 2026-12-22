import assert from "node:assert/strict";
import * as T from "three";
import { batchBoard, roomBudget } from "./performance.js";

const scene = new T.Scene(),
  people = new T.Group();
const tile = new T.Mesh(new T.BoxGeometry(), new T.MeshStandardMaterial());
tile.receiveShadow = true;
const next = tile.clone();
next.position.x = 1;
scene.add(tile, next);
batchBoard(scene);
assert.equal(scene.children.length, 1);
const board = scene.children[0];
board.geometry.computeBoundingBox();
assert.equal(board.geometry.boundingBox.max.x, 1.5);
assert.ok(board.receiveShadow);

scene.add(people);
const shadow = new T.Mesh(
  new T.PlaneGeometry(),
  new T.MeshBasicMaterial({ transparent: true }),
);
const unit = new T.Group();
unit.add(shadow);
people.add(unit, unit.clone());
let strength = 0.55;
const renderer = {
  shadowMap: { autoUpdate: true },
  xr: {
    getSession: () => ({ frameRate: 90 }),
    getFoveation: () => strength,
    setFoveation: (n) => (strength = n),
  },
};
const budget = roomBudget(renderer, scene, people);
budget.update("play", 1);
const batch = scene.children.find((o) => o.isInstancedMesh);
assert.equal(batch.count, 2);
assert.ok(!shadow.visible && batch.visible);
renderer.shadowMap.needsUpdate = false;
for (let i = 1; i <= 4; i++) budget.update("play", 1 + i * 22);
assert.ok(strength > 0.55);
assert.equal(renderer.shadowMap.needsUpdate, false);
const peak = strength;
for (let i = 1; i <= 452; i++) budget.update("play", 89 + i * 11);
assert.ok(strength < peak);
budget.update("combat", 5100);
assert.ok(shadow.visible && !batch.visible && renderer.shadowMap.needsUpdate);
people.remove(people.children[1]);
budget.update("play", 5111);
assert.equal(batch.count, 1);
budget.release();
assert.ok(shadow.visible && !batch.visible && renderer.shadowMap.autoUpdate);
console.log(
  "Board batching, shadow restoration and simulated 90 Hz foveation response passed",
);
