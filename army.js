import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { pattern, surface } from "./patterns.js";
const maps = {},
  models = {},
  materials = {},
  parts = {},
  pi = Math.PI;
let loading;
export function prepare(progress = () => {}) {
  if (!loading) {
    let loaded = 0;
    loading = Promise.all(
      [..."pknrbqh"].map(async (key) => {
        let tex = await new T.TextureLoader().loadAsync(
          "stone/" + key + ".webp",
        );
        tex.colorSpace = T.SRGBColorSpace;
        tex.anisotropy = 1;
        maps[key] = tex;
        progress(++loaded);
      }),
    ).catch((e) => {
      loading = null;
      throw e;
    });
  }
  return loading;
}
function stone(type, black, low) {
  const key = type + black + low;
  if (materials[key]) return materials[key];
  const tex = maps[type] || null;
  const color = black ? 0x757f92 : 0xfffaf2;
  const m = low
    ? new T.MeshLambertMaterial({
        color,
        map: tex,
        emissive: black ? 0x141a23 : 0x17120e,
      })
    : new T.MeshStandardMaterial({
        color,
        roughness: black ? 0.44 : 0.54,
        metalness: black ? 0.12 : 0.02,
        map: tex,
        bumpMap: tex,
        bumpScale: 0.0045,
        emissive: black ? 0x0d111a : 0x0b0904,
      });
  // Keep the gilded inlay warm on both armies.
  if (black && !low)
    m.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <map_fragment>",
        `#include <map_fragment>
 #ifdef USE_MAP
 vec3 albedo=texture2D(map,vMapUv).rgb;
 float gild=smoothstep(.16,.40,albedo.r-albedo.b);
 diffuseColor.rgb=mix(diffuseColor.rgb,albedo*vec3(.70,.51,.29),gild*.84);
 #endif`,
      );
    };
  materials[key] = m;
  return m;
}
const V = (...args) => new T.Vector3(...args);
function loft(part, idx, unit, origin, low, type) {
  const key = type + part.id + low;
  if (parts[key]) return parts[key];
  const head = part.id === "head",
    rows = low ? 2 : head ? 46 : 22,
    cols = low ? 10 : head ? 48 : 24;
  let geo = new T.BufferGeometry(),
    pos = [],
    uv = [],
    indices = [];
  const ys = new Set(
    part.profile.map(
      (a) =>
        (a[0] - part.profile[0][0]) /
        (part.profile.at(-1)[0] - part.profile[0][0]),
    ),
  );
  for (let i = 0; i <= rows; i++) ys.add(i / rows);
  let yvals = Array.from(ys).sort((a, b) => a - b);
  for (let j = 0; j < yvals.length; j++)
    for (let i = 0; i <= cols; i++) {
      let u = i / cols,
        v = yvals[j],
        [x, y, z, c] = surface(part, u, v);
      if (head && c > 0.4) {
        let theta = (u - 0.5) * 2 * pi;
        const eye = { k: 44, q: 46, b: 56, n: 55, p: 32, r: 26 }[type] || 44;
        let nose = Math.exp(-theta * theta * 46 - (y - eye - 5) ** 2 / 24),
          socket = Math.exp(
            -((Math.abs(theta) - 0.37) ** 2) * 38 - (y - eye) ** 2 / 7,
          );
        z += (nose * 4.4 - socket * 1.9) * c;
      }
      pos.push(
        x * unit - origin.x,
        (341 - y) * unit - origin.y,
        z * unit - origin.z,
      );
      uv.push(
        ((idx % 4) + (4.5 + 503 * u) / 512) / 4,
        1 - (Math.floor(idx / 4) + (4.5 + 503 * v) / 512) / 4,
      );
      if (i && j) {
        let k = j * (cols + 1) + i;
        indices.push(k - cols - 2, k - 1, k, k - cols - 2, k, k - cols - 1);
      }
    }
  const end = (yvals.length - 1) * (cols + 1);
  for (let k = 1; k < cols - 1; k++)
    indices.push(0, k, k + 1, end, end + k + 1, end + k);
  geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  let norm = geo.attributes.normal;
  for (let j = 0; j < yvals.length; j++) {
    let i = j * (cols + 1),
      n = V()
        .fromBufferAttribute(norm, i)
        .add(V().fromBufferAttribute(norm, i + cols))
        .normalize();
    norm.setXYZ(i, n.x, n.y, n.z);
    norm.setXYZ(i + cols, n.x, n.y, n.z);
  }
  parts[key] = geo;
  return geo;
}
function mesh(g, geometry, m) {
  let obj = new T.Mesh(geometry, m);
  obj.castShadow = obj.receiveShadow = true;
  g.add(obj);
  return obj;
}
function extras(parent, gold, steel, fn) {
  const boxes = new Map();
  function add(geo, x, y, z, mat = gold, rx = 0, ry = 0, rz = 0) {
    geo.rotateX(rx);
    geo.rotateY(ry);
    geo.rotateZ(rz);
    geo.translate(x, y, z);
    if (!boxes.has(mat)) boxes.set(mat, []);
    boxes.get(mat).push(geo.index ? geo.toNonIndexed() : geo);
  }
  function pole(radius, start, end, mat = gold) {
    add(
      new T.CylinderGeometry(radius, radius, end - start, 12),
      0,
      (start + end) / 2,
      0,
      mat,
    );
  }
  function lathe(profile, m = gold, n = 16) {
    add(
      new T.LatheGeometry(
        profile.map(([y, r]) => new T.Vector2(r, y)),
        n,
      ),
      0,
      0,
      0,
      m,
    );
  }
  fn(add, pole, lathe);
  for (let [mat, ary] of boxes) mesh(parent, mergeGeometries(ary), mat);
}
const metal = new T.MeshStandardMaterial({
    color: 0xb7b9ba,
    roughness: 0.27,
    metalness: 0.47,
  }),
  grip = new T.MeshStandardMaterial({ color: 0x43332a, roughness: 0.72 });
