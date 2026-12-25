import { prepareDebris } from "./fight-bake.js";
import { dressRig } from "./court.js";
import { freezeDefender } from "./fragments.js";
import { ease } from "../duels.js";
import * as T from "three";
import { clone } from "three/addons/utils/SkeletonUtils.js";
import { prelate } from "../docs/production/solstice-export-r01/bundle/prelate.js";
import { mounted } from "../docs/production/dawn-export-r01/bundle/dawn.js";
import { queen } from "../docs/production/lily-export-r01/bundle/queen.js";
import { king } from "../docs/production/regent-export-r01/bundle/king.js";
import { bind as guard } from "../docs/production/sun-capture-r01/proof.js";
import { bind as bastion } from "../docs/production/lion-capture-r01/proof.js";
import {
  bind as riderPawn,
  ride,
} from "../docs/production/dawn-replay-r02/proof.js";
import { settle } from "../docs/production/dawn-capture-r01/arrival.js";
import { pawnRig as staffPawn } from "../docs/production/solstice-replay-r01/proof.js";
import { bishopRig } from "../docs/production/solstice-capture-r01/arrival.js";
import { pawnRig as queenPawn } from "../docs/production/lily-replay-r03/proof.js";
import { marshalRig } from "../docs/production/lily-capture-r01/arrival.js";
import { pawnRig as kingPawn } from "../docs/production/regent-replay-r02/proof.js";
import { regentRig } from "../docs/production/regent-capture-r01/arrival.js";
import {
  snapshot,
  release,
} from "../docs/production/sun-capture-r01/debris.js";
import { smooth, duration } from "../camera.js";
import { fissures } from "../impact.js";
import { sound } from "../audio.js";

const V = (...v) => new T.Vector3(...v),
  up = V(0, 1, 0);
const studies = {
  p: [guard, guard, Math.SQRT2],
  r: [bastion, bastion, 2],
  n: [
    (model, clip) => settle(model, ride(model, clip)),
    riderPawn,
    Math.sqrt(5),
  ],
  b: [bishopRig, staffPawn, Math.SQRT2],
  q: [marshalRig, queenPawn, Math.SQRT2],
  k: [regentRig, kingPawn, Math.SQRT2],
};

export async function loadCaptures(roles) {
  const [p, r, n, b, q, k] = await Promise.all([
    prelate("pawn", null),
    prelate("lion-cinematic", null),
    mounted("dawn-cinematic", null),
    prelate("solstice-cinematic", null),
    queen("lily-cinematic", null),
    king("regent-cinematic", null),
  ]);
  const models = { p, r, n, b, q, k };
  for (const [id, { model }] of Object.entries(models)) dressRig(model, id);
  const capture = (args) => createCapture(models, roles, args);
  // Both the capture and the finale clone this untouched bind pose.
  capture.kingModel = k.model;
  return capture;
}

// Use the live game mixer, including its mute and effects preferences.
function footfalls(type) {
  const events = [];
  for (const returning of [false, true]) {
    const count =
      type === "p"
        ? returning
          ? 4
          : 3
        : type === "n"
          ? 3
          : type === "r"
            ? 4
            : returning
              ? 5
              : 4;
    for (let i = 0; i < count; i++) {
      let at;
      if (type === "p") {
        const f = (returning ? [0.24, 0.49, 0.74, 1] : [0.33, 0.7, 1])[i];
        events.push(
          (s, t) =>
            smooth(returning ? (t - 0.75) / 0.219 : (t - 0.018) / 0.244) >= f,
        );
        continue;
      }
      if (type === "r")
        at = returning ? 5.4 + 0.57 * (i + 0.9) : 0.19 + 0.545 * (i + 0.9);
      else if (type === "n")
        at = returning ? 5.53 + 0.76 * i : (1.506 + 1.16 * i - 0.42) / 1.77;
      else
        at = returning
          ? 5.28 + 0.48 * (i + 0.91)
          : ((0.018 + (i + 0.91) * 0.058) * 2.55) / 0.263;
      events.push((s) => s >= at);
    }
  }
  let next = 0;
  return (s, t, pan) => {
    while (events[next]?.(s, t)) {
      sound("step", pan, type);
      next++;
    }
  };
}

