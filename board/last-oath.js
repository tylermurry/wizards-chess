import { oathEffects } from "./oath-effects.js";
import * as T from "three";
import { clone } from "three/addons/utils/SkeletonUtils.js";
import { smooth } from "../camera.js";
import { fall, prepareBreak, splitStatue } from "../fracture.js";
import { sound } from "../audio.js";
import { kneel } from "./kneel.js";

const V = (...v) => new T.Vector3(...v);
export async function lastOath(
  source,
  {
    color,
    units,
    cam,
    scene,
    run,
    army,
    veil,
    fill,
    edgeLight,
    overview,
    draw,
    free,
    low,
  },
) {
  const pieces = Object.values(units);
  const king = pieces.find((p) => p.typeId === "k" && p.color === color);
  const actor = clone(source);
  actor.name = "Last Oath";
  actor.traverse((o) => {
    if (o.isSkinnedMesh) o.material = king.finish;
  });
  const pose = kneel(actor);
  scene.add(actor);
  king.restPose.visible = false;
  const at = king.position.clone();
  const reduced = globalThis.matchMedia?.(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const ranks = pieces
    .filter((p) => p !== king && p.color === color)
    .map((p) => ({ p, d: p.position.distanceTo(at) }));
  const far = Math.max(1, ...ranks.map((x) => x.d));
  for (const item of ranks) item.release = 2.18 + (1.36 * item.d) / far;
  const tip = V(-0.186, 0, 0.335)
    .applyAxisAngle(V(0, 1, 0), king.home)
    .add(at);
  const effects = oathEffects(
    scene,
    at,
    tip,
    ranks,
    far,
    color === "b",
    low,
    reduced,
  );
  const duration = ranks.length ? 5.2 : 3.85;
  // Cache cuts once per shared board mesh before starting the timed shot.
  for (const { p } of ranks) {
    p.restPose.name = "oath";
    prepareBreak(p.restPose);
  }
  const rubble = new T.Group();
  scene.add(rubble);
  const start = cam.position.clone();
  const feet = king.children.filter((x) => x.isMesh && x.scale.x < 0.9);
  const viewDirection = V();
  const shade = (offset, focus) => {
    const inFront = offset.dot(viewDirection);
    const across = Math.abs(
      offset.x * viewDirection.z - offset.z * viewDirection.x,
    );
    return (
      1 -
      smooth((focus - 0.61) / 0.29) *
        smooth((inFront - 0.08) / 0.4) *
        (1 - smooth((across - 0.54) / 0.68)) *
        (1 - smooth((inFront - 2.4) / 1.2))
    );
  };
  const close = V(-0.6, 0.3, 0.8)
    .applyAxisAngle(V(0, 1, 0), king.home)
    .normalize();
  const face = V(Math.sin(king.home), 0, Math.cos(king.home));
  let tap = false,
    broken = false,
    last = 0;
  let lastSound = -1;
  const offset = V();
  function frame(s) {
    effects.update(s);
    actor.position.setScalar(0);
    actor.rotation.set(0, 0, 0);
    actor.updateMatrixWorld(true);
    pose(s);
    actor.position.copy(at);
    actor.rotation.y = king.home;
    actor.updateMatrixWorld(true);
    for (const [i, foot] of feet.entries()) {
      const p = actor
        .getObjectByName(i ? "Foot-1" : "Foot1")
        .getWorldPosition(V());
      foot.position.copy(king.worldToLocal(p)).setY(0.006);
    }
    if (!tap && s >= 1.04) {
      tap = true;
      sound("oathTap", tip.x / 6, "k");
    }
    const enter = smooth((s - 0.08) / 1.52),
      exit = smooth(
        (s - (ranks.length ? 2.19 : 2.32)) / (ranks.length ? 2.53 : 1.46),
      );
    const focus = enter * (1 - exit);
    const controlled = !free() && !reduced;
    if (controlled) {
      // Rise over the files when crossing to the opposite side of the king.
      const aim = V(0, 0.19, 0).lerp(
        at.clone().setY(0.62 - 0.09 * smooth((s - 1) / 0.85)),
        focus,
      );
      const from = start.clone().sub(V(0, 0.19, 0));
      const radius = Math.exp(
        T.MathUtils.lerp(
          Math.log(from.length()),
          Math.log(3.12 * Math.max(1, 1.07 / cam.aspect)),
          focus,
        ),
      );
      const dir = from.normalize().lerp(close, focus).normalize();
      cam.position.copy(aim).addScaledVector(dir, radius);
      viewDirection.copy(dir).setY(0).normalize();
      cam.lookAt(aim);
      cam.updateMatrixWorld();
      fill.position.copy(at).addScaledVector(close, 2).setY(2.5);
      edgeLight.position.copy(at).addScaledVector(face, -1.3).setY(1.95);
      fill.intensity = 3.7 * focus;
      edgeLight.intensity = 8 * focus;
    }
    for (const u of pieces) {
      if (u === king || (!u.visible && !u.ghosts && !u.screened)) continue;
      const opacity = controlled
        ? shade(offset.copy(u.position).sub(at), focus)
        : 1;
      veil(u, opacity);
      u.screened = opacity <= 0.005;
    }
    // Advance only the fragments which were already present last frame.
    let dt = s - last;
    while (dt > 0) {
      const step = Math.min(dt, 1 / 60);
      fall(step, smooth((s - 4.24) / 0.75), rubble);
      dt -= step;
    }
    last = s;
    if (s >= 1.95 && !broken && ranks.length) {
      sound("oathCrack", at.x / 6, "k");
      broken = true;
    }
    for (const item of ranks) {
      const { p } = item;
      if (item.released || s < item.release) continue;
      item.released = true;
      p.screened = false;
      p.visible = true;
      veil(p, 1);
      const first = rubble.children.length;
      splitStatue(
        p,
        army[color],
        p.position.clone().sub(at).normalize(),
        rubble,
      );
      for (const chunk of rubble.children.slice(first)) {
        chunk.v.multiplyScalar(0.57);
        chunk.spin.multiplyScalar(0.74);
      }
      if (s - lastSound > 0.17) {
        sound(
          lastSound < 0 ? "oathBreak" : "oathStone",
          p.position.x / 6,
          p.typeId,
        );
        lastSound = s;
      }
    }
    // Use the same sight line for newly released stone as for intact figures.
    if (s >= 4.99) {
      rubble.visible = false;
      return;
    }
    for (const chunk of rubble.children) {
      const opacity = controlled
        ? shade(offset.copy(chunk.position).sub(at), focus)
        : 1;
      chunk.visible = true;
      veil(chunk, opacity);
    }
  }
  await run(duration, (t) => frame(t * duration));
  for (const u of pieces) if (u.color !== color) veil(u, 1);
  for (const chunk of rubble.children) veil(chunk, 1);
  effects.dispose();
  rubble.removeFromParent();
  fill.intensity = edgeLight.intensity = 0;
  if (!free()) overview();
  sound("end");
  draw();
  return () => {
    actor.removeFromParent();
    actor.traverse((o) => {
      if (o.isSkinnedMesh) o.skeleton.dispose();
    });
  };
}
