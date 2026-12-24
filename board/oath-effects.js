import * as T from "three";
import { smooth } from "../camera.js";

// The leading edge reaches each square on its release cue. A second, much
// smaller circle marks the blade touching the board.
export function oathEffects(scene, at, tip, ranks, far, dark, low, reduced) {
  const uniforms = {
    king: { value: new T.Vector2(at.x, at.z) },
    tip: { value: new T.Vector2(tip.x, tip.z) },
    time: { value: 0 },
    reach: { value: ranks.length && !reduced ? far : 0 },
  };
  const ripple = new T.Mesh(
    new T.PlaneGeometry(8, 8),
    new T.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      vertexShader: `varying vec2 board;
    void main(){vec4 world=modelMatrix*vec4(position,1.);board=world.xz;
      gl_Position=projectionMatrix*viewMatrix*world;}`,
      fragmentShader: `varying vec2 board;
    uniform vec2 king,tip;
    uniform float time,reach;
    float line(float d,float w){float aa=fwidth(d);return 1.-smoothstep(w,w+aa,abs(d));}
    void main(){
      float tap=time-1.04;
      float r=length(board-tip);
      float metal=(line(r-.5*tap,.005)*.75+.7*exp(-16.*r))*step(0.,tap)*(1.-smoothstep(.02,.45,tap));
      float t=(time-2.18)/1.36;
      float d=length(board-king)-reach*t;
      float wave=(.52*line(d,.009)+.19*exp(-abs(d)*8.))*smoothstep(0.,.12,t)*(1.-smoothstep(.97,1.15,t))*step(.5,reach);
      gl_FragColor=vec4(1.,.54,.13,metal+wave);
      #include <colorspace_fragment>
    }`,
    }),
  );
  ripple.rotation.x = -Math.PI / 2;
  ripple.position.y = 0.009;
  scene.add(ripple);
  const per = low ? 7 : 19;
  const grit = new T.InstancedMesh(
    new T.OctahedronGeometry(1),
    new T.MeshBasicMaterial(),
    per * (ranks.length + 1),
  );
  grit.frustumCulled = false;
  scene.add(grit);
  const obj = new T.Object3D(),
    chips = [];
  let seed = 4721;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function burst(center, start, blade) {
    for (let i = 0; i < per; i++) {
      const angle = random() * Math.PI * 2,
        speed = (0.3 + random()) * (blade ? 0.44 : 0.74);
      const gold = blade || i % 4 === 0;
      chips.push({
        center,
        start: start + random() * (blade ? 0.03 : 0.15),
        x: Math.cos(angle) * speed,
        z: Math.sin(angle) * speed,
        y: blade ? 0.015 : 0.19 + random() * 0.58,
        vy: blade ? 0.37 + random() * 0.6 : 0.4 + random() * 1.4,
        size: (0.008 + 0.015 * random()) * (blade ? 0.38 : 1),
        tint: new T.Color(gold ? 0xffcc75 : dark ? 0x625857 : 0xe7d3bc),
      });
    }
  }
  if (!reduced) {
    burst(tip, 1.04, true);
    for (const item of ranks) burst(item.p.position, item.release, false);
  }
  return {
    update(s) {
      uniforms.time.value = s;
      ripple.visible =
        (s >= 1.04 && s < 1.5) ||
        (uniforms.reach.value > 0 && s > 2.18 && s < 3.75);
      let count = 0;
      for (const c of chips) {
        const t = s - c.start;
        if (t < 0 || t > 0.86) continue;
        const size = c.size * (1 - smooth((t - 0.51) / 0.35));
        const h = c.y + c.vy * t - 4.9 * t * t;
        const travel = h >= 0 ? t : t + (h / (9.8 * t - c.vy)) * 0.86;
        obj.position.set(
          c.center.x + c.x * travel,
          Math.max(size, h),
          c.center.z + c.z * travel,
        );
        obj.rotation.set(t * 9, c.x * 8, c.z * 12 * t);
        obj.scale.set(size, size * 0.62, size * 0.76);
        obj.updateMatrix();
        grit.setMatrixAt(count, obj.matrix);
        grit.setColorAt(count++, c.tint);
      }
      grit.visible = count > 0;
      grit.count = count;
      if (count) {
        grit.instanceMatrix.needsUpdate = true;
        grit.instanceColor.needsUpdate = true;
      }
    },
    dispose() {
      for (const mesh of [grit, ripple]) {
        mesh.removeFromParent();
        mesh.geometry.dispose();
        mesh.material.dispose();
      }
      grit.dispose();
    },
  };
}
