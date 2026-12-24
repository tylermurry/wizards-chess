export { loadReviewBoard } from "./cinematic-roster.js";
import * as T from "three";
import { smooth } from "../camera.js";
import { beat } from "../direction.js";

const V = (...a) => new T.Vector3(...a),
  Q = () => new T.Quaternion();
const up = V(0, 1, 0);
const profiles = {
  n: ["Spine", "Head", "Arm-1", "Elbow-1", "Hand-1", "Sword"],
  r: [
    "Spine",
    "Head",
    "UpperArm-1",
    "Forearm-1",
    "HammerHand",
    "Hammer_socket",
  ],
  b: ["Prelate", "Portrait", "Sleeve1", "Forearm1", "Grip", "Cross_staff"],
  q: ["Body", "Head", "Arm-1", "Forearm-1", "Sword_hand", "Weapon"],
};
// Work in the exported bind axes. Each sample starts from rest, including
// the mount and sliding staff, so pause and reverse seek preserve contacts.
export function defender(role, variant) {
  return (actor) => {
    const bones = {},
      rest = [];
    actor.updateMatrixWorld(true);
    actor.traverse((b) => {
      if (!b.isBone) return;
      bones[b.name] = b;
      rest.push([b, b.position.clone(), b.quaternion.clone()]);
    });
    const [body, head, arm, fore, hand, socket] = profiles[role].map(
      (n) => bones[n],
    );
    const original = hand.getWorldQuaternion(Q());
    const axis = V(0, role === "q" ? -1 : 1, 0).applyQuaternion(
      original.clone().invert(),
    );
    function turn(b, x, y = 0, z = 0) {
      const parent = b.parent.getWorldQuaternion(Q());
      b.quaternion.premultiply(
        parent
          .clone()
          .invert()
          .multiply(Q().setFromEuler(new T.Euler(x, y, z)))
          .multiply(parent),
      );
    }
    return (t, info, c, target, attack, hero) => {
      const { dir, clash, aim, stop } = info;
      const { block, counter } = beat(t);
      const guard = smooth((t - 0.125) / 0.19);
      const recoil = smooth((t - 0.592) / 0.047);
      const release = smooth((t - 0.443) / 0.108);
      const focus = smooth((t - 0.242) / 0.102) * (1 - release);
      const thrust = smooth((t - 0.366) / 0.074);
      const mounted = role === "n",
        wall = role === "r",
        slip = role === "b";
      const facing =
        target.rotation.y + (variant?.turn ?? (mounted ? 0.68 : 0)) * guard;
      for (const [b, p, q] of rest) {
        b.position.copy(p);
        b.quaternion.copy(q);
      }
      // Pose both armatures in model space before placing the pair on the board.
      actor.position.setScalar(0);
      actor.rotation.set(0, 0, 0);
      const rear = mounted ? 0.215 * block + 0.03 * counter + 0.13 * recoil : 0;
      const pivot = V(0, 0, -0.36);
      if (mounted) {
        const nod = 0.33 * block + 0.12 * counter;
        const neck = bones.Neck.getWorldPosition(V());
        turn(bones.Neck, nod);
        for (const joint of [bones.BitTarget, bones.ReinBridge]) {
          const p = joint
            .getWorldPosition(V())
            .sub(neck)
            .applyAxisAngle(V(1, 0, 0), nod)
            .add(neck);
          joint.position.copy(joint.parent.worldToLocal(p));
          turn(joint, nod);
        }
        for (const s of [1, -1]) {
          // The rear feet are staggered. Compensate for each foot’s offset
          // from the common pivot and keep its sole level.
          const foot = bones["FootHind" + s],
            hind = bones["Hind" + s];
          const anchor = foot.getWorldPosition(V());
          const delta = anchor
            .clone()
            .sub(pivot)
            .applyAxisAngle(V(1, 0, 0), rear)
            .add(pivot)
            .sub(anchor);
          hind.position.copy(
            hind.parent.worldToLocal(hind.getWorldPosition(V()).add(delta)),
          );
          turn(foot, rear);
          turn(bones["UpperFore" + s], -(0.43 + s * 0.08) * block);
          turn(bones["JointFore" + s], 0.75 * block);
        }
      }
      const lean =
        variant?.lean != null
          ? variant.lean * block
          : slip
            ? 0.53 * block
            : wall
              ? 0.09 * block
              : 0.21 * block;
      turn(
        body,
        -lean + rear * 0.85 + (wall ? 0.17 : 0.27) * counter - 0.37 * recoil,
        (slip ? -0.5 : 0.34) * guard - 0.56 * counter + 0.28 * recoil,
        slip ? 0.32 * block : -0.13 * recoil,
      );
      turn(head, 0.4 * lean - 0.24 * recoil, -0.2 * guard + 0.31 * counter);
      turn(
        arm,
        -(slip ? 0.35 : wall ? 0.12 : 0.83) * guard -
          (wall ? 0.09 : 0.36) * counter +
          (wall || mounted ? 0.22 : 0.62) * release,
        slip ? -0.4 * guard : 0.29 * guard,
      );
      turn(fore, -(wall ? 0.1 : 0.34) * guard + 0.35 * counter);
      if (wall) turn(bones.UpperArm1, -0.92 * guard, 0.38 * guard);
      if (!mounted && !wall)
        turn(bones[slip ? "Sleeve-1" : "Arm1"], -0.26 * guard, 0.28 * guard);
      // A shared transform keeps Rider fixed to Saddle everywhere, including a8/h1.
      actor.rotation.set(-rear, facing, 0, "YXZ");
      actor.position.copy(c);
      if (mounted)
        actor.position
          .add(pivot.clone().applyAxisAngle(up, facing))
          .sub(pivot.clone().applyQuaternion(actor.quaternion));
      actor.updateMatrixWorld(true);
      let goal, strike;
      if (variant) {
        ({ goal, strike } = variant.exchange({
          t,
          info,
          c,
          attack,
          hero,
          thrust,
          hand,
        }));
      } else {
        if (mounted) {
          aim.copy(c).addScaledVector(dir, -0.26).setY(0.856);
          clash.copy(c).addScaledVector(dir, -0.48).setY(1.095);
        } else if (wall) {
          aim.copy(info.finish);
        } else if (slip) {
          // Shorten the hammer follow-through to the surface of the robe.
          info.stop = stop
            .clone()
            .addScaledVector(dir, -0.032 * smooth((t - 0.45) / 0.1));
          clash.copy(stop).addScaledVector(dir, 0.46).setY(0.93);
          aim.copy(info.stop).addScaledVector(dir, 0.782).setY(0.665);
        } else aim.copy(c).addScaledVector(dir, -0.082).setY(0.9);
        strike = attack();
        if (role === "q") {
          clash.copy(strike.blockPoint);
          // Advance the staff through the grip during the thrust. Keep the elbow planted.
          const staff = hero.getObjectByName("Cross_staff");
          const shift = strike.axis
            .clone()
            .multiplyScalar(
              0.05 *
                smooth((t - 0.535) / 0.057) *
                (1 - smooth((t - 0.64) / 0.105)),
            );
          staff.position.add(
            shift
              .clone()
              .applyQuaternion(staff.parent.getWorldQuaternion(Q()).invert()),
          );
          staff.updateMatrixWorld(true);
          strike.world.add(shift);
        }
        goal = clash.clone().lerp(
          wall
            ? info.riposte
            : role === "q"
              ? strike.parry
              : stop
                  .clone()
                  .addScaledVector(dir, mounted ? 0.26 : 0.115)
                  .setY(mounted ? 0.88 : slip ? 0.86 : 0.92),
          thrust,
        );
      }
      const wrist = hand.getWorldPosition(V());
      const to = goal.clone().sub(wrist);
      const length = to.length();
      const before = axis.clone().applyQuaternion(hand.getWorldQuaternion(Q()));
      const carry = V(0.36, 0.85, 0.36).normalize().applyAxisAngle(up, facing);
      const after = before
        .clone()
        .lerp(carry, guard * (1 - release) * 0.8)
        .normalize()
        .lerp(to.normalize(), focus)
        .normalize();
      const parent = hand.parent.getWorldQuaternion(Q());
      hand.quaternion.premultiply(
        parent
          .clone()
          .invert()
          .multiply(Q().setFromUnitVectors(before, after))
          .multiply(parent),
      );
      if (wall || slip)
        socket.position.addScaledVector(
          axis,
          focus *
            T.MathUtils.clamp(
              length - (wall ? 0.165 : 0.2),
              0,
              wall ? 0.48 : 0.54,
            ),
        );
      actor.updateMatrixWorld(true);
    };
  };
}
export const exchangeStudies = {
  pn: defender("n"),
  nr: defender("r"),
  rb: defender("b"),
  bq: defender("q"),
};
