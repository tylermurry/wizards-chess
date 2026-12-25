import * as T from "three";
import { bake, release } from "../docs/production/sun-capture-r01/debris.js";
import { seedFragments } from "./fragments.js";

// The frozen snapshot has one indexed mesh per part. Keep the source intact
// for a synchronous fallback if a worker is unavailable or misses the strike.
function transform(o) {
  return [o.position.toArray(), o.quaternion.toArray(), o.scale.toArray()];
}
function restore(o, [p, q, s]) {
  o.position.fromArray(p);
  o.quaternion.fromArray(q);
  o.scale.fromArray(s);
  return o;
}
function pack(g) {
  return {
    index: g.index?.array,
    attributes: Object.entries(g.attributes).map(([name, a]) => [
      name,
      a.array,
      a.itemSize,
      a.data?.stride,
      a.offset,
    ]),
  };
}
function unpack({ index, attributes }) {
  const g = new T.BufferGeometry();
  if (index) g.setIndex(new T.BufferAttribute(index, 1));
  let shared;
  for (const [name, array, size, stride, offset] of attributes) {
    if (stride) shared ??= new T.InterleavedBuffer(array, stride);
    g.setAttribute(
      name,
      stride
        ? new T.InterleavedBufferAttribute(shared, size, offset)
        : new T.BufferAttribute(array, size),
    );
  }
  return g;
}
export function simulate({ parts, position, seeded, dir, aim }) {
  const statue = new T.Group(),
    marble = new T.MeshBasicMaterial(),
    shell = new T.MeshBasicMaterial();
  statue.position.fromArray(position);
  if (seeded) seedFragments(statue);
  for (const { name, local, mesh, geometry } of parts) {
    const part = restore(new T.Group(), local);
    part.name = name;
    part.add(restore(new T.Mesh(unpack(geometry), shell), mesh));
    statue.add(part);
  }
  const { group, frames } = bake(new T.Scene(), statue, marble, {
    dir: new T.Vector3(...dir),
    aim: new T.Vector3(...aim),
  });
  const buffers = new Set([frames.buffer]);
  const chunks = group.children.map((piece) =>
    piece.children.map((m) => {
      const geometry = pack(m.geometry);
      if (geometry.index) buffers.add(geometry.index.buffer);
      for (const [, array] of geometry.attributes) buffers.add(array.buffer);
      return { geometry, local: transform(m), inside: m.material === marble };
    }),
  );
  return { data: { chunks, frames }, buffers: [...buffers] };
}

export function playback({ chunks, frames }, shell, marble) {
  const group = new T.Group();
  group.visible = false;
  for (const chunk of chunks) {
    const piece = new T.Group();
    for (const { geometry, local, inside } of chunk) {
      const surface = restore(
        new T.Mesh(unpack(geometry), inside ? marble : shell),
        local,
      );
      surface.castShadow = surface.receiveShadow = true;
      surface.geometry.computeBoundingSphere();
      piece.add(surface);
    }
    group.add(piece);
  }
  // Same packed 60 Hz samples and interpolation as the approved debris bake.
  const stride = 8 * chunks.length,
    count = frames.length / stride - 1;
  const v = new T.Vector3(),
    q = new T.Quaternion();
  return {
    group,
    seek(time) {
      const u = T.MathUtils.clamp((time - release) * 60, 0, count);
      const f = Math.min(Math.floor(u), count - 1),
        a = u - f;
      group.children.forEach((m, i) => {
        const k = f * stride + i * 8,
          next = k + stride;
        m.position.fromArray(frames, k).lerp(v.fromArray(frames, next), a);
        m.quaternion
          .fromArray(frames, k + 3)
          .slerp(q.fromArray(frames, next + 3), a);
        m.scale.setScalar(T.MathUtils.lerp(frames[k + 7], frames[next + 7], a));
      });
    },
  };
}
export function prepareDebris(scene, statue, marble, { dir, aim }) {
  const impact = { dir: dir.clone(), aim: aim.clone() };
  let worker, result;
  const stop = () => worker?.terminate();
  try {
    worker = new Worker("oath-worker.js");
    worker.onerror = stop;
    worker.onmessage = ({ data }) => {
      stop();
      if (result) return;
      result = playback(data, statue.children[0].children[0].material, marble);
      result.group.name = statue.fragmentRandom
        ? "Defender fragments"
        : "Sun Guard fragments";
      scene.add(result.group);
    };
    worker.postMessage({
      fight: true,
      position: statue.position.toArray(),
      seeded: !!statue.fragmentRandom,
      dir: dir.toArray(),
      aim: aim.toArray(),
      parts: statue.children.map((part) => ({
        name: part.name,
        local: transform(part),
        mesh: transform(part.children[0]),
        geometry: pack(part.children[0].geometry),
      })),
    });
  } catch {
    stop();
  }
  return {
    get group() {
      return result?.group;
    },
    seek(time) {
      if (!result) {
        stop();
        result = bake(scene, statue, marble, impact);
        result.group.name = statue.fragmentRandom
          ? "Defender fragments"
          : "Sun Guard fragments";
      }
      result.seek(time);
    },
    dispose() {
      stop();
      if (worker) worker.onmessage = null;
    },
  };
}