function weapon(g, t, gold, marble) {
  extras(g, gold, metal, (add, pole, lathe) => {
    const lance = t === "p" || t === "b",
      hammer = t === "r";
    pole(
      0.017,
      lance ? -0.38 : -0.125,
      lance ? 0.71 : hammer ? 0.58 : 0.15,
      grip,
    );
    for (let i = -5; i <= 5; i++) pole(0.019, i * 0.019, i * 0.019 + 0.005);
    lathe([
      [-0.177, 0],
      [-0.156, 0.03],
      [-0.129, 0.034],
      [-0.12, 0.016],
    ]);
    if (lance) {
      pole(0.012, 0.1, 0.77);
      pole(0.023, 0.675, 0.718);
      pole(0.026, -0.393, -0.365);
      if (t === "p")
        lathe(
          [
            [0.715, 0.012],
            [0.76, 0.055],
            [0.84, 0.032],
            [1.01, 0],
          ],
          metal,
          4,
        );
      else {
        for (let j = 0; j < 8; j++) {
          let a = (j * pi) / 4;
          add(
            new T.TorusGeometry(0.066, 0.009, 5, 18),
            0.045 * Math.sin(a),
            0.807,
            0.045 * Math.cos(a),
            gold,
            0,
            a + pi / 2,
            0,
          );
        }
        lathe(
          [
            [0.72, 0.01],
            [0.785, 0.042],
            [0.856, 0.035],
            [0.964, 0],
          ],
          marble,
          8,
        );
      }
    } else if (hammer) {
      add(new T.BoxGeometry(0.126, 0.139, 0.275), 0, 0.504, 0, marble);
      for (let s of [-1, 1]) {
        add(new T.BoxGeometry(0.159, 0.169, 0.036), 0, 0.504, s * 0.135);
        add(new T.BoxGeometry(0.126, 0.137, 0.026), 0, 0.504, s * 0.162, metal);
        add(new T.OctahedronGeometry(0.059), s * 0.069, 0.504, 0, gold);
      }
      pole(0.038, 0.416, 0.597);
    } else {
      let length = t === "k" ? 0.85 : t === "n" ? 0.78 : 0.73;
      lathe(
        [
          [0.11, 0.024],
          [0.151, 0.054],
          [0.212, 0.045],
          [length - 0.105, 0.026],
          [length, 0],
        ],
        metal,
        4,
      );
      for (let s of [-1, 1]) {
        add(
          new T.BoxGeometry(0.13, 0.023, 0.033),
          s * 0.06,
          0.12,
          0,
          gold,
          0,
          0,
          s * 0.16,
        );
        add(new T.OctahedronGeometry(0.026), s * 0.122, 0.131, 0);
      }
      add(new T.OctahedronGeometry(0.045), 0, 0.123, 0);
    }
  });
}
function create(type, base, gold, low, black) {
  const root = new T.Group(),
    n = type === "n",
    height = { p: 1.03, b: 1.346, k: 1.458, n: 1.088, r: 1.28, q: 1.394 }[type],
    unit = height / 341;
  const origins = new Map([[root, V()]]);
  function joint(parent, name, pos) {
    const g = new T.Group();
    g.name = name;
    g.position.copy(pos).sub(origins.get(parent));
    parent.add(g);
    origins.set(g, pos);
    return g;
  }
  const body = joint(root, "spine", V(0, 186 * unit, 0)),
    head = joint(body, "head", V(0, (type === "b" ? 257 : 277) * unit, 0));
  const links = { head, body, skirt: body, cape: body, hair: head };
  const patternData = pattern(type);
  for (let s of [-1, 1]) {
    const arm = patternData.find((p) => p.id === "arm" + s).profile,
      fore = patternData.find((p) => p.id === "fore" + s).profile;
    const shoulder = (links["arm" + s] = joint(
      body,
      "arm" + s,
      V(s * arm[0][3] * unit, (341 - arm[1][0]) * unit, 0),
    ));
    const elbow = (links["fore" + s] = joint(
      shoulder,
      "fore" + s,
      V(s * fore[1][3] * unit, (341 - fore[1][0]) * unit, 0),
    ));
    let hand = fore.at(-3);
    const wrist = joint(
      elbow,
      s === 1 ? "blade" : "hand",
      V(s * hand[3] * unit, (341 - hand[0]) * unit, hand[4] * unit),
    );
    if (s === 1) weapon(wrist, type, gold, base);
    const leg = (links["leg" + s] = joint(
      root,
      "leg" + s,
      V(s * 24 * unit, 168 * unit, 0),
    ));
    const calf = (links["calf" + s] = joint(
      leg,
      "calf" + s,
      V(s * 28 * unit, 108 * unit, 0),
    ));
    if (n) {
      leg.rotation.z = s * 0.495;
      calf.rotation.z = -s * 0.49;
      leg.rotation.x = -0.72;
      calf.rotation.x = 1.04;
    }
  }
  function attach(t, items, factor) {
    items.forEach((p, i) => {
      let parent = links[p.id];
      mesh(
        parent,
        loft(p, i, factor, origins.get(parent), low, t),
        stone(t, black, low),
      );
    });
  }
  attach(type, patternData, unit);
  if (n) {
    let horse = joint(root, "mount", V());
    for (let key of ["chest", "tail", "neck", "muzzle", "ear1", "ear-1"])
      links[key] = horse;
    let hu = 1.045 / 341;
    for (let j = 0; j < 4; j++)
      links["hoof" + j] = joint(
        horse,
        "hoof" + j,
        V((j % 2 ? 1 : -1) * 0.072, 0.448, j < 2 ? 0.209 : -0.336),
      );
    attach("h", pattern("h"), hu);
    for (let g of [body, links.leg1, links["leg-1"]]) g.position.y += 0.19;
    links.skirt.children.find(
      (m) => m.isMesh && m.geometry === parts[type + "skirt" + low],
    ).scale.y = 0.79;
  }
  if (type === "k" || type === "q" || type === "b" || type === "r") {
    const band = joint(
      head,
      "diadem",
      V(0, unit * (type === "r" ? 319 : type === "b" ? 294 : 311), 0),
    );
    extras(band, gold, base, (add, pole, lathe) => {
      const rad = unit * (type === "q" ? 16 : 18);
      for (let j = 0; j < 2; j++)
        add(
          new T.TorusGeometry(rad, 0.0035, 6, 32),
          0,
          j * 0.017,
          0,
          gold,
          pi / 2,
        );
      for (let j = 0; j < 12; j++) {
        const a = (j * pi) / 6,
          x = Math.sin(a) * rad,
          z = Math.cos(a) * rad;
        if (type === "r") {
          if (j % 2)
            add(
              new T.BoxGeometry(0.036, 0.049, 0.019),
              x,
              0.034,
              z,
              base,
              0,
              a,
            );
          continue;
        }
        const tall = (j % 2 ? 0.061 : 0.099) * (type === "b" ? 0.62 : 1);
        add(
          new T.ConeGeometry(0.012, tall, 5),
          x * 1.06,
          tall / 2 + 0.011,
          z * 1.06,
          gold,
          0.16 * Math.cos(a),
          0,
          -0.16 * Math.sin(a),
        );
        add(new T.OctahedronGeometry(0.011), x * 1.13, tall + 0.013, z * 1.13);
      }
    });
  }
  return root;
}
export function sculpt(type, base, gold, ink, low) {
  const k = type + base.uuid + low;
  const g = (models[k] ??= create(
    type,
    base,
    gold,
    low,
    base.color.r < 0.2,
  )).clone();
  g.typeId = type;
  for (const o of [
    "spine",
    "head",
    "blade",
    "hand",
    "leg1",
    "leg-1",
    "calf1",
    "calf-1",
    "arm1",
    "arm-1",
    "fore1",
    "fore-1",
    "hoof0",
    "hoof1",
    "hoof2",
    "hoof3",
    "mount",
  ])
    g[o] = g.getObjectByName(o);
  g.rest = g.spine.position.y;
  g.fore1.rotation.x = -0.59;
  g["fore-1"].rotation.x = -0.24;
  g.blade.rotation.x = 0.87;
  return g;
}
// Batch armor and limbs in their resting pose. The rig stays available for the next action.
const batches = new Map();
export function freeze(g) {
  const key = g.typeId + g.color;
  let batch = batches.get(key);
  if (!batch) {
    const originals = new Map(),
      pivot = g.position.clone(),
      yaw = g.rotation.y;
    g.position.set(0, 0, 0);
    g.rotation.y = 0;
    g.updateMatrixWorld(true);
    g.traverse((m) => {
      if (!m.isMesh || m.material.transparent) return;
      const geo = m.geometry.clone().applyMatrix4(m.matrixWorld);
      if (!originals.has(m.material)) originals.set(m.material, []);
      originals.get(m.material).push(geo.index ? geo.toNonIndexed() : geo);
    });
    g.position.copy(pivot);
    g.rotation.y = yaw;
    batch = new T.Group();
    for (let [m, geos] of originals) mesh(batch, mergeGeometries(geos), m);
    batches.set(key, batch);
  }
  const rest = batch.clone();
  const articulated = g.children.filter((child) => !child.isMesh);
  for (let child of articulated) child.visible = false;
  g.add(rest);
  g.awaken = () => {
    g.remove(rest);
    for (let child of articulated) child.visible = true;
  };
}
