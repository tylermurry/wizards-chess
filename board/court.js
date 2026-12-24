import { withoutStraps } from "./boots.js";
import { mark } from "./panels.js";
import { queenSurface } from "./portrait.js";

export function courtSurface(g, id, skeleton) {
  if (id === "p") return withoutStraps(g);
  if (id === "n") return g;
  if (id === "q") g = queenSurface(g, skeleton);
  mark(g, id);
  return g;
}

export function dressRig(model, id) {
  model.traverse((o) => {
    if (o.isSkinnedMesh) o.geometry = courtSurface(o.geometry, id, o.skeleton);
  });
}

const sunGuard = `

vec3 original=c;
float x=abs(pixel.x), y=pixel.y;
bool spear=localP.z>.14 && pixel.x< -110.;
if(kind==2. && spear && y<111. && abs(pixel.x+161.)>12.)discard;
if(kind==2.||kind==7.||kind==0.||kind==10.||kind>10.5){

c=stone*(.68+.15*n);metal=.05;gloss=.45;relief=0.;
if(kind==12. && y>515. && y<610. && x<136. && localP.z<.096){
 float rings=length(fract(vec2(pixel.x*.21,y*.27)+vec2(.5*mod(floor(y*.27),2.),0.))-.5);
 c=mix(c,vec3(.05+.19*exp(-abs(rings-.32)*12.)),.76);metal=.51;
}
if(kind==12. && y>612. && y<900.){
 float seam=min(abs(y-689.),abs(y-659.));
 c*=.62+.38*smoothstep(0.,4.,seam);
}
if(kind==11. && y>150. && y<340. && x>87.){
 float seam=abs(y-245.+.17*(x-110.));
 c*=.55+.45*smoothstep(0.,3.,seam);
}
if(kind==2.){
 c=stone*.72;
 if(spear){c=vec3(.27,.26,.24);metal=.7;}
 if(x<19. && abs(y-362.)<14.){c=vec3(.65,.36,.12);metal=.65;}
}
if(kind==11. && y>96. && y<143. && x<39. && localP.z>.035){
 float slot=(1.-smoothstep(1.,2.,abs(mod(x+3.,7.)-3.5)))*(1.-smoothstep(5.,7.,abs(y-121.+x*.19)))*step(5.,x)*step(x,27.);
 c*=1.-.88*slot;relief=-.0008*slot;
}
if(kind==11. && localP.z>.048 && y>201. && y<346. && x<74.){

 float mask=1.-smoothstep(57.,65.,length(pixel-vec2(0.,269.)));
 c=mix(c,original,mask);metal+=.45*mask;relief=.00038*mask*goldCoverage;

}
if(!spear){
 bool collar=kind==2. && y>187. && y<205. && x<85.;
 bool shoulder=kind==2. && x>60. && abs(y-252.-.153*(x-118.))<4.;
 bool helm=kind==2. && y>81. && y<91. && x<57.;
 bool cuff=kind==2. && ((pixel.x>130. && abs(y-471.)<3.)||(pixel.x< -115. && localP.z>.105 && y>309. && y<393.));
 if(collar||shoulder||helm||cuff){
 c=vec3(.74,.37,.068);metal=.64;gloss=.36;
 }
}
}
 diffuseColor.rgb=c`;

