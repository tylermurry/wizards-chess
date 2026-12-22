// Compact Blender's static meshes without changing the approved source.
// Positions have <0.0005-square error per axis. Bake channels fit in 8 bits.
import { readFile, writeFile } from "node:fs/promises";
import { gzipSync } from "node:zlib";
import assert from "node:assert/strict";
for (const name of ["landing", "entry", "aisle", "vault", "pier"]) {
  const raw = await readFile(
    new URL(
      (name === "landing" ? "../castle-section-r01/" : "./") + name + ".glb",
      import.meta.url,
    ),
  );
  const end = 20 + raw.readUInt32LE(12);
  const doc = JSON.parse(raw.toString("utf8", 20, end));
  const source = raw.subarray(end + 8);
  const buffers = [];
  let bytes = 0;
  for (const node of doc.nodes) {
    assert(!node.scale && !node.matrix);
    node.scale = [1 / 1800, 1 / 1800, 1 / 1800];
    for (const p of doc.meshes[node.mesh].primitives) {
      for (const [kind, index] of Object.entries({
        ...p.attributes,
        index: p.indices,
      })) {
        const a = doc.accessors[index],
          v = doc.bufferViews[a.bufferView];
        assert(!v.byteStride && !a.byteOffset);
        const buf = source.subarray(
          v.byteOffset || 0,
          (v.byteOffset || 0) + v.byteLength,
        );
        let data;
        if (kind === "POSITION") {
          assert.equal(a.componentType, 5126);
          data = Buffer.alloc(a.count * 8);
          for (let j = 0; j < a.count * 3; j++)
            data.writeInt16LE(
              Math.round(buf.readFloatLE(4 * j) * 1800),
              8 * Math.floor(j / 3) + 2 * (j % 3),
            );
          v.byteStride = 8;
          a.componentType = 5122;
          for (const key of ["min", "max"])
            a[key] = a[key].map((x) => Math.round(x * 1800));
        } else if (kind === "NORMAL") {
          assert.equal(a.componentType, 5126);
          data = Buffer.alloc(a.count * 4);
          for (let j = 0; j < a.count * 3; j++)
            data.writeInt8(
              Math.round(buf.readFloatLE(4 * j) * 127),
              4 * Math.floor(j / 3) + (j % 3),
            );
          v.byteStride = 4;
          a.componentType = 5120;
          a.normalized = true;
        } else if (kind === "COLOR_0") {
          assert.equal(a.componentType, 5123);
          data = Buffer.alloc(a.count * 4);
          for (let j = 0; j < data.length; j++)
            data[j] = Math.round(buf.readUInt16LE(2 * j) / 257);
          a.componentType = 5121;
        } else {
          assert.equal(kind, "index");
          data = buf;
        }
        v.byteOffset = bytes;
        v.byteLength = data.length;
        const pad = Buffer.alloc((4 - (data.length % 4)) % 4);
        buffers.push(data, pad);
        bytes += data.length + pad.length;
      }
    }
  }
  doc.buffers[0].byteLength = bytes;
  doc.extensionsUsed = doc.extensionsRequired = ["KHR_mesh_quantization"];
  const json = Buffer.from(JSON.stringify(doc));
  const jsonSize = (json.length + 3) & ~3;
  const header = Buffer.alloc(28 + jsonSize, 32);
  [0x46546c67, 2, header.length + bytes, jsonSize, 0x4e4f534a].forEach((v, i) =>
    header.writeUInt32LE(v, i * 4),
  );
  json.copy(header, 20);
  header.writeUInt32LE(bytes, 20 + jsonSize);
  header.writeUInt32LE(0x004e4942, 24 + jsonSize);
  const compressed = gzipSync(Buffer.concat([header, ...buffers]), {
    level: 9,
  });
  await writeFile(new URL(name + ".glb.gz", import.meta.url), compressed);
  console.log(name, raw.length, compressed.length);
}
