import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
const pi = Math.PI,
  cache = {};
export function sculpt(type, mat, trim, voidMat, low = false) {
  const key = type + mat.uuid + low;
  if (cache[key]) return rig(cache[key].clone(), type);
  const root = new T.Group(),
    horse = type === "n",
    rook = type === "r",
    king = type === "k",
    queen = type === "q",
    cleric = type === "b",
    royal = king || queen,
    pawn = type === "p";
  function joint(parent, name, x, y, z) {
    let g = new T.Group();
    g.name = name;
    parent.add(g);
    g.position.set(x, y, z);
    return g;
  }
  const pieces = new Map();
  function shape(g, geo, x, y, z, m = mat, a = 0, b = 0, c = 0) {
    geo.rotateX(a);
    geo.rotateY(b);
    geo.rotateZ(c);
    geo.translate(x, y, z);
    if (!pieces.has(g)) pieces.set(g, new Map());
    let parts = pieces.get(g);
    if (!parts.has(m)) parts.set(m, []);
    parts.get(m).push(geo.index ? geo.toNonIndexed() : geo);
  }
  function oval(g, x, y, z, w, h, d, m, a, b, c) {
    shape(
      g,
      new T.SphereGeometry(1, low ? 6 : 12, low ? 4 : 8).scale(w, h, d),
      x,
      y,
      z,
      m,
      a,
      b,
      c,
    );
  }
  function box(g, x, y, z, w, h, d, m, a, b, c) {
    shape(g, new T.BoxGeometry(w, h, d), x, y, z, m, a, b, c);
  }
  function turn(g, x, y, z, points, m = mat, n = 20, rx = 0, rz = 0) {
    shape(
      g,
      new T.LatheGeometry(
        points.map(([y, r]) => new T.Vector2(r, y)),
        low ? Math.max(5, Math.floor(n * 0.46)) : n,
      ),
      x,
      y,
      z,
      m,
      rx,
      0,
      rz,
    );
  }
  function rod(g, x, y, z, r, h, m = mat, rx = 0, rz = 0) {
    shape(
      g,
      new T.CylinderGeometry(r, r, h, low ? 5 : 10),
      x,
      y,
      z,
      m,
      rx,
      0,
      rz,
    );
  }
  function wreath(g, n, r, fn) {
    for (let i = 0; i < n; i++) {
      let a = (i * 2 * pi) / n;
      fn(Math.sin(a) * r, Math.cos(a) * r, a, i);
    }
  }
  turn(
    root,
    0,
    0,
    0,
    [
      [0, 0.37],
      [0.018, 0.39],
      [0.05, 0.39],
      [0.064, 0.36],
      [0.085, 0.345],
      [0.102, 0.355],
      [0.115, 0.32],
      [0.12, 0],
    ],
    mat,
    32,
  );
  turn(
    root,
    0,
    0,
    0,
    [
      [0.045, 0.392],
      [0.058, 0.38],
      [0.065, 0.36],
    ],
    trim,
    32,
  );
  const h = horse ? 0.87 : 0.53,
    body = joint(root, "spine", 0, h, 0);
  if (horse) {
    oval(root, 0, 0.58, 0, 0.214, 0.23, 0.427);
    oval(root, 0, 0.81, 0.31, 0.154, 0.37, 0.177, mat, 0.34);
    oval(root, 0, 1.057, 0.43, 0.127, 0.142, 0.227, mat, 0.65);
    oval(root, 0, 0.962, 0.585, 0.104, 0.092, 0.114, mat, 0.45);
    for (let i = 0; i < 10; i++)
      oval(
        root,
        0,
        1.14 - i * 0.045,
        0.293 - i * 0.019,
        0.075,
        0.13,
        0.062,
        trim,
        0.56,
      );
    for (let s of [-1, 1]) {
      turn(
        root,
        s * 0.072,
        1.14,
        0.385,
        [
          [0, 0.054],
          [0.135, 0],
        ],
        mat,
        7,
        -0.15,
        -s * 0.17,
      );
      oval(root, s * 0.106, 1.075, 0.5, 0.022, 0.021, 0.021, voidMat);
      oval(root, s * 0.071, 0.958, 0.664, 0.017, 0.015, 0.02, voidMat);
      box(root, s * 0.136, 0.918, 0.27, 0.016, 0.021, 0.545, trim, -0.48);
      oval(root, s * 0.102, 0.414, -0.414, 0.051, 0.26, 0.051, mat, 0.28);
    }
    for (let i = 0; i < 4; i++) {
      let leg = joint(
        root,
        "hoof" + i,
        i % 2 ? 0.124 : -0.124,
        0.58,
        i < 2 ? 0.261 : -0.242,
      );
      turn(leg, 0, 0, 0, [
        [-0.46, 0.068],
        [-0.402, 0.057],
        [-0.38, 0.034],
        [-0.24, 0.049],
        [-0.212, 0.041],
        [-0.11, 0.083],
        [0, 0.084],
      ]);
      rod(leg, 0, -0.439, 0, 0.068, 0.041, trim);
    }
  }
  for (let s of [-1, 1]) {
    const leg = joint(
      root,
      "leg" + s,
      s * (horse ? 0.192 : 0.099),
      h,
      s * 0.041,
    );
    turn(
      leg,
      0,
      0,
      0,
      [
        [-0.385, 0.056],
        [-0.33, 0.057],
        [-0.257, 0.073],
        [-0.235, 0.064],
        [-0.215, 0.079],
        [-0.18, 0.065],
        [-0.07, 0.089],
        [0, 0.081],
      ],
      mat,
      12,
    );
    oval(leg, 0, -0.206, 0.049, 0.07, 0.073, 0.057);
    oval(leg, 0, -0.374, 0.035, 0.072, 0.052, 0.123);
    rod(leg, 0, -0.269, 0, 0.073, 0.021, trim);
  }
  let cloak = royal || cleric || rook;
  if (cloak) {
    let l = h - 0.14;
    turn(body, 0, 0, 0, [
      [-l, 0.293],
      [-l + 0.03, 0.29],
      [-0.2, 0.221],
      [0.07, 0.14],
    ]);
    turn(
      body,
      0,
      0,
      0,
      [
        [-l, 0.296],
        [-l + 0.026, 0.295],
      ],
      trim,
    );
    for (let i = -7; i <= 7; i++) {
      let a = i * 0.215;
      oval(
        body,
        0.216 * Math.sin(a),
        0.022,
        -0.197 * Math.cos(a),
        0.051,
        0.424,
        0.069,
        mat,
        0.22 * Math.cos(a),
        a,
        0.23 * Math.sin(a),
      );
    }
  }
  turn(
    body,
    0,
    0,
    0,
    [
      [-0.125, 0.235],
      [-0.097, 0.229],
      [0, 0.157],
      [0.053, 0.153],
      [0.14, 0.202],
      [0.241, 0.214],
      [0.298, 0.122],
      [0.335, 0.109],
    ],
    mat,
    16,
  );
  for (let i = 0; i < 4; i++)
    turn(
      body,
      0,
      -0.113 + i * 0.038,
      0,
      [
        [0, 0.236 - i * 0.019],
        [0.014, 0.237 - i * 0.019],
        [0.04, 0.207 - i * 0.019],
      ],
      i === 3 ? trim : mat,
    );
  oval(body, 0, 0.203, 0.104, 0.181, 0.139, 0.108);
  for (let s of [-1, 1])
    for (let i = 0; i < 3; i++)
      oval(
        body,
        s * 0.077,
        0.181 + i * 0.032,
        0.191,
        0.087,
        0.011,
        0.014,
        trim,
        0,
        s * 0.23,
        s * 0.44,
      );
  oval(body, 0, 0.22, 0.21, 0.033, 0.05, 0.019, trim);
  if (cloak) {
    for (let s of [-1, 1])
      for (let i = 0; i < 3; i++)
        oval(
          body,
          s * (0.086 + i * 0.022),
          0.171 - i * 0.021,
          -0.213 + i * 0.013,
          0.12,
          0.009,
          0.015,
          trim,
          0,
          -s * 0.4,
          s * 0.64,
        );
    oval(body, 0, 0.129, -0.26, 0.047, 0.086, 0.027, trim);
  }
  const head = joint(body, "head", 0, 0.424, 0);
  oval(head, 0, 0, 0, 0.135, 0.163, 0.139);
  if (royal || cleric) {
    oval(head, 0, -0.03, 0.066, 0.107, 0.128, 0.087);
    for (let s of [-1, 1]) {
      oval(head, 0.046 * s, -0.009, 0.142, 0.032, 0.009, 0.009, voidMat);
      oval(
        head,
        0.049 * s,
        0.007,
        0.14,
        0.046,
        0.015,
        0.018,
        mat,
        0,
        0,
        0.19 * s,
      );
      for (let i = 0; i < 4; i++)
        oval(
          head,
          s * (0.103 + 0.009 * i),
          -0.05,
          0.069 - i * 0.047,
          0.039,
          0.181,
          0.05,
          mat,
          -0.18,
        );
    }
    turn(
      head,
      0,
      -0.056,
      0.151,
      [
        [0, 0.022],
        [0.087, 0],
      ],
      mat,
      6,
    );
    if (!queen)
      for (let i = -4; i <= 4; i++)
        oval(
          head,
          0.021 * i,
          -0.143 + 0.009 * Math.abs(i),
          0.138 - 0.008 * Math.abs(i),
          0.028,
          0.119,
          0.033,
          mat,
          -0.24,
          0,
          -0.077 * i,
        );
    else oval(head, 0, -0.074, 0.144, 0.033, 0.005, 0.009, trim);
  } else {
    turn(head, 0, 0, 0, [
      [-0.127, 0.112],
      [-0.06, 0.149],
      [0.023, 0.156],
      [0.063, 0.162],
      [0.11, 0.131],
      [0.16, 0.073],
      [0.176, 0],
    ]);
    turn(
      head,
      0,
      0,
      0,
      [
        [0.005, 0.159],
        [0.034, 0.165],
      ],
      voidMat,
    );
    turn(
      head,
      0,
      0,
      0,
      [
        [0.035, 0.167],
        [0.052, 0.172],
        [0.065, 0.159],
      ],
      trim,
    );
    box(head, 0, -0.017, 0.16, 0.023, 0.13, 0.017, trim);
    for (let s of [-1, 1])
      for (let i = 1; i <= 4; i++)
        box(
          head,
          s * 0.024 * i,
          -0.049,
          0.15 - 0.007 * i,
          0.009,
          0.052,
          0.011,
          voidMat,
        );
  }
  if (rook) {
    turn(
      head,
      0,
      0,
      0,
      [
        [0.056, 0.165],
        [0.09, 0.19],
        [0.121, 0.19],
        [0.138, 0.213],
        [0.178, 0.213],
        [0.18, 0],
      ],
      mat,
      12,
    );
    wreath(head, 8, 0.18, (x, z, a) =>
      box(head, x, 0.208, z, 0.081, 0.091, 0.065, mat, 0, a),
    );
  } else if (royal) {
    turn(
      head,
      0,
      0,
      0,
      [
        [0.045, 0.139],
        [0.059, 0.163],
        [0.08, 0.149],
        [0.146, 0.166],
        [0.156, 0.174],
        [0.166, 0.159],
      ],
      trim,
    );
    wreath(head, queen ? 10 : 8, 0.145, (x, z, a, i) => {
      turn(
        head,
        x,
        0.125,
        z,
        [
          [0, 0.048],
          [0.052, 0.042],
          [i % 2 ? 0.122 : 0.178, 0],
        ],
        trim,
        5,
      );
      oval(head, x * 1.09, 0.108, z * 1.09, 0.019, 0.03, 0.019, mat);
    });
    if (king) {
      box(head, 0, 0.291, 0, 0.049, 0.27, 0.045, trim);
      box(head, 0, 0.35, 0, 0.173, 0.05, 0.045, trim);
    }
  } else if (cleric) {
    for (let s of [-1, 1])
      turn(
        head,
        s * 0.039,
        0.038,
        0,
        [
          [0, 0.121],
          [0.103, 0.115],
          [0.239, 0.061],
          [0.32, 0],
        ],
        mat,
        10,
        0,
        s * 0.09,
      );
    rod(head, 0, 0.079, 0, 0.166, 0.039, trim);
  } else if (horse) {
    for (let i = 0; i < 8; i++)
      oval(
        head,
        0,
        0.181 - i * 0.014,
        -i * 0.034,
        0.042,
        0.091,
        0.054,
        trim,
        -0.74,
      );
  }
  for (let s of [-1, 1]) {
    let arm = joint(body, "arm" + s, s * (rook ? 0.242 : 0.207), 0.237, 0);
    oval(arm, 0, -0.107, 0, 0.084, 0.164, 0.093);
    for (let i = 0; i < 3; i++)
      oval(
        arm,
        0,
        0.048 - i * 0.046,
        0,
        (rook ? 0.173 : 0.126) - i * 0.009,
        0.08,
        0.14,
        i === 1 ? trim : mat,
      );
    oval(arm, 0, -0.211, 0.091, 0.074, 0.075, 0.158, mat, 0.19);
    for (let i = 0; i < 3; i++)
      rod(
        arm,
        0,
        -0.223,
        0.107 + i * 0.032,
        0.078 - i * 0.004,
        0.023,
        i === 0 ? trim : mat,
        pi / 2,
      );
    oval(arm, 0, -0.217, 0.234, 0.068, 0.073, 0.071);
    if (s === -1 && !royal && !cleric) {
      let r = rook ? 0.25 : 0.196;
      rod(arm, 0, -0.17, 0.309, r, 0.063, trim, pi / 2);
      rod(arm, 0, -0.17, 0.347, r * 0.9, 0.021, mat, pi / 2);
      oval(arm, 0, -0.17, 0.365, 0.066, 0.066, 0.042, trim);
      wreath(arm, 12, r * 0.79, (x, y) =>
        oval(arm, x, y - 0.17, 0.363, 0.012, 0.012, 0.011, trim),
      );
    } else if (s === 1) {
      let weapon = joint(arm, "blade", 0, -0.215, 0.238);
      rod(weapon, 0, 0.04, 0, 0.023, 0.42, trim);
      oval(weapon, 0, -0.161, 0, 0.045, 0.052, 0.045, trim);
      if (rook) {
        rod(weapon, 0, 0.34, 0, 0.034, 0.59);
        box(weapon, 0, 0.595, 0, 0.185, 0.193, 0.356);
        box(weapon, 0, 0.595, 0, 0.201, 0.21, 0.109, trim);
        for (let z of [-0.17, 0.17]) {
          box(weapon, 0, 0.595, z, 0.205, 0.21, 0.046, trim);
          box(weapon, 0, 0.595, z * 1.17, 0.158, 0.166, 0.024);
        }
      } else if (cleric || pawn) {
        rod(weapon, 0, 0.184, 0, 0.022, 1.17);
        turn(
          weapon,
          0,
          0.723,
          0,
          [
            [0, 0.028],
            [0.076, cleric ? 0.106 : 0.061],
            [0.23, 0],
          ],
          trim,
          6,
        );
      } else {
        box(weapon, 0, 0.129, 0, 0.26, 0.036, 0.045, trim);
        turn(
          weapon,
          0,
          0,
          0,
          [
            [0.145, 0.056],
            [0.201, 0.061],
            [0.696, 0.04],
            [0.856, 0],
          ],
          mat,
          4,
        );
        box(weapon, 0, 0.402, 0.04, 0.011, 0.495, 0.015, trim);
      }
    }
  }
  for (let [g, sets] of pieces)
    for (let [m, geos] of sets) {
      let mesh = new T.Mesh(mergeGeometries(geos), m);
      mesh.castShadow = mesh.receiveShadow = true;
      g.add(mesh);
    }
  root.scale.setScalar(
    { p: 0.71, n: 0.87, b: 0.92, r: 1.04, q: 1, k: 1.08 }[type],
  );
  cache[key] = root;
  return rig(root.clone(), type);
}
function rig(g, type) {
  g.typeId = type;
  for (let n of [
    "spine",
    "head",
    "blade",
    "leg1",
    "leg-1",
    "arm1",
    "arm-1",
    "hoof0",
    "hoof1",
    "hoof2",
    "hoof3",
  ])
    g[n] = g.getObjectByName(n);
  return g;
}