export function courtFinish(mat, id, dark) {
  const compile = mat.onBeforeCompile.bind(mat);
  mat.onBeforeCompile = (sh, renderer) => {
    compile(sh, renderer);
    if (id === "p") {
      sh.fragmentShader = sh.fragmentShader.replace(
        " diffuseColor.rgb=c",
        sunGuard,
      );
      return;
    }
    // Retain complete motifs only. Unselected surfaces use unpainted stone,
    // independent of all atlas color, gloss and height information.
    const keep = {
      n: "y>1.18 || (z>.28 && y>.99 && x<.095) || (kind==2. && y>.67)",
      b: "(kind>=19. && kind<=21.) || kind==2. || kind==24. || y>1.16 || (y>.875 && x<.082)",
      r: "y>1.11 || (x>.32 && y>.76 && y<.935 && localP.x<0.) || (kind==2. && x>.26 && y<.12) || (kind==2. && y>.67) || (z>.04 && length(vec2(x,y-.91))<.078)",
      q: "kind>=19. || y>1.23 || (kind==2. && y>.74) || (z>.05 && length(vec2(x,y-1.01))<.104)",
      k: "kind==19. || kind==20. || kind==22. || kind==23. || y>1.30 || (kind==2. && y>.825) || (z>.05 && length(vec2(x,y-.997))<.091)",
    }[id];
    if (id !== "n") {
      sh.vertexShader =
        "varying float surfaceId;\n" +
        sh.vertexShader
          .replace("info=detail;", "info=detail;info.x=floor(info.x+.5);")
          .replace(
            "void main() {",
            "void main() { surfaceId=floor(fract(detail.x)*16.+.5);",
          );
      sh.fragmentShader =
        "varying float surfaceId;\n" +
        sh.fragmentShader
          .replaceAll("info.y", "surfaceAO")
          .replace(
            "float kind=floor(info.x+.5);",
            "float kind=floor(info.x+.5); float surfaceAO=info.y;",
          );
    }
    sh.fragmentShader = sh.fragmentShader.replace(
      " diffuseColor.rgb=c",
      `
 {
 float x=abs(localP.x),y=localP.y,z=localP.z;
 ${
   id !== "n"
     ? `
 ${
   id === "q"
     ? `
 if(kind==26. || kind==27.){
 bool trim=kind==27.;
 c=trim?vec3(.7913,.3763,.07036):${dark ? "vec3(.0222,.0273,.0409)" : "vec3(.8879,.7991,.6939)"};
 gloss=trim?.34:.53;metal=trim?.42:0.;relief=0.;goldCoverage=0.;
 }
 if(kind==21.){
 if(abs(artwork.x-.49724)<.002){
 surfaceAO=.91-.19*smoothstep(1.117,1.144,y);c=stone*.74;relief=0.;gloss=.5;
 }else{
 float skin=smoothstep(.035,.065,z)*(1.-smoothstep(1.222,1.243,y));
 float preserve=1.-smoothstep(.004,.013,abs(y-1.212));
 float soften=skin*(1.-preserve*.95)*(1.-.94*exp(-pow(abs(y-1.17)/.014,2.)))*.06;
 c=mix(c,stone,soften);relief*=1.-soften;
 surfaceAO=mix(surfaceAO,1.,skin*.16);
 vec2 eyeDelta=vec2(x-.022,y-1.217-.22*(x-.022));
 float socket=exp(-dot(eyeDelta/vec2(.020,.009),eyeDelta/vec2(.020,.009)))*smoothstep(.045,.062,z);
 c*=1.-socket*0.28;
 }
 }`
     : ""
 }
 bool royal=${"qk".includes(id)};
 if(royal && kind!=19. && kind!=23. && kind!=21.)surfaceAO=max(surfaceAO,surfaceId==3.?.84:.65);
 ${
   id === "k"
     ? `
 bool lion=(kind==23. && x>.123 && y>.995 && y<1.20) || (kind==11. && x>.116 && y>.996 && y<1.18);
 if(surfaceId==5.)discard;
 if(surfaceId==4.){
 c=stone*(.71+.14*n);relief=0.;metal=.045;gloss=.46;goldCoverage=0.;
 // Follow the folded edge below the cuff using the turnback profile.
 vec2 p=vec2(x,1.48053-y)*621.4;
 float edge=1.e3;
 vec2 a=vec2(174.,483.);
 for(int i=0;i<6;i++){
 vec2 b=i==0?vec2(153.,541.):i==1?vec2(149.,595.):i==2?vec2(148.,625.):i==3?vec2(157.,648.):i==4?vec2(176.,664.):vec2(198.,675.);
 vec2 v=b-a;
 edge=min(edge,length(p-a-v*clamp(dot(p-a,v)/dot(v,v),0.,1.)));
 a=b;
 }
 float rim=(1.-smoothstep(3.,4.5,edge))*smoothstep(505.,542.,p.y);
 c=mix(c,vec3(.80,.405,.095),rim);metal+=.62*rim;
 }
 else if(lion){
 vec2 guide=vec2(780.+(z-.006)*490.,231.+(1.105-y)*495.);
 vec3 carving=texture2D(art,vec2(guide.x/1536.,guide.y/1024.)).rgb;
 float value=dot(carving,vec3(.31,.56,.13));
 float frontal=smoothstep(.14,.201,x);
 vec3 gilded=vec3(.99,.535,.164)*(.04+1.56*value);
 c=mix(c,gilded,frontal);
 metal=mix(metal,.53,frontal);gloss=.39;
 surfaceAO=max(surfaceAO,.79);relief=.00056*value;
 }
 else`
     : ""
 }
 if(surfaceId==2.){c=vec3(.92,.49,.115);gloss=.29;metal=.74;relief=0.;}
 else if(surfaceId==1.){}
 else if(surfaceId==3. || (royal && (kind==3. || kind==6.))){c=stone*.84;gloss=.46;metal=.045;relief=0.;}
 else`
     : ""
 }
 if((kind==0. || kind==1. || kind==2. || kind==7. || kind>=10.) && !(${keep})){
 c=mix(stone,${dark ? "vec3(.014,.018,.026)" : "vec3(.54,.50,.46)"},.30)*(.71+.14*n);
 relief=0.;metal=.045;gloss=.46;goldCoverage=0.;
 }
 }
 diffuseColor.rgb=c`,
    );
  };
}
