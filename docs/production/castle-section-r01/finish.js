import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import lights from "./lights.json";

// Periodic multi-scale stone grain, with two independent turbulence channels.
function grain() {
  let seed = 35;
  const rand = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const N = 512,
    bytes = new Uint8Array(N * N * 4);
  for (let c = 0; c < 4; c++) {
    const field = new Float32Array(N * N);
    for (let size = 4; size <= N; size *= 2) {
      const grid = Float32Array.from(
        { length: size * size },
        () => rand() - 0.5,
      );
      const at = (x, y) => grid[(y % size) * size + (x % size)],
        smooth = (x) => x * x * (3 - 2 * x);
      for (let y = 0; y < N; y++)
        for (let x = 0; x < N; x++) {
          const a = (x * size) / N,
            b = (y * size) / N,
            i = Math.floor(a),
            j = Math.floor(b),
            u = smooth(a - i),
            v = smooth(b - j);
          field[y * N + x] +=
            ((1 - v) * (at(i, j) * (1 - u) + at(i + 1, j) * u) +
              v * (at(i, j + 1) * (1 - u) + at(i + 1, j + 1) * u)) *
            Math.pow(4 / size, c === 0 ? 0.36 : c === 1 ? 0.65 : 0.17);
        }
    }
    field.forEach(
      (f, i) => (bytes[i * 4 + c] = T.MathUtils.clamp(128 + f * 103, 0, 255)),
    );
  }
  const tex = new T.DataTexture(bytes, N, N);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.generateMipmaps = true;
  tex.minFilter = T.LinearMipMapLinearFilter;
  tex.magFilter = T.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}
