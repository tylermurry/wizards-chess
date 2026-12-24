import { dressRig, courtFinish, courtSurface } from "./court.js";
import * as T from "three";
import * as rook from "../docs/production/lion-export-r01/bundle/lion.js";
import * as knight from "../docs/production/dawn-export-r01/bundle/dawn.js";
import * as bishop from "../docs/production/solstice-export-r01/bundle/prelate.js";
import * as queen from "../docs/production/lily-export-r01/bundle/queen.js";
import * as king from "../docs/production/regent-export-r01/bundle/king.js";
import { makeMotion, posePlayer } from "./travel.js";

async function pawnFinishes() {
  const maps = await Promise.all(
    ["p", "sun", "upper", "lower"].map(async (file) => {
      const map = await new T.TextureLoader().loadAsync(file + ".png");
      map.colorSpace = T.SRGBColorSpace;
      map.flipY = false;
      map.anisotropy = 8;
      return map;
    }),
  );
  return [false, true].map((dark) => bishop.finish(dark, ...maps));
}

// A single copy of each posed surface serves every idle instance, including
// promotions. The active rig retains its own attributes and skin weights.
function stationary(skin) {
  const geometry = skin.geometry.clone();
  const { position, normal } = geometry.attributes;
  const point = new T.Vector3(),
    tip = new T.Vector3();
  for (let i = 0; i < position.count; i++) {
    point.fromBufferAttribute(position, i);
    tip.fromBufferAttribute(normal, i).add(point);
    skin.applyBoneTransform(i, point).applyMatrix4(skin.matrixWorld);
    skin
      .applyBoneTransform(i, tip)
      .applyMatrix4(skin.matrixWorld)
      .sub(point)
      .normalize();
    position.setXYZ(i, point.x, point.y, point.z);
    normal.setXYZ(i, tip.x, tip.y, tip.z);
  }
  geometry.deleteAttribute("skinIndex");
  geometry.deleteAttribute("skinWeight");
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  return geometry;
}

async function role(id, file, loader, finishes) {
  const [{ model, clip }, materials, rank] = await Promise.all([
    loader(file, null),
    finishes(),
    id === "p" ? bishop.geometry("rank") : null,
  ]);
  const play = posePlayer(model, clip);
  play(0);
  model.updateMatrixWorld(true);
  const skins = [];
  model.traverse((o) => {
    if (o.isSkinnedMesh) skins.push(o);
  });
  const surfaces = rank
    ? [courtSurface(rank, id)]
    : skins.map((s) => courtSurface(stationary(s), id));
  dressRig(model, id);
  for (const [index, material] of materials.entries()) {
    // Royal shaders share generic export keys but have different uniforms.
    courtFinish(material, id, Boolean(index));
    material.customProgramCacheKey = () => "board-" + id + index;
  }
  return { model, skins, play, surfaces, materials };
}

export async function loadReviewBoard(captureLoader) {
  // The Prelate loader retains the Sun Guard and Bastion material indices
  // and merges a single skeleton. The Outrider has two synchronized skins.
  const [p, r, n, b, q, k] = await Promise.all([
    role("p", "pawn", bishop.prelate, pawnFinishes),
    role("r", "lion", bishop.prelate, rook.finishes),
    role("n", "dawn", knight.mounted, knight.finishes),
    role("b", "solstice", bishop.prelate, bishop.finishes),
    role("q", "lily", queen.queen, queen.finishes),
    role("k", "regent", king.king, king.finishes),
  ]);
  const roles = { p, r, n, b, q, k };
  return {
    capture: captureLoader ? await captureLoader(roles) : null,
    piece(type, color) {
      const u = new T.Group(),
        role = roles[type];
      u.typeId = type;
      u.mount = type === "n";
      u.finish = role.materials[Number(color === "b")];
      u.restPose = new T.Group();
      for (const surface of role.surfaces) {
        const mesh = new T.Mesh(surface, u.finish);
        mesh.castShadow = mesh.receiveShadow = true;
        u.restPose.add(mesh);
      }
      u.add(u.restPose);
      return u;
    },
    motion(unit, ...args) {
      return makeMotion(roles[unit.typeId], unit, ...args);
    },
  };
}
