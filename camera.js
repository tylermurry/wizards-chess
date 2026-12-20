import * as T from "three";
import { clamp } from "./duels.js";

export function smooth(t) {
  t = clamp(t);
  return t * t * t * (10 + t * (-15 + 6 * t));
}
export function shortest(a, b) {
  return Math.atan2(Math.sin(b - a), Math.cos(b - a));
}
// Stretch the travel at either end while preserving the timing of the duel.
const enter = 2.55,
  leave = 2.65,
  beatSeconds = 5.85;
const arrive = 0.263,
  depart = 0.723;
export const scoreDelay = enter - arrive * beatSeconds;
const lift = scoreDelay + depart * beatSeconds;
export const duration = lift + leave;
export function actionTime(progress) {
  const s = progress * duration;
  if (s < enter) return (arrive * s) / enter;
  if (s < lift) return (s - scoreDelay) / beatSeconds;
  return Math.min(1, depart + ((1 - depart) * (s - lift)) / leave);
}
// Travel around a moving aim point, in log-distance space, to avoid crossing the board.
export function tracking(
  cam,
  { angle, distance, attacker, point, dir, t, shot, reduced, tall, victim },
) {
  const entry = smooth(t / arrive),
    exit = smooth((t - depart) / (1 - depart)),
    mix = entry * (1 - exit);
  const push = smooth((t - 0.214) / 0.3),
    recoil = smooth((t - 0.49) / 0.234);
  const center = new T.Vector3(0, 0.19, 0);
  const focus = attacker.position
    .clone()
    .lerp(point, 0.5 - 0.18 * smooth((t - 0.65) / 0.16));
  const height = { p: 1.03, n: 1.39, b: 1.346, q: 1.394, k: 1.458, r: 1.28 };
  const h = Math.max(height[attacker.typeId] || 1.2, height[victim] || 1.2);
  focus.y = h * 0.55 + 0.074 * push - 0.15 * smooth((t - 0.603) / 0.124);
  const aim = center.clone().lerp(focus, mix);
  let side = Math.atan2(dir.x, dir.z) + Math.PI / 2;
  if (Math.cos(side - angle) < -1e-6) side += Math.PI;
  const sweep = reduced
    ? 0
    : (0.41 - 0.79 * smooth((t - 0.195) / 0.562)) * (shot % 2 ? 1 : -1) +
      0.055 * (shot - 3);
  const az = angle + shortest(angle, side) * mix + sweep * mix;
  const start = Math.atan2(distance * 0.851 - 0.19, distance * 0.525);
  const elevation = T.MathUtils.lerp(
    start,
    reduced ? 0.52 : 0.26 - 0.218 * push + 0.123 * recoil + 0.019 * (shot - 3),
    mix,
  );
  const strategic = Math.hypot(distance * 0.851 - 0.19, distance * 0.525);
  const target =
    (reduced ? 3.6 : 3.01 - 0.74 * push + 0.75 * recoil + (tall ? 0.18 : 0)) +
    Math.max(0, attacker.position.distanceTo(point) - 1) ** 1.12 * 0.69;
  const radius = Math.exp(
    T.MathUtils.lerp(
      Math.log(strategic),
      Math.log(target * Math.max(1, 0.9 / cam.aspect)),
      mix,
    ),
  );
  cam.position
    .setFromSphericalCoords(radius, Math.PI / 2 - elevation, az)
    .add(aim);
  cam.fov = 27 + mix * (12 - (reduced ? 0 : 3.4 * (push - recoil)));
  cam.lookAt(aim);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
  return mix;
}
