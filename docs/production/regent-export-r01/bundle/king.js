import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
const ids = [
  "Stone",
  "Enamel",
  "Gold",
  "Shade",
  "Steel",
  "Hide",
  "Mail",
  "Sun",
  "Shaft",
  "Sole",
  "Cloth",
  "Upper",
  "Lower",
  "Atlas",
  "Helmet",
  "Plate",
  "Engraving",
  "Study",
  "Gear",
  "PortraitStone",
  "HandStone",
  "Robe",
  "HandDetail",
  "Portrait", "Solar",
];
function lightCards() {
  const w = 256,
    h = 128,
    a = new Float32Array(w * h * 4);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const u = x / w,
        v = y / h,
        soft = (x, w) => Math.exp(-(x * x) / (w * w));
      const fire =
        soft(v - 0.49, 0.16) *
        (soft(u - 0.05, 0.038) + soft(u - 0.54, 0.022) + soft(u - 0.93, 0.03));
      const moon =
        soft(v - 0.7, 0.18) * (soft(u - 0.35, 0.066) + soft(u - 0.8, 0.055));
      const base = 0.13 + 0.24 * v + 0.8 * soft(v - 0.83, 0.075);
      a.set(
        [
          base + fire * 5 + moon * 2.5,
          base + fire * 2.3 + moon * 3.4,
          base + fire * 0.7 + moon * 5,
          1,
        ],
        4 * (y * w + x),
      );
    }
  const tex = new T.DataTexture(a, w, h, T.RGBAFormat, T.FloatType);
  tex.mapping = T.EquirectangularReflectionMapping;
  tex.needsUpdate = true;
  return tex;
}
const reflections = lightCards();
let views, gear, hands;
const audit = { value: false };
function finish(
  dark,
  art,
  plate,
  upper,
  lower,
  atlas = null,
  refined = false,
  mounted = false,
  prelate = false,
  queen = false,
) {
  const m = new T.MeshStandardMaterial({
    envMap: reflections,
    envMapIntensity: 0.73,
  });
  m.customProgramCacheKey = () =>
    (prelate
      ? "prelate"
      : mounted
        ? "dawn"
        : refined
          ? "lion2"
          : atlas
            ? "bastion"
            : "sun") + dark;
  m.onBeforeCompile = (shader) => {
    shader.uniforms.hands = { value: queen ? plate : hands };
    shader.uniforms.views = { value: views };
    shader.uniforms.gear = { value: gear };
    shader.uniforms.audit = audit;
    shader.uniforms.inlay = { value: atlas || upper };
    shader.uniforms.upper = { value: upper };
    shader.uniforms.lower = { value: lower };
    shader.uniforms.art = { value: art };
    shader.uniforms.plate = { value: plate };
    const vary =
      "varying vec3 localP; varying vec3 info;varying vec2 flank; varying vec2 artwork;\n";
    shader.vertexShader =
      vary +
      "attribute vec3 detail;attribute vec2 sideUV;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n localP=position;info=detail;flank=sideUV;artwork=uv;",
      );
    shader.fragmentShader =
      vary +
      `uniform bool audit; uniform sampler2D views,gear,hands; uniform sampler2D art,plate,upper,lower,inlay;
 vec3 cleanPlate(vec3 p){
  float excess=max(0.,p.g-max(p.r,p.b));
  return mix(vec3(p.r,min(p.g,p.r+.008),p.b),vec3(.34,.30,.24),smoothstep(.025,.24,excess));
 }
 float hash2(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float noise2(vec2 p){
 vec2 f=fract(p);f=f*f*(3.-2.*f);p=floor(p);
 return mix(mix(hash2(p),hash2(p+vec2(1.,0.)),f.x),mix(hash2(p+vec2(0.,1.)),hash2(p+1.),f.x),f.y);}
 ` +
      shader.fragmentShader
        .replace(
          "#include <map_fragment>",
          `
 float kind=floor(info.x+.5);
 vec2 q=localP.xy+localP.z*vec2(.78,-.46);
 vec3 src=texture2D(art,artwork).rgb;
 if(src.g>max(src.r,src.b)*1.13+.022)src=vec3(.63,.59,.52);
 float n=noise2(q*14.)+.41*noise2(q*37.)+.22*noise2(q*82.)+.10*noise2(q*182.)+.04*noise2(q*540.);
 float vein=abs(sin(37.*q.x+24.*q.y+6.*n));
 float fissure=.59*exp(-vein*39.)+.24*exp(-vein*8.);
 float grain=noise2(q*1700.);
 // Register the approved front study to the hanging tabard. Use the close
 // blade and leather studies for fine surface variation on the new weapon.
 vec2 pixel=vec2(localP.x,1.03-localP.y)*(985./1.03)+vec2(0.,10.);
 if(kind==10.){
   vec2 atlas=vec2(935.+pixel.x*.72,391.+(pixel.y-376.)*.615);
   src=texture2D(plate,atlas/vec2(1536.,1024.)).rgb;
 }
 float grey=dot(src,vec3(.34,.5,.16));
 float goldMask=kind==0.||kind==10.?smoothstep(.11,.32,src.r-src.b):0.;
 float gloss=.43,metal=.045;float relief=0.;
 vec3 gold=vec3(.92,.5,.135);
 vec3 ivory=vec3(.54,.50,.46)*(.89+.1*n-fissure);
 vec3 nero=vec3(.014,.018,.026)*(.66+.33*n+fissure*5.8);
 vec3 stone=${dark ? "nero" : "ivory"};
 vec3 c=stone;
 if(kind==0.||kind==10.){c*=.44+1.03*grey; c=mix(c,gold*(.15+grey*.86),goldMask);metal+=.68*goldMask;}
 if(kind==2.){c=gold;metal=.8;gloss=.255;}
 if(kind==3.){c=vec3(.003,.002,.002);gloss=.9;}
 if(kind==4.){
 vec2 blade=vec2(598.+(pixel.x+161.)*1.47,32.+(pixel.y+112.)*1.99);
 float marks=texture2D(plate,blade/vec2(1536.,1024.)).r;
 c=vec3(.53,.54,.57)*(.68+marks*.78);metal=.86;gloss=.22+.105*marks+.07*noise2(q*vec2(2400.,65.));}
 if(kind==5.||kind==8.){c=vec3(.17,.049,.022)*(.48+noise2(q*vec2(360.,12.)));gloss=.48;if(kind==8.)c*=.68;
 if(pixel.x< -135. && localP.z>.17){
 vec2 wrap=vec2(616.+(pixel.x+161.)*1.72,745.+mod(pixel.y*1.7,243.));
 c*=.62+texture2D(plate,wrap/vec2(1536.,1024.)).r*2.4;
 }}
 if(kind==6.){
 vec2 chain=q*vec2(160.,230.);chain.x+=.5*mod(floor(chain.y),2.);
 float loop=length(fract(chain)-.5);
 c=vec3(.044,.04,.035)+vec3(.29,.23,.16)*exp(-abs(loop-.35)*12.)*(.4+.6*fract(chain.y));
 metal=.72;gloss=.41;}
 if(${mounted ? "false" : "true"} && kind==1. && pixel.y<153.){
 float g=texture2D(plate,(vec2(302.,284.)+mod(pixel,vec2(47.,42.))*.72)/vec2(1536.,1024.)).r;
 c*=.77+g*.79;
 }
 if(kind==7.){c=gold*(.13+grey*2.);metal=.68;gloss=.36;}
 if(kind==9.)c=vec3(.052,.034,.018);
 if(kind==10.)gloss=.65;
 if(${atlas ? "true" : "false"}){
    if(kind==1.){
      vec3 m=texture2D(inlay,vec2(.54,.51)+.42*fract(q*3.)).rgb;
      c=stone*(.68+.56*m);
    }
    if(kind==4.){
      float scratches=noise2(q*vec2(177.,2200.));
      c=vec3(.145,.152,.17)*(.49+.44*grain+.49*scratches);
      gloss=.32+.15*grain;metal=.82;relief=.000024*scratches;
    }
    if(kind==2.){c*=.72+.25*grain;gloss=.31+.055*grain;}
    if(kind==5.){c=vec3(.32,.128,.05)*(.63+.5*grain);}
 }
 float goldCoverage=kind==2.?1.:0.;
 if(kind>10.5){
   vec3 frontColor=kind<11.5?texture2D(upper,artwork).rgb:texture2D(lower,artwork).rgb;
   vec3 sideColor=kind<11.5?texture2D(upper,flank).rgb:texture2D(lower,flank).rgb;
   vec3 paint=mix(cleanPlate(frontColor),cleanPlate(sideColor),smoothstep(.04,.96,info.z));
   if(kind==13.)paint=texture2D(inlay,artwork).rgb;
   if(kind==13. && artwork.x>.5 && artwork.y>.47)paint*=.86;
   if(kind==14.)paint=mix(cleanPlate(texture2D(upper,artwork).rgb),texture2D(inlay,flank).rgb,smoothstep(.02,.98,info.z));
   // Rest-space projection from only the unpainted marble quadrant.
   // The hip never samples the original figure or its overlaid hand.
   float engraving=0.;
   if(${refined ? "true" : "false"} && kind>=14.){
      vec2 stoneUV=vec2(.742,.738)+.218*sin(vec2(3.1,2.4)*q+vec2(.45,-.92));
      vec3 bare=texture2D(inlay,stoneUV).rgb;
      paint=kind==14.?mix(bare,texture2D(inlay,flank).rgb,smoothstep(.03,.97,info.z)):bare;
   }
   if(kind==16.){
      vec3 design=cleanPlate(texture2D(upper,artwork).rgb);
      engraving=smoothstep(.261,.75,info.z);
      paint=mix(paint,design,engraving);
   }
   if(kind==17.)paint=mix(texture2D(views,artwork).rgb,cleanPlate(texture2D(lower,flank).rgb),info.z);
   if(kind==18.)paint=texture2D(gear,artwork).rgb;

   if(kind==11. && ${queen ? "true" : "false"})paint=mix(texture2D(art,artwork).rgb,texture2D(art,flank).rgb,smoothstep(.04,.96,info.z));
   if(kind==19.)paint=mix(texture2D(upper,artwork).rgb,texture2D(upper,flank).rgb,smoothstep(.04,.96,info.z));
   if(kind==20.||kind==22.)paint=mix(texture2D(hands,artwork).rgb,vec3(.58,.51,.45),smoothstep(.05,.98,info.z));
   if(kind==21.)paint=texture2D(art,artwork).rgb;
   if(kind==23.)paint=mix(texture2D(lower,artwork).rgb,texture2D(art,flank).rgb,smoothstep(.03,.98,info.z));
   if(kind==24.)paint=mix(texture2D(hands,artwork).rgb,texture2D(art,flank).rgb,smoothstep(.01,.96,info.z));
   float ink=dot(paint,vec3(.3,.58,.12));
   float gilt=smoothstep(.43,.70,(paint.r-paint.b)/(.045+paint.r));
   if(${atlas || mounted ? "false" : "true"} && kind<11.5 && localP.z>.06 && length((pixel-vec2(1.,269.))/vec2(24.,29.))<1.)gilt=1.;
   if(kind==16.)gilt*=engraving;
   // Keep sculpt shadows out of the gilding mask on faces and hands.
   if(${prelate ? "true" : "false"}){
     gilt=kind>=19.?0.:smoothstep(.52,.78,(paint.r-paint.b)/(.11+paint.r));
     if(kind==12.)gilt=1.; if(${queen ? "true" : "false"} && kind==11.)gilt=smoothstep(.37,.63,(paint.r-paint.b)/(.08+paint.r));
   }
   float occlusion=smoothstep(.008,.15,ink);
   vec3 whiteStone=paint*vec3(.81,.87,.97);
   vec3 blackStone=vec3(.019,.023,.033)*(.07+1.85*ink)+vec3(.015,.015,.02)*fissure*occlusion;
   if(kind>=19.){
     blackStone=vec3(.054,.059,.067)*(.12+2.15*ink);
     if(kind==20.||kind==22.)whiteStone=paint*vec3(.94,.98,1.);
   }
   // The ivory guide contains a woven pattern. Keep its diagonal strokes
   // out of Nero's gold mask, retaining the orphrey and embroidered hem.
   if(kind==21.){
     vec2 robePx=vec2(artwork.x,1.-artwork.y)*vec2(1536.,1024.);
     float lateral=abs(robePx.x-1223.);
     float band=1.-smoothstep(47.,52.,lateral);
     float yoke=1.-smoothstep(320.,334.,robePx.y);
     float hem=smoothstep(700.-.5*lateral,735.-.5*lateral,robePx.y);
     float pattern=max(max(band,yoke),hem);
     float chroma=(paint.r-paint.b)/(.08+paint.r);
     gilt=smoothstep(.37,.63,chroma);
     if(${dark ? "true" : "false"}){
        gilt*=mix(smoothstep(.62,.79,chroma),smoothstep(.51,.73,chroma),pattern);
        blackStone=vec3(.026,.031,.043)*(.47+1.19*ink)+vec3(.008)*fissure;
     }
   }
   if(kind==23.){
      blackStone=vec3(.066,.069,.078)*(.19+1.96*ink);
      whiteStone=paint*vec3(.85,.90,.98);
      // Shallow recessed iris and reflected light in the stone eyes.
      vec2 face=vec2(artwork.x,1.-artwork.y)*1254.;
      vec2 eye=vec2(abs(face.x-314.)-19.6,face.y-139.);
      float eyelid=1.-smoothstep(.73,1.1,length(eye/vec2(7.,3.4)));
      float iris=1.-smoothstep(1.6,3.1,length(eye));
      float glint=1.-smoothstep(.1,1.1,length(eye-vec2(.85,-.67)));
      whiteStone=mix(whiteStone,vec3(.37,.30,.22)*(1.-.81*iris)+.51*glint,eyelid*.76);
      blackStone=mix(blackStone,vec3(.095,.097,.109)*(1.-.84*iris)+.24*glint,eyelid*.8);

   }
   if(kind==24.){
      gilt=smoothstep(.43,.70,(paint.r-paint.b)/(.08+paint.r));
      blackStone=vec3(.022,.025,.036)*(.31+1.91*ink);
   }
   vec3 enamel=${dark ? "blackStone" : "whiteStone"};
   c=mix(enamel,paint*vec3(1.19,1.18,1.10),gilt);
   if(${atlas ? "true" : "false"}){
     if(kind==13. && (artwork.x<.5 || artwork.y<.46)) {
       float goldness=smoothstep(.25,.55,(paint.r-paint.b)/(.03+paint.r));
       c=mix(enamel,paint*vec3(1.13,1.06,.91),goldness);
       gilt=goldness;
     }
     c*=.91+.09*noise2(q*140.);
   }
   if(${refined ? "true" : "false"}){
     if(kind==15. || (kind==14. && info.z<.05)){
        gilt=0.;
        c=${dark ? "vec3(.024,.030,.042)*(.47+ink)+vec3(.007,.007,.008)*fissure" : "paint*vec3(.68,.75,.85)"};
     }
     if(kind==11.)c=mix(enamel,c,.76);
   }
   if(${mounted ? "true" : "false"}){
     if(kind==18.){
        c=paint*vec3(.91,.79,.7);
        gilt=smoothstep(.67,.87,(paint.r-paint.b)/(.035+paint.r))*smoothstep(.21,.43,ink);
     }
     if(kind==11.||kind==12.){
        c+=vec3(.014,.014,.017)*fissure*(1.-gilt);
     }
   }
   relief=((kind==20.||kind==22.)?.00091:.00046)*ink+.00019*gilt;
   goldCoverage=gilt;
   metal=.045+.56*gilt;
   gloss=kind>=19.?.445:mix(.51,.35,gilt)+.15*(1.-occlusion);
 }
 if(${mounted ? "true" : "false"}){
   if(kind==4. && ${queen ? "false" : "true"}){
     float t=clamp((localP.y-1.305)/.643,0.,1.);
     vec2 bladeUV=mix(vec2(325.,804.),vec2(76.,577.),t);
     float steel=texture2D(gear,bladeUV/vec2(1536.,1024.)).r;
     float streak=noise2(q*vec2(3600.,25.));
     c=vec3(.44,.46,.50)*(.65+.4*steel+.25*streak);
     gloss=.26+.07*streak;metal=.84;
   }
   if(kind==5.){
     float leather=noise2(q*480.)+.4*grain;
     c=vec3(.123,.035,.019)*(.56+.54*leather);
     relief=.00009*leather;
   }
   if(kind==2.){gloss=.295+.05*grain;c*=.86+.2*grain;}
 }
 if(${prelate ? "true" : "false"} && kind==5.){
    float a=atan(localP.z-.2377,localP.x-.18425);
    float h=localP.y*113.;
    float binding=smoothstep(.965,1.,max(cos(a*2.+h),cos(a*2.-h)));
    c=mix(c,vec3(.51,.245,.08),binding);
    metal+=.52*binding;
    relief+=.00032*binding;
 }
 diffuseColor.rgb=c*(kind>10.5?.94+.12*grain:.89+.18*grain)*info.y;
 `,
        )
        .replace(
          "#include <roughnessmap_fragment>",
          "float roughnessFactor=gloss+.1*(grain-.5);",
        )
        .replace(
          "#include <metalnessmap_fragment>",
          "float metalnessFactor=metal;",
        )
        .replace(
          "#include <normal_fragment_maps>",
          `
          #include <normal_fragment_maps>
          // Perturb the lit normal using registered micro-relief in view space.
          vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
          vec3 ax=cross(dy,normal),ay=cross(normal,dx);
          float area=dot(dx,ax);
          vec3 grad=sign(area)*(dFdx(relief)*ax+dFdy(relief)*ay);
          normal=normalize(normal-grad/max(abs(area),.0000001));
        `,
        )
        .replace(
          "#include <opaque_fragment>",
          "outgoingLight+=(info.x==19.||info.x==23.)?diffuseColor.rgb*.24:vec3(0.);outgoingLight*=.25+.75*info.y;\n#include <opaque_fragment>",
        );
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <dithering_fragment>",
      "#include <dithering_fragment>\n if(audit)gl_FragColor=vec4(goldCoverage,1.,0.,1.);",
    );
  };
  return m;
}

