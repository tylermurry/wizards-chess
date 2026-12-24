// The accepted studies contain standalone viewers. Bundle their rig functions
// without mounting a second renderer, audio context, or playback controls.
import { readFile } from "node:fs/promises";
import { basename, dirname } from "node:path";
const exportsByStudy = {
  "sun-capture-r01": "bind",
  "lion-capture-r01": "bind",
  "dawn-replay-r02": "bind,ride",
  "solstice-replay-r01": "pawnRig",
  "lily-replay-r03": "pawnRig",
  "regent-replay-r02": "pawnRig",
};
export default {
  name: "approved-capture-rigs",
  setup(build) {
    build.onLoad({ filter: /\/proof\.js$/ }, async ({ path }) => {
      const names = exportsByStudy[basename(dirname(path))];
      if (!names) return;
      const source = await readFile(path, "utf8");
      const first = source.indexOf("import { actionTime");
      const end =
        names === "pawnRig"
          ? source.indexOf("review().catch", first)
          : source.length;
      const body = source
        .slice(first, end)
        .replace(/review\(\)\.catch[\s\S]*?\n}\);/, "");
      if (
        first < 0 ||
        end <= first ||
        body.includes("review()") ||
        names.split(",").some((n) => !body.includes("function " + n + "("))
      )
        throw Error("Unexpected study format " + path);
      return {
        contents:
          'import * as T from "three";\n' + body + "\nexport {" + names + "}",
      };
    });
  },
};
