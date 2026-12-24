import { mounted, finishes } from "../dawn-export-r01/bundle/dawn.js";
import { start } from "../sun-guard-r02/proof.js";
import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const $ = (s) => document.querySelector(s);
async function review() {
  const [
    { scene, r, people, materials, ids, hall, unit, sync, pose },
    pawn,
    knightMats,
  ] = await Promise.all([
    start(),
    new GLTFLoader().loadAsync("motion.glb"),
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
  const { model, clip } = await mounted("cinematic", knightMats[0]);
  const skins = [];
  model.traverse((o) => {
    if (o.isSkinnedMesh) skins.push(o);
  });
  const models = [
    { model, skin: skins.find((s) => s.skeleton.getBoneByName("Sword")) },
    prepareSkin(pawn, ids),
  ];
  const contact = people.children[0].children.find(
    (o) => o.isMesh && o.material.transparent,
  );
  const actors = models.map(({ model: actor, skin }, i) => {
    scene.add(actor);
    actor.traverse((o) => {
      if (o.isSkinnedMesh) o.material = i ? materials[1] : knightMats[0];
    });
    const feet = (
      i ? skin : skins.find((s) => s.skeleton.getBoneByName("Barrel"))
    ).skeleton.bones
      .filter((b) => b.name.startsWith("Foot"))
      .map((b) => {
        const shadow = contact.clone();
        shadow.material = contact.material.clone();
        shadow.scale.setScalar(i ? 0.56 : 0.31);
        actor.add(shadow);
        return { bone: actor.getObjectByName(b.name), shadow };
      });
    return { actor, feet, skin };
  });
  sync([], false);
  const armies = [
    ["w", "d3", "b", "e5"],
    ["b", "e6", "w", "d4"],
  ].map(([a, x, b, y]) => [unit("n", a, x, true), unit("p", b, y, true)]);
  const origins = armies.map((pair) => pair.map((u) => u.position.clone()));
  const rest = [];
  for (const u of armies.flat())
    u.traverse((o) => {
      if (o.isGroup) rest.push([o, o.position.clone(), o.rotation.clone()]);
    });
  const rigs = [ride(model, clip), bind(actors[1].actor)];
  const camera = new T.PerspectiveCamera(31, 1, 0.01, 110);
  const controls = new OrbitControls(camera, r.domElement);
  controls.minDistance = 1.6;
  controls.maxDistance = 6;
  controls.maxPolarAngle = 1.65;
  const slider = $("input"),
    play = $("#play"),
    view = $("#view"),
    swap = $("#swap");
  const limit = scoreDelay + 0.639 * 5.85;
  slider.max = limit;
  let reversed = false,
    playing = false,
    time = 0,
    last = performance.now(),
    recording = false;
  let trackedZ = 0;
  function fit() {
    const split = view.selectedIndex === 0,
      vertical = split && innerHeight > innerWidth;
    const w = innerWidth / (split && !vertical ? 2 : 1),
      h = innerHeight / (vertical ? 2 : 1);
    camera.aspect = w / h;
    const dist = Math.max(4.95, (5.7 * h) / w) * (recording ? 1 : 1.14);
    camera.zoom = Math.min(1, controls.maxDistance / dist);
    camera.position
      .set(reversed ? -1 : 1, 0.24, reversed ? -0.82 : 0.82)
      .normalize()
      .multiplyScalar(dist);
    trackedZ = reversed ? -0.45 : 0.45;
    controls.target.set(0, 0.97, trackedZ);
    camera.position.add(controls.target);
    camera.updateProjectionMatrix();
    if (view.selectedIndex === 3)
      camera.position
        .copy(controls.target)
        .add(new T.Vector3(reversed ? -1 : 1, 3.82, reversed ? -0.82 : 0.82));
    if (view.selectedIndex === 4) {
      const sign = reversed ? -1 : 1;
      controls.target.set(0.105 * sign, 1.095, -0.41 * sign);
      camera.position
        .copy(controls.target)
        .add(V(-0.93 * sign, 2.56, 1.2 * sign));
      camera.zoom = Math.min(1, camera.aspect);
    }
    controls.update();
    $(".labels").style.display = split ? "flex" : "none";
  }
  function draw(s) {
    time = s;
    const t = actionTime(s / duration);
    for (const [o, p, q] of rest) {
      o.position.copy(p);
      o.rotation.copy(q);
    }
    const i = 0,
      j = 1,
      original = armies[+reversed],
      starts = origins[+reversed];
    armies.forEach((pair, n) =>
      pair.forEach((u) => (u.visible = n === +reversed)),
    );
    for (const part of skins) part.material = knightMats[+reversed];
    actors[1].skin.material = materials[1 - Number(reversed)];
    const info = pose(original[i], original[j], t, starts[i], starts[j]);
    const yaw = info.yaw + Math.asin(0.79 / Math.sqrt(5));
    info.course = yaw;
    const point = (x, y, z) =>
      V(x, y, 1.83 + z)
        .applyAxisAngle(up, yaw)
        .add(starts[0]);
    info.clash = point(-0.626, 1.017, 0.1);
    info.riposte = point(-0.36, 1.035, 0.105);
    info.finish = starts[1]
      .clone()
      .addScaledVector(info.dir, -0.098)
      .setY(0.805);
    // Follow the shared approach without resetting the viewer's orbit.
    const mode = view.selectedIndex;
    const focus = (reversed ? -1 : 1) * (0.52 - 1.16 * info.f);
    if (mode !== 4) camera.position.z += focus - trackedZ;
    if (mode !== 4) controls.target.z += focus - trackedZ;
    trackedZ = focus;
    camera.fov =
      31 +
      (mode === 0 ? 12 : mode === 3 ? 11 : 0) * (1 - smooth((t - 0.13) / 0.16));
    camera.updateProjectionMatrix();
    const metrics = [];
    for (const k of [1, 0]) {
      const { actor, feet } = actors[k];
      const u = original[k];
      u.updateMatrixWorld(true);
      metrics[k] = rigs[k](u, k === i, t, info, starts[k]);
      actor.updateMatrixWorld(true);
      for (const { bone, shadow } of feet) {
        const p = actor.worldToLocal(bone.getWorldPosition(shadow.position));
        shadow.material.opacity =
          contact.material.opacity *
          T.MathUtils.clamp(1 - (p.y - (k ? 0.09 : 0.061)) * 12, 0.08, 1);
        p.y = 0.004;
        p.z += k ? 0.03 : 0.006;
      }
    }
    hall.tick(s * 1000, camera);
    const split = view.selectedIndex === 0,
      vertical = split && innerHeight > innerWidth;
    const w = innerWidth / (split && !vertical ? 2 : 1),
      h = innerHeight / (vertical ? 2 : 1);
    r.setScissorTest(true);
    for (const modern of split ? [false, true] : [view.selectedIndex !== 2]) {
      people.visible = !modern;
      for (const { actor } of actors) actor.visible = modern;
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
    return { t, metrics };
  }
  function reset() {
    playing = false;
    draw(0);
  }
  play.onclick = () => {
    if (time >= limit) time = view.selectedIndex === 4 ? 3.62 : 0;
    playing = !playing;
  };
  $("#reset").onclick = reset;
  swap.onclick = () => {
    reversed = !reversed;
    fit();
    swap.textContent = reversed ? "Black attacks" : "White attacks";
    if (view.selectedIndex === 4) {
      time = 3.62;
      playing = true;
    } else reset();
  };
  view.onchange = () => {
    fit();
    if (view.selectedIndex === 4) {
      time = 3.62;
      playing = true;
    }
  };
  window.onresize = fit;
  slider.oninput = () => {
    playing = false;
    draw(+slider.value);
  };
  $("#back").onclick = () => {
    reset();
    $("section").hidden = false;
  };
  $("#test").onclick = () => {
    $("section").hidden = true;
    view.selectedIndex = 0;
    $("#speed").value = "1";
    fit();
    time = 0;
    playing = true;
  };
  $("#strike").disabled = false;
  $("#strike").onclick = () => {
    $("section").hidden = true;
    view.selectedIndex = 4;
    $("#speed").value = ".25";
    fit();
    time = 3.62;
    playing = true;
  };
  $("#test").disabled = false;
  $("#test").textContent = "Test knight exchange";
  fit();
  draw(0);
  window.study = {
    sample(t) {
      playing = false;
      return draw(t);
    },
    limit,
    record() {
      recording = true;
      fit();
    },
    Ray: T.Ray,
    overhead() {
      camera.position
        .copy(controls.target)
        .add(new T.Vector3(reversed ? -1 : 1, 3.82, reversed ? -0.82 : 0.82));
      controls.update();
    },
    actors,
  };
  r.setAnimationLoop((now) => {
    if (playing) {
      time = Math.min(
        limit,
        time +
          T.MathUtils.clamp((now - last) / 1000, 0, 0.075) *
            Number($("#speed").value),
      );
      if (time >= limit) playing = false;
    }
    last = now;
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
    const origin = u.position.clone();
    function local(p) {
      p = p.clone().sub(origin).applyAxisAngle(up, -yaw);
      p.x *= -1;
      return p;
    }
    const chest = mirror(u.spine.quaternion);
    const feet = [];
    const ankle = bindP.Foot1.y;
    const move = smooth(t / 0.225);
    const braced = smooth((t - 0.11) / 0.16);
    const face = info.yaw + Math.PI;
    for (const side of [-1, 1]) {
      const id = "Foot" + side;
      const begin = V(-bindP[id].x, ankle, 0)
        .applyAxisAngle(up, u.home)
        .add(start);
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
    const hip = bindP.Root.clone();
    hip.y += Math.min(0, u.spine.position.y - u.rest) * 0.48 - 0.022 * braced;
    hip.z = -0.36 * (0.13 * counter - 0.082 * block);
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
      .lerp(info.riposte, smooth((t - 0.365) / 0.061));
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
      pole,
      axis,
      hand: point("SpearHand"),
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

// Evaluate the approved gait in mount space. Sample each track explicitly
// so seeking backwards cannot retain a procedural override from a later pose.
function ride(actor, clip) {
  const bones = {},
    base = {},
    rest = {};
  actor.updateMatrixWorld(true);
  actor.traverse((b) => {
    if (b.isBone) {
      bones[b.name] = b;
      base[b.name] = b.getWorldQuaternion(Q());
      rest[b.name] = b.getWorldPosition(V());
    }
  });
  const tracks = clip.tracks.map((track) => {
    const [id, field] = track.name.split(".");
    return [bones[id][field], track.createInterpolant()];
  });
  const point = (n) => bones[n].getWorldPosition(V());
  function set(n, q) {
    const bone = bones[n];
    bone.quaternion
      .copy(bone.parent.getWorldQuaternion(Q()).invert())
      .multiply(q)
      .multiply(base[n]);
    bone.updateMatrixWorld(true);
  }
  function between(a, b) {
    return rest[b].clone().sub(rest[a]);
  }
  const upper = between("Arm-1", "Elbow-1"),
    lower = between("Elbow-1", "Hand-1");
  function strike(target, direction, mix) {
    const shoulder = point("Arm-1");
    const axis = target.clone().sub(shoulder);
    const a = upper.length(),
      b = lower.length(),
      d = T.MathUtils.clamp(
        axis.length(),
        Math.abs(a - b) + 0.002,
        a + b - 0.002,
      );
    axis.normalize();
    const l = (a * a - b * b + d * d) / (2 * d);
    const pole = V(-0.48, -0.78, -0.93);
    const bend = pole
      .addScaledVector(axis, -pole.dot(axis))
      .normalize()
      .multiplyScalar(Math.sqrt(Math.max(0, a * a - l * l)))
      .addScaledVector(axis, l);
    const twist = (id, from, to) => {
      const q = bones[id]
        .getWorldQuaternion(Q())
        .multiply(base[id].clone().invert());
      set(
        id,
        q.slerp(
          Q().setFromUnitVectors(
            from.clone().normalize(),
            to.clone().normalize(),
          ),
          mix,
        ),
      );
    };
    twist("Arm-1", upper, bend);
    twist("Elbow-1", lower, axis.multiplyScalar(d).sub(bend));
    const wrist = point("Hand-1");
    twist("Hand-1", up, direction(wrist));
    return wrist;
  }
  // Cubic Hermite keys use seconds relative to contact, value and velocity.
  // Nonzero tangents carry angular momentum through the strike.
  function curve(time, ...keys) {
    for (let i = 1; i < keys.length; i++) {
      const [a, x, dx = 0] = keys[i - 1],
        [b, y, dy = 0] = keys[i];
      if (time > b) continue;
      const h = b - a,
        u = clamp((time - a) / h);
      return (
        x +
        (y - x) * u * u * (3 - 2 * u) +
        h * u * (1 - u) * ((1 - u) * dx - u * dy)
      );
    }
    return keys.at(-1)[1];
  }
  function chop(dt, finish, mix) {
    // Work in the vertical plane through the striking shoulder and the target.
    const shoulder = point("Arm-1");
    const out = finish.clone().sub(shoulder).setY(0).normalize();
    const arc = (a) =>
      out.clone().multiplyScalar(Math.cos(a)).addScaledVector(up, Math.sin(a));
    const radians = Math.PI / 180;
    const humerus =
      curve(
        dt,
        [-0.82, -36],
        [-0.48, 13],
        [-0.26, -5, -175],
        [0, -70, -95],
        [0.105, -75],
        [0.28, -70],
      ) * radians;
    const forearm =
      curve(
        dt,
        [-0.82, 45],
        [-0.39, 78],
        [-0.17, 42, -355],
        [0, -13, -260],
        [0.1, -26],
        [0.28, -20],
      ) * radians;
    function turn(id, q) {
      const current = bones[id]
        .getWorldQuaternion(Q())
        .multiply(base[id].clone().invert());
      set(id, current.slerp(q, mix));
    }
    turn(
      "Arm-1",
      Q().setFromUnitVectors(upper.clone().normalize(), arc(humerus)),
    );
    turn(
      "Elbow-1",
      Q().setFromUnitVectors(lower.clone().normalize(), arc(forearm)),
    );
    // The pitch at contact is calibrated to the braced pose. The sword keeps
    // accelerating instead of tracking a moving target through the descent.
    const pitch =
      curve(
        dt,
        [-0.82, 55],
        [-0.37, 108],
        [-0.19, 70, -360],
        [0, -27.9, -535],
        [0.052, -41],
        [0.16, -36],
        [0.28, -37],
      ) * radians;
    const axis = arc(pitch),
      edge = arc(pitch + Math.PI / 2);
    turn(
      "Hand-1",
      Q().setFromRotationMatrix(
        new T.Matrix4().makeBasis(edge, axis, edge.clone().cross(axis)),
      ),
    );
  }
  return (u, attacking, t, info, start) => {
    actor.position.setScalar(0);
    actor.quaternion.identity();
    const seconds = (t * 2.55) / 0.263;
    const clock = Math.min(5.32, 0.42 + seconds * 1.77);
    for (const [out, sampler] of tracks) out.fromArray(sampler.evaluate(clock));
    actor.updateMatrixWorld(true);
    const { block, counter, wind } = beat(t);
    const prepare = smooth((t - 0.174) / 0.092);
    const dt = 5.85 * (t - 0.592),
      blend = smooth((dt + 0.88) / 0.37);
    const down = smooth((t - 0.538) / 0.054);

    const cross = clamp((t - 0.295) / 0.049);
    const recoil = smooth((t - 0.353) / 0.074);

    // Small reaction through neck, bit and tail while all four hooves brace.
    const nod = 0.055 * block - 0.084 * counter + 0.078 * down;
    function adjust(n, q) {
      const b = bones[n],
        p = b.parent.getWorldQuaternion(Q());
      b.quaternion.premultiply(p.clone().invert().multiply(q).multiply(p));
      b.updateMatrixWorld(true);
    }
    const neck = point("Neck");
    const delta = spin(nod, 0.037 * counter, 0);
    adjust("Neck", delta);
    for (const n of ["BitTarget", "ReinBridge"]) {
      const b = bones[n];
      b.position.copy(
        b.parent.worldToLocal(
          point(n).sub(neck).applyQuaternion(delta).add(neck),
        ),
      );
      adjust(n, delta);
    }
    adjust(
      "Tail",
      spin(-0.11 * counter, 0, 0.14 * block - 0.18 * counter + 0.13 * down),
    );
    adjust("Switch", spin(0, 0, 0.17 * pulse(t, 0.36, 0.46, 0.59)));
    const travel = point("Barrel").z - rest.Barrel.z;
    const local = (p) => p.clone().sub(start).applyAxisAngle(up, -info.course);
    const clash = local(info.clash),
      finish = local(info.finish);
    const reach =
      prepare *
      (0.12 + 0.19 * block - 0.2 * counter - 0.11 * wind + 0.43 * down);
    const chest = spin(
      0.04 + 0.11 * block - 0.18 * counter + 0.25 * down,
      -0.18 * prepare - 0.27 * block + 0.29 * wind - 0.48 * down,
      reach,
    );
    const drive = curve(
      dt,
      [-0.51, 0],
      [-0.235, 0.36, 2.9],
      [0, 1, 1.3],
      [0.09, 1.06],
      [0.28, 0.96],
    );
    chest.slerp(
      spin(-0.1 + 0.31 * drive, -0.24 + 0.36 * drive, 0.03 + 0.51 * drive),
      blend,
    );
    const original = bones.Spine.getWorldQuaternion(Q()).multiply(
      base.Spine.clone().invert(),
    );
    // Solve the rein arm back to the gait’s closed hand as the torso turns.
    const armP = point("Arm1");
    const rein = point("Hand1"),
      reinQ = bones.Hand1.getWorldQuaternion(Q()),
      elbow = point("Elbow1");
    set("Spine", original.slerp(chest, prepare));
    const sh = point("Arm1"),
      line = rein.clone().sub(sh);
    const length = line.length(),
      a = elbow.distanceTo(armP),
      b = elbow.distanceTo(rein);
    const d = Math.min(length, a + b - 0.0001);
    const alongArm = (a * a - b * b + d * d) / (2 * d);
    line.normalize();
    const pole = elbow.clone().sub(sh);
    const bend = pole
      .addScaledVector(line, -pole.dot(line))
      .normalize()
      .multiplyScalar(Math.sqrt(Math.max(0, a * a - alongArm * alongArm)))
      .addScaledVector(line, alongArm);
    adjust(
      "Arm1",
      Q().setFromUnitVectors(
        point("Elbow1").sub(sh).normalize(),
        bend.clone().normalize(),
      ),
    );
    adjust(
      "Elbow1",
      Q().setFromUnitVectors(
        point("Hand1").sub(point("Elbow1")).normalize(),
        line.multiplyScalar(d).sub(bend).normalize(),
      ),
    );
    bones.Hand1.quaternion
      .copy(bones.Hand1.parent.getWorldQuaternion(Q()).invert())
      .multiply(reinQ);
    bones.Hand1.updateMatrixWorld(true);
    set(
      "Head",
      spin(0.2 * prepare + 0.25 * down, -0.82 * prepare, 0.11 * down),
    );
    const keys = (...rows) => {
      let v = V(...rows[0].slice(1));
      for (let i = 1; i < rows.length; i++)
        v.lerp(
          V(...rows[i].slice(1)),
          smooth((t - rows[i - 1][0]) / (rows[i][0] - rows[i - 1][0])),
        );
      return v;
    };
    const target = keys(
      [0.18, -0.28, 1.23, 0.157],
      [0.271, -0.401, 1.31, 0.026],
      [0.344, -0.41, 1.19, 0.193],
      [0.372, -0.41, 1.19, 0.193],
      [0.436, -0.33, 1.34, -0.065],
      [0.525, -0.337, 1.55, -0.012],
    );
    target.z += travel;
    if (blend < 1)
      strike(
        target,
        (w) => {
          const aim = keys(
            [0.18, -0.12, 1, 0.14],
            [0.277, -0.76, 0.3, -0.6],
            [0.344, -0.78, 0.1, -0.68],
            [0.363, -0.78, 0.1, -0.68],
            [0.439, -0.51, 0.48, -0.5],
            [0.536, -0.1, 0.88, -0.52],
          ).normalize();
          aim
            .lerp(clash.clone().sub(w).normalize(), cross * (1 - recoil))
            .normalize();
          return aim;
        },
        prepare,
      );
    if (blend > 0) chop(dt, finish, blend);
    const swordAxis = up
      .clone()
      .applyQuaternion(
        bones["Hand-1"]
          .getWorldQuaternion(Q())
          .multiply(base["Hand-1"].clone().invert()),
      );
    actor.position.copy(start);
    actor.rotation.y = info.course;
    actor.updateMatrixWorld(true);
    const axis = swordAxis.applyAxisAngle(up, info.course);
    const h = point("Hand-1"),
      goal = t < 0.45 ? info.clash : info.finish;
    const along = goal.clone().sub(h).dot(axis);
    const world = h.clone().addScaledVector(axis, along);
    return {
      wrist: h,
      elbow: point("Elbow-1"),
      shoulder: point("Arm-1"),
      axis,
      tip: h.clone().addScaledVector(axis, 0.7161),
      world,
      along,
      miss: goal.distanceTo(world),
      clock,
      boots: Object.entries(bones)
        .filter(([n]) => n.startsWith("Foot"))
        .map(([n]) => [n, point(n)]),
    };
  };
}
