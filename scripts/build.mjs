import { build } from "esbuild";
import captureRigs from "./capture-rigs.mjs";

// Ship the same roster, exchanges and finale as the approved VR build.
await build({
  entryPoints: ["app.js"],
  external: ["fs", "path", "crypto"],
  inject: ["board/oath-roster.js"],
  plugins: [captureRigs],
  bundle: true,
  minify: true,
  outfile: "dist/game.js",
});
await build({
  entryPoints: ["board/oath-worker.js"],
  bundle: true,
  minify: true,
  outfile: "dist/oath-worker.js",
});
