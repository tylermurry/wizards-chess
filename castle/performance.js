import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

// The board is fixed. Piece picking is independent of these tile and rail meshes.
export function batchBoard(scene) {
  const groups = new Map();
  for (const m of scene.children) {
    if (!m.isMesh || !m.receiveShadow || m.material.transparent) continue;
    const bucket = groups.get(m.material) || [];
    bucket.push(m);
    groups.set(m.material, bucket);
  }
  for (const [material, meshes] of groups) {
    if (meshes.length < 2) continue;
    const geometries = meshes.map((m) => {
      m.updateMatrix();
      const geometry = m.geometry.index
        ? m.geometry.toNonIndexed()
        : m.geometry.clone();
      return geometry.applyMatrix4(m.matrix);
    });
    const combined = new T.Mesh(mergeGeometries(geometries), material);
    combined.receiveShadow = true;
    combined.matrixAutoUpdate = false;
    scene.remove(...meshes);
    scene.add(combined);
  }
}

// Share the contact-shadow quads between all resting warriors.
// During combat the rig owns its feet again so animation and fractures keep their exact poses.
export function roomBudget(renderer, scene, people) {
  let instanced,
    previous = null,
    wasMoving = true,
    last = 0,
    over = 0,
    under = 0;
  const flat = [];
  const shadows = renderer.shadowMap;
  function release() {
    if (instanced) instanced.visible = false;
    for (const mesh of flat) mesh.visible = true;
    flat.length = 0;
    previous = null;
    wasMoving = true;
    shadows.autoUpdate = true;
    last = over = under = 0;
  }
  function idle() {
    people.updateWorldMatrix(true, true);
    for (const unit of people.children)
      for (const child of unit.children) {
        if (
          child.isMesh &&
          child.material.transparent &&
          child.geometry.type === "PlaneGeometry" &&
          child.visible
        )
          flat.push(child);
      }
    if (!flat.length) return;
    if (!instanced) {
      instanced = new T.InstancedMesh(flat[0].geometry, flat[0].material, 96);
      scene.add(instanced);
    }
    instanced.count = flat.length;
    flat.forEach((mesh, i) => {
      instanced.setMatrixAt(i, mesh.matrixWorld);
      mesh.visible = false;
    });
    instanced.instanceMatrix.needsUpdate = true;
    instanced.computeBoundingSphere();
    instanced.visible = true;
  }
  function update(state, now) {
    const moving = !["play", "thinking"].includes(state);
    const changed = previous !== people.children[0];
    if (moving || changed || wasMoving) {
      if (flat.length) release();
      if (!moving) idle();
      previous = people.children[0];
      shadows.needsUpdate = true;
    }
    shadows.autoUpdate = false;
    wasMoving = moving;
    // Use actual headset refresh when available. Leave the centre of the board sharp.
    const xr = renderer.xr,
      hz = xr.getSession()?.frameRate;
    if (hz && last && now - last < 250) {
      if (now - last > 1450 / hz) {
        over++;
        under = 0;
      } else {
        over = Math.max(0, over - 0.12);
        under++;
      }
      if (over >= 4 || under > hz * 5) {
        xr.setFoveation(
          T.MathUtils.clamp(
            xr.getFoveation() + (over >= 4 ? 0.12 : -0.04),
            0.35,
            1,
          ),
        );
        over = under = 0;
      }
    }
    last = now;
  }
  return { update, release };
}
