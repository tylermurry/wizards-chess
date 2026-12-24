import * as T from "three";
import { smooth } from "../../../camera.js";
import { beat } from "../../../direction.js";
import { clamp } from "../../../duels.js";
const V = (...v) => new T.Vector3(...v),
  Q = () => new T.Quaternion();
const spin = (x, y = 0, z = 0) => Q().setFromEuler(new T.Euler(x, y, z));

const up = V(0, 1, 0);
// Extended from Exchange r01. Freeze the duel clock at fracture and
// drive the staff recovery and final five footfalls in elapsed seconds.
export function bishopRig(actor) {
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
    const t = Math.min(time, 0.64);
    const fade = (lo, hi) => smooth((elapsed - lo) / (hi - lo));
    const recover = fade(4.79, 5.64),
      rest = fade(6.82, 7.81);
    const stride = clamp((elapsed - 5.28) / 2.4) * 5;
    const march = fade(5.25, 5.59) * (1 - fade(7.32, 7.68));
    const turnHome = fade(6.74, 7.66);
    const distance = start.distanceTo(info.b);
    actor.position.setScalar(0);
    actor.quaternion.identity();
    actor.updateMatrixWorld(true);
    const { block, counter } = beat(t);
    const ramp = (a, b) => smooth((t - a) / (b - a));
    const ready = ramp(0.008, 0.12) * (1 - rest),
      brace = ramp(0.15, 0.264) * (1 - recover);
    const load = ramp(0.43, 0.537) * (1 - recover),
      drive = ramp(0.526, 0.615) * (1 - recover),
      follow = ramp(0.593, 0.64) * (1 - recover);
    const phase = (t - 0.018) / 0.058;
    const walk = ready * (1 - brace) * (1 - recover),
      sway =
        Math.cos(Math.PI * (phase - 0.43)) * walk +
        march * Math.sin(Math.PI * stride);
    const yaw = info.yaw;
    const angle = Math.atan2(Math.sin(u.home - yaw), Math.cos(u.home - yaw));
    const facing = spin(0, angle * (1 - ramp(0.028, 0.19) + turnHome));
    const travel = 0.44 * (0.55 * clamp(phase / 4) + 0.45 * smooth(phase / 4));
    const base = V(
      0.032 * sway - 0.043 * counter,
      0,
      travel + 0.043 * block - 0.044 * counter - 0.026 * load + 0.097 * drive,
    );
    if (time > 0.64)
      base.z =
        0.511 +
        (distance - 0.511) *
          (0.72 * fade(5.04, 7.62) + 0.28 * clamp(stride / 4.35));
    const feet = [];
    let sink =
      0.014 * ready +
      0.009 * walk * Math.sin(phase * Math.PI) ** 2 +
      0.02 * brace +
      0.023 * block +
      0.014 * counter -
      0.012 * load +
      0.065 * drive;
    for (const s of [-1, 1]) {
      const n = "Foot" + s;
      const target = bindP[n].clone().applyAxisAngle(up, angle);
      let lift = 0,
        turn = angle;
      for (const [index, distance] of s < 0
        ? [
            [0, 0.085],
            [2, 0.318],
          ]
        : [
            [1, 0.226],
            [3, 0.552],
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
            [0, 0.73],
            [2, 1.16],
            [4, distance],
          ]
        : [
            [1, 0.95],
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
        d.y - Math.sqrt(0.624 ** 2 - d.x * d.x - d.z * d.z),
      );
    }
    base.y = -sink;
    set("Root", facing, base);
    const chest = facing
      .clone()
      .multiply(
        spin(
          0.058 * ready +
            0.16 * block -
            0.13 * counter -
            0.08 * load +
            0.46 * drive +
            0.07 * follow,
          -0.044 * sway -
            0.34 * block +
            0.18 * counter +
            0.24 * load -
            0.67 * drive,
          0.042 * sway + 0.08 * counter,
        ),
      );
    set("Prelate", chest);
    set(
      "Portrait",
      spin(
        0.04 * ready + 0.12 * drive,
        angle * (1 - ramp(0.004, 0.098) + turnHome) -
          0.1 * block -
          0.07 * drive,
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
      const pole = V(0.018 * s, 0, 1).applyQuaternion(facing);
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
      const advance = Math.max(
        0,
        target.clone().sub(base).applyQuaternion(facing.clone().invert()).z -
          bindP[c].z,
      );
      const flare = 1.65 * advance + 0.06 * lift + 0.046 * ready;
      set(
        "Robe" + s,
        facing.clone().multiply(spin(-flare)),
        V(-0.023 * sway, sink + 0.029 * ready + 0.05 * lift, 0),
      );
      set(
        "Stole" + s,
        facing
          .clone()
          .multiply(spin(-flare - 0.03 * ready, 0, s * 0.024 * ready)),
        V(0, sink * 0.55, 0),
      );
      set(
        "Fringe" + s,
        facing
          .clone()
          .multiply(
            spin(-flare - 0.05 * ready - 0.045 * counter - 0.09 * drive),
          ),
      );
    }
    set(
      "RearHem",
      facing.clone().multiply(spin(0.13 * ready)),
      V(0, sink + 0.014 * ready, 0),
    );
    set(
      "Mantle",
      facing.clone().multiply(spin(0.08 * ready + 0.085 * drive)),
      V(0, sink + 0.025 * ready, 0.06 * drive),
    );
    set("Train", facing.clone().multiply(spin(0.17 * ready + 0.06 * drive)));
    for (const s of [-1, 1])
      set(
        "Wing" + s,
        facing
          .clone()
          .multiply(spin(0.09 * ready + 0.06 * drive, 0, 0.045 * s * ready)),
      );
    const free = chest
      .clone()
      .multiply(
        spin(
          -0.18 * ready + 0.14 * sway - 0.24 * load + 0.51 * drive,
          0,
          -0.12 * ready,
        ),
      );
    set("Sleeve-1", free);
    set(
      "Forearm-1",
      free.clone().multiply(spin(-0.38 * ready - 0.22 * counter)),
    );
    // The hand slides down the shaft as it rises. The cross, haft and ferrule remain rigid.
    const curl = ramp(0.369, 0.438);
    const upperBeat = ramp(0.524, 0.604),
      lowerBeat = ramp(0.539, 0.612);
    const upper = bindP.Forearm1.clone().sub(bindP.Sleeve1);
    const lower = bindP.Grip.clone().sub(bindP.Forearm1);
    const a = upper
      .clone()
      .normalize()
      .lerp(V(0.54, -0.44, 0.71), ready)
      .lerp(V(0.33, -0.2, 0.92), block)
      .lerp(V(0.62, -0.26, 0.74), curl)
      .lerp(V(0.62, 0.71, 0.33), load)
      .lerp(V(0.32, -0.4, 0.83), upperBeat);
    const b = lower
      .clone()
      .normalize()
      .lerp(V(0.45, 0.32, 0.89), ready)
      .lerp(V(0.58, 0.04, 0.81), block)
      .lerp(V(0.57, 0.23, 0.8), curl)
      .lerp(V(0.53, 0.51, 0.68), load)
      .lerp(V(0.53, -0.28, 0.77), lowerBeat);
    for (const [dir, carry, neutral] of [
      [a, V(0.54, -0.44, 0.71), upper],
      [b, V(0.45, 0.32, 0.89), lower],
    ])
      dir.lerp(carry, recover).lerp(neutral.clone().normalize(), rest);
    set("Sleeve1", along(upper, a).premultiply(facing));
    set("Forearm1", along(lower, b).premultiply(facing));
    // Discard the previous frame’s clearance offset, including after seeks.
    bones.Grip.position.copy(offset.Grip);
    bones.Grip.updateMatrixWorld(true);
    const slide =
      (0.264 * ramp(0.055, 0.254) + 0.013 * ramp(0.41, 0.533)) * (1 - rest);
    const socket = bones.Cross_staff;
    socket.position
      .copy(offset.Cross_staff)
      .addScaledVector(
        up.clone().applyQuaternion(bindQ.Grip.clone().invert()),
        slide,
      );
    const aim = info.aim.clone().sub(start).applyAxisAngle(up, -yaw);
    // Iterate the clearance and aim together so the cross follows the
    // approved arc from the displaced hand at any playback rate.
    for (let pass = 0; pass < 4; pass++) {
      const hand = point("Grip");
      const axis = V(0, 1, 0)
        .lerp(V(-0.04, 0.998, 0.025), ready)
        .lerp(V(-0.22, 0.95, 0.18), ramp(0.205, 0.275))
        .lerp(V(-0.54, 0.01, 0.84), block)
        .lerp(V(-0.13, 0.99, 0.04), curl)
        .lerp(V(-0.18, 0.86, -0.49), load)
        .normalize();
      const contactAxis = aim.clone().sub(hand).normalize();
      axis
        .lerp(contactAxis, ramp(0.542, 0.605))
        .normalize()
        .applyAxisAngle(V(1, 0, 0), 0.31 * follow)
        .lerp(V(0.12, 0.99, 0.05), recover)
        .normalize()
        .lerp(up, rest)
        .normalize()
        .applyQuaternion(facing);
      // Place the grip against the outside of the glove, clear of the cuff.
      const outward = hand.clone().sub(point("Forearm1"));
      outward.addScaledVector(axis, -axis.dot(outward)).normalize();
      set(
        "Grip",
        along(up, axis).multiply(spin(0, angle * turnHome)),
        outward.multiplyScalar(0.011),
      );
    }
    socket.quaternion.copy(
      bindQ.Grip.clone()
        .invert()
        .multiply(spin(0, 0.99 * ramp(0.46, 0.57) * (1 - recover)))
        .multiply(bindQ.Cross_staff),
    );
    actor.rotation.y = yaw;
    actor.position.copy(start);
    actor.updateMatrixWorld(true);
    const wrist = point("Grip"),
      world = point("Strike"),
      dir = world.clone().sub(wrist).normalize();
    return {
      world,
      wrist,
      axis: dir,
      elbow: point("Forearm1"),
      shoulder: point("Sleeve1"),
      tail: wrist.y - (0.942 - slide) * dir.y,
      boots: [point("Foot1"), point("Foot-1")],
      blockPoint: wrist.clone().addScaledVector(dir, 0.33),
      parry: wrist.clone().addScaledVector(dir, -0.19),
      slide,
      aim: info.aim,
    };
  };
}
