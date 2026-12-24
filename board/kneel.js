import * as T from "three";
import { smooth } from "../camera.js";
const V = (...x) => new T.Vector3(...x),
  Q = () => new T.Quaternion(),
  M = () => new T.Matrix4();
const spin = (x, y = 0, z = 0) => Q().setFromEuler(new T.Euler(x, y, z));
const along = (a, b) =>
  Q().setFromUnitVectors(a.clone().normalize(), b.clone().normalize());
// Solve in the Regent's bind frame. Position the whole rig with its parent.
export function kneel(actor) {
  const bones = {},
    rest = {},
    bind = {},
    base = {};
  actor.updateMatrixWorld(true);
  actor.traverse((b) => {
    if (!b.isBone) return;
    bones[b.name] = b;
    rest[b.name] = b.getWorldPosition(V());
    bind[b.name] = b.getWorldQuaternion(Q());
    base[b.name] = b.matrixWorld.clone();
  });
  const pt = (n) => bones[n].getWorldPosition(V());
  function set(n, q) {
    const b = bones[n];
    b.quaternion
      .copy(b.parent.getWorldQuaternion(Q()).invert())
      .multiply(q)
      .multiply(bind[n]);
    b.updateMatrixWorld(true);
  }
  function limb(a, b, c, target, pole) {
    const upper = rest[b].clone().sub(rest[a]),
      lower = rest[c].clone().sub(rest[b]);
    const dir = target.clone().sub(pt(a));
    const d = Math.min(dir.length(), upper.length() + lower.length() - 0.00001);
    dir.normalize();
    const f = (upper.lengthSq() - lower.lengthSq() + d * d) / (2 * d);
    const joint = pole
      .addScaledVector(dir, -dir.dot(pole))
      .normalize()
      .multiplyScalar(Math.sqrt(Math.max(0, upper.lengthSq() - f * f)))
      .addScaledVector(dir, f);
    set(a, along(upper, joint));
    set(b, along(lower, dir.multiplyScalar(d).sub(joint)));
  }
  function cloth(n, transform) {
    const b = bones[n];
    b.matrixAutoUpdate = false;
    b.matrix
      .copy(b.parent.matrixWorld)
      .invert()
      .multiply(transform)
      .multiply(base[n]);
    b.updateMatrixWorld(true);
  }
  const blade = rest.Point.clone().sub(rest.Grip);
  const plant = V(-0.186, 0.002, 0.335);
  return (s) => {
    const fade = (a, b) => smooth((s - a) / (b - a));
    const drop = fade(0.855, 1.85),
      bow = fade(1.28, 2.11),
      ready = fade(0.63, 1.04);
    const shift = V(0.016 * drop, -0.449 * drop, 0.018 * drop);
    const pelvis = bones.Pelvis;
    pelvis.position.copy(
      pelvis.parent.worldToLocal(rest.Pelvis.clone().add(shift)),
    );
    pelvis.updateMatrixWorld(true);
    const bend = 0.12 * ready + 0.24 * bow;
    set("Body", spin(bend, -0.085 * drop));
    set("Head", spin(bend + 0.37 * bow + 0.045 * fade(2.12, 2.68)));
    const stride = fade(0.7, 1.48),
      back = fade(0.95, 1.82);
    for (const i of [1, -1]) {
      const foot = rest["Foot" + i].clone();
      const phase = i === 1 ? stride : back;
      foot.z += (i === 1 ? 0.332 : -0.336) * phase;
      foot.y +=
        0.068 * Math.sin(Math.PI * phase) + (i === 1 ? 0 : 0.067 * phase);
      limb("Thigh" + i, "Shin" + i, "Foot" + i, foot, V(0.055 * i, 0, 1));
      set("Foot" + i, spin(i === 1 ? 0 : 1.26 * back));
    }
    const tip = rest.Point.clone().lerp(plant, ready);
    tip.y += 0.047 * Math.sin(Math.PI * ready);
    const direction = blade
      .clone()
      .normalize()
      .lerp(V(0.036, -1, 0.172), ready)
      .normalize();
    const grip = tip.clone().addScaledVector(direction, -blade.length());
    limb("Arm-1", "Forearm-1", "Grip", grip, V(-0.92, -0.64, -0.52));
    set("Grip", along(blade, direction));
    const hand = rest.Palm.clone().lerp(V(0.157, 0.51, 0.34), drop);
    hand.z += 0.096 * Math.sin(Math.PI * drop);
    limb("Arm1", "Forearm1", "Palm", hand, V(0.86, -0.75, -0.5));
    set("Palm", spin(-0.66 * drop));
    // Gather the mantle about its hem as the shoulders sink. All three
    // panels share the same transform so the train stays joined at the seams.
    const cape = M().set(
      1,
      0.014 * drop,
      0,
      0,
      0,
      1 - 0.399 * drop,
      0,
      0.003 * drop,
      0,
      0.17 * drop,
      1,
      -0.111 * drop,
      0,
      0,
      0,
      1,
    );
    for (const n of ["Mantle", "Train", "Wing1", "Wing-1"]) cloth(n, cape);
    cloth(
      "Skirt",
      M().set(
        1,
        0,
        0,
        shift.x,
        0,
        1 - 0.2 * drop,
        0,
        -0.274 * drop,
        0,
        -0.42 * drop,
        1,
        0.373 * drop,
        0,
        0,
        0,
        1,
      ),
    );
  };
}
