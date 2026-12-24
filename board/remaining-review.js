export { loadReviewBoard } from "./cinematic-roster.js";
import * as T from "three";
import { smooth } from "../camera.js";
import { defender } from "./defender-review.js";

// Defender-relative depth, elevation and lateral offset of the finishing
// contact, facing change, and torso deflection during the first exchange.
const plans = {
  pb: [-0.13, 0.76, 0, -0.1, 0.18],
  pr: [-0.12, 0.42, 0.11, 0.08, 0.08],
  pq: [-0.088, 0.934, 0, 0.14, 0.17],
  nn: [-0.167, 1.164, 0.09, 0.85, 0.15],
  nb: [-0.13, 0.77, 0, -0.18, 0.45],
  nq: [-0.111, 0.991, 0, 0.26, 0.17],
  bn: [-0.26, 0.83, 0, 0.67, 0.22],
  bb: [-0.13, 0.82, 0, -0.17, 0.16],
  br: [-0.117, 0.92, 0, 0.24, 0.06],
  rn: [-0.26, 0.665, 0, 0.7, 0.23],
  rr: [-0.163, 0.665, 0.039, 0.08, 0.07],
  rq: [-0.1, 0.665, 0.109, 0.21, 0.24],
  qn: [-0.26, 0.86, 0, 0.72, 0.22],
  qb: [-0.134, 0.64, 0, -0.19, 0.19],
  qr: [-0.15, 1, 0.06, 0.28, 0.08],
  qq: [-0.12, 0.87, 0.08, 0.2, 0.26],
  kn: [-0.26, 0.85, 0, 0.7, 0.21],
  kb: [-0.12, 0.97, 0, -0.13, 0.13],
  kr: [-0.155, 0.716, 0, 0.1, 0.07],
  kq: [-0.097, 0.457, 0.09, 0.24, 0.22],
};
function adapt([a, d], [depth, height, lateral, turn, lean]) {
  return defender(d, {
    turn,
    lean,
    exchange({ t, info, c, attack, hero, thrust, hand }) {
      const { dir, side, clash, aim, stop } = info;
      const point = (z, y, x = 0) =>
        c.clone().addScaledVector(dir, z).addScaledVector(side, x).setY(y);
      const drive =
        smooth((t - 0.47) / 0.122) * (1 - smooth((t - 0.64) / 0.105));
      aim.copy(point(depth, height, lateral));
      if (a === "p" || a === "r")
        clash.copy(point(-0.445, d === "n" ? 1.1 : d === "r" ? 0.96 : 0.91));
      if (a === "r") {
        const base = stop.clone().addScaledVector(dir, 0.782).setY(0.665);
        info.stop = stop
          .clone()
          .addScaledVector(aim.clone().sub(base), smooth((t - 0.42) / 0.104));
      }
      const strike = attack();
      if (a === "p" && d === "q") {
        // Slide the pike through the hand to reach the higher breastplate.
        const socket = hero.getObjectByName("Pike_socket");
        const extension = 0.075 * drive;
        socket.translateY(extension);
        socket.updateMatrixWorld(true);
        strike.along -= extension;
      }
      if (strike.blockPoint) {
        clash.copy(strike.blockPoint);
        if (d === "n") {
          const contact = (reach) =>
            strike.wrist.clone().addScaledVector(strike.axis, reach);
          const closest = hand
            .getWorldPosition(new T.Vector3())
            .sub(strike.wrist)
            .dot(strike.axis);
          clash.copy(
            contact(T.MathUtils.clamp(closest, 0.19, a === "b" ? 0.42 : 0.58)),
          );
          strike.parry = contact(
            T.MathUtils.clamp(
              closest,
              a === "b" ? -0.24 : 0.15,
              a === "b" ? 0.4 : 0.59,
            ),
          );
        }
      }
      if (a === "b") {
        const staff = hero.getObjectByName("Cross_staff");
        const slide =
          T.MathUtils.clamp(
            aim.clone().sub(strike.world).dot(strike.axis),
            -0.13,
            0.17,
          ) * drive;
        const delta = strike.axis.clone().multiplyScalar(slide);
        staff.position.add(
          delta
            .clone()
            .applyQuaternion(
              staff.parent.getWorldQuaternion(new T.Quaternion()).invert(),
            ),
        );
        staff.updateMatrixWorld(true);
        strike.world.add(delta);
      }
      if ("nqk".includes(a)) {
        // Keep the blade rigid. Blend the grip toward the new line of attack.
        const grip = hero.getObjectByName(
          { n: "Hand-1", q: "Sword_hand", k: "Grip" }[a],
        );
        const vector = aim.clone().sub(strike.wrist);
        const rotation = new T.Quaternion().setFromUnitVectors(
          strike.axis,
          vector.clone().normalize(),
        );
        const world = new T.Quaternion().slerp(rotation, drive);
        const parent = grip.parent.getWorldQuaternion(new T.Quaternion());
        grip.quaternion.premultiply(
          parent.clone().invert().multiply(world).multiply(parent),
        );
        grip.updateMatrixWorld(true);
        strike.axis.applyQuaternion(world);
        const limit =
          a === "n" ? 0.7161 : strike.wrist.distanceTo(strike.world);
        strike.world
          .copy(strike.wrist)
          .addScaledVector(strike.axis, Math.min(limit, vector.length()));
        strike.range = limit - vector.length();
      }
      const counter =
        info.riposte ??
        strike.parry ??
        point(d === "n" ? -0.62 : -0.76, a === "p" ? 0.85 : 0.93);
      const goal = clash.clone().lerp(counter, thrust);
      return { goal, strike };
    },
  });
}
export const exchangeStudies = Object.fromEntries(
  Object.entries(plans).map(([id, values]) => [id, adapt(id, values)]),
);
