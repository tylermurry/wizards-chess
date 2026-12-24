import { ids as rookIDs, finishes } from "../lion-export-r01/bundle/lion.js";
import { start } from "../sun-guard-r02/proof.js";
import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

import { fissures } from "../../../impact.js";
import { bake, snapshot, release } from "./debris.js";
import { soundtrack } from "./sound.js";
import { ease } from "../../../duels.js";
import { tracking } from "../../../camera.js";
const $ = (s) => document.querySelector(s);
async function review() {
  const [
    { scene, r, people, materials, ids, hall, unit, sync, pose, army, fx },
    pawn,
    rook,
    rookMats,
  ] = await Promise.all([
    start(),
    new GLTFLoader().loadAsync("motion.glb"),
    new GLTFLoader().loadAsync("cinematic.glb"),
    finishes(),
  ]);
  function prepareSkin({ scene: model }, ids) {
    const parts = [];
    model.traverse((o) => {
      if (o.isSkinnedMesh) parts.push(o);
    });
    const skin = parts[0];
    // One skinned draw per finish. Retain both UV maps and baked occlusion.
    skin.geometry = mergeGeometries(
      parts.map((o) => {
        const geo = o.geometry,
          c = geo.attributes.color,
          id = ids.indexOf(o.material.name);
        if (id < 0) throw Error(o.material.name);
        const d = new Float32Array(c.count * 3);
        for (let i = 0; i < c.count; i++)
          d.set([id, c.getX(i), c.getY(i)], 3 * i);
        geo.setAttribute("detail", new T.BufferAttribute(d, 3));
        geo.setAttribute("sideUV", geo.attributes.uv1 || geo.attributes.uv);
        geo.deleteAttribute("uv1");
        geo.deleteAttribute("color");
        return geo;
      }),
    );
    parts.slice(1).forEach((o) => o.removeFromParent());
    skin.castShadow = skin.receiveShadow = true;
    skin.frustumCulled = false;
    return { model, skin };
  }
  const models = [prepareSkin(rook, rookIDs), prepareSkin(pawn, ids)];
  const contact = people.children[0].children.find(
    (o) => o.isMesh && o.material.transparent,
  );
  const actors = models.map(({ model: actor, skin }, i) => {
    scene.add(actor);
    actor.traverse((o) => {
      if (o.isSkinnedMesh) o.material = i ? materials[1] : rookMats[0];
    });
    const feet = skin.skeleton.bones
      .filter((b) => b.name.startsWith("Foot"))
      .map((b) => {
        const shadow = contact.clone();
        shadow.material = contact.material.clone();
        shadow.scale.setScalar(0.56);
        actor.add(shadow);
        return { bone: actor.getObjectByName(b.name), shadow };
      });
    return { actor, feet, skin };
  });
  sync([], false);
  const armies = [
    ["w", "d3", "b", "d5"],
    ["b", "d6", "w", "d4"],
  ].map(([a, x, b, y]) => [unit("r", a, x, true), unit("p", b, y, true)]);
  const origins = armies.map((pair) => pair.map((u) => u.position.clone()));
  const rest = [];
  for (const u of armies.flat())
    u.traverse((o) => {
      if (o.isGroup) rest.push([o, o.position.clone(), o.rotation.clone()]);
    });
  const rigs = actors.map(({ actor }) => bind(actor));
  const camera = new T.PerspectiveCamera(31, 1, 0.01, 110);
  const controls = new OrbitControls(camera, r.domElement);
  controls.minDistance = 1.6;
  controls.maxDistance = 6;
  controls.maxPolarAngle = 1.65;
  const slider = $("input"),
    play = $("#play"),
    view = $("#view"),
    swap = $("#swap");
  const limit = duration;
  slider.max = limit;
  let reversed = false,
    playing = false,
    time = 0,
    recording = false;
  let trackedZ = 0;
  function fit() {
    const split = view.selectedIndex === 0,
      vertical = split && innerHeight > innerWidth;
    const w = innerWidth / (split && !vertical ? 2 : 1),
      h = innerHeight / (vertical ? 2 : 1);
    camera.aspect = w / h;
    const dist = Math.max(4.58, (5.22 * h) / w) * (recording ? 1 : 1.14);
    camera.zoom = Math.min(1, controls.maxDistance / dist);
    camera.position
      .set(reversed ? 1 : -1, 0.14, reversed ? 0.32 : -0.32)
      .normalize()
      .multiplyScalar(dist);
    trackedZ = reversed ? -0.45 : 0.45;
    controls.target.set(-0.5, 0.97, trackedZ);
    camera.position.add(controls.target);
    camera.updateProjectionMatrix();
    controls.enabled = view.selectedIndex !== 3;
    camera.fov = 31;
    camera.updateProjectionMatrix();
    controls.update();
    $(".labels").style.display = split ? "flex" : "none";
  }
  const debris = [],
    cracks = [],
    crackMats = [];
  function evaluate(t, color, elapsed) {
    for (const [o, p, q] of rest) {
      o.position.copy(p);
      o.rotation.copy(q);
    }
    const i = 0,
      j = 1,
      original = armies[color],
      starts = origins[color];
    armies.forEach((pair, n) => pair.forEach((u) => (u.visible = n === color)));
    actors[0].skin.material = rookMats[color];
    actors[1].skin.material = crackMats[color] || materials[1 - color];
    const info = pose(original[i], original[j], t, starts[i], starts[j]);
    const metrics = [];
    for (const k of [1, 0]) {
      const { actor, feet } = actors[k];
      const u = original[k];
      u.updateMatrixWorld(true);
      metrics[k] = rigs[k](u, k === i, t, info, starts[k], elapsed);
      actor.updateMatrixWorld(true);
      for (const { bone, shadow } of feet) {
        const p = actor.worldToLocal(bone.getWorldPosition(shadow.position));
        shadow.material.opacity =
          contact.material.opacity *
          T.MathUtils.clamp(1 - (p.y - (k ? 0.09 : 0.141)) * 12, 0.08, 1);
        p.y = 0.004;
        p.z += 0.03;
      }
    }
    info.aim.copy(info.stop).addScaledVector(info.dir, 0.782).setY(0.665);
    return { info, metrics };
  }
  const mix = soundtrack(evaluate(0, 0, 0).info.cues);
  for (const color of [0, 1]) {
    const { info } = evaluate(0.64, color, release);
    const victim = armies[color][1],
      actor = actors[1].actor;
    const frozen = snapshot(actor, materials[1 - color]);
    debris[color] = [victim, frozen].map((body) =>
      bake(scene, body, army[victim.color], info),
    );
    victim.visible = actor.visible = people.visible = true;
    cracks[color] = [victim, actor].map(fissures);
    crackMats[color] = actors[1].skin.material;
  }
  const audio = await mix;
  if (!audio) throw Error("Could not prepare audio");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function draw(s) {
    time = s;
    const t = actionTime(s / duration),
      color = +reversed,
      original = armies[color],
      starts = origins[color],
      i = 0,
      j = 1 - i;
    const { info, metrics } = evaluate(t, color, s),
      broken = s >= release;
    original[i].visible = true;
    original[j].visible = !broken;
    for (const pair of debris)
      for (const clip of pair) clip.group.visible = false;
    if (broken) for (const clip of debris[color]) clip.seek(s);
    for (const k of [0, 1])
      for (const crack of cracks[k])
        crack.update(
          info.aim,
          k !== color || t < 0.592 || broken
            ? -1
            : ease((t - 0.592) / 0.048) * 1.43,
        );
    fx.clear();
    fx.frame(t, info.clash, info.aim, info.dir, reduced);
    if (view.selectedIndex === 3) {
      const blend = tracking(camera, {
        victim: "p",
        angle: reversed ? 0 : Math.PI,
        distance: 11,
        attacker: original[0],
        point: info.b,
        dir: info.dir,
        t,
        shot: 5,
        reduced,
        tall: true,
      });
      camera.zoom =
        (1 - (0.245 - 0.23 * smooth((t - 0.51) / 0.08)) * blend) *
        Math.min(1, camera.aspect / 0.95);
      camera.position.y += (0.17 - 0.14 * smooth((t - 0.51) / 0.08)) * blend;
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
    } else {
      const focus =
        (reversed ? -1 : 1) * (0.45 - 0.39 * info.f - 0.56 * info.end);
      camera.position.z += focus - trackedZ;
      controls.target.z += focus - trackedZ;
      trackedZ = focus;
    }
    hall.tick(s * 1000, camera);
    const split = view.selectedIndex === 0,
      vertical = split && innerHeight > innerWidth;
    const w = innerWidth / (split && !vertical ? 2 : 1),
      h = innerHeight / (vertical ? 2 : 1);
    r.setScissorTest(true);
    for (const modern of split ? [false, true] : [view.selectedIndex !== 2]) {
      people.visible = !modern;
      actors[i].actor.visible = modern;
      actors[j].actor.visible = modern && !broken;
      debris[color][0].group.visible = broken && !modern && s < limit;
      debris[color][1].group.visible = broken && modern && s < limit;
      const x = split && !vertical && modern ? w : 0,
        y = vertical && !modern ? h : 0;
      r.setViewport(x, y, w, h);
      r.setScissor(x, y, w, h);
      r.shadowMap.needsUpdate = true;
      r.render(scene, camera);
    }
    r.setScissorTest(false);
    slider.value = time;
    play.textContent = playing ? "Pause" : time >= limit ? "Replay" : "Play";
    $("output").textContent = time.toFixed(2) + " / " + limit.toFixed(2);
    return {
      t,
      metrics,
      broken,
      arrival: actors[0].actor.position.distanceTo(starts[j]),
      stats: { ...r.info.render },
    };
  }
  function go() {
    audio.play(time, Number($("#speed").value));
    playing = true;
  }
  $("#speed").onchange = () => {
    if (playing) go();
  };
  $("#mute").onclick = () => {
    const mute = audio.mute();
    $("#mute").textContent = mute ? "Unmute" : "Mute";
    $("#mute").setAttribute("aria-pressed", String(mute));
  };
  function reset() {
    audio.stop();
    playing = false;
    draw(0);
  }
  play.onclick = () => {
    if (time >= limit) time = 0;
    if (playing) {
      playing = false;
      audio.stop();
    } else go();
  };
  $("#reset").onclick = reset;
  swap.onclick = () => {
    reversed = !reversed;
    fit();
    swap.textContent = reversed ? "Black attacks" : "White attacks";
    reset();
  };
  view.onchange = fit;
  window.onresize = fit;
  slider.oninput = () => {
    audio.stop();
    playing = false;
    draw(+slider.value);
  };
  $("#back").onclick = () => {
    reset();
    $("section").hidden = false;
  };
  $("#test").onclick = () => {
    $("section").hidden = true;
    time = 0;
    go();
  };
  $("#test").disabled = false;
  $("#test").textContent = "Test rook capture";
  fit();
  // Compile both fracture and intact shaders before enabling timed playback.
  draw(release + 0.35);
  draw(0);
  window.study = {
    Ray: T.Ray,
    audio,
    debris,
    release,
    sample(t) {
      audio.stop();
      playing = false;
      return draw(t);
    },
    limit,
    record() {
      recording = true;
      fit();
    },
    actors,
  };
  r.setAnimationLoop(() => {
    if (playing) {
      time = Math.min(limit, audio.clock());
      if (time >= limit) playing = false;
    }
    draw(time);
  });
}
import { actionTime, duration, scoreDelay, smooth } from "../../../camera.js";
import { beat } from "../../../direction.js";
import { pulse, clamp } from "../../../duels.js";
const V = (...v) => new T.Vector3(...v),
  Q = () => new T.Quaternion();
