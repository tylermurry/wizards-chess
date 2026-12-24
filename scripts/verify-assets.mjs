import { gunzipSync } from "node:zlib";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFile, readdir } from "node:fs/promises";
import { extname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { setTimeout as delay } from "node:timers/promises";

const output = new URL("../dist/", import.meta.url);
const checkedIn = execFileSync("git", ["ls-files", "-z", "--", "dist/"], {
  encoding: "utf8",
})
  .split("\0")
  .filter(Boolean)
  .map((name) => name.slice("dist/".length))
  .sort();

const files = (await readdir(output, { recursive: true, withFileTypes: true }))
  .filter((entry) => !entry.isDirectory())
  .map((entry) =>
    relative(fileURLToPath(output), join(entry.parentPath, entry.name)),
  )
  .sort();

assert.deepEqual(
  files,
  checkedIn,
  "dist must contain exactly the tracked runtime files",
);
for (const name of ["index.html", "game.js", "style.css"]) {
  assert(files.includes(name), `Missing entry asset: ${name}`);
}

const mimeTypes = {
  ".glb": /^(?:model\/gltf-binary|application\/octet-stream)$/,
  ".png": /^image\/png$/,
  ".bin": /^application\/octet-stream$/,
  ".css": /^text\/css$/,
  ".html": /^text\/html$/,
  ".js": /^(?:text|application)\/javascript$/,
  ".mp3": /^audio\/(?:mpeg|mp3)$/,
  ".txt": /^text\/plain$/,
  ".wasm": /^application\/wasm$/,
  ".webp": /^image\/webp$/,
  ".woff2": /^(?:font\/woff2|application\/font-woff)$/,
};
const assets = new Map();
for (const file of files) {
  const data = await readFile(new URL(file, output));
  assert(data.length > 0, `Empty asset: ${file}`);
  assert(mimeTypes[extname(file)], `Unknown asset type: ${file}`);
  if (file.endsWith(".wasm"))
    assert(WebAssembly.validate(data), `Invalid WASM: ${file}`);
  if (file.endsWith(".glb")) {
    assert.equal(data.toString("ascii", 0, 4), "glTF");
    assert.equal(data.readUInt32LE(8), data.length);
  }
  if (file.startsWith("castle/")) {
    const model = gunzipSync(data);
    assert.equal(model.toString("ascii", 0, 4), "glTF");
    assert.equal(model.readUInt32LE(8), model.length);
  }
  assets.set(file, data);
}
for (const name of ["oath-worker.js", "rank.glb", "pawn.glb"])
  assert(assets.has(name), "Missing VR asset " + name);
for (const role of ["lion", "dawn", "solstice", "lily", "regent"])
  for (const variant of ["", "-cinematic"])
    assert(
      assets.has(role + variant + ".glb"),
      "Missing VR model " + role + variant,
    );
for (const part of ["landing", "entry", "aisle", "vault", "pier"])
  assert(assets.has("castle/" + part + ".bin"), "Missing castle " + part);
console.log(
  `Build has ${assets.size} assets totaling ${[...assets.values()].reduce((sum, data) => sum + data.length, 0)} bytes`,
);

const target = process.argv[2];
if (target) {
  const base = new URL(target);
  assert(
    ["http:", "https:"].includes(base.protocol) && !base.search && !base.hash,
    "Use the public game URL",
  );
  if (!base.pathname.endsWith("/")) base.pathname += "/";
  const request = (path) => {
    const url = new URL(path, base);
    url.searchParams.set("verify", Date.now());
    return fetch(url, { signal: AbortSignal.timeout(30_000) });
  };

  for (let offset = 0; offset < files.length; offset += 5) {
    await Promise.all(
      files.slice(offset, offset + 5).map(async (file) => {
        const path = file === "index.html" ? "" : file;
        const assetURL = new URL(path, base);
        for (let attempt = 0; ; attempt++) {
          try {
            const response = await request(path);
            assert.equal(
              response.status,
              200,
              `HTTP status for ${assetURL.pathname}`,
            );
            assert.match(
              response.headers.get("content-type")?.split(";")[0] ?? "",
              mimeTypes[extname(file)],
              `MIME type for ${assetURL.pathname}`,
            );
            const data = Buffer.from(await response.arrayBuffer());
            assert(
              data.equals(assets.get(file)),
              `Content differs from the build: ${assetURL.pathname}`,
            );
            return;
          } catch (error) {
            if (attempt === 4) throw error;
            await delay(2_000);
          }
        }
      }),
    );
  }
  const missing = await request("__wizards_chess_smoke_missing__");
  assert.equal(missing.status, 404, "An unknown route should return 404");
  await missing.body?.cancel();
  console.log(
    `Verified all ${assets.size} production assets and HTTP 404 on ${base.href}`,
  );
}
