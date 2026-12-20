import * as T from "three";
export function lettering(host, opts, camera) {
  if (!host.ownerDocument) return { show() {}, hide() {}, layout() {} };
  const tray = document.createElement("div");
  tray.className = "insignia";
  host.append(tray);
  const slots = new Map();
  let shown = false;
  function layout(units) {
    if (!shown || !units) return;
    const keep = new Set();
    for (const [sq, u] of Object.entries(units)) {
      if (!u.visible || opts.letters === "Off") continue;
      keep.add(sq);
      let tag = slots.get(sq);
      if (!tag) {
        tag = document.createElement("span");
        tray.append(tag);
        slots.set(sq, tag);
      }
      const mark = u.typeId.toUpperCase();
      tag.textContent = mark;
      tag.className = u.color;
      tag.setAttribute(
        "aria-label",
        (u.color === "w" ? "White " : "Black ") +
          {
            K: "king",
            N: "knight",
            B: "bishop",
            Q: "queen",
            P: "pawn",
            R: "rook",
          }[mark] +
          " on " +
          sq,
      );
      const base = u.position.clone(),
        right = new T.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
      const forward = new T.Vector3().crossVectors(right, camera.up);
      const a = base.clone().project(camera),
        b = base.clone().addScaledVector(right, 1).project(camera);
      const size = (Math.abs(a.x - b.x) * innerWidth) / 2;
      const at = base
        .addScaledVector(right, opts.letters === "Large" ? 0.247 : 0.278)
        .addScaledVector(forward, opts.letters === "Large" ? 0.202 : 0.244)
        .project(camera);
      const px = Math.max(
        opts.letters === "Large" ? 19 : 16,
        Math.min(
          opts.letters === "Large" ? 38 : 30,
          size * (opts.letters === "Large" ? 0.39 : 0.29),
        ),
      );
      Object.assign(tag.style, {
        left: (at.x + 1) * 50 + "%",
        top: (1 - at.y) * 50 + "%",
        width: px + "px",
        height: px + "px",
        fontSize: Math.round(px * 0.64) + "px",
      });
    }
    for (let [sq, tag] of slots)
      if (!keep.has(sq)) {
        tag.remove();
        slots.delete(sq);
      }
  }
  return {
    layout,
    show(units) {
      shown = true;
      layout(units);
      tray.style.opacity = "1";
    },
    hide() {
      shown = false;
      tray.style.opacity = "0";
    },
  };
}
