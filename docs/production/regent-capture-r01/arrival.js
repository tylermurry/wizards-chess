import { performancePose } from "../lily-replay-r03/motion.js";
import * as T from "three";
import { smooth } from "../../../camera.js";
import { clamp, pulse } from "../../../duels.js";
const V = (...v) => new T.Vector3(...v),
  Q = () => new T.Quaternion();
const spin = (x, y = 0, z = 0) => Q().setFromEuler(new T.Euler(x, y, z));
const up = V(0, 1, 0);
export function regentRig(actor) {
  actor.updateMatrixWorld(true);
  const bones = {},
    bindQ = {},
    bindP = {},
    offset = {};
  actor.traverse((b) => {
    if (!b.isBone) return;
    bones[b.name] = b;
    bindQ[b.name] = b.getWorldQuaternion(Q());
    bindP[b.name] = b.getWorldPosition(V());
    offset[b.name] = b.position.clone();
  });
  const point = (n) => bones[n].getWorldPosition(V());
  function set(n, q, shift = V()) {
    const b = bones[n],
      inv = b.parent.getWorldQuaternion(Q()).invert();
    b.position.copy(offset[n]).add(shift.applyQuaternion(inv));
    b.quaternion.copy(inv).multiply(q).multiply(bindQ[n]);
    b.updateMatrixWorld(true);
  }
  const along = (a, b) =>
    Q().setFromUnitVectors(a.clone().normalize(), b.clone().normalize());
  return (u, time, info, start, elapsed) => {
    const t = Math.min(time, 0.639);
    const fade = (a, b) => smooth((elapsed - a) / (b - a));
    const recovery = fade(4.79, 5.66),
      settle = fade(6.85, 7.81),
      stride = clamp((elapsed - 5.28) / 2.4) * 5,
      march = fade(5.25, 5.59) * (1 - fade(7.32, 7.68)),
      turnHome = fade(6.74, 7.66),
      distance = start.distanceTo(info.b);
    actor.position.setScalar(0);
    actor.quaternion.identity();
    actor.updateMatrixWorld(true);
    const solo = info.solo;
    let [sec, x, y, z, dx, dy, dz, turn, lean, tilt, weight, free] =
      performancePose(solo ? info.seconds : t, solo);
    if (recovery) {
      x += (-0.186 - x) * recovery;
      y += (0.679 - y) * recovery;
      z += (0.146 - z) * recovery;
      dx += (0.31 - dx) * recovery;
      dy += (-0.91 - dy) * recovery;
      dz += (0.29 - dz) * recovery;
      turn *= 1 - recovery;
      lean *= 1 - recovery;
      tilt *= 1 - recovery;
      weight *= 1 - recovery;
      free *= 1 - recovery;
      y += 0.05 * march;
      z += 0.05 * march;
    }
    const ramp = (a, b) => smooth((t - a) / (b - a));
    const ready = solo ? smooth(sec / 0.6) : ramp(0.008, 0.12) * (1 - settle);
    const phase = solo ? -1 : (t - 0.018) / 0.058;
    const walk = solo ? 0 : ready * (1 - ramp(0.15, 0.264));
    const sway =
      Math.cos(Math.PI * (phase - 0.43)) * walk +
      march * Math.sin(Math.PI * stride);
    const yaw = solo ? 0 : info.yaw;
    const angle = solo
      ? 0
      : Math.atan2(Math.sin(u.home - yaw), Math.cos(u.home - yaw));
    const facing = spin(0, angle * (1 - ramp(0.028, 0.19) + turnHome));
    const travel = 0.269 * (0.55 * clamp(phase / 4) + 0.45 * smooth(phase / 4));
    // Move the hips first, then hinge toward the opponent (+Z).
    // Keep the earlier crossings unchanged and hold the weight over the lead boot.
    const drive = smooth((sec - 3.74) / 0.43) * (1 - recovery);
    const release = smooth((sec - 3.61) / 0.25);
    const pitch =
      -lean * (1 - release) +
      (1 - recovery) * release * (0.08 + 0.39 * smooth((sec - 3.84) / 0.32));
    const twist = turn * (1 - 0.26 * drive);
    const base = V(
      0.019 * sway + weight,
      0,
      travel +
        (solo
          ? 0.035 * drive
          : -0.047 * smooth((sec - 2.95) / 0.66) +
            0.108 * drive +
            0.015 * smooth((sec - 4.055) / 0.17)),
    );
    if (elapsed >= 4.75545)
      base.z =
        0.345 +
        (distance - 0.345) *
          (0.72 * fade(5.04, 7.62) + 0.28 * clamp(stride / 4.35));
    const feet = [];
    let sink =
      0.011 * ready +
      0.009 * walk * Math.sin(phase * Math.PI) ** 2 +
      0.032 * drive +
      0.018 * march;
    for (const s of [-1, 1]) {
      const n = "Foot" + s;
      const target = bindP[n].clone().applyAxisAngle(up, angle);
      let lift = 0,
        turn = angle;
      for (const [index, distance] of s < 0
        ? [
            [0, 0.085],
            [2, 0.158],
          ]
        : [
            [1, 0.14],
            [3, 0.37],
          ]) {
        const v = clamp((phase - index) / 0.91),
          f = v * v * (3 - 2 * v);
        target.lerp(bindP[n].clone().add(V(s * 0.012, 0, distance)), f);
        turn *= 1 - f;
        lift += Math.sin(Math.PI * v) ** 2;
      }
      // Leave the supporting foot fixed until its next swing.
      for (const [index, z] of s < 0
        ? [
            [0, 0.61],
            [2, 1.14],
            [4, distance],
          ]
        : [
            [1, 0.88],
            [3, distance],
          ]) {
        const v = clamp((stride - index) / 0.91),
          f = v * v * (3 - 2 * v);
        const goal = bindP[n].clone();
        if (index >= 3) {
          goal.applyAxisAngle(up, angle);
          turn = angle * f;
        } else goal.x += s * 0.012;
        goal.z += z;
        target.lerp(goal, f);
        lift += Math.sin(Math.PI * v) ** 2;
      }
      target.y += 0.047 * lift;
      feet.push({ s, target, lift, turn });
      const d = bindP["Thigh" + s]
        .clone()
        .applyQuaternion(facing)
        .add(base)
        .sub(target);
      sink = Math.max(
        sink,
        d.y - Math.sqrt((bindP["Thigh"+s].distanceTo(bindP["Shin"+s])+bindP["Shin"+s].distanceTo(bindP[n])) ** 2 - d.x * d.x - d.z * d.z),
      );
    }
    base.y = -sink;
    set("Root", facing, base);
    const chest = facing
      .clone()
      .multiply(spin(pitch, 0, tilt * (1 - 0.6 * drive)))
      .multiply(spin(0, twist));
    set("Body", chest);
    set("Skirt",facing.clone().multiply(spin(-.19*ready-.13*drive)));
    set(
      "Head",
      spin(
        0.4 * lean,
        angle * (1 - ramp(0.004, 0.098) + turnHome) + 0.15 * turn,
        0.45 * tilt,
      ),
    );
    for (const { s, target, lift, turn } of feet) {
      const a = "Thigh" + s,
        b = "Shin" + s,
        c = "Foot" + s;
      const upper = bindP[b].clone().sub(bindP[a]),
        lower = bindP[c].clone().sub(bindP[b]);
      const delta = target.clone().sub(point(a)),
        axis = delta.clone().normalize();
      const l =
        (upper.lengthSq() - lower.lengthSq() + delta.lengthSq()) /
        (2 * delta.length());
      const pole = V(0, 0, 1).applyQuaternion(facing);
      const knee = pole
        .addScaledVector(axis, -axis.dot(pole))
        .normalize()
        .multiplyScalar(Math.sqrt(Math.max(0, upper.lengthSq() - l * l)))
        .addScaledVector(axis, l);
      set(
        a,
        along(upper.clone().applyQuaternion(facing), knee).multiply(facing),
      );
      set(
        b,
        along(lower.clone().applyQuaternion(facing), delta.sub(knee)).multiply(
          facing,
        ),
      );
      set(c, spin(0, turn));
    }
    // Keep the train out behind the planted back foot.
    const cape = facing.clone().multiply(spin(0.18 * ready + 0.12 * drive));
    set("Mantle", cape, V(0, sink + 0.012 * ready, 0));
    set("Train", cape.clone().multiply(spin(0.08 * ready)));
    for (const side of [-1, 1])
      set("Wing" + side, cape, V(0, 0, -0.045 * ready));
    const swing =
      Math.sin(Math.PI * (phase - 0.44)) * walk +
      march * Math.sin(Math.PI * stride);
    const left = facing
      .clone()
      .multiply(spin(0.22 * swing + 0.19 * turn, 0, -0.025 * ready + free));
    set("Arm1", left);
    set("Forearm1", left.clone().multiply(spin(-0.11 * ready)));
    // The measured fist path drives a two-link solve. Let the elbow travel
    // out on the wind-up and come under the hand on the crossing beats.
    const shoulder = point("Arm-1"),
      a = bindP["Forearm-1"].clone().sub(bindP["Arm-1"]),
      b = bindP.Weapon.clone().sub(bindP["Forearm-1"]);
    const reach = V(
      x,
      y + 0.090 * pulse(sec, 2.85, 3.30, 3.75),
      z +
        0.025 * swing +
        0.025 * drive +
        (1 - recovery) * 0.043 * smooth((sec - 4.055) / 0.19) -
        (solo ? 0 : 0.088 * pulse(sec, 3.84, 4.03, 4.3)),
    )
      .applyQuaternion(facing)
      .add(V(0.019 * sway, -sink, base.z))
      .sub(shoulder);
    const len = Math.min(reach.length(), a.length() + b.length() - 0.0008);
    const axis = reach.normalize(),
      alongArm = (a.lengthSq() - b.lengthSq() + len * len) / (2 * len);
    const pole = V(-0.7, -0.95, -0.55).applyQuaternion(facing);
    const elbow = pole
      .addScaledVector(axis, -pole.dot(axis))
      .normalize()
      .multiplyScalar(Math.sqrt(Math.max(0, a.lengthSq() - alongArm ** 2)))
      .addScaledVector(axis, alongArm);
    const lower = axis.multiplyScalar(len).sub(elbow);
    set(
      "Arm-1",
      along(a.clone().applyQuaternion(facing), elbow).multiply(facing),
    );
    // Carry the edge across the line of the pawn before it exits low.
    const impact = solo ? 0 : pulse(sec, 3.94, 4.055, 4.17);
    const blade = V(dx - 0.363 * impact, dy - 0.025 * impact, dz)
      .normalize()
      .applyQuaternion(facing);
    const neutral = along(V(0,-1,0),bindP.Point.clone().sub(bindP.Weapon));
    const sleeve = along(b, lower);
    const old = V(0, -1, 0).applyQuaternion(neutral).applyQuaternion(sleeve);
    const normal = lower.clone().normalize();
    const from = old.clone().projectOnPlane(normal).normalize(),
      to = blade.clone().projectOnPlane(normal).normalize();
    let roll = Math.atan2(normal.dot(from.clone().cross(to)), from.dot(to));
    // Unwrap the forearm roll through the near-straight release.
    if (sec > 3.91 && sec < 4.32) {
      const blend =
        smooth((sec - 3.91) / 0.08) * (1 - smooth((sec - 4.22) / 0.1));
      const guide = -3.14 + 2.58 * smooth((sec - 3.98) / 0.235);
      roll +=
        blend * Math.atan2(Math.sin(guide - roll), Math.cos(guide - roll));
    }
    sleeve.premultiply(Q().setFromAxisAngle(normal, roll));
    // Maintain clearance between the pommel and the rolled cuff.
    const bladeLocal = blade.clone().applyQuaternion(sleeve.clone().invert());
    const ref = b.clone().normalize();

    const spinAxis = ref
      .clone()
      .cross(V(0, -1, 0).applyQuaternion(neutral))
      .normalize();
    const open = Math.atan2(
      ref.clone().cross(bladeLocal).dot(spinAxis),
      ref.dot(bladeLocal),
    );
    const adjust = Math.max(0, 0.56 - open);
    sleeve.multiply(Q().setFromAxisAngle(spinAxis, -adjust));
    set("Forearm-1", sleeve);
    const grip = sleeve.clone().multiply(neutral);
    grip.premultiply(along(V(0, -1, 0).applyQuaternion(grip), blade));
    set("Grip", grip.multiply(neutral.clone().invert()));
    actor.rotation.y = yaw;
    actor.position.copy(start);
    actor.updateMatrixWorld(true);
    const wrist = point("Weapon"),
      world = point("Point"),
      dir = world.clone().sub(wrist).normalize();
    return {
      world,
      sec,
      hips: point("Pelvis"),
      neck: point("Head"),
      direction: info.dir,
      wrist,
      axis: dir,
      tail: world.y,
      boots: [point("Foot1"), point("Foot-1")],
      blockPoint: wrist.clone().addScaledVector(dir, 0.33),
      parry: wrist.clone().addScaledVector(dir, 0.28),
      aim: info.aim,
    };
  };
}
