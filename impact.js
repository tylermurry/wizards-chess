import * as T from "three";
import { ease, clamp } from "./duels.js";
// Chisel faults into the shader of the victim alone. Use a shared world origin so
// the fault lines cross armor, torso, and cloth at the same contact point.
export function fissures(unit) {
  const radius = { value: -1 },
    center = { value: new T.Vector3() },
    cache = new Map(),
    bound = [];
  unit.traverseVisible((mesh) => {
    if (
      !mesh.isMesh ||
      mesh.material.transparent ||
      (!mesh.material.map && !mesh.isSkinnedMesh)
    )
      return;
    const original = mesh.material;
    if (!cache.has(original)) {
      const m = original.clone();
      m.customProgramCacheKey = () =>
        original.customProgramCacheKey() + "fracturesV1";
      m.onBeforeCompile = (s, r) => {
        original.onBeforeCompile(s, r);
        s.uniforms.hitCenter = center;
        s.uniforms.hitRange = radius;
        s.vertexShader =
          "varying vec3 impactPos;\n" +
          s.vertexShader.replace(
            "#include <project_vertex>",
            "#include <project_vertex>\n impactPos=(modelMatrix*vec4(transformed,1.)).xyz;",
          );
        s.fragmentShader =
          "varying vec3 impactPos;uniform vec3 hitCenter;uniform float hitRange;\n" +
          s.fragmentShader.replace(
            "#include <opaque_fragment>",
            `
 if(hitRange>0.){
 vec3 v=impactPos-hitCenter;
 float len=length(v);
 vec3 n=v*vec3(18.,15.,19.);
 float s=sin(n.x+n.y*.6+n.z)*.88+sin(n.y*4.-n.x*1.7+n.z*2.)*.27+sin(n.z*11.+n.x*8.+n.y*9.)*.125;
 float edge=abs(sin(atan(v.y,v.x+v.z*.71)*5.+s+len*3.));
 float line=1.-smoothstep(.013,.095,edge);
 float extent=1.-smoothstep(hitRange-.12,hitRange,len);
 outgoingLight=mix(outgoingLight,outgoingLight*.06,line*extent);
 outgoingLight+=vec3(1.,.42,.095)*line*extent*3.4*smoothstep(hitRange-.34,hitRange-.05,len);
 }
 #include <opaque_fragment>`,
          );
      };
      cache.set(original, m);
    }
    mesh.material = cache.get(original);
    bound.push([mesh, original]);
  });
  return {
    update(p, x) {
      center.value.copy(p);
      radius.value = x;
    },
    dispose() {
      for (let [m, original] of bound) m.material = original;
      for (let m of cache.values()) m.dispose();
    },
  };
}
function cloud() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d"),
    out = g.createImageData(128, 128);
  for (let i = 0; i < 16384; i++) {
    let x = (i % 128) - 64,
      y = Math.floor(i / 128) - 64;
    let grain =
      0.72 +
      0.09 * Math.sin(x * 0.18 + y * 0.07) * Math.cos(y * 0.32) +
      Math.random() * 0.19;
    const v = Math.pow(Math.max(0, 1 - Math.hypot(x, y) / 64), 1.9) * grain;
    out.data.set([255, 255, 255, v * 255], i * 4);
  }
  g.putImageData(out, 0, 0);
  return new T.CanvasTexture(c);
}
export function effects(scene) {
  const spark = new T.MeshBasicMaterial({
    color: 0xffb145,
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    toneMapped: false,
  });
  const trails = new T.InstancedMesh(new T.OctahedronGeometry(1), spark, 95);
  trails.frustumCulled = false;
  const flash = new T.PointLight(0xff9636, 0, 3.5);
  const particles = new T.Group();
  // Changing the light count recompiles every lit shader at first contact.
  // Keep the light in the scene and switch only its intensity.
  particles.add(trails);
  scene.add(flash, particles);
  particles.visible = false;
  const map = cloud(),
    dust = [],
    rand = Math.random;
  for (let i = 0; i < 28; i++) {
    const sprite = new T.Sprite(
      new T.SpriteMaterial({
        map,
        transparent: true,
        depthWrite: false,
        color: i === 0 ? 0xffb363 : i % 2 ? 0xd9cfba : 0x91897e,
        blending: i === 0 ? T.AdditiveBlending : T.NormalBlending,
      }),
    );
    dust.push(sprite);
    particles.add(sprite);
  }
  const helper = new T.Object3D(),
    up = new T.Vector3(0, 1, 0),
    vec = new T.Vector3();
  let seed = Array.from({ length: 95 }, () =>
    new T.Vector3(
      rand() * 2 - 1,
      rand() * 1.6 - 0.41,
      rand() * 2 - 1,
    ).multiplyScalar(0.22 + rand() * 1.41),
  );
  let source = new T.Vector3(),
    contact = new T.Vector3();
  return {
    frame(t, clash, aim, dir, reduced) {
      const burst = t >= 0.592,
        release = t >= 0.64;
      const age = (t - (burst ? 0.592 : 0.344)) * 5.8;
      particles.visible = age >= 0 && t < 0.94;
      if (!particles.visible) {
        flash.intensity = 0;
        return;
      }
      if (!burst) contact.copy(clash);
      else if (!release) source.copy(aim);
      if (release && source.lengthSq() === 0) source.copy(aim);
      const p = burst ? source : contact;
      const hot =
        Math.exp(-age * 12) + (release ? Math.exp(-(t - 0.64) * 78) * 0.06 : 0);
      flash.position.copy(p).addScaledVector(dir, -0.09);
      flash.intensity = (reduced ? 0.24 : 1) * (burst ? 1.25 : 2.4) * hot;
      dust[0].position.copy(flash.position);
      dust[0].scale.setScalar(1 + hot * 0.82);
      dust[0].material.opacity = hot * (burst ? 0.18 : 0.69);
      const sec = age * (burst ? 0.73 : 1);
      trails.count = burst ? 12 : 48;
      trails.visible = sec < 0.69;
      spark.opacity = clamp(1 - sec / 0.68);
      for (let i = 0; i < trails.count; i++) {
        const v = seed[i];
        const a = sec * (0.8 + (i % 5) * 0.09);
        helper.position
          .copy(p)
          .addScaledVector(v, a)
          .addScaledVector(dir, a * (burst ? 0.9 : 0.15));
        helper.position.y -= a * a * 2.48;
        vec.copy(v).addScaledVector(dir, burst ? 0.9 : 0.15);
        vec.y -= a * 4.96;
        helper.quaternion.setFromUnitVectors(up, vec.normalize());
        const scale = helper.position.y <= 0.005 ? 0 : clamp(1 - a * 1.3);
        helper.scale
          .set(0.004, 0.024 + (i % 6) * 0.006, 0.004)
          .multiplyScalar(scale);
        helper.updateMatrix();
        trails.setMatrixAt(i, helper.matrix);
      }
      trails.instanceMatrix.needsUpdate = true;
      for (let i = 1; i < dust.length; i++) {
        const q = dust[i],
          floor = i > 15,
          a = (t - 0.64) * 5.8 - (floor ? 0.24 : 0) - (i % 4) * 0.031;
        q.visible = a > 0;
        if (!q.visible) continue;
        const s = 1 - Math.exp(-a * 1.7),
          v = seed[i];
        q.position
          .copy(source)
          .addScaledVector(dir, s * 0.47)
          .addScaledVector(v, s * (floor ? 0.84 : 0.55));
        q.position.y = floor
          ? 0.06 + 0.14 * s
          : Math.max(0.04, source.y + v.y * s * 0.38 - 0.25 * s);
        q.scale.setScalar((0.28 + s * 1.24) * (floor ? 1.48 : 1));
        q.material.opacity =
          (floor ? 0.24 : 0.055) *
          ease(a / 0.08) *
          (1 - ease((a - 0.19) / 1.05));
      }
    },
    clear() {
      flash.intensity = 0;
      particles.visible = false;
      source.set(0, 0, 0);
    },
  };
}
