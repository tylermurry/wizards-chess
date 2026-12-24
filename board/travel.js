import * as T from "three";
import { smooth, shortest } from "../camera.js";
import { sound } from "../audio.js";

const up = new T.Vector3(0, 1, 0);
export function posePlayer(model, clip) {
  const mixer = new T.AnimationMixer(model);
  const action = mixer.clipAction(clip).setLoop(T.LoopOnce, 1);
  action.clampWhenFinished = true;
  const bones = [];
  model.traverse((o) => {
    if (o.isBone) bones.push([o, new T.Vector3(), new T.Quaternion()]);
  });
  function seek(time) {
    action.reset().play();
    mixer.setTime(time);
  }
  return (time, blend = 0, other = 0) => {
    seek(time);
    if (!blend) return;
    for (const [bone, p, q] of bones) {
      p.copy(bone.position);
      q.copy(bone.quaternion);
    }
    seek(other);
    for (const [bone, p, q] of bones) {
      bone.position.lerp(p, 1 - blend);
      bone.quaternion.slerp(q, 1 - blend);
    }
  };
}

// One move can activate at most one rig per role (king and rook for castling).
// Keep the unit origin on the board and cancel baked translation inside it.
export function makeMotion(
  { model, skins, play },
  unit,
  a,
  b,
  castling = false,
) {
  const castleRook = castling && unit.typeId === "r";
  const type = unit.typeId,
    delta = b.clone().sub(a),
    distance = delta.length();
  const leap = type === "n",
    guard = type === "p" || type === "r",
    prelate = type === "b";
  const local = delta.clone().applyAxisAngle(up, -unit.home);
  const diagonal =
    !leap && !guard && Math.abs(local.x) > 0.5 && Math.abs(local.z) > 0.5;
  const frames = leap ? 192 : guard || prelate ? 384 : 264;
  const offset = leap
    ? 385
    : diagonal
      ? (frames + 1) * (local.x < 0 ? 1 : 2)
      : 0;
  const axis = leap
    ? new T.Vector3(-1, 0, 2)
    : diagonal
      ? new T.Vector3(Math.sign(local.x), 0, 1)
      : new T.Vector3(0, 0, 1);
  const length = leap
    ? Math.sqrt(5)
    : guard
      ? 0.574
      : diagonal || type === "q"
        ? Math.SQRT2
        : 1;
  axis.normalize();
  const yaw = shortest(
    Math.atan2(axis.x, axis.z),
    Math.atan2(local.x, local.z),
  );
  const root = model.getObjectByName(leap ? "Barrel" : "Root");
  const origin = new T.Vector3(),
    travel = new T.Vector3();
  model.removeFromParent();
  model.position.setScalar(0);
  play(offset / 60);
  root.getWorldPosition(origin);
  for (const skin of skins) skin.material = unit.finish;
  unit.restPose.visible = false;
  unit.add(model);
  const shadows = unit.children.filter((m) => m.isMesh);
  const cycle = guard ? 1.4 : prelate ? 1.08 : 1.12;
  const loops = leap
    ? 0
    : Math.max(
        0,
        Math.round(
          (distance - Math.max(length, 1)) *
            (guard ? 1.7 : prelate ? 2.3 : 1.55),
        ),
      );
  const loopStart = guard ? 1.62 : prelate ? 2.32 : 1.58;
  const duration = frames / 60 + loops * cycle;
  const seconds = leap
    ? 1.52
    : 1.17 + 0.42 * distance + (castleRook ? 0.33 : 0);
  const steps = leap ? 1 : (guard ? 4 : prelate ? 10 : 6) + 2 * loops;
  let last = 0;
  return {
    seconds,
    sample(fraction) {
      const t = castleRook ? Math.max(0, (fraction - 0.16) / 0.84) : fraction;
      const elapsed = t * duration;
      const repeats = Math.min(
        loops,
        Math.max(0, Math.floor((elapsed - loopStart) / cycle)),
      );
      const time = elapsed - repeats * cycle;
      const blend =
        repeats < loops ? smooth((time - loopStart - cycle + 0.2) / 0.2) : 0;
      // Crossfade matching left/right strides. End a guard study in the board stance.
      const settle = guard ? smooth((time - 4.48) / 1.92) : 0;
      play(
        offset / 60 + time,
        blend || settle,
        blend ? offset / 60 + time - cycle : 0,
      );
      // Read root motion in model coordinates even while the parent is turning.
      model.updateWorldMatrix(true, false);
      root.getWorldPosition(travel);
      model.worldToLocal(travel).sub(origin);
      travel.y = 0;
      const forward = travel.dot(axis);
      model.position.copy(travel).negate();
      const native = !loops && !guard;
      const start = guard ? 1.35 : prelate ? 0.22 : 0.42;
      const stop = duration - (guard ? 1.77 : prelate ? 0.45 : 0.6);
      const phase = T.MathUtils.clamp((elapsed - start) / (stop - start), 0, 1);
      const progress = native
        ? forward / length
        : phase * 0.78 + smooth(phase) * 0.22;
      const turn = smooth(t / 0.19) * smooth((1 - t) / 0.18);
      unit.rotation.y = unit.home + yaw * turn;
      unit.position.lerpVectors(a, b, progress);
      // Retain sideways weight transfer and the knight's vertical flight.
      travel.addScaledVector(axis, -forward);
      if (guard)
        travel.x -= 0.077 * smooth((time - 3.18) / 1.47) * (1 - settle);
      unit.position.add(travel.applyAxisAngle(up, unit.rotation.y));
      if (castling) {
        // Separate the crossing paths while keeping both centers on the board.
        const arc = Math.sin(Math.PI * progress);
        unit.position.z =
          a.z +
          (unit.color === "w" ? 1 : -1) * (castleRook ? 0.48 : -0.31) * arc;
      }
      if (leap)
        for (const shadow of shadows)
          shadow.visible = time < 0.68 || time > 2.28;
      const landed = leap
        ? Number(time >= 2.42)
        : Math.floor(progress * steps + 0.09);
      if (landed > last) {
        sound("step", unit.position.x / 5, type);
        last = landed;
      }
      if (fraction >= 1) {
        model.removeFromParent();
        unit.position.copy(b);
        unit.rotation.y = unit.home;
        unit.restPose.visible = true;
      }
    },
  };
}