function createCapture(
  models,
  roles,
  { scene, u, target, a, b, c, dir, marble, study, exchange },
) {
  const type = u.typeId,
    [attack, defend, span] = studies[type];
  const actors = [u, target].map((unit, i) => {
    const model = clone(models[unit.typeId].model);
    model.name = i
      ? exchange
        ? "Defender " + unit.typeId
        : "Sun Guard defender"
      : "Cinematic " + type;
    model.traverse((o) => {
      if (o.isSkinnedMesh)
        o.material = roles[unit.typeId].materials[Number(unit.color === "b")];
    });
    scene.add(model);
    unit.visible = false;
    return model;
  });
  const [hero, pawn] = actors;
  const perform = attack(hero, models[type].clip),
    respond = exchange ? exchange(pawn) : defend(pawn);
  const cracks = study ? null : fissures(pawn),
    step = footfalls(type);
  const rest = [];
  for (const unit of [u, target])
    unit.traverse((o) => {
      if (o.isGroup) rest.push([o, o.position.clone(), o.rotation.clone()]);
    });
  const shadows = [];
  for (const actor of actors)
    actor.traverse((o) => {
      if (!o.isBone || !o.name.startsWith("Foot")) return;
      const contact = u.children.find(
        (x) => x.isMesh && x.material.transparent,
      );
      const shadow = contact.clone();
      shadow.material = contact.material.clone();
      shadow.scale.setScalar(
        (actor === hero ? type : target.typeId) === "n" ? 0.31 : 0.56,
      );
      scene.add(shadow);
      shadows.push({
        actor,
        bone: o,
        shadow,
        opacity: contact.material.opacity,
      });
    });
  // Work in the approved attacker's local distance from the victim. Only
  // approach and exit translations change when the board path is different.
  const start = c.clone().addScaledVector(dir, -span),
    approach = a.clone().sub(start),
    exit = b.clone().sub(c);
  const center = V();
  let debris, frozen;
  return {
    start,
    span,
    center,
    release,
    actors,
    get frozen() {
      return frozen;
    },
    frameCamera: (cam, t, mix) =>
      frameCapture(cam, exchange && target.typeId === "n" ? "n" : type, t, mix),
    reset() {
      for (const [o, p, q] of rest) {
        o.position.copy(p);
        o.rotation.copy(q);
      }
    },
    pose(t, s, info, prepare) {
      const { yaw, aim, clash, stop } = info;
      u.updateMatrixWorld(true);
      target.updateMatrixWorld(true);
      if (type === "n") {
        info.course = yaw + Math.asin(0.79 / Math.sqrt(5));
        const point = (x, y, z) =>
          V(x, y, 1.83 + z)
            .applyAxisAngle(up, info.course)
            .add(start);
        clash.copy(point(-0.626, 1.017, 0.1));
        info.riposte = point(-0.36, 1.035, 0.105);
        info.finish = c.clone().addScaledVector(dir, -0.098).setY(0.805);
      }
      if (exchange)
        respond(
          t,
          info,
          c,
          target,
          () =>
            "prn".includes(type)
              ? perform(u, true, t, info, start, s)
              : perform(u, t, info, start, s),
          hero,
        );
      else if ("prn".includes(type)) {
        respond(target, false, t, info, c, s);
        perform(u, true, t, info, start, s);
        if (type === "r")
          aim.copy(stop).addScaledVector(dir, 0.782).setY(0.665);
        if (type === "n") aim.copy(info.finish);
      } else {
        const strike = perform(u, t, info, start, s);
        if (type === "b") info.staff = strike;
        else info.sword = strike;
        respond(target, t, info, c, s);
        clash.copy(strike.blockPoint);
        if (type !== "b") clash.lerp(strike.parry, smooth((t - 0.365) / 0.063));
      }
      hero.position
        .addScaledVector(approach, 1 - info.f)
        .addScaledVector(exit, info.end);
      hero.updateMatrixWorld(true);
      pawn.updateMatrixWorld(true);
      hero
        .getObjectByName(type === "n" ? "Barrel" : "Root")
        .getWorldPosition(center)
        .setY(0);
      if (prepare) {
        frozen = (exchange ? freezeDefender : snapshot)(
          pawn,
          roles[target.typeId].materials[Number(target.color === "b")],
        );
        debris = prepareDebris(scene, frozen, marble, info);
        return;
      }
      const broken = !study && s >= release;
      pawn.visible = !broken;
      if (broken) {
        debris.seek(s);
        debris.group.visible = s < duration;
      }
      cracks?.update(
        aim,
        t < 0.592 || broken ? -1 : ease((t - 0.592) / 0.048) * 1.43,
      );
      for (const { actor, bone, shadow, opacity } of shadows) {
        const p = bone.getWorldPosition(shadow.position);
        shadow.visible = actor.visible;
        shadow.material.opacity =
          opacity * T.MathUtils.clamp(1 - (p.y - 0.1) * 12, 0.08, 1);
        p.y = 0.004;
      }
      if (!study)
        step(s, t, (t < 0.64 ? -0.23 : 0.18) * (type === "r" ? -1 : 1));
    },
    dispose() {
      debris?.dispose();
      cracks?.dispose();
      for (const { shadow } of shadows) {
        shadow.removeFromParent();
        shadow.material.dispose();
      }
      for (const actor of actors) {
        actor.removeFromParent();
        actor.traverse((o) => {
          if (o.isSkinnedMesh) o.skeleton.dispose();
        });
      }
      const surfaces = new Set(),
        materials = new Set();
      for (const group of [frozen, debris?.group])
        if (group) {
          group.removeFromParent();
          group.traverse((o) => {
            if (o.isMesh) {
              surfaces.add(o.geometry);
              if (o.material !== marble) materials.add(o.material);
            }
          });
        }
      surfaces.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}

export function frameCapture(cam, type, t, mix) {
  let widen = 0,
    lift = 0;
  if (type === "r") {
    const down = smooth((t - 0.51) / 0.08);
    widen = 0.245 - 0.23 * down;
    lift = 0.17 - 0.14 * down;
  } else if (type === "n") {
    const load =
      smooth((t - 0.419) / 0.061) * (1 - smooth((t - 0.546) / 0.055));
    widen = 0.24 + 0.11 * load + 0.08 * (1 - smooth((t - 0.32) / 0.17));
    lift = 0.14 + 0.04 * load;
  } else if (type === "b")
    widen =
      0.085 +
      0.09 * smooth((t - 0.32) / 0.14) * (1 - smooth((t - 0.546) / 0.078));
  else if (type === "q" || type === "k")
    widen =
      0.085 +
      0.117 * smooth((t - 0.13) / 0.15) * (1 - smooth((t - 0.56) / 0.115)) +
      0.185 * smooth((t - 0.431) / 0.106) * (1 - smooth((t - 0.552) / 0.066));
  cam.zoom = 1 - mix * widen;
  cam.position.y += lift * mix;
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
}