export async function king(file,material){
    const { scene: model, animations } = await new GLTFLoader().loadAsync(
      file + ".glb",
    );
    const parts = [];
    model.traverse((o) => {
      if (o.isSkinnedMesh) parts.push(o);
    });
    const skin = parts[0];
    // One skinned draw per finish. Retain both UV maps and baked occlusion.
    skin.geometry = mergeGeometries(
      parts.map((o) => {
        const geo = o.geometry,
          c = geo.attributes.color,
          id = ids.indexOf(o.material.name);
        if (id < 0) throw Error(o.material.name);
        const d = new Float32Array(c.count * 3);
        for (let i = 0; i < c.count; i++)
          d.set([id, c.getX(i), c.getY(i)], 3 * i);
        geo.setAttribute("detail", new T.BufferAttribute(d, 3));
        geo.setAttribute("sideUV", geo.attributes.uv1 || geo.attributes.uv);
        geo.deleteAttribute("uv1");
        geo.deleteAttribute("color");
        return geo;
      }),
    );
    parts.slice(1).forEach((o) => o.removeFromParent());
    skin.castShadow = skin.receiveShadow = true;
    skin.frustumCulled = false;

    skin.material=material;
    return {model,clip:animations[0]};
}
// Sample each study independently, including its exact endpoint.
export function player(model,clip){
 const mixer=new T.AnimationMixer(model);
 const action=mixer.clipAction(clip).setLoop(T.LoopOnce,1);
 action.clampWhenFinished=true;
 const offsets={straight:0,white:265,black:530};
 return (route,seconds)=>{
   if(!Object.hasOwn(offsets,route)||!Number.isFinite(seconds))throw new RangeError("Invalid motion sample");
   action.reset().play();
   mixer.setTime((offsets[route]+Math.min(264,Math.max(0,seconds*60)))/60);
   model.updateMatrixWorld(true);
 };
}
export async function finishes(){
 const [art,hand,face]=await Promise.all(["views","detailhand","portraitart"].map(async name=>{
   const t=await new T.TextureLoader().loadAsync(name+".png");
   t.colorSpace=T.SRGBColorSpace;
   t.flipY=false;
   t.anisotropy=8;
   return t;
 }));

 return [false,true].map(d=>finish(d,art,hand,art,face,null,false,true,true,true));
}
