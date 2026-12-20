import * as T from "three";
import { smooth } from "./camera.js";
import { pulse, ease, clamp, strike } from "./duels.js";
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
