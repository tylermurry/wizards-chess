import * as T from "three";
import { smooth, shortest } from "../../../camera.js";
import { release } from "./debris.js";
const V = (...a) => new T.Vector3(...a),
  Q = () => new T.Quaternion(),
  up = V(0, 1, 0);
export function settle(actor, ride) {
  const bones = {},
    rest = {},
    base = {},
    local = [];
  const point = (n) => bones[n].getWorldPosition(V());
  actor.updateMatrixWorld(true);
  actor.traverse((b) => {
    if (!b.isBone) return;
    bones[b.name] = b;
    rest[b.name] = point(b.name);
    base[b.name] = b.getWorldQuaternion(Q());
    local.push([b, b.position.clone(), b.quaternion.clone()]);
  });
  return (u, attack, t, info, start, elapsed) => {
    for (const [b, p, q] of local) {
      b.position.copy(p);
      b.quaternion.copy(q);
    }
    const m = ride(u, attack, Math.min(t, 0.64), info, start);
    if (elapsed > release) {
      actor.position.set(0, 0, 0);
      actor.quaternion.identity();
      actor.updateMatrixWorld(true);
      const { course } = info,
        turn = shortest(course, u.home);
      const dt = elapsed - release,
        recover = smooth(dt / 1.08);
      const hand = bones["Hand-1"],
        guard = hand.getWorldQuaternion(Q()).slerp(base["Hand-1"], recover);
      // Shift both armatures into saddle space without moving either in the scene.
      for (const name of ["Barrel", "Rider"]) {
        const b = bones[name];
        b.position.copy(b.parent.worldToLocal(point(name).sub(V(0, 0, 1.83))));
      }
      for (const [b, p, q] of local) {
        b.position.lerp(p, recover);
        b.quaternion.slerp(q, recover);
      }
      actor.updateMatrixWorld(true);
      hand.quaternion
        .copy(hand.parent.getWorldQuaternion(Q()).invert())
        .multiply(guard);
      const origin = start
        .clone()
        .add(V(0, 0, 1.83).applyAxisAngle(up, course));
      const x = T.MathUtils.clamp((elapsed - 5.23) / 2.39, 0, 1);
      const ramp = (v) => (v < 0.12 ? (v * v) / 0.24 : v - 0.06);
      const travel = x < 0.5 ? ramp(x) / 0.88 : 1 - ramp(1 - x) / 0.88;
      const center = origin.clone().lerp(info.b, travel),
        yaw = course + turn * travel;
      const bob =
        0.009 *
        Math.sin(Math.PI * x) ** 2 *
        Math.sin((6 * Math.PI * (elapsed - 5.23)) / 0.76);
      center.y += bob;
      // Each hoof moves only in its own swing window. Solve the articulated
      // leg back from that world-space foothold as the saddle turns above it.
      for (const [i, k] of ["Hind-1", "Fore-1", "Hind1", "Fore1"].entries()) {
        let progress = 0,
          lift = 0;
        for (let j = 0; j < 3; j++) {
          const phase = T.MathUtils.clamp(
            (elapsed - 5.23 - 0.19 * i - 0.76 * j) / 0.3,
            0,
            1,
          );
          progress += smooth(phase) / 3;
          lift += Math.sin(Math.PI * phase) ** 2;
        }
        const chain = [k, "Upper" + k, "Joint" + k, "Fetlock" + k, "Foot" + k];
        const r = chain.map((n) => rest[n]);
        const foot = (p, a) => r[4].clone().applyAxisAngle(up, a).add(p);
        const goal = foot(origin, course)
          .lerp(foot(info.b, u.home), progress)
          .sub(center)
          .applyAxisAngle(up, -yaw);
        goal.y += 0.083 * lift;
        const delta = goal.clone().sub(r[4]);
        const toe = Q().setFromEuler(
          new T.Euler(0.21 * lift, turn * (progress - travel), 0),
        );
        const pts = [
          point(k),
          r[1].clone().addScaledVector(delta, 0.2),
          r[2]
            .clone()
            .addScaledVector(delta, 0.5)
            .add(V(0, 0, (i % 2 ? 0.08 : -0.08) * lift)),
          r[3].clone().sub(r[4]).applyQuaternion(toe).add(goal),
          goal,
        ];
        // Ease out of the exact braced pose before the first step.
        const weight = smooth(dt / 0.35);
        const brace = chain.map((n) => [
          point(n),
          bones[n].getWorldQuaternion(Q()),
        ]);
        chain.forEach((n, h) => {
          const b = bones[n],
            rot =
              h === 4
                ? toe
                : Q().setFromUnitVectors(
                    r[h + 1].clone().sub(r[h]).normalize(),
                    pts[h + 1].clone().sub(pts[h]).normalize(),
                  );
          b.position.copy(
            b.parent.worldToLocal(brace[h][0].lerp(pts[h], weight)),
          );
          b.quaternion
            .copy(b.parent.getWorldQuaternion(Q()).invert())
            .multiply(brace[h][1].slerp(rot.multiply(base[n]), weight));
          b.updateMatrixWorld(true);
        });
      }
      actor.position.copy(center);
      actor.rotation.y = yaw;
      actor.updateMatrixWorld(true);
      m.wrist = point("Hand-1");
      m.elbow = point("Elbow-1");
      m.shoulder = point("Arm-1");
      m.axis = up
        .clone()
        .applyQuaternion(
          hand
            .getWorldQuaternion(Q())
            .multiply(base["Hand-1"].clone().invert()),
        );
      m.tip = m.wrist.clone().addScaledVector(m.axis, 0.7161);
      m.boots = m.boots.map(([n]) => [n, point(n)]);
    }
    m.lowest = Math.min(...m.boots.map(([, p]) => p.y));
    return m;
  };
}