const spin = (x, y = 0, z = 0) => Q().setFromEuler(new T.Euler(x, y, z));
const mirror = (q) => new T.Quaternion(q.x, -q.y, -q.z, q.w);
const up = V(0, 1, 0);
// Bone deltas in Sun Guard bind space, with an X reflection to put the
// gripping hand on the same side as the production pawn.
function bind(actor) {
  actor.updateMatrixWorld(true);
  const bones = {},
    bindQ = {},
    bindP = {},
    offset = {};
  actor.traverse((b) => {
    if (!b.isBone) return;
    bones[b.name] = b;
    bindQ[b.name] = b.getWorldQuaternion(Q());
    bindP[b.name] = b.getWorldPosition(V());
    offset[b.name] = b.position.clone();
  });
  function set(n, q) {
    const b = bones[n];
    b.quaternion
      .copy(b.parent.getWorldQuaternion(Q()).invert())
      .multiply(q)
      .multiply(bindQ[n]);
    b.updateMatrixWorld(true);
  }
  const point = (n) => bones[n].getWorldPosition(V());
  const root = bones.Root;
  return (u, attacking, t, info, start, elapsed) => {
    actor.scale.setScalar(1);
    actor.position.setScalar(0);
    actor.quaternion.identity();
    actor.updateMatrixWorld(true);
    const { block, counter, wind, kill } = beat(t);
    const yaw = u.rotation.y;
    const seconds = (t * 2.55) / 0.263;
    // Hold both boots through the fracture, then step onto the captured square.
    const recovery = smooth((t - 0.64) / 0.106);
    const phase =
      t <= 0.64
        ? Math.min(4, (seconds - 0.19) / 0.545)
        : 4 + Math.max(0, (elapsed - 5.4) / 0.57);

    const moving =
      t > 0.64
        ? smooth((elapsed - 5.36) / 0.31) * (1 - smooth((elapsed - 7.28) / 0.4))
        : smooth(seconds / 0.45) * (1 - smooth((seconds - 2.03) / 0.44));
    const weightShift = Math.sin(Math.PI * phase) * moving;
    const load = smooth((t - 0.432) / 0.091);
    const pull = smooth((t - 0.493) / 0.099);
    const settle = smooth((t - 0.595) / 0.043);
    const lift = pulse(t, 0.184, 0.271, 0.344);
    const ramp = smooth(t / 0.17);
    const origin = u.position.clone();
    if (attacking) {
      // Hold the stance farther back to make room for the longer working haft.
      const x = clamp((seconds - 0.13) / 2.28);
      const travel = 0.86 * (0.56 * x + 0.44 * x * x * (3 - 2 * x));
      origin
        .copy(start)
        .addScaledVector(
          info.dir,
          travel -
            0.008 * block -
            0.068 * counter -
            0.061 * load +
            0.122 * pull -
            0.004 * settle,
        );
    }
    if (attacking && t > 0.64) {
      const f = clamp((elapsed - 5.32) / 2.43);
      origin
        .copy(start)
        .addScaledVector(
          info.dir,
          0.917 + 1.083 * (0.63 * f + 0.37 * f * f * (3 - 2 * f)),
        );
    }
    function local(p) {
      p = p.clone().sub(origin).applyAxisAngle(up, -yaw);
      p.x *= -1;
      return p;
    }
    const chest = attacking
      ? spin(
          0.064 * ramp +
            0.135 * block -
            0.15 * counter -
            0.17 * load +
            0.47 * pull +
            0.08 * settle,
          0.084 * weightShift + 0.22 * block - 0.22 * load + 0.64 * pull,
          -0.046 * weightShift,
        )
      : mirror(u.spine.quaternion);
    if (attacking)
      chest.slerp(
        spin(0.064 * moving, 0.084 * weightShift, -0.046 * weightShift),
        recovery,
      );
    const f = info.f;
    const feet = [];
    const ankle = bindP.Foot1.y;
    const move = attacking ? f : smooth(t / 0.225);
    const braced = smooth((t - 0.11) / 0.16);
    const face = info.yaw + (attacking ? 0 : Math.PI);
    for (const side of [-1, 1]) {
      const id = "Foot" + side;
      const begin = V(-bindP[id].x, ankle, 0)
        .applyAxisAngle(up, u.home)
        .add(start);
      if (attacking) {
        // Alternating swings in real time. Both boots lock during weight transfer.
        const p = begin.clone();
        let pitch = 0;
        for (const [step, to] of side < 0
          ? [
              [0, 0.183],
              [2, 0.722],
              [4, 1.29],
              [6, 2],
            ]
          : [
              [1, 0.447],
              [3, 1.006],
              [5, 1.64],
              [7, 2],
            ]) {
          const v = clamp((phase - step) / 0.9);
          const dest = begin.clone().addScaledVector(info.dir, to);
          p.lerp(dest, v * v * (3 - 2 * v));
          if (v > 0 && v < 1) {
            pitch =
              0.132 * pulse(v, 0, 0.27, 0.63) - 0.086 * pulse(v, 0.63, 0.8, 1);
            const pivot = V(0, -ankle, pitch > 0 ? 0.162 : -0.08);
            p.add(
              pivot
                .clone()
                .sub(pivot.clone().applyQuaternion(spin(pitch)))
                .applyAxisAngle(up, face),
            );
            p.y += 0.035 * Math.sin(Math.PI * v) ** 2;
          }
        }
        feet.push({ side, target: local(p), q: spin(pitch) });
      } else {
        const dest = V(-side * 0.121, ankle, side * 0.091)
          .applyAxisAngle(up, face)
          .add(start);
        const v = smooth((move - (side === 1 ? 0 : 0.45)) / 0.55);
        const p = begin.lerp(dest, v);
        p.y += 0.055 * Math.sin(Math.PI * v) ** 2;
        const a =
          u.home +
          Math.atan2(Math.sin(face - u.home), Math.cos(face - u.home)) * v;
        feet.push({ side, target: local(p), q: spin(0, yaw - a) });
      }
    }
    const hip = bindP.Root.clone();
    if (attacking) {
      hip.y += 0.046 * recovery + 0.042 * smooth((elapsed - 7.42) / 0.44);
      hip.x += 0.064 * weightShift;
      hip.y -=
        0.042 * smooth(seconds / 0.47) +
        0.018 * moving * Math.cos(2 * Math.PI * phase) +
        0.028 * block +
        0.026 * counter -
        0.013 * load +
        0.062 * pull -
        0.003 * settle;
    } else {
      hip.y += Math.min(0, u.spine.position.y - u.rest) * 0.48 - 0.022 * braced;
      hip.z = -0.36 * (0.13 * counter - 0.082 * block);
    }
    for (const { side, target } of feet) {
      const d = bindP["Thigh" + side]
        .clone()
        .sub(bindP.Root)
        .add(hip)
        .sub(target);
      hip.y = Math.min(
        hip.y,
        target.y +
          Math.sqrt(
            Math.max(
              0.02,
              (attacking ? 0.6175 : 0.454) ** 2 - d.x ** 2 - d.z ** 2,
            ),
          ),
      );
    }
    root.position.copy(offset.Root).add(hip.sub(bindP.Root));
    set("Root", Q());
    set("Spine", chest);
    set("Head", chest.clone().multiply(mirror(u.head.quaternion)));
    const slopes = [];
    for (const { side, target, q } of feet) {
      const A = "Thigh" + side,
        B = "Shin" + side,
        C = "Foot" + side;
      const a = bindP[B].clone().sub(bindP[A]),
        b = bindP[C].clone().sub(bindP[B]);
      const delta = target.clone().sub(point(A)),
        axis = delta.clone().normalize();
      const l =
        (a.lengthSq() - b.lengthSq() + delta.lengthSq()) / (2 * delta.length());
      const pole = V(side * 0.18, 0, 1);
      const knee = pole
        .addScaledVector(axis, -axis.dot(pole))
        .normalize()
        .multiplyScalar(Math.sqrt(Math.max(0, a.lengthSq() - l * l)))
        .addScaledVector(axis, l);
      const thigh = Q().setFromUnitVectors(
        a.normalize(),
        knee.clone().normalize(),
      );
      set(A, thigh);
      set(
        B,
        Q().setFromUnitVectors(b.normalize(), delta.sub(knee).normalize()),
      );
      set(C, q);
      slopes.push(new T.Euler().setFromQuaternion(thigh).x);
    }
    set("Front", spin(Math.min(0, ...slopes) * 0.96));
    set("Back", spin(Math.max(0, ...slopes) * 0.85));
    const free = attacking
      ? chest
          .clone()
          .multiply(
            spin(
              -0.19 * ramp -
                0.27 * weightShift +
                (-0.48 * load + 0.51 * pull) * (1 - recovery),
              0,
              0.18,
            ),
          )
      : chest
          .clone()
          .multiply(mirror(u["arm-1"].quaternion))
          .multiply(spin(0, 0, 0.13));
    set("UpperArm1", free);
    set(
      "Forearm1",
      free.multiply(
        attacking
          ? spin(-0.38 * ramp + (-0.43 * load + 0.27 * pull) * (1 - recovery))
          : mirror(u["fore-1"].quaternion),
      ),
    );
    if (attacking) {
      // Shift the entire rigid weapon along its local axis, leaving the glove fixed.
      const slide = 0.46;
      const socket = bones.Hammer_socket;
      socket.position
        .copy(offset.Hammer_socket)
        .addScaledVector(
          up.clone().applyQuaternion(bindQ.HammerHand.clone().invert()),
          slide,
        );
      const body = info.stop
        .clone()
        .addScaledVector(info.dir, 0.782)
        .setY(0.665);
      const contact = info.clash.clone().lerp(body, load);
      const poll = V((85 * 1.28) / 990, (131 * 1.28) / 990 + slide, 0);
      // Pitch about the transverse axis. Keep the striking face underneath at impact.
      const drive = clamp((t - 0.512) / 0.08);
      const drop = drive * drive * (1.7 - 0.7 * drive);
      const pitch =
        0.21 +
        0.048 * weightShift -
        0.74 * lift +
        1.08 * block +
        0.29 * counter -
        1.09 * smooth((t - 0.428) / 0.059) +
        1.94 * drop +
        0.06 * settle;
      const cant = 0.18 + 0.29 * block + 0.65 * load - 0.55 * drop;
      const tool = spin(pitch)
        .multiply(spin(0, 0, -cant))
        .multiply(spin(0, -Math.PI / 2));
      tool.slerp(
        spin(0.21 + 0.048 * weightShift)
          .multiply(spin(0, 0, -0.18))
          .multiply(spin(0, -Math.PI / 2)),
        recovery,
      );
      const wrist = V(
        -0.39 - 0.063 * counter,
        0.692 +
          0.049 * ramp +
          0.025 * weightShift +
          0.595 * lift +
          0.127 * counter,
        0.227 + 0.06 * weightShift - 0.17 * lift,
      );
      const target = local(contact).sub(poll.clone().applyQuaternion(tool));
      wrist.lerp(target, block);
      wrist.lerp(V(-0.43, 1.32, 0.14), load);
      const atImpact = local(body).sub(
        poll.clone().applyQuaternion(
          spin(1.06)
            .multiply(spin(0, 0, -0.28))
            .multiply(spin(0, -Math.PI / 2)),
        ),
      );
      wrist.lerp(atImpact, smooth((t - 0.542) / 0.05));

      wrist.lerp(
        V(-0.39, 0.741 + 0.025 * weightShift, 0.227 + 0.06 * weightShift),
        recovery,
      );
      const shoulder = point("UpperArm-1");
      const a = bindP["Forearm-1"].clone().sub(bindP["UpperArm-1"]);
      const b = bindP.HammerHand.clone().sub(bindP["Forearm-1"]);
      const axis = wrist.clone().sub(shoulder);
      const length = T.MathUtils.clamp(
        axis.length(),
        Math.abs(a.length() - b.length()) + 0.001,
        a.length() + b.length() - 0.001,
      );
      axis.normalize();
      const l = (a.lengthSq() - b.lengthSq() + length * length) / (2 * length);
      // Keep the elbow outside the breastplate as the hand passes below it.
      const pole = V(
        0.1 + 1.8 * load - 2.9 * smooth((t - 0.564) / 0.028),
        -1,
        -0.96 + 1.7 * load - 2 * smooth((t - 0.564) / 0.028),
      );
      pole.lerp(V(0.1, -1, -0.96), recovery);
      const elbow = pole
        .addScaledVector(axis, -pole.dot(axis))
        .normalize()
        .multiplyScalar(Math.sqrt(Math.max(0, a.lengthSq() - l * l)))
        .addScaledVector(axis, l);
      // Lead with the elbow. Rotate the forearm around the outside of the
      // shoulder rather than solving a folded wrist path through the torso.
      const action = smooth((t - 0.435) / 0.085);
      const upperBeat = smooth((t - 0.505) / 0.087);
      const lowerBeat = smooth((t - 0.52) / 0.072);
      const upperDir = V(-0.145, 0.014, 0.12)
        .lerp(V(-0.038, -0.181, -0.04), upperBeat)
        .normalize();
      const foreDir = V(
        0.02,
        Math.cos(0.18 + 2.3 * lowerBeat),
        Math.sin(0.18 + 2.3 * lowerBeat),
      ).normalize();
      const arrive = smooth((t - 0.572) / 0.02);
      const aimUpper = elbow.clone().normalize();
      const aimFore = axis.multiplyScalar(length).sub(elbow).normalize();
      aimUpper.lerp(upperDir, action * (1 - arrive)).normalize();
      aimFore.lerp(foreDir, action * (1 - arrive)).normalize();
      set("UpperArm-1", Q().setFromUnitVectors(a.normalize(), aimUpper));
      set("Forearm-1", Q().setFromUnitVectors(b.normalize(), aimFore));
      set("HammerHand", tool);
      actor.scale.x = -1;
      actor.position.copy(origin);
      actor.rotation.y = yaw;
      actor.updateMatrixWorld(true);
      // Check the actual rigid socket, including its offset from the glove.

      const marker = (x, y) =>
        socket.localToWorld(
          V(x, y, 0).applyQuaternion(bindQ.Hammer_socket.clone().invert()),
        );
      const world = marker((85 * 1.28) / 990, (133 * 1.28) / 990);
      const tail = marker(0, (-564 * 1.28) / 990);
      return {
        miss: world.distanceTo(contact),
        tail: tail.y,
        lowest: Math.min(point("Foot1").y, point("Foot-1").y),
        world,
        pitch,
        wrist: point("HammerHand"),
        elbow: point("Forearm-1"),
        shoulder: point("UpperArm-1"),
        boots: [point("Foot1"), point("Foot-1")],
        contact,
      };
    }
    const arm = u.arm1.rotation;

    const upper = chest
      .clone()
      .multiply(spin(arm.x * 0.64, -arm.y, -0.24 - arm.z * 0.53));
    set("UpperArm-1", upper);
    const fore = upper
      .clone()
      .multiply(
        spin(
          1.45 +
            u.fore1.rotation.x * 0.75 -
            0.61 * (1 - Math.max(block, counter, wind, kill)),
        ),
      );
    set("Forearm-1", fore);
    const hand = point("SpearHand");
    const direction = up
      .clone()
      .applyQuaternion(u.blade.getWorldQuaternion(Q()))
      .applyAxisAngle(up, -yaw);
    direction.x *= -1;
    const contact = info.clash
      .clone()
      .lerp(
        info.stop.clone().addScaledVector(info.dir, -0.04).setY(0.81),
        smooth((t - 0.365) / 0.061),
      );
    const weight = Math.max(block, counter);
    const to = local(contact).sub(hand);
    const distance = to.length();
    // Offset of the socket from the hand pivot matters at the crossed blades.
    const grip = bindP.Pike_socket.clone().sub(bindP.SpearHand);
    const aim = Q().setFromUnitVectors(up, to.clone().normalize());
    const radial = grip.clone().applyQuaternion(aim);
    direction.lerp(to.clone().sub(radial).normalize(), weight).normalize();
    const handQ = Q().setFromUnitVectors(up, direction);
    if (weight > 0.001) {
      const shaft = grip.clone().applyQuaternion(handQ);
      const along =
        Math.sqrt(Math.max(0, distance ** 2 - grip.x ** 2 - grip.z ** 2)) -
        grip.y;
      const at = shaft.addScaledVector(direction, along);
      const correction = Q().setFromUnitVectors(
        at.normalize(),
        to.clone().normalize(),
      );
      handQ.premultiply(Q().slerp(correction, weight));
    }
    set("SpearHand", handQ);
    const socket = bones.Pike_socket;
    const extension = 0.129;
    socket.position
      .copy(offset.Pike_socket)
      .addScaledVector(
        up.clone().applyQuaternion(bindQ.SpearHand.clone().invert()),
        extension,
      );
    actor.scale.x = -1;
    actor.position.copy(u.position);
    actor.rotation.y = yaw;
    actor.updateMatrixWorld(true);
    const pole = point("Pike_socket"),
      axis = up.clone().transformDirection(socket.matrixWorld);
    const delta = contact.clone().sub(pole);
    const along = delta.dot(axis);
    return {
      distance,
      extension,
      miss: delta.addScaledVector(axis, -along).length(),
      along,
      tail: pole.y - 0.6912 * axis.y,
      lowest: Math.min(point("Foot1").y, point("Foot-1").y),
      hip: point("Root").y,
    };
  };
}
review().catch((e) => {
  console.error(e);
  $("#test").textContent = "Load failed";
});
