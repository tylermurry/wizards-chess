import * as T from "three";
import { splitStatue, fall } from "../../../fracture.js";
import { actionTime, duration, scoreDelay } from "../../../camera.js";
import { ease } from "../../../duels.js";

export const release = scoreDelay + 0.64 * 5.85;

// Freeze skinned geometry once, in mesh space. Keep the original local coordinates
// for the projected artwork and leave the reflection in the object's matrix.
export function snapshot(actor, finish) {
  let skin;
  actor.traverse((o) => {
    if (o.isSkinnedMesh) skin = o;
  });
  actor.updateMatrixWorld(true);
  skin.skeleton.update();
  const geo = skin.geometry,
    a = geo.attributes,
    sk = skin.skeleton;
  const transforms = sk.bones.map((bone, i) =>
    new T.Matrix3().setFromMatrix4(
      new T.Matrix4()
        .fromArray(sk.boneMatrices, 16 * i)
        .premultiply(skin.bindMatrixInverse)
        .multiply(skin.bindMatrix),
    ),
  );
  const p = new T.Vector3(),
    n = p.clone(),
    tmp = p.clone();
  const positions = a.position.clone(),
    normals = a.normal.clone();
  const groups = new Map(),
    names = sk.bones.map((b) => b.name);
  for (let i = 0; i < a.position.count; i++) {
    skin.getVertexPosition(i, p);
    positions.setXYZ(i, p.x, p.y, p.z);
    n.setScalar(0);
    for (let k = 0; k < 4; k++) {
      const w = a.skinWeight.getComponent(i, k);
      if (w)
        n.addScaledVector(
          tmp
            .fromBufferAttribute(a.normal, i)
            .applyMatrix3(transforms[a.skinIndex.getComponent(i, k)]),
          w,
        );
    }
    n.normalize();
    normals.setXYZ(i, n.x, n.y, n.z);
  }
  const attrs = {
    position: positions,
    normal: normals,
    uv: a.uv,
    detail: a.detail,
    sideUV: a.sideUV,
    bindPoint: a.position,
  };
  for (let i = 0; i < geo.index.count; i += 3) {
    const ids = [0, 1, 2].map((j) => geo.index.getX(i + j));
    const name = names[a.skinIndex.getX(ids[0])];
    const part =
      name === "Pike_socket"
        ? "blade"
        : name === "Head"
          ? "head"
          : name === "Spine"
            ? "spine"
            : name
                .replace(/^(Foot|Shin)/, "calf")
                .replace("Thigh", "leg")
                .replace("UpperArm", "arm")
                .replace("Forearm", "fore");
    if (!groups.has(part)) groups.set(part, []);
    groups.get(part).push(...ids);
  }
  const frozen = new T.Group();
  frozen.position.copy(actor.position);
  const material = finish.clone();
  material.customProgramCacheKey = () =>
    finish.customProgramCacheKey() + "-frozen";
  material.onBeforeCompile = (shader, r) => {
    finish.onBeforeCompile(shader, r);
    shader.vertexShader =
      "attribute vec3 bindPoint;\n" +
      shader.vertexShader.replace("localP=position;", "localP=bindPoint;");
  };
  for (const [part, ids] of groups) {
    const g = new T.BufferGeometry();
    const unique = [...new Set(ids)],
      map = new Map(unique.map((v, i) => [v, i]));
    g.setIndex(ids.map((i) => map.get(i)));
    for (const [key, src] of Object.entries(attrs)) {
      const dst = new T.Float32BufferAttribute(
        unique.length * src.itemSize,
        src.itemSize,
      );
      unique.forEach((j, i) => dst.copyAt(i, src, j));
      g.setAttribute(key, dst);
    }
    const node = new T.Group();
    node.name = part;
    frozen.add(node);
    const m = new T.Mesh(g, material);
    m.applyMatrix4(skin.matrixWorld);
    m.position.sub(frozen.position);
    node.add(m);
  }
  return frozen;
}

// Sample the game's existing release delays, gravity, support and bounce once.
// Seeking always restores the same transforms, including on reverse scrubs.
export function bake(scene, victim, marble, info) {
  const group = new T.Group();
  scene.add(group);
  splitStatue(victim, marble, info.dir, group, info.aim);
  group.visible = false;
  const parts = group.children,
    rate = 60,
    count = Math.ceil((duration - release) * rate);
  const frames = new Float32Array((count + 1) * parts.length * 8);
  for (let f = 0; f <= count; f++) {
    const t = actionTime((release + f / rate) / duration);
    if (f)
      fall(
        (0.19 + 0.91 * ease((t - 0.658) / 0.084)) / rate,
        ease((t - 0.878) / 0.122),
        group,
      );
    parts.forEach((m, i) => {
      const k = 8 * (f * parts.length + i);
      m.position.toArray(frames, k);
      m.quaternion.toArray(frames, k + 3);
      frames[k + 7] = m.scale.x;
    });
  }
  const v = new T.Vector3(),
    q = new T.Quaternion();
  return {
    group,
    frames,
    seek(time) {
      const u = T.MathUtils.clamp((time - release) * rate, 0, count),
        f = Math.min(count - 1, Math.floor(u)),
        a = u - f;
      parts.forEach((m, i) => {
        const k = (f * parts.length + i) * 8,
          next = k + parts.length * 8;
        m.position.fromArray(frames, k).lerp(v.fromArray(frames, next), a);
        m.quaternion
          .fromArray(frames, k + 3)
          .slerp(q.fromArray(frames, next + 3), a);
        m.scale.setScalar(T.MathUtils.lerp(frames[k + 7], frames[next + 7], a));
      });
    },
  };
}
