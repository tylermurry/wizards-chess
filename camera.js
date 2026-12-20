import * as T from "three";
import { clamp } from "./duels.js";

export function smooth(t) {
  t = clamp(t);
  return t * t * t * (10 + t * (-15 + 6 * t));
}
export function shortest(a, b) {
  return Math.atan2(Math.sin(b - a), Math.cos(b - a));
}
// Travel around a moving aim point, in log-distance space, to avoid crossing the board.
export function tracking(
  cam,
  { angle, distance, attacker, point, dir, t, shot, reduced, tall },
) {
  const entry = smooth(t / 0.263),
    exit = smooth((t - 0.723) / 0.277),
    mix = entry * (1 - exit);
  const push = smooth((t - 0.205) / 0.425),
    recoil = smooth((t - 0.627) / 0.175);
  const center = new T.Vector3(0, 0.19, 0);
  const focus = attacker.position.clone().lerp(point, 0.5 - 0.3 * recoil);
  focus.y = (tall ? 0.752 : 0.666) + 0.022 * push;
  const aim = center.clone().lerp(focus, mix);
  let side = Math.atan2(dir.x, dir.z) + Math.PI / 2;
  if (Math.cos(side - angle) < -1e-6) side += Math.PI;
  const sweep = reduced
    ? 0
    : 0.34 - 0.58 * push + 0.13 * recoil + 0.065 * (shot - 3);
  const az = angle + shortest(angle, side) * mix + sweep * mix;
  const start = Math.atan2(distance * 0.851 - 0.19, distance * 0.525);
  const elevation = T.MathUtils.lerp(
    start,
    reduced ? 0.52 : 0.4 - 0.32 * push + 0.085 * recoil + 0.029 * (shot - 3),
    mix,
  );
  const strategic = Math.hypot(distance * 0.851 - 0.19, distance * 0.525);
  const target =
    (reduced ? 3.6 : 3.39 - 0.84 * push + 0.34 * recoil + (tall ? 0.18 : 0)) +
    Math.max(0, attacker.position.distanceTo(point) - 1) * 0.9;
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
  cam.fov = 27 + mix * 12;
  cam.lookAt(aim);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
  return mix;
}