const vertexShader = `
varying vec3 p,N,C;
void main(){
 p=(modelMatrix*vec4(position,1.)).xyz;
 N=mat3(modelMatrix)*normal;
 C=color.rgb;
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`;
const fragmentShader = `
varying vec3 p,N,C;
uniform sampler2D grain;
uniform float time;
// Material variant selected at compile time.
float hash(vec2 q){return fract(52.982*fract(dot(q,vec2(.06711,.005837))));}
float sq(float x){return x*x;}
void main(){
 vec3 n=normalize(N),q=abs(p),V=normalize(cameraPosition-p);
 vec2 uv=abs(n.y)>.7?p.xz:abs(n.x)>.7?p.zy:p.xy;
 vec4 g=texture2D(grain,uv*.61);
 vec4 grit=texture2D(grain,uv*1.86);
 vec2 cell=uv*vec2(1.44,3.1)+.024*(grit.ba-.5)+.033*(g.gb-.5);
 cell.x+=floor(cell.y)*.5;
 vec2 border=.5-abs(fract(cell)-.5);
 float joint=min(border.x*2.,border.y);
 float key=hash(floor(cell));
 float seam=kind==1||kind==3?1.:smoothstep(.001,.036,joint);
 if(kind==2)seam=smoothstep(.002,.04,border.y);
 float chipped=smoothstep(.14,.32,grit.a*.65+g.b*.35);
 float shade=(.16+.69*g.r+.50*grit.b+.23*key)*(.28+.72*seam)*(.33+.67*chipped);
 shade*=.69+grit.a*.5;
 float relief=(g.a-.5)*.34+(grit.r-.5)*.3+(g.r-.5)*.26;
 n=normalize(n+vec3(relief,g.b-.5,grit.a-.5)*.66);
 float z=-p.z;
 float flicker=.96+.045*sin(time*8.+p.z)+.031*sin(13.*time+2.*p.z);
 float nearest=q.z<5.95?3.55:8.35;
 vec3 L=vec3(sign(p.x)*5.55,1.94,sign(p.z)*nearest)-p;
 float heat=max(0.,1./(.45+dot(L,L))-.028);
 float ao=clamp(C.r,.04,1.);
 float blue=C.b;
 float fire=C.g;
 if(kind==0){
   ao=.65;blue=.3;
   fire=heat+.11/(.21+sq(q.x-9.36)+sq(q.y-2.)+sq(mod(q.z+2.2,4.4)-2.2));
 }
 vec3 flame=vec3(1.,.235,.043);
 vec3 moon=vec3(.31,.60,.93);
 float shaft=exp(-sq((p.x-.65*p.y+.4)/1.66)-sq((z-11.5)/3.7));
 float cold=(.022+.11*shaft)*(.08+blue)*max(0.,dot(n,normalize(vec3(.87,.7,.24))));
 float warm=fire*(.36+.64*max(dot(n,normalize(L)),0.))+.45*heat*max(0.,dot(n,normalize(L)));
 vec3 color=shade*(.14+.86*ao)*(vec3(.008,.013,.018)*(.72+.34*n.y)+moon*cold+flame*warm*.76*flicker);
 if(kind==3)color*=1.22;
 if(kind==1&&p.y>6.)color*=.45;
 if(kind==2||kind==3||kind==11||kind==1){
   color+=moon*(.004+.066*exp(-sq((q.x-3.62)*1.68))*smoothstep(1.,4.6,p.y))*shade*(.38+.62*abs(n.x));
   color+=flame*heat*.062*shade;
 }
 if(kind==3&&q.x<3.76&&z>9.58&&z<13.27){
   float lip=1.-smoothstep(.002,.013,abs(mod(p.y+.066-.131,.132)-.066));
   color+=moon*shade*(.16+.72*exp(-sq(p.x*.62)))*(.23*max(0.,n.y)+.26*lip);
 }
 if(kind==0)color*=.57;
 if(kind==0&&p.y<.65)color*=.33+p.y;

 if(kind==4)color*=.38;
 if(kind==5)color=vec3(.004,.003,.002)*shade+flame*.036*max(n.y,0.)*grit.r;
 if(kind==6)color=flame*(.32+1.4*grit.a);
 if(kind==7){
  float t=smoothstep(1.82,6.9,p.y);
  float lead=abs(fract((uv.x+uv.y)*5.)-.5)*abs(fract((uv.x-uv.y)*5.)-.5);
  color=moon*(.002+t*t*.32)*(.59+.65*g.r)*(.6+.4*smoothstep(0.,.015,lead));
 }
 if(kind==8)color=vec3(.003,.005,.008);
 if(kind==9){
  vec4 oak=texture2D(grain,vec2(uv.x*2.+.04*g.g,uv.y*.05));
  color=vec3(.031,.013,.005)*(.27+oak.r*oak.b*2.5)*(.36+.64*abs(n.z));
 }
 if(kind==10){
   vec2 tile=uv*vec2(.92,1.47)+.017*(g.ba-.5)+.01*(grit.ab-.5);
   tile.x+=floor(tile.y)*.5;
   vec2 sides=.5-abs(fract(tile)-.5);
   float edge=min(sides.x*1.55,sides.y);
   float aa=clamp(.4*fwidth(edge),.002,.055);
   float gap=smoothstep(.009-aa,.009+aa,edge);
   float chip=smoothstep(.11,.29,(g.a+grit.r)*.5);
   float ridge=exp(-sq((edge-.017)*73.))*(grit.g-.4);
   float rough=hash(floor(tile));
   vec3 R=reflect(-V,normalize(vec3((g.a-.5)*.19+.17*ridge,1.,(grit.a-.5)*.14+ridge*.22)));
   float shine=pow(max(0.,.04+.82*grit.r+.92*g.g),3.)*(.36+.64*chip);
   float polish=pow(max(.12,.54+.45*grit.a+.38*g.r+ridge),3.);
   color=vec3(.005,.009,.015)*(.18+.46*g.r+.4*grit.a+.35*rough)*polish;
   color+=flame*heat*.083*polish;
   for(int i=0;i<4;i++){
    vec3 D=normalize(vec3(5.55-q.x,1.92,(i<2?-1.:1.)*(i%2==0?3.55:8.35)-p.z));
    vec3 delta=D-R*vec3(sign(p.x),1.,1.);
    float streak=exp(-dot(delta.xz,delta.xz)*171.-sq(delta.y)*8.);
    color+=flame*streak*shine*.47*flicker;
   }
   color+=moon*(.21*shaft+.055*exp(-sq(p.x*.52))*exp(-sq((z-6.)*.27)))*shine;
   color*=gap*(.59+.46*g.r)+.09;
   color+=vec3(.028,.053,.079)*max(0.,ridge)*gap*shine;
   color*=.7+.3*chip;
   color*=.48+.52*smoothstep(.48,1.42,distance(q.xz,vec2(6.96,4.4)));
   color*=smoothstep(.33,.81,distance(q.xz,vec2(5.55,nearest)));
 }
 float mist=(1.-exp(-.024*distance(cameraPosition,p)))*smoothstep(6.,15.,z);
 color+=mist*moon*(.009+.096*exp(-sq(p.x*.29)-sq((p.y-3.)*.3)));
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
}`;

export function finish(root, geometry, fires) {
  const uniforms = { grain: { value: grain() }, time: { value: 0 } };
  function material(kind) {
    return new T.ShaderMaterial({
      vertexColors: true,
      side: kind === 5 ? T.DoubleSide : T.FrontSide,
      defines: {kind},
      uniforms,
      vertexShader,
      fragmentShader,
    });
  }
  const shell = new T.Mesh(geometry, material(0));
  shell.renderOrder = 4;
  root.add(shell);
  const floor = new T.PlaneGeometry(21, 33);
  floor.setAttribute(
    "color",
    new T.Float32BufferAttribute(new Array(12).fill(1), 3),
  );
  const tiles = new T.Mesh(floor, material(10));
  tiles.rotation.x = -Math.PI / 2;
  tiles.renderOrder = 3;
  tiles.position.y = -0.045;
  root.add(tiles);
  const codes = {
    Arch: 1,
    Shaft: 2,
    Moulding: 3,
    Trim: 3,
    Wall: 4,
    Iron: 5,
    Coal: 6,
    Glass: 7,
    Lead: 8,
    Stone: 11,
  };
  new GLTFLoader().load("/landing.glb", ({ scene }) => {
    scene.traverse((o) => {
      if (o.isMesh) {
        o.material = material(codes[o.name]);
        o.renderOrder = o.name === "Wall" ? 5 : 1;
      }
    });
    root.add(scene);
    root.userData.landing = true;
  });
  for (const [x, y, z, s] of lights)
    fires.push(Object.assign(new T.Vector3(x, z, -y), { scaleFire: s }));
  addFire(root, fires, uniforms);
  root.tick = (now) => (uniforms.time.value = now * 0.001);
  return material;
}

