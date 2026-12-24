import { roomBudget } from "./castle/performance.js";
import { boardControls } from "./desktop.js";
import * as T from "three";
import { wrist, promptBoard } from "./wrist.js";
import { castle } from "./castle.js";

const vec = (...v) => new T.Vector3(...v);
const files = "abcdefgh";
export function spawn(game, black) {
  for (const rank of black ? "65473281" : "34526718")
    for (const file of "edfcgbha")
      if (!game.get(file + rank)) return file + rank;
}

// Transform the tracking space, never the individual eyes or the chess simulation.
export function place(rig, head, yaw, black, ground, anchor, height) {
  const scale = ground ? 0.94 / height : 6;
  rig.scale.setScalar(scale);
  rig.rotation.y = (black ? Math.PI : 0) - yaw;
  rig.position.copy(ground ? anchor : vec(0, 9, black ? -5.55 : 5.55)).sub(
    vec(head.x, ground ? 0 : head.y, head.z)
      .multiplyScalar(scale)
      .applyQuaternion(rig.quaternion),
  );
}

export function createVR(renderer, scene, pos, match, input, restore, people) {
  const xr = renderer.xr;
  const budget = roomBudget(renderer, scene, people);
  const hall = castle();
  // Prepare materials during flat play without delaying the XR user gesture.
  hall.ready
    ?.then(() => {
      if (!xr.isPresenting && !stopWalking)
        return renderer.compileAsync(hall, new T.PerspectiveCamera(), scene);
    })
    .catch(console.warn);
  // Three computes point-light falloff in view space, measured here in metres.
  const lights = scene.children
    .filter((l) => l.isPointLight && l.intensity)
    .map((light) => ({
      light,
      intensity: light.intensity,
      distance: light.distance,
    }));
  function scaleLights(scale) {
    for (const { light, intensity, distance } of lights) {
      light.intensity = intensity / (scale * scale);
      light.distance = distance / scale;
    }
  }
  let active = false,
    rig,
    camera,
    watch,
    sign,
    introUntil,
    curtain,
    hover,
    invalid,
    dots,
    hands;
  let ground,
    black,
    height,
    transition,
    promotion,
    bad,
    until,
    pending,
    legalKey,
    legal,
    ready;
  const ray = new T.Raycaster(),
    floor = new T.Plane(vec(0, 1, 0), 0);
  const point = vec(),
    eye = vec();
  function mesh(geometry, color, parent = rig) {
    const obj = new T.Mesh(
      geometry,
      new T.MeshBasicMaterial({ color, toneMapped: false, side: T.DoubleSide }),
    );
    parent.add(obj);
    return obj;
  }
  function toggle() {
    if (ready && !transition && !promotion)
      transition = { start: performance.now(), changed: false };
  }
  function setup() {
    rig = new T.Group();
    camera = new T.PerspectiveCamera(70, 1, 0.035, 100);
    rig.add(camera);
    watch = wrist();
    sign = promptBoard();
    rig.add(sign);
    rig.add(watch.panel);
    scene.add(rig, hall);
    curtain = mesh(new T.SphereGeometry(0.15, 16, 12), 0x070608);
    Object.assign(curtain.material, {
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });
    curtain.renderOrder = 1000;
    hover = mesh(new T.BoxGeometry(0.98, 0.006, 0.98), 0x54ecff, hall);
    Object.assign(hover.material, {
      transparent: true,
      opacity: 0.39,
      depthWrite: false,
    });
    invalid = new T.Group();
    hall.add(invalid);
    for (const sign of [-1, 1])
      mesh(
        new T.BoxGeometry(0.85, 0.022, 0.105),
        0xff2410,
        invalid,
      ).rotation.y = (sign * Math.PI) / 4;
    dots = Array.from({ length: 28 }, () => {
      const dot = mesh(new T.RingGeometry(0.105, 0.16, 24), 0x5dfbc7, hall);
      dot.rotation.x = -Math.PI / 2;
      return dot;
    });
    hands = [0, 1].map((i) => {
      const pointer = xr.getController(i),
        grip = xr.getControllerGrip(i);
      rig.add(pointer, grip);
      const beam = mesh(
        new T.CylinderGeometry(0.001, 0.001, 1, 6),
        0xffdd98,
        pointer,
      );
      beam.rotation.x = Math.PI / 2;
      const tip = mesh(new T.SphereGeometry(0.006, 10, 8), 0xfff3ca, pointer);
      Object.assign(tip.material, { transparent: true, depthTest: false });
      tip.renderOrder = 902;
      const hand = { pointer, grip, beam, tip };
      pointer.addEventListener(
        "connected",
        (e) => (hand.side = e.data.handedness),
      );
      pointer.addEventListener("disconnected", () => (hand.side = null));
      pointer.addEventListener("squeezestart", toggle);
      pointer.addEventListener("selectstart", () => {
        if (!active || !ready || transition || !pointer.visible) return;
        const choice = aim(hand);
        if (choice === "exit") return xr.getSession().end();
        if (choice === "toggle") return toggle();
        const m = match();
        if (!choice || m.state !== "play") return;
        if (promotion) {
          if (choice.length === 1) {
            const to = promotion;
            promotion = null;
            m.commit(m.selected, to, choice);
          }
        } else input(choice);
      });
      return hand;
    });
    xr.addEventListener("sessionend", finish);
  }
  function boardTarget() {
    const { origin } = ray.ray;
    let choice = null,
      distance = 12;
    if (ray.ray.intersectPlane(floor, point)) {
      distance = origin.distanceTo(point);
      const x = Math.floor(point.x + 4),
        z = Math.floor(point.z + 4);
      if (x >= 0 && x < 8 && z >= 0 && z < 8) choice = files[x] + (8 - z);
    }
    // Simple upright hit volumes avoid testing thousands of triangles per controller.
    for (const p of pieces) {
      if (
        !p.box.containsPoint(origin) &&
        ray.ray.intersectBox(p.box, point) &&
        origin.distanceTo(point) < distance
      ) {
        distance = origin.distanceTo(point);
        choice = p.square;
      }
    }
    return { choice, distance };
  }
  function aim(hand) {
    const { pointer, beam, tip, side } = hand;
    pointer.updateWorldMatrix(true, false);
    ray.setFromXRController(pointer);
    const ui =
      side !== "left" &&
      watch.panel.visible &&
      ray.intersectObject(watch.panel, false)[0];
    let choice = null,
      distance = 12;
    if (ui) {
      distance = ui.distance;
      choice = watch.target(ui.uv, black, promotion);
    } else if (!promotion && match().state === "play") {
      ({ choice, distance } = boardTarget());
    }
    const len = Math.min(distance / rig.scale.x, 20);
    beam.scale.y = len;
    beam.position.z = -len / 2;
    tip.position.z = -len;
    tip.visible = !!choice;
    beam.material.color.set(choice ? 0xffdc84 : 0x917e64);
    return choice;
  }
  let pieces = [],
    positionKey;
  function updateBoard(m) {
    const key = m.game.fen();
    if (positionKey !== key) {
      positionKey = key;
      pieces = m.game
        .board()
        .flat()
        .filter(Boolean)
        .map(({ square, type }) => {
          const h = {
            p: 1.03,
            b: 1.346,
            k: 1.458,
            n: 1.088,
            r: 1.28,
            q: 1.394,
          }[type];
          return {
            square,
            box: new T.Box3().setFromCenterAndSize(
              pos(square).setY(h / 2),
              vec(0.52, h, 0.52),
            ),
          };
        });
    }
    if (legalKey !== key + m.selected) {
      legalKey = key + m.selected;
      legal = m.selected
        ? [
            ...new Set(
              m.game
                .moves({ square: m.selected, verbose: true })
                .map((move) => move.to),
            ),
          ]
        : [];
      dots.forEach((dot, i) => {
        dot.visible = !!legal[i];
        if (dot.visible) dot.position.copy(pos(legal[i])).y = 0.019;
        const occupied = legal[i] && m.game.get(legal[i]);
        dot.scale.setScalar(occupied ? 2.9 : 1);
      });
    }
    invalid.visible = !!bad;
    if (bad) invalid.position.copy(pos(bad)).y = 0.028;
  }
  let stopWalking;
  function desktopTarget(cam) {
    if (match().state !== "play") return null;
    ray.setFromCamera({ x: 0, y: 0 }, cam);
    return boardTarget().choice;
  }
  function renderDesktop(now, cam) {
    if (now > until) bad = null;
    updateBoard(match());
    const square = desktopTarget(cam);
    hover.visible = !!square;
    if (square) {
      hover.position.copy(pos(square)).y = 0.009;
      hover.material.color.set(bad === square ? 0xff2316 : 0x54ecff);
    }
    budget.update(match().state, now);
    hall.tick(now, cam);
    renderer.render(scene, cam);
  }
  function leaveBoard() {
    if (!stopWalking) return;
    stopWalking();
    stopWalking = null;
    hall.visible = false;
    budget.release();
    restore();
  }
  function enterBoard() {
    if (active || stopWalking) return;
    if (!rig) setup();
    rig.visible = false;
    hall.visible = true;
    bad = null;
    const m = match();
    stopWalking = boardControls(
      renderer.domElement,
      pos(spawn(m.game, m.flipped)),
      m.flipped,
      renderDesktop,
      (cam) => {
        const square = desktopTarget(cam);
        if (square) input(square);
      },
      leaveBoard,
    );
  }
  function frame(now, frame) {
    if (!active || !frame) return;
    const pose = frame.getViewerPose(xr.getReferenceSpace());
    if (!pose) return;
    const head = pose.transform.position;
    if (
      !ready ||
      (transition && !transition.changed && now - transition.start >= 230)
    ) {
      if (!ready) {
        height = head.y > 0.5 ? head.y : 1.65;
        introUntil = now + 6500;
      } else {
        ground = !ground;
        transition.changed = true;
      }
      const forward = vec(0, 0, -1).applyQuaternion(pose.transform.orientation);
      const yaw = Math.atan2(-forward.x, -forward.z);
      place(
        rig,
        head,
        yaw,
        black,
        ground,
        pos(spawn(match().game, black)),
        height,
      );
      sign.rotation.y = yaw;
      sign.position
        .set(0, -0.26, -1.55)
        .applyQuaternion(sign.quaternion)
        .add(head);
      scaleLights(rig.scale.x);
      ready = true;
    }
    const t = transition ? (now - transition.start) / 230 : 0;
    curtain.visible = !!transition;
    curtain.position.copy(head);
    curtain.material.opacity = T.MathUtils.clamp(Math.min(t, 2 - t), 0, 1);
    if (t >= 2) transition = null;
    const step = pending;
    pending = null;
    step?.(now);
    const m = match();
    if (now > until) bad = null;
    if (ground || m.selected || m.state === "duel") introUntil = 0;
    if (promotion)
      sign.write(
        "Promote your pawn",
        "Raise your left wrist and choose a piece",
      );
    else if (m.state === "over" || m.state === "failed")
      sign.write(
        m.state === "over" ? m.status : "Engine unavailable",
        "Choose Exit VR on your wrist to continue",
      );
    else if (now < introUntil)
      sign.write(
        "Look down to command your army",
        "Trigger to select   ·   Grip to enter board   ·   Left wrist for map",
      );
    else sign.write(null);
    updateBoard(m);
    rig.updateMatrixWorld(true);
    eye.copy(head).applyMatrix4(rig.matrixWorld);
    const left = hands.find((h) => h.side === "left" && h.grip.visible);
    const panel = watch.panel;
    panel.visible = !!left && left.grip.position.y > head.y - 0.48;
    if (panel.visible) {
      panel.position.copy(left.grip.position);
      panel.position.y += 0.115;
      panel.quaternion.setFromRotationMatrix(
        new T.Matrix4().lookAt(head, panel.position, vec(0, 1, 0)),
      );
      panel.updateMatrixWorld(true);
      watch.update(m, black, ground, eye, promotion, bad);
    }
    hover.visible = false;
    for (const hand of hands) {
      if (!hand.pointer.visible || !hand.side) continue;
      const sq = aim(hand);
      if (
        sq?.length === 2 &&
        m.state === "play" &&
        (!hover.visible || hand.side !== "left")
      ) {
        hover.visible = true;
        hover.position.copy(pos(sq)).y = 0.009;
        hover.material.color.set(bad === sq ? 0xff2316 : 0x54ecff);
      }
    }
    budget.update(m.state, now);
    hall.tick(now, camera, pose.views, rig);
    renderer.render(scene, camera);
  }
  function finish() {
    active = ready = false;
    renderer.setAnimationLoop(null);
    xr.enabled = false;
    rig.visible = hall.visible = false;
    document.body.classList.remove("immersive");
    scaleLights(1);
    budget.release();
    restore();
    if (pending) {
      requestAnimationFrame(pending);
      pending = null;
    }
  }
  async function enter() {
    if (active || stopWalking) return;
    const session = await navigator.xr.requestSession("immersive-vr", {
      requiredFeatures: ["local-floor"],
    });
    try {
      if (!rig) setup();
      black = match().flipped;
      ground = ready = false;
      transition = promotion = bad = null;
      active = rig.visible = hall.visible = xr.enabled = true;
      xr.setReferenceSpaceType("local-floor");
      document.body.classList.add("immersive");
      renderer.setAnimationLoop(frame);
      xr.setFoveation(0.55);
      await xr.setSession(session);
    } catch (error) {
      await session.end().catch(() => {});
      if (active) finish();
      throw error;
    }
  }
  return {
    enter,
    enterBoard,
    leaveBoard,
    get walking() {
      return !!stopWalking;
    },
    get active() {
      return active;
    },
    schedule(fn) {
      pending = fn;
    },
    reject(sq) {
      bad = sq;
      until = performance.now() + 650;
    },
    promote(sq) {
      promotion = sq;
    },
  };
}
