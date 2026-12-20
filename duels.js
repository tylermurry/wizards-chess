// Rows are attackers, columns are pawn, knight, bishop, rook, queen.
// Opening / response / finish / camera
const rows = {
  p: "jab-block-cut-1 duck-rear-jab-2 cut-parry-jab-3 jab-wall-low-4 low-riposte-jab-5",
  n: "sweep-block-down-2 jab-rear-sweep-4 down-slip-cut-1 ride-wall-down-5 sweep-parry-jab-3",
  b: "jab-slip-down-4 sweep-rear-low-5 cut-parry-sweep-2 duck-counter-jab-3 down-riposte-cut-1",
  r: "down-block-sweep-5 brace-rear-down-3 sweep-slip-down-4 down-wall-cut-1 low-riposte-sweep-2",
  q: "cut-block-jab-3 low-rear-cut-1 jab-parry-low-5 slip-counter-down-2 sweep-riposte-cut-4",
  k: "brace-block-cut-4 down-rear-jab-1 cut-parry-down-5 jab-wall-sweep-3 brace-riposte-low-2",
};
export const fights = {};
for (let [a, row] of Object.entries(rows))
  row
    .split(" ")
    .forEach((script, i) => (fights[a + "pnbrq"[i]] = script.split("-")));
export const clamp = (x) => Math.max(0, Math.min(1, x)),
  ease = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x));
export const pulse = (t, a, b, c) =>
  ease((t - a) / (b - a)) - ease((t - b) / (c - b));
export function strike(g, style, v, wind = 0) {
  let [pitch, yaw, lean, bend, blade, guard] = {
    jab: [-0.69, -0.56, 0, 0.32, 1.98, 0.15],
    cut: [-0.52, -1.04, 0.17, 0.26, 1.9, 0.32],
    low: [-0.33, -1.15, -0.35, 0.59, 2.15, 0.1],
    down: [-0.31, -0.46, 0.15, 0.37, 2.01, 0.2],
    sweep: [-0.64, -1.34, 0.25, 0.17, 1.82, 0.41],
    duck: [-0.27, 0.47, 0.58, 0.61, 0.66, 0.61],
    slip: [-0.28, -0.53, -0.61, 0.13, 0.84, 0.17],
    ride: [-0.4, 0.71, 0.22, -0.22, 1.26, 0.2],
    block: [-0.17, 0.32, 0.16, -0.19, 0.54, 0.99],
    wall: [-0.2, 0.57, 0, 0.18, 0.23, 1.14],
    brace: [-0.49, 0.32, 0.05, 0.15, 0.9, 1],
    rear: [-0.51, 0.63, -0.1, -0.48, 1.28, 0.31],
    counter: [-0.75, -0.61, 0, 0.25, 2.13, 0.5],
    riposte: [-0.65, -0.91, -0.35, 0.25, 2.04, 0.4],
    parry: [-0.94, -0.7, 0.22, -0.2, 1.34, 0.31],
  }[style];
  let high = style === "down";
  g.spine.rotation.set(bend * v - 0.24 * wind, yaw * v + 0.63 * wind, lean * v);
  g.head.rotation.y = -yaw * v * 0.58;
  g.arm1.rotation.set(
    pitch * v - wind * (high ? 2.3 : 1),
    -0.22 * v,
    -wind * 0.69,
  );
  g["arm-1"].rotation.x = -guard * v;
  g.blade.rotation.x = blade * v + 0.19 * wind;
}
