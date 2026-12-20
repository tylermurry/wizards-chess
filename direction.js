import * as T from "three";
import { tracking, smooth } from "./camera.js";
import { pulse, ease, clamp, strike } from "./duels.js";
// Screen direction is held on the same side of the action axis for each cut.
// The first and last shots meet the strategic lens with zero velocity.
const cuts = [
  [-0.62, 0.29, 0.76, 0.13, 0.16, -0.06],
  [0.48, 0.14, -0.81, 0.22, -0.28, 0.055],
  [-0.7, 0.23, 0.45, 0.11, -0.43, -0.07],
  [0.6, 0.1, -0.62, 0.21, 0.08, 0.04],
  [-0.42, 0.34, 0.83, 0.07, 0.24, -0.01],
];
export function direct(cam, args) {
  const {
    dir,
    t,
    shot,
    reduced,
    attacker: u,
    point: c,
    angle,
    distance,
    tall,
  } = args;
  const zoom = tracking(cam, args);
  if (reduced) return zoom;
  const axis = new T.Vector3(dir.z, 0, -dir.x);
  if (axis.dot(new T.Vector3(Math.sin(angle), 0, Math.cos(angle))) < -1e-6)
    axis.negate();
  const [lead, slope, reverse, high, finish, tilt] = cuts[shot - 1];
  const height = (type) =>
    ({ p: 1.03, n: 1.27, b: 1.346, q: 1.394, k: 1.458, r: 1.28 })[type] || 1.2;
  const h = height(u.typeId),
    enemy = height(args.victim),
    portrait = cam.aspect < 0.94;
  let phi, el, lens, range, aim, weight;
  const middle = u.position.clone().lerp(c, 0.5);
  function focus(center, y) {
    center.y = y;
    return center;
  }
  if (t < 0.344) {
    const a = smooth((t - 0.17) / 0.174);
    phi = lead * (1.16 - 0.28 * a);
    el = slope + 0.09 - 0.14 * a;
    aim = focus(middle, (h + enemy) * 0.285);
    range = 3.27 - 0.66 * a + Math.max(0, c.distanceTo(u.position) - 1);
    lens = 38;
    weight = smooth((t - 0.128) / 0.138);
  } else if (t < 0.485) {
    // The defender takes the frame at contact and drives the attacker back.
    const a = (t - 0.344) / 0.141;
    phi = reverse + 0.17 * (a - 0.5);
    el = high + 0.04 * a;
    range = 2.26 - 0.22 * a;
    aim = focus(middle.lerp(c, 0.27 - 0.21 * a), enemy * 0.662);
    lens = 32;
    weight = 1;
  } else if (t < 0.64) {
    // Compress the perspective for the wind-up. Track the attacker's gaze.
    const a = smooth((t - 0.485) / 0.155);
    phi = lead * 0.98 + 0.16 * a;
    el = 0.015 - 0.12 * a;
    aim = focus(
      middle.lerp(u.position, 0.64 * (1 - a) + 0.11),
      T.MathUtils.lerp(h * 0.805, enemy * 0.61, a),
    );
    range = 1.85 + 0.38 * a;
    lens = 31 + a * 3;
    weight = 1;
  } else {
    // Cut wide on the release, dolly through the falling stone, lift to the board.
    const a = smooth((t - 0.64) / 0.16);
    phi = finish - 0.38 * a;
    el = tilt + 0.12 * a;
    aim = focus(middle.lerp(u.position, a * 0.56), 0.53 + 0.17 * a);
    range = 2.99 + 0.29 * a;
    lens = 37;
    weight = 1 - smooth((t - 0.75) / 0.126);
  }
  const spread = portrait ? Math.max(1, 0.87 / cam.aspect) : 1;
  if (portrait) aim.lerp(focus(u.position.clone().lerp(c, 0.5), aim.y), 0.62);
  const ray = axis
    .multiplyScalar(Math.cos(phi))
    .addScaledVector(dir, Math.sin(phi))
    .multiplyScalar(Math.cos(el));
  ray.y = Math.sin(el);
  const pos = aim.clone().addScaledVector(ray, range * spread);
  pos.y = Math.max(0.16, pos.y);
  const base = new T.Vector3(0, 0.19, 0).lerp(
    focus(
      u.position.clone().lerp(c, 0.5 - 0.3 * smooth((t - 0.627) / 0.175)),
      (tall ? 0.752 : 0.666) + 0.022 * smooth((t - 0.205) / 0.425),
    ),
    zoom,
  );
  if (weight > 0) {
    cam.position.lerp(pos, weight);
    cam.lookAt(base.lerp(aim, weight));
    cam.fov = T.MathUtils.lerp(cam.fov, lens, weight);
    const kick = (x) => (x < 0 ? 0 : Math.sin(110 * x) * Math.exp(-45 * x));
    cam.rotateZ(0.009 * kick(t - 0.344) + 0.019 * kick(t - 0.64));
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
  }
  return zoom;
}
const UP = new T.Vector3(0, 1, 0);
function aimAt(unit, world, alpha) {
  if (!alpha) return;
  const blade = unit.blade;
  blade.parent.updateWorldMatrix(true, false);
  let to = blade.parent
    .worldToLocal(world.clone())
    .sub(blade.position)
    .normalize();
  let current = UP.clone().applyQuaternion(blade.quaternion);
  let dest = new T.Quaternion()
    .setFromUnitVectors(current, to)
    .multiply(blade.quaternion);
  blade.quaternion.slerp(dest, clamp(alpha));
}
export function beat(t) {
  const block = ease((t - 0.287) / 0.057) * (1 - ease((t - 0.367) / 0.063));
  const counter = ease((t - 0.359) / 0.077) * (1 - ease((t - 0.448) / 0.063));
  const wind = pulse(t, 0.438, 0.551, 0.608),
    kill = ease((t - 0.543) / 0.054) * (1 - ease((t - 0.643) / 0.155));
  return { block, counter, wind, kill };
}
export function duelPose(u, v, t, script, dir, side, base) {
  const [opening, defense, finish] = script;
  const { block, counter, wind, kill } = beat(t);
  const h = { p: 0.64, n: 0.94, r: 0.81, b: 0.84, k: 0.93, q: 0.86 };
  const swing = pulse(t, 0.204, 0.277, 0.344);
  const guard = pulse(t, 0.19, 0.322, 0.395);
  const aim = base.clone().addScaledVector(dir, -0.075);
  aim.y =
    h[v.typeId] * (finish === "low" ? 0.68 : finish === "down" ? 1.19 : 1);
  const clash = u.position.clone().lerp(base, 0.51);
  clash.y = (h[u.typeId] + h[v.typeId]) * 0.56 + 0.046;
  const tilt =
    finish === "sweep" || finish === "cut" ? 1 : finish === "jab" ? -0.3 : 0.38;
  if (t >= 0.2 && t < 0.796) {
    const first = t < 0.434;
    strike(
      u,
      first ? opening : finish,
      first ? block : kill,
      first ? swing : wind,
    );
    u.spine.rotation.y +=
      tilt * (0.32 * wind - 0.53 * pulse(t, 0.602, 0.696, 0.803));
    u.spine.rotation.x -= counter * 0.34;
    u.head.rotation.x = -0.14 * counter + 0.11 * wind;
    u.spine.position.y = u.rest - 0.042 * wind - 0.04 * counter - 0.038 * kill;
    u.arm1.rotation.z += tilt * 0.62 * wind;
    u["arm-1"].rotation.z = -0.32 * (wind + counter);
    if (!u.mount) {
      const planted = pulse(t, 0.19, 0.438, 0.798);
      u.leg1.rotation.x = -0.32 * planted - 0.17 * kill;
      u["leg-1"].rotation.x = 0.27 * planted;
      u.calf1.rotation.x = 0.3 * planted;
    }
  }
  if (t < 0.643) {
    strike(
      v,
      defense,
      clamp(0.81 * guard + counter),
      0.24 * pulse(t, 0.32, 0.376, 0.43),
    );
    const recoil = smooth((t - 0.595) / 0.04);
    v.spine.rotation.x += -0.21 * block + 0.27 * counter - 0.33 * recoil;
    v.spine.rotation.y += 0.38 * guard - 0.37 * counter + 0.17 * recoil;
    v.head.rotation.x = -0.15 * block - 0.36 * recoil;
    if (!v.mount) {
      v.leg1.rotation.x = -0.28 * guard;
      v["leg-1"].rotation.x = 0.19 * guard;
    }
    v.spine.position.y = v.rest - 0.046 * block - 0.06 * counter;
    aimAt(v, clash, ease((t - 0.26) / 0.084) * (1 - ease((t - 0.37) / 0.046)));
    let riposte = u.position.clone().addScaledVector(dir, 0.09);
    riposte.y = h[u.typeId];
    aimAt(v, riposte, counter);
  }
  aimAt(u, clash, block);
  const follow = aim
    .clone()
    .addScaledVector(side, tilt * 0.69 * smooth((t - 0.64) / 0.088));
  follow.y -= 0.32 * smooth((t - 0.64) / 0.101);
  aimAt(u, follow, kill);
  return { aim, clash };
}