function addFire(root, fires, uniforms) {
  const geo = new T.BufferGeometry(),
    points = [],
    coords = [],
    size = [],
    index = [];
  fires.forEach((p, i) => {
    const s = p.scaleFire || 0.52;
    for (let j = 0; j < 4; j++) {
      points.push(p.x, p.y, p.z);
      coords.push(j % 2, Math.floor(j / 2));
      size.push(s);
    }
    const k = 4 * i;
    index.push(k, k + 1, k + 2, k + 2, k + 1, k + 3);
  });
  geo.setAttribute("position", new T.Float32BufferAttribute(points, 3));
  geo.setAttribute("uv", new T.Float32BufferAttribute(coords, 2));
  geo.setAttribute("fireSize", new T.Float32BufferAttribute(size, 1));
  geo.setIndex(index);
  const mat = new T.ShaderMaterial({
    uniforms,
    depthWrite: false,
    transparent: true,
    blending: T.AdditiveBlending,
    side: T.DoubleSide,
    forceSinglePass: true,
    vertexShader: `attribute float fireSize;
 varying vec2 st;
 varying float seed;
 void main(){
  st=uv*3.2-vec2(1.6,1.1);
  seed=position.x*3.17+position.z;
  vec3 right=normalize(cross(vec3(0.,1.,0.),cameraPosition-position));
  gl_Position=projectionMatrix*viewMatrix*vec4(position+fireSize*(st.x*right+vec3(0.,st.y,0.)),1.);
 }`,
    fragmentShader: `uniform sampler2D grain;
 uniform float time;
 varying vec2 st;
 varying float seed;
 void main(){
  vec2 a=st+vec2(0.,.19);
  vec2 drift=vec2(seed*.31,-time*.84);
  vec4 n=texture2D(grain,a*vec2(.42,.26)+drift*.59);
  vec2 w=a+vec2((n.r-.5)*(.14+.42*a.y),0.);
  vec4 f=texture2D(grain,w*vec2(.83,.47)+drift);
  float d=.375-abs(w.x)-a.y*.34+.21*(f.r-.5)+.31*(f.g-.47)+.39*(n.a-.47);
  float burn=smoothstep(-.02,.085,d)*smoothstep(-.01,.068,a.y)*(1.-smoothstep(.29+.32*a.y,.36+.34*a.y,abs(a.x)));
  float hot=smoothstep(.04,.39,d)*burn;
  float glow=exp(-length(vec2(a.x*1.18,a.y-.31))*3.8);
  vec2 ash=vec2(a.x*16.+sin(time+a.y*4.)*.7,(a.y-time*.63)*11.);
  float ember=step(.966,texture2D(grain,floor(ash)*.21+seed).r)*(1.-smoothstep(.03,.145,length(fract(ash)-.5)))*(1.-smoothstep(.41,1.65,a.y));
  vec3 c=vec3(1.,.26,.037)*(.74*glow+ember)+vec3(1.,.17,.009)*burn+vec3(.91,.76,.29)*hot;
  c*=1.-smoothstep(1.18,1.56,length(a-vec2(0.,.47)));
  gl_FragColor=vec4(c,1.);
 }`,
  });
  root.add(new T.Mesh(geo, mat));
  // Integrate a slanted beam inside the landing volume, clipped to the stone floor.
  const shaft = new T.Mesh(
    new T.PlaneGeometry(12, 10),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      uniforms,
      vertexShader: `varying vec3 world;
 void main(){world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,
      fragmentShader: `varying vec3 world;uniform sampler2D grain;
 void main(){
 vec3 ray=normalize(world-cameraPosition);
 float density=0.;
 for(int i=0;i<10;i++){
 vec3 a=world+ray*(float(i)*.44);
 float axis=a.x-.66*a.y+.49;
 float width=1.7-.112*a.y;
 float stripe=.29+.38*texture2D(grain,vec2(axis*.19,.4)).g+.06*sin(14.*axis)+.04*sin(29.*axis);
 density+=stripe*exp(-axis*axis/(width*width)-pow(abs(a.z+11.6)*.59,2.))*smoothstep(.16,1.66,a.y)*(1.-smoothstep(6.05,8.96,a.y));
 }
 gl_FragColor=vec4(vec3(.025,.043,.052)*density,1.);
 }`,
    }),
  );
  shaft.position.set(0, 5, -9.3);
  root.add(shaft);
}
