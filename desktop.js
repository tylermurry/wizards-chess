import * as T from "three";

export function walk(camera, keys, dt) {
  const right = Number(keys.has("KeyD")) - Number(keys.has("KeyA"));
  const forward = Number(keys.has("KeyW")) - Number(keys.has("KeyS"));
  const yaw = camera.rotation.y;
  const step =
    (1.65 * Math.min(dt, 0.08)) / Math.max(1, Math.hypot(right, forward));
  const p = camera.position;
  p.x = T.MathUtils.clamp(
    p.x + (right * Math.cos(yaw) - forward * Math.sin(yaw)) * step,
    -3.96,
    3.96,
  );
  p.z = T.MathUtils.clamp(
    p.z - (right * Math.sin(yaw) + forward * Math.cos(yaw)) * step,
    -3.96,
    3.96,
  );
}

// Desktop camera ownership lasts only until the player returns to the overview.
export function boardControls(canvas, start, black, render, select, exit) {
  const camera = new T.PerspectiveCamera(74, 1, 0.025, 100);
  camera.position.copy(start).y = 0.94;
  camera.rotation.set(-0.17, black ? Math.PI : 0, 0, "YXZ");
  const keys = new Set(),
    events = new AbortController();
  const options = { signal: events.signal };
  let last = performance.now(),
    frame,
    dragging = false,
    moved = 0,
    locked = false;
  const hint = document.getElementById("lookHint");
  function tick(now) {
    const aspect = canvas.clientWidth / canvas.clientHeight;
    if (aspect !== camera.aspect) {
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
    }
    walk(camera, keys, (now - last) / 1000);
    last = now;
    camera.updateMatrixWorld();
    render(now, camera);
    frame = requestAnimationFrame(tick);
  }
  function look(e) {
    if (!locked && !dragging) return;
    moved += Math.abs(e.movementX) + Math.abs(e.movementY);
    camera.rotation.y -= e.movementX * 0.0025;
    camera.rotation.x = T.MathUtils.clamp(
      camera.rotation.x - e.movementY * 0.0025,
      -1.55,
      1.55,
    );
  }
  document.addEventListener(
    "keydown",
    (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "Escape") return exit();
      if (/^Key[WASD]$/.test(e.code)) {
        e.preventDefault();
        keys.add(e.code);
      }
    },
    options,
  );
  document.addEventListener("keyup", (e) => keys.delete(e.code), options);
  window.addEventListener(
    "blur",
    () => {
      keys.clear();
      dragging = false;
    },
    options,
  );
  document.addEventListener("mousemove", look, options);
  canvas.addEventListener(
    "mousedown",
    (e) => {
      if (e.button !== 0) return;
      moved = 0;
      dragging = true;
    },
    options,
  );
  document.addEventListener(
    "mouseup",
    (e) => {
      if (e.button !== 0 || !dragging) return;
      dragging = false;
      if (moved < 5) {
        camera.updateMatrixWorld();
        select(camera);
      }
    },
    options,
  );
  document.addEventListener(
    "pointerlockchange",
    () => {
      if (document.pointerLockElement === canvas) {
        locked = true;
        hint.textContent = "Mouse to look";
      } else if (locked) exit();
    },
    options,
  );
  document.body.classList.add("walking");
  canvas.focus();
  hint.textContent = "Drag to look";
  // Sandboxed embeds and browsers that disallow capture keep drag controls.
  try {
    canvas.requestPointerLock?.()?.catch(() => {});
  } catch {}
  frame = requestAnimationFrame(tick);
  return () => {
    events.abort();
    cancelAnimationFrame(frame);
    if (document.pointerLockElement === canvas) document.exitPointerLock();
    document.body.classList.remove("walking");
  };
}
