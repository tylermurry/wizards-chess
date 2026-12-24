import { start } from "../sun-guard-r02/proof.js";
import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { clone } from "three/addons/utils/SkeletonUtils.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

import { fissures } from "../../../impact.js";
import { bake, snapshot, release } from "./debris.js";
import { soundtrack } from "./sound.js";
import { ease } from "../../../duels.js";
const $ = (s) => document.querySelector(s);
async function review() {
  const [
    { scene, r, people, materials, ids, hall, unit, sync, pose, army, fx },
    { scene: model },
  ] = await Promise.all([start(), new GLTFLoader().loadAsync("motion.glb")]);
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
  const contact = people.children[0].children.find(
    (o) => o.isMesh && o.material.transparent,
  );
  const actors = [model, clone(model)].map((actor, i) => {
    scene.add(actor);
    actor.traverse((o) => {
      if (o.isSkinnedMesh) o.material = materials[i];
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
    return { actor, feet };
  });
  sync([], false);
  const original = [unit("p", "w", "d4", true), unit("p", "b", "e5", true)];
  const starts = original.map((u) => u.position.clone());
  const rest = [];
  for (const u of original)
    u.traverse((o) => {
      if (o.isGroup) rest.push([o, o.position.clone(), o.rotation.clone()]);
    });
  const rigs = actors.map(({ actor }) => bind(actor));
  const camera = new T.PerspectiveCamera(31, 1, 0.01, 110);
  const controls = new OrbitControls(camera, r.domElement);
  controls.minDistance = 1.6;
  controls.maxDistance = 9;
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
  function fit() {
    const split = view.selectedIndex === 0,
      vertical = split && innerHeight > innerWidth;
    const w = innerWidth / (split && !vertical ? 2 : 1),
      h = innerHeight / (vertical ? 2 : 1);
    camera.aspect = w / h;
    const dist = Math.max(2.95, (4.18 * h) / w) * (recording ? 1 : 1.14);
    camera.position.set(0.68, 0.17, 0.72).normalize().multiplyScalar(dist);
    controls.target.set(0.08, 0.55, -0.08);
    camera.position.add(controls.target);
    camera.updateProjectionMatrix();
    controls.update();
    $(".labels").style.display = split ? "flex" : "none";
  }
  function evaluate(t, i) {
    for (const [o, p, q] of rest) {
      o.position.copy(p);
      o.rotation.copy(q);
    }
    const j = 1 - i;
    const info = pose(original[i], original[j], t, starts[i], starts[j]);
    const metrics = [];
    for (const k of [0, 1]) {
      const { actor, feet } = actors[k];
      const u = original[k];
      u.updateMatrixWorld(true);
      metrics.push(rigs[k](u, k === i, t, info, starts[k]));
      actor.updateMatrixWorld(true);
      for (const { bone, shadow } of feet) {
        const p = actor.worldToLocal(bone.getWorldPosition(shadow.position));
        shadow.material.opacity =
          contact.material.opacity *
          T.MathUtils.clamp(1 - (p.y - 0.09) * 12, 0.08, 1);
        p.y = 0.004;
        p.z += 0.03;
      }
    }
    return { info, metrics };
  }
  const debris = [],
    cracks = [];
  const mix = soundtrack(evaluate(0, 0).info.cues).catch((e) => {
    console.error(e);
    return null;
  });
  for (const i of [0, 1]) {
    const j = 1 - i,
      { info } = evaluate(0.64, i);
    const victim = original[j],
      actor = actors[j].actor;
    const frozen = snapshot(actor, materials[j]);
    debris[i] = [victim, frozen].map((body) =>
      bake(scene, body, army[victim.color], info),
    );
    victim.visible = actor.visible = true;
    cracks[j] = [victim, actor].map(fissures);
  }
  const audio = await mix;
  if (!audio) throw Error("Could not prepare audio");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function draw(s) {
    time = s;
    const t = actionTime(s / duration),
      i = +reversed,
      j = 1 - i;
    const { info, metrics } = evaluate(t, i),
      broken = s >= release;
    original[i].visible = true;
    original[j].visible = !broken;
    for (const pair of debris)
      for (const clip of pair) clip.group.visible = false;
    if (broken) for (const clip of debris[i]) clip.seek(s);
    for (const k of [0, 1])
      for (const crack of cracks[k])
        crack.update(
          info.aim,
          k !== j || t < 0.592 || broken
            ? -1
            : ease((t - 0.592) / 0.048) * 1.43,
        );
    fx.clear();
    fx.frame(t, info.clash, info.aim, info.dir, reduced);
    hall.tick(s * 1000, camera);
    const split = view.selectedIndex === 0,
      vertical = split && innerHeight > innerWidth;
    const w = innerWidth / (split && !vertical ? 2 : 1),
      h = innerHeight / (vertical ? 2 : 1);
    r.setScissorTest(true);
    for (const modern of split ? [false, true] : [view.selectedIndex === 1]) {
      people.visible = !modern;
      actors[i].actor.visible = modern;
      actors[j].actor.visible = modern && !broken;
      debris[i][0].group.visible = broken && !modern && s < limit;
      debris[i][1].group.visible = broken && modern && s < limit;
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
      arrival: original[i].position.distanceTo(starts[j]),
      stats: { ...r.info.render },
    };
  }
  function go() {
    audio.play(time, Number($("#speed").value), reversed);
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
  $("#test").textContent = "Test pawn capture";
  fit();
  // Compile both fracture and intact shaders before enabling timed playback.
  draw(release + 0.35);
  draw(0);
  window.study = {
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
  return (u, attacking, t, info, start) => {
    actor.scale.setScalar(1);
    actor.position.setScalar(0);
    actor.quaternion.identity();
    actor.updateMatrixWorld(true);
    const { block, counter, wind, kill } = beat(t);
    const yaw = u.rotation.y;
    function local(p) {
      p = p.clone().sub(u.position).applyAxisAngle(up, -yaw);
      p.x *= -1;
      return p;
    }
    const chest = mirror(u.spine.quaternion);
    const f = info.f;
    const feet = [];
    const move = attacking ? f : smooth(t / 0.225);
    const braced = smooth((t - 0.11) / 0.16) * (1 - info.end);
    const face = info.yaw + (attacking ? 0 : Math.PI);
    for (const side of [-1, 1]) {
      const id = "Foot" + side;
      const begin = V(-side * 0.101, 0.09, 0)
        .applyAxisAngle(up, u.home)
        .add(start);
      const dest = V(-side * 0.121, 0.09, side * (attacking ? 0.132 : 0.091))
        .applyAxisAngle(up, face)
        .add(attacking ? info.stop : start);
      // Short first step, pass the back foot, then plant the lead boot.
      const first = attacking && side === 1;
      const mid = V(-side * 0.106, 0.09, 0.218)
        .applyAxisAngle(up, face)
        .add(start);
      const phase = first
        ? smooth(move / 0.33)
        : attacking
          ? smooth((move - 0.26) / 0.44)
          : smooth((move - (side === 1 ? 0 : 0.45)) / 0.55);
      const last = first ? smooth((move - 0.62) / 0.38) : 0;
      const footTurn = first ? 0.72 * phase + 0.28 * last : phase;
      const p = begin.lerp(first ? mid : dest, phase).lerp(dest, last);
      p.y += 0.055 * Math.sin(Math.PI * (phase + last)) ** 2;
      let a =
        u.home +
        Math.atan2(Math.sin(face - u.home), Math.cos(face - u.home)) * footTurn;
      if (attacking && info.end > 0) {
        // Alternate the planted boot on the way onto the captured square.
        const near = side === -1,
          e = info.end;
        const reach = V(-side * 0.105, 0.09, near ? 0.36 : 0.605)
          .applyAxisAngle(up, face)
          .add(info.stop);
        const home = V(-side * 0.101, 0.09, 0)
          .applyAxisAngle(up, u.home)
          .add(info.b);
        const step = smooth((e - (near ? 0 : 0.24)) / 0.25);
        const settle = smooth((e - (near ? 0.49 : 0.74)) / 0.26);
        p.lerp(reach, step).lerp(home, settle);
        p.y += 0.052 * Math.sin(Math.PI * (step + settle)) ** 2;
        a +=
          Math.atan2(Math.sin(u.home - face), Math.cos(u.home - face)) * settle;
      }
      feet.push({ side, target: local(p), q: spin(0, yaw - a) });
    }
    const hip = bindP.Root.clone();
    hip.y += Math.min(0, u.spine.position.y - u.rest) * 0.48 - 0.022 * braced;
    hip.z =
      -0.36 *
      (attacking
        ? 0.085 * block + 0.151 * kill - 0.137 * counter - 0.078 * wind
        : 0.13 * counter - 0.082 * block);
    for (const { side, target } of feet) {
      const d = bindP["Thigh" + side]
        .clone()
        .sub(bindP.Root)
        .add(hip)
        .sub(target);
      hip.y = Math.min(
        hip.y,
        target.y + Math.sqrt(Math.max(0.02, 0.454 ** 2 - d.x ** 2 - d.z ** 2)),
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
    const free = chest
      .clone()
      .multiply(mirror(u["arm-1"].quaternion))
      .multiply(spin(0, 0, 0.13));
    set("UpperArm1", free);
    set("Forearm1", free.multiply(mirror(u["fore-1"].quaternion)));
    const arm = u.arm1.rotation;
    const recover = 1 - smooth((t - 0.64) / 0.128);
    const cut = attacking ? smooth((t - 0.55) / 0.05) * recover : 0;
    const upper = chest
      .clone()
      .multiply(
        spin(
          arm.x * 0.64 + 0.66 * cut,
          -arm.y,
          -0.24 - arm.z * 0.53 - 0.12 * cut,
        ),
      );
    set("UpperArm-1", upper);
    const fore = upper
      .clone()
      .multiply(
        spin(
          1.45 +
            u.fore1.rotation.x * 0.75 -
            (attacking ? 0.58 : 0.61) *
              (1 - Math.max(block, attacking ? 0 : counter, wind, kill)) -
            0.21 * cut,
        ),
      );
    set("Forearm-1", fore);
    const hand = point("SpearHand");
    const direction = up
      .clone()
      .applyQuaternion(u.blade.getWorldQuaternion(Q()))
      .applyAxisAngle(up, -yaw);
    direction.x *= -1;
    const contact = attacking
      ? info.clash.clone().lerp(info.aim, smooth((t - 0.44) / 0.09))
      : info.clash
          .clone()
          .lerp(
            info.stop.clone().addScaledVector(info.dir, -0.04).setY(0.64),
            smooth((t - 0.365) / 0.061),
          );
    if (attacking && t > 0.64) {
      contact.addScaledVector(info.side, 0.69 * smooth((t - 0.64) / 0.088));
      contact.y -= 0.32 * smooth((t - 0.64) / 0.101);
    }
    const weight = attacking
      ? Math.max(block, kill, smooth((t - 0.54) / 0.052)) * recover
      : Math.max(block, counter);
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
