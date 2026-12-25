import * as T from "three";
import { snapshot } from "../docs/production/sun-capture-r01/debris.js";

// Partition each skin independently. In particular, the Outrider has separate
// horse and rider skeletons. Keep both world transforms at the release sample.
export function freezeDefender(actor, finish) {
  const statue = new T.Group();
  statue.position.copy(actor.position);
  actor.updateMatrixWorld(true);
  actor.traverse((skin) => {
    if (!skin.isSkinnedMesh) return;
    const layer = snapshot(skin, finish);
    for (const part of [...layer.children]) {
      part.position.copy(layer.position).sub(statue.position);
      const name = part.name;
      if (/^(Sword|Weapon|Hammer_socket|Cross_staff|Strike|Point)$/.test(name))
        part.name = "blade";
      else if (/^(Body|Prelate|Pelvis|Mantle|Train|Rider|Hips)$/.test(name))
        part.name = "spine";
      else if (name === "Barrel") part.name = "mount";
      else if (/^(Sleeve|Arm|Elbow)/.test(name)) part.name = "arm";
      else if (/^(Leg|Shin|UpperHind|UpperFore)/.test(name)) part.name = "leg";
      else if (/^(Joint|Fetlock|calf)/.test(name)) part.name = "hoof";
      else if (/^(Poll|Portrait)$/.test(name)) part.name = "head";
      statue.add(part);
    }
  });
  seedFragments(statue);
  return statue;
}

export function seedFragments(statue) {
  // Stable impulses across frame rates and mirrored casts.
  let seed = 1931;
  statue.fragmentRandom = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
}
