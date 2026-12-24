(()=>{var ip=0,Eh=1,rp=2;var Ch=1,ac=2,$i=3,Jn=0,On=1,wn=2,yr=0,hr=1,vr=2,Rh=3,Ph=4,sp=5,Fr=100,op=101,ap=102,lp=103,cp=104,up=200,hp=201,fp=202,dp=203,zl=204,Vl=205,pp=206,mp=207,gp=208,xp=209,yp=210,vp=211,_p=212,bp=213,Mp=214,lc=0,cc=1,uc=2,xs=3,hc=4,fc=5,dc=6,pc=7,mc=0,Sp=1,wp=2,_r=0,Tp=1,Ap=2,Ep=3,gc=4,Cp=5,Rp=6,Pp=7,yh="attached",Ip="detached",Ih=300,Cs=301,Rs=302,Yn=303,xc=304,za=306,Hi=1e3,zi=1001,Ur=1002,bn=1003,yc=1004;var Ps=1005;var cn=1006,Ao=1007;var Pi=1008,Lh=1008,ei=1009,Dh=1010,kh=1011,Eo=1012,vc=1013,Vr=1014,en=1015,Hr=1016,_c=1017,bc=1018,Co=1020,Fh=35902,Uh=35899,Nh=1021,Oh=1022,jt=1023,ho=1026,Ro=1027,Mc=1028,Sc=1029,Bh=1030,wc=1031;var Tc=1033,Va=33776,Ha=33777,Ga=33778,Wa=33779,Ac=35840,Ec=35841,Cc=35842,Rc=35843,Pc=36196,Ic=37492,Lc=37496,Dc=37808,kc=37809,Fc=37810,Uc=37811,Nc=37812,Oc=37813,Bc=37814,zc=37815,Vc=37816,Hc=37817,Gc=37818,Wc=37819,qc=37820,Xc=37821,Yc=36492,$c=36494,Kc=36495,Qc=36283,Zc=36284,jc=36285,Jc=36286,qa=2200,Lp=2201,Dp=2202,ys=2300,vs=2301,Bl=2302,ms=2400,gs=2401,ma=2402,eu=2500,kp=2501,zh=0,Xa=1,Po=2,Fp=3200,Up=3201;var tu=0,Np=1,br="",Mt="srgb",Mn="srgb-linear",ga="linear",zt="srgb";var ps=7680;var vh=519,Op=512,Bp=513,zp=514,Vh=515,Vp=516,Hp=517,Gp=518,Wp=519,Hl=35044;var Hh="300 es",Ti=2e3,xa=2001;var Gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xd=1234567,da=Math.PI/180,_s=180/Math.PI;function Ai(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function Et(i,e,t){return Math.max(e,Math.min(t,i))}function Gh(i,e){return(i%e+e)%e}function hg(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function fg(i,e,t){return i!==e?(t-i)/(e-i):0}function pa(i,e,t){return(1-t)*i+t*e}function dg(i,e,t,n){return pa(i,e,1-Math.exp(-t*n))}function pg(i,e=1){return e-Math.abs(Gh(i,e*2)-e)}function mg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function gg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function xg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function yg(i,e){return i+Math.random()*(e-i)}function vg(i){return i*(.5-Math.random())}function _g(i){i!==void 0&&(xd=i);let e=xd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bg(i){return i*da}function Mg(i){return i*_s}function Sg(i){return(i&i-1)===0&&i!==0}function wg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Tg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ag(i,e,t,n,r){let s=Math.cos,o=Math.sin,l=s(t/2),a=o(t/2),c=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(l*h,a*u,a*f,l*c);break;case"YZY":i.set(a*f,l*h,a*u,l*c);break;case"ZXZ":i.set(a*u,a*f,l*h,l*c);break;case"XZX":i.set(l*h,a*g,a*d,l*c);break;case"YXY":i.set(a*d,l*h,a*g,l*c);break;case"ZYZ":i.set(a*g,a*d,l*h,l*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function wi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ct={DEG2RAD:da,RAD2DEG:_s,generateUUID:Ai,clamp:Et,euclideanModulo:Gh,mapLinear:hg,inverseLerp:fg,lerp:pa,damp:dg,pingpong:pg,smoothstep:mg,smootherstep:gg,randInt:xg,randFloat:yg,randFloatSpread:vg,seededRandom:_g,degToRad:bg,radToDeg:Mg,isPowerOfTwo:Sg,ceilPowerOfTwo:wg,floorPowerOfTwo:Tg,setQuaternionFromProperEuler:Ag,normalize:Bt,denormalize:wi},$e=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,l){let a=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],f=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(l===0){e[t+0]=a,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(l===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(u!==x||a!==f||c!==d||h!==g){let m=1-l,p=a*f+c*d+h*g+u*x,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let S=Math.sqrt(_),w=Math.atan2(S,p*y);m=Math.sin(m*w)/S,l=Math.sin(l*w)/S}let v=l*y;if(a=a*m+f*v,c=c*m+d*v,h=h*m+g*v,u=u*m+x*v,m===1-l){let S=1/Math.sqrt(a*a+c*c+h*h+u*u);a*=S,c*=S,h*=S,u*=S}}e[t]=a,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let l=n[r],a=n[r+1],c=n[r+2],h=n[r+3],u=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=l*g+h*u+a*d-c*f,e[t+1]=a*g+h*f+c*u-l*d,e[t+2]=c*g+h*d+l*f-a*u,e[t+3]=h*g-l*u-a*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,l=Math.cos,a=Math.sin,c=l(n/2),h=l(r/2),u=l(s/2),f=a(n/2),d=a(r/2),g=a(s/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],l=t[5],a=t[9],c=t[2],h=t[6],u=t[10],f=n+l+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-a)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>l&&n>u){let d=2*Math.sqrt(1+n-l-u);this._w=(h-a)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(l>u){let d=2*Math.sqrt(1+l-n-u);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(a+h)/d}else{let d=2*Math.sqrt(1+u-n-l);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(a+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,l=t._x,a=t._y,c=t._z,h=t._w;return this._x=n*h+o*l+r*c-s*a,this._y=r*h+o*a+s*l-n*c,this._z=s*h+o*c+n*a-r*l,this._w=o*h-n*l-r*a-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,l=o*e._w+n*e._x+r*e._y+s*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let a=1-l*l;if(a<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(a),h=Math.atan2(c,l),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,l=e.z,a=e.w,c=2*(o*r-l*n),h=2*(l*t-s*r),u=2*(s*n-o*t);return this.x=t+a*c+o*u-l*h,this.y=n+a*h+l*c-s*u,this.z=r+a*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,l=t.y,a=t.z;return this.x=r*a-s*l,this.y=s*o-n*a,this.z=n*l-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wu.copy(this).projectOnVector(e),this.sub(Wu)}reflect(e){return this.sub(Wu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wu=new k,yd=new nt,yt=class i{constructor(e,t,n,r,s,o,l,a,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,l,a,c)}set(e,t,n,r,s,o,l,a,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=l,h[3]=t,h[4]=s,h[5]=a,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=r[0],m=r[3],p=r[6],y=r[1],_=r[4],v=r[7],S=r[2],w=r[5],A=r[8];return s[0]=o*x+l*y+a*S,s[3]=o*m+l*_+a*w,s[6]=o*p+l*v+a*A,s[1]=c*x+h*y+u*S,s[4]=c*m+h*_+u*w,s[7]=c*p+h*v+u*A,s[2]=f*x+d*y+g*S,s[5]=f*m+d*_+g*w,s[8]=f*p+d*v+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],l=e[5],a=e[6],c=e[7],h=e[8];return t*o*h-t*l*c-n*s*h+n*l*a+r*s*c-r*o*a}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],l=e[5],a=e[6],c=e[7],h=e[8],u=h*o-l*c,f=l*a-h*s,d=c*s-o*a,g=t*u+n*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(r*c-h*n)*x,e[2]=(l*n-r*o)*x,e[3]=f*x,e[4]=(h*t-r*a)*x,e[5]=(r*s-l*t)*x,e[6]=d*x,e[7]=(n*a-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,l){let a=Math.cos(s),c=Math.sin(s);return this.set(n*a,n*c,-n*(a*o+c*l)+o+e,-r*c,r*a,-r*(-c*o+a*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(qu.makeScale(e,t)),this}rotate(e){return this.premultiply(qu.makeRotation(-e)),this}translate(e,t){return this.premultiply(qu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qu=new yt;function Wh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function fo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qp(){let i=fo("canvas");return i.style.display="block",i}var vd={};function po(i){i in vd||(vd[i]=!0,console.warn(i))}function Xp(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var _d=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bd=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Eg(){let i={enabled:!0,workingColorSpace:Mn,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===zt&&(r.r=ur(r.r),r.g=ur(r.g),r.b=ur(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===zt&&(r.r=uo(r.r),r.g=uo(r.g),r.b=uo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===br?ga:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return po("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return po("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Mn]:{primaries:e,whitePoint:n,transfer:ga,toXYZ:_d,fromXYZ:bd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:e,whitePoint:n,transfer:zt,toXYZ:_d,fromXYZ:bd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}}),i}var It=Eg();function ur(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function uo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xs,Gl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xs===void 0&&(Xs=fo("canvas")),Xs.width=e.width,Xs.height=e.height;let r=Xs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Xs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ur(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ur(t[n]/255)*255):t[n]=ur(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cg=0,mo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=Ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,l=r.length;o<l;o++)r[o].isDataTexture?s.push(Xu(r[o].image)):s.push(Xu(r[o]))}else s=Xu(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Xu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Rg=0,Yu=new k,un=class i extends Gi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=zi,r=zi,s=cn,o=Pi,l=jt,a=ei,c=i.DEFAULT_ANISOTROPY,h=br){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=Ai(),this.name="",this.source=new mo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Yu).x}get height(){return this.source.getSize(Yu).y}get depth(){return this.source.getSize(Yu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ih)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hi:e.x=e.x-Math.floor(e.x);break;case zi:e.x=e.x<0?0:1;break;case Ur:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hi:e.y=e.y-Math.floor(e.y);break;case zi:e.y=e.y<0?0:1;break;case Ur:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Ih;un.DEFAULT_ANISOTROPY=1;var Dt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,a=e.elements,c=a[0],h=a[4],u=a[8],f=a[1],d=a[5],g=a[9],x=a[2],m=a[6],p=a[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,v=(d+1)/2,S=(p+1)/2,w=(h+f)/4,A=(u+x)/4,E=(g+m)/4;return _>v&&_>S?_<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(_),r=w/n,s=A/n):v>S?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=w/r,s=E/r):S<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),n=A/s,r=E/s),this.set(n,r,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wl=class extends Gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new un(r);this.textures=[];let o=n.count;for(let l=0;l<o;l++)this.textures[l]=s.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new mo(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ui=class extends Wl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ya=class extends un{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ql=class extends un{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,l=s.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,bi):bi.fromBufferAttribute(s,o),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fl.copy(n.boundingBox)),fl.applyMatrix4(e.matrixWorld),this.union(fl)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(na),dl.subVectors(this.max,na),Ys.subVectors(e.a,na),$s.subVectors(e.b,na),Ks.subVectors(e.c,na),Rr.subVectors($s,Ys),Pr.subVectors(Ks,$s),us.subVectors(Ys,Ks);let t=[0,-Rr.z,Rr.y,0,-Pr.z,Pr.y,0,-us.z,us.y,Rr.z,0,-Rr.x,Pr.z,0,-Pr.x,us.z,0,-us.x,-Rr.y,Rr.x,0,-Pr.y,Pr.x,0,-us.y,us.x,0];return!$u(t,Ys,$s,Ks,dl)||(t=[1,0,0,0,1,0,0,0,1],!$u(t,Ys,$s,Ks,dl))?!1:(pl.crossVectors(Rr,Pr),t=[pl.x,pl.y,pl.z],$u(t,Ys,$s,Ks,dl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ir[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ir[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ir[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ir[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ir[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ir[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ir[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ir[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ir),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ir=[new k,new k,new k,new k,new k,new k,new k,new k],bi=new k,fl=new hn,Ys=new k,$s=new k,Ks=new k,Rr=new k,Pr=new k,us=new k,na=new k,dl=new k,pl=new k,hs=new k;function $u(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){hs.fromArray(i,s);let l=r.x*Math.abs(hs.x)+r.y*Math.abs(hs.y)+r.z*Math.abs(hs.z),a=e.dot(hs),c=t.dot(hs),h=n.dot(hs);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>l)return!1}return!0}var Pg=new hn,ia=new k,Ku=new k,Gn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Pg.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ia.subVectors(e,this.center);let t=ia.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ia,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ku.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ia.copy(e.center).add(Ku)),this.expandByPoint(ia.copy(e.center).sub(Ku))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rr=new k,Qu=new k,ml=new k,Ir=new k,Zu=new k,gl=new k,ju=new k,Nr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rr.copy(this.origin).addScaledVector(this.direction,t),rr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Qu.copy(e).add(t).multiplyScalar(.5),ml.copy(t).sub(e).normalize(),Ir.copy(this.origin).sub(Qu);let s=e.distanceTo(t)*.5,o=-this.direction.dot(ml),l=Ir.dot(this.direction),a=-Ir.dot(ml),c=Ir.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*a-l,f=o*l-a,g=s*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*l)+f*(o*u+f+2*a)+c}else f=s,u=Math.max(0,-(o*f+l)),d=-u*u+f*(f+2*a)+c;else f=-s,u=Math.max(0,-(o*f+l)),d=-u*u+f*(f+2*a)+c;else f<=-g?(u=Math.max(0,-(-o*s+l)),f=u>0?-s:Math.min(Math.max(-s,-a),s),d=-u*u+f*(f+2*a)+c):f<=g?(u=0,f=Math.min(Math.max(-s,-a),s),d=f*(f+2*a)+c):(u=Math.max(0,-(o*s+l)),f=u>0?s:Math.min(Math.max(-s,-a),s),d=-u*u+f*(f+2*a)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+l)),d=-u*u+f*(f+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Qu).addScaledVector(ml,f),d}intersectSphere(e,t){rr.subVectors(e.center,this.origin);let n=rr.dot(this.direction),r=rr.dot(rr)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,l,a,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(l=(e.min.z-f.z)*u,a=(e.max.z-f.z)*u):(l=(e.max.z-f.z)*u,a=(e.min.z-f.z)*u),n>a||l>r)||((l>n||n!==n)&&(n=l),(a<r||r!==r)&&(r=a),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,rr)!==null}intersectTriangle(e,t,n,r,s){Zu.subVectors(t,e),gl.subVectors(n,e),ju.crossVectors(Zu,gl);let o=this.direction.dot(ju),l;if(o>0){if(r)return null;l=1}else if(o<0)l=-1,o=-o;else return null;Ir.subVectors(this.origin,e);let a=l*this.direction.dot(gl.crossVectors(Ir,gl));if(a<0)return null;let c=l*this.direction.dot(Zu.cross(Ir));if(c<0||a+c>o)return null;let h=-l*Ir.dot(ju);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},it=class i{constructor(e,t,n,r,s,o,l,a,c,h,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,l,a,c,h,u,f,d,g,x,m)}set(e,t,n,r,s,o,l,a,c,h,u,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=l,p[13]=a,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Qs.setFromMatrixColumn(e,0).length(),s=1/Qs.setFromMatrixColumn(e,1).length(),o=1/Qs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=o*h,d=o*u,g=l*h,x=l*u;t[0]=a*h,t[4]=-a*u,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-l*a,t[2]=x-f*c,t[6]=g+d*c,t[10]=o*a}else if(e.order==="YXZ"){let f=a*h,d=a*u,g=c*h,x=c*u;t[0]=f+x*l,t[4]=g*l-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-l,t[2]=d*l-g,t[6]=x+f*l,t[10]=o*a}else if(e.order==="ZXY"){let f=a*h,d=a*u,g=c*h,x=c*u;t[0]=f-x*l,t[4]=-o*u,t[8]=g+d*l,t[1]=d+g*l,t[5]=o*h,t[9]=x-f*l,t[2]=-o*c,t[6]=l,t[10]=o*a}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=l*h,x=l*u;t[0]=a*h,t[4]=g*c-d,t[8]=f*c+x,t[1]=a*u,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=l*a,t[10]=o*a}else if(e.order==="YZX"){let f=o*a,d=o*c,g=l*a,x=l*c;t[0]=a*h,t[4]=x-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-l*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*a,d=o*c,g=l*a,x=l*c;t[0]=a*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=l*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ig,e,Lg)}lookAt(e,t,n){let r=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Lr.crossVectors(n,Zn),Lr.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Lr.crossVectors(n,Zn)),Lr.normalize(),xl.crossVectors(Zn,Lr),r[0]=Lr.x,r[4]=xl.x,r[8]=Zn.x,r[1]=Lr.y,r[5]=xl.y,r[9]=Zn.y,r[2]=Lr.z,r[6]=xl.z,r[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],_=n[7],v=n[11],S=n[15],w=r[0],A=r[4],E=r[8],M=r[12],b=r[1],C=r[5],F=r[9],V=r[13],W=r[2],B=r[6],U=r[10],H=r[14],O=r[3],ie=r[7],oe=r[11],me=r[15];return s[0]=o*w+l*b+a*W+c*O,s[4]=o*A+l*C+a*B+c*ie,s[8]=o*E+l*F+a*U+c*oe,s[12]=o*M+l*V+a*H+c*me,s[1]=h*w+u*b+f*W+d*O,s[5]=h*A+u*C+f*B+d*ie,s[9]=h*E+u*F+f*U+d*oe,s[13]=h*M+u*V+f*H+d*me,s[2]=g*w+x*b+m*W+p*O,s[6]=g*A+x*C+m*B+p*ie,s[10]=g*E+x*F+m*U+p*oe,s[14]=g*M+x*V+m*H+p*me,s[3]=y*w+_*b+v*W+S*O,s[7]=y*A+_*C+v*B+S*ie,s[11]=y*E+_*F+v*U+S*oe,s[15]=y*M+_*V+v*H+S*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],l=e[5],a=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*a*u-r*c*u-s*l*f+n*c*f+r*l*d-n*a*d)+x*(+t*a*d-t*c*f+s*o*f-r*o*d+r*c*h-s*a*h)+m*(+t*c*u-t*l*d-s*o*u+n*o*d+s*l*h-n*c*h)+p*(-r*l*h-t*a*u+t*l*f+r*o*u-n*o*f+n*a*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],l=e[5],a=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],y=u*m*c-x*f*c+x*a*d-l*m*d-u*a*p+l*f*p,_=g*f*c-h*m*c-g*a*d+o*m*d+h*a*p-o*f*p,v=h*x*c-g*u*c+g*l*d-o*x*d-h*l*p+o*u*p,S=g*u*a-h*x*a-g*l*f+o*x*f+h*l*m-o*u*m,w=t*y+n*_+r*v+s*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return e[0]=y*A,e[1]=(x*f*s-u*m*s-x*r*d+n*m*d+u*r*p-n*f*p)*A,e[2]=(l*m*s-x*a*s+x*r*c-n*m*c-l*r*p+n*a*p)*A,e[3]=(u*a*s-l*f*s-u*r*c+n*f*c+l*r*d-n*a*d)*A,e[4]=_*A,e[5]=(h*m*s-g*f*s+g*r*d-t*m*d-h*r*p+t*f*p)*A,e[6]=(g*a*s-o*m*s-g*r*c+t*m*c+o*r*p-t*a*p)*A,e[7]=(o*f*s-h*a*s+h*r*c-t*f*c-o*r*d+t*a*d)*A,e[8]=v*A,e[9]=(g*u*s-h*x*s-g*n*d+t*x*d+h*n*p-t*u*p)*A,e[10]=(o*x*s-g*l*s+g*n*c-t*x*c-o*n*p+t*l*p)*A,e[11]=(h*l*s-o*u*s-h*n*c+t*u*c+o*n*d-t*l*d)*A,e[12]=S*A,e[13]=(h*x*r-g*u*r+g*n*f-t*x*f-h*n*m+t*u*m)*A,e[14]=(g*l*r-o*x*r-g*n*a+t*x*a+o*n*m-t*l*m)*A,e[15]=(o*u*r-h*l*r+h*n*a-t*u*a-o*n*f+t*l*f)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,l=e.y,a=e.z,c=s*o,h=s*l;return this.set(c*o+n,c*l-r*a,c*a+r*l,0,c*l+r*a,h*l+n,h*a-r*o,0,c*a-r*l,h*a+r*o,s*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,l=t._z,a=t._w,c=s+s,h=o+o,u=l+l,f=s*c,d=s*h,g=s*u,x=o*h,m=o*u,p=l*u,y=a*c,_=a*h,v=a*u,S=n.x,w=n.y,A=n.z;return r[0]=(1-(x+p))*S,r[1]=(d+v)*S,r[2]=(g-_)*S,r[3]=0,r[4]=(d-v)*w,r[5]=(1-(f+p))*w,r[6]=(m+y)*w,r[7]=0,r[8]=(g+_)*A,r[9]=(m-y)*A,r[10]=(1-(f+x))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Qs.set(r[0],r[1],r[2]).length(),o=Qs.set(r[4],r[5],r[6]).length(),l=Qs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Mi.copy(this);let c=1/s,h=1/o,u=1/l;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=h,Mi.elements[5]*=h,Mi.elements[6]*=h,Mi.elements[8]*=u,Mi.elements[9]*=u,Mi.elements[10]*=u,t.setFromRotationMatrix(Mi),n.x=s,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,o,l=Ti,a=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r),g,x;if(a)g=s/(o-s),x=o*s/(o-s);else if(l===Ti)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(l===xa)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,l=Ti,a=!1){let c=this.elements,h=2/(t-e),u=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r),g,x;if(a)g=1/(o-s),x=o/(o-s);else if(l===Ti)g=-2/(o-s),x=-(o+s)/(o-s);else if(l===xa)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Qs=new k,Mi=new it,Ig=new k(0,0,0),Lg=new k(1,1,1),Lr=new k,xl=new k,Zn=new k,Md=new it,Sd=new nt,vt=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],l=r[8],a=r[1],c=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Md.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Md,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sd.setFromEuler(this),this.setFromQuaternion(Sd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vt.DEFAULT_ORDER="XYZ";var go=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Dg=0,wd=new k,Zs=new nt,sr=new it,yl=new k,ra=new k,kg=new k,Fg=new nt,Td=new k(1,0,0),Ad=new k(0,1,0),Ed=new k(0,0,1),Cd={type:"added"},Ug={type:"removed"},js={type:"childadded",child:null},Ju={type:"childremoved",child:null},Vt=class i extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new vt,n=new nt,r=new k(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new it},normalMatrix:{value:new yt}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new go,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(Td,e)}rotateY(e){return this.rotateOnAxis(Ad,e)}rotateZ(e){return this.rotateOnAxis(Ed,e)}translateOnAxis(e,t){return wd.copy(e).applyQuaternion(this.quaternion),this.position.add(wd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Td,e)}translateY(e){return this.translateOnAxis(Ad,e)}translateZ(e){return this.translateOnAxis(Ed,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(sr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yl.copy(e):yl.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sr.lookAt(ra,yl,this.up):sr.lookAt(yl,ra,this.up),this.quaternion.setFromRotationMatrix(sr),r&&(sr.extractRotation(r.matrixWorld),Zs.setFromRotationMatrix(sr),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cd),js.child=e,this.dispatchEvent(js),js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ug),Ju.child=e,this.dispatchEvent(Ju),Ju.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),sr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),sr.multiply(e.parent.matrixWorld)),e.applyMatrix4(sr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cd),js.child=e,this.dispatchEvent(js),js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,e,kg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,Fg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let u=a[c];s(e.shapes,u)}else s(e.shapes,a)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(s(e.materials,this.material[a]));r.material=l}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];r.animations.push(s(e.animations,a))}}if(t){let l=o(e.geometries),a=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(l){let a=[];for(let c in l){let h=l[c];delete h.metadata,a.push(h)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Vt.DEFAULT_UP=new k(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Si=new k,or=new k,eh=new k,ar=new k,Js=new k,eo=new k,Rd=new k,th=new k,nh=new k,ih=new k,rh=new Dt,sh=new Dt,oh=new Dt,cr=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Si.subVectors(e,t),r.cross(Si);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Si.subVectors(r,t),or.subVectors(n,t),eh.subVectors(e,t);let o=Si.dot(Si),l=Si.dot(or),a=Si.dot(eh),c=or.dot(or),h=or.dot(eh),u=o*c-l*l;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(c*a-l*h)*f,g=(o*h-l*a)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ar)===null?!1:ar.x>=0&&ar.y>=0&&ar.x+ar.y<=1}static getInterpolation(e,t,n,r,s,o,l,a){return this.getBarycoord(e,t,n,r,ar)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,ar.x),a.addScaledVector(o,ar.y),a.addScaledVector(l,ar.z),a)}static getInterpolatedAttribute(e,t,n,r,s,o){return rh.setScalar(0),sh.setScalar(0),oh.setScalar(0),rh.fromBufferAttribute(e,t),sh.fromBufferAttribute(e,n),oh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(rh,s.x),o.addScaledVector(sh,s.y),o.addScaledVector(oh,s.z),o}static isFrontFacing(e,t,n,r){return Si.subVectors(n,t),or.subVectors(e,t),Si.cross(or).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),or.subVectors(this.a,this.b),Si.cross(or).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,l;Js.subVectors(r,n),eo.subVectors(s,n),th.subVectors(e,n);let a=Js.dot(th),c=eo.dot(th);if(a<=0&&c<=0)return t.copy(n);nh.subVectors(e,r);let h=Js.dot(nh),u=eo.dot(nh);if(h>=0&&u<=h)return t.copy(r);let f=a*u-h*c;if(f<=0&&a>=0&&h<=0)return o=a/(a-h),t.copy(n).addScaledVector(Js,o);ih.subVectors(e,s);let d=Js.dot(ih),g=eo.dot(ih);if(g>=0&&d<=g)return t.copy(s);let x=d*c-a*g;if(x<=0&&c>=0&&g<=0)return l=c/(c-g),t.copy(n).addScaledVector(eo,l);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Rd.subVectors(s,r),l=(u-h)/(u-h+(d-g)),t.copy(r).addScaledVector(Rd,l);let p=1/(m+x+f);return o=x*p,l=f*p,t.copy(n).addScaledVector(Js,o).addScaledVector(eo,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dr={h:0,s:0,l:0},vl={h:0,s:0,l:0};function ah(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var st=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=It.workingColorSpace){return this.r=e,this.g=t,this.b=n,It.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=It.workingColorSpace){if(e=Gh(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=ah(o,s,e+1/3),this.g=ah(o,s,e),this.b=ah(o,s,e-1/3)}return It.colorSpaceToWorking(this,r),this}setStyle(e,t=Mt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],l=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let n=Yp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}copyLinearToSRGB(e){return this.r=uo(e.r),this.g=uo(e.g),this.b=uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return It.workingToColorSpace(Pn.copy(this),e),Math.round(Et(Pn.r*255,0,255))*65536+Math.round(Et(Pn.g*255,0,255))*256+Math.round(Et(Pn.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.workingToColorSpace(Pn.copy(this),t);let n=Pn.r,r=Pn.g,s=Pn.b,o=Math.max(n,r,s),l=Math.min(n,r,s),a,c,h=(l+o)/2;if(l===o)a=0,c=0;else{let u=o-l;switch(c=h<=.5?u/(o+l):u/(2-o-l),o){case n:a=(r-s)/u+(r<s?6:0);break;case r:a=(s-n)/u+2;break;case s:a=(n-r)/u+4;break}a/=6}return e.h=a,e.s=c,e.l=h,e}getRGB(e,t=It.workingColorSpace){return It.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=Mt){It.workingToColorSpace(Pn.copy(this),e);let t=Pn.r,n=Pn.g,r=Pn.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Dr),this.setHSL(Dr.h+e,Dr.s+t,Dr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Dr),e.getHSL(vl);let n=pa(Dr.h,vl.h,t),r=pa(Dr.s,vl.s,t),s=pa(Dr.l,vl.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new st;st.NAMES=Yp;var Ng=0,In=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=hr,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zl,this.blendDst=Vl,this.blendEquation=Fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ps,this.stencilZFail=ps,this.stencilZPass=ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hr&&(n.blending=this.blending),this.side!==Jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zl&&(n.blendSrc=this.blendSrc),this.blendDst!==Vl&&(n.blendDst=this.blendDst),this.blendEquation!==Fr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let l in s){let a=s[l];delete a.metadata,o.push(a)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Kt=class extends In{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vt,this.combine=mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var on=new k,_l=new $e,Og=0,Ft=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Og++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hl,this.updateRanges=[],this.gpuType=en,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_l.fromBufferAttribute(this,t),_l.applyMatrix3(e),this.setXY(t,_l.x,_l.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=wi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),r=Bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),r=Bt(r,this.array),s=Bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hl&&(e.usage=this.usage),e}};var va=class extends Ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var _a=class extends Ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mt=class extends Ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},Bg=0,ci=new it,lh=new Vt,to=new k,jn=new hn,sa=new hn,yn=new k,kt=class i extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wh(e)?_a:va)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new yt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,t,n){return ci.makeTranslation(e,t,n),this.applyMatrix4(ci),this}scale(e,t,n){return ci.makeScale(e,t,n),this.applyMatrix4(ci),this}lookAt(e){return lh.lookAt(e),lh.updateMatrix(),this.applyMatrix4(lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(to).negate(),this.translate(to.x,to.y,to.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new mt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];jn.setFromBufferAttribute(s),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let l=t[s];sa.setFromBufferAttribute(l),this.morphTargetsRelative?(yn.addVectors(jn.min,sa.min),jn.expandByPoint(yn),yn.addVectors(jn.max,sa.max),jn.expandByPoint(yn)):(jn.expandByPoint(sa.min),jn.expandByPoint(sa.max))}jn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)yn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(yn));if(t)for(let s=0,o=t.length;s<o;s++){let l=t[s],a=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)yn.fromBufferAttribute(l,c),a&&(to.fromBufferAttribute(e,c),yn.add(to)),r=Math.max(r,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),l=[],a=[];for(let E=0;E<n.count;E++)l[E]=new k,a[E]=new k;let c=new k,h=new k,u=new k,f=new $e,d=new $e,g=new $e,x=new k,m=new k;function p(E,M,b){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),f.fromBufferAttribute(s,E),d.fromBufferAttribute(s,M),g.fromBufferAttribute(s,b),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),l[E].add(x),l[M].add(x),l[b].add(x),a[E].add(m),a[M].add(m),a[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let E=0,M=y.length;E<M;++E){let b=y[E],C=b.start,F=b.count;for(let V=C,W=C+F;V<W;V+=3)p(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let _=new k,v=new k,S=new k,w=new k;function A(E){S.fromBufferAttribute(r,E),w.copy(S);let M=l[E];_.copy(M),_.sub(S.multiplyScalar(S.dot(M))).normalize(),v.crossVectors(w,M);let C=v.dot(a[E])<0?-1:1;o.setXYZW(E,_.x,_.y,_.z,C)}for(let E=0,M=y.length;E<M;++E){let b=y[E],C=b.start,F=b.count;for(let V=C,W=C+F;V<W;V+=3)A(e.getX(V+0)),A(e.getX(V+1)),A(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new k,s=new k,o=new k,l=new k,a=new k,c=new k,h=new k,u=new k;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),l.fromBufferAttribute(n,g),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),l.add(h),a.add(h),c.add(h),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(l,a){let c=l.array,h=l.itemSize,u=l.normalized,f=new c.constructor(a.length*h),d=0,g=0;for(let x=0,m=a.length;x<m;x++){l.isInterleavedBufferAttribute?d=a[x]*l.data.stride+l.offset:d=a[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Ft(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let l in r){let a=r[l],c=e(a,n);t.setAttribute(l,c)}let s=this.morphAttributes;for(let l in s){let a=[],c=s[l];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);a.push(d)}t.morphAttributes[l]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(e[c]=a[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let c=n[a];e.data.attributes[a]=c.toJSON(e.data)}let r={},s=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(r[a]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pd=new it,fs=new Nr,bl=new Gn,Id=new k,Ml=new k,Sl=new k,wl=new k,ch=new k,Tl=new k,Ld=new k,Al=new k,ft=class extends Vt{constructor(e=new kt,t=new Kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(s&&l){Tl.set(0,0,0);for(let a=0,c=s.length;a<c;a++){let h=l[a],u=s[a];h!==0&&(ch.fromBufferAttribute(u,e),o?Tl.addScaledVector(ch,h):Tl.addScaledVector(ch.sub(t),h))}t.add(Tl)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(s),fs.copy(e.ray).recast(e.near),!(bl.containsPoint(fs.origin)===!1&&(fs.intersectSphere(bl,Id)===null||fs.origin.distanceToSquared(Id)>(e.far-e.near)**2))&&(Pd.copy(s).invert(),fs.copy(e.ray).applyMatrix4(Pd),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,l=s.index,a=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(l!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,S=_;v<S;v+=3){let w=l.getX(v),A=l.getX(v+1),E=l.getX(v+2);r=El(this,p,e,n,c,h,u,w,A,E),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=l.getX(m),_=l.getX(m+1),v=l.getX(m+2);r=El(this,o,e,n,c,h,u,y,_,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(a!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,S=_;v<S;v+=3){let w=v,A=v+1,E=v+2;r=El(this,p,e,n,c,h,u,w,A,E),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=m,_=m+1,v=m+2;r=El(this,o,e,n,c,h,u,y,_,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function zg(i,e,t,n,r,s,o,l){let a;if(e.side===On?a=n.intersectTriangle(o,s,r,!0,l):a=n.intersectTriangle(r,s,o,e.side===Jn,l),a===null)return null;Al.copy(l),Al.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Al);return c<t.near||c>t.far?null:{distance:c,point:Al.clone(),object:i}}function El(i,e,t,n,r,s,o,l,a,c){i.getVertexPosition(l,Ml),i.getVertexPosition(a,Sl),i.getVertexPosition(c,wl);let h=zg(i,e,t,n,Ml,Sl,wl,Ld);if(h){let u=new k;cr.getBarycoord(Ld,Ml,Sl,wl,u),r&&(h.uv=cr.getInterpolatedAttribute(r,l,a,c,u,new $e)),s&&(h.uv1=cr.getInterpolatedAttribute(s,l,a,c,u,new $e)),o&&(h.normal=cr.getInterpolatedAttribute(o,l,a,c,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:a,c,normal:new k,materialIndex:0};cr.getNormal(Ml,Sl,wl,f.normal),h.face=f,h.barycoord=u}return h}var nn=class i extends kt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let l=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let a=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(a),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(u,2));function g(x,m,p,y,_,v,S,w,A,E,M){let b=v/A,C=S/E,F=v/2,V=S/2,W=w/2,B=A+1,U=E+1,H=0,O=0,ie=new k;for(let oe=0;oe<U;oe++){let me=oe*C-V;for(let Q=0;Q<B;Q++){let De=Q*b-F;ie[x]=De*y,ie[m]=me*_,ie[p]=W,c.push(ie.x,ie.y,ie.z),ie[x]=0,ie[m]=0,ie[p]=w>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(Q/A),u.push(1-oe/E),H+=1}}for(let oe=0;oe<E;oe++)for(let me=0;me<A;me++){let Q=f+me+B*oe,De=f+me+B*(oe+1),we=f+(me+1)+B*(oe+1),pe=f+(me+1)+B*oe;a.push(Q,De,pe),a.push(De,we,pe),O+=6}l.addGroup(d,O,M),d+=O,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Is(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Ln(i){let e={};for(let t=0;t<i.length;t++){let n=Is(i[t]);for(let r in n)e[r]=n[r]}return e}function Vg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function qh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:It.workingColorSpace}var $p={clone:Is,merge:Ln},Hg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends In{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hg,this.fragmentShader=Gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Is(e.uniforms),this.uniformsGroups=Vg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ba=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},kr=new k,Dd=new $e,kd=new $e,$t=class extends ba{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_s*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(da*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _s*2*Math.atan(Math.tan(da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){kr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(kr.x,kr.y).multiplyScalar(-e/kr.z),kr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(kr.x,kr.y).multiplyScalar(-e/kr.z)}getViewSize(e,t){return this.getViewBounds(e,Dd,kd),t.subVectors(kd,Dd)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(da*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/a,t-=o.offsetY*n/c,r*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},no=-90,io=1,Xl=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new $t(no,io,e,t);r.layers=this.layers,this.add(r);let s=new $t(no,io,e,t);s.layers=this.layers,this.add(s);let o=new $t(no,io,e,t);o.layers=this.layers,this.add(o);let l=new $t(no,io,e,t);l.layers=this.layers,this.add(l);let a=new $t(no,io,e,t);a.layers=this.layers,this.add(a);let c=new $t(no,io,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,l,a]=t;for(let c of t)this.remove(c);if(e===Ti)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===xa)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,l,a,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,l),e.setRenderTarget(n,3,r),e.render(t,a),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ma=class extends un{constructor(e=[],t=Cs,n,r,s,o,l,a,c,h){super(e,t,n,r,s,o,l,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yl=class extends ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ma(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new nn(5,5,5),s=new fn({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:On,blending:yr});s.uniforms.tEquirect.value=t;let o=new ft(r,s),l=t.minFilter;return t.minFilter===Pi&&(t.minFilter=cn),new Xl(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},St=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wg={type:"move"},xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1));l!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Wg)))}return l!==null&&(l.visible=r!==null),a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new St;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var bs=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vt,this.environmentIntensity=1,this.environmentRotation=new vt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ei=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hl,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ai()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Nn=new k,hi=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyMatrix4(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.applyNormalMatrix(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nn.fromBufferAttribute(this,t),Nn.transformDirection(e),this.setXYZ(t,Nn.x,Nn.y,Nn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=wi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=wi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=wi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=wi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=wi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),r=Bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),r=Bt(r,this.array),s=Bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},yo=class extends In{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ro,oa=new k,so=new k,oo=new k,ao=new $e,aa=new $e,Kp=new it,Cl=new k,la=new k,Rl=new k,Fd=new $e,uh=new $e,Ud=new $e,Sa=class extends Vt{constructor(e=new yo){if(super(),this.isSprite=!0,this.type="Sprite",ro===void 0){ro=new kt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ei(t,5);ro.setIndex([0,1,2,0,2,3]),ro.setAttribute("position",new hi(n,3,0,!1)),ro.setAttribute("uv",new hi(n,2,3,!1))}this.geometry=ro,this.material=e,this.center=new $e(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),so.setFromMatrixScale(this.matrixWorld),Kp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),oo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&so.multiplyScalar(-oo.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Pl(Cl.set(-.5,-.5,0),oo,o,so,r,s),Pl(la.set(.5,-.5,0),oo,o,so,r,s),Pl(Rl.set(.5,.5,0),oo,o,so,r,s),Fd.set(0,0),uh.set(1,0),Ud.set(1,1);let l=e.ray.intersectTriangle(Cl,la,Rl,!1,oa);if(l===null&&(Pl(la.set(-.5,.5,0),oo,o,so,r,s),uh.set(0,1),l=e.ray.intersectTriangle(Cl,Rl,la,!1,oa),l===null))return;let a=e.ray.origin.distanceTo(oa);a<e.near||a>e.far||t.push({distance:a,point:oa.clone(),uv:cr.getInterpolation(oa,Cl,la,Rl,Fd,uh,Ud,new $e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Pl(i,e,t,n,r,s){ao.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(aa.x=s*ao.x-r*ao.y,aa.y=r*ao.x+s*ao.y):aa.copy(ao),i.copy(e),i.x+=aa.x,i.y+=aa.y,i.applyMatrix4(Kp)}var Nd=new k,Od=new Dt,Bd=new Dt,qg=new k,zd=new it,Il=new k,hh=new Gn,Vd=new it,fh=new Nr,wa=class extends ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=yh,this.bindMatrix=new it,this.bindMatrixInverse=new it,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new hn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Il),this.boundingBox.expandByPoint(Il)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Gn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Il),this.boundingSphere.expandByPoint(Il)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hh.copy(this.boundingSphere),hh.applyMatrix4(r),e.ray.intersectsSphere(hh)!==!1&&(Vd.copy(r).invert(),fh.copy(e.ray).applyMatrix4(Vd),!(this.boundingBox!==null&&fh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,fh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Dt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===yh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ip?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Od.fromBufferAttribute(r.attributes.skinIndex,e),Bd.fromBufferAttribute(r.attributes.skinWeight,e),Nd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=Bd.getComponent(s);if(o!==0){let l=Od.getComponent(s);zd.multiplyMatrices(n.bones[l].matrixWorld,n.boneInverses[l]),t.addScaledVector(qg.copy(Nd).applyMatrix4(zd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},vo=class extends Vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Sn=class extends un{constructor(e=null,t=1,n=1,r,s,o,l,a,c=bn,h=bn,u,f){super(null,o,l,a,c,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hd=new it,Xg=new it,Ta=class i{constructor(e=[],t=[]){this.uuid=Ai(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new it)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new it;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let l=e[s]?e[s].matrixWorld:Xg;Hd.multiplyMatrices(l,t[s]),Hd.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Sn(t,e,e,jt,en);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new vo),this.bones.push(o),this.boneInverses.push(new it().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let l=n[r];e.boneInverses.push(l.toArray())}return e}},Or=class extends Ft{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},lo=new it,Gd=new it,Ll=[],Wd=new hn,Yg=new it,ca=new ft,ua=new Gn,Ci=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Or(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Yg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lo),Wd.copy(e.boundingBox).applyMatrix4(lo),this.boundingBox.union(Wd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lo),ua.copy(e.boundingSphere).applyMatrix4(lo),this.boundingSphere.union(ua)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let l=0;l<n.length;l++)n[l]=r[o+l]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ca.geometry=this.geometry,ca.material=this.material,ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ua.copy(this.boundingSphere),ua.applyMatrix4(n),e.ray.intersectsSphere(ua)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,lo),Gd.multiplyMatrices(n,lo),ca.matrixWorld=Gd,ca.raycast(e,Ll);for(let o=0,l=Ll.length;o<l;o++){let a=Ll[o];a.instanceId=s,a.object=this,t.push(a)}Ll.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Or(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sn(new Float32Array(r*this.count),r,this.count,Mc,en));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=r*e;s[a]=l,s.set(n,a+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},dh=new k,$g=new k,Kg=new yt,Hn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=dh.subVectors(n,t).cross($g.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(dh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Kg.getNormalMatrix(e),r=this.coplanarPoint(dh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ds=new Gn,Qg=new $e(.5,.5),Dl=new k,fr=class{constructor(e=new Hn,t=new Hn,n=new Hn,r=new Hn,s=new Hn,o=new Hn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(r),l[4].copy(s),l[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ti,n=!1){let r=this.planes,s=e.elements,o=s[0],l=s[1],a=s[2],c=s[3],h=s[4],u=s[5],f=s[6],d=s[7],g=s[8],x=s[9],m=s[10],p=s[11],y=s[12],_=s[13],v=s[14],S=s[15];if(r[0].setComponents(c-o,d-h,p-g,S-y).normalize(),r[1].setComponents(c+o,d+h,p+g,S+y).normalize(),r[2].setComponents(c+l,d+u,p+x,S+_).normalize(),r[3].setComponents(c-l,d-u,p-x,S-_).normalize(),n)r[4].setComponents(a,f,m,v).normalize(),r[5].setComponents(c-a,d-f,p-m,S-v).normalize();else if(r[4].setComponents(c-a,d-f,p-m,S-v).normalize(),t===Ti)r[5].setComponents(c+a,d+f,p+m,S+v).normalize();else if(t===xa)r[5].setComponents(a,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){ds.center.set(0,0,0);let t=Qg.distanceTo(e.center);return ds.radius=.7071067811865476+t,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Dl.x=r.normal.x>0?e.max.x:e.min.x,Dl.y=r.normal.y>0?e.max.y:e.min.y,Dl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Dl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var _o=class extends In{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new st(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$l=new k,Kl=new k,qd=new it,ha=new Nr,kl=new Gn,ph=new k,Xd=new k,Ms=class extends Vt{constructor(e=new kt,t=new _o){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)$l.fromBufferAttribute(t,r-1),Kl.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=$l.distanceTo(Kl);e.setAttribute("lineDistance",new mt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kl.copy(n.boundingSphere),kl.applyMatrix4(r),kl.radius+=s,e.ray.intersectsSphere(kl)===!1)return;qd.copy(r).invert(),ha.copy(e.ray).applyMatrix4(qd);let l=s/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=h.getX(x),y=h.getX(x+1),_=Fl(this,e,ha,a,p,y,x);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=Fl(this,e,ha,a,x,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=Fl(this,e,ha,a,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Fl(this,e,ha,a,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}};function Fl(i,e,t,n,r,s,o){let l=i.geometry.attributes.position;if($l.fromBufferAttribute(l,r),Kl.fromBufferAttribute(l,s),t.distanceSqToSegment($l,Kl,ph,Xd)>n)return;ph.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ph);if(!(c<e.near||c>e.far))return{distance:c,point:Xd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Yd=new k,$d=new k,Aa=class extends Ms{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Yd.fromBufferAttribute(t,r),$d.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Yd.distanceTo($d);e.setAttribute("lineDistance",new mt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ea=class extends Ms{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},bo=class extends In{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Kd=new it,_h=new Nr,Ul=new Gn,Nl=new k,Ca=class extends Vt{constructor(e=new kt,t=new bo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ul.copy(n.boundingSphere),Ul.applyMatrix4(r),Ul.radius+=s,e.ray.intersectsSphere(Ul)===!1)return;Kd.copy(r).invert(),_h.copy(e.ray).applyMatrix4(Kd);let l=s/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=c.getX(g);Nl.fromBufferAttribute(u,m),Qd(Nl,m,a,r,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Nl.fromBufferAttribute(u,g),Qd(Nl,g,a,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}};function Qd(i,e,t,n,r,s,o){let l=_h.distanceSqToPoint(i);if(l<t){let a=new k;_h.closestPointToPoint(i,a),a.applyMatrix4(n);let c=r.ray.origin.distanceTo(a);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var fi=class extends un{constructor(e,t,n,r,s,o,l,a,c){super(e,t,n,r,s,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ss=class extends un{constructor(e,t,n=Vr,r,s,o,l=bn,a=bn,c,h=ho,u=1){if(h!==ho&&h!==Ro)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,r,s,o,l,a,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ra=class extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Pa=class i extends kt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],l=[],a=[],c=new k,h=new $e;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,a.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new mt(o,3)),this.setAttribute("normal",new mt(l,3)),this.setAttribute("uv",new mt(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Br=class i extends kt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:l,thetaLength:a};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;y(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new mt(u,3)),this.setAttribute("normal",new mt(f,3)),this.setAttribute("uv",new mt(d,2));function y(){let v=new k,S=new k,w=0,A=(t-e)/n;for(let E=0;E<=s;E++){let M=[],b=E/s,C=b*(t-e)+e;for(let F=0;F<=r;F++){let V=F/r,W=V*a+l,B=Math.sin(W),U=Math.cos(W);S.x=C*B,S.y=-b*n+m,S.z=C*U,u.push(S.x,S.y,S.z),v.set(B,A,U).normalize(),f.push(v.x,v.y,v.z),d.push(V,1-b),M.push(g++)}x.push(M)}for(let E=0;E<r;E++)for(let M=0;M<s;M++){let b=x[M][E],C=x[M+1][E],F=x[M+1][E+1],V=x[M][E+1];(e>0||M!==0)&&(h.push(b,C,V),w+=3),(t>0||M!==s-1)&&(h.push(C,F,V),w+=3)}c.addGroup(p,w,0),p+=w}function _(v){let S=g,w=new $e,A=new k,E=0,M=v===!0?e:t,b=v===!0?1:-1;for(let F=1;F<=r;F++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;let C=g;for(let F=0;F<=r;F++){let W=F/r*a+l,B=Math.cos(W),U=Math.sin(W);A.x=M*U,A.y=m*b,A.z=M*B,u.push(A.x,A.y,A.z),f.push(0,b,0),w.x=B*.5+.5,w.y=U*.5*b+.5,d.push(w.x,w.y),g++}for(let F=0;F<r;F++){let V=S+F,W=C+F;v===!0?h.push(W,W+1,V):h.push(W+1,W,V),E+=3}c.addGroup(p,E,v===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ia=class i extends Br{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,l=Math.PI*2){super(0,e,t,n,r,s,o,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:l}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ql=class i extends kt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];l(r),c(n),h(),this.setAttribute("position",new mt(s,3)),this.setAttribute("normal",new mt(s.slice(),3)),this.setAttribute("uv",new mt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function l(y){let _=new k,v=new k,S=new k;for(let w=0;w<t.length;w+=3)d(t[w+0],_),d(t[w+1],v),d(t[w+2],S),a(_,v,S,y)}function a(y,_,v,S){let w=S+1,A=[];for(let E=0;E<=w;E++){A[E]=[];let M=y.clone().lerp(v,E/w),b=_.clone().lerp(v,E/w),C=w-E;for(let F=0;F<=C;F++)F===0&&E===w?A[E][F]=M:A[E][F]=M.clone().lerp(b,F/C)}for(let E=0;E<w;E++)for(let M=0;M<2*(w-E)-1;M++){let b=Math.floor(M/2);M%2===0?(f(A[E][b+1]),f(A[E+1][b]),f(A[E][b])):(f(A[E][b+1]),f(A[E+1][b+1]),f(A[E+1][b]))}}function c(y){let _=new k;for(let v=0;v<s.length;v+=3)_.x=s[v+0],_.y=s[v+1],_.z=s[v+2],_.normalize().multiplyScalar(y),s[v+0]=_.x,s[v+1]=_.y,s[v+2]=_.z}function h(){let y=new k;for(let _=0;_<s.length;_+=3){y.x=s[_+0],y.y=s[_+1],y.z=s[_+2];let v=m(y)/2/Math.PI+.5,S=p(y)/Math.PI+.5;o.push(v,1-S)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let _=o[y+0],v=o[y+2],S=o[y+4],w=Math.max(_,v,S),A=Math.min(_,v,S);w>.9&&A<.1&&(_<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function f(y){s.push(y.x,y.y,y.z)}function d(y,_){let v=y*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function g(){let y=new k,_=new k,v=new k,S=new k,w=new $e,A=new $e,E=new $e;for(let M=0,b=0;M<s.length;M+=9,b+=6){y.set(s[M+0],s[M+1],s[M+2]),_.set(s[M+3],s[M+4],s[M+5]),v.set(s[M+6],s[M+7],s[M+8]),w.set(o[b+0],o[b+1]),A.set(o[b+2],o[b+3]),E.set(o[b+4],o[b+5]),S.copy(y).add(_).add(v).divideScalar(3);let C=m(S);x(w,b+0,y,C),x(A,b+2,_,C),x(E,b+4,v,C)}}function x(y,_,v,S){S<0&&y.x===1&&(o[_]=y.x-1),v.x===0&&v.z===0&&(o[_]=S/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var La=class i extends kt{constructor(e=[new $e(0,-.5),new $e(.5,0),new $e(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Et(r,0,Math.PI*2);let s=[],o=[],l=[],a=[],c=[],h=1/t,u=new k,f=new $e,d=new k,g=new k,x=new k,m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),a.push(d.x,d.y,d.z);break;case e.length-1:a.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),a.push(d.x,d.y,d.z),x.copy(g)}for(let y=0;y<=t;y++){let _=n+y*h*r,v=Math.sin(_),S=Math.cos(_);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*v,u.y=e[w].y,u.z=e[w].x*S,o.push(u.x,u.y,u.z),f.x=y/t,f.y=w/(e.length-1),l.push(f.x,f.y);let A=a[3*w+0]*v,E=a[3*w+1],M=a[3*w+0]*S;c.push(A,E,M)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){let v=_+y*e.length,S=v,w=v+e.length,A=v+e.length+1,E=v+1;s.push(S,w,E),s.push(A,E,w)}this.setIndex(s),this.setAttribute("position",new mt(o,3)),this.setAttribute("uv",new mt(l,2)),this.setAttribute("normal",new mt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Wn=class i extends Ql{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},vn=class i extends kt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,l=Math.floor(n),a=Math.floor(r),c=l+1,h=a+1,u=e/l,f=t/a,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let y=p*f-o;for(let _=0;_<c;_++){let v=_*u-s;g.push(v,-y,0),x.push(0,0,1),m.push(_/l),m.push(1-p/a)}}for(let p=0;p<a;p++)for(let y=0;y<l;y++){let _=y+c*p,v=y+c*(p+1),S=y+1+c*(p+1),w=y+1+c*p;d.push(_,v,w),d.push(v,S,w)}this.setIndex(d),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(x,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ws=class i extends kt{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let l=[],a=[],c=[],h=[],u=e,f=(t-e)/r,d=new k,g=new $e;for(let x=0;x<=r;x++){for(let m=0;m<=n;m++){let p=s+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),a.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<r;x++){let m=x*(n+1);for(let p=0;p<n;p++){let y=p+m,_=y,v=y+n+1,S=y+n+2,w=y+1;l.push(_,v,w),l.push(v,S,w)}}this.setIndex(l),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Mo=class i extends kt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,h=[],u=new k,f=new k,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let y=[],_=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&a===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let w=S/t;u.x=-e*Math.cos(r+w*s)*Math.sin(o+_*l),u.y=e*Math.cos(o+_*l),u.z=e*Math.sin(r+w*s)*Math.sin(o+_*l),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(w+v,1-_),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let _=h[p][y+1],v=h[p][y],S=h[p+1][y],w=h[p+1][y+1];(p!==0||o>0)&&d.push(_,v,w),(p!==n-1||a<Math.PI)&&d.push(v,S,w)}this.setIndex(d),this.setAttribute("position",new mt(g,3)),this.setAttribute("normal",new mt(x,3)),this.setAttribute("uv",new mt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var So=class i extends kt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],l=[],a=[],c=[],h=new k,u=new k,f=new k;for(let d=0;d<=n;d++)for(let g=0;g<=r;g++){let x=g/r*s,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),l.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),a.push(f.x,f.y,f.z),c.push(g/r),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=r;g++){let x=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,y=(r+1)*d+g;o.push(x,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(a,3)),this.setAttribute("uv",new mt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Zt=class extends In{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tu,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},qn=class extends Zt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new $e(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new st(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new st(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new st(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Da=class extends In{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tu,this.normalScale=new $e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vt,this.combine=mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zl=class extends In{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},jl=class extends In{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ol(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Zg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function jg(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Zd(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){let l=t[s]*e;for(let a=0;a!==e;++a)r[o++]=i[l+a]}return r}function Qp(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}var dr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<r)){for(let l=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(s=r,r=t[++n],e<r)break t}o=t.length;break n}if(!(e>=s)){let l=t[1];e<l&&(n=2,s=l);for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){let l=n+o>>>1;e<t[l]?o=l:n=l+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jl=class extends dr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ms,endingEnd:ms}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,l=r[s],a=r[o];if(l===void 0)switch(this.getSettings_().endingStart){case gs:s=e,l=2*t-n;break;case ma:s=r.length-2,l=t+r[s]-r[s+1];break;default:s=e,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case gs:o=e,a=2*n-t;break;case ma:o=1,a=n+r[1]-r[0];break;default:o=e-1,a=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(a-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*x+.5*g,v=d*m-d*x;for(let S=0;S!==l;++S)s[S]=p*o[h+S]+y*o[c+S]+_*o[a+S]+v*o[u+S];return s}},ka=class extends dr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=e*l,c=a-l,h=(n-t)/(r-t),u=1-h;for(let f=0;f!==l;++f)s[f]=o[c+f]*u+o[a+f]*h;return s}},ec=class extends dr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Xn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ol(t,this.TimeBufferType),this.values=Ol(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ol(e.times,Array),values:Ol(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ys:t=this.InterpolantFactoryMethodDiscrete;break;case vs:t=this.InterpolantFactoryMethodLinear;break;case Bl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ys;case this.InterpolantFactoryMethodLinear:return vs;case this.InterpolantFactoryMethodSmooth:return Bl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let l=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*l,o*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let l=0;l!==s;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,a),e=!1;break}if(o!==null&&o>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,a,o),e=!1;break}o=a}if(r!==void 0&&Zg(r))for(let l=0,a=r.length;l!==a;++l){let c=r[l];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Bl,s=e.length-1,o=1;for(let l=1;l<s;++l){let a=!1,c=e[l],h=e[l+1];if(c!==h&&(l!==1||c!==e[0]))if(r)a=!0;else{let u=l*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[d+g]){a=!0;break}}}if(a){if(l!==o){e[o]=e[l];let u=l*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let l=s*n,a=o*n,c=0;c!==n;++c)t[a+c]=t[l+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=vs;var pr=class extends Xn{constructor(e,t,n){super(e,t,n)}};pr.prototype.ValueTypeName="bool";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=ys;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends Xn{constructor(e,t,n,r){super(e,t,n,r)}};Fa.prototype.ValueTypeName="color";var Wi=class extends Xn{constructor(e,t,n,r){super(e,t,n,r)}};Wi.prototype.ValueTypeName="number";var tc=class extends dr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-t)/(r-t),c=e*l;for(let h=c+l;c!==h;c+=4)nt.slerpFlat(s,0,o,c-l,o,c,a);return s}},qi=class extends Xn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new tc(this.times,this.values,this.getValueSize(),e)}};qi.prototype.ValueTypeName="quaternion";qi.prototype.InterpolantFactoryMethodSmooth=void 0;var mr=class extends Xn{constructor(e,t,n){super(e,t,n)}};mr.prototype.ValueTypeName="string";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=ys;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Xi=class extends Xn{constructor(e,t,n,r){super(e,t,n,r)}};Xi.prototype.ValueTypeName="vector";var Ts=class{constructor(e="",t=-1,n=[],r=eu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Ai(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,l=n.length;o!==l;++o)t.push(ex(n[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(Xn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,o=[];for(let l=0;l<s;l++){let a=[],c=[];a.push((l+s-1)%s,l,(l+1)%s),c.push(0,1,0);let h=jg(a);a=Zd(a,1,h),c=Zd(c,1,h),!r&&a[0]===0&&(a.push(s),c.push(c[0])),o.push(new Wi(".morphTargetInfluences["+t[l].name+"]",a,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let l=0,a=e.length;l<a;l++){let c=e[l],h=c.name.match(s);if(h&&h.length>1){let u=h[1],f=r[u];f||(r[u]=f=[]),f.push(c)}}let o=[];for(let l in r)o.push(this.CreateFromMorphTargetSequence(l,r[l],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,x){if(d.length!==0){let m=[],p=[];Qp(d,m,p,g),m.length!==0&&x.push(new u(f,m,p))}},r=[],s=e.name||"default",o=e.fps||30,l=e.blendMode,a=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let y=0;y!==f[g].morphTargets.length;++y){let _=f[g];m.push(_.time),p.push(_.morphTarget===x?1:0)}r.push(new Wi(".morphTargetInfluence["+x+"]",m,p))}a=d.length*o}else{let d=".bones["+t[u].name+"]";n(Xi,d+".position",f,"pos",r),n(qi,d+".quaternion",f,"rot",r),n(Xi,d+".scale",f,"scl",r)}}return r.length===0?null:new this(s,a,r,l)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Jg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Wi;case"vector":case"vector2":case"vector3":case"vector4":return Xi;case"color":return Fa;case"quaternion":return qi;case"bool":case"boolean":return pr;case"string":return mr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function ex(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Jg(i.type);if(i.times===void 0){let t=[],n=[];Qp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Vi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},nc=class{constructor(e,t,n){let r=this,s=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){l++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Zp=new nc,Yi=class{constructor(e){this.manager=e!==void 0?e:Zp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Yi.DEFAULT_MATERIAL_NAME="__DEFAULT";var lr={},bh=class extends Error{constructor(e,t){super(e),this.response=t}},wo=class extends Yi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Vi.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(lr[e]!==void 0){lr[e].push({onLoad:t,onProgress:n,onError:r});return}lr[e]=[],lr[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),l=this.mimeType,a=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=lr[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,m=new ReadableStream({start(p){y();function y(){u.read().then(({done:_,value:v})=>{if(_)p.close();else{x+=v.byteLength;let S=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let w=0,A=h.length;w<A;w++){let E=h[w];E.onProgress&&E.onProgress(S)}p.enqueue(v),y()}},_=>{p.error(_)})}}});return new Response(m)}else throw new bh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(a){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,l));case"json":return c.json();default:if(l==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(l),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Vi.add(`file:${e}`,c);let h=lr[e];delete lr[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=lr[e];if(h===void 0)throw this.manager.itemError(e),c;delete lr[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var co=new WeakMap,ic=class extends Yi{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Vi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let u=co.get(o);u===void 0&&(u=[],co.set(o,u)),u.push({onLoad:t,onError:r})}return o}let l=fo("img");function a(){h(),t&&t(this);let u=co.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}co.delete(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),Vi.remove(`image:${e}`);let f=co.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}co.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Vi.add(`image:${e}`,l),s.manager.itemStart(e),l.src=e,l}};var dn=class extends Yi{constructor(e){super(e)}load(e,t,n,r){let s=new un,o=new ic(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){s.image=l,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},As=class extends Vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new st(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ua=class extends As{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},mh=new it,jd=new k,Jd=new k,Na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $e(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fr,this._frameExtents=new $e(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;jd.setFromMatrixPosition(e.matrixWorld),t.position.copy(jd),Jd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jd),t.updateMatrixWorld(),mh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(mh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Mh=class extends Na{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=_s*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Oa=class extends As{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Mh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ep=new it,fa=new k,gh=new k,Sh=class extends Na{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new $e(4,2),this._viewportCount=6,this._viewports=[new Dt(2,1,1,1),new Dt(0,1,1,1),new Dt(3,1,1,1),new Dt(1,1,1,1),new Dt(3,0,1,1),new Dt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),fa.setFromMatrixPosition(e.matrixWorld),n.position.copy(fa),gh.copy(n.position),gh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(gh),n.updateMatrixWorld(),r.makeTranslation(-fa.x,-fa.y,-fa.z),ep.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ep,n.coordinateSystem,n.reversedDepth)}},Ri=class extends As{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Sh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},gr=class extends ba{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,l=r+t,a=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,l-=h*this.view.offsetY,a=l-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wh=class extends Na{constructor(){super(new gr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zr=class extends As{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new wh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var xr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var xh=new WeakMap,Ba=class extends Yi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Vi.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{if(xh.has(o)===!0)r&&r(xh.get(o)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(c),s.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let l={};l.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",l.headers=this.requestHeader,l.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let a=fetch(e,l).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Vi.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),xh.set(a,c),Vi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Vi.add(`image-bitmap:${e}`,a),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var rc=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var sc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,s,o;switch(t){case"quaternion":r=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":r=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:r=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,s=e*r+r,o=this.cumulativeWeight;if(o===0){for(let l=0;l!==r;++l)n[s+l]=n[l];o=t}else{o+=t;let l=t/o;this._mixBufferRegion(n,s,0,l,r)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,l=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let a=t*this._origIndex;this._mixBufferRegion(n,r,a,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let a=t,c=t+t;a!==c;++a)if(n[a]!==n[a+t]){l.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let s=n,o=r;s!==o;++s)t[s]=t[r+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,s){if(r>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,r){nt.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,s){let o=this._workIndex*s;nt.multiplyQuaternionsFlat(e,o,e,t,e,n),nt.slerpFlat(e,t,e,t,e,o,r)}_lerp(e,t,n,r,s){let o=1-r;for(let l=0;l!==s;++l){let a=t+l;e[a]=e[a]*o+e[n+l]*r}}_lerpAdditive(e,t,n,r,s){for(let o=0;o!==s;++o){let l=t+o;e[l]=e[l]+e[n+o]*r}}},Xh="\\[\\]\\.:\\/",tx=new RegExp("["+Xh+"]","g"),Yh="[^"+Xh+"]",nx="[^"+Xh.replace("\\.","")+"]",ix=/((?:WC+[\/:])*)/.source.replace("WC",Yh),rx=/(WCOD+)?/.source.replace("WCOD",nx),sx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yh),ox=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yh),ax=new RegExp("^"+ix+rx+sx+ox+"$"),lx=["material","materials","bones","map"],Th=class{constructor(e,t,n){let r=n||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tx,"")}static parseTrackName(e){let t=ax.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);lx.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let l=s[o];if(l.name===t||l.uuid===t)return l;let a=n(l.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=Th;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oc=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let s=t.tracks,o=s.length,l=new Array(o),a={endingStart:ms,endingEnd:ms};for(let c=0;c!==o;++c){let h=s[c].createInterpolant(null);l[c]=h,h.settings=a}this._interpolantSettings=a,this._interpolants=l,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Lp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let r=this._clip.duration,s=e._clip.duration,o=s/r,l=r/s;e.warp(1,o,t),this.warp(l,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,s=r.time,o=this.timeScale,l=this._timeScaleInterpolant;l===null&&(l=r._lendControlInterpolant(),this._timeScaleInterpolant=l);let a=l.parameterPositions,c=l.sampleValues;return a[0]=s,a[1]=s+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let a=(e-s)*n;a<0||n===0?t=0:(this._startTime=null,t=n*a)}t*=this._updateTimeScale(e);let o=this._updateTime(t),l=this._updateWeight(e);if(l>0){let a=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case kp:for(let h=0,u=a.length;h!==u;++h)a[h].evaluate(o),c[h].accumulateAdditive(l);break;case eu:default:for(let h=0,u=a.length;h!==u;++h)a[h].evaluate(o),c[h].accumulate(r,l)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,s=this._loopCount,o=n===Dp;if(e===0)return s===-1?r:o&&(s&1)===1?t-r:r;if(n===qa){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),r>=t||r<0){let l=Math.floor(r/t);r-=t*l,s+=Math.abs(l);let a=this.repetitions-s;if(a<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(a===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:l})}}else this.time=r;if(o&&(s&1)===1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings;n?(r.endingStart=gs,r.endingEnd=gs):(e?r.endingStart=this.zeroSlopeAtStart?gs:ms:r.endingStart=ma,t?r.endingEnd=this.zeroSlopeAtEnd?gs:ms:r.endingEnd=ma)}_scheduleFading(e,t,n){let r=this._mixer,s=r.time,o=this._weightInterpolant;o===null&&(o=r._lendControlInterpolant(),this._weightInterpolant=o);let l=o.parameterPositions,a=o.sampleValues;return l[0]=s,a[0]=t,l[1]=s+e,a[1]=n,this}},cx=new Float32Array(1),To=class extends Gi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,s=r.length,o=e._propertyBindings,l=e._interpolants,a=n.uuid,c=this._bindingsByRootAndName,h=c[a];h===void 0&&(h={},c[a]=h);for(let u=0;u!==s;++u){let f=r[u],d=f.name,g=h[d];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,a,d));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;g=new sc(Wt.create(n,d,x),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,a,d),o[u]=g}l[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,r=e._clip.uuid,s=this._actionsByClip[r];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,r,n)}let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,s=this._actionsByClip,o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{let l=o.knownActions;e._byClipCacheIndex=l.length,l.push(e)}e._cacheIndex=r.length,r.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,o=this._actionsByClip,l=o[s],a=l.knownActions,c=a[a.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,a[h]=c,a.pop(),e._byClipCacheIndex=null;let u=l.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],a.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,s=this._bindings,o=r[t];o===void 0&&(o={},r[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,l=o[r],a=t[t.length-1],c=e._cacheIndex;a._cacheIndex=c,t[c]=a,t.pop(),delete l[s],Object.keys(l).length===0&&delete o[r]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ka(new Float32Array(2),new Float32Array(2),1,cx),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,s=t[r];e.__cacheIndex=r,t[r]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let r=t||this._root,s=r.uuid,o=typeof e=="string"?Ts.findByName(r,e):e,l=o!==null?o.uuid:e,a=this._actionsByClip[l],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=eu),a!==void 0){let u=a.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;c=a.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new oc(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,l,s),h}existingAction(e,t){let n=t||this._root,r=n.uuid,s=typeof e=="string"?Ts.findByName(n,e):e,o=s?s.uuid:e,l=this._actionsByClip[o];return l!==void 0&&l.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(r,e,s,o);let l=this._bindings,a=this._nActiveBindings;for(let c=0;c!==a;++c)l[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,s=r[n];if(s!==void 0){let o=s.knownActions;for(let l=0,a=o.length;l!==a;++l){let c=o[l];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete r[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let l=n[o].actionByRoot,a=l[t];a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let r=this._bindingsByRootAndName,s=r[t];if(s!==void 0)for(let o in s){let l=s[o];l.restoreOriginalState(),this._removeInactiveBinding(l)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var tp=new it,Es=class{constructor(e,t,n=0,r=1/0){this.ray=new Nr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new go,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return tp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tp),this}intersectObject(e,t=!0,n=[]){return Ah(e,this,n,t),n.sort(np),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Ah(e[r],this,n,t);return n.sort(np),n}};function np(i,e){return i.distance-e.distance}function Ah(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,l=s.length;o<l;o++)Ah(s[o],e,t,!0)}}function $h(i,e,t,n){let r=ux(n);switch(t){case Nh:return i*e;case Mc:return i*e/r.components*r.byteLength;case Sc:return i*e/r.components*r.byteLength;case Bh:return i*e*2/r.components*r.byteLength;case wc:return i*e*2/r.components*r.byteLength;case Oh:return i*e*3/r.components*r.byteLength;case jt:return i*e*4/r.components*r.byteLength;case Tc:return i*e*4/r.components*r.byteLength;case Va:case Ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ga:case Wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ec:case Rc:return Math.max(i,16)*Math.max(e,8)/4;case Ac:case Cc:return Math.max(i,8)*Math.max(e,8)/2;case Pc:case Ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case zc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case qc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Xc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Yc:case $c:case Kc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Qc:case Zc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case jc:case Jc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ux(i){switch(i){case ei:case Dh:return{byteLength:1,components:1};case Eo:case kh:case Hr:return{byteLength:2,components:1};case _c:case bc:return{byteLength:2,components:4};case Vr:case vc:case en:return{byteLength:4,components:1};case Fh:case Uh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function bm(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function fx(i){let e=new WeakMap;function t(l,a){let c=l.array,h=l.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(a,f),i.bufferData(a,c,h),l.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,a,c){let h=a.array,u=a.updateRanges;if(i.bindBuffer(c,l),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}a.clearUpdateRanges()}a.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let a=e.get(l);a&&(i.deleteBuffer(a.buffer),e.delete(l))}function o(l,a){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=e.get(l);if(c===void 0)e.set(l,t(l,a));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,a),c.version=l.version}}return{get:r,remove:s,update:o}}var dx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,px=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,mx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,_x=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Mx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ax=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ex=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ux=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Nx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ox=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Bx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Xx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,$x=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Qx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,t1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,s1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,o1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,h1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,f1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,d1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,p1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,M1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,R1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,I1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,L1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,F1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,U1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,H1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,K1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Q1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Z1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,j1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ey=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ty=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ny=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ry=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sy=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,oy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ay=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,hy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,my=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,vy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,_y=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,by=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,My=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ty=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ay=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ey=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ry=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Py=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Iy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ly=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Dy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ky=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ny=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Oy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,By=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Vy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Wy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,bt={alphahash_fragment:dx,alphahash_pars_fragment:px,alphamap_fragment:mx,alphamap_pars_fragment:gx,alphatest_fragment:xx,alphatest_pars_fragment:yx,aomap_fragment:vx,aomap_pars_fragment:_x,batching_pars_vertex:bx,batching_vertex:Mx,begin_vertex:Sx,beginnormal_vertex:wx,bsdfs:Tx,iridescence_fragment:Ax,bumpmap_pars_fragment:Ex,clipping_planes_fragment:Cx,clipping_planes_pars_fragment:Rx,clipping_planes_pars_vertex:Px,clipping_planes_vertex:Ix,color_fragment:Lx,color_pars_fragment:Dx,color_pars_vertex:kx,color_vertex:Fx,common:Ux,cube_uv_reflection_fragment:Nx,defaultnormal_vertex:Ox,displacementmap_pars_vertex:Bx,displacementmap_vertex:zx,emissivemap_fragment:Vx,emissivemap_pars_fragment:Hx,colorspace_fragment:Gx,colorspace_pars_fragment:Wx,envmap_fragment:qx,envmap_common_pars_fragment:Xx,envmap_pars_fragment:Yx,envmap_pars_vertex:$x,envmap_physical_pars_fragment:s1,envmap_vertex:Kx,fog_vertex:Qx,fog_pars_vertex:Zx,fog_fragment:jx,fog_pars_fragment:Jx,gradientmap_pars_fragment:e1,lightmap_pars_fragment:t1,lights_lambert_fragment:n1,lights_lambert_pars_fragment:i1,lights_pars_begin:r1,lights_toon_fragment:o1,lights_toon_pars_fragment:a1,lights_phong_fragment:l1,lights_phong_pars_fragment:c1,lights_physical_fragment:u1,lights_physical_pars_fragment:h1,lights_fragment_begin:f1,lights_fragment_maps:d1,lights_fragment_end:p1,logdepthbuf_fragment:m1,logdepthbuf_pars_fragment:g1,logdepthbuf_pars_vertex:x1,logdepthbuf_vertex:y1,map_fragment:v1,map_pars_fragment:_1,map_particle_fragment:b1,map_particle_pars_fragment:M1,metalnessmap_fragment:S1,metalnessmap_pars_fragment:w1,morphinstance_vertex:T1,morphcolor_vertex:A1,morphnormal_vertex:E1,morphtarget_pars_vertex:C1,morphtarget_vertex:R1,normal_fragment_begin:P1,normal_fragment_maps:I1,normal_pars_fragment:L1,normal_pars_vertex:D1,normal_vertex:k1,normalmap_pars_fragment:F1,clearcoat_normal_fragment_begin:U1,clearcoat_normal_fragment_maps:N1,clearcoat_pars_fragment:O1,iridescence_pars_fragment:B1,opaque_fragment:z1,packing:V1,premultiplied_alpha_fragment:H1,project_vertex:G1,dithering_fragment:W1,dithering_pars_fragment:q1,roughnessmap_fragment:X1,roughnessmap_pars_fragment:Y1,shadowmap_pars_fragment:$1,shadowmap_pars_vertex:K1,shadowmap_vertex:Q1,shadowmask_pars_fragment:Z1,skinbase_vertex:j1,skinning_pars_vertex:J1,skinning_vertex:ey,skinnormal_vertex:ty,specularmap_fragment:ny,specularmap_pars_fragment:iy,tonemapping_fragment:ry,tonemapping_pars_fragment:sy,transmission_fragment:oy,transmission_pars_fragment:ay,uv_pars_fragment:ly,uv_pars_vertex:cy,uv_vertex:uy,worldpos_vertex:hy,background_vert:fy,background_frag:dy,backgroundCube_vert:py,backgroundCube_frag:my,cube_vert:gy,cube_frag:xy,depth_vert:yy,depth_frag:vy,distanceRGBA_vert:_y,distanceRGBA_frag:by,equirect_vert:My,equirect_frag:Sy,linedashed_vert:wy,linedashed_frag:Ty,meshbasic_vert:Ay,meshbasic_frag:Ey,meshlambert_vert:Cy,meshlambert_frag:Ry,meshmatcap_vert:Py,meshmatcap_frag:Iy,meshnormal_vert:Ly,meshnormal_frag:Dy,meshphong_vert:ky,meshphong_frag:Fy,meshphysical_vert:Uy,meshphysical_frag:Ny,meshtoon_vert:Oy,meshtoon_frag:By,points_vert:zy,points_frag:Vy,shadow_vert:Hy,shadow_frag:Gy,sprite_vert:Wy,sprite_frag:qy},He={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},Ki={basic:{uniforms:Ln([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:Ln([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new st(0)}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:Ln([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:Ln([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:Ln([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new st(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:Ln([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:Ln([He.points,He.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:Ln([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:Ln([He.common,He.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:Ln([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:Ln([He.sprite,He.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distanceRGBA:{uniforms:Ln([He.common,He.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distanceRGBA_vert,fragmentShader:bt.distanceRGBA_frag},shadow:{uniforms:Ln([He.lights,He.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};Ki.physical={uniforms:Ln([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};var nu={r:0,b:0,g:0},Ls=new vt,Xy=new it;function Yy(i,e,t,n,r,s,o){let l=new st(0),a=s===!0?0:1,c,h,u=null,f=0,d=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function x(_){let v=!1,S=g(_);S===null?p(l,a):S&&S.isColor&&(p(S,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,v){let S=g(v);S&&(S.isCubeTexture||S.mapping===za)?(h===void 0&&(h=new ft(new nn(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:Is(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Ls.copy(v.backgroundRotation),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xy.makeRotationFromEuler(Ls)),h.material.toneMapped=It.getTransfer(S.colorSpace)!==zt,(u!==S||f!==S.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new ft(new vn(2,2),new fn({name:"BackgroundMaterial",uniforms:Is(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=It.getTransfer(S.colorSpace)!==zt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,v){_.getRGB(nu,qh(i)),n.buffers.color.setClear(nu.r,nu.g,nu.b,v,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return l},setClearColor:function(_,v=1){l.set(_),a=v,p(l,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,p(l,a)},render:x,addToRenderList:m,dispose:y}}function $y(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function l(b,C,F,V,W){let B=!1,U=u(V,F,C);s!==U&&(s=U,c(s.object)),B=d(b,V,F,W),B&&g(b,V,F,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(b,C,F,V),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function a(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,C,F){let V=F.wireframe===!0,W=n[b.id];W===void 0&&(W={},n[b.id]=W);let B=W[C.id];B===void 0&&(B={},W[C.id]=B);let U=B[V];return U===void 0&&(U=f(a()),B[V]=U),U}function f(b){let C=[],F=[],V=[];for(let W=0;W<t;W++)C[W]=0,F[W]=0,V[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:F,attributeDivisors:V,object:b,attributes:{},index:null}}function d(b,C,F,V){let W=s.attributes,B=C.attributes,U=0,H=F.getAttributes();for(let O in H)if(H[O].location>=0){let oe=W[O],me=B[O];if(me===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(me=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(me=b.instanceColor)),oe===void 0||oe.attribute!==me||me&&oe.data!==me.data)return!0;U++}return s.attributesNum!==U||s.index!==V}function g(b,C,F,V){let W={},B=C.attributes,U=0,H=F.getAttributes();for(let O in H)if(H[O].location>=0){let oe=B[O];oe===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(oe=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(oe=b.instanceColor));let me={};me.attribute=oe,oe&&oe.data&&(me.data=oe.data),W[O]=me,U++}s.attributes=W,s.attributesNum=U,s.index=V}function x(){let b=s.newAttributes;for(let C=0,F=b.length;C<F;C++)b[C]=0}function m(b){p(b,0)}function p(b,C){let F=s.newAttributes,V=s.enabledAttributes,W=s.attributeDivisors;F[b]=1,V[b]===0&&(i.enableVertexAttribArray(b),V[b]=1),W[b]!==C&&(i.vertexAttribDivisor(b,C),W[b]=C)}function y(){let b=s.newAttributes,C=s.enabledAttributes;for(let F=0,V=C.length;F<V;F++)C[F]!==b[F]&&(i.disableVertexAttribArray(F),C[F]=0)}function _(b,C,F,V,W,B,U){U===!0?i.vertexAttribIPointer(b,C,F,W,B):i.vertexAttribPointer(b,C,F,V,W,B)}function v(b,C,F,V){x();let W=V.attributes,B=F.getAttributes(),U=C.defaultAttributeValues;for(let H in B){let O=B[H];if(O.location>=0){let ie=W[H];if(ie===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(ie=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(ie=b.instanceColor)),ie!==void 0){let oe=ie.normalized,me=ie.itemSize,Q=e.get(ie);if(Q===void 0)continue;let De=Q.buffer,we=Q.type,pe=Q.bytesPerElement,K=we===i.INT||we===i.UNSIGNED_INT||ie.gpuType===vc;if(ie.isInterleavedBufferAttribute){let Y=ie.data,he=Y.stride,be=ie.offset;if(Y.isInstancedInterleavedBuffer){for(let Me=0;Me<O.locationSize;Me++)p(O.location+Me,Y.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Me=0;Me<O.locationSize;Me++)m(O.location+Me);i.bindBuffer(i.ARRAY_BUFFER,De);for(let Me=0;Me<O.locationSize;Me++)_(O.location+Me,me/O.locationSize,we,oe,he*pe,(be+me/O.locationSize*Me)*pe,K)}else{if(ie.isInstancedBufferAttribute){for(let Y=0;Y<O.locationSize;Y++)p(O.location+Y,ie.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Y=0;Y<O.locationSize;Y++)m(O.location+Y);i.bindBuffer(i.ARRAY_BUFFER,De);for(let Y=0;Y<O.locationSize;Y++)_(O.location+Y,me/O.locationSize,we,oe,me*pe,me/O.locationSize*Y*pe,K)}}else if(U!==void 0){let oe=U[H];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(O.location,oe);break;case 3:i.vertexAttrib3fv(O.location,oe);break;case 4:i.vertexAttrib4fv(O.location,oe);break;default:i.vertexAttrib1fv(O.location,oe)}}}}y()}function S(){E();for(let b in n){let C=n[b];for(let F in C){let V=C[F];for(let W in V)h(V[W].object),delete V[W];delete C[F]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let F in C){let V=C[F];for(let W in V)h(V[W].object),delete V[W];delete C[F]}delete n[b.id]}function A(b){for(let C in n){let F=n[C];if(F[b.id]===void 0)continue;let V=F[b.id];for(let W in V)h(V[W].object),delete V[W];delete F[b.id]}}function E(){M(),o=!0,s!==r&&(s=r,c(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:E,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Ky(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function l(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function a(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=l,this.renderMultiDrawInstances=a}function Qy(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==jt&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(A){let E=A===Hr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==ei&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==en&&!E)}function a(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=a(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:S,maxSamples:w}}function Zy(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Hn,l=new yt,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||r;return r=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{let y=s?0:n,_=y*4,v=p.clippingState||null;a.value=v,v=h(g,f,_,d);for(let S=0;S!==_;++S)v[S]=t[S];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=a.value,g!==!0||m===null){let p=d+x*4,y=f.matrixWorldInverse;l.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=d;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(y,l),o.normal.toArray(m,v),m[v+3]=o.constant}a.value=m,a.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function jy(i){let e=new WeakMap;function t(o,l){return l===Yn?o.mapping=Cs:l===xc&&(o.mapping=Rs),o}function n(o){if(o&&o.isTexture){let l=o.mapping;if(l===Yn||l===xc)if(e.has(o)){let a=e.get(o).texture;return t(a,o.mapping)}else{let a=o.image;if(a&&a.height>0){let c=new Yl(a.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let l=o.target;l.removeEventListener("dispose",r);let a=e.get(l);a!==void 0&&(e.delete(l),a.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Lo=4,jp=[.125,.215,.35,.446,.526,.582],Fs=20,Kh=new gr,Jp=new st,Qh=null,Zh=0,jh=0,Jh=!1,ks=(1+Math.sqrt(5))/2,Io=1/ks,em=[new k(-ks,Io,0),new k(ks,Io,0),new k(-Io,0,ks),new k(Io,0,ks),new k(0,ks,-Io),new k(0,ks,Io),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Jy=new k,su=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:l=Jy}=s;Qh=this._renderer.getRenderTarget(),Zh=this._renderer.getActiveCubeFace(),jh=this._renderer.getActiveMipmapLevel(),Jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,r,a,l),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=im(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qh,Zh,jh),this._renderer.xr.enabled=Jh,e.scissorTest=!1,iu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Cs||e.mapping===Rs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qh=this._renderer.getRenderTarget(),Zh=this._renderer.getActiveCubeFace(),jh=this._renderer.getActiveMipmapLevel(),Jh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:Hr,format:jt,colorSpace:Mn,depthBuffer:!1},r=tm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tm(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ev(s)),this._blurMaterial=tv(s,e,t)}return r}_compileMaterial(e){let t=new ft(this._lodPlanes[0],e);this._renderer.compile(t,Kh)}_sceneToCubeUV(e,t,n,r,s){let a=new $t(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Jp),u.toneMapping=_r,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new Kt({name:"PMREM.Background",side:On,depthWrite:!1,depthTest:!1}),m=new ft(new nn,x),p=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,p=!0):(x.color.copy(Jp),p=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(a.up.set(0,c[_],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+h[_],s.y,s.z)):v===1?(a.up.set(0,0,c[_]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+h[_],s.z)):(a.up.set(0,c[_],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+h[_]));let S=this._cubeSize;iu(r,v*S,_>2?S:0,S,S),u.setRenderTarget(r),p&&u.render(m,a),u.render(e,a)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Cs||e.mapping===Rs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=im()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nm());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new ft(this._lodPlanes[0],s),l=s.uniforms;l.envMap.value=e;let a=this._cubeSize;iu(t,0,0,3*a,2*a),n.setRenderTarget(t),n.render(o,Kh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),l=em[(r-s-1)%em.length];this._blur(e,s-1,s,o,l)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,l){let a=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ft(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Fs-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):Fs;m>Fs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fs}`);let p=[],y=0;for(let A=0;A<Fs;++A){let E=A/x,M=Math.exp(-E*E/2);p.push(M),A===0?y+=M:A<m&&(y+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",l&&(f.poleAxis.value=l);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let v=this._sizeLods[r],S=3*v*(r>_-Lo?r-_+Lo:0),w=4*(this._cubeSize-v);iu(t,S,w,3*v,2*v),a.setRenderTarget(t),a.render(u,Kh)}};function ev(i){let e=[],t=[],n=[],r=i,s=i-Lo+1+jp.length;for(let o=0;o<s;o++){let l=Math.pow(2,r);t.push(l);let a=1/l;o>i-Lo?a=jp[o-i+Lo-1]:o===0&&(a=0),n.push(a);let c=1/(l-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*d),_=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let w=0;w<d;w++){let A=w%3*2/3-1,E=w>2?0:-1,M=[A,E,0,A+2/3,E,0,A+2/3,E+1,0,A,E,0,A+2/3,E+1,0,A,E+1,0];y.set(M,x*g*w),_.set(f,m*g*w);let b=[w,w,w,w,w,w];v.set(b,p*g*w)}let S=new kt;S.setAttribute("position",new Ft(y,x)),S.setAttribute("uv",new Ft(_,m)),S.setAttribute("faceIndex",new Ft(v,p)),e.push(S),r>Lo&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function tm(i,e,t){let n=new ui(i,e,t);return n.texture.mapping=za,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function iu(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function tv(i,e,t){let n=new Float32Array(Fs),r=new k(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:Fs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:uf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:yr,depthTest:!1,depthWrite:!1})}function nm(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:yr,depthTest:!1,depthWrite:!1})}function im(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yr,depthTest:!1,depthWrite:!1})}function uf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function nv(i){let e=new WeakMap,t=null;function n(l){if(l&&l.isTexture){let a=l.mapping,c=a===Yn||a===xc,h=a===Cs||a===Rs;if(c||h){let u=e.get(l),f=u!==void 0?u.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==f)return t===null&&(t=new su(i)),u=c?t.fromEquirectangular(l,u):t.fromCubemap(l,u),u.texture.pmremVersion=l.pmremVersion,e.set(l,u),u.texture;if(u!==void 0)return u.texture;{let d=l.image;return c&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new su(i)),u=c?t.fromEquirectangular(l):t.fromCubemap(l),u.texture.pmremVersion=l.pmremVersion,e.set(l,u),l.addEventListener("dispose",s),u.texture):null}}}return l}function r(l){let a=0,c=6;for(let h=0;h<c;h++)l[h]!==void 0&&a++;return a===c}function s(l){let a=l.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function iv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&po("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function rv(i,e,t,n){let r={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function l(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function a(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let _=0,v=y.length;_<v;_+=3){let S=y[_+0],w=y[_+1],A=y[_+2];f.push(S,w,w,A,A,S)}}else if(g!==void 0){let y=g.array;x=g.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let S=_+0,w=_+1,A=_+2;f.push(S,w,w,A,A,S)}}else return;let m=new(Wh(f)?_a:va)(f,1);m.version=x;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:l,update:a,getWireframeAttribute:h}}function sv(i,e,t){let n;function r(f){n=f}let s,o;function l(f){s=f.type,o=f.bytesPerElement}function a(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*x[y];t.update(p,n,1)}}this.setMode=r,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ov(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,l){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=l*(s/3);break;case i.LINES:t.lines+=l*(s/2);break;case i.LINE_STRIP:t.lines+=l*(s-1);break;case i.LINE_LOOP:t.lines+=l*s;break;case i.POINTS:t.points+=l*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function av(i,e,t){let n=new WeakMap,r=new Dt;function s(o,l,a){let c=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(l);if(f===void 0||f.count!==u){let M=function(){A.dispose(),n.delete(l),l.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=l.attributes.position.count*_,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*S*4*u),A=new ya(w,v,S,u);A.type=en,A.needsUpdate=!0;let E=_*4;for(let b=0;b<u;b++){let C=m[b],F=p[b],V=y[b],W=v*S*4*b;for(let B=0;B<C.count;B++){let U=B*E;d===!0&&(r.fromBufferAttribute(C,B),w[W+U+0]=r.x,w[W+U+1]=r.y,w[W+U+2]=r.z,w[W+U+3]=0),g===!0&&(r.fromBufferAttribute(F,B),w[W+U+4]=r.x,w[W+U+5]=r.y,w[W+U+6]=r.z,w[W+U+7]=0),x===!0&&(r.fromBufferAttribute(V,B),w[W+U+8]=r.x,w[W+U+9]=r.y,w[W+U+10]=r.z,w[W+U+11]=V.itemSize===4?r.w:1)}}f={count:u,texture:A,size:new $e(v,S)},n.set(l,f),l.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=l.morphTargetsRelative?1:1-d;a.getUniforms().setValue(i,"morphTargetBaseInfluence",g),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function lv(i,e,t,n){let r=new WeakMap;function s(a){let c=n.render.frame,h=a.geometry,u=e.get(a,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),a.isInstancedMesh&&(a.hasEventListener("dispose",l)===!1&&a.addEventListener("dispose",l),r.get(a)!==c&&(t.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,i.ARRAY_BUFFER),r.set(a,c))),a.isSkinnedMesh){let f=a.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function l(a){let c=a.target;c.removeEventListener("dispose",l),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Mm=new un,rm=new Ss(1,1),Sm=new ya,wm=new ql,Tm=new Ma,sm=[],om=[],am=new Float32Array(16),lm=new Float32Array(9),cm=new Float32Array(4);function ko(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=sm[r];if(s===void 0&&(s=new Float32Array(r),sm[r]=s),e!==0){n.toArray(s,0);for(let o=1,l=0;o!==e;++o)l+=t,i[o].toArray(s,l)}return s}function pn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function au(i,e){let t=om[e];t===void 0&&(t=new Int32Array(e),om[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function cv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2fv(this.addr,e),mn(t,e)}}function hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;i.uniform3fv(this.addr,e),mn(t,e)}}function fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4fv(this.addr,e),mn(t,e)}}function dv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;cm.set(n),i.uniformMatrix2fv(this.addr,!1,cm),mn(t,n)}}function pv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;lm.set(n),i.uniformMatrix3fv(this.addr,!1,lm),mn(t,n)}}function mv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;am.set(n),i.uniformMatrix4fv(this.addr,!1,am),mn(t,n)}}function gv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2iv(this.addr,e),mn(t,e)}}function yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3iv(this.addr,e),mn(t,e)}}function vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4iv(this.addr,e),mn(t,e)}}function _v(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2uiv(this.addr,e),mn(t,e)}}function Mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3uiv(this.addr,e),mn(t,e)}}function Sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4uiv(this.addr,e),mn(t,e)}}function wv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(rm.compareFunction=Vh,s=rm):s=Mm,t.setTexture2D(e||s,r)}function Tv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||wm,r)}function Av(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Tm,r)}function Ev(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Sm,r)}function Cv(i){switch(i){case 5126:return cv;case 35664:return uv;case 35665:return hv;case 35666:return fv;case 35674:return dv;case 35675:return pv;case 35676:return mv;case 5124:case 35670:return gv;case 35667:case 35671:return xv;case 35668:case 35672:return yv;case 35669:case 35673:return vv;case 5125:return _v;case 36294:return bv;case 36295:return Mv;case 36296:return Sv;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Ev}}function Rv(i,e){i.uniform1fv(this.addr,e)}function Pv(i,e){let t=ko(e,this.size,2);i.uniform2fv(this.addr,t)}function Iv(i,e){let t=ko(e,this.size,3);i.uniform3fv(this.addr,t)}function Lv(i,e){let t=ko(e,this.size,4);i.uniform4fv(this.addr,t)}function Dv(i,e){let t=ko(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function kv(i,e){let t=ko(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Fv(i,e){let t=ko(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Uv(i,e){i.uniform1iv(this.addr,e)}function Nv(i,e){i.uniform2iv(this.addr,e)}function Ov(i,e){i.uniform3iv(this.addr,e)}function Bv(i,e){i.uniform4iv(this.addr,e)}function zv(i,e){i.uniform1uiv(this.addr,e)}function Vv(i,e){i.uniform2uiv(this.addr,e)}function Hv(i,e){i.uniform3uiv(this.addr,e)}function Gv(i,e){i.uniform4uiv(this.addr,e)}function Wv(i,e,t){let n=this.cache,r=e.length,s=au(t,r);pn(n,s)||(i.uniform1iv(this.addr,s),mn(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Mm,s[o])}function qv(i,e,t){let n=this.cache,r=e.length,s=au(t,r);pn(n,s)||(i.uniform1iv(this.addr,s),mn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||wm,s[o])}function Xv(i,e,t){let n=this.cache,r=e.length,s=au(t,r);pn(n,s)||(i.uniform1iv(this.addr,s),mn(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Tm,s[o])}function Yv(i,e,t){let n=this.cache,r=e.length,s=au(t,r);pn(n,s)||(i.uniform1iv(this.addr,s),mn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Sm,s[o])}function $v(i){switch(i){case 5126:return Rv;case 35664:return Pv;case 35665:return Iv;case 35666:return Lv;case 35674:return Dv;case 35675:return kv;case 35676:return Fv;case 5124:case 35670:return Uv;case 35667:case 35671:return Nv;case 35668:case 35672:return Ov;case 35669:case 35673:return Bv;case 5125:return zv;case 36294:return Vv;case 36295:return Hv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return Yv}}var tf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cv(t.type)}},nf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$v(t.type)}},rf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let l=r[s];l.setValue(e,t[l.id],n)}}},ef=/(\w+)(\])?(\[|\.)?/g;function um(i,e){i.seq.push(e),i.map[e.id]=e}function Kv(i,e,t){let n=i.name,r=n.length;for(ef.lastIndex=0;;){let s=ef.exec(n),o=ef.lastIndex,l=s[1],a=s[2]==="]",c=s[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===r){um(t,c===void 0?new tf(l,i,e):new nf(l,i,e));break}else{let u=t.map[l];u===void 0&&(u=new rf(l),um(t,u)),t=u}}}var Do=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Kv(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let l=t[s],a=n[l.id];a.needsUpdate!==!1&&l.setValue(e,a.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function hm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Qv=37297,Zv=0;function jv(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let l=o+1;n.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return n.join(`
`)}var fm=new yt;function Jv(i){It._getMatrix(fm,It.workingColorSpace,i);let e=`mat3( ${fm.elements.map(t=>t.toFixed(4))} )`;switch(It.getTransfer(i)){case ga:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function dm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let l=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+jv(i.getShaderSource(e),l)}else return s}function e_(i,e){let t=Jv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function t_(i,e){let t;switch(e){case Tp:t="Linear";break;case Ap:t="Reinhard";break;case Ep:t="Cineon";break;case gc:t="ACESFilmic";break;case Rp:t="AgX";break;case Pp:t="Neutral";break;case Cp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ru=new k;function n_(){It.getLuminanceCoefficients(ru);let i=ru.x.toFixed(4),e=ru.y.toFixed(4),t=ru.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function r_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function s_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,l=1;s.type===i.FLOAT_MAT2&&(l=2),s.type===i.FLOAT_MAT3&&(l=3),s.type===i.FLOAT_MAT4&&(l=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:l}}return t}function Ya(i){return i!==""}function pm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var o_=/^[ \t]*#include +<([\w\d./]+)>/gm;function sf(i){return i.replace(o_,l_)}var a_=new Map;function l_(i,e){let t=bt[e];if(t===void 0){let n=a_.get(e);if(n!==void 0)t=bt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return sf(t)}var c_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gm(i){return i.replace(c_,u_)}function u_(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function xm(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function h_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ch?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ac?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===$i&&(e="SHADOWMAP_TYPE_VSM"),e}function f_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Cs:case Rs:e="ENVMAP_TYPE_CUBE";break;case za:e="ENVMAP_TYPE_CUBE_UV";break}return e}function d_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Rs&&(e="ENVMAP_MODE_REFRACTION"),e}function p_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case mc:e="ENVMAP_BLENDING_MULTIPLY";break;case Sp:e="ENVMAP_BLENDING_MIX";break;case wp:e="ENVMAP_BLENDING_ADD";break}return e}function m_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function g_(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,l=t.fragmentShader,a=h_(t),c=f_(t),h=d_(t),u=p_(t),f=m_(t),d=i_(t),g=r_(s),x=r.createProgram(),m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ya).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ya).join(`
`),p.length>0&&(p+=`
`)):(m=[xm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),p=[xm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_r?"#define TONE_MAPPING":"",t.toneMapping!==_r?bt.tonemapping_pars_fragment:"",t.toneMapping!==_r?t_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,e_("linearToOutputTexel",t.outputColorSpace),n_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ya).join(`
`)),o=sf(o),o=pm(o,t),o=mm(o,t),l=sf(l),l=pm(l,t),l=mm(l,t),o=gm(o),l=gm(l),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=y+m+o,v=y+p+l,S=hm(r,r.VERTEX_SHADER,_),w=hm(r,r.FRAGMENT_SHADER,v);r.attachShader(x,S),r.attachShader(x,w),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function A(C){if(i.debug.checkShaderErrors){let F=r.getProgramInfoLog(x)||"",V=r.getShaderInfoLog(S)||"",W=r.getShaderInfoLog(w)||"",B=F.trim(),U=V.trim(),H=W.trim(),O=!0,ie=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,S,w);else{let oe=dm(r,S,"vertex"),me=dm(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+oe+`
`+me)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(U===""||H==="")&&(ie=!1);ie&&(C.diagnostics={runnable:O,programLog:B,vertexShader:{log:U,prefix:m},fragmentShader:{log:H,prefix:p}})}r.deleteShader(S),r.deleteShader(w),E=new Do(r,x),M=s_(r,x)}let E;this.getUniforms=function(){return E===void 0&&A(this),E};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(x,Qv)),b},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=w,this}var x_=0,of=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new af(e),t.set(e,n)),n}},af=class{constructor(e){this.id=x_++,this.code=e,this.usedTimes=0}};function y_(i,e,t,n,r,s,o){let l=new go,a=new of,c=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,b,C,F,V){let W=F.fog,B=V.geometry,U=M.isMeshStandardMaterial?F.environment:null,H=(M.isMeshStandardMaterial?t:e).get(M.envMap||U),O=H&&H.mapping===za?H.image.height:null,ie=g[M.type];M.precision!==null&&(d=r.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let oe=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,me=oe!==void 0?oe.length:0,Q=0;B.morphAttributes.position!==void 0&&(Q=1),B.morphAttributes.normal!==void 0&&(Q=2),B.morphAttributes.color!==void 0&&(Q=3);let De,we,pe,K;if(ie){let at=Ki[ie];De=at.vertexShader,we=at.fragmentShader}else De=M.vertexShader,we=M.fragmentShader,a.update(M),pe=a.getVertexShaderID(M),K=a.getFragmentShaderID(M);let Y=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),be=V.isInstancedMesh===!0,Me=V.isBatchedMesh===!0,re=!!M.map,Pe=!!M.matcap,I=!!H,Fe=!!M.aoMap,ve=!!M.lightMap,Se=!!M.bumpMap,ye=!!M.normalMap,se=!!M.displacementMap,ee=!!M.emissiveMap,le=!!M.metalnessMap,Ee=!!M.roughnessMap,Ie=M.anisotropy>0,L=M.clearcoat>0,T=M.dispersion>0,R=M.iridescence>0,D=M.sheen>0,z=M.transmission>0,N=Ie&&!!M.anisotropyMap,ce=L&&!!M.clearcoatMap,J=L&&!!M.clearcoatNormalMap,fe=L&&!!M.clearcoatRoughnessMap,Re=R&&!!M.iridescenceMap,de=R&&!!M.iridescenceThicknessMap,Te=D&&!!M.sheenColorMap,Xe=D&&!!M.sheenRoughnessMap,Be=!!M.specularMap,Ne=!!M.specularColorMap,Je=!!M.specularIntensityMap,G=z&&!!M.transmissionMap,Ce=z&&!!M.thicknessMap,ke=!!M.gradientMap,Oe=!!M.alphaMap,ge=M.alphaTest>0,xe=!!M.alphaHash,ze=!!M.extensions,Le=_r;M.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Le=i.toneMapping);let Ke={shaderID:ie,shaderType:M.type,shaderName:M.name,vertexShader:De,fragmentShader:we,defines:M.defines,customVertexShaderID:pe,customFragmentShaderID:K,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Me,batchingColor:Me&&V._colorsTexture!==null,instancing:be,instancingColor:be&&V.instanceColor!==null,instancingMorph:be&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Mn,alphaToCoverage:!!M.alphaToCoverage,map:re,matcap:Pe,envMap:I,envMapMode:I&&H.mapping,envMapCubeUVHeight:O,aoMap:Fe,lightMap:ve,bumpMap:Se,normalMap:ye,displacementMap:f&&se,emissiveMap:ee,normalMapObjectSpace:ye&&M.normalMapType===Np,normalMapTangentSpace:ye&&M.normalMapType===tu,metalnessMap:le,roughnessMap:Ee,anisotropy:Ie,anisotropyMap:N,clearcoat:L,clearcoatMap:ce,clearcoatNormalMap:J,clearcoatRoughnessMap:fe,dispersion:T,iridescence:R,iridescenceMap:Re,iridescenceThicknessMap:de,sheen:D,sheenColorMap:Te,sheenRoughnessMap:Xe,specularMap:Be,specularColorMap:Ne,specularIntensityMap:Je,transmission:z,transmissionMap:G,thicknessMap:Ce,gradientMap:ke,opaque:M.transparent===!1&&M.blending===hr&&M.alphaToCoverage===!1,alphaMap:Oe,alphaTest:ge,alphaHash:xe,combine:M.combine,mapUv:re&&x(M.map.channel),aoMapUv:Fe&&x(M.aoMap.channel),lightMapUv:ve&&x(M.lightMap.channel),bumpMapUv:Se&&x(M.bumpMap.channel),normalMapUv:ye&&x(M.normalMap.channel),displacementMapUv:se&&x(M.displacementMap.channel),emissiveMapUv:ee&&x(M.emissiveMap.channel),metalnessMapUv:le&&x(M.metalnessMap.channel),roughnessMapUv:Ee&&x(M.roughnessMap.channel),anisotropyMapUv:N&&x(M.anisotropyMap.channel),clearcoatMapUv:ce&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:J&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:de&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&x(M.sheenRoughnessMap.channel),specularMapUv:Be&&x(M.specularMap.channel),specularColorMapUv:Ne&&x(M.specularColorMap.channel),specularIntensityMapUv:Je&&x(M.specularIntensityMap.channel),transmissionMapUv:G&&x(M.transmissionMap.channel),thicknessMapUv:Ce&&x(M.thicknessMap.channel),alphaMapUv:Oe&&x(M.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ye||Ie),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!B.attributes.uv&&(re||Oe),fog:!!W,useFog:M.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:he,skinning:V.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Q,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:re&&M.map.isVideoTexture===!0&&It.getTransfer(M.map.colorSpace)===zt,decodeVideoTextureEmissive:ee&&M.emissiveMap.isVideoTexture===!0&&It.getTransfer(M.emissiveMap.colorSpace)===zt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===wn,flipSided:M.side===On,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ze&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&M.extensions.multiDraw===!0||Me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ke.vertexUv1s=c.has(1),Ke.vertexUv2s=c.has(2),Ke.vertexUv3s=c.has(3),c.clear(),Ke}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)b.push(C),b.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(y(b,M),_(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function y(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function _(M,b){l.disableAll(),b.supportsVertexTextures&&l.enable(0),b.instancing&&l.enable(1),b.instancingColor&&l.enable(2),b.instancingMorph&&l.enable(3),b.matcap&&l.enable(4),b.envMap&&l.enable(5),b.normalMapObjectSpace&&l.enable(6),b.normalMapTangentSpace&&l.enable(7),b.clearcoat&&l.enable(8),b.iridescence&&l.enable(9),b.alphaTest&&l.enable(10),b.vertexColors&&l.enable(11),b.vertexAlphas&&l.enable(12),b.vertexUv1s&&l.enable(13),b.vertexUv2s&&l.enable(14),b.vertexUv3s&&l.enable(15),b.vertexTangents&&l.enable(16),b.anisotropy&&l.enable(17),b.alphaHash&&l.enable(18),b.batching&&l.enable(19),b.dispersion&&l.enable(20),b.batchingColor&&l.enable(21),b.gradientMap&&l.enable(22),M.push(l.mask),l.disableAll(),b.fog&&l.enable(0),b.useFog&&l.enable(1),b.flatShading&&l.enable(2),b.logarithmicDepthBuffer&&l.enable(3),b.reversedDepthBuffer&&l.enable(4),b.skinning&&l.enable(5),b.morphTargets&&l.enable(6),b.morphNormals&&l.enable(7),b.morphColors&&l.enable(8),b.premultipliedAlpha&&l.enable(9),b.shadowMapEnabled&&l.enable(10),b.doubleSided&&l.enable(11),b.flipSided&&l.enable(12),b.useDepthPacking&&l.enable(13),b.dithering&&l.enable(14),b.transmission&&l.enable(15),b.sheen&&l.enable(16),b.opaque&&l.enable(17),b.pointsUvs&&l.enable(18),b.decodeVideoTexture&&l.enable(19),b.decodeVideoTextureEmissive&&l.enable(20),b.alphaToCoverage&&l.enable(21),M.push(l.mask)}function v(M){let b=g[M.type],C;if(b){let F=Ki[b];C=$p.clone(F.uniforms)}else C=M.uniforms;return C}function S(M,b){let C;for(let F=0,V=h.length;F<V;F++){let W=h[F];if(W.cacheKey===b){C=W,++C.usedTimes;break}}return C===void 0&&(C=new g_(i,b,M,s),h.push(C)),C}function w(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function A(M){a.remove(M)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:S,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:E}}function v_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function r(o,l,a){i.get(o)[l]=a}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function __(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ym(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function vm(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,f,d,g,x,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function l(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||__),n.length>1&&n.sort(f||ym),r.length>1&&r.sort(f||ym)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:a,finish:h,sort:c}}function b_(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new vm,i.set(n,[o])):r>=s.length?(o=new vm,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function M_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new st};break;case"SpotLight":t={position:new k,direction:new k,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function S_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var w_=0;function T_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function A_(i){let e=new M_,t=S_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let r=new k,s=new it,o=new it;function l(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,y=0,_=0,v=0,S=0,w=0,A=0;c.sort(T_);for(let M=0,b=c.length;M<b;M++){let C=c[M],F=C.color,V=C.intensity,W=C.distance,B=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=F.r*V,u+=F.g*V,f+=F.b*V;else if(C.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(C.sh.coefficients[U],V);A++}else if(C.isDirectionalLight){let U=e.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let H=C.shadow,O=t.get(C);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=C.shadow.matrix,y++}n.directional[d]=U,d++}else if(C.isSpotLight){let U=e.get(C);U.position.setFromMatrixPosition(C.matrixWorld),U.color.copy(F).multiplyScalar(V),U.distance=W,U.coneCos=Math.cos(C.angle),U.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),U.decay=C.decay,n.spot[x]=U;let H=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,H.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[x]=H.matrix,C.castShadow){let O=t.get(C);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=B,v++}x++}else if(C.isRectAreaLight){let U=e.get(C);U.color.copy(F).multiplyScalar(V),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=U,m++}else if(C.isPointLight){let U=e.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),U.distance=C.distance,U.decay=C.decay,C.castShadow){let H=C.shadow,O=t.get(C);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,O.shadowCameraNear=H.camera.near,O.shadowCameraFar=H.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=C.shadow.matrix,_++}n.point[g]=U,g++}else if(C.isHemisphereLight){let U=e.get(C);U.skyColor.copy(C.color).multiplyScalar(V),U.groundColor.copy(C.groundColor).multiplyScalar(V),n.hemi[p]=U,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let E=n.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==y||E.numPointShadows!==_||E.numSpotShadows!==v||E.numSpotMaps!==S||E.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+S-w,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,E.directionalLength=d,E.pointLength=g,E.spotLength=x,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=y,E.numPointShadows=_,E.numSpotShadows=v,E.numSpotMaps=S,E.numLightProbes=A,n.version=w_++)}function a(c,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let _=c[p];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),u++}else if(_.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(_.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:l,setupView:a,state:n}}function _m(i){let e=new A_(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function l(){e.setup(t)}function a(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:l,setupLightsView:a,pushLight:s,pushShadow:o}}function E_(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),l;return o===void 0?(l=new _m(i),e.set(r,[l])):s>=o.length?(l=new _m(i),o.push(l)):l=o[s],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var C_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function P_(i,e,t){let n=new fr,r=new $e,s=new $e,o=new Dt,l=new Zl({depthPacking:Up}),a=new jl,c={},h=t.maxTextureSize,u={[Jn]:On,[On]:Jn,[wn]:wn},f=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:C_,fragmentShader:R_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new kt;g.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ft(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ch;let p=this.type;this.render=function(w,A,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),F=i.state;F.setBlending(yr),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let V=p!==$i&&this.type===$i,W=p===$i&&this.type!==$i;for(let B=0,U=w.length;B<U;B++){let H=w[B],O=H.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let ie=O.getFrameExtents();if(r.multiply(ie),s.copy(O.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ie.x),r.x=s.x*ie.x,O.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ie.y),r.y=s.y*ie.y,O.mapSize.y=s.y)),O.map===null||V===!0||W===!0){let me=this.type!==$i?{minFilter:bn,magFilter:bn}:{};O.map!==null&&O.map.dispose(),O.map=new ui(r.x,r.y,me),O.map.texture.name=H.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let oe=O.getViewportCount();for(let me=0;me<oe;me++){let Q=O.getViewport(me);o.set(s.x*Q.x,s.y*Q.y,s.x*Q.z,s.y*Q.w),F.viewport(o),O.updateMatrices(H,me),n=O.getFrustum(),v(A,E,O.camera,H,this.type)}O.isPointLightShadow!==!0&&this.type===$i&&y(O,E),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,b,C)};function y(w,A){let E=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ui(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,E,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,E,d,x,null)}function _(w,A,E,M){let b=null,C=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)b=C;else if(b=E.isPointLight===!0?a:l,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let F=b.uuid,V=A.uuid,W=c[F];W===void 0&&(W={},c[F]=W);let B=W[V];B===void 0&&(B=b.clone(),W[V]=B,A.addEventListener("dispose",S)),b=B}if(b.visible=A.visible,b.wireframe=A.wireframe,M===$i?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,E.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let F=i.properties.get(b);F.light=E}return b}function v(w,A,E,M,b){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===$i)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let V=e.update(w),W=w.material;if(Array.isArray(W)){let B=V.groups;for(let U=0,H=B.length;U<H;U++){let O=B[U],ie=W[O.materialIndex];if(ie&&ie.visible){let oe=_(w,ie,M,b);w.onBeforeShadow(i,w,A,E,V,oe,O),i.renderBufferDirect(E,null,V,oe,w,O),w.onAfterShadow(i,w,A,E,V,oe,O)}}}else if(W.visible){let B=_(w,W,M,b);w.onBeforeShadow(i,w,A,E,V,B,null),i.renderBufferDirect(E,null,V,B,w,null),w.onAfterShadow(i,w,A,E,V,B,null)}}let F=w.children;for(let V=0,W=F.length;V<W;V++)v(F[V],A,E,M,b)}function S(w){w.target.removeEventListener("dispose",S);for(let E in c){let M=c[E],b=w.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var I_={[lc]:cc,[uc]:dc,[hc]:pc,[xs]:fc,[cc]:lc,[dc]:uc,[pc]:hc,[fc]:xs};function L_(i,e){function t(){let G=!1,Ce=new Dt,ke=null,Oe=new Dt(0,0,0,0);return{setMask:function(ge){ke!==ge&&!G&&(i.colorMask(ge,ge,ge,ge),ke=ge)},setLocked:function(ge){G=ge},setClear:function(ge,xe,ze,Le,Ke){Ke===!0&&(ge*=Le,xe*=Le,ze*=Le),Ce.set(ge,xe,ze,Le),Oe.equals(Ce)===!1&&(i.clearColor(ge,xe,ze,Le),Oe.copy(Ce))},reset:function(){G=!1,ke=null,Oe.set(-1,0,0,0)}}}function n(){let G=!1,Ce=!1,ke=null,Oe=null,ge=null;return{setReversed:function(xe){if(Ce!==xe){let ze=e.get("EXT_clip_control");xe?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),Ce=xe;let Le=ge;ge=null,this.setClear(Le)}},getReversed:function(){return Ce},setTest:function(xe){xe?Y(i.DEPTH_TEST):he(i.DEPTH_TEST)},setMask:function(xe){ke!==xe&&!G&&(i.depthMask(xe),ke=xe)},setFunc:function(xe){if(Ce&&(xe=I_[xe]),Oe!==xe){switch(xe){case lc:i.depthFunc(i.NEVER);break;case cc:i.depthFunc(i.ALWAYS);break;case uc:i.depthFunc(i.LESS);break;case xs:i.depthFunc(i.LEQUAL);break;case hc:i.depthFunc(i.EQUAL);break;case fc:i.depthFunc(i.GEQUAL);break;case dc:i.depthFunc(i.GREATER);break;case pc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Oe=xe}},setLocked:function(xe){G=xe},setClear:function(xe){ge!==xe&&(Ce&&(xe=1-xe),i.clearDepth(xe),ge=xe)},reset:function(){G=!1,ke=null,Oe=null,ge=null,Ce=!1}}}function r(){let G=!1,Ce=null,ke=null,Oe=null,ge=null,xe=null,ze=null,Le=null,Ke=null;return{setTest:function(at){G||(at?Y(i.STENCIL_TEST):he(i.STENCIL_TEST))},setMask:function(at){Ce!==at&&!G&&(i.stencilMask(at),Ce=at)},setFunc:function(at,Z,_t){(ke!==at||Oe!==Z||ge!==_t)&&(i.stencilFunc(at,Z,_t),ke=at,Oe=Z,ge=_t)},setOp:function(at,Z,_t){(xe!==at||ze!==Z||Le!==_t)&&(i.stencilOp(at,Z,_t),xe=at,ze=Z,Le=_t)},setLocked:function(at){G=at},setClear:function(at){Ke!==at&&(i.clearStencil(at),Ke=at)},reset:function(){G=!1,Ce=null,ke=null,Oe=null,ge=null,xe=null,ze=null,Le=null,Ke=null}}}let s=new t,o=new n,l=new r,a=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,_=null,v=null,S=null,w=null,A=new st(0,0,0),E=0,M=!1,b=null,C=null,F=null,V=null,W=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,H=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(O)[1]),U=H>=1):O.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),U=H>=2);let ie=null,oe={},me=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),De=new Dt().fromArray(me),we=new Dt().fromArray(Q);function pe(G,Ce,ke,Oe){let ge=new Uint8Array(4),xe=i.createTexture();i.bindTexture(G,xe),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<ke;ze++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(Ce,0,i.RGBA,1,1,Oe,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(Ce+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return xe}let K={};K[i.TEXTURE_2D]=pe(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Y(i.DEPTH_TEST),o.setFunc(xs),Se(!1),ye(Eh),Y(i.CULL_FACE),Fe(yr);function Y(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function he(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function be(G,Ce){return u[G]!==Ce?(i.bindFramebuffer(G,Ce),u[G]=Ce,G===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ce),G===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ce),!0):!1}function Me(G,Ce){let ke=d,Oe=!1;if(G){ke=f.get(Ce),ke===void 0&&(ke=[],f.set(Ce,ke));let ge=G.textures;if(ke.length!==ge.length||ke[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,ze=ge.length;xe<ze;xe++)ke[xe]=i.COLOR_ATTACHMENT0+xe;ke.length=ge.length,Oe=!0}}else ke[0]!==i.BACK&&(ke[0]=i.BACK,Oe=!0);Oe&&i.drawBuffers(ke)}function re(G){return g!==G?(i.useProgram(G),g=G,!0):!1}let Pe={[Fr]:i.FUNC_ADD,[op]:i.FUNC_SUBTRACT,[ap]:i.FUNC_REVERSE_SUBTRACT};Pe[lp]=i.MIN,Pe[cp]=i.MAX;let I={[up]:i.ZERO,[hp]:i.ONE,[fp]:i.SRC_COLOR,[zl]:i.SRC_ALPHA,[yp]:i.SRC_ALPHA_SATURATE,[gp]:i.DST_COLOR,[pp]:i.DST_ALPHA,[dp]:i.ONE_MINUS_SRC_COLOR,[Vl]:i.ONE_MINUS_SRC_ALPHA,[xp]:i.ONE_MINUS_DST_COLOR,[mp]:i.ONE_MINUS_DST_ALPHA,[vp]:i.CONSTANT_COLOR,[_p]:i.ONE_MINUS_CONSTANT_COLOR,[bp]:i.CONSTANT_ALPHA,[Mp]:i.ONE_MINUS_CONSTANT_ALPHA};function Fe(G,Ce,ke,Oe,ge,xe,ze,Le,Ke,at){if(G===yr){x===!0&&(he(i.BLEND),x=!1);return}if(x===!1&&(Y(i.BLEND),x=!0),G!==sp){if(G!==m||at!==M){if((p!==Fr||v!==Fr)&&(i.blendEquation(i.FUNC_ADD),p=Fr,v=Fr),at)switch(G){case hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vr:i.blendFunc(i.ONE,i.ONE);break;case Rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ph:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ph:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}y=null,_=null,S=null,w=null,A.set(0,0,0),E=0,m=G,M=at}return}ge=ge||Ce,xe=xe||ke,ze=ze||Oe,(Ce!==p||ge!==v)&&(i.blendEquationSeparate(Pe[Ce],Pe[ge]),p=Ce,v=ge),(ke!==y||Oe!==_||xe!==S||ze!==w)&&(i.blendFuncSeparate(I[ke],I[Oe],I[xe],I[ze]),y=ke,_=Oe,S=xe,w=ze),(Le.equals(A)===!1||Ke!==E)&&(i.blendColor(Le.r,Le.g,Le.b,Ke),A.copy(Le),E=Ke),m=G,M=!1}function ve(G,Ce){G.side===wn?he(i.CULL_FACE):Y(i.CULL_FACE);let ke=G.side===On;Ce&&(ke=!ke),Se(ke),G.blending===hr&&G.transparent===!1?Fe(yr):Fe(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),s.setMask(G.colorWrite);let Oe=G.stencilWrite;l.setTest(Oe),Oe&&(l.setMask(G.stencilWriteMask),l.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),l.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ee(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):he(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(G){b!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),b=G)}function ye(G){G!==ip?(Y(i.CULL_FACE),G!==C&&(G===Eh?i.cullFace(i.BACK):G===rp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):he(i.CULL_FACE),C=G}function se(G){G!==F&&(U&&i.lineWidth(G),F=G)}function ee(G,Ce,ke){G?(Y(i.POLYGON_OFFSET_FILL),(V!==Ce||W!==ke)&&(i.polygonOffset(Ce,ke),V=Ce,W=ke)):he(i.POLYGON_OFFSET_FILL)}function le(G){G?Y(i.SCISSOR_TEST):he(i.SCISSOR_TEST)}function Ee(G){G===void 0&&(G=i.TEXTURE0+B-1),ie!==G&&(i.activeTexture(G),ie=G)}function Ie(G,Ce,ke){ke===void 0&&(ie===null?ke=i.TEXTURE0+B-1:ke=ie);let Oe=oe[ke];Oe===void 0&&(Oe={type:void 0,texture:void 0},oe[ke]=Oe),(Oe.type!==G||Oe.texture!==Ce)&&(ie!==ke&&(i.activeTexture(ke),ie=ke),i.bindTexture(G,Ce||K[G]),Oe.type=G,Oe.texture=Ce)}function L(){let G=oe[ie];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function R(){try{i.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function D(){try{i.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function z(){try{i.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function N(){try{i.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ce(){try{i.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function J(){try{i.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function fe(){try{i.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Re(){try{i.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function de(){try{i.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Te(G){De.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),De.copy(G))}function Xe(G){we.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),we.copy(G))}function Be(G,Ce){let ke=c.get(Ce);ke===void 0&&(ke=new WeakMap,c.set(Ce,ke));let Oe=ke.get(G);Oe===void 0&&(Oe=i.getUniformBlockIndex(Ce,G.name),ke.set(G,Oe))}function Ne(G,Ce){let Oe=c.get(Ce).get(G);a.get(Ce)!==Oe&&(i.uniformBlockBinding(Ce,Oe,G.__bindingPointIndex),a.set(Ce,Oe))}function Je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ie=null,oe={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,_=null,v=null,S=null,w=null,A=new st(0,0,0),E=0,M=!1,b=null,C=null,F=null,V=null,W=null,De.set(0,0,i.canvas.width,i.canvas.height),we.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),l.reset()}return{buffers:{color:s,depth:o,stencil:l},enable:Y,disable:he,bindFramebuffer:be,drawBuffers:Me,useProgram:re,setBlending:Fe,setMaterial:ve,setFlipSided:Se,setCullFace:ye,setLineWidth:se,setPolygonOffset:ee,setScissorTest:le,activeTexture:Ee,bindTexture:Ie,unbindTexture:L,compressedTexImage2D:T,compressedTexImage3D:R,texImage2D:Re,texImage3D:de,updateUBOMapping:Be,uniformBlockBinding:Ne,texStorage2D:J,texStorage3D:fe,texSubImage2D:D,texSubImage3D:z,compressedTexSubImage2D:N,compressedTexSubImage3D:ce,scissor:Te,viewport:Xe,reset:Je}}function D_(i,e,t,n,r,s,o){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $e,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,T){return d?new OffscreenCanvas(L,T):fo("canvas")}function x(L,T,R){let D=1,z=Ie(L);if((z.width>R||z.height>R)&&(D=R/Math.max(z.width,z.height)),D<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let N=Math.floor(D*z.width),ce=Math.floor(D*z.height);u===void 0&&(u=g(N,ce));let J=T?g(N,ce):u;return J.width=N,J.height=ce,J.getContext("2d").drawImage(L,0,0,N,ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+N+"x"+ce+")."),J}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(L,T,R,D,z=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let N=T;if(T===i.RED&&(R===i.FLOAT&&(N=i.R32F),R===i.HALF_FLOAT&&(N=i.R16F),R===i.UNSIGNED_BYTE&&(N=i.R8)),T===i.RED_INTEGER&&(R===i.UNSIGNED_BYTE&&(N=i.R8UI),R===i.UNSIGNED_SHORT&&(N=i.R16UI),R===i.UNSIGNED_INT&&(N=i.R32UI),R===i.BYTE&&(N=i.R8I),R===i.SHORT&&(N=i.R16I),R===i.INT&&(N=i.R32I)),T===i.RG&&(R===i.FLOAT&&(N=i.RG32F),R===i.HALF_FLOAT&&(N=i.RG16F),R===i.UNSIGNED_BYTE&&(N=i.RG8)),T===i.RG_INTEGER&&(R===i.UNSIGNED_BYTE&&(N=i.RG8UI),R===i.UNSIGNED_SHORT&&(N=i.RG16UI),R===i.UNSIGNED_INT&&(N=i.RG32UI),R===i.BYTE&&(N=i.RG8I),R===i.SHORT&&(N=i.RG16I),R===i.INT&&(N=i.RG32I)),T===i.RGB_INTEGER&&(R===i.UNSIGNED_BYTE&&(N=i.RGB8UI),R===i.UNSIGNED_SHORT&&(N=i.RGB16UI),R===i.UNSIGNED_INT&&(N=i.RGB32UI),R===i.BYTE&&(N=i.RGB8I),R===i.SHORT&&(N=i.RGB16I),R===i.INT&&(N=i.RGB32I)),T===i.RGBA_INTEGER&&(R===i.UNSIGNED_BYTE&&(N=i.RGBA8UI),R===i.UNSIGNED_SHORT&&(N=i.RGBA16UI),R===i.UNSIGNED_INT&&(N=i.RGBA32UI),R===i.BYTE&&(N=i.RGBA8I),R===i.SHORT&&(N=i.RGBA16I),R===i.INT&&(N=i.RGBA32I)),T===i.RGB&&(R===i.UNSIGNED_INT_5_9_9_9_REV&&(N=i.RGB9_E5),R===i.UNSIGNED_INT_10F_11F_11F_REV&&(N=i.R11F_G11F_B10F)),T===i.RGBA){let ce=z?ga:It.getTransfer(D);R===i.FLOAT&&(N=i.RGBA32F),R===i.HALF_FLOAT&&(N=i.RGBA16F),R===i.UNSIGNED_BYTE&&(N=ce===zt?i.SRGB8_ALPHA8:i.RGBA8),R===i.UNSIGNED_SHORT_4_4_4_4&&(N=i.RGBA4),R===i.UNSIGNED_SHORT_5_5_5_1&&(N=i.RGB5_A1)}return(N===i.R16F||N===i.R32F||N===i.RG16F||N===i.RG32F||N===i.RGBA16F||N===i.RGBA32F)&&e.get("EXT_color_buffer_float"),N}function v(L,T){let R;return L?T===null||T===Vr||T===Co?R=i.DEPTH24_STENCIL8:T===en?R=i.DEPTH32F_STENCIL8:T===Eo&&(R=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Vr||T===Co?R=i.DEPTH_COMPONENT24:T===en?R=i.DEPTH_COMPONENT32F:T===Eo&&(R=i.DEPTH_COMPONENT16),R}function S(L,T){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==bn&&L.minFilter!==cn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function w(L){let T=L.target;T.removeEventListener("dispose",w),E(T),T.isVideoTexture&&h.delete(T)}function A(L){let T=L.target;T.removeEventListener("dispose",A),b(T)}function E(L){let T=n.get(L);if(T.__webglInit===void 0)return;let R=L.source,D=f.get(R);if(D){let z=D[T.__cacheKey];z.usedTimes--,z.usedTimes===0&&M(L),Object.keys(D).length===0&&f.delete(R)}n.remove(L)}function M(L){let T=n.get(L);i.deleteTexture(T.__webglTexture);let R=L.source,D=f.get(R);delete D[T.__cacheKey],o.memory.textures--}function b(L){let T=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(T.__webglFramebuffer[D]))for(let z=0;z<T.__webglFramebuffer[D].length;z++)i.deleteFramebuffer(T.__webglFramebuffer[D][z]);else i.deleteFramebuffer(T.__webglFramebuffer[D]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[D])}else{if(Array.isArray(T.__webglFramebuffer))for(let D=0;D<T.__webglFramebuffer.length;D++)i.deleteFramebuffer(T.__webglFramebuffer[D]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let D=0;D<T.__webglColorRenderbuffer.length;D++)T.__webglColorRenderbuffer[D]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[D]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let R=L.textures;for(let D=0,z=R.length;D<z;D++){let N=n.get(R[D]);N.__webglTexture&&(i.deleteTexture(N.__webglTexture),o.memory.textures--),n.remove(R[D])}n.remove(L)}let C=0;function F(){C=0}function V(){let L=C;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),C+=1,L}function W(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function B(L,T){let R=n.get(L);if(L.isVideoTexture&&le(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&R.__version!==L.version){let D=L.image;if(D===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(D.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(R,L,T);return}}else L.isExternalTexture&&(R.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,R.__webglTexture,i.TEXTURE0+T)}function U(L,T){let R=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&R.__version!==L.version){K(R,L,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,R.__webglTexture,i.TEXTURE0+T)}function H(L,T){let R=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&R.__version!==L.version){K(R,L,T);return}t.bindTexture(i.TEXTURE_3D,R.__webglTexture,i.TEXTURE0+T)}function O(L,T){let R=n.get(L);if(L.version>0&&R.__version!==L.version){Y(R,L,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+T)}let ie={[Hi]:i.REPEAT,[zi]:i.CLAMP_TO_EDGE,[Ur]:i.MIRRORED_REPEAT},oe={[bn]:i.NEAREST,[yc]:i.NEAREST_MIPMAP_NEAREST,[Ps]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[Ao]:i.LINEAR_MIPMAP_NEAREST,[Pi]:i.LINEAR_MIPMAP_LINEAR},me={[Op]:i.NEVER,[Wp]:i.ALWAYS,[Bp]:i.LESS,[Vh]:i.LEQUAL,[zp]:i.EQUAL,[Gp]:i.GEQUAL,[Vp]:i.GREATER,[Hp]:i.NOTEQUAL};function Q(L,T){if(T.type===en&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===cn||T.magFilter===Ao||T.magFilter===Ps||T.magFilter===Pi||T.minFilter===cn||T.minFilter===Ao||T.minFilter===Ps||T.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,ie[T.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ie[T.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ie[T.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,oe[T.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,oe[T.minFilter]),T.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,me[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===bn||T.minFilter!==Ps&&T.minFilter!==Pi||T.type===en&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let R=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function De(L,T){let R=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",w));let D=T.source,z=f.get(D);z===void 0&&(z={},f.set(D,z));let N=W(T);if(N!==L.__cacheKey){z[N]===void 0&&(z[N]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,R=!0),z[N].usedTimes++;let ce=z[L.__cacheKey];ce!==void 0&&(z[L.__cacheKey].usedTimes--,ce.usedTimes===0&&M(T)),L.__cacheKey=N,L.__webglTexture=z[N].texture}return R}function we(L,T,R){return Math.floor(Math.floor(L/R)/T)}function pe(L,T,R,D){let N=L.updateRanges;if(N.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,R,D,T.data);else{N.sort((de,Te)=>de.start-Te.start);let ce=0;for(let de=1;de<N.length;de++){let Te=N[ce],Xe=N[de],Be=Te.start+Te.count,Ne=we(Xe.start,T.width,4),Je=we(Te.start,T.width,4);Xe.start<=Be+1&&Ne===Je&&we(Xe.start+Xe.count-1,T.width,4)===Ne?Te.count=Math.max(Te.count,Xe.start+Xe.count-Te.start):(++ce,N[ce]=Xe)}N.length=ce+1;let J=i.getParameter(i.UNPACK_ROW_LENGTH),fe=i.getParameter(i.UNPACK_SKIP_PIXELS),Re=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let de=0,Te=N.length;de<Te;de++){let Xe=N[de],Be=Math.floor(Xe.start/4),Ne=Math.ceil(Xe.count/4),Je=Be%T.width,G=Math.floor(Be/T.width),Ce=Ne,ke=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Je),i.pixelStorei(i.UNPACK_SKIP_ROWS,G),t.texSubImage2D(i.TEXTURE_2D,0,Je,G,Ce,ke,R,D,T.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,J),i.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function K(L,T,R){let D=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(D=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(D=i.TEXTURE_3D);let z=De(L,T),N=T.source;t.bindTexture(D,L.__webglTexture,i.TEXTURE0+R);let ce=n.get(N);if(N.version!==ce.__version||z===!0){t.activeTexture(i.TEXTURE0+R);let J=It.getPrimaries(It.workingColorSpace),fe=T.colorSpace===br?null:It.getPrimaries(T.colorSpace),Re=T.colorSpace===br||J===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let de=x(T.image,!1,r.maxTextureSize);de=Ee(T,de);let Te=s.convert(T.format,T.colorSpace),Xe=s.convert(T.type),Be=_(T.internalFormat,Te,Xe,T.colorSpace,T.isVideoTexture);Q(D,T);let Ne,Je=T.mipmaps,G=T.isVideoTexture!==!0,Ce=ce.__version===void 0||z===!0,ke=N.dataReady,Oe=S(T,de);if(T.isDepthTexture)Be=v(T.format===Ro,T.type),Ce&&(G?t.texStorage2D(i.TEXTURE_2D,1,Be,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,Be,de.width,de.height,0,Te,Xe,null));else if(T.isDataTexture)if(Je.length>0){G&&Ce&&t.texStorage2D(i.TEXTURE_2D,Oe,Be,Je[0].width,Je[0].height);for(let ge=0,xe=Je.length;ge<xe;ge++)Ne=Je[ge],G?ke&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ne.width,Ne.height,Te,Xe,Ne.data):t.texImage2D(i.TEXTURE_2D,ge,Be,Ne.width,Ne.height,0,Te,Xe,Ne.data);T.generateMipmaps=!1}else G?(Ce&&t.texStorage2D(i.TEXTURE_2D,Oe,Be,de.width,de.height),ke&&pe(T,de,Te,Xe)):t.texImage2D(i.TEXTURE_2D,0,Be,de.width,de.height,0,Te,Xe,de.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){G&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,Be,Je[0].width,Je[0].height,de.depth);for(let ge=0,xe=Je.length;ge<xe;ge++)if(Ne=Je[ge],T.format!==jt)if(Te!==null)if(G){if(ke)if(T.layerUpdates.size>0){let ze=$h(Ne.width,Ne.height,T.format,T.type);for(let Le of T.layerUpdates){let Ke=Ne.data.subarray(Le*ze/Ne.data.BYTES_PER_ELEMENT,(Le+1)*ze/Ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,Le,Ne.width,Ne.height,1,Te,Ke)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Ne.width,Ne.height,de.depth,Te,Ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,Be,Ne.width,Ne.height,de.depth,0,Ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?ke&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Ne.width,Ne.height,de.depth,Te,Xe,Ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,Be,Ne.width,Ne.height,de.depth,0,Te,Xe,Ne.data)}else{G&&Ce&&t.texStorage2D(i.TEXTURE_2D,Oe,Be,Je[0].width,Je[0].height);for(let ge=0,xe=Je.length;ge<xe;ge++)Ne=Je[ge],T.format!==jt?Te!==null?G?ke&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,Ne.width,Ne.height,Te,Ne.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,Be,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?ke&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ne.width,Ne.height,Te,Xe,Ne.data):t.texImage2D(i.TEXTURE_2D,ge,Be,Ne.width,Ne.height,0,Te,Xe,Ne.data)}else if(T.isDataArrayTexture)if(G){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,Be,de.width,de.height,de.depth),ke)if(T.layerUpdates.size>0){let ge=$h(de.width,de.height,T.format,T.type);for(let xe of T.layerUpdates){let ze=de.data.subarray(xe*ge/de.data.BYTES_PER_ELEMENT,(xe+1)*ge/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xe,de.width,de.height,1,Te,Xe,ze)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Te,Xe,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Be,de.width,de.height,de.depth,0,Te,Xe,de.data);else if(T.isData3DTexture)G?(Ce&&t.texStorage3D(i.TEXTURE_3D,Oe,Be,de.width,de.height,de.depth),ke&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Te,Xe,de.data)):t.texImage3D(i.TEXTURE_3D,0,Be,de.width,de.height,de.depth,0,Te,Xe,de.data);else if(T.isFramebufferTexture){if(Ce)if(G)t.texStorage2D(i.TEXTURE_2D,Oe,Be,de.width,de.height);else{let ge=de.width,xe=de.height;for(let ze=0;ze<Oe;ze++)t.texImage2D(i.TEXTURE_2D,ze,Be,ge,xe,0,Te,Xe,null),ge>>=1,xe>>=1}}else if(Je.length>0){if(G&&Ce){let ge=Ie(Je[0]);t.texStorage2D(i.TEXTURE_2D,Oe,Be,ge.width,ge.height)}for(let ge=0,xe=Je.length;ge<xe;ge++)Ne=Je[ge],G?ke&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Te,Xe,Ne):t.texImage2D(i.TEXTURE_2D,ge,Be,Te,Xe,Ne);T.generateMipmaps=!1}else if(G){if(Ce){let ge=Ie(de);t.texStorage2D(i.TEXTURE_2D,Oe,Be,ge.width,ge.height)}ke&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,Xe,de)}else t.texImage2D(i.TEXTURE_2D,0,Be,Te,Xe,de);m(T)&&p(D),ce.__version=N.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Y(L,T,R){if(T.image.length!==6)return;let D=De(L,T),z=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+R);let N=n.get(z);if(z.version!==N.__version||D===!0){t.activeTexture(i.TEXTURE0+R);let ce=It.getPrimaries(It.workingColorSpace),J=T.colorSpace===br?null:It.getPrimaries(T.colorSpace),fe=T.colorSpace===br||ce===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let Re=T.isCompressedTexture||T.image[0].isCompressedTexture,de=T.image[0]&&T.image[0].isDataTexture,Te=[];for(let xe=0;xe<6;xe++)!Re&&!de?Te[xe]=x(T.image[xe],!0,r.maxCubemapSize):Te[xe]=de?T.image[xe].image:T.image[xe],Te[xe]=Ee(T,Te[xe]);let Xe=Te[0],Be=s.convert(T.format,T.colorSpace),Ne=s.convert(T.type),Je=_(T.internalFormat,Be,Ne,T.colorSpace),G=T.isVideoTexture!==!0,Ce=N.__version===void 0||D===!0,ke=z.dataReady,Oe=S(T,Xe);Q(i.TEXTURE_CUBE_MAP,T);let ge;if(Re){G&&Ce&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,Je,Xe.width,Xe.height);for(let xe=0;xe<6;xe++){ge=Te[xe].mipmaps;for(let ze=0;ze<ge.length;ze++){let Le=ge[ze];T.format!==jt?Be!==null?G?ke&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ze,0,0,Le.width,Le.height,Be,Le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ze,Je,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ze,0,0,Le.width,Le.height,Be,Ne,Le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ze,Je,Le.width,Le.height,0,Be,Ne,Le.data)}}}else{if(ge=T.mipmaps,G&&Ce){ge.length>0&&Oe++;let xe=Ie(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,Je,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(de){G?ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Te[xe].width,Te[xe].height,Be,Ne,Te[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Je,Te[xe].width,Te[xe].height,0,Be,Ne,Te[xe].data);for(let ze=0;ze<ge.length;ze++){let Ke=ge[ze].image[xe].image;G?ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ze+1,0,0,Ke.width,Ke.height,Be,Ne,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ze+1,Je,Ke.width,Ke.height,0,Be,Ne,Ke.data)}}else{G?ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Be,Ne,Te[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Je,Be,Ne,Te[xe]);for(let ze=0;ze<ge.length;ze++){let Le=ge[ze];G?ke&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ze+1,0,0,Be,Ne,Le.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ze+1,Je,Be,Ne,Le.image[xe])}}}m(T)&&p(i.TEXTURE_CUBE_MAP),N.__version=z.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function he(L,T,R,D,z,N){let ce=s.convert(R.format,R.colorSpace),J=s.convert(R.type),fe=_(R.internalFormat,ce,J,R.colorSpace),Re=n.get(T),de=n.get(R);if(de.__renderTarget=T,!Re.__hasExternalTextures){let Te=Math.max(1,T.width>>N),Xe=Math.max(1,T.height>>N);z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?t.texImage3D(z,N,fe,Te,Xe,T.depth,0,ce,J,null):t.texImage2D(z,N,fe,Te,Xe,0,ce,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),ee(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,D,z,de.__webglTexture,0,se(T)):(z===i.TEXTURE_2D||z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,D,z,de.__webglTexture,N),t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(L,T,R){if(i.bindRenderbuffer(i.RENDERBUFFER,L),T.depthBuffer){let D=T.depthTexture,z=D&&D.isDepthTexture?D.type:null,N=v(T.stencilBuffer,z),ce=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=se(T);ee(T)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,J,N,T.width,T.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,J,N,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,N,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,L)}else{let D=T.textures;for(let z=0;z<D.length;z++){let N=D[z],ce=s.convert(N.format,N.colorSpace),J=s.convert(N.type),fe=_(N.internalFormat,ce,J,N.colorSpace),Re=se(T);R&&ee(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,fe,T.width,T.height):ee(T)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,fe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,fe,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let D=n.get(T.depthTexture);D.__renderTarget=T,(!D.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),B(T.depthTexture,0);let z=D.__webglTexture,N=se(T);if(T.depthTexture.format===ho)ee(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,z,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,z,0);else if(T.depthTexture.format===Ro)ee(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,z,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,z,0);else throw new Error("Unknown depthTexture format")}function re(L){let T=n.get(L),R=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let D=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),D){let z=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,D.removeEventListener("dispose",z)};D.addEventListener("dispose",z),T.__depthDisposeCallback=z}T.__boundDepthTexture=D}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(R)throw new Error("target.depthTexture not supported in Cube render targets");let D=L.texture.mipmaps;D&&D.length>0?Me(T.__webglFramebuffer[0],L):Me(T.__webglFramebuffer,L)}else if(R){T.__webglDepthbuffer=[];for(let D=0;D<6;D++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[D]),T.__webglDepthbuffer[D]===void 0)T.__webglDepthbuffer[D]=i.createRenderbuffer(),be(T.__webglDepthbuffer[D],L,!1);else{let z=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,N=T.__webglDepthbuffer[D];i.bindRenderbuffer(i.RENDERBUFFER,N),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,N)}}else{let D=L.texture.mipmaps;if(D&&D.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),be(T.__webglDepthbuffer,L,!1);else{let z=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,N=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,N),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,N)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(L,T,R){let D=n.get(L);T!==void 0&&he(D.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),R!==void 0&&re(L)}function I(L){let T=L.texture,R=n.get(L),D=n.get(T);L.addEventListener("dispose",A);let z=L.textures,N=L.isWebGLCubeRenderTarget===!0,ce=z.length>1;if(ce||(D.__webglTexture===void 0&&(D.__webglTexture=i.createTexture()),D.__version=T.version,o.memory.textures++),N){R.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps&&T.mipmaps.length>0){R.__webglFramebuffer[J]=[];for(let fe=0;fe<T.mipmaps.length;fe++)R.__webglFramebuffer[J][fe]=i.createFramebuffer()}else R.__webglFramebuffer[J]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){R.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)R.__webglFramebuffer[J]=i.createFramebuffer()}else R.__webglFramebuffer=i.createFramebuffer();if(ce)for(let J=0,fe=z.length;J<fe;J++){let Re=n.get(z[J]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&ee(L)===!1){R.__webglMultisampledFramebuffer=i.createFramebuffer(),R.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let J=0;J<z.length;J++){let fe=z[J];R.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,R.__webglColorRenderbuffer[J]);let Re=s.convert(fe.format,fe.colorSpace),de=s.convert(fe.type),Te=_(fe.internalFormat,Re,de,fe.colorSpace,L.isXRRenderTarget===!0),Xe=se(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,Te,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,R.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(R.__webglDepthRenderbuffer=i.createRenderbuffer(),be(R.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(N){t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture),Q(i.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps&&T.mipmaps.length>0)for(let fe=0;fe<T.mipmaps.length;fe++)he(R.__webglFramebuffer[J][fe],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe);else he(R.__webglFramebuffer[J],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);m(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ce){for(let J=0,fe=z.length;J<fe;J++){let Re=z[J],de=n.get(Re),Te=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Te=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,de.__webglTexture),Q(Te,Re),he(R.__webglFramebuffer,L,Re,i.COLOR_ATTACHMENT0+J,Te,0),m(Re)&&p(Te)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(J=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,D.__webglTexture),Q(J,T),T.mipmaps&&T.mipmaps.length>0)for(let fe=0;fe<T.mipmaps.length;fe++)he(R.__webglFramebuffer[fe],L,T,i.COLOR_ATTACHMENT0,J,fe);else he(R.__webglFramebuffer,L,T,i.COLOR_ATTACHMENT0,J,0);m(T)&&p(J),t.unbindTexture()}L.depthBuffer&&re(L)}function Fe(L){let T=L.textures;for(let R=0,D=T.length;R<D;R++){let z=T[R];if(m(z)){let N=y(L),ce=n.get(z).__webglTexture;t.bindTexture(N,ce),p(N),t.unbindTexture()}}}let ve=[],Se=[];function ye(L){if(L.samples>0){if(ee(L)===!1){let T=L.textures,R=L.width,D=L.height,z=i.COLOR_BUFFER_BIT,N=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(L),J=T.length>1;if(J)for(let Re=0;Re<T.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer);let fe=L.texture.mipmaps;fe&&fe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let Re=0;Re<T.length;Re++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(z|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(z|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[Re]);let de=n.get(T[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,de,0)}i.blitFramebuffer(0,0,R,D,0,0,R,D,z,i.NEAREST),a===!0&&(ve.length=0,Se.length=0,ve.push(i.COLOR_ATTACHMENT0+Re),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ve.push(N),Se.push(N),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Se)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let Re=0;Re<T.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,ce.__webglColorRenderbuffer[Re]);let de=n.get(T[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,de,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&a){let T=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function se(L){return Math.min(r.maxSamples,L.samples)}function ee(L){let T=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function le(L){let T=o.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function Ee(L,T){let R=L.colorSpace,D=L.format,z=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||R!==Mn&&R!==br&&(It.getTransfer(R)===zt?(D!==jt||z!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",R)),T}function Ie(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=F,this.setTexture2D=B,this.setTexture2DArray=U,this.setTexture3D=H,this.setTextureCube=O,this.rebindTextures=Pe,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=he,this.useMultisampledRTT=ee}function k_(i,e){function t(n,r=br){let s,o=It.getTransfer(r);if(n===ei)return i.UNSIGNED_BYTE;if(n===_c)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dh)return i.BYTE;if(n===kh)return i.SHORT;if(n===Eo)return i.UNSIGNED_SHORT;if(n===vc)return i.INT;if(n===Vr)return i.UNSIGNED_INT;if(n===en)return i.FLOAT;if(n===Hr)return i.HALF_FLOAT;if(n===Nh)return i.ALPHA;if(n===Oh)return i.RGB;if(n===jt)return i.RGBA;if(n===ho)return i.DEPTH_COMPONENT;if(n===Ro)return i.DEPTH_STENCIL;if(n===Mc)return i.RED;if(n===Sc)return i.RED_INTEGER;if(n===Bh)return i.RG;if(n===wc)return i.RG_INTEGER;if(n===Tc)return i.RGBA_INTEGER;if(n===Va||n===Ha||n===Ga||n===Wa)if(o===zt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Va)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Va)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ha)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ga)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ac||n===Ec||n===Cc||n===Rc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ac)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ec)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Cc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pc||n===Ic||n===Lc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Pc||n===Ic)return o===zt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Lc)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Dc||n===kc||n===Fc||n===Uc||n===Nc||n===Oc||n===Bc||n===zc||n===Vc||n===Hc||n===Gc||n===Wc||n===qc||n===Xc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Dc)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kc)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fc)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uc)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nc)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oc)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bc)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zc)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vc)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hc)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gc)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wc)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qc)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xc)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yc||n===$c||n===Kc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Yc)return o===zt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$c)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qc||n===Zc||n===jc||n===Jc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Qc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Zc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Co?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var F_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,lf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ra(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fn({vertexShader:F_,fragmentShader:U_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cf=class extends Gi{constructor(e,t){super();let n=this,r=null,s=1,o=null,l="local-floor",a=1,c=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new lf,p={},y=t.getContextAttributes(),_=null,v=null,S=[],w=[],A=new $e,E=null,M=new $t;M.viewport=new Dt;let b=new $t;b.viewport=new Dt;let C=[M,b],F=new rc,V=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let Y=S[K];return Y===void 0&&(Y=new xo,S[K]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(K){let Y=S[K];return Y===void 0&&(Y=new xo,S[K]=Y),Y.getGripSpace()},this.getHand=function(K){let Y=S[K];return Y===void 0&&(Y=new xo,S[K]=Y),Y.getHandSpace()};function B(K){let Y=w.indexOf(K.inputSource);if(Y===-1)return;let he=S[Y];he!==void 0&&(he.update(K.inputSource,K.frame,c||o),he.dispatchEvent({type:K.type,data:K.inputSource}))}function U(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",H);for(let K=0;K<S.length;K++){let Y=w[K];Y!==null&&(w[K]=null,S[K].disconnect(Y))}V=null,W=null,m.reset();for(let K in p)delete p[K];e.setRenderTarget(_),d=null,f=null,u=null,r=null,v=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){l=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",U),r.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,be=null,Me=null;y.depth&&(Me=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=y.stencil?Ro:ho,be=y.stencil?Co:Vr);let re={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(re),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new ui(f.textureWidth,f.textureHeight,{format:jt,type:ei,depthTexture:new Ss(f.textureWidth,f.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let he={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,he),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new ui(d.framebufferWidth,d.framebufferHeight,{format:jt,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await r.requestReferenceSpace(l),pe.setContext(r),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(K){for(let Y=0;Y<K.removed.length;Y++){let he=K.removed[Y],be=w.indexOf(he);be>=0&&(w[be]=null,S[be].disconnect(he))}for(let Y=0;Y<K.added.length;Y++){let he=K.added[Y],be=w.indexOf(he);if(be===-1){for(let re=0;re<S.length;re++)if(re>=w.length){w.push(he),be=re;break}else if(w[re]===null){w[re]=he,be=re;break}if(be===-1)break}let Me=S[be];Me&&Me.connect(he)}}let O=new k,ie=new k;function oe(K,Y,he){O.setFromMatrixPosition(Y.matrixWorld),ie.setFromMatrixPosition(he.matrixWorld);let be=O.distanceTo(ie),Me=Y.projectionMatrix.elements,re=he.projectionMatrix.elements,Pe=Me[14]/(Me[10]-1),I=Me[14]/(Me[10]+1),Fe=(Me[9]+1)/Me[5],ve=(Me[9]-1)/Me[5],Se=(Me[8]-1)/Me[0],ye=(re[8]+1)/re[0],se=Pe*Se,ee=Pe*ye,le=be/(-Se+ye),Ee=le*-Se;if(Y.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ee),K.translateZ(le),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Me[10]===-1)K.projectionMatrix.copy(Y.projectionMatrix),K.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let Ie=Pe+le,L=I+le,T=se-Ee,R=ee+(be-Ee),D=Fe*I/L*Ie,z=ve*I/L*Ie;K.projectionMatrix.makePerspective(T,R,D,z,Ie,L),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function me(K,Y){Y===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(Y.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let Y=K.near,he=K.far;m.texture!==null&&(m.depthNear>0&&(Y=m.depthNear),m.depthFar>0&&(he=m.depthFar)),F.near=b.near=M.near=Y,F.far=b.far=M.far=he,(V!==F.near||W!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),V=F.near,W=F.far),F.layers.mask=K.layers.mask|6,M.layers.mask=F.layers.mask&3,b.layers.mask=F.layers.mask&5;let be=K.parent,Me=F.cameras;me(F,be);for(let re=0;re<Me.length;re++)me(Me[re],be);Me.length===2?oe(F,M,b):F.projectionMatrix.copy(M.projectionMatrix),Q(K,F,be)};function Q(K,Y,he){he===null?K.matrix.copy(Y.matrixWorld):(K.matrix.copy(he.matrixWorld),K.matrix.invert(),K.matrix.multiply(Y.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(Y.projectionMatrix),K.projectionMatrixInverse.copy(Y.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=_s*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return a},this.setFoveation=function(K){a=K,f!==null&&(f.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(K){return p[K]};let De=null;function we(K,Y){if(h=Y.getViewerPose(c||o),g=Y,h!==null){let he=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let be=!1;he.length!==F.cameras.length&&(F.cameras.length=0,be=!0);for(let I=0;I<he.length;I++){let Fe=he[I],ve=null;if(d!==null)ve=d.getViewport(Fe);else{let ye=u.getViewSubImage(f,Fe);ve=ye.viewport,I===0&&(e.setRenderTargetTextures(v,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(v))}let Se=C[I];Se===void 0&&(Se=new $t,Se.layers.enable(I),Se.viewport=new Dt,C[I]=Se),Se.matrix.fromArray(Fe.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(Fe.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(ve.x,ve.y,ve.width,ve.height),I===0&&(F.matrix.copy(Se.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),be===!0&&F.cameras.push(Se)}let Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let I=u.getDepthInformation(he[0]);I&&I.isValid&&I.texture&&m.init(I,r.renderState)}if(Me&&Me.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let I=0;I<he.length;I++){let Fe=he[I].camera;if(Fe){let ve=p[Fe];ve||(ve=new Ra,p[Fe]=ve);let Se=u.getCameraImage(Fe);ve.sourceTexture=Se}}}}for(let he=0;he<S.length;he++){let be=w[he],Me=S[he];be!==null&&Me!==void 0&&Me.update(be,Y,c||o)}De&&De(K,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),g=null}let pe=new bm;pe.setAnimationLoop(we),this.setAnimationLoop=function(K){De=K},this.dispose=function(){}}},Ds=new vt,N_=new it;function O_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,qh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,y,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&l(m,p)):p.isPointsMaterial?a(m,p,y,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===On&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===On&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p),_=y.envMap,v=y.envMapRotation;_&&(m.envMap.value=_,Ds.copy(v),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),m.envMapRotation.value.setFromMatrix4(N_.makeRotationFromEuler(Ds)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function l(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function a(m,p,y,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===On&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function B_(i,e,t,n){let r={},s={},o=[],l=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function a(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function c(y,_){let v=r[y.id];v===void 0&&(g(y),v=h(y),r[y.id]=v,y.addEventListener("dispose",m));let S=_.program;n.updateUBOMapping(y,S);let w=e.render.frame;s[y.id]!==w&&(f(y),s[y.id]=w)}function h(y){let _=u();y.__bindingPointIndex=_;let v=i.createBuffer(),S=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let y=0;y<l;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=r[y.id],v=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,A=v.length;w<A;w++){let E=Array.isArray(v[w])?v[w]:[v[w]];for(let M=0,b=E.length;M<b;M++){let C=E[M];if(d(C,w,M,S)===!0){let F=C.__offset,V=Array.isArray(C.value)?C.value:[C.value],W=0;for(let B=0;B<V.length;B++){let U=V[B],H=x(U);typeof U=="number"||typeof U=="boolean"?(C.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,F+W,C.__data)):U.isMatrix3?(C.__data[0]=U.elements[0],C.__data[1]=U.elements[1],C.__data[2]=U.elements[2],C.__data[3]=0,C.__data[4]=U.elements[3],C.__data[5]=U.elements[4],C.__data[6]=U.elements[5],C.__data[7]=0,C.__data[8]=U.elements[6],C.__data[9]=U.elements[7],C.__data[10]=U.elements[8],C.__data[11]=0):(U.toArray(C.__data,W),W+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,v,S){let w=y.value,A=_+"_"+v;if(S[A]===void 0)return typeof w=="number"||typeof w=="boolean"?S[A]=w:S[A]=w.clone(),!0;{let E=S[A];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return S[A]=w,!0}else if(E.equals(w)===!1)return E.copy(w),!0}return!1}function g(y){let _=y.uniforms,v=0,S=16;for(let A=0,E=_.length;A<E;A++){let M=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,C=M.length;b<C;b++){let F=M[b],V=Array.isArray(F.value)?F.value:[F.value];for(let W=0,B=V.length;W<B;W++){let U=V[W],H=x(U),O=v%S,ie=O%H.boundary,oe=O+ie;v+=ie,oe!==0&&S-oe<H.storage&&(v+=S-oe),F.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=H.storage}}}let w=v%S;return w>0&&(v+=S-w),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function p(){for(let y in r)i.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:a,update:c,dispose:p}}var ou=class{constructor(e={}){let{canvas:t=qp(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_r,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,S=!1;this._outputColorSpace=Mt;let w=0,A=0,E=null,M=-1,b=null,C=new Dt,F=new Dt,V=null,W=new st(0),B=0,U=t.width,H=t.height,O=1,ie=null,oe=null,me=new Dt(0,0,U,H),Q=new Dt(0,0,U,H),De=!1,we=new fr,pe=!1,K=!1,Y=new it,he=new k,be=new Dt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function Pe(){return E===null?O:1}let I=n;function Fe(P,X){return t.getContext(P,X)}try{let P={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",ge,!1),I===null){let X="webgl2";if(I=Fe(X,P),I===null)throw Fe(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ve,Se,ye,se,ee,le,Ee,Ie,L,T,R,D,z,N,ce,J,fe,Re,de,Te,Xe,Be,Ne,Je;function G(){ve=new iv(I),ve.init(),Be=new k_(I,ve),Se=new Qy(I,ve,e,Be),ye=new L_(I,ve),Se.reversedDepthBuffer&&f&&ye.buffers.depth.setReversed(!0),se=new ov(I),ee=new v_,le=new D_(I,ve,ye,ee,Se,Be,se),Ee=new jy(v),Ie=new nv(v),L=new fx(I),Ne=new $y(I,L),T=new rv(I,L,se,Ne),R=new lv(I,T,L,se),de=new av(I,Se,le),J=new Zy(ee),D=new y_(v,Ee,Ie,ve,Se,Ne,J),z=new O_(v,ee),N=new b_,ce=new E_(ve),Re=new Yy(v,Ee,Ie,ye,R,d,a),fe=new P_(v,R,Se),Je=new B_(I,se,Se,ye),Te=new Ky(I,ve,se),Xe=new sv(I,ve,se),se.programs=D.programs,v.capabilities=Se,v.extensions=ve,v.properties=ee,v.renderLists=N,v.shadowMap=fe,v.state=ye,v.info=se}G();let Ce=new cf(v,I);this.xr=Ce,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let P=ve.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ve.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(P){P!==void 0&&(O=P,this.setSize(U,H,!1))},this.getSize=function(P){return P.set(U,H)},this.setSize=function(P,X,ae=!0){if(Ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=P,H=X,t.width=Math.floor(P*O),t.height=Math.floor(X*O),ae===!0&&(t.style.width=P+"px",t.style.height=X+"px"),this.setViewport(0,0,P,X)},this.getDrawingBufferSize=function(P){return P.set(U*O,H*O).floor()},this.setDrawingBufferSize=function(P,X,ae){U=P,H=X,O=ae,t.width=Math.floor(P*ae),t.height=Math.floor(X*ae),this.setViewport(0,0,P,X)},this.getCurrentViewport=function(P){return P.copy(C)},this.getViewport=function(P){return P.copy(me)},this.setViewport=function(P,X,ae,ue){P.isVector4?me.set(P.x,P.y,P.z,P.w):me.set(P,X,ae,ue),ye.viewport(C.copy(me).multiplyScalar(O).round())},this.getScissor=function(P){return P.copy(Q)},this.setScissor=function(P,X,ae,ue){P.isVector4?Q.set(P.x,P.y,P.z,P.w):Q.set(P,X,ae,ue),ye.scissor(F.copy(Q).multiplyScalar(O).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(P){ye.setScissorTest(De=P)},this.setOpaqueSort=function(P){ie=P},this.setTransparentSort=function(P){oe=P},this.getClearColor=function(P){return P.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(P=!0,X=!0,ae=!0){let ue=0;if(P){let $=!1;if(E!==null){let Ue=E.texture.format;$=Ue===Tc||Ue===wc||Ue===Sc}if($){let Ue=E.texture.type,Ge=Ue===ei||Ue===Vr||Ue===Eo||Ue===Co||Ue===_c||Ue===bc,Ye=Re.getClearColor(),qe=Re.getClearAlpha(),ct=Ye.r,ut=Ye.g,tt=Ye.b;Ge?(g[0]=ct,g[1]=ut,g[2]=tt,g[3]=qe,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=ct,x[1]=ut,x[2]=tt,x[3]=qe,I.clearBufferiv(I.COLOR,0,x))}else ue|=I.COLOR_BUFFER_BIT}X&&(ue|=I.DEPTH_BUFFER_BIT),ae&&(ue|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Re.dispose(),N.dispose(),ce.dispose(),ee.dispose(),Ee.dispose(),Ie.dispose(),R.dispose(),Ne.dispose(),Je.dispose(),D.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",_t),Ce.removeEventListener("sessionend",lt),gt.stop()};function ke(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Oe(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let P=se.autoReset,X=fe.enabled,ae=fe.autoUpdate,ue=fe.needsUpdate,$=fe.type;G(),se.autoReset=P,fe.enabled=X,fe.autoUpdate=ae,fe.needsUpdate=ue,fe.type=$}function ge(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function xe(P){let X=P.target;X.removeEventListener("dispose",xe),ze(X)}function ze(P){Le(P),ee.remove(P)}function Le(P){let X=ee.get(P).programs;X!==void 0&&(X.forEach(function(ae){D.releaseProgram(ae)}),P.isShaderMaterial&&D.releaseShaderCache(P))}this.renderBufferDirect=function(P,X,ae,ue,$,Ue){X===null&&(X=Me);let Ge=$.isMesh&&$.matrixWorld.determinant()<0,Ye=Ze(P,X,ae,ue,$);ye.setMaterial(ue,Ge);let qe=ae.index,ct=1;if(ue.wireframe===!0){if(qe=T.getWireframeAttribute(ae),qe===void 0)return;ct=2}let ut=ae.drawRange,tt=ae.attributes.position,At=ut.start*ct,xt=(ut.start+ut.count)*ct;Ue!==null&&(At=Math.max(At,Ue.start*ct),xt=Math.min(xt,(Ue.start+Ue.count)*ct)),qe!==null?(At=Math.max(At,0),xt=Math.min(xt,qe.count)):tt!=null&&(At=Math.max(At,0),xt=Math.min(xt,tt.count));let q=xt-At;if(q<0||q===1/0)return;Ne.setup($,ue,Ye,ae,qe);let ne,te=Te;if(qe!==null&&(ne=L.get(qe),te=Xe,te.setIndex(ne)),$.isMesh)ue.wireframe===!0?(ye.setLineWidth(ue.wireframeLinewidth*Pe()),te.setMode(I.LINES)):te.setMode(I.TRIANGLES);else if($.isLine){let Ae=ue.linewidth;Ae===void 0&&(Ae=1),ye.setLineWidth(Ae*Pe()),$.isLineSegments?te.setMode(I.LINES):$.isLineLoop?te.setMode(I.LINE_LOOP):te.setMode(I.LINE_STRIP)}else $.isPoints?te.setMode(I.POINTS):$.isSprite&&te.setMode(I.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)po("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),te.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(ve.get("WEBGL_multi_draw"))te.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Ae=$._multiDrawStarts,Ve=$._multiDrawCounts,Qe=$._multiDrawCount,tn=qe?L.get(qe).bytesPerElement:1,_i=ee.get(ue).currentProgram.getUniforms();for(let Qn=0;Qn<Qe;Qn++)_i.setValue(I,"_gl_DrawID",Qn),te.render(Ae[Qn]/tn,Ve[Qn])}else if($.isInstancedMesh)te.renderInstances(At,q,$.count);else if(ae.isInstancedBufferGeometry){let Ae=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Ve=Math.min(ae.instanceCount,Ae);te.renderInstances(At,q,Ve)}else te.render(At,q)};function Ke(P,X,ae){P.transparent===!0&&P.side===wn&&P.forceSinglePass===!1?(P.side=On,P.needsUpdate=!0,qt(P,X,ae),P.side=Jn,P.needsUpdate=!0,qt(P,X,ae),P.side=wn):qt(P,X,ae)}this.compile=function(P,X,ae=null){ae===null&&(ae=P),p=ce.get(ae),p.init(X),_.push(p),ae.traverseVisible(function($){$.isLight&&$.layers.test(X.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),P!==ae&&P.traverseVisible(function($){$.isLight&&$.layers.test(X.layers)&&(p.pushLight($),$.castShadow&&p.pushShadow($))}),p.setupLights();let ue=new Set;return P.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Ue=$.material;if(Ue)if(Array.isArray(Ue))for(let Ge=0;Ge<Ue.length;Ge++){let Ye=Ue[Ge];Ke(Ye,ae,$),ue.add(Ye)}else Ke(Ue,ae,$),ue.add(Ue)}),p=_.pop(),ue},this.compileAsync=function(P,X,ae=null){let ue=this.compile(P,X,ae);return new Promise($=>{function Ue(){if(ue.forEach(function(Ge){ee.get(Ge).currentProgram.isReady()&&ue.delete(Ge)}),ue.size===0){$(P);return}setTimeout(Ue,10)}ve.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let at=null;function Z(P){at&&at(P)}function _t(){gt.stop()}function lt(){gt.start()}let gt=new bm;gt.setAnimationLoop(Z),typeof self<"u"&&gt.setContext(self),this.setAnimationLoop=function(P){at=P,Ce.setAnimationLoop(P),P===null?gt.stop():gt.start()},Ce.addEventListener("sessionstart",_t),Ce.addEventListener("sessionend",lt),this.render=function(P,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(X),X=Ce.getCamera()),P.isScene===!0&&P.onBeforeRender(v,P,X,E),p=ce.get(P,_.length),p.init(X),_.push(p),Y.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),we.setFromProjectionMatrix(Y,Ti,X.reversedDepth),K=this.localClippingEnabled,pe=J.init(this.clippingPlanes,K),m=N.get(P,y.length),m.init(),y.push(m),Ce.enabled===!0&&Ce.isPresenting===!0){let Ue=v.xr.getDepthSensingMesh();Ue!==null&&_e(Ue,X,-1/0,v.sortObjects)}_e(P,X,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ie,oe),re=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,re&&Re.addToRenderList(m,P),this.info.render.frame++,pe===!0&&J.beginShadows();let ae=p.state.shadowsArray;fe.render(ae,P,X),pe===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset();let ue=m.opaque,$=m.transmissive;if(p.setupLights(),X.isArrayCamera){let Ue=X.cameras;if($.length>0)for(let Ge=0,Ye=Ue.length;Ge<Ye;Ge++){let qe=Ue[Ge];et(ue,$,P,qe)}re&&Re.render(P);for(let Ge=0,Ye=Ue.length;Ge<Ye;Ge++){let qe=Ue[Ge];We(m,P,qe,qe.viewport)}}else $.length>0&&et(ue,$,P,X),re&&Re.render(P),We(m,P,X);E!==null&&A===0&&(le.updateMultisampleRenderTarget(E),le.updateRenderTargetMipmap(E)),P.isScene===!0&&P.onAfterRender(v,P,X),Ne.resetDefaultState(),M=-1,b=null,_.pop(),_.length>0?(p=_[_.length-1],pe===!0&&J.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function _e(P,X,ae,ue){if(P.visible===!1)return;if(P.layers.test(X.layers)){if(P.isGroup)ae=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(X);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||we.intersectsSprite(P)){ue&&be.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Y);let Ge=R.update(P),Ye=P.material;Ye.visible&&m.push(P,Ge,Ye,ae,be.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||we.intersectsObject(P))){let Ge=R.update(P),Ye=P.material;if(ue&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),be.copy(P.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),be.copy(Ge.boundingSphere.center)),be.applyMatrix4(P.matrixWorld).applyMatrix4(Y)),Array.isArray(Ye)){let qe=Ge.groups;for(let ct=0,ut=qe.length;ct<ut;ct++){let tt=qe[ct],At=Ye[tt.materialIndex];At&&At.visible&&m.push(P,Ge,At,ae,be.z,tt)}}else Ye.visible&&m.push(P,Ge,Ye,ae,be.z,null)}}let Ue=P.children;for(let Ge=0,Ye=Ue.length;Ge<Ye;Ge++)_e(Ue[Ge],X,ae,ue)}function We(P,X,ae,ue){let $=P.opaque,Ue=P.transmissive,Ge=P.transparent;p.setupLightsView(ae),pe===!0&&J.setGlobalState(v.clippingPlanes,ae),ue&&ye.viewport(C.copy(ue)),$.length>0&&pt($,X,ae),Ue.length>0&&pt(Ue,X,ae),Ge.length>0&&pt(Ge,X,ae),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function et(P,X,ae,ue){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ue.id]===void 0&&(p.state.transmissionRenderTarget[ue.id]=new ui(1,1,{generateMipmaps:!0,type:ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float")?Hr:ei,minFilter:Pi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:It.workingColorSpace}));let Ue=p.state.transmissionRenderTarget[ue.id],Ge=ue.viewport||C;Ue.setSize(Ge.z*v.transmissionResolutionScale,Ge.w*v.transmissionResolutionScale);let Ye=v.getRenderTarget(),qe=v.getActiveCubeFace(),ct=v.getActiveMipmapLevel();v.setRenderTarget(Ue),v.getClearColor(W),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),re&&Re.render(ae);let ut=v.toneMapping;v.toneMapping=_r;let tt=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),p.setupLightsView(ue),pe===!0&&J.setGlobalState(v.clippingPlanes,ue),pt(P,ae,ue),le.updateMultisampleRenderTarget(Ue),le.updateRenderTargetMipmap(Ue),ve.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let xt=0,q=X.length;xt<q;xt++){let ne=X[xt],te=ne.object,Ae=ne.geometry,Ve=ne.material,Qe=ne.group;if(Ve.side===wn&&te.layers.test(ue.layers)){let tn=Ve.side;Ve.side=On,Ve.needsUpdate=!0,sn(te,ae,ue,Ae,Ve,Qe),Ve.side=tn,Ve.needsUpdate=!0,At=!0}}At===!0&&(le.updateMultisampleRenderTarget(Ue),le.updateRenderTargetMipmap(Ue))}v.setRenderTarget(Ye,qe,ct),v.setClearColor(W,B),tt!==void 0&&(ue.viewport=tt),v.toneMapping=ut}function pt(P,X,ae){let ue=X.isScene===!0?X.overrideMaterial:null;for(let $=0,Ue=P.length;$<Ue;$++){let Ge=P[$],Ye=Ge.object,qe=Ge.geometry,ct=Ge.group,ut=Ge.material;ut.allowOverride===!0&&ue!==null&&(ut=ue),Ye.layers.test(ae.layers)&&sn(Ye,X,ae,qe,ut,ct)}}function sn(P,X,ae,ue,$,Ue){P.onBeforeRender(v,X,ae,ue,$,Ue),P.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),$.onBeforeRender(v,X,ae,ue,P,Ue),$.transparent===!0&&$.side===wn&&$.forceSinglePass===!1?($.side=On,$.needsUpdate=!0,v.renderBufferDirect(ae,X,ue,$,P,Ue),$.side=Jn,$.needsUpdate=!0,v.renderBufferDirect(ae,X,ue,$,P,Ue),$.side=wn):v.renderBufferDirect(ae,X,ue,$,P,Ue),P.onAfterRender(v,X,ae,ue,$,Ue)}function qt(P,X,ae){X.isScene!==!0&&(X=Me);let ue=ee.get(P),$=p.state.lights,Ue=p.state.shadowsArray,Ge=$.state.version,Ye=D.getParameters(P,$.state,Ue,X,ae),qe=D.getProgramCacheKey(Ye),ct=ue.programs;ue.environment=P.isMeshStandardMaterial?X.environment:null,ue.fog=X.fog,ue.envMap=(P.isMeshStandardMaterial?Ie:Ee).get(P.envMap||ue.environment),ue.envMapRotation=ue.environment!==null&&P.envMap===null?X.environmentRotation:P.envMapRotation,ct===void 0&&(P.addEventListener("dispose",xe),ct=new Map,ue.programs=ct);let ut=ct.get(qe);if(ut!==void 0){if(ue.currentProgram===ut&&ue.lightsStateVersion===Ge)return tr(P,Ye),ut}else Ye.uniforms=D.getUniforms(P),P.onBeforeCompile(Ye,v),ut=D.acquireProgram(Ye,qe),ct.set(qe,ut),ue.uniforms=Ye.uniforms;let tt=ue.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(tt.clippingPlanes=J.uniform),tr(P,Ye),ue.needsLights=vi(P),ue.lightsStateVersion=Ge,ue.needsLights&&(tt.ambientLightColor.value=$.state.ambient,tt.lightProbe.value=$.state.probe,tt.directionalLights.value=$.state.directional,tt.directionalLightShadows.value=$.state.directionalShadow,tt.spotLights.value=$.state.spot,tt.spotLightShadows.value=$.state.spotShadow,tt.rectAreaLights.value=$.state.rectArea,tt.ltc_1.value=$.state.rectAreaLTC1,tt.ltc_2.value=$.state.rectAreaLTC2,tt.pointLights.value=$.state.point,tt.pointLightShadows.value=$.state.pointShadow,tt.hemisphereLights.value=$.state.hemi,tt.directionalShadowMap.value=$.state.directionalShadowMap,tt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,tt.spotShadowMap.value=$.state.spotShadowMap,tt.spotLightMatrix.value=$.state.spotLightMatrix,tt.spotLightMap.value=$.state.spotLightMap,tt.pointShadowMap.value=$.state.pointShadowMap,tt.pointShadowMatrix.value=$.state.pointShadowMatrix),ue.currentProgram=ut,ue.uniformsList=null,ut}function Fn(P){if(P.uniformsList===null){let X=P.currentProgram.getUniforms();P.uniformsList=Do.seqWithValue(X.seq,P.uniforms)}return P.uniformsList}function tr(P,X){let ae=ee.get(P);ae.outputColorSpace=X.outputColorSpace,ae.batching=X.batching,ae.batchingColor=X.batchingColor,ae.instancing=X.instancing,ae.instancingColor=X.instancingColor,ae.instancingMorph=X.instancingMorph,ae.skinning=X.skinning,ae.morphTargets=X.morphTargets,ae.morphNormals=X.morphNormals,ae.morphColors=X.morphColors,ae.morphTargetsCount=X.morphTargetsCount,ae.numClippingPlanes=X.numClippingPlanes,ae.numIntersection=X.numClipIntersection,ae.vertexAlphas=X.vertexAlphas,ae.vertexTangents=X.vertexTangents,ae.toneMapping=X.toneMapping}function Ze(P,X,ae,ue,$){X.isScene!==!0&&(X=Me),le.resetTextureUnits();let Ue=X.fog,Ge=ue.isMeshStandardMaterial?X.environment:null,Ye=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Mn,qe=(ue.isMeshStandardMaterial?Ie:Ee).get(ue.envMap||Ge),ct=ue.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,ut=!!ae.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),tt=!!ae.morphAttributes.position,At=!!ae.morphAttributes.normal,xt=!!ae.morphAttributes.color,q=_r;ue.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(q=v.toneMapping);let ne=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,te=ne!==void 0?ne.length:0,Ae=ee.get(ue),Ve=p.state.lights;if(pe===!0&&(K===!0||P!==b)){let Un=P===b&&ue.id===M;J.setState(ue,P,Un)}let Qe=!1;ue.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==Ve.state.version||Ae.outputColorSpace!==Ye||$.isBatchedMesh&&Ae.batching===!1||!$.isBatchedMesh&&Ae.batching===!0||$.isBatchedMesh&&Ae.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Ae.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Ae.instancing===!1||!$.isInstancedMesh&&Ae.instancing===!0||$.isSkinnedMesh&&Ae.skinning===!1||!$.isSkinnedMesh&&Ae.skinning===!0||$.isInstancedMesh&&Ae.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ae.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ae.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ae.instancingMorph===!1&&$.morphTexture!==null||Ae.envMap!==qe||ue.fog===!0&&Ae.fog!==Ue||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==J.numPlanes||Ae.numIntersection!==J.numIntersection)||Ae.vertexAlphas!==ct||Ae.vertexTangents!==ut||Ae.morphTargets!==tt||Ae.morphNormals!==At||Ae.morphColors!==xt||Ae.toneMapping!==q||Ae.morphTargetsCount!==te)&&(Qe=!0):(Qe=!0,Ae.__version=ue.version);let tn=Ae.currentProgram;Qe===!0&&(tn=qt(ue,X,$));let _i=!1,Qn=!1,ta=!1,Qt=tn.getUniforms(),ai=Ae.uniforms;if(ye.useProgram(tn.program)&&(_i=!0,Qn=!0,ta=!0),ue.id!==M&&(M=ue.id,Qn=!0),_i||b!==P){ye.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Qt.setValue(I,"projectionMatrix",P.projectionMatrix),Qt.setValue(I,"viewMatrix",P.matrixWorldInverse);let Vn=Qt.map.cameraPosition;Vn!==void 0&&Vn.setValue(I,he.setFromMatrixPosition(P.matrixWorld)),Se.logarithmicDepthBuffer&&Qt.setValue(I,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&Qt.setValue(I,"isOrthographic",P.isOrthographicCamera===!0),b!==P&&(b=P,Qn=!0,ta=!0)}if($.isSkinnedMesh){Qt.setOptional(I,$,"bindMatrix"),Qt.setOptional(I,$,"bindMatrixInverse");let Un=$.skeleton;Un&&(Un.boneTexture===null&&Un.computeBoneTexture(),Qt.setValue(I,"boneTexture",Un.boneTexture,le))}$.isBatchedMesh&&(Qt.setOptional(I,$,"batchingTexture"),Qt.setValue(I,"batchingTexture",$._matricesTexture,le),Qt.setOptional(I,$,"batchingIdTexture"),Qt.setValue(I,"batchingIdTexture",$._indirectTexture,le),Qt.setOptional(I,$,"batchingColorTexture"),$._colorsTexture!==null&&Qt.setValue(I,"batchingColorTexture",$._colorsTexture,le));let li=ae.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&de.update($,ae,tn),(Qn||Ae.receiveShadow!==$.receiveShadow)&&(Ae.receiveShadow=$.receiveShadow,Qt.setValue(I,"receiveShadow",$.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(ai.envMap.value=qe,ai.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),ue.isMeshStandardMaterial&&ue.envMap===null&&X.environment!==null&&(ai.envMapIntensity.value=X.environmentIntensity),Qn&&(Qt.setValue(I,"toneMappingExposure",v.toneMappingExposure),Ae.needsLights&&qs(ai,ta),Ue&&ue.fog===!0&&z.refreshFogUniforms(ai,Ue),z.refreshMaterialUniforms(ai,ue,O,H,p.state.transmissionRenderTarget[P.id]),Do.upload(I,Fn(Ae),ai,le)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(Do.upload(I,Fn(Ae),ai,le),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&Qt.setValue(I,"center",$.center),Qt.setValue(I,"modelViewMatrix",$.modelViewMatrix),Qt.setValue(I,"normalMatrix",$.normalMatrix),Qt.setValue(I,"modelMatrix",$.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){let Un=ue.uniformsGroups;for(let Vn=0,Gu=Un.length;Vn<Gu;Vn++){let cs=Un[Vn];Je.update(cs,tn),Je.bind(cs,tn)}}return tn}function qs(P,X){P.ambientLightColor.needsUpdate=X,P.lightProbe.needsUpdate=X,P.directionalLights.needsUpdate=X,P.directionalLightShadows.needsUpdate=X,P.pointLights.needsUpdate=X,P.pointLightShadows.needsUpdate=X,P.spotLights.needsUpdate=X,P.spotLightShadows.needsUpdate=X,P.rectAreaLights.needsUpdate=X,P.hemisphereLights.needsUpdate=X}function vi(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(P,X,ae){let ue=ee.get(P);ue.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ue.__autoAllocateDepthBuffer===!1&&(ue.__useRenderToTexture=!1),ee.get(P.texture).__webglTexture=X,ee.get(P.depthTexture).__webglTexture=ue.__autoAllocateDepthBuffer?void 0:ae,ue.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,X){let ae=ee.get(P);ae.__webglFramebuffer=X,ae.__useDefaultFramebuffer=X===void 0};let nr=I.createFramebuffer();this.setRenderTarget=function(P,X=0,ae=0){E=P,w=X,A=ae;let ue=!0,$=null,Ue=!1,Ge=!1;if(P){let qe=ee.get(P);if(qe.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(I.FRAMEBUFFER,null),ue=!1;else if(qe.__webglFramebuffer===void 0)le.setupRenderTarget(P);else if(qe.__hasExternalTextures)le.rebindTextures(P,ee.get(P.texture).__webglTexture,ee.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let tt=P.depthTexture;if(qe.__boundDepthTexture!==tt){if(tt!==null&&ee.has(tt)&&(P.width!==tt.image.width||P.height!==tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(P)}}let ct=P.texture;(ct.isData3DTexture||ct.isDataArrayTexture||ct.isCompressedArrayTexture)&&(Ge=!0);let ut=ee.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ut[X])?$=ut[X][ae]:$=ut[X],Ue=!0):P.samples>0&&le.useMultisampledRTT(P)===!1?$=ee.get(P).__webglMultisampledFramebuffer:Array.isArray(ut)?$=ut[ae]:$=ut,C.copy(P.viewport),F.copy(P.scissor),V=P.scissorTest}else C.copy(me).multiplyScalar(O).floor(),F.copy(Q).multiplyScalar(O).floor(),V=De;if(ae!==0&&($=nr),ye.bindFramebuffer(I.FRAMEBUFFER,$)&&ue&&ye.drawBuffers(P,$),ye.viewport(C),ye.scissor(F),ye.setScissorTest(V),Ue){let qe=ee.get(P.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+X,qe.__webglTexture,ae)}else if(Ge){let qe=X;for(let ct=0;ct<P.textures.length;ct++){let ut=ee.get(P.textures[ct]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+ct,ut.__webglTexture,ae,qe)}}else if(P!==null&&ae!==0){let qe=ee.get(P.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,qe.__webglTexture,ae)}M=-1},this.readRenderTargetPixels=function(P,X,ae,ue,$,Ue,Ge,Ye=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=ee.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ge!==void 0&&(qe=qe[Ge]),qe){ye.bindFramebuffer(I.FRAMEBUFFER,qe);try{let ct=P.textures[Ye],ut=ct.format,tt=ct.type;if(!Se.textureFormatReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Se.textureTypeReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=P.width-ue&&ae>=0&&ae<=P.height-$&&(P.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ye),I.readPixels(X,ae,ue,$,Be.convert(ut),Be.convert(tt),Ue))}finally{let ct=E!==null?ee.get(E).__webglFramebuffer:null;ye.bindFramebuffer(I.FRAMEBUFFER,ct)}}},this.readRenderTargetPixelsAsync=async function(P,X,ae,ue,$,Ue,Ge,Ye=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=ee.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ge!==void 0&&(qe=qe[Ge]),qe)if(X>=0&&X<=P.width-ue&&ae>=0&&ae<=P.height-$){ye.bindFramebuffer(I.FRAMEBUFFER,qe);let ct=P.textures[Ye],ut=ct.format,tt=ct.type;if(!Se.textureFormatReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let At=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,At),I.bufferData(I.PIXEL_PACK_BUFFER,Ue.byteLength,I.STREAM_READ),P.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Ye),I.readPixels(X,ae,ue,$,Be.convert(ut),Be.convert(tt),0);let xt=E!==null?ee.get(E).__webglFramebuffer:null;ye.bindFramebuffer(I.FRAMEBUFFER,xt);let q=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Xp(I,q,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,At),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Ue),I.deleteBuffer(At),I.deleteSync(q),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,X=null,ae=0){let ue=Math.pow(2,-ae),$=Math.floor(P.image.width*ue),Ue=Math.floor(P.image.height*ue),Ge=X!==null?X.x:0,Ye=X!==null?X.y:0;le.setTexture2D(P,0),I.copyTexSubImage2D(I.TEXTURE_2D,ae,0,0,Ge,Ye,$,Ue),ye.unbindTexture()};let Cr=I.createFramebuffer(),zn=I.createFramebuffer();this.copyTextureToTexture=function(P,X,ae=null,ue=null,$=0,Ue=null){Ue===null&&($!==0?(po("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ue=$,$=0):Ue=0);let Ge,Ye,qe,ct,ut,tt,At,xt,q,ne=P.isCompressedTexture?P.mipmaps[Ue]:P.image;if(ae!==null)Ge=ae.max.x-ae.min.x,Ye=ae.max.y-ae.min.y,qe=ae.isBox3?ae.max.z-ae.min.z:1,ct=ae.min.x,ut=ae.min.y,tt=ae.isBox3?ae.min.z:0;else{let li=Math.pow(2,-$);Ge=Math.floor(ne.width*li),Ye=Math.floor(ne.height*li),P.isDataArrayTexture?qe=ne.depth:P.isData3DTexture?qe=Math.floor(ne.depth*li):qe=1,ct=0,ut=0,tt=0}ue!==null?(At=ue.x,xt=ue.y,q=ue.z):(At=0,xt=0,q=0);let te=Be.convert(X.format),Ae=Be.convert(X.type),Ve;X.isData3DTexture?(le.setTexture3D(X,0),Ve=I.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(le.setTexture2DArray(X,0),Ve=I.TEXTURE_2D_ARRAY):(le.setTexture2D(X,0),Ve=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,X.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,X.unpackAlignment);let Qe=I.getParameter(I.UNPACK_ROW_LENGTH),tn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),_i=I.getParameter(I.UNPACK_SKIP_PIXELS),Qn=I.getParameter(I.UNPACK_SKIP_ROWS),ta=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ne.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ne.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ct),I.pixelStorei(I.UNPACK_SKIP_ROWS,ut),I.pixelStorei(I.UNPACK_SKIP_IMAGES,tt);let Qt=P.isDataArrayTexture||P.isData3DTexture,ai=X.isDataArrayTexture||X.isData3DTexture;if(P.isDepthTexture){let li=ee.get(P),Un=ee.get(X),Vn=ee.get(li.__renderTarget),Gu=ee.get(Un.__renderTarget);ye.bindFramebuffer(I.READ_FRAMEBUFFER,Vn.__webglFramebuffer),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,Gu.__webglFramebuffer);for(let cs=0;cs<qe;cs++)Qt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ee.get(P).__webglTexture,$,tt+cs),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ee.get(X).__webglTexture,Ue,q+cs)),I.blitFramebuffer(ct,ut,Ge,Ye,At,xt,Ge,Ye,I.DEPTH_BUFFER_BIT,I.NEAREST);ye.bindFramebuffer(I.READ_FRAMEBUFFER,null),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if($!==0||P.isRenderTargetTexture||ee.has(P)){let li=ee.get(P),Un=ee.get(X);ye.bindFramebuffer(I.READ_FRAMEBUFFER,Cr),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,zn);for(let Vn=0;Vn<qe;Vn++)Qt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,li.__webglTexture,$,tt+Vn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,li.__webglTexture,$),ai?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Un.__webglTexture,Ue,q+Vn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Un.__webglTexture,Ue),$!==0?I.blitFramebuffer(ct,ut,Ge,Ye,At,xt,Ge,Ye,I.COLOR_BUFFER_BIT,I.NEAREST):ai?I.copyTexSubImage3D(Ve,Ue,At,xt,q+Vn,ct,ut,Ge,Ye):I.copyTexSubImage2D(Ve,Ue,At,xt,ct,ut,Ge,Ye);ye.bindFramebuffer(I.READ_FRAMEBUFFER,null),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ai?P.isDataTexture||P.isData3DTexture?I.texSubImage3D(Ve,Ue,At,xt,q,Ge,Ye,qe,te,Ae,ne.data):X.isCompressedArrayTexture?I.compressedTexSubImage3D(Ve,Ue,At,xt,q,Ge,Ye,qe,te,ne.data):I.texSubImage3D(Ve,Ue,At,xt,q,Ge,Ye,qe,te,Ae,ne):P.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Ue,At,xt,Ge,Ye,te,Ae,ne.data):P.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Ue,At,xt,ne.width,ne.height,te,ne.data):I.texSubImage2D(I.TEXTURE_2D,Ue,At,xt,Ge,Ye,te,Ae,ne);I.pixelStorei(I.UNPACK_ROW_LENGTH,Qe),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,tn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,_i),I.pixelStorei(I.UNPACK_SKIP_ROWS,Qn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ta),Ue===0&&X.generateMipmaps&&I.generateMipmap(Ve),ye.unbindTexture()},this.initRenderTarget=function(P){ee.get(P).__webglFramebuffer===void 0&&le.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?le.setTextureCube(P,0):P.isData3DTexture?le.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?le.setTexture2DArray(P,0):le.setTexture2D(P,0),ye.unbindTexture()},this.resetState=function(){w=0,A=0,E=null,ye.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}};var Tn=(...i)=>new k(...i),$a=new WeakMap;function Am(i,e){$a.has(i)||$a.set(i,e)}function Em(i,e){if($a.has(i))return $a.get(i);i.computeBoundingBox();let t=i.boundingBox,n=t.getSize(Tn()),r=t.getCenter(Tn()),o=e==="oath"?8:e==="spine"||e==="mount"?n.length()>.4?4:2:/^(arm|fore|calf|leg|hoof)/.test(e)?2:1;if(o===1||n.length()<.14)return[{shell:i}];let{position:l}=i.attributes,a=i.index,c=[],h=["position","normal","uv"],u=i.attributes.bindPoint?[...h,"detail","sideUV","bindPoint"]:i.attributes.detail&&i.attributes.sideUV?[...h,"detail","sideUV"]:h,f=Array.from({length:l.count},(x,m)=>{let p=[];for(let y of u){let _=i.attributes[y];for(let v=0;v<_.itemSize;v++)p.push(_.getComponent(m,v))}return p});for(let x=0;x<(a?.count??l.count);x+=3)c.push([0,1,2].map(m=>f[a?a.getX(x+m):x+m]));let d=[];function g(x,m){if(!x.length)return;if(m===0){let E=function(M,b=h){let C=b.reduce((B,U)=>B+i.attributes[U].itemSize,0),F=new kt,V=new Ei(new Float32Array(M),C),W=0;for(let B of b){let U=i.attributes[B].itemSize;F.setAttribute(B,new hi(V,U,W)),W+=U}return F.computeBoundingBox(),F},w=[],A=[];for(let M of x)for(let b=2;b<M.length;b++)(M.cap?A:w).push(...M[0],...M[b-1],...M[b]);w.length&&d.push({shell:E(w,u),cap:A.length?E(A):null});return}let p=(m===3?Tn(.22,1,-.17):m===2?Tn(.92,.37,-.46):n.z>n.y?Tn(.29,-.32,1):Tn(-.38,1,.34)).normalize(),y=r.dot(p)+n.length()*(m===2?.021:-.024),_=w=>p.x*w[0]+p.y*w[1]+p.z*w[2]-y,v=[[],[]],S=[];for(let w of x){let A=w.map(_);if(A.every(b=>b>=0)){v[0].push(w);continue}if(A.every(b=>b<=0)){v[1].push(w);continue}let E=[[],[]],M=[];for(let b=0;b<w.length;b++){let C=w[b],F=(b+1)%w.length,V=w[F];if(A[b]>=0&&E[0].push(C),A[b]<=0&&E[1].push(C),A[b]===0&&M.push(C),A[b]*A[F]<0){let W=A[b]/(A[b]-A[F]),B=C.map((U,H)=>U+(V[H]-U)*W);E[0].push(B),E[1].push(B),M.push(B)}}M.length===2&&S.push(M),E.forEach((b,C)=>{b.cap=w.cap,v[C].push(b)})}if(S.length){let w=Tn();for(let[A,E]of S)w.add(Tn(...A)).add(Tn(...E));w.multiplyScalar(.5/S.length);for(let[A,E]of S)for(let M=0;M<2;M++){let b=p.clone().multiplyScalar(M?1:-1),C=[w,Tn(...A),Tn(...E)].map(F=>[...F.toArray(),...b.toArray(),F.x+F.y*.41,F.z+F.y*.52]);Tn(...A).sub(w).cross(Tn(...E).sub(w)).dot(b)<0&&C.reverse(),C.cap=!0,v[M].push(C)}}v.forEach(w=>g(w,m-1))}return g(c,Math.log2(o)),$a.set(i,d),d}function lu(i){i.traverseVisible(e=>{e.isMesh&&!e.material.transparent&&Em(e.geometry,e.parent.name)})}function Gr(i,e,t,n,r){i.awaken?.(),i.updateWorldMatrix(!0,!0);let s=i.fragmentRandom??Math.random,o=new Map,l=[],a=i.position,c=r||a.clone().setY(.68);i.traverseVisible(h=>{if(!h.isMesh||h.material.transparent)return;let u=h.parent.name;for(let f of Em(h.geometry,u)){let d=["diadem","blade","head"].includes(u),g=d&&o.get(h.parent);g||(g=new St,g.name=u,l.push(g),d&&o.set(h.parent,g));for(let[x,m]of[[f.shell,h.material],[f.cap,e]]){if(!x)continue;let p=new ft(x,m);p.castShadow=p.receiveShadow=!0,p.applyMatrix4(h.matrixWorld),f.contact&&(x===f.shell?p.contact=f.contact:p.interior=!0),g.add(p)}}});for(let h of l){new hn().setFromObject(h).getCenter(h.position);let f=h.position.clone().sub(c),d=f.length(),g=Math.exp(-d*3);for(let S of h.children)S.position.sub(h.position);let x=h.position.clone().sub(a).setY(0),m=Tn(t.z,0,-t.x),p=s()-.5,y=/^(hoof|calf)/.test(h.name);h.delay=r?Math.min(.32,d*.31)+(y?.065:0):d*.09,h.v=x.multiplyScalar(1.24).addScaledVector(t,.26+.69*g).addScaledVector(m,p*.43).addScaledVector(f.normalize(),.36*g),h.v.y=.04+.44*g+p*.14,h.spin=Tn(t.z,0,-t.x).multiplyScalar(1.6+g*4).add(Tn(p*5,s()*3-1.5,s()*4-2)),h.name==="blade"&&h.spin.multiplyScalar(1.35);let _=[],v=Tn();for(let S of h.children){if(S.updateMatrix(),S.interior)continue;if(S.contact){for(let A=0;A<S.contact.length;A+=3)v.fromArray(S.contact,A).applyMatrix4(S.matrix),_.push(v.x,v.y,v.z);continue}let w=S.geometry.attributes.position;for(let A=0;A<w.count;A++)v.fromBufferAttribute(w,A).applyMatrix4(S.matrix),_.push(v.x,v.y,v.z)}h.support=new Float32Array(_),n.add(h)}i.visible=!1}var z_=new it;function Wr(i,e,t){for(let n of t.children){let r=i;if(n.delay>0){if(n.delay-=i,n.delay>=0)continue;r=-n.delay}n.v.y-=r*9.8,n.position.addScaledVector(n.v,r),n.rotation.x+=n.spin.x*r,n.rotation.y+=n.spin.y*r,n.rotation.z+=n.spin.z*r;let s=z_.makeRotationFromQuaternion(n.quaternion).elements,o=n.support,l=0;for(let a=0;a<o.length;a+=3)l=Math.max(l,-(s[1]*o[a]+s[5]*o[a+1]+s[9]*o[a+2]));n.scale.setScalar(1-e),l*=n.scale.x,n.position.y<l&&(n.position.y=l,n.v.y=Math.abs(n.v.y)*.18,n.v.x*=.69,n.v.z*=.69,n.spin.multiplyScalar(.62))}}function cu(i){i.clear()}function Cm({array:i,stride:e,layout:t}){let n=new kt,r=new Ei(i,e);for(let[s,o,l]of t)n.setAttribute(s,new hi(r,o,l));return n.computeBoundingBox(),n.computeBoundingSphere(),n}function Rm(i){let e;try{e=new Worker("oath-worker.js");let t=[];e.onerror=()=>e.terminate(),e.onmessage=({data:{id:n,cuts:r}})=>{Am(t[n],r.map(({shell:s,cap:o,contact:l})=>({shell:Cm(s),cap:o&&Cm(o),contact:l}))),n===t.length-1&&e.terminate()};for(let n of"prbnq")for(let r of i.piece(n,"w").restPose.children){let s=r.geometry,o={};for(let l of["position","normal","uv","detail","sideUV"]){let a=s.attributes[l];a&&(a.isInterleavedBufferAttribute&&(a=a.clone()),o[l]={array:a.array,itemSize:a.itemSize,normalized:a.normalized})}e.postMessage({id:t.push(s)-1,attributes:o,index:s.index?.array})}}catch{e?.terminate()}}function $n(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},l=i[0].morphTargetsRelative,a=new kt,c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}a.setIndex(u)}for(let h in s){let u=Pm(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;a.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;a.morphAttributes=a.morphAttributes||{},a.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=Pm(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;a.morphAttributes[h].push(g)}}return a}function Pm(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),l=new Ft(o,t,n),a=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=a/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let x=h.getComponent(f,g);l.setComponent(f+u,g,x)}}else o.set(h.array,a);a+=h.count*t}return r!==void 0&&(l.gpuType=r),l}function hf(i,e){if(e===zh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Po||e===Xa){let t=i.getIndex();if(t===null){let o=[],l=i.getAttribute("position");if(l!==void 0){for(let a=0;a<l.count;a++)o.push(a);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===Po)for(let o=1;o<=n;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var ti=class extends Yi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new yf(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new bf(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Lf(t)})}load(e,t,n,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=xr.extractUrlBase(e);o=xr.resolveURL(c,this.path)}else o=xr.extractUrlBase(e);this.manager.itemStart(e);let l=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},a=new wo(this.manager);a.setPath(this.path),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(c){try{s.parse(c,o,function(h){t(h),s.manager.itemEnd(e)},l)}catch(h){l(h)}},n,l)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,o={},l={},a=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(a.decode(new Uint8Array(e,0,4))===Fm){try{o[Pt.KHR_BINARY_GLTF]=new Df(e)}catch(u){r&&r(u);return}s=JSON.parse(o[Pt.KHR_BINARY_GLTF].content)}else s=JSON.parse(a.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new zf(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),l[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case Pt.KHR_MATERIALS_UNLIT:o[u]=new gf;break;case Pt.KHR_DRACO_MESH_COMPRESSION:o[u]=new kf(s,this.dracoLoader);break;case Pt.KHR_TEXTURE_TRANSFORM:o[u]=new Ff;break;case Pt.KHR_MESH_QUANTIZATION:o[u]=new Uf;break;default:f.indexOf(u)>=0&&l[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(l),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function V_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},mf=class{constructor(e){this.parser=e,this.name=Pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,a=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new st(16777215);a.color!==void 0&&h.setRGB(a.color[0],a.color[1],a.color[2],Mn);let u=a.range!==void 0?a.range:0;switch(a.type){case"directional":c=new zr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ri(h),c.distance=u;break;case"spot":c=new Oa(h),c.distance=u,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle!==void 0?a.spot.innerConeAngle:0,a.spot.outerConeAngle=a.spot.outerConeAngle!==void 0?a.spot.outerConeAngle:Math.PI/4,c.angle=a.spot.outerConeAngle,c.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+a.type)}return c.position.set(0,0,0),Qi(c,a),a.intensity!==void 0&&(c.intensity=a.intensity),c.name=t.createUniqueName(a.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],l=(s.extensions&&s.extensions[this.name]||{}).light;return l===void 0?null:this._loadLight(l).then(function(a){return n._getNodeRef(t.cache,l,a)})}},gf=class{constructor(){this.name=Pt.KHR_MATERIALS_UNLIT}getMaterialType(){return Kt}extendParams(e,t,n){let r=[];e.color=new st(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Mn),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,Mt))}return Promise.all(r)}},xf=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},yf=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let l=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new $e(l,l)}return Promise.all(s)}},vf=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},_f=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},bf=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new st(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){let l=o.sheenColorFactor;t.sheenColor.setRGB(l[0],l[1],l[2],Mn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Mt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Mf=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Sf=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let l=o.attenuationColor||[1,1,1];return t.attenuationColor=new st().setRGB(l[0],l[1],l[2],Mn),Promise.all(s)}},wf=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Tf=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let l=o.specularColorFactor||[1,1,1];return t.specularColor=new st().setRGB(l[0],l[1],l[2],Mn),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Mt)),Promise.all(s)}},Af=class{constructor(e){this.parser=e,this.name=Pt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},Ef=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:qn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Cf=class{constructor(e){this.parser=e,this.name=Pt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Rf=class{constructor(e){this.parser=e,this.name=Pt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],l=r.images[o.source],a=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(a=c)}return n.loadTextureImage(e,o.source,a)}},Pf=class{constructor(e){this.parser=e,this.name=Pt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],l=r.images[o.source],a=n.textureLoader;if(l.uri){let c=n.options.manager.getHandler(l.uri);c!==null&&(a=c)}return n.loadTextureImage(e,o.source,a)}},If=class{constructor(e){this.name=Pt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(l){let a=r.byteOffset||0,c=r.byteLength||0,h=r.count,u=r.byteStride,f=new Uint8Array(l,a,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,r.mode,r.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,r.mode,r.filter),d})})}else return null}},Lf=class{constructor(e){this.name=Pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==di.TRIANGLES&&c.mode!==di.TRIANGLE_STRIP&&c.mode!==di.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,l=[],a={};for(let c in o)l.push(this.parser.getDependency("accessor",o[c]).then(h=>(a[c]=h,a[c])));return l.length<1?null:(l.push(this.parser.createNodeMesh(e)),Promise.all(l).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let x=new it,m=new k,p=new nt,y=new k(1,1,1),_=new Ci(g.geometry,g.material,f);for(let v=0;v<f;v++)a.TRANSLATION&&m.fromBufferAttribute(a.TRANSLATION,v),a.ROTATION&&p.fromBufferAttribute(a.ROTATION,v),a.SCALE&&y.fromBufferAttribute(a.SCALE,v),_.setMatrixAt(v,x.compose(m,p,y));for(let v in a)if(v==="_COLOR_0"){let S=a[v];_.instanceColor=new Or(S.array,S.itemSize,S.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,a[v]);Vt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),d.push(_)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Fm="glTF",Ka=12,Im={JSON:1313821514,BIN:5130562},Df=class{constructor(e){this.name=Pt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ka),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Fm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Ka,s=new DataView(e,Ka),o=0;for(;o<r;){let l=s.getUint32(o,!0);o+=4;let a=s.getUint32(o,!0);if(o+=4,a===Im.JSON){let c=new Uint8Array(e,Ka+o,l);this.content=n.decode(c)}else if(a===Im.BIN){let c=Ka+o;this.body=e.slice(c,c+l)}o+=l}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},kf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,l={},a={},c={};for(let h in o){let u=Of[h]||h.toLowerCase();l[u]=o[h]}for(let h in e.attributes){let u=Of[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Fo[f.componentType];c[u]=d.name,a[u]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){r.decodeDracoFile(h,function(d){for(let g in d.attributes){let x=d.attributes[g],m=a[g];m!==void 0&&(x.normalized=m)}u(d)},l,c,Mn,f)})})}},Ff=class{constructor(){this.name=Pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Uf=class{constructor(){this.name=Pt.KHR_MESH_QUANTIZATION}},uu=class extends dr{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=l*2,c=l*3,h=r-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,x=g-c,m=-2*d+3*f,p=d-f,y=1-m,_=p-f+u;for(let v=0;v!==l;v++){let S=o[x+v+l],w=o[x+v+a]*h,A=o[g+v+l],E=o[g+v]*h;s[v]=y*S+_*w+m*A+p*E}return s}},H_=new nt,Nf=class extends uu{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return H_.fromArray(s).normalize().toArray(s),s}},di={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Fo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Lm={9728:bn,9729:cn,9984:yc,9985:Ao,9986:Ps,9987:Pi},Dm={33071:zi,33648:Ur,10497:Hi},ff={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Of={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},qr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},G_={CUBICSPLINE:void 0,LINEAR:vs,STEP:ys},df={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function W_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Zt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Jn})),i.DefaultMaterial}function Us(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Qi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function q_(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let o=[],l=[],a=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(r){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;l.push(f)}if(s){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;a.push(f)}}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(a)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),r&&(i.morphAttributes.normal=u),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function X_(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Y_(i){let e,t=i.extensions&&i.extensions[Pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+pf(t.attributes):e=i.indices+":"+pf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+pf(i.targets[n]);return e}function pf(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Bf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function $_(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var K_=new it,zf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new V_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"){let l=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(l)===!0;let a=l.match(/Version\/(\d+)/);r=n&&a?parseInt(a[1],10):-1,s=l.indexOf("Firefox")>-1,o=s?l.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&o<98?this.textureLoader=new dn(this.options.manager):this.textureLoader=new Ba(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new wo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let l={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return Us(s,l,r),Qi(l,r),Promise.all(n._invokeAll(function(a){return a.afterRoot&&a.afterRoot(l)})).then(function(){for(let a of l.scenes)a.updateMatrixWorld();e(l)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let l=0,a=o.length;l<a;l++)e[o[l]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(o,l)=>{let a=this.associations.get(o);a!=null&&this.associations.set(l,a);for(let[c,h]of o.children.entries())s(h,l.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Pt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){n.load(xr.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=ff[r.type],l=Fo[r.componentType],a=r.normalized===!0,c=new l(r.count*o);return Promise.resolve(new Ft(c,o,a))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let l=o[0],a=ff[r.type],c=Fo[r.componentType],h=c.BYTES_PER_ELEMENT,u=h*a,f=r.byteOffset||0,d=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,x,m;if(d&&d!==u){let p=Math.floor(f/d),y="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+p+":"+r.count,_=t.cache.get(y);_||(x=new c(l,p*d,r.count*d/h),_=new Ei(x,d/h),t.cache.add(y,_)),m=new hi(_,a,f%d/h,g)}else l===null?x=new c(r.count*a):x=new c(l,f,r.count*a),m=new Ft(x,a,g);if(r.sparse!==void 0){let p=ff.SCALAR,y=Fo[r.sparse.indices.componentType],_=r.sparse.indices.byteOffset||0,v=r.sparse.values.byteOffset||0,S=new y(o[1],_,r.sparse.count*p),w=new c(o[2],v,r.sparse.count*a);l!==null&&(m=new Ft(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,E=S.length;A<E;A++){let M=S[A];if(m.setX(M,w[A*a]),a>=2&&m.setY(M,w[A*a+1]),a>=3&&m.setZ(M,w[A*a+2]),a>=4&&m.setW(M,w[A*a+3]),a>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],l=this.textureLoader;if(o.uri){let a=n.manager.getHandler(o.uri);a!==null&&(l=a)}return this.loadTextureImage(e,s,l)}loadTextureImage(e,t,n){let r=this,s=this.json,o=s.textures[e],l=s.images[t],a=(l.uri||l.bufferView)+":"+o.sampler;if(this.textureCache[a])return this.textureCache[a];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||l.name||"",h.name===""&&typeof l.uri=="string"&&l.uri.startsWith("data:image/")===!1&&(h.name=l.uri);let f=(s.samplers||{})[o.sampler]||{};return h.magFilter=Lm[f.magFilter]||cn,h.minFilter=Lm[f.minFilter]||Pi,h.wrapS=Dm[f.wrapS]||Hi,h.wrapT=Dm[f.wrapT]||Hi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==bn&&h.minFilter!==cn,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[a]=c,c}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=r.images[e],l=self.URL||self.webkitURL,a=o.uri||"",c=!1;if(o.bufferView!==void 0)a=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return a=l.createObjectURL(f),a});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(a).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new un(x);m.needsUpdate=!0,f(m)}),t.load(xr.resolveURL(u,s.path),g,void 0,d)})}).then(function(u){return c===!0&&l.revokeObjectURL(a),Qi(u,o),u.userData.mimeType=o.mimeType||$_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",a),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Pt.KHR_TEXTURE_TRANSFORM]){let l=n.extensions!==void 0?n.extensions[Pt.KHR_TEXTURE_TRANSFORM]:void 0;if(l){let a=s.associations.get(o);o=s.extensions[Pt.KHR_TEXTURE_TRANSFORM].extendTexture(o,l),s.associations.set(o,a)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let l="PointsMaterial:"+n.uuid,a=this.cache.get(l);a||(a=new bo,In.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,a.sizeAttenuation=!1,this.cache.add(l,a)),n=a}else if(e.isLine){let l="LineBasicMaterial:"+n.uuid,a=this.cache.get(l);a||(a=new _o,In.prototype.copy.call(a,n),a.color.copy(n.color),a.map=n.map,this.cache.add(l,a)),n=a}if(r||s||o){let l="ClonedMaterial:"+n.uuid+":";r&&(l+="derivative-tangents:"),s&&(l+="vertex-colors:"),o&&(l+="flat-shading:");let a=this.cache.get(l);a||(a=n.clone(),s&&(a.vertexColors=!0),o&&(a.flatShading=!0),r&&(a.normalScale&&(a.normalScale.y*=-1),a.clearcoatNormalScale&&(a.clearcoatNormalScale.y*=-1)),this.cache.add(l,a),this.associations.set(a,this.associations.get(n))),n=a}e.material=n}getMaterialType(){return Zt}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],o,l={},a=s.extensions||{},c=[];if(a[Pt.KHR_MATERIALS_UNLIT]){let u=r[Pt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(l,s,t))}else{let u=s.pbrMetallicRoughness||{};if(l.color=new st(1,1,1),l.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;l.color.setRGB(f[0],f[1],f[2],Mn),l.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(l,"map",u.baseColorTexture,Mt)),l.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,l.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(l,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(l,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,l)})))}s.doubleSided===!0&&(l.side=wn);let h=s.alphaMode||df.OPAQUE;if(h===df.BLEND?(l.transparent=!0,l.depthWrite=!1):(l.transparent=!1,h===df.MASK&&(l.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Kt&&(c.push(t.assignTexture(l,"normalMap",s.normalTexture)),l.normalScale=new $e(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;l.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==Kt&&(c.push(t.assignTexture(l,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(l.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Kt){let u=s.emissiveFactor;l.emissive=new st().setRGB(u[0],u[1],u[2],Mn)}return s.emissiveTexture!==void 0&&o!==Kt&&c.push(t.assignTexture(l,"emissiveMap",s.emissiveTexture,Mt)),Promise.all(c).then(function(){let u=new o(l);return s.name&&(u.name=s.name),Qi(u,s),t.associations.set(u,{materials:e}),s.extensions&&Us(r,u,s),u})}createUniqueName(e){let t=Wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(l){return n[Pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(l,t).then(function(a){return km(a,l,t)})}let o=[];for(let l=0,a=e.length;l<a;l++){let c=e[l],h=Y_(c),u=r[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[Pt.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=km(new kt,c,t),r[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,l=[];for(let a=0,c=o.length;a<c;a++){let h=o[a].material===void 0?W_(this.cache):this.getDependency("material",o[a].material);l.push(h)}return l.push(t.loadGeometries(o)),Promise.all(l).then(function(a){let c=a.slice(0,a.length-1),h=a[a.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let x=h[d],m=o[d],p,y=c[d];if(m.mode===di.TRIANGLES||m.mode===di.TRIANGLE_STRIP||m.mode===di.TRIANGLE_FAN||m.mode===void 0)p=s.isSkinnedMesh===!0?new wa(x,y):new ft(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===di.TRIANGLE_STRIP?p.geometry=hf(p.geometry,Xa):m.mode===di.TRIANGLE_FAN&&(p.geometry=hf(p.geometry,Po));else if(m.mode===di.LINES)p=new Aa(x,y);else if(m.mode===di.LINE_STRIP)p=new Ms(x,y);else if(m.mode===di.LINE_LOOP)p=new Ea(x,y);else if(m.mode===di.POINTS)p=new Ca(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&X_(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),Qi(p,s),m.extensions&&Us(r,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return s.extensions&&Us(r,u[0],s),u[0];let f=new St;s.extensions&&Us(r,f,s),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new $t(Ct.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new gr(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Qi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),o=r,l=[],a=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){l.push(u);let f=new it;s!==null&&f.fromArray(s.array,c*16),a.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ta(l,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],l=[],a=[],c=[],h=[];for(let u=0,f=r.channels.length;u<f;u++){let d=r.channels[u],g=r.samplers[d.sampler],x=d.target,m=x.node,p=r.parameters!==void 0?r.parameters[g.input]:g.input,y=r.parameters!==void 0?r.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),l.push(this.getDependency("accessor",p)),a.push(this.getDependency("accessor",y)),c.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(l),Promise.all(a),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],x=u[3],m=u[4],p=[];for(let _=0,v=f.length;_<v;_++){let S=f[_],w=d[_],A=g[_],E=x[_],M=m[_];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let b=n._createAnimationTracks(S,w,A,E,M);if(b)for(let C=0;C<b.length;C++)p.push(b[C])}let y=new Ts(s,void 0,p);return Qi(y,r),y})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(l){if(l.isMesh)for(let a=0,c=r.weights.length;a<c;a++)l.morphTargetInfluences[a]=r.weights[a]}),o})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],l=r.children||[];for(let c=0,h=l.length;c<h;c++)o.push(n.getDependency("node",l[c]));let a=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),a]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,K_)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",l=[],a=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return a&&l.push(a),s.camera!==void 0&&l.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){l.push(c)}),this.nodeCache[e]=Promise.all(l).then(function(c){let h;if(s.isBone===!0?h=new vo:c.length>1?h=new St:c.length===1?h=c[0]:h=new Vt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=o),Qi(h,s),s.extensions&&Us(n,h,s),s.matrix!==void 0){let u=new it;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);if(!r.associations.has(h))r.associations.set(h,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let u=r.associations.get(h);r.associations.set(h,{...u})}return r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new St;n.name&&(s.name=r.createUniqueName(n.name)),Qi(s,n),n.extensions&&Us(t,s,n);let o=n.nodes||[],l=[];for(let a=0,c=o.length;a<c;a++)l.push(r.getDependency("node",o[a]));return Promise.all(l).then(function(a){for(let h=0,u=a.length;h<u;h++)s.add(a[h]);let c=h=>{let u=new Map;for(let[f,d]of r.associations)(f instanceof In||f instanceof un)&&u.set(f,d);return h.traverse(f=>{let d=r.associations.get(f);d!=null&&u.set(f,d)}),u};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){let o=[],l=e.name?e.name:e.uuid,a=[];qr[s.path]===qr.weights?e.traverse(function(f){f.morphTargetInfluences&&a.push(f.name?f.name:f.uuid)}):a.push(l);let c;switch(qr[s.path]){case qr.weights:c=Wi;break;case qr.rotation:c=qi;break;case qr.translation:case qr.scale:c=Xi;break;default:n.itemSize===1?c=Wi:c=Xi;break}let h=r.interpolation!==void 0?G_[r.interpolation]:vs,u=this._getArrayFromAccessor(n);for(let f=0,d=a.length;f<d;f++){let g=new c(a[f]+"."+qr[s.path],t.array,u,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Bf(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof qi?Nf:uu;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Q_(i,e,t){let n=e.attributes,r=new hn;if(n.POSITION!==void 0){let l=t.json.accessors[n.POSITION],a=l.min,c=l.max;if(a!==void 0&&c!==void 0){if(r.set(new k(a[0],a[1],a[2]),new k(c[0],c[1],c[2])),l.normalized){let h=Bf(Fo[l.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let l=new k,a=new k;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(a.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),a.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),a.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=Bf(Fo[f.componentType]);a.multiplyScalar(x)}l.max(a)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(l)}i.boundingBox=r;let o=new Gn;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function km(i,e,t){let n=e.attributes,r=[];function s(o,l){return t.getDependency("accessor",o).then(function(a){i.setAttribute(l,a)})}for(let o in n){let l=Of[o]||o.toLowerCase();l in i.attributes||r.push(s(n[o],l))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(l){i.setIndex(l)});r.push(o)}return It.workingColorSpace!==Mn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${It.workingColorSpace}" not supported.`),Qi(i,e),Q_(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?q_(i,e.targets,t):i})}function Z_(){let t=new Float32Array(131072);for(let r=0;r<128;r++)for(let s=0;s<256;s++){let o=s/256,l=r/128,a=(f,d)=>Math.exp(-(f*f)/(d*d)),c=a(l-.49,.16)*(a(o-.05,.038)+a(o-.54,.022)+a(o-.93,.03)),h=a(l-.7,.18)*(a(o-.35,.066)+a(o-.8,.055)),u=.13+.24*l+.8*a(l-.83,.075);t.set([u+c*5+h*2.5,u+c*2.3+h*3.4,u+c*.7+h*5,1],4*(r*256+s))}let n=new Sn(t,256,128,jt,en);return n.mapping=Yn,n.needsUpdate=!0,n}var j_=Z_(),J_={value:!1};function eb(i,e,t,n,r,s=null,o=!1){let l=new Zt({envMap:j_,envMapIntensity:.73});return l.customProgramCacheKey=()=>(o?"lion2":s?"bastion":"sun")+i,l.onBeforeCompile=a=>{a.uniforms.audit=J_,a.uniforms.inlay={value:s||n},a.uniforms.upper={value:n},a.uniforms.lower={value:r},a.uniforms.art={value:e},a.uniforms.plate={value:t};let c=`varying vec3 localP; varying vec3 info;varying vec2 flank; varying vec2 artwork;
`;a.vertexShader=c+`attribute vec3 detail;attribute vec2 sideUV;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 localP=position;info=detail;flank=sideUV;artwork=uv;`),a.fragmentShader=c+`uniform bool audit; uniform sampler2D art,plate,upper,lower,inlay;
 vec3 cleanPlate(vec3 p){
  float excess=max(0.,p.g-max(p.r,p.b));
  return mix(vec3(p.r,min(p.g,p.r+.008),p.b),vec3(.34,.30,.24),smoothstep(.025,.24,excess));
 }
 float hash2(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float noise2(vec2 p){
 vec2 f=fract(p);f=f*f*(3.-2.*f);p=floor(p);
 return mix(mix(hash2(p),hash2(p+vec2(1.,0.)),f.x),mix(hash2(p+vec2(0.,1.)),hash2(p+1.),f.x),f.y);}
 `+a.fragmentShader.replace("#include <map_fragment>",`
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
 vec3 stone=${i?"nero":"ivory"};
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
 if(kind==1. && pixel.y<153.){
 float g=texture2D(plate,(vec2(302.,284.)+mod(pixel,vec2(47.,42.))*.72)/vec2(1536.,1024.)).r;
 c*=.77+g*.79;
 }
 if(kind==7.){c=gold*(.13+grey*2.);metal=.68;gloss=.36;}
 if(kind==9.)c=vec3(.052,.034,.018);
 if(kind==10.)gloss=.65;
 if(${s?"true":"false"}){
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
   if(${o?"true":"false"} && kind>=14.){
      vec2 stoneUV=vec2(.742,.738)+.218*sin(vec2(3.1,2.4)*q+vec2(.45,-.92));
      vec3 bare=texture2D(inlay,stoneUV).rgb;
      paint=kind==14.?mix(bare,texture2D(inlay,flank).rgb,smoothstep(.03,.97,info.z)):bare;
   }
   if(kind==16.){
      vec3 design=cleanPlate(texture2D(upper,artwork).rgb);
      engraving=smoothstep(.261,.75,info.z);
      paint=mix(paint,design,engraving);
   }
   float ink=dot(paint,vec3(.3,.58,.12));
   float gilt=smoothstep(.43,.70,(paint.r-paint.b)/(.045+paint.r));
   if(${s?"false":"true"} && kind<11.5 && localP.z>.06 && length((pixel-vec2(1.,269.))/vec2(24.,29.))<1.)gilt=1.;
   if(kind==16.)gilt*=engraving;
   float occlusion=smoothstep(.008,.15,ink);
   vec3 whiteStone=paint*vec3(.81,.87,.97);
   vec3 blackStone=vec3(.019,.023,.033)*(.07+1.85*ink)+vec3(.015,.015,.02)*fissure*occlusion;
   vec3 enamel=${i?"blackStone":"whiteStone"};
   c=mix(enamel,paint*vec3(1.19,1.18,1.10),gilt);
   if(${s?"true":"false"}){
     if(kind==13. && (artwork.x<.5 || artwork.y<.46)) {
       float goldness=smoothstep(.25,.55,(paint.r-paint.b)/(.03+paint.r));
       c=mix(enamel,paint*vec3(1.13,1.06,.91),goldness);
       gilt=goldness;
     }
     c*=.91+.09*noise2(q*140.);
   }
   if(${o?"true":"false"}){
     if(kind==15. || (kind==14. && info.z<.05)){
        gilt=0.;
        c=${i?"vec3(.024,.030,.042)*(.47+ink)+vec3(.007,.007,.008)*fissure":"paint*vec3(.68,.75,.85)"};
     }
     if(kind==11.)c=mix(enamel,c,.76);
   }
   relief=.00046*ink+.00019*gilt;
   goldCoverage=gilt;
   metal=.045+.56*gilt;
   gloss=mix(.51,.35,gilt)+.15*(1.-occlusion);
 }
 diffuseColor.rgb=c*(kind>10.5?.94+.12*grain:.89+.18*grain)*info.y;
 `).replace("#include <roughnessmap_fragment>","float roughnessFactor=gloss+.1*(grain-.5);").replace("#include <metalnessmap_fragment>","float metalnessFactor=metal;").replace("#include <normal_fragment_maps>",`
          #include <normal_fragment_maps>
          // Perturb the lit normal using registered micro-relief in view space.
          vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
          vec3 ax=cross(dy,normal),ay=cross(normal,dx);
          float area=dot(dx,ax);
          vec3 grad=sign(area)*(dFdx(relief)*ax+dFdy(relief)*ay);
          normal=normalize(normal-grad/max(abs(area),.0000001));
        `).replace("#include <opaque_fragment>",`outgoingLight*=.25+.75*info.y;
#include <opaque_fragment>`),a.fragmentShader=a.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 if(audit)gl_FragColor=vec4(goldCoverage,1.,0.,1.);`)},l}async function Um(){let[i,e,t]=await Promise.all(["guide","concept","detail"].map(async n=>{let r=await new dn().loadAsync(n+".png");return r.colorSpace=Mt,r.flipY=!1,r.anisotropy=8,r}));return[!1,!0].map(n=>eb(n,i,e,i,e,t,!0))}var nb=["Stone","Enamel","Gold","Shade","Steel","Hide","Mail","Sun","Shaft","Sole","Cloth","Upper","Lower","Atlas","Helmet","Plate","Engraving","Study","Gear"];function ib(){let t=new Float32Array(131072);for(let r=0;r<128;r++)for(let s=0;s<256;s++){let o=s/256,l=r/128,a=(f,d)=>Math.exp(-(f*f)/(d*d)),c=a(l-.49,.16)*(a(o-.05,.038)+a(o-.54,.022)+a(o-.93,.03)),h=a(l-.7,.18)*(a(o-.35,.066)+a(o-.8,.055)),u=.13+.24*l+.8*a(l-.83,.075);t.set([u+c*5+h*2.5,u+c*2.3+h*3.4,u+c*.7+h*5,1],4*(r*256+s))}let n=new Sn(t,256,128,jt,en);return n.mapping=Yn,n.needsUpdate=!0,n}var rb=ib(),Nm,Om,sb={value:!1};function ob(i,e,t,n,r,s=null,o=!1,l=!1){let a=new Zt({envMap:rb,envMapIntensity:.73});return a.customProgramCacheKey=()=>(l?"dawn":o?"lion2":s?"bastion":"sun")+i,a.onBeforeCompile=c=>{c.uniforms.views={value:Nm},c.uniforms.gear={value:Om},c.uniforms.audit=sb,c.uniforms.inlay={value:s||n},c.uniforms.upper={value:n},c.uniforms.lower={value:r},c.uniforms.art={value:e},c.uniforms.plate={value:t};let h=`varying vec3 localP; varying vec3 info;varying vec2 flank; varying vec2 artwork;
`;c.vertexShader=h+`attribute vec3 detail;attribute vec2 sideUV;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 localP=position;info=detail;flank=sideUV;artwork=uv;`),c.fragmentShader=h+`uniform bool audit; uniform sampler2D views,gear; uniform sampler2D art,plate,upper,lower,inlay;
 vec3 cleanPlate(vec3 p){
  float excess=max(0.,p.g-max(p.r,p.b));
  return mix(vec3(p.r,min(p.g,p.r+.008),p.b),vec3(.34,.30,.24),smoothstep(.025,.24,excess));
 }
 float hash2(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float noise2(vec2 p){
 vec2 f=fract(p);f=f*f*(3.-2.*f);p=floor(p);
 return mix(mix(hash2(p),hash2(p+vec2(1.,0.)),f.x),mix(hash2(p+vec2(0.,1.)),hash2(p+1.),f.x),f.y);}
 `+c.fragmentShader.replace("#include <map_fragment>",`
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
 vec3 stone=${i?"nero":"ivory"};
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
 if(${l?"false":"true"} && kind==1. && pixel.y<153.){
 float g=texture2D(plate,(vec2(302.,284.)+mod(pixel,vec2(47.,42.))*.72)/vec2(1536.,1024.)).r;
 c*=.77+g*.79;
 }
 if(kind==7.){c=gold*(.13+grey*2.);metal=.68;gloss=.36;}
 if(kind==9.)c=vec3(.052,.034,.018);
 if(kind==10.)gloss=.65;
 if(${s?"true":"false"}){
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
   if(${o?"true":"false"} && kind>=14.){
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

   float ink=dot(paint,vec3(.3,.58,.12));
   float gilt=smoothstep(.43,.70,(paint.r-paint.b)/(.045+paint.r));
   if(${s||l?"false":"true"} && kind<11.5 && localP.z>.06 && length((pixel-vec2(1.,269.))/vec2(24.,29.))<1.)gilt=1.;
   if(kind==16.)gilt*=engraving;
   float occlusion=smoothstep(.008,.15,ink);
   vec3 whiteStone=paint*vec3(.81,.87,.97);
   vec3 blackStone=vec3(.019,.023,.033)*(.07+1.85*ink)+vec3(.015,.015,.02)*fissure*occlusion;
   vec3 enamel=${i?"blackStone":"whiteStone"};
   c=mix(enamel,paint*vec3(1.19,1.18,1.10),gilt);
   if(${s?"true":"false"}){
     if(kind==13. && (artwork.x<.5 || artwork.y<.46)) {
       float goldness=smoothstep(.25,.55,(paint.r-paint.b)/(.03+paint.r));
       c=mix(enamel,paint*vec3(1.13,1.06,.91),goldness);
       gilt=goldness;
     }
     c*=.91+.09*noise2(q*140.);
   }
   if(${o?"true":"false"}){
     if(kind==15. || (kind==14. && info.z<.05)){
        gilt=0.;
        c=${i?"vec3(.024,.030,.042)*(.47+ink)+vec3(.007,.007,.008)*fissure":"paint*vec3(.68,.75,.85)"};
     }
     if(kind==11.)c=mix(enamel,c,.76);
   }
   if(${l?"true":"false"}){
     if(kind==18.){
        c=paint*vec3(.91,.79,.7);
        gilt=smoothstep(.67,.87,(paint.r-paint.b)/(.035+paint.r))*smoothstep(.21,.43,ink);
     }
     if(kind==11.||kind==12.){
        c+=vec3(.014,.014,.017)*fissure*(1.-gilt);
     }
   }
   relief=.00046*ink+.00019*gilt;
   goldCoverage=gilt;
   metal=.045+.56*gilt;
   gloss=mix(.51,.35,gilt)+.15*(1.-occlusion);
 }
 if(${l?"true":"false"}){
   if(kind==4.){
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
 diffuseColor.rgb=c*(kind>10.5?.94+.12*grain:.89+.18*grain)*info.y;
 `).replace("#include <roughnessmap_fragment>","float roughnessFactor=gloss+.1*(grain-.5);").replace("#include <metalnessmap_fragment>","float metalnessFactor=metal;").replace("#include <normal_fragment_maps>",`
          #include <normal_fragment_maps>
          // Perturb the lit normal using registered micro-relief in view space.
          vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
          vec3 ax=cross(dy,normal),ay=cross(normal,dx);
          float area=dot(dx,ax);
          vec3 grad=sign(area)*(dFdx(relief)*ax+dFdy(relief)*ay);
          normal=normalize(normal-grad/max(abs(area),.0000001));
        `).replace("#include <opaque_fragment>",`outgoingLight*=.25+.75*info.y;
#include <opaque_fragment>`),c.fragmentShader=c.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 if(audit)gl_FragColor=vec4(goldCoverage,1.,0.,1.);`)},a}function ab(i,e){Nm=i,Om=e}async function hu(i,e){let{scene:t,animations:n}=await new ti().loadAsync(i+".glb"),r=[];t.traverse(s=>{s.isSkinnedMesh&&r.push(s)});for(let s of new Set(r.map(o=>o.skeleton))){let o=r.filter(a=>a.skeleton===s),l=o[0];l.geometry=$n(o.map(a=>{let c=a.geometry,h=c.attributes.color,u=nb.indexOf(a.material.name);if(u<0)throw Error(a.material.name);let f=new Float32Array(h.count*3);for(let d=0;d<h.count;d++)f.set([u,h.getX(d),h.getY(d)],3*d);return c.setAttribute("detail",new Ft(f,3)),c.setAttribute("sideUV",c.attributes.uv1||c.attributes.uv),c.deleteAttribute("uv1"),c.deleteAttribute("color"),c})),o.slice(1).forEach(a=>a.removeFromParent()),l.castShadow=l.receiveShadow=!0,l.frustumCulled=!1}return t.traverse(s=>{s.isSkinnedMesh&&(s.material=e)}),{model:t,clip:n[0]}}async function Bm(){let[i,e,t,n]=await Promise.all(["horse","rider","armor","equipment"].map(async r=>{let s=await new dn().loadAsync(r+".png");return s.colorSpace=Mt,s.flipY=!1,s.anisotropy=8,s}));return ab(t,n),[!1,!0].map(r=>ob(r,i,e,i,e,null,!1,!0))}var zm=["Stone","Enamel","Gold","Shade","Steel","Hide","Mail","Sun","Shaft","Sole","Cloth","Upper","Lower","Atlas","Helmet","Plate","Engraving","Study","Gear","PortraitStone","HandStone","Likeness","Drapery","Chased","Repousse","Orphrey"];async function Vm(i){let{scene:e}=await new ti().loadAsync(i+".glb");e.updateMatrixWorld(!0);let t=[];return e.traverse(n=>{if(!n.isMesh)return;let r=n.geometry.applyMatrix4(n.matrixWorld),s=r.attributes.color,o=zm.indexOf(n.material.name);if(o<0)throw Error(n.material.name);let l=r.attributes.uv1||r.attributes.uv,a=new Float32Array(3*s.count);for(let c=0;c<s.count;c++)a[3*c]=o,a[3*c+1]=s.getX(c),a[3*c+2]=s.getY(c);r.deleteAttribute("color"),r.deleteAttribute("uv1"),r.setAttribute("sideUV",l),r.setAttribute("detail",new Ft(a,3)),t.push(r)}),$n(t)}function cb(){let t=new Float32Array(131072);for(let r=0;r<128;r++)for(let s=0;s<256;s++){let o=s/256,l=r/128,a=(f,d)=>Math.exp(-(f*f)/(d*d)),c=a(l-.49,.16)*(a(o-.05,.038)+a(o-.54,.022)+a(o-.93,.03)),h=a(l-.7,.18)*(a(o-.35,.066)+a(o-.8,.055)),u=.13+.24*l+.8*a(l-.83,.075);t.set([u+c*5+h*2.5,u+c*2.3+h*3.4,u+c*.7+h*5,1],4*(r*256+s))}let n=new Sn(t,256,128,jt,en);return n.mapping=Yn,n.needsUpdate=!0,n}var ub=cb(),Hm,Gm,Wm,qm,hb={value:!1};function Vf(i,e,t,n,r,s=null,o=!1,l=!1,a=!1){let c=a&&e!==n,h=new Zt({envMap:ub,envMapIntensity:.73});return h.customProgramCacheKey=()=>(a?c?"solstice":"prelate":l?"dawn":o?"lion2":s?"bastion":"sun")+i,h.onBeforeCompile=u=>{u.uniforms.hands={value:Wm},u.uniforms.views={value:Hm},u.uniforms.gear={value:Gm},u.uniforms.audit=hb,u.uniforms.inlay={value:c?qm:s||n},u.uniforms.upper={value:n},u.uniforms.lower={value:r},u.uniforms.art={value:e},u.uniforms.plate={value:t};let f=`varying vec3 localP; varying vec3 info;varying vec2 flank; varying vec2 artwork;
`;u.vertexShader=f+`attribute vec3 detail;attribute vec2 sideUV;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 localP=position;info=detail;flank=sideUV;artwork=uv;`),u.fragmentShader=f+`uniform bool audit; uniform sampler2D views,gear,hands; uniform sampler2D art,plate,upper,lower,inlay;
 vec3 cleanPlate(vec3 p){
  float excess=max(0.,p.g-max(p.r,p.b));
  return mix(vec3(p.r,min(p.g,p.r+.008),p.b),vec3(.34,.30,.24),smoothstep(.025,.24,excess));
 }
 float hash2(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float noise2(vec2 p){
 vec2 f=fract(p);f=f*f*(3.-2.*f);p=floor(p);
 return mix(mix(hash2(p),hash2(p+vec2(1.,0.)),f.x),mix(hash2(p+vec2(0.,1.)),hash2(p+1.),f.x),f.y);}
 `+u.fragmentShader.replace("#include <map_fragment>",`
 float kind=floor(info.x+.5);
 vec2 q=localP.xy+localP.z*vec2(.78,-.46);
 vec3 src=texture2D(art,artwork).rgb;
 if(src.g>max(src.r,src.b)*1.13+.022)src=vec3(.63,.59,.52);
 float n=noise2(q*14.)+.41*noise2(q*37.)+.22*noise2(q*82.)+.10*noise2(q*182.)+.04*noise2(q*540.);
 float vein=abs(sin(37.*q.x+24.*q.y+6.*n));
 float fissure=.59*exp(-vein*39.)+.24*exp(-vein*8.);
 float grain=noise2(q*1700.);
 if(${c?"true":"false"} && kind==1.)fissure*=.43;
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
 vec3 stone=${i?"nero":"ivory"};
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
 if(${l?"false":"true"} && kind==1. && pixel.y<153.){
 float g=texture2D(plate,(vec2(302.,284.)+mod(pixel,vec2(47.,42.))*.72)/vec2(1536.,1024.)).r;
 c*=.77+g*.79;
 }
 if(kind==7.){c=gold*(.13+grey*2.);metal=.68;gloss=.36;}
 if(kind==9.)c=vec3(.052,.034,.018);
 if(kind==10.)gloss=.65;
 if(${s?"true":"false"}){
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
   if(${o?"true":"false"} && kind>=14.){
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

   if(kind==19.)paint=mix(texture2D(upper,artwork).rgb,texture2D(upper,flank).rgb,smoothstep(.04,.96,info.z));
   if(kind==20.)paint=mix(texture2D(hands,artwork).rgb,vec3(.58,.51,.45),smoothstep(.05,.98,info.z));
   if(kind==21.)paint=mix(texture2D(lower,artwork).rgb,texture2D(lower,flank).rgb,smoothstep(.04,.96,info.z));
   if(kind==22.)paint=mix(texture2D(upper,artwork).rgb,texture2D(art,flank).rgb,smoothstep(.03,.95,info.z));
   if(kind==23.)paint=mix(texture2D(plate,artwork).rgb,vec3(.65,.59,.51),info.z);
   if(kind==24.)paint=mix(texture2D(plate,artwork).rgb,vec3(.72,.39,.09),info.z);
   if(kind==25.)paint=texture2D(inlay,artwork).rgb;
   float ink=dot(paint,vec3(.3,.58,.12));
   float gilt=smoothstep(.43,.70,(paint.r-paint.b)/(.045+paint.r));
   if(${s||l?"false":"true"} && kind<11.5 && localP.z>.06 && length((pixel-vec2(1.,269.))/vec2(24.,29.))<1.)gilt=1.;
   if(kind==16.)gilt*=engraving;
   // Keep sculpt shadows out of the gilding mask on faces and hands.
   if(${a?"true":"false"}){
     gilt=kind>=19.&&kind<=21.?0.:smoothstep(.52,.78,(paint.r-paint.b)/(.11+paint.r));
     if(kind==12.||kind==24.)gilt=1.;
   }
   float occlusion=smoothstep(.008,.15,ink);
   vec3 whiteStone=paint*vec3(.81,.87,.97);
   vec3 blackStone=vec3(.019,.023,.033)*(.07+1.85*ink)+vec3(.015,.015,.02)*fissure*occlusion;
   if(kind>=19.&&kind<=21.){
     blackStone=vec3(.034,.041,.054)*(.12+2.15*ink);
     if(kind==20.)whiteStone=paint*vec3(.94,.98,1.);
   }
   vec3 enamel=${i?"blackStone":"whiteStone"};
   c=mix(enamel,paint*vec3(1.19,1.18,1.10),gilt);
   if(${s?"true":"false"}){
     if(kind==13. && (artwork.x<.5 || artwork.y<.46)) {
       float goldness=smoothstep(.25,.55,(paint.r-paint.b)/(.03+paint.r));
       c=mix(enamel,paint*vec3(1.13,1.06,.91),goldness);
       gilt=goldness;
     }
     c*=.91+.09*noise2(q*140.);
   }
   if(${o?"true":"false"}){
     if(kind==15. || (kind==14. && info.z<.05)){
        gilt=0.;
        c=${i?"vec3(.024,.030,.042)*(.47+ink)+vec3(.007,.007,.008)*fissure":"paint*vec3(.68,.75,.85)"};
     }
     if(kind==11.)c=mix(enamel,c,.76);
   }
   if(${l?"true":"false"}){
     if(kind==18.){
        c=paint*vec3(.91,.79,.7);
        gilt=smoothstep(.67,.87,(paint.r-paint.b)/(.035+paint.r))*smoothstep(.21,.43,ink);
     }
     if(kind==11.||kind==12.){
        c+=vec3(.014,.014,.017)*fissure*(1.-gilt);
     }
   }
   if(kind==21.){
     c*=${i?"1.32":"1.02"};
     vec2 f=artwork*vec2(1536.,1024.);
     float eyes=1.-smoothstep(.4,1.,length(vec2((abs(f.x-259.)-77.)/41.,(f.y-357.)/19.)));
     c*=1.+eyes*.52;
     // A diffuse fill keeps the carved iris legible inside the recessed Nero sockets.
     if(${i?"true":"false"})totalEmissiveRadiance+=vec3(.022,.026,.034)*ink*(.46+eyes*2.6);
   }
   if(kind==22.||kind==23.) c+=fissure*(1.-gilt)*vec3(.007,.008,.011);
   if(kind==24.) c=mix(vec3(.53,.236,.035),paint*vec3(1.05,.99,.86),.88);
   relief=(kind==20.?.00091:kind==21.?.00065:kind>=22.?.00083:.00046)*ink+.00022*gilt;
   goldCoverage=gilt;
   metal=.045+.56*gilt;
   gloss=kind>=19.?.445:mix(.51,.35,gilt)+.15*(1.-occlusion);
 }
 if(${l?"true":"false"}){
   if(kind==4.){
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
 if(${a?"true":"false"} && kind==5.){
    float a=atan(localP.z-.2377,localP.x-.18425);
    float h=localP.y*113.;
    float binding=smoothstep(.965,1.,max(cos(a*2.+h),cos(a*2.-h)));
    c=mix(c,vec3(.51,.245,.08),binding);
    metal+=.52*binding;
    relief+=.00032*binding;
 }
 diffuseColor.rgb=c*(kind>10.5?.94+.12*grain:.89+.18*grain)*info.y;
 `).replace("#include <roughnessmap_fragment>","float roughnessFactor=gloss+.1*(grain-.5);").replace("#include <metalnessmap_fragment>","float metalnessFactor=metal;").replace("#include <normal_fragment_maps>",`
          #include <normal_fragment_maps>
          // Perturb the lit normal using registered micro-relief in view space.
          vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
          vec3 ax=cross(dy,normal),ay=cross(normal,dx);
          float area=dot(dx,ax);
          vec3 grad=sign(area)*(dFdx(relief)*ax+dFdy(relief)*ay);
          normal=normalize(normal-grad/max(abs(area),.0000001));
        `).replace("#include <opaque_fragment>",`outgoingLight*=.25+.75*info.y;
#include <opaque_fragment>`),u.fragmentShader=u.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 if(audit)gl_FragColor=vec4(goldCoverage,1.,0.,1.);`)},h}async function Xr(i,e){let{scene:t,animations:n}=await new ti().loadAsync(i+".glb"),r=[];t.traverse(o=>{o.isSkinnedMesh&&r.push(o)});let s=r[0];return s.geometry=$n(r.map(o=>{let l=o.geometry,a=l.attributes.color,c=zm.indexOf(o.material.name);if(c<0)throw Error(o.material.name);let h=new Float32Array(a.count*3);for(let u=0;u<a.count;u++)h.set([c,a.getX(u),a.getY(u)],3*u);return l.setAttribute("detail",new Ft(h,3)),l.setAttribute("sideUV",l.attributes.uv1||l.attributes.uv),l.deleteAttribute("uv1"),l.deleteAttribute("color"),l})),r.slice(1).forEach(o=>o.removeFromParent()),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,t.traverse(o=>{o.isSkinnedMesh&&(o.material=e)}),{model:t,clip:n[0]}}async function Xm(){let[i,e,t,n,r,s]=await Promise.all(["prelate","portrait","regalia","mantle","hands","orphrey"].map(async o=>{let l=await new dn().loadAsync(o+".png");return l.colorSpace=Mt,l.flipY=!1,l.anisotropy=8,l}));return s.wrapS=Ur,Wm=r,qm=s,Hm??=i,Gm??=t,[!1,!0].map(o=>Vf(o,n,t,i,e,null,!1,!0,!0))}var db=["Stone","Enamel","Gold","Shade","Steel","Hide","Mail","Sun","Shaft","Sole","Cloth","Upper","Lower","Atlas","Helmet","Plate","Engraving","Study","Gear","PortraitStone","HandStone","Coiffure"];function pb(){let t=new Float32Array(131072);for(let r=0;r<128;r++)for(let s=0;s<256;s++){let o=s/256,l=r/128,a=(f,d)=>Math.exp(-(f*f)/(d*d)),c=a(l-.49,.16)*(a(o-.05,.038)+a(o-.54,.022)+a(o-.93,.03)),h=a(l-.7,.18)*(a(o-.35,.066)+a(o-.8,.055)),u=.13+.24*l+.8*a(l-.83,.075);t.set([u+c*5+h*2.5,u+c*2.3+h*3.4,u+c*.7+h*5,1],4*(r*256+s))}let n=new Sn(t,256,128,jt,en);return n.mapping=Yn,n.needsUpdate=!0,n}var mb=pb(),gb,xb,yb,Ym,vb={value:!1};function _b(i,e,t,n,r,s=null,o=!1,l=!1,a=!1,c=!1){let h=new Zt({envMap:mb,envMapIntensity:.73});return h.customProgramCacheKey=()=>(c?"lily":a?"prelate":l?"dawn":o?"lion2":s?"bastion":"sun")+i,h.onBeforeCompile=u=>{u.uniforms.hands={value:c?t:yb},u.uniforms.views={value:c?Ym:gb},u.uniforms.gear={value:xb},u.uniforms.audit=vb,u.uniforms.inlay={value:s||n},u.uniforms.upper={value:n},u.uniforms.lower={value:r},u.uniforms.art={value:e},u.uniforms.plate={value:t};let f=`varying vec3 localP; varying vec3 info;varying vec2 flank; varying vec2 artwork;
`;u.vertexShader=f+`attribute vec3 detail;attribute vec2 sideUV;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 localP=position;info=detail;flank=sideUV;artwork=uv;`),u.fragmentShader=f+`uniform bool audit; uniform sampler2D views,gear,hands; uniform sampler2D art,plate,upper,lower,inlay;
 vec3 cleanPlate(vec3 p){
  float excess=max(0.,p.g-max(p.r,p.b));
  return mix(vec3(p.r,min(p.g,p.r+.008),p.b),vec3(.34,.30,.24),smoothstep(.025,.24,excess));
 }
 float hash2(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float noise2(vec2 p){
 vec2 f=fract(p);f=f*f*(3.-2.*f);p=floor(p);
 return mix(mix(hash2(p),hash2(p+vec2(1.,0.)),f.x),mix(hash2(p+vec2(0.,1.)),hash2(p+1.),f.x),f.y);}
 `+u.fragmentShader.replace("#include <map_fragment>",`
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
 vec3 stone=${i?"nero":"ivory"};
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
 if(${l?"false":"true"} && kind==1. && pixel.y<153.){
 float g=texture2D(plate,(vec2(302.,284.)+mod(pixel,vec2(47.,42.))*.72)/vec2(1536.,1024.)).r;
 c*=.77+g*.79;
 }
 if(kind==7.){c=gold*(.13+grey*2.);metal=.68;gloss=.36;}
 if(kind==9.)c=vec3(.052,.034,.018);
 if(kind==10.)gloss=.65;
 if(${s?"true":"false"}){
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
   if(${o?"true":"false"} && kind>=14.){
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

   if(kind==11. && ${c?"true":"false"})paint=mix(texture2D(art,artwork).rgb,texture2D(art,flank).rgb,smoothstep(.04,.96,info.z));
   if(kind==19.)paint=mix(texture2D(upper,artwork).rgb,texture2D(upper,flank).rgb,smoothstep(.04,.96,info.z));
   if(kind==20.)paint=mix(texture2D(hands,artwork).rgb,vec3(.58,.51,.45),smoothstep(.05,.98,info.z));
   if(kind==13. && ${c?"true":"false"})paint=mix(texture2D(lower,artwork).rgb,texture2D(lower,flank).rgb,smoothstep(.02,.98,info.z));
   if(kind==21.){
     vec3 head=artwork.x<.31?texture2D(upper,artwork).rgb:texture2D(views,artwork).rgb;
     paint=mix(head,texture2D(views,flank).rgb,smoothstep(.01,.98,info.z));
   }
   float ink=dot(paint,vec3(.3,.58,.12));
   float gilt=smoothstep(.43,.70,(paint.r-paint.b)/(.045+paint.r));
   if(${s||l?"false":"true"} && kind<11.5 && localP.z>.06 && length((pixel-vec2(1.,269.))/vec2(24.,29.))<1.)gilt=1.;
   if(kind==16.)gilt*=engraving;
   // Keep sculpt shadows out of the gilding mask on faces and hands.
   if(${a?"true":"false"}){
     gilt=kind>=19.?0.:smoothstep(.52,.78,(paint.r-paint.b)/(.11+paint.r));
     if(kind==12.)gilt=1.; if(${c?"true":"false"} && (kind==11.||kind==13.))gilt=smoothstep(.37,.63,(paint.r-paint.b)/(.08+paint.r));
   }
   float occlusion=smoothstep(.008,.15,ink);
   vec3 whiteStone=paint*vec3(.81,.87,.97);
   vec3 blackStone=vec3(.019,.023,.033)*(.07+1.85*ink)+vec3(.015,.015,.02)*fissure*occlusion;
   if(kind>=19.){
     blackStone=vec3(.054,.059,.067)*(.12+2.15*ink);
     if(kind==20.)whiteStone=paint*vec3(.94,.98,1.);
   }
   if(kind==21.)blackStone=vec3(.061,.064,.071)*(.05+1.94*ink);
   vec3 enamel=${i?"blackStone":"whiteStone"};
   c=mix(enamel,paint*vec3(1.19,1.18,1.10),gilt);
   if(${s?"true":"false"}){
     if(kind==13. && (artwork.x<.5 || artwork.y<.46)) {
       float goldness=smoothstep(.25,.55,(paint.r-paint.b)/(.03+paint.r));
       c=mix(enamel,paint*vec3(1.13,1.06,.91),goldness);
       gilt=goldness;
     }
     c*=.91+.09*noise2(q*140.);
   }
   if(${o?"true":"false"}){
     if(kind==15. || (kind==14. && info.z<.05)){
        gilt=0.;
        c=${i?"vec3(.024,.030,.042)*(.47+ink)+vec3(.007,.007,.008)*fissure":"paint*vec3(.68,.75,.85)"};
     }
     if(kind==11.)c=mix(enamel,c,.76);
   }
   if(${l?"true":"false"}){
     if(kind==18.){
        c=paint*vec3(.91,.79,.7);
        gilt=smoothstep(.67,.87,(paint.r-paint.b)/(.035+paint.r))*smoothstep(.21,.43,ink);
     }
     if(kind==11.||kind==12.){
        c+=vec3(.014,.014,.017)*fissure*(1.-gilt);
     }
   }
   relief=(kind==20.?.00091:.00046)*ink+.00019*gilt;
   goldCoverage=gilt;
   metal=.045+.56*gilt;
   gloss=kind>=19.?.445:mix(.51,.35,gilt)+.15*(1.-occlusion);
 }
 if(${l?"true":"false"}){
   if(kind==4. && ${c?"false":"true"}){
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
 if(${a?"true":"false"} && kind==5.){
    float a=atan(localP.z-.2377,localP.x-.18425);
    float h=localP.y*113.;
    float binding=smoothstep(.965,1.,max(cos(a*2.+h),cos(a*2.-h)));
    c=mix(c,vec3(.51,.245,.08),binding);
    metal+=.52*binding;
    relief+=.00032*binding;
 }
 diffuseColor.rgb=c*(kind>10.5?.94+.12*grain:.89+.18*grain)*info.y;
 `).replace("#include <roughnessmap_fragment>","float roughnessFactor=gloss+.1*(grain-.5);").replace("#include <metalnessmap_fragment>","float metalnessFactor=metal;").replace("#include <normal_fragment_maps>",`
          #include <normal_fragment_maps>
          // Perturb the lit normal using registered micro-relief in view space.
          vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
          vec3 ax=cross(dy,normal),ay=cross(normal,dx);
          float area=dot(dx,ax);
          vec3 grad=sign(area)*(dFdx(relief)*ax+dFdy(relief)*ay);
          normal=normalize(normal-grad/max(abs(area),.0000001));
        `).replace("#include <opaque_fragment>",`outgoingLight+=info.x==21.?diffuseColor.rgb*.39:info.x==19.?diffuseColor.rgb*.24:vec3(0.);outgoingLight*=.25+.75*info.y;
#include <opaque_fragment>`),u.fragmentShader=u.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 if(audit)gl_FragColor=vec4(goldCoverage,1.,0.,1.);`)},h}async function fu(i,e){let{scene:t,animations:n}=await new ti().loadAsync(i+".glb"),r=[];t.traverse(o=>{o.isSkinnedMesh&&r.push(o)});let s=r[0];return s.geometry=$n(r.map(o=>{let l=o.geometry,a=l.attributes.color,c=db.indexOf(o.material.name);if(c<0)throw Error(o.material.name);let h=new Float32Array(a.count*3);for(let u=0;u<a.count;u++)h.set([c,a.getX(u),a.getY(u)],3*u);return l.setAttribute("detail",new Ft(h,3)),l.setAttribute("sideUV",l.attributes.uv1||l.attributes.uv),l.deleteAttribute("uv1"),l.deleteAttribute("color"),l})),r.slice(1).forEach(o=>o.removeFromParent()),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,s.material=e,{model:t,clip:n[0]}}async function $m(){let[i,e,t,n,r]=await Promise.all(["turn","hand","fit","atlas","hair"].map(async s=>{let o=await new dn().loadAsync(s+".png");return o.colorSpace=Mt,o.flipY=!1,o.anisotropy=8,o}));return Ym=r,[!1,!0].map(s=>_b(s,i,e,t,n,null,!1,!0,!0,!0))}var Mb=["Stone","Enamel","Gold","Shade","Steel","Hide","Mail","Sun","Shaft","Sole","Cloth","Upper","Lower","Atlas","Helmet","Plate","Engraving","Study","Gear","PortraitStone","HandStone","Robe","HandDetail","Portrait","Solar"];function Sb(){let t=new Float32Array(131072);for(let r=0;r<128;r++)for(let s=0;s<256;s++){let o=s/256,l=r/128,a=(f,d)=>Math.exp(-(f*f)/(d*d)),c=a(l-.49,.16)*(a(o-.05,.038)+a(o-.54,.022)+a(o-.93,.03)),h=a(l-.7,.18)*(a(o-.35,.066)+a(o-.8,.055)),u=.13+.24*l+.8*a(l-.83,.075);t.set([u+c*5+h*2.5,u+c*2.3+h*3.4,u+c*.7+h*5,1],4*(r*256+s))}let n=new Sn(t,256,128,jt,en);return n.mapping=Yn,n.needsUpdate=!0,n}var wb=Sb(),Tb,Ab,Eb,Cb={value:!1};function Rb(i,e,t,n,r,s=null,o=!1,l=!1,a=!1,c=!1){let h=new Zt({envMap:wb,envMapIntensity:.73});return h.customProgramCacheKey=()=>(a?"prelate":l?"dawn":o?"lion2":s?"bastion":"sun")+i,h.onBeforeCompile=u=>{u.uniforms.hands={value:c?t:Eb},u.uniforms.views={value:Tb},u.uniforms.gear={value:Ab},u.uniforms.audit=Cb,u.uniforms.inlay={value:s||n},u.uniforms.upper={value:n},u.uniforms.lower={value:r},u.uniforms.art={value:e},u.uniforms.plate={value:t};let f=`varying vec3 localP; varying vec3 info;varying vec2 flank; varying vec2 artwork;
`;u.vertexShader=f+`attribute vec3 detail;attribute vec2 sideUV;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 localP=position;info=detail;flank=sideUV;artwork=uv;`),u.fragmentShader=f+`uniform bool audit; uniform sampler2D views,gear,hands; uniform sampler2D art,plate,upper,lower,inlay;
 vec3 cleanPlate(vec3 p){
  float excess=max(0.,p.g-max(p.r,p.b));
  return mix(vec3(p.r,min(p.g,p.r+.008),p.b),vec3(.34,.30,.24),smoothstep(.025,.24,excess));
 }
 float hash2(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float noise2(vec2 p){
 vec2 f=fract(p);f=f*f*(3.-2.*f);p=floor(p);
 return mix(mix(hash2(p),hash2(p+vec2(1.,0.)),f.x),mix(hash2(p+vec2(0.,1.)),hash2(p+1.),f.x),f.y);}
 `+u.fragmentShader.replace("#include <map_fragment>",`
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
 vec3 stone=${i?"nero":"ivory"};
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
 if(${l?"false":"true"} && kind==1. && pixel.y<153.){
 float g=texture2D(plate,(vec2(302.,284.)+mod(pixel,vec2(47.,42.))*.72)/vec2(1536.,1024.)).r;
 c*=.77+g*.79;
 }
 if(kind==7.){c=gold*(.13+grey*2.);metal=.68;gloss=.36;}
 if(kind==9.)c=vec3(.052,.034,.018);
 if(kind==10.)gloss=.65;
 if(${s?"true":"false"}){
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
   if(${o?"true":"false"} && kind>=14.){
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

   if(kind==11. && ${c?"true":"false"})paint=mix(texture2D(art,artwork).rgb,texture2D(art,flank).rgb,smoothstep(.04,.96,info.z));
   if(kind==19.)paint=mix(texture2D(upper,artwork).rgb,texture2D(upper,flank).rgb,smoothstep(.04,.96,info.z));
   if(kind==20.||kind==22.)paint=mix(texture2D(hands,artwork).rgb,vec3(.58,.51,.45),smoothstep(.05,.98,info.z));
   if(kind==21.)paint=texture2D(art,artwork).rgb;
   if(kind==23.)paint=mix(texture2D(lower,artwork).rgb,texture2D(art,flank).rgb,smoothstep(.03,.98,info.z));
   if(kind==24.)paint=mix(texture2D(hands,artwork).rgb,texture2D(art,flank).rgb,smoothstep(.01,.96,info.z));
   float ink=dot(paint,vec3(.3,.58,.12));
   float gilt=smoothstep(.43,.70,(paint.r-paint.b)/(.045+paint.r));
   if(${s||l?"false":"true"} && kind<11.5 && localP.z>.06 && length((pixel-vec2(1.,269.))/vec2(24.,29.))<1.)gilt=1.;
   if(kind==16.)gilt*=engraving;
   // Keep sculpt shadows out of the gilding mask on faces and hands.
   if(${a?"true":"false"}){
     gilt=kind>=19.?0.:smoothstep(.52,.78,(paint.r-paint.b)/(.11+paint.r));
     if(kind==12.)gilt=1.; if(${c?"true":"false"} && kind==11.)gilt=smoothstep(.37,.63,(paint.r-paint.b)/(.08+paint.r));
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
     if(${i?"true":"false"}){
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
   vec3 enamel=${i?"blackStone":"whiteStone"};
   c=mix(enamel,paint*vec3(1.19,1.18,1.10),gilt);
   if(${s?"true":"false"}){
     if(kind==13. && (artwork.x<.5 || artwork.y<.46)) {
       float goldness=smoothstep(.25,.55,(paint.r-paint.b)/(.03+paint.r));
       c=mix(enamel,paint*vec3(1.13,1.06,.91),goldness);
       gilt=goldness;
     }
     c*=.91+.09*noise2(q*140.);
   }
   if(${o?"true":"false"}){
     if(kind==15. || (kind==14. && info.z<.05)){
        gilt=0.;
        c=${i?"vec3(.024,.030,.042)*(.47+ink)+vec3(.007,.007,.008)*fissure":"paint*vec3(.68,.75,.85)"};
     }
     if(kind==11.)c=mix(enamel,c,.76);
   }
   if(${l?"true":"false"}){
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
 if(${l?"true":"false"}){
   if(kind==4. && ${c?"false":"true"}){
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
 if(${a?"true":"false"} && kind==5.){
    float a=atan(localP.z-.2377,localP.x-.18425);
    float h=localP.y*113.;
    float binding=smoothstep(.965,1.,max(cos(a*2.+h),cos(a*2.-h)));
    c=mix(c,vec3(.51,.245,.08),binding);
    metal+=.52*binding;
    relief+=.00032*binding;
 }
 diffuseColor.rgb=c*(kind>10.5?.94+.12*grain:.89+.18*grain)*info.y;
 `).replace("#include <roughnessmap_fragment>","float roughnessFactor=gloss+.1*(grain-.5);").replace("#include <metalnessmap_fragment>","float metalnessFactor=metal;").replace("#include <normal_fragment_maps>",`
          #include <normal_fragment_maps>
          // Perturb the lit normal using registered micro-relief in view space.
          vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
          vec3 ax=cross(dy,normal),ay=cross(normal,dx);
          float area=dot(dx,ax);
          vec3 grad=sign(area)*(dFdx(relief)*ax+dFdy(relief)*ay);
          normal=normalize(normal-grad/max(abs(area),.0000001));
        `).replace("#include <opaque_fragment>",`outgoingLight+=(info.x==19.||info.x==23.)?diffuseColor.rgb*.24:vec3(0.);outgoingLight*=.25+.75*info.y;
#include <opaque_fragment>`),u.fragmentShader=u.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 if(audit)gl_FragColor=vec4(goldCoverage,1.,0.,1.);`)},h}async function du(i,e){let{scene:t,animations:n}=await new ti().loadAsync(i+".glb"),r=[];t.traverse(o=>{o.isSkinnedMesh&&r.push(o)});let s=r[0];return s.geometry=$n(r.map(o=>{let l=o.geometry,a=l.attributes.color,c=Mb.indexOf(o.material.name);if(c<0)throw Error(o.material.name);let h=new Float32Array(a.count*3);for(let u=0;u<a.count;u++)h.set([c,a.getX(u),a.getY(u)],3*u);return l.setAttribute("detail",new Ft(h,3)),l.setAttribute("sideUV",l.attributes.uv1||l.attributes.uv),l.deleteAttribute("uv1"),l.deleteAttribute("color"),l})),r.slice(1).forEach(o=>o.removeFromParent()),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,s.material=e,{model:t,clip:n[0]}}async function Km(){let[i,e,t]=await Promise.all(["views","detailhand","portraitart"].map(async n=>{let r=await new dn().loadAsync(n+".png");return r.colorSpace=Mt,r.flipY=!1,r.anisotropy=8,r}));return[!1,!0].map(n=>Rb(n,i,e,i,t,null,!1,!0,!0,!0))}var Ib={p:"jab-block-cut-1 duck-rear-jab-2 cut-parry-jab-3 jab-wall-low-4 low-riposte-jab-5",n:"sweep-block-down-2 jab-rear-sweep-4 down-slip-cut-1 ride-wall-down-5 sweep-parry-jab-3",b:"jab-slip-down-4 sweep-rear-low-5 cut-parry-sweep-2 duck-counter-jab-3 down-riposte-cut-1",r:"down-block-sweep-5 brace-rear-down-3 sweep-slip-down-4 down-wall-cut-1 low-riposte-sweep-2",q:"cut-block-jab-3 low-rear-cut-1 jab-parry-low-5 slip-counter-down-2 sweep-riposte-cut-4",k:"brace-block-cut-4 down-rear-jab-1 cut-parry-down-5 jab-wall-sweep-3 brace-riposte-low-2"},Mr={};for(let[i,e]of Object.entries(Ib))e.split(" ").forEach((t,n)=>Mr[i+"pnbrq"[n]]=t.split("-"));var Rt=i=>Math.max(0,Math.min(1,i)),Lt=i=>Rt(i)**2*(3-2*Rt(i)),Ht=(i,e,t,n)=>Lt((i-e)/(t-e))-Lt((i-t)/(n-t));function Hf(i,e,t,n=0){let[r,s,o,l,a,c]={jab:[-.69,-.56,0,.32,1.98,.15],cut:[-.52,-1.04,.17,.26,1.9,.32],low:[-.33,-1.15,-.35,.59,2.15,.1],down:[-.31,-.46,.15,.37,2.01,.2],sweep:[-.64,-1.34,.25,.17,1.82,.41],duck:[-.27,.47,.58,.61,.66,.61],slip:[-.28,-.53,-.61,.13,.84,.17],ride:[-.4,.71,.22,-.22,1.26,.2],block:[-.17,.32,.16,-.19,.54,.99],wall:[-.2,.57,0,.18,.23,1.14],brace:[-.49,.32,.05,.15,.9,1],rear:[-.51,.63,-.1,-.48,1.28,.31],counter:[-.75,-.61,0,.25,2.13,.5],riposte:[-.65,-.91,-.35,.25,2.04,.4],parry:[-.94,-.7,.22,-.2,1.34,.31]}[e],h=e==="down",u=Math.min(1,t),f=["block","wall","brace","parry","rear","slip"].includes(e),d=Math.max(u,n);i.spine.rotation.set(l*u*.66-.16*n,s*u*.48+.49*n,o*u*.72),i.head.rotation.y=-i.spine.rotation.y*.67;let g=(f?-.59:-1.04)*u+r*u*.34-n*(h?2.71:1.66);i.arm1.rotation.set(g,-.15*u,-n*.53+.15*u),i.fore1.rotation.x=-.59+.43*u-.45*n,i["arm-1"].rotation.x=-c*u*1.44,i["fore-1"].rotation.x=-.24-c*u*.86,i.blade.rotation.x=.87*(1-d)+(a-.39-g-i.fore1.rotation.x-l*.58)*u+(.07-g-i.fore1.rotation.x)*n,i.mount&&e==="rear"&&(i.mount.rotation.x=-.23*u)}function j(i){return i=Rt(i),i*i*i*(10+i*(-15+6*i))}function Yr(i,e){return Math.atan2(Math.sin(e-i),Math.cos(e-i))}var Gf=2.55,Qm=2.65,qf=5.85,Xf=.263,Qa=.723,$r=Gf-Xf*qf,Wf=$r+Qa*qf,pi=Wf+Qm;function Ns(i){let e=i*pi;return e<Gf?Xf*e/Gf:e<Wf?(e-$r)/qf:Math.min(1,Qa+(1-Qa)*(e-Wf)/Qm)}function Zm(i,{angle:e,distance:t,attacker:n,point:r,dir:s,t:o,shot:l,reduced:a,tall:c,victim:h}){let u=j(o/Xf),f=j((o-Qa)/(1-Qa)),d=u*(1-f),g=j((o-.214)/.3),x=j((o-.49)/.234),m=new k(0,.19,0),p=n.position.clone().lerp(r,.5-.18*j((o-.65)/.16)),y={p:1.03,n:1.39,b:1.346,q:1.394,k:1.458,r:1.28},_=Math.max(y[n.typeId]||1.2,y[h]||1.2);p.y=_*.55+.074*g-.15*j((o-.603)/.124);let v=m.clone().lerp(p,d),S=Math.atan2(s.x,s.z)+Math.PI/2;Math.cos(S-e)<-1e-6&&(S+=Math.PI);let w=a?0:(.41-.79*j((o-.195)/.562))*(l%2?1:-1)+.055*(l-3),A=e+Yr(e,S)*d+w*d,E=Math.atan2(t*.851-.19,t*.525),M=Ct.lerp(E,a?.52:.26-.218*g+.123*x+.019*(l-3),d),b=Math.hypot(t*.851-.19,t*.525),C=(a?3.6:3.01-.74*g+.75*x+(c?.18:0))+Math.max(0,n.position.distanceTo(r)-1)**1.12*.69,F=Math.exp(Ct.lerp(Math.log(b),Math.log(C*Math.max(1,.9/i.aspect)),d));return i.position.setFromSphericalCoords(F,Math.PI/2-M,A).add(v),i.fov=27+d*(12-(a?0:3.4*(g-x))),i.lookAt(v),i.updateProjectionMatrix(),i.updateMatrixWorld(),d}var jm="check select error step0 step1 step2 chain grind blade haft maul hammer shield parry depth rupture crack scree gallop breath siege0 siege1 siege2 crown embers hearth flare vault".split(" "),No=new Map,Ut,e0,Uo,Qr,Za,Kr,ja,Lb=0,Jm=-10,Os=()=>.93+Math.random()*.14;function Zr(i,e,t=.018){let n=Ut.currentTime;i.gain.cancelScheduledValues(n),i.gain.setTargetAtTime(e,n,t)}function Yf(i){Ut&&(Zr(Uo,i.music/100),Zr(Qr,i.effects/100),Zr(Za,i.mute?0:.87))}function Bs(i,e,t,n=0,r=1,s=0,o=!1){if(!Ut||!No.has(i))return;let l=Ut.createBufferSource(),a=Ut.createGain(),c=Ut.createStereoPanner();return l.buffer=No.get(i),l.loop=o,l.playbackRate.value=r,c.pan.value=Math.max(-1,Math.min(1,n)),a.gain.value=t,l.connect(a).connect(c).connect(e),l.start(Ut.currentTime+s),{amp:a,src:l}}function $f(i){if(Ut){Ut.state!=="running"&&Ut.resume().catch(()=>{});return}if(!window.AudioContext)return;try{Ut=new AudioContext({latencyHint:"interactive"})}catch{return}Uo=Ut.createGain(),Qr=Ut.createGain(),Kr=Ut.createGain(),Za=Ut.createGain();let e=Ut.createDynamicsCompressor();Object.assign(e.threshold,{value:-8}),e.knee.value=8,e.ratio.value=12,e.attack.value=.002,e.release.value=.19,Kr.connect(Uo),Uo.connect(Za),Qr.connect(Za),Za.connect(e).connect(Ut.destination),Yf(i),Ut.resume().catch(()=>{}),document.addEventListener("visibilitychange",()=>{(document.hidden?Ut.suspend():Ut.resume()).catch(()=>{})}),e0=Promise.allSettled(jm.map(async t=>{let n=await fetch("sound/"+t+".mp3",{signal:globalThis.AbortSignal?.timeout?.(14e3)});if(!n.ok)throw Error(t);let r=await Ut.decodeAudioData(await n.arrayBuffer());if(No.set(t,r),t==="vault"&&Bs(t,Kr,.68,0,1,0,!0),t==="embers"||t==="hearth"){let s=Bs(t,Qr,0,0,1,0,!0);Zr(s.amp,t==="embers"?.21:.16,.48)}})).then(t=>{location.hostname==="127.0.0.1"&&console.info("Sound library",No.size,"of",jm.length,"decoded");for(let n of t)n.status==="rejected"&&console.warn("Audio unavailable",n.reason)})}function pu(){return e0||Promise.resolve()}function Db(){ja&&(Zr(ja.amp,0,.13),ja.src.stop(Ut.currentTime+.72),ja=null)}function Ja(i,e="k",t=0){Ut&&(Zr(Kr,i?.1:1,i?.12+t*.35:.51),Db(),i&&(ja=Bs("siege"+{p:0,k:0,n:1,r:1,q:2,b:2}[e],Uo,1.14,0,1,t),Bs("depth",Qr,.6,0,.88),Bs("grind",Qr,.65,0,Os())))}function t0(i){return!i.inCheck()||i.isGameOver()?!1:(gn("check"),!0)}function gn(i,e=0,t="p"){if(!Ut)return;let n=(s,o=1,l=Os(),a=0,c=e)=>Bs(s,Qr,o,c,l,a),r=t==="r"?"maul":t==="p"||t==="b"?"haft":"blade";switch(i){case"check":{if(location.hostname==="127.0.0.1"&&console.info("Check warning",No.has("check")?"loaded":"fallback"),No.has("check"))n("check",1.12,1);else for(let[s,o]of[[293.66,0],[466.16,.238]]){let l=Ut.createOscillator(),a=Ut.createGain();l.frequency.value=s;let c=Ut.currentTime+o;a.gain.setValueAtTime(.23,c),a.gain.exponentialRampToValueAtTime(1e-4,c+1.5),l.connect(a).connect(Qr),l.start(c),l.stop(c+1.5)}Zr(Kr,.21,.035),Kr.gain.setTargetAtTime(1,Ut.currentTime+1.2,.37);break}case"step":n(t==="n"?"gallop":"step"+Lb++%3,t==="n"?.58:.69,Os()*(t==="r"?.76:1));break;case"select":n(i,.49);break;case"error":n(i,.62);break;case"wake":n("chain",.39),n("grind",.27,1.44);break;case"swing":n(r,.81,t==="r"?.93:1.04);break;case"oathTap":n("parry",.52,1.18);break;case"oathCrack":n("crack",.73,.86),n("depth",.32,.92);break;case"oathBreak":n("rupture",.63,.88),n("scree",.42,.91,.46);break;case"oathStone":n("crack",.22,t==="r"?.78:1.03),n("scree",.19,t==="n"?.82:1.1,.44);break;case"clash":n(t==="r"?"hammer":t==="p"?"shield":"parry",1.04),n("chain",.42,1.25,.062,-e);break;case"riposte":n("parry",.66,1.22),n("step2",.46,.84,.045);break;case"swell":n("breath",.71,1);break;case"crack":n("crack",.95),n("hammer",.72,.8);break;case"break":{let s=Ut.currentTime-Jm<.28;Jm=Ut.currentTime,s?n("crack",.29,Os()):(n("depth",.38,.93),n("flare",.16,Os(),.015),n("rupture",.71,t==="r"?.81:Os()),n("hammer",.43,.71,.49,e),n("scree",.89,Os(),.42,-e*.6));break}case"end":Bs("crown",Uo,1),Zr(Kr,.15),Kr.gain.setTargetAtTime(1,Ut.currentTime+7,1);break}}var n0=new k(0,1,0);function i0(i,e){let t=new To(i),n=t.clipAction(e).setLoop(qa,1);n.clampWhenFinished=!0;let r=[];i.traverse(o=>{o.isBone&&r.push([o,new k,new nt])});function s(o){n.reset().play(),t.setTime(o)}return(o,l=0,a=0)=>{if(s(o),!!l){for(let[c,h,u]of r)h.copy(c.position),u.copy(c.quaternion);s(a);for(let[c,h,u]of r)c.position.lerp(h,1-l),c.quaternion.slerp(u,1-l)}}}function r0({model:i,skins:e,play:t},n,r,s,o=!1){let l=o&&n.typeId==="r",a=n.typeId,c=s.clone().sub(r),h=c.length(),u=a==="n",f=a==="p"||a==="r",d=a==="b",g=c.clone().applyAxisAngle(n0,-n.home),x=!u&&!f&&Math.abs(g.x)>.5&&Math.abs(g.z)>.5,m=u?192:f||d?384:264,p=u?385:x?(m+1)*(g.x<0?1:2):0,y=u?new k(-1,0,2):x?new k(Math.sign(g.x),0,1):new k(0,0,1),_=u?Math.sqrt(5):f?.574:x||a==="q"?Math.SQRT2:1;y.normalize();let v=Yr(Math.atan2(y.x,y.z),Math.atan2(g.x,g.z)),S=i.getObjectByName(u?"Barrel":"Root"),w=new k,A=new k;i.removeFromParent(),i.position.setScalar(0),t(p/60),S.getWorldPosition(w);for(let U of e)U.material=n.finish;n.restPose.visible=!1,n.add(i);let E=n.children.filter(U=>U.isMesh),M=f?1.4:d?1.08:1.12,b=u?0:Math.max(0,Math.round((h-Math.max(_,1))*(f?1.7:d?2.3:1.55))),C=f?1.62:d?2.32:1.58,F=m/60+b*M,V=u?1.52:1.17+.42*h+(l?.33:0),W=u?1:(f?4:d?10:6)+2*b,B=0;return{seconds:V,sample(U){let H=l?Math.max(0,(U-.16)/.84):U,O=H*F,ie=Math.min(b,Math.max(0,Math.floor((O-C)/M))),oe=O-ie*M,me=ie<b?j((oe-C-M+.2)/.2):0,Q=f?j((oe-4.48)/1.92):0;t(p/60+oe,me||Q,me?p/60+oe-M:0),i.updateWorldMatrix(!0,!1),S.getWorldPosition(A),i.worldToLocal(A).sub(w),A.y=0;let De=A.dot(y);i.position.copy(A).negate();let we=!b&&!f,pe=f?1.35:d?.22:.42,K=F-(f?1.77:d?.45:.6),Y=Ct.clamp((O-pe)/(K-pe),0,1),he=we?De/_:Y*.78+j(Y)*.22,be=j(H/.19)*j((1-H)/.18);if(n.rotation.y=n.home+v*be,n.position.lerpVectors(r,s,he),A.addScaledVector(y,-De),f&&(A.x-=.077*j((oe-3.18)/1.47)*(1-Q)),n.position.add(A.applyAxisAngle(n0,n.rotation.y)),o){let re=Math.sin(Math.PI*he);n.position.z=r.z+(n.color==="w"?1:-1)*(l?.48:-.31)*re}if(u)for(let re of E)re.visible=oe<.68||oe>2.28;let Me=u?+(oe>=2.42):Math.floor(he*W+.09);Me>B&&(gn("step",n.position.x/5,a),B=Me),U>=1&&(i.removeFromParent(),n.position.copy(s),n.rotation.y=n.home,n.restPose.visible=!0)}}}async function kb(){let i=await Promise.all(["p","sun","upper","lower"].map(async e=>{let t=await new dn().loadAsync(e+".png");return t.colorSpace=Mt,t.flipY=!1,t.anisotropy=8,t}));return[!1,!0].map(e=>Vf(e,...i))}function Fb(i){let e=i.geometry.clone(),{position:t,normal:n}=e.attributes,r=new k,s=new k;for(let o=0;o<t.count;o++)r.fromBufferAttribute(t,o),s.fromBufferAttribute(n,o).add(r),i.applyBoneTransform(o,r).applyMatrix4(i.matrixWorld),i.applyBoneTransform(o,s).applyMatrix4(i.matrixWorld).sub(r).normalize(),t.setXYZ(o,r.x,r.y,r.z),n.setXYZ(o,s.x,s.y,s.z);return e.deleteAttribute("skinIndex"),e.deleteAttribute("skinWeight"),e.computeBoundingBox(),e.computeBoundingSphere(),e}async function Oo(i,e,t,n){let[{model:r,clip:s},o,l]=await Promise.all([t(e,null),n(),i==="p"?Vm("rank"):null]),a=i0(r,s);a(0),r.updateMatrixWorld(!0);let c=[];r.traverse(u=>{u.isSkinnedMesh&&c.push(u)});let h=l?[l]:c.map(Fb);for(let[u,f]of o.entries())f.customProgramCacheKey=()=>"board-"+i+u;return{model:r,skins:c,play:a,surfaces:h,materials:o}}async function s0(i){let[e,t,n,r,s,o]=await Promise.all([Oo("p","pawn",Xr,kb),Oo("r","lion",Xr,Um),Oo("n","dawn",hu,Bm),Oo("b","solstice",Xr,Xm),Oo("q","lily",fu,$m),Oo("k","regent",du,Km)]),l={p:e,r:t,n,b:r,q:s,k:o};return{capture:i?await i(l):null,piece(a,c){let h=new St,u=l[a];h.typeId=a,h.mount=a==="n",h.finish=u.materials[+(c==="b")],h.restPose=new St;for(let f of u.surfaces){let d=new ft(f,h.finish);d.castShadow=d.receiveShadow=!0,h.restPose.add(d)}return h.add(h.restPose),h},motion(a,...c){return r0(l[a.typeId],a,...c)}}}var Bo=$r+.64*5.85;function mu(i,e){let t;i.traverse(p=>{p.isSkinnedMesh&&(t=p)}),i.updateMatrixWorld(!0),t.skeleton.update();let n=t.geometry,r=n.attributes,s=t.skeleton,o=s.bones.map((p,y)=>new yt().setFromMatrix4(new it().fromArray(s.boneMatrices,16*y).premultiply(t.bindMatrixInverse).multiply(t.bindMatrix))),l=new k,a=l.clone(),c=l.clone(),h=r.position.clone(),u=r.normal.clone(),f=new Map,d=s.bones.map(p=>p.name);for(let p=0;p<r.position.count;p++){t.getVertexPosition(p,l),h.setXYZ(p,l.x,l.y,l.z),a.setScalar(0);for(let y=0;y<4;y++){let _=r.skinWeight.getComponent(p,y);_&&a.addScaledVector(c.fromBufferAttribute(r.normal,p).applyMatrix3(o[r.skinIndex.getComponent(p,y)]),_)}a.normalize(),u.setXYZ(p,a.x,a.y,a.z)}let g={position:h,normal:u,uv:r.uv,detail:r.detail,sideUV:r.sideUV,bindPoint:r.position};for(let p=0;p<n.index.count;p+=3){let y=[0,1,2].map(S=>n.index.getX(p+S)),_=d[r.skinIndex.getX(y[0])],v=_==="Pike_socket"?"blade":_==="Head"?"head":_==="Spine"?"spine":_.replace(/^(Foot|Shin)/,"calf").replace("Thigh","leg").replace("UpperArm","arm").replace("Forearm","fore");f.has(v)||f.set(v,[]),f.get(v).push(...y)}let x=new St;x.position.copy(i.position);let m=e.clone();m.customProgramCacheKey=()=>e.customProgramCacheKey()+"-frozen",m.onBeforeCompile=(p,y)=>{e.onBeforeCompile(p,y),p.vertexShader=`attribute vec3 bindPoint;
`+p.vertexShader.replace("localP=position;","localP=bindPoint;")};for(let[p,y]of f){let _=new kt,v=[...new Set(y)],S=new Map(v.map((E,M)=>[E,M]));_.setIndex(y.map(E=>S.get(E)));for(let[E,M]of Object.entries(g)){let b=new mt(v.length*M.itemSize,M.itemSize);v.forEach((C,F)=>b.copyAt(F,M,C)),_.setAttribute(E,b)}let w=new St;w.name=p,x.add(w);let A=new ft(_,m);A.applyMatrix4(t.matrixWorld),A.position.sub(x.position),w.add(A)}return x}function o0(i,e,t,n){let r=new St;i.add(r),Gr(e,t,n.dir,r,n.aim),r.visible=!1;let s=r.children,o=60,l=Math.ceil((pi-Bo)*o),a=new Float32Array((l+1)*s.length*8);for(let u=0;u<=l;u++){let f=Ns((Bo+u/o)/pi);u&&Wr((.19+.91*Lt((f-.658)/.084))/o,Lt((f-.878)/.122),r),s.forEach((d,g)=>{let x=8*(u*s.length+g);d.position.toArray(a,x),d.quaternion.toArray(a,x+3),a[x+7]=d.scale.x})}let c=new k,h=new nt;return{group:r,frames:a,seek(u){let f=Ct.clamp((u-Bo)*o,0,l),d=Math.min(l-1,Math.floor(f)),g=f-d;s.forEach((x,m)=>{let p=(d*s.length+m)*8,y=p+s.length*8;x.position.fromArray(a,p).lerp(c.fromArray(a,y),g),x.quaternion.fromArray(a,p+3).slerp(h.fromArray(a,y+3),g),x.scale.setScalar(Ct.lerp(a[p+7],a[y+7],g))})}}}function a0(i,e){let t=new St;t.position.copy(i.position),i.updateMatrixWorld(!0),i.traverse(r=>{if(!r.isSkinnedMesh)return;let s=mu(r,e);for(let o of[...s.children]){o.position.copy(s.position).sub(t.position);let l=o.name;/^(Sword|Weapon|Hammer_socket|Cross_staff|Strike|Point)$/.test(l)?o.name="blade":/^(Body|Prelate|Pelvis|Mantle|Train|Rider|Hips)$/.test(l)?o.name="spine":l==="Barrel"?o.name="mount":/^(Sleeve|Arm|Elbow)/.test(l)?o.name="arm":/^(Leg|Shin|UpperHind|UpperFore)/.test(l)?o.name="leg":/^(Joint|Fetlock|calf)/.test(l)?o.name="hoof":/^(Poll|Portrait)$/.test(l)&&(o.name="head"),t.add(o)}});let n=1931;return t.fragmentRandom=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,t}function gu(i){let e=new Map,t=new Map,n=i.clone();return l0(i,n,function(r,s){e.set(s,r),t.set(r,s)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,o=e.get(r),l=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=l.map(function(a){return t.get(a)}),s.bind(s.skeleton,s.bindMatrix)}),n}function l0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)l0(i.children[n],e.children[n],t)}var Ub=new k(0,1,0);function xu(i,e,t){if(!t)return;let n=i.blade;n.parent.updateWorldMatrix(!0,!1);let r=n.parent.worldToLocal(e.clone()).sub(n.position).normalize(),s=Ub.clone().applyQuaternion(n.quaternion),o=new nt().setFromUnitVectors(s,r).multiply(n.quaternion);n.quaternion.slerp(o,Rt(t))}function an(i){let e=Lt((i-.287)/.057)*(1-Lt((i-.367)/.063)),t=Lt((i-.359)/.077)*(1-Lt((i-.448)/.063)),n=Ht(i,.438,.551,.608),r=Lt((i-.543)/.054)*(1-Lt((i-.643)/.155));return{block:e,counter:t,wind:n,kill:r}}function c0(i,e,t,n,r,s,o){let[l,a,c]=n,{block:h,counter:u,wind:f,kill:d}=an(t),g={p:.64,n:.94,r:.81,b:.84,k:.93,q:.86},x=Ht(t,.204,.277,.344),m=Ht(t,.19,.322,.395),p=o.clone().addScaledVector(r,-.075);p.y=g[e.typeId]*(c==="low"?.68:c==="down"?1.19:1);let y=i.position.clone().lerp(o,.51);y.y=(g[i.typeId]+g[e.typeId])*.56+.046;let _=c==="sweep"||c==="cut"?1:c==="jab"?-.3:.38;if(t>=.2&&t<.796){let S=t<.434;if(Hf(i,S?l:c,S?h:d,S?x:f),i.spine.rotation.y+=_*(.32*f-.53*Ht(t,.602,.696,.803)),i.spine.rotation.x-=u*.34,i.head.rotation.x=-.14*u+.11*f,i.spine.position.y=i.rest-.042*f-.04*u-.038*d,i.arm1.rotation.z+=_*.62*f,i["arm-1"].rotation.z=-.32*(f+u),!i.mount){let w=Ht(t,.19,.438,.798);i.leg1.rotation.x=-.32*w-.17*d,i["leg-1"].rotation.x=.27*w,i.calf1.rotation.x=.3*w}}if(t<.643){Hf(e,a,Rt(.81*m+u),.24*Ht(t,.32,.376,.43));let S=j((t-.595)/.04);e.spine.rotation.x+=-.21*h+.27*u-.33*S,e.spine.rotation.y+=.38*m-.37*u+.17*S,e.head.rotation.x=-.15*h-.36*S,e.mount||(e.leg1.rotation.x=-.28*m,e["leg-1"].rotation.x=.19*m),e.spine.position.y=e.rest-.046*h-.06*u,xu(e,y,Lt((t-.26)/.084)*(1-Lt((t-.37)/.046)));let w=i.position.clone().addScaledVector(r,.09);w.y=g[i.typeId],xu(e,w,u)}xu(i,y,h);let v=p.clone().addScaledVector(s,_*.69*j((t-.64)/.088));return v.y-=.32*j((t-.64)/.101),xu(i,v,d),{aim:p,clash:y}}var Sr=(...i)=>new k(...i),Ii=()=>new nt,zo=(i,e=0,t=0)=>Ii().setFromEuler(new vt(i,e,t)),yu=i=>new nt(i.x,-i.y,-i.z,i.w),mi=Sr(0,1,0);function Kf(i){i.updateMatrixWorld(!0);let e={},t={},n={},r={};i.traverse(a=>{a.isBone&&(e[a.name]=a,t[a.name]=a.getWorldQuaternion(Ii()),n[a.name]=a.getWorldPosition(Sr()),r[a.name]=a.position.clone())});function s(a,c){let h=e[a];h.quaternion.copy(h.parent.getWorldQuaternion(Ii()).invert()).multiply(c).multiply(t[a]),h.updateMatrixWorld(!0)}let o=a=>e[a].getWorldPosition(Sr()),l=e.Root;return(a,c,h,u,f)=>{i.scale.setScalar(1),i.position.setScalar(0),i.quaternion.identity(),i.updateMatrixWorld(!0);let{block:d,counter:g,wind:x,kill:m}=an(h),p=a.rotation.y;function y(I){return I=I.clone().sub(a.position).applyAxisAngle(mi,-p),I.x*=-1,I}let _=yu(a.spine.quaternion),v=u.f,S=[],w=c?v:j(h/.225),A=j((h-.11)/.16)*(1-u.end),E=u.yaw+(c?0:Math.PI);for(let I of[-1,1]){let Fe="Foot"+I,ve=Sr(-I*.101,.09,0).applyAxisAngle(mi,a.home).add(f),Se=Sr(-I*.121,.09,I*(c?.132:.091)).applyAxisAngle(mi,E).add(c?u.stop:f),ye=c&&I===1,se=Sr(-I*.106,.09,.218).applyAxisAngle(mi,E).add(f),ee=ye?j(w/.33):c?j((w-.26)/.44):j((w-(I===1?0:.45))/.55),le=ye?j((w-.62)/.38):0,Ee=ye?.72*ee+.28*le:ee,Ie=ve.lerp(ye?se:Se,ee).lerp(Se,le);Ie.y+=.055*Math.sin(Math.PI*(ee+le))**2;let L=a.home+Math.atan2(Math.sin(E-a.home),Math.cos(E-a.home))*Ee;if(c&&u.end>0){let T=I===-1,R=u.end,D=Sr(-I*.105,.09,T?.36:.605).applyAxisAngle(mi,E).add(u.stop),z=Sr(-I*.101,.09,0).applyAxisAngle(mi,a.home).add(u.b),N=j((R-(T?0:.24))/.25),ce=j((R-(T?.49:.74))/.26);Ie.lerp(D,N).lerp(z,ce),Ie.y+=.052*Math.sin(Math.PI*(N+ce))**2,L+=Math.atan2(Math.sin(a.home-E),Math.cos(a.home-E))*ce}S.push({side:I,target:y(Ie),q:zo(0,p-L)})}let M=n.Root.clone();M.y+=Math.min(0,a.spine.position.y-a.rest)*.48-.022*A,M.z=-.36*(c?.085*d+.151*m-.137*g-.078*x:.13*g-.082*d);for(let{side:I,target:Fe}of S){let ve=n["Thigh"+I].clone().sub(n.Root).add(M).sub(Fe);M.y=Math.min(M.y,Fe.y+Math.sqrt(Math.max(.02,.454**2-ve.x**2-ve.z**2)))}l.position.copy(r.Root).add(M.sub(n.Root)),s("Root",Ii()),s("Spine",_),s("Head",_.clone().multiply(yu(a.head.quaternion)));let b=[];for(let{side:I,target:Fe,q:ve}of S){let Se="Thigh"+I,ye="Shin"+I,se="Foot"+I,ee=n[ye].clone().sub(n[Se]),le=n[se].clone().sub(n[ye]),Ee=Fe.clone().sub(o(Se)),Ie=Ee.clone().normalize(),L=(ee.lengthSq()-le.lengthSq()+Ee.lengthSq())/(2*Ee.length()),T=Sr(I*.18,0,1),R=T.addScaledVector(Ie,-Ie.dot(T)).normalize().multiplyScalar(Math.sqrt(Math.max(0,ee.lengthSq()-L*L))).addScaledVector(Ie,L),D=Ii().setFromUnitVectors(ee.normalize(),R.clone().normalize());s(Se,D),s(ye,Ii().setFromUnitVectors(le.normalize(),Ee.sub(R).normalize())),s(se,ve),b.push(new vt().setFromQuaternion(D).x)}s("Front",zo(Math.min(0,...b)*.96)),s("Back",zo(Math.max(0,...b)*.85));let C=_.clone().multiply(yu(a["arm-1"].quaternion)).multiply(zo(0,0,.13));s("UpperArm1",C),s("Forearm1",C.multiply(yu(a["fore-1"].quaternion)));let F=a.arm1.rotation,V=1-j((h-.64)/.128),W=c?j((h-.55)/.05)*V:0,B=_.clone().multiply(zo(F.x*.64+.66*W,-F.y,-.24-F.z*.53-.12*W));s("UpperArm-1",B);let U=B.clone().multiply(zo(1.45+a.fore1.rotation.x*.75-(c?.58:.61)*(1-Math.max(d,c?0:g,x,m))-.21*W));s("Forearm-1",U);let H=o("SpearHand"),O=mi.clone().applyQuaternion(a.blade.getWorldQuaternion(Ii())).applyAxisAngle(mi,-p);O.x*=-1;let ie=c?u.clash.clone().lerp(u.aim,j((h-.44)/.09)):u.clash.clone().lerp(u.stop.clone().addScaledVector(u.dir,-.04).setY(.64),j((h-.365)/.061));c&&h>.64&&(ie.addScaledVector(u.side,.69*j((h-.64)/.088)),ie.y-=.32*j((h-.64)/.101));let oe=c?Math.max(d,m,j((h-.54)/.052))*V:Math.max(d,g),me=y(ie).sub(H),Q=me.length(),De=n.Pike_socket.clone().sub(n.SpearHand),we=Ii().setFromUnitVectors(mi,me.clone().normalize()),pe=De.clone().applyQuaternion(we);O.lerp(me.clone().sub(pe).normalize(),oe).normalize();let K=Ii().setFromUnitVectors(mi,O);if(oe>.001){let I=De.clone().applyQuaternion(K),Fe=Math.sqrt(Math.max(0,Q**2-De.x**2-De.z**2))-De.y,ve=I.addScaledVector(O,Fe),Se=Ii().setFromUnitVectors(ve.normalize(),me.clone().normalize());K.premultiply(Ii().slerp(Se,oe))}s("SpearHand",K);let Y=e.Pike_socket,he=.129;Y.position.copy(r.Pike_socket).addScaledVector(mi.clone().applyQuaternion(t.SpearHand.clone().invert()),he),i.scale.x=-1,i.position.copy(a.position),i.rotation.y=p,i.updateMatrixWorld(!0);let be=o("Pike_socket"),Me=mi.clone().transformDirection(Y.matrixWorld),re=ie.clone().sub(be),Pe=re.dot(Me);return{distance:Q,extension:he,miss:re.addScaledVector(Me,-Pe).length(),along:Pe,tail:be.y-.6912*Me.y,lowest:Math.min(o("Foot1").y,o("Foot-1").y),hip:o("Root").y}}}var An=(...i)=>new k(...i),ni=()=>new nt,rn=(i,e=0,t=0)=>ni().setFromEuler(new vt(i,e,t)),vu=i=>new nt(i.x,-i.y,-i.z,i.w),Li=An(0,1,0);function Qf(i){i.updateMatrixWorld(!0);let e={},t={},n={},r={};i.traverse(a=>{a.isBone&&(e[a.name]=a,t[a.name]=a.getWorldQuaternion(ni()),n[a.name]=a.getWorldPosition(An()),r[a.name]=a.position.clone())});function s(a,c){let h=e[a];h.quaternion.copy(h.parent.getWorldQuaternion(ni()).invert()).multiply(c).multiply(t[a]),h.updateMatrixWorld(!0)}let o=a=>e[a].getWorldPosition(An()),l=e.Root;return(a,c,h,u,f,d)=>{i.scale.setScalar(1),i.position.setScalar(0),i.quaternion.identity(),i.updateMatrixWorld(!0);let{block:g,counter:x,wind:m,kill:p}=an(h),y=a.rotation.y,_=h*2.55/.263,v=j((h-.64)/.106),S=h<=.64?Math.min(4,(_-.19)/.545):4+Math.max(0,(d-5.4)/.57),w=h>.64?j((d-5.36)/.31)*(1-j((d-7.28)/.4)):j(_/.45)*(1-j((_-2.03)/.44)),A=Math.sin(Math.PI*S)*w,E=j((h-.432)/.091),M=j((h-.493)/.099),b=j((h-.595)/.043),C=Ht(h,.184,.271,.344),F=j(h/.17),V=a.position.clone();if(c){let T=Rt((_-.13)/2.28),R=.86*(.56*T+.44*T*T*(3-2*T));V.copy(f).addScaledVector(u.dir,R-.008*g-.068*x-.061*E+.122*M-.004*b)}if(c&&h>.64){let T=Rt((d-5.32)/2.43);V.copy(f).addScaledVector(u.dir,.917+1.083*(.63*T+.37*T*T*(3-2*T)))}function W(T){return T=T.clone().sub(V).applyAxisAngle(Li,-y),T.x*=-1,T}let B=c?rn(.064*F+.135*g-.15*x-.17*E+.47*M+.08*b,.084*A+.22*g-.22*E+.64*M,-.046*A):vu(a.spine.quaternion);c&&B.slerp(rn(.064*w,.084*A,-.046*A),v);let U=u.f,H=[],O=n.Foot1.y,ie=c?U:j(h/.225),oe=j((h-.11)/.16),me=u.yaw+(c?0:Math.PI);for(let T of[-1,1]){let R="Foot"+T,D=An(-n[R].x,O,0).applyAxisAngle(Li,a.home).add(f);if(c){let z=D.clone(),N=0;for(let[ce,J]of T<0?[[0,.183],[2,.722],[4,1.29],[6,2]]:[[1,.447],[3,1.006],[5,1.64],[7,2]]){let fe=Rt((S-ce)/.9),Re=D.clone().addScaledVector(u.dir,J);if(z.lerp(Re,fe*fe*(3-2*fe)),fe>0&&fe<1){N=.132*Ht(fe,0,.27,.63)-.086*Ht(fe,.63,.8,1);let de=An(0,-O,N>0?.162:-.08);z.add(de.clone().sub(de.clone().applyQuaternion(rn(N))).applyAxisAngle(Li,me)),z.y+=.035*Math.sin(Math.PI*fe)**2}}H.push({side:T,target:W(z),q:rn(N)})}else{let z=An(-T*.121,O,T*.091).applyAxisAngle(Li,me).add(f),N=j((ie-(T===1?0:.45))/.55),ce=D.lerp(z,N);ce.y+=.055*Math.sin(Math.PI*N)**2;let J=a.home+Math.atan2(Math.sin(me-a.home),Math.cos(me-a.home))*N;H.push({side:T,target:W(ce),q:rn(0,y-J)})}}let Q=n.Root.clone();c?(Q.y+=.046*v+.042*j((d-7.42)/.44),Q.x+=.064*A,Q.y-=.042*j(_/.47)+.018*w*Math.cos(2*Math.PI*S)+.028*g+.026*x-.013*E+.062*M-.003*b):(Q.y+=Math.min(0,a.spine.position.y-a.rest)*.48-.022*oe,Q.z=-.36*(.13*x-.082*g));for(let{side:T,target:R}of H){let D=n["Thigh"+T].clone().sub(n.Root).add(Q).sub(R);Q.y=Math.min(Q.y,R.y+Math.sqrt(Math.max(.02,(c?.6175:.454)**2-D.x**2-D.z**2)))}l.position.copy(r.Root).add(Q.sub(n.Root)),s("Root",ni()),s("Spine",B),s("Head",B.clone().multiply(vu(a.head.quaternion)));let De=[];for(let{side:T,target:R,q:D}of H){let z="Thigh"+T,N="Shin"+T,ce="Foot"+T,J=n[N].clone().sub(n[z]),fe=n[ce].clone().sub(n[N]),Re=R.clone().sub(o(z)),de=Re.clone().normalize(),Te=(J.lengthSq()-fe.lengthSq()+Re.lengthSq())/(2*Re.length()),Xe=An(T*.18,0,1),Be=Xe.addScaledVector(de,-de.dot(Xe)).normalize().multiplyScalar(Math.sqrt(Math.max(0,J.lengthSq()-Te*Te))).addScaledVector(de,Te),Ne=ni().setFromUnitVectors(J.normalize(),Be.clone().normalize());s(z,Ne),s(N,ni().setFromUnitVectors(fe.normalize(),Re.sub(Be).normalize())),s(ce,D),De.push(new vt().setFromQuaternion(Ne).x)}s("Front",rn(Math.min(0,...De)*.96)),s("Back",rn(Math.max(0,...De)*.85));let we=c?B.clone().multiply(rn(-.19*F-.27*A+(-.48*E+.51*M)*(1-v),0,.18)):B.clone().multiply(vu(a["arm-1"].quaternion)).multiply(rn(0,0,.13));if(s("UpperArm1",we),s("Forearm1",we.multiply(c?rn(-.38*F+(-.43*E+.27*M)*(1-v)):vu(a["fore-1"].quaternion))),c){let R=e.Hammer_socket;R.position.copy(r.Hammer_socket).addScaledVector(Li.clone().applyQuaternion(t.HammerHand.clone().invert()),.46);let D=u.stop.clone().addScaledVector(u.dir,.782).setY(.665),z=u.clash.clone().lerp(D,E),N=An(85*1.28/990,131*1.28/990+.46,0),ce=Rt((h-.512)/.08),J=ce*ce*(1.7-.7*ce),fe=.21+.048*A-.74*C+1.08*g+.29*x-1.09*j((h-.428)/.059)+1.94*J+.06*b,Re=.18+.29*g+.65*E-.55*J,de=rn(fe).multiply(rn(0,0,-Re)).multiply(rn(0,-Math.PI/2));de.slerp(rn(.21+.048*A).multiply(rn(0,0,-.18)).multiply(rn(0,-Math.PI/2)),v);let Te=An(-.39-.063*x,.692+.049*F+.025*A+.595*C+.127*x,.227+.06*A-.17*C),Xe=W(z).sub(N.clone().applyQuaternion(de));Te.lerp(Xe,g),Te.lerp(An(-.43,1.32,.14),E);let Be=W(D).sub(N.clone().applyQuaternion(rn(1.06).multiply(rn(0,0,-.28)).multiply(rn(0,-Math.PI/2))));Te.lerp(Be,j((h-.542)/.05)),Te.lerp(An(-.39,.741+.025*A,.227+.06*A),v);let Ne=o("UpperArm-1"),Je=n["Forearm-1"].clone().sub(n["UpperArm-1"]),G=n.HammerHand.clone().sub(n["Forearm-1"]),Ce=Te.clone().sub(Ne),ke=Ct.clamp(Ce.length(),Math.abs(Je.length()-G.length())+.001,Je.length()+G.length()-.001);Ce.normalize();let Oe=(Je.lengthSq()-G.lengthSq()+ke*ke)/(2*ke),ge=An(.1+1.8*E-2.9*j((h-.564)/.028),-1,-.96+1.7*E-2*j((h-.564)/.028));ge.lerp(An(.1,-1,-.96),v);let xe=ge.addScaledVector(Ce,-ge.dot(Ce)).normalize().multiplyScalar(Math.sqrt(Math.max(0,Je.lengthSq()-Oe*Oe))).addScaledVector(Ce,Oe),ze=j((h-.435)/.085),Le=j((h-.505)/.087),Ke=j((h-.52)/.072),at=An(-.145,.014,.12).lerp(An(-.038,-.181,-.04),Le).normalize(),Z=An(.02,Math.cos(.18+2.3*Ke),Math.sin(.18+2.3*Ke)).normalize(),_t=j((h-.572)/.02),lt=xe.clone().normalize(),gt=Ce.multiplyScalar(ke).sub(xe).normalize();lt.lerp(at,ze*(1-_t)).normalize(),gt.lerp(Z,ze*(1-_t)).normalize(),s("UpperArm-1",ni().setFromUnitVectors(Je.normalize(),lt)),s("Forearm-1",ni().setFromUnitVectors(G.normalize(),gt)),s("HammerHand",de),i.scale.x=-1,i.position.copy(V),i.rotation.y=y,i.updateMatrixWorld(!0);let _e=(pt,sn)=>R.localToWorld(An(pt,sn,0).applyQuaternion(t.Hammer_socket.clone().invert())),We=_e(85*1.28/990,133*1.28/990),et=_e(0,-564*1.28/990);return{miss:We.distanceTo(z),tail:et.y,lowest:Math.min(o("Foot1").y,o("Foot-1").y),world:We,pitch:fe,wrist:o("HammerHand"),elbow:o("Forearm-1"),shoulder:o("UpperArm-1"),boots:[o("Foot1"),o("Foot-1")],contact:z}}let pe=a.arm1.rotation,K=B.clone().multiply(rn(pe.x*.64,-pe.y,-.24-pe.z*.53));s("UpperArm-1",K);let Y=K.clone().multiply(rn(1.45+a.fore1.rotation.x*.75-.61*(1-Math.max(g,x,m,p))));s("Forearm-1",Y);let he=o("SpearHand"),be=Li.clone().applyQuaternion(a.blade.getWorldQuaternion(ni())).applyAxisAngle(Li,-y);be.x*=-1;let Me=u.clash.clone().lerp(u.stop.clone().addScaledVector(u.dir,-.04).setY(.81),j((h-.365)/.061)),re=Math.max(g,x),Pe=W(Me).sub(he),I=Pe.length(),Fe=n.Pike_socket.clone().sub(n.SpearHand),ve=ni().setFromUnitVectors(Li,Pe.clone().normalize()),Se=Fe.clone().applyQuaternion(ve);be.lerp(Pe.clone().sub(Se).normalize(),re).normalize();let ye=ni().setFromUnitVectors(Li,be);if(re>.001){let T=Fe.clone().applyQuaternion(ye),R=Math.sqrt(Math.max(0,I**2-Fe.x**2-Fe.z**2))-Fe.y,D=T.addScaledVector(be,R),z=ni().setFromUnitVectors(D.normalize(),Pe.clone().normalize());ye.premultiply(ni().slerp(z,re))}s("SpearHand",ye);let se=e.Pike_socket,ee=.129;se.position.copy(r.Pike_socket).addScaledVector(Li.clone().applyQuaternion(t.SpearHand.clone().invert()),ee),i.scale.x=-1,i.position.copy(a.position),i.rotation.y=y,i.updateMatrixWorld(!0);let le=o("Pike_socket"),Ee=Li.clone().transformDirection(se.matrixWorld),Ie=Me.clone().sub(le),L=Ie.dot(Ee);return{distance:I,extension:ee,miss:Ie.addScaledVector(Ee,-L).length(),along:L,tail:le.y-.6912*Ee.y,lowest:Math.min(o("Foot1").y,o("Foot-1").y),hip:o("Root").y}}}var Di=(...i)=>new k(...i),Xt=()=>new nt,gi=(i,e=0,t=0)=>Xt().setFromEuler(new vt(i,e,t)),_u=i=>new nt(i.x,-i.y,-i.z,i.w),Kn=Di(0,1,0);function u0(i){i.updateMatrixWorld(!0);let e={},t={},n={},r={};i.traverse(a=>{a.isBone&&(e[a.name]=a,t[a.name]=a.getWorldQuaternion(Xt()),n[a.name]=a.getWorldPosition(Di()),r[a.name]=a.position.clone())});function s(a,c){let h=e[a];h.quaternion.copy(h.parent.getWorldQuaternion(Xt()).invert()).multiply(c).multiply(t[a]),h.updateMatrixWorld(!0)}let o=a=>e[a].getWorldPosition(Di()),l=e.Root;return(a,c,h,u,f)=>{i.scale.setScalar(1),i.position.setScalar(0),i.quaternion.identity(),i.updateMatrixWorld(!0);let{block:d,counter:g,wind:x,kill:m}=an(h),p=a.rotation.y,y=a.position.clone();function _(Pe){return Pe=Pe.clone().sub(y).applyAxisAngle(Kn,-p),Pe.x*=-1,Pe}let v=_u(a.spine.quaternion),S=[],w=n.Foot1.y,A=j(h/.225),E=j((h-.11)/.16),M=u.yaw+Math.PI;for(let Pe of[-1,1]){let I="Foot"+Pe,Fe=Di(-n[I].x,w,0).applyAxisAngle(Kn,a.home).add(f),ve=Di(-Pe*.121,w,Pe*.091).applyAxisAngle(Kn,M).add(f),Se=j((A-(Pe===1?0:.45))/.55),ye=Fe.lerp(ve,Se);ye.y+=.055*Math.sin(Math.PI*Se)**2;let se=a.home+Math.atan2(Math.sin(M-a.home),Math.cos(M-a.home))*Se;S.push({side:Pe,target:_(ye),q:gi(0,p-se)})}let b=n.Root.clone();b.y+=Math.min(0,a.spine.position.y-a.rest)*.48-.022*E,b.z=-.36*(.13*g-.082*d);for(let{side:Pe,target:I}of S){let Fe=n["Thigh"+Pe].clone().sub(n.Root).add(b).sub(I);b.y=Math.min(b.y,I.y+Math.sqrt(Math.max(.02,.454**2-Fe.x**2-Fe.z**2)))}l.position.copy(r.Root).add(b.sub(n.Root)),s("Root",Xt()),s("Spine",v),s("Head",v.clone().multiply(_u(a.head.quaternion)));let C=[];for(let{side:Pe,target:I,q:Fe}of S){let ve="Thigh"+Pe,Se="Shin"+Pe,ye="Foot"+Pe,se=n[Se].clone().sub(n[ve]),ee=n[ye].clone().sub(n[Se]),le=I.clone().sub(o(ve)),Ee=le.clone().normalize(),Ie=(se.lengthSq()-ee.lengthSq()+le.lengthSq())/(2*le.length()),L=Di(Pe*.18,0,1),T=L.addScaledVector(Ee,-Ee.dot(L)).normalize().multiplyScalar(Math.sqrt(Math.max(0,se.lengthSq()-Ie*Ie))).addScaledVector(Ee,Ie),R=Xt().setFromUnitVectors(se.normalize(),T.clone().normalize());s(ve,R),s(Se,Xt().setFromUnitVectors(ee.normalize(),le.sub(T).normalize())),s(ye,Fe),C.push(new vt().setFromQuaternion(R).x)}s("Front",gi(Math.min(0,...C)*.96)),s("Back",gi(Math.max(0,...C)*.85));let F=v.clone().multiply(_u(a["arm-1"].quaternion)).multiply(gi(0,0,.13));s("UpperArm1",F),s("Forearm1",F.multiply(_u(a["fore-1"].quaternion)));let V=a.arm1.rotation,W=v.clone().multiply(gi(V.x*.64,-V.y,-.24-V.z*.53));s("UpperArm-1",W);let B=W.clone().multiply(gi(1.45+a.fore1.rotation.x*.75-.61*(1-Math.max(d,g,x,m))));s("Forearm-1",B);let U=o("SpearHand"),H=Kn.clone().applyQuaternion(a.blade.getWorldQuaternion(Xt())).applyAxisAngle(Kn,-p);H.x*=-1;let O=u.clash.clone().lerp(u.riposte,j((h-.365)/.061)),ie=Math.max(d,g),oe=_(O).sub(U),me=oe.length(),Q=n.Pike_socket.clone().sub(n.SpearHand),De=Xt().setFromUnitVectors(Kn,oe.clone().normalize()),we=Q.clone().applyQuaternion(De);H.lerp(oe.clone().sub(we).normalize(),ie).normalize();let pe=Xt().setFromUnitVectors(Kn,H);if(ie>.001){let Pe=Q.clone().applyQuaternion(pe),I=Math.sqrt(Math.max(0,me**2-Q.x**2-Q.z**2))-Q.y,Fe=Pe.addScaledVector(H,I),ve=Xt().setFromUnitVectors(Fe.normalize(),oe.clone().normalize());pe.premultiply(Xt().slerp(ve,ie))}s("SpearHand",pe);let K=e.Pike_socket,Y=.129;K.position.copy(r.Pike_socket).addScaledVector(Kn.clone().applyQuaternion(t.SpearHand.clone().invert()),Y),i.scale.x=-1,i.position.copy(a.position),i.rotation.y=p,i.updateMatrixWorld(!0);let he=o("Pike_socket"),be=Kn.clone().transformDirection(K.matrixWorld),Me=O.clone().sub(he),re=Me.dot(be);return{pole:he,axis:be,hand:o("SpearHand"),distance:me,extension:Y,miss:Me.addScaledVector(be,-re).length(),along:re,tail:he.y-.6912*be.y,lowest:Math.min(o("Foot1").y,o("Foot-1").y),hip:o("Root").y}}}function h0(i,e){let t={},n={},r={};i.updateMatrixWorld(!0),i.traverse(g=>{g.isBone&&(t[g.name]=g,n[g.name]=g.getWorldQuaternion(Xt()),r[g.name]=g.getWorldPosition(Di()))});let s=e.tracks.map(g=>{let[x,m]=g.name.split(".");return[t[x][m],g.createInterpolant()]}),o=g=>t[g].getWorldPosition(Di());function l(g,x){let m=t[g];m.quaternion.copy(m.parent.getWorldQuaternion(Xt()).invert()).multiply(x).multiply(n[g]),m.updateMatrixWorld(!0)}function a(g,x){return r[x].clone().sub(r[g])}let c=a("Arm-1","Elbow-1"),h=a("Elbow-1","Hand-1");function u(g,x,m){let p=o("Arm-1"),y=g.clone().sub(p),_=c.length(),v=h.length(),S=Ct.clamp(y.length(),Math.abs(_-v)+.002,_+v-.002);y.normalize();let w=(_*_-v*v+S*S)/(2*S),A=Di(-.48,-.78,-.93),E=A.addScaledVector(y,-A.dot(y)).normalize().multiplyScalar(Math.sqrt(Math.max(0,_*_-w*w))).addScaledVector(y,w),M=(C,F,V)=>{let W=t[C].getWorldQuaternion(Xt()).multiply(n[C].clone().invert());l(C,W.slerp(Xt().setFromUnitVectors(F.clone().normalize(),V.clone().normalize()),m))};M("Arm-1",c,E),M("Elbow-1",h,y.multiplyScalar(S).sub(E));let b=o("Hand-1");return M("Hand-1",Kn,x(b)),b}function f(g,...x){for(let m=1;m<x.length;m++){let[p,y,_=0]=x[m-1],[v,S,w=0]=x[m];if(g>v)continue;let A=v-p,E=Rt((g-p)/A);return y+(S-y)*E*E*(3-2*E)+A*E*(1-E)*((1-E)*_-E*w)}return x.at(-1)[1]}function d(g,x,m){let p=o("Arm-1"),y=x.clone().sub(p).setY(0).normalize(),_=C=>y.clone().multiplyScalar(Math.cos(C)).addScaledVector(Kn,Math.sin(C)),v=Math.PI/180,S=f(g,[-.82,-36],[-.48,13],[-.26,-5,-175],[0,-70,-95],[.105,-75],[.28,-70])*v,w=f(g,[-.82,45],[-.39,78],[-.17,42,-355],[0,-13,-260],[.1,-26],[.28,-20])*v;function A(C,F){let V=t[C].getWorldQuaternion(Xt()).multiply(n[C].clone().invert());l(C,V.slerp(F,m))}A("Arm-1",Xt().setFromUnitVectors(c.clone().normalize(),_(S))),A("Elbow-1",Xt().setFromUnitVectors(h.clone().normalize(),_(w)));let E=f(g,[-.82,55],[-.37,108],[-.19,70,-360],[0,-27.9,-535],[.052,-41],[.16,-36],[.28,-37])*v,M=_(E),b=_(E+Math.PI/2);A("Hand-1",Xt().setFromRotationMatrix(new it().makeBasis(b,M,b.clone().cross(M))))}return(g,x,m,p,y)=>{i.position.setScalar(0),i.quaternion.identity();let _=m*2.55/.263,v=Math.min(5.32,.42+_*1.77);for(let[z,N]of s)z.fromArray(N.evaluate(v));i.updateMatrixWorld(!0);let{block:S,counter:w,wind:A}=an(m),E=j((m-.174)/.092),M=5.85*(m-.592),b=j((M+.88)/.37),C=j((m-.538)/.054),F=Rt((m-.295)/.049),V=j((m-.353)/.074),W=.055*S-.084*w+.078*C;function B(z,N){let ce=t[z],J=ce.parent.getWorldQuaternion(Xt());ce.quaternion.premultiply(J.clone().invert().multiply(N).multiply(J)),ce.updateMatrixWorld(!0)}let U=o("Neck"),H=gi(W,.037*w,0);B("Neck",H);for(let z of["BitTarget","ReinBridge"]){let N=t[z];N.position.copy(N.parent.worldToLocal(o(z).sub(U).applyQuaternion(H).add(U))),B(z,H)}B("Tail",gi(-.11*w,0,.14*S-.18*w+.13*C)),B("Switch",gi(0,0,.17*Ht(m,.36,.46,.59)));let O=o("Barrel").z-r.Barrel.z,ie=z=>z.clone().sub(y).applyAxisAngle(Kn,-p.course),oe=ie(p.clash),me=ie(p.finish),Q=E*(.12+.19*S-.2*w-.11*A+.43*C),De=gi(.04+.11*S-.18*w+.25*C,-.18*E-.27*S+.29*A-.48*C,Q),we=f(M,[-.51,0],[-.235,.36,2.9],[0,1,1.3],[.09,1.06],[.28,.96]);De.slerp(gi(-.1+.31*we,-.24+.36*we,.03+.51*we),b);let pe=t.Spine.getWorldQuaternion(Xt()).multiply(n.Spine.clone().invert()),K=o("Arm1"),Y=o("Hand1"),he=t.Hand1.getWorldQuaternion(Xt()),be=o("Elbow1");l("Spine",pe.slerp(De,E));let Me=o("Arm1"),re=Y.clone().sub(Me),Pe=re.length(),I=be.distanceTo(K),Fe=be.distanceTo(Y),ve=Math.min(Pe,I+Fe-1e-4),Se=(I*I-Fe*Fe+ve*ve)/(2*ve);re.normalize();let ye=be.clone().sub(Me),se=ye.addScaledVector(re,-ye.dot(re)).normalize().multiplyScalar(Math.sqrt(Math.max(0,I*I-Se*Se))).addScaledVector(re,Se);B("Arm1",Xt().setFromUnitVectors(o("Elbow1").sub(Me).normalize(),se.clone().normalize())),B("Elbow1",Xt().setFromUnitVectors(o("Hand1").sub(o("Elbow1")).normalize(),re.multiplyScalar(ve).sub(se).normalize())),t.Hand1.quaternion.copy(t.Hand1.parent.getWorldQuaternion(Xt()).invert()).multiply(he),t.Hand1.updateMatrixWorld(!0),l("Head",gi(.2*E+.25*C,-.82*E,.11*C));let ee=(...z)=>{let N=Di(...z[0].slice(1));for(let ce=1;ce<z.length;ce++)N.lerp(Di(...z[ce].slice(1)),j((m-z[ce-1][0])/(z[ce][0]-z[ce-1][0])));return N},le=ee([.18,-.28,1.23,.157],[.271,-.401,1.31,.026],[.344,-.41,1.19,.193],[.372,-.41,1.19,.193],[.436,-.33,1.34,-.065],[.525,-.337,1.55,-.012]);le.z+=O,b<1&&u(le,z=>{let N=ee([.18,-.12,1,.14],[.277,-.76,.3,-.6],[.344,-.78,.1,-.68],[.363,-.78,.1,-.68],[.439,-.51,.48,-.5],[.536,-.1,.88,-.52]).normalize();return N.lerp(oe.clone().sub(z).normalize(),F*(1-V)).normalize(),N},E),b>0&&d(M,me,b);let Ee=Kn.clone().applyQuaternion(t["Hand-1"].getWorldQuaternion(Xt()).multiply(n["Hand-1"].clone().invert()));i.position.copy(y),i.rotation.y=p.course,i.updateMatrixWorld(!0);let Ie=Ee.applyAxisAngle(Kn,p.course),L=o("Hand-1"),T=m<.45?p.clash:p.finish,R=T.clone().sub(L).dot(Ie),D=L.clone().addScaledVector(Ie,R);return{wrist:L,elbow:o("Elbow-1"),shoulder:o("Arm-1"),axis:Ie,tip:L.clone().addScaledVector(Ie,.7161),world:D,along:R,miss:T.distanceTo(D),clock:v,boots:Object.entries(t).filter(([z])=>z.startsWith("Foot")).map(([z])=>[z,o(z)])}}}var Zf=$r+.64*5.85;var el=(...i)=>new k(...i),jr=()=>new nt,bu=el(0,1,0);function f0(i,e){let t={},n={},r={},s=[],o=l=>t[l].getWorldPosition(el());return i.updateMatrixWorld(!0),i.traverse(l=>{l.isBone&&(t[l.name]=l,n[l.name]=o(l.name),r[l.name]=l.getWorldQuaternion(jr()),s.push([l,l.position.clone(),l.quaternion.clone()]))}),(l,a,c,h,u,f)=>{for(let[g,x,m]of s)g.position.copy(x),g.quaternion.copy(m);let d=e(l,a,Math.min(c,.64),h,u);if(f>Zf){i.position.set(0,0,0),i.quaternion.identity(),i.updateMatrixWorld(!0);let{course:g}=h,x=Yr(g,l.home),m=f-Zf,p=j(m/1.08),y=t["Hand-1"],_=y.getWorldQuaternion(jr()).slerp(r["Hand-1"],p);for(let C of["Barrel","Rider"]){let F=t[C];F.position.copy(F.parent.worldToLocal(o(C).sub(el(0,0,1.83))))}for(let[C,F,V]of s)C.position.lerp(F,p),C.quaternion.slerp(V,p);i.updateMatrixWorld(!0),y.quaternion.copy(y.parent.getWorldQuaternion(jr()).invert()).multiply(_);let v=u.clone().add(el(0,0,1.83).applyAxisAngle(bu,g)),S=Ct.clamp((f-5.23)/2.39,0,1),w=C=>C<.12?C*C/.24:C-.06,A=S<.5?w(S)/.88:1-w(1-S)/.88,E=v.clone().lerp(h.b,A),M=g+x*A,b=.009*Math.sin(Math.PI*S)**2*Math.sin(6*Math.PI*(f-5.23)/.76);E.y+=b;for(let[C,F]of["Hind-1","Fore-1","Hind1","Fore1"].entries()){let V=0,W=0;for(let we=0;we<3;we++){let pe=Ct.clamp((f-5.23-.19*C-.76*we)/.3,0,1);V+=j(pe)/3,W+=Math.sin(Math.PI*pe)**2}let B=[F,"Upper"+F,"Joint"+F,"Fetlock"+F,"Foot"+F],U=B.map(we=>n[we]),H=(we,pe)=>U[4].clone().applyAxisAngle(bu,pe).add(we),O=H(v,g).lerp(H(h.b,l.home),V).sub(E).applyAxisAngle(bu,-M);O.y+=.083*W;let ie=O.clone().sub(U[4]),oe=jr().setFromEuler(new vt(.21*W,x*(V-A),0)),me=[o(F),U[1].clone().addScaledVector(ie,.2),U[2].clone().addScaledVector(ie,.5).add(el(0,0,(C%2?.08:-.08)*W)),U[3].clone().sub(U[4]).applyQuaternion(oe).add(O),O],Q=j(m/.35),De=B.map(we=>[o(we),t[we].getWorldQuaternion(jr())]);B.forEach((we,pe)=>{let K=t[we],Y=pe===4?oe:jr().setFromUnitVectors(U[pe+1].clone().sub(U[pe]).normalize(),me[pe+1].clone().sub(me[pe]).normalize());K.position.copy(K.parent.worldToLocal(De[pe][0].lerp(me[pe],Q))),K.quaternion.copy(K.parent.getWorldQuaternion(jr()).invert()).multiply(De[pe][1].slerp(Y.multiply(r[we]),Q)),K.updateMatrixWorld(!0)})}i.position.copy(E),i.rotation.y=M,i.updateMatrixWorld(!0),d.wrist=o("Hand-1"),d.elbow=o("Elbow-1"),d.shoulder=o("Arm-1"),d.axis=bu.clone().applyQuaternion(y.getWorldQuaternion(jr()).multiply(r["Hand-1"].clone().invert())),d.tip=d.wrist.clone().addScaledVector(d.axis,.7161),d.boots=d.boots.map(([C])=>[C,o(C)])}return d.lowest=Math.min(...d.boots.map(([,g])=>g.y)),d}}var Ho=(...i)=>new k(...i),ki=()=>new nt,Vo=(i,e=0,t=0)=>ki().setFromEuler(new vt(i,e,t)),Mu=i=>new nt(i.x,-i.y,-i.z,i.w),wr=Ho(0,1,0);function d0(i){i.updateMatrixWorld(!0);let e={},t={},n={},r={};i.traverse(a=>{a.isBone&&(e[a.name]=a,t[a.name]=a.getWorldQuaternion(ki()),n[a.name]=a.getWorldPosition(Ho()),r[a.name]=a.position.clone())});function s(a,c){let h=e[a];h.quaternion.copy(h.parent.getWorldQuaternion(ki()).invert()).multiply(c).multiply(t[a]),h.updateMatrixWorld(!0)}let o=a=>e[a].getWorldPosition(Ho()),l=e.Root;return(a,c,h,u)=>{i.scale.setScalar(1),i.position.setScalar(0),i.quaternion.identity(),i.updateMatrixWorld(!0);let{block:f,counter:d,wind:g,kill:x}=an(c),m=a.rotation.y,p=a.position.clone();function y(re){return re=re.clone().sub(p).applyAxisAngle(wr,-m),re.x*=-1,re}let _=Mu(a.spine.quaternion),v=[],S=n.Foot1.y,w=j(c/.225),A=j((c-.11)/.16),E=h.yaw+Math.PI;for(let re of[-1,1]){let Pe="Foot"+re,I=Ho(-n[Pe].x,S,0).applyAxisAngle(wr,a.home).add(u);{let Fe=Ho(-re*.121,S,re*.091).applyAxisAngle(wr,E).add(u),ve=j((w-(re===1?0:.45))/.55),Se=I.lerp(Fe,ve);Se.y+=.055*Math.sin(Math.PI*ve)**2;let ye=a.home+Math.atan2(Math.sin(E-a.home),Math.cos(E-a.home))*ve;v.push({side:re,target:y(Se),q:Vo(0,m-ye)})}}let M=n.Root.clone();M.y+=Math.min(0,a.spine.position.y-a.rest)*.48-.022*A,M.z=-.36*(.13*d-.082*f);for(let{side:re,target:Pe}of v){let I=n["Thigh"+re].clone().sub(n.Root).add(M).sub(Pe);M.y=Math.min(M.y,Pe.y+Math.sqrt(Math.max(.02,.454**2-I.x**2-I.z**2)))}l.position.copy(r.Root).add(M.sub(n.Root)),s("Root",ki()),s("Spine",_),s("Head",_.clone().multiply(Mu(a.head.quaternion)));let b=[];for(let{side:re,target:Pe,q:I}of v){let Fe="Thigh"+re,ve="Shin"+re,Se="Foot"+re,ye=n[ve].clone().sub(n[Fe]),se=n[Se].clone().sub(n[ve]),ee=Pe.clone().sub(o(Fe)),le=ee.clone().normalize(),Ee=(ye.lengthSq()-se.lengthSq()+ee.lengthSq())/(2*ee.length()),Ie=Ho(re*.18,0,1),L=Ie.addScaledVector(le,-le.dot(Ie)).normalize().multiplyScalar(Math.sqrt(Math.max(0,ye.lengthSq()-Ee*Ee))).addScaledVector(le,Ee),T=ki().setFromUnitVectors(ye.normalize(),L.clone().normalize());s(Fe,T),s(ve,ki().setFromUnitVectors(se.normalize(),ee.sub(L).normalize())),s(Se,I),b.push(new vt().setFromQuaternion(T).x)}s("Front",Vo(Math.min(0,...b)*.96)),s("Back",Vo(Math.max(0,...b)*.85));let C=_.clone().multiply(Mu(a["arm-1"].quaternion)).multiply(Vo(0,0,.13));s("UpperArm1",C),s("Forearm1",C.multiply(Mu(a["fore-1"].quaternion)));let F=a.arm1.rotation,V=_.clone().multiply(Vo(F.x*.64,-F.y,-.24-F.z*.53));s("UpperArm-1",V);let W=V.clone().multiply(Vo(1.45+a.fore1.rotation.x*.75-.61*(1-Math.max(f,d,g,x))));s("Forearm-1",W);let B=o("SpearHand"),U=wr.clone().applyQuaternion(a.blade.getWorldQuaternion(ki())).applyAxisAngle(wr,-m);U.x*=-1;let H=h.staff.blockPoint.clone().lerp(h.staff.parry,j((c-.365)/.063)),O=Math.max(f,d),ie=y(H).sub(B),oe=ie.length(),me=n.Pike_socket.clone().sub(n.SpearHand),Q=ki().setFromUnitVectors(wr,ie.clone().normalize()),De=me.clone().applyQuaternion(Q);U.lerp(ie.clone().sub(De).normalize(),O).normalize();let we=ki().setFromUnitVectors(wr,U);if(O>.001){let re=me.clone().applyQuaternion(we),Pe=Math.sqrt(Math.max(0,oe**2-me.x**2-me.z**2))-me.y,I=re.addScaledVector(U,Pe),Fe=ki().setFromUnitVectors(I.normalize(),ie.clone().normalize());we.premultiply(ki().slerp(Fe,O))}s("SpearHand",we);let pe=e.Pike_socket,K=.187-.09*f+.148*d-.16*Ht(c,.37,.403,.435);pe.position.copy(r.Pike_socket).addScaledVector(wr.clone().applyQuaternion(t.SpearHand.clone().invert()),K),i.scale.x=-1,i.position.copy(a.position),i.rotation.y=m,i.updateMatrixWorld(!0);let Y=o("Pike_socket"),he=wr.clone().transformDirection(pe.matrixWorld),be=H.clone().sub(Y),Me=be.dot(he);return{distance:oe,extension:K,miss:be.addScaledVector(he,-Me).length(),along:Me,tail:Y.y-.6912*he.y,lowest:Math.min(o("Foot1").y,o("Foot-1").y),hip:o("Root").y}}}var Nt=(...i)=>new k(...i),Su=()=>new nt,Bn=(i,e=0,t=0)=>Su().setFromEuler(new vt(i,e,t)),Go=Nt(0,1,0);function p0(i){i.updateMatrixWorld(!0);let e={},t={},n={},r={};i.traverse(a=>{a.isBone&&(e[a.name]=a,t[a.name]=a.getWorldQuaternion(Su()),n[a.name]=a.getWorldPosition(Nt()),r[a.name]=a.position.clone())});let s=a=>e[a].getWorldPosition(Nt());function o(a,c,h=Nt()){let u=e[a],f=u.parent.getWorldQuaternion(Su()).invert();u.position.copy(r[a]).add(h.applyQuaternion(f)),u.quaternion.copy(f).multiply(c).multiply(t[a]),u.updateMatrixWorld(!0)}let l=(a,c)=>Su().setFromUnitVectors(a.clone().normalize(),c.clone().normalize());return(a,c,h,u,f)=>{let d=Math.min(c,.64),g=(se,ee)=>j((f-se)/(ee-se)),x=g(4.79,5.64),m=g(6.82,7.81),p=Rt((f-5.28)/2.4)*5,y=g(5.25,5.59)*(1-g(7.32,7.68)),_=g(6.74,7.66),v=u.distanceTo(h.b);i.position.setScalar(0),i.quaternion.identity(),i.updateMatrixWorld(!0);let{block:S,counter:w}=an(d),A=(se,ee)=>j((d-se)/(ee-se)),E=A(.008,.12)*(1-m),M=A(.15,.264)*(1-x),b=A(.43,.537)*(1-x),C=A(.526,.615)*(1-x),F=A(.593,.64)*(1-x),V=(d-.018)/.058,W=E*(1-M)*(1-x),B=Math.cos(Math.PI*(V-.43))*W+y*Math.sin(Math.PI*p),U=h.yaw,H=Math.atan2(Math.sin(a.home-U),Math.cos(a.home-U)),O=Bn(0,H*(1-A(.028,.19)+_)),ie=.44*(.55*Rt(V/4)+.45*j(V/4)),oe=Nt(.032*B-.043*w,0,ie+.043*S-.044*w-.026*b+.097*C);c>.64&&(oe.z=.511+(v-.511)*(.72*g(5.04,7.62)+.28*Rt(p/4.35)));let me=[],Q=.014*E+.009*W*Math.sin(V*Math.PI)**2+.02*M+.023*S+.014*w-.012*b+.065*C;for(let se of[-1,1]){let ee="Foot"+se,le=n[ee].clone().applyAxisAngle(Go,H),Ee=0,Ie=H;for(let[T,R]of se<0?[[0,.085],[2,.318]]:[[1,.226],[3,.552]]){let D=Rt((V-T)/.91),z=D*D*(3-2*D);le.lerp(n[ee].clone().add(Nt(se*.012,0,R)),z),Ie*=1-z,Ee+=Math.sin(Math.PI*D)**2}for(let[T,R]of se<0?[[0,.73],[2,1.16],[4,v]]:[[1,.95],[3,v]]){let D=Rt((p-T)/.91),z=D*D*(3-2*D),N=n[ee].clone();T>=3?(N.applyAxisAngle(Go,H),Ie=H*z):N.x+=se*.012,N.z+=R,le.lerp(N,z),Ee+=Math.sin(Math.PI*D)**2}le.y+=.047*Ee,me.push({s:se,target:le,lift:Ee,turn:Ie});let L=n["Thigh"+se].clone().applyQuaternion(O).add(oe).sub(le);Q=Math.max(Q,L.y-Math.sqrt(.624**2-L.x*L.x-L.z*L.z))}oe.y=-Q,o("Root",O,oe);let De=O.clone().multiply(Bn(.058*E+.16*S-.13*w-.08*b+.46*C+.07*F,-.044*B-.34*S+.18*w+.24*b-.67*C,.042*B+.08*w));o("Prelate",De),o("Portrait",Bn(.04*E+.12*C,H*(1-A(.004,.098)+_)-.1*S-.07*C));for(let{s:se,target:ee,lift:le,turn:Ee}of me){let Ie="Thigh"+se,L="Shin"+se,T="Foot"+se,R=n[L].clone().sub(n[Ie]),D=n[T].clone().sub(n[L]),z=ee.clone().sub(s(Ie)),N=z.clone().normalize(),ce=(R.lengthSq()-D.lengthSq()+z.lengthSq())/(2*z.length()),J=Nt(.018*se,0,1).applyQuaternion(O),fe=J.addScaledVector(N,-N.dot(J)).normalize().multiplyScalar(Math.sqrt(Math.max(0,R.lengthSq()-ce*ce))).addScaledVector(N,ce);o(Ie,l(R.clone().applyQuaternion(O),fe).multiply(O)),o(L,l(D.clone().applyQuaternion(O),z.sub(fe)).multiply(O)),o(T,Bn(0,Ee));let de=1.65*Math.max(0,ee.clone().sub(oe).applyQuaternion(O.clone().invert()).z-n[T].z)+.06*le+.046*E;o("Robe"+se,O.clone().multiply(Bn(-de)),Nt(-.023*B,Q+.029*E+.05*le,0)),o("Stole"+se,O.clone().multiply(Bn(-de-.03*E,0,se*.024*E)),Nt(0,Q*.55,0)),o("Fringe"+se,O.clone().multiply(Bn(-de-.05*E-.045*w-.09*C)))}o("RearHem",O.clone().multiply(Bn(.13*E)),Nt(0,Q+.014*E,0)),o("Mantle",O.clone().multiply(Bn(.08*E+.085*C)),Nt(0,Q+.025*E,.06*C)),o("Train",O.clone().multiply(Bn(.17*E+.06*C)));for(let se of[-1,1])o("Wing"+se,O.clone().multiply(Bn(.09*E+.06*C,0,.045*se*E)));let we=De.clone().multiply(Bn(-.18*E+.14*B-.24*b+.51*C,0,-.12*E));o("Sleeve-1",we),o("Forearm-1",we.clone().multiply(Bn(-.38*E-.22*w)));let pe=A(.369,.438),K=A(.524,.604),Y=A(.539,.612),he=n.Forearm1.clone().sub(n.Sleeve1),be=n.Grip.clone().sub(n.Forearm1),Me=he.clone().normalize().lerp(Nt(.54,-.44,.71),E).lerp(Nt(.33,-.2,.92),S).lerp(Nt(.62,-.26,.74),pe).lerp(Nt(.62,.71,.33),b).lerp(Nt(.32,-.4,.83),K),re=be.clone().normalize().lerp(Nt(.45,.32,.89),E).lerp(Nt(.58,.04,.81),S).lerp(Nt(.57,.23,.8),pe).lerp(Nt(.53,.51,.68),b).lerp(Nt(.53,-.28,.77),Y);for(let[se,ee,le]of[[Me,Nt(.54,-.44,.71),he],[re,Nt(.45,.32,.89),be]])se.lerp(ee,x).lerp(le.clone().normalize(),m);o("Sleeve1",l(he,Me).premultiply(O)),o("Forearm1",l(be,re).premultiply(O)),e.Grip.position.copy(r.Grip),e.Grip.updateMatrixWorld(!0);let Pe=(.264*A(.055,.254)+.013*A(.41,.533))*(1-m),I=e.Cross_staff;I.position.copy(r.Cross_staff).addScaledVector(Go.clone().applyQuaternion(t.Grip.clone().invert()),Pe);let Fe=h.aim.clone().sub(u).applyAxisAngle(Go,-U);for(let se=0;se<4;se++){let ee=s("Grip"),le=Nt(0,1,0).lerp(Nt(-.04,.998,.025),E).lerp(Nt(-.22,.95,.18),A(.205,.275)).lerp(Nt(-.54,.01,.84),S).lerp(Nt(-.13,.99,.04),pe).lerp(Nt(-.18,.86,-.49),b).normalize(),Ee=Fe.clone().sub(ee).normalize();le.lerp(Ee,A(.542,.605)).normalize().applyAxisAngle(Nt(1,0,0),.31*F).lerp(Nt(.12,.99,.05),x).normalize().lerp(Go,m).normalize().applyQuaternion(O);let Ie=ee.clone().sub(s("Forearm1"));Ie.addScaledVector(le,-le.dot(Ie)).normalize(),o("Grip",l(Go,le).multiply(Bn(0,H*_)),Ie.multiplyScalar(.011))}I.quaternion.copy(t.Grip.clone().invert().multiply(Bn(0,.99*A(.46,.57)*(1-x))).multiply(t.Cross_staff)),i.rotation.y=U,i.position.copy(u),i.updateMatrixWorld(!0);let ve=s("Grip"),Se=s("Strike"),ye=Se.clone().sub(ve).normalize();return{world:Se,wrist:ve,axis:ye,elbow:s("Forearm1"),shoulder:s("Sleeve1"),tail:ve.y-(.942-Pe)*ye.y,boots:[s("Foot1"),s("Foot-1")],blockPoint:ve.clone().addScaledVector(ye,.33),parry:ve.clone().addScaledVector(ye,-.19),slide:Pe,aim:h.aim}}}var qo=(...i)=>new k(...i),Fi=()=>new nt,Wo=(i,e=0,t=0)=>Fi().setFromEuler(new vt(i,e,t)),wu=i=>new nt(i.x,-i.y,-i.z,i.w),Tr=qo(0,1,0);function m0(i){i.updateMatrixWorld(!0);let e={},t={},n={},r={};i.traverse(a=>{a.isBone&&(e[a.name]=a,t[a.name]=a.getWorldQuaternion(Fi()),n[a.name]=a.getWorldPosition(qo()),r[a.name]=a.position.clone())});function s(a,c){let h=e[a];h.quaternion.copy(h.parent.getWorldQuaternion(Fi()).invert()).multiply(c).multiply(t[a]),h.updateMatrixWorld(!0)}let o=a=>e[a].getWorldPosition(qo()),l=e.Root;return(a,c,h,u)=>{i.scale.setScalar(1),i.position.setScalar(0),i.quaternion.identity(),i.updateMatrixWorld(!0);let{block:f,counter:d,wind:g,kill:x}=an(c),m=a.rotation.y,p=a.position.clone();function y(re){return re=re.clone().sub(p).applyAxisAngle(Tr,-m),re.x*=-1,re}let _=wu(a.spine.quaternion),v=[],S=n.Foot1.y,w=j(c/.225),A=j((c-.11)/.16),E=h.yaw+Math.PI;for(let re of[-1,1]){let Pe="Foot"+re,I=qo(-n[Pe].x,S,0).applyAxisAngle(Tr,a.home).add(u);{let Fe=qo(-re*.121,S,re*.091).applyAxisAngle(Tr,E).add(u),ve=j((w-(re===1?0:.45))/.55),Se=I.lerp(Fe,ve);Se.y+=.055*Math.sin(Math.PI*ve)**2;let ye=a.home+Math.atan2(Math.sin(E-a.home),Math.cos(E-a.home))*ve;v.push({side:re,target:y(Se),q:Wo(0,m-ye)})}}let M=n.Root.clone();M.y+=Math.min(0,a.spine.position.y-a.rest)*.48-.022*A,M.z=-.36*(.13*d-.082*f);for(let{side:re,target:Pe}of v){let I=n["Thigh"+re].clone().sub(n.Root).add(M).sub(Pe);M.y=Math.min(M.y,Pe.y+Math.sqrt(Math.max(.02,.454**2-I.x**2-I.z**2)))}l.position.copy(r.Root).add(M.sub(n.Root)),s("Root",Fi()),s("Spine",_),s("Head",_.clone().multiply(wu(a.head.quaternion)));let b=[];for(let{side:re,target:Pe,q:I}of v){let Fe="Thigh"+re,ve="Shin"+re,Se="Foot"+re,ye=n[ve].clone().sub(n[Fe]),se=n[Se].clone().sub(n[ve]),ee=Pe.clone().sub(o(Fe)),le=ee.clone().normalize(),Ee=(ye.lengthSq()-se.lengthSq()+ee.lengthSq())/(2*ee.length()),Ie=qo(re*.18,0,1),L=Ie.addScaledVector(le,-le.dot(Ie)).normalize().multiplyScalar(Math.sqrt(Math.max(0,ye.lengthSq()-Ee*Ee))).addScaledVector(le,Ee),T=Fi().setFromUnitVectors(ye.normalize(),L.clone().normalize());s(Fe,T),s(ve,Fi().setFromUnitVectors(se.normalize(),ee.sub(L).normalize())),s(Se,I),b.push(new vt().setFromQuaternion(T).x)}s("Front",Wo(Math.min(0,...b)*.96)),s("Back",Wo(Math.max(0,...b)*.85));let C=_.clone().multiply(wu(a["arm-1"].quaternion)).multiply(Wo(0,0,.13));s("UpperArm1",C),s("Forearm1",C.multiply(wu(a["fore-1"].quaternion)));let F=a.arm1.rotation,V=_.clone().multiply(Wo(F.x*.64,-F.y,-.24-F.z*.53));s("UpperArm-1",V);let W=V.clone().multiply(Wo(1.45+a.fore1.rotation.x*.75-.61*(1-Math.max(f,d,g,x))));s("Forearm-1",W);let B=o("SpearHand"),U=Tr.clone().applyQuaternion(a.blade.getWorldQuaternion(Fi())).applyAxisAngle(Tr,-m);U.x*=-1;let H=h.sword.blockPoint.clone().lerp(h.sword.parry,j((c-.365)/.063)),O=Math.max(f,d),ie=y(H).sub(B),oe=ie.length(),me=n.Pike_socket.clone().sub(n.SpearHand),Q=Fi().setFromUnitVectors(Tr,ie.clone().normalize()),De=me.clone().applyQuaternion(Q);U.lerp(ie.clone().sub(De).normalize(),O).normalize();let we=Fi().setFromUnitVectors(Tr,U);if(O>.001){let re=me.clone().applyQuaternion(we),Pe=Math.sqrt(Math.max(0,oe**2-me.x**2-me.z**2))-me.y,I=re.addScaledVector(U,Pe),Fe=Fi().setFromUnitVectors(I.normalize(),ie.clone().normalize());we.premultiply(Fi().slerp(Fe,O))}s("SpearHand",we);let pe=e.Pike_socket,K=.187+.23*f+.226*d-.16*Ht(c,.37,.403,.435);pe.position.copy(r.Pike_socket).addScaledVector(Tr.clone().applyQuaternion(t.SpearHand.clone().invert()),K),i.scale.x=-1,i.position.copy(a.position),i.rotation.y=m,i.updateMatrixWorld(!0);let Y=o("Pike_socket"),he=Tr.clone().transformDirection(pe.matrixWorld),be=H.clone().sub(Y),Me=be.dot(he);return{distance:oe,extension:K,miss:be.addScaledVector(he,-Me).length(),along:Me,tail:Y.y-.6912*he.y,lowest:Math.min(o("Foot1").y,o("Foot-1").y),hip:o("Root").y}}}var Nb=[[0,-.186,.679,.146,.31,-.91,.29,0,0,0,0,0],[.33,-.186,.679,.146,.31,-.91,.29,0,0,0,0,0],[.64,-.246,.711,.186,.39,-.78,.51,-.05,.02,.01,-.01,0],[.84,-.329,.838,.225,.34,-.32,.91,-.13,.025,.02,-.02,0],[.96,-.369,.935,.221,.32,.39,.86,-.17,.02,.02,-.025,0],[1.14,-.354,1.067,.197,.38,.87,.31,-.24,0,.04,-.025,.04],[1.34,-.305,1.137,.23,.22,.96,.17,-.23,-.02,.04,-.024,.05],[1.45,-.186,1.16,.341,-.14,.87,.49,.02,0,0,-.012,.05],[1.55,.012,1.126,.435,-.61,.36,.71,.49,.03,-.05,.008,.08],[1.66,.201,1.06,.394,-.81,.4,.42,.96,.08,-.1,.033,.09],[1.8,.297,1.037,.316,-.55,.8,.22,1.13,.09,-.12,.046,.08],[1.98,.284,1.055,.335,-.52,.83,.18,1.1,.08,-.11,.045,.075],[2.15,.226,1.117,.375,-.34,.89,.28,.97,.05,-.09,.036,.08],[2.32,.124,1.175,.409,.18,.86,.5,.7,.04,-.055,.018,.07],[2.45,-.013,1.158,.445,.66,.41,.63,.36,.04,-.01,0,.055],[2.56,-.183,1.093,.397,.74,.31,.59,.1,.07,.025,-.02,.05],[2.74,-.382,.986,.27,.64,.6,.48,-.23,.08,.055,-.04,.04],[2.88,-.402,.99,.218,.57,.72,.4,-.31,.06,.05,-.041,.035],[3.12,-.395,1.062,.165,.63,.73,.23,-.39,.015,.04,-.035,.08],[3.37,-.374,1.181,.088,.72,.56,-.42,-.46,-.06,.035,-.032,.27],[3.57,-.318,1.264,.02,.65,.04,-.76,-.54,-.115,-.025,-.025,.46],[3.72,-.232,1.316,.035,.44,-.43,-.79,-.48,-.14,-.11,-.014,.53],[3.81,-.165,1.352,.118,-.23,-.18,-.96,-.23,-.11,-.17,.006,.45],[3.88,-.078,1.344,.262,-.56,.62,-.54,.08,-.025,-.23,.025,.32],[3.95,.035,1.2,.454,-.58,.64,.5,.48,.13,-.28,.042,.19],[4.02,.141,.982,.526,-.27,.03,.96,.83,.32,-.28,.056,.11],[4.09,.235,.806,.496,.36,-.53,.77,1.04,.47,-.235,.069,.055],[4.19,.242,.687,.418,.48,-.79,.39,1.13,.55,-.18,.078,.02],[4.34,.213,.649,.37,.38,-.86,.34,1.13,.56,-.17,.076,.01],[4.6,.217,.668,.386,.44,-.82,.36,1.1,.53,-.17,.072,.01],[4.84,.218,.671,.386,.44,-.82,.36,1.09,.52,-.17,.071,.01]],Ob=[[0,0],[.17,.33],[.277,1.31],[.344,1.55],[.38,1.94],[.44,2.51],[.47,2.88],[.518,3.67],[.551,3.88],[.569,3.97],[.592,4.055],[.623,4.23],[.639,4.4]];function g0(i,e){let t=0;for(;t<i.length-2&&i[t+1][0]<e;)t++;let n=i[Math.max(0,t-1)],r=i[t],s=i[t+1],o=i[Math.min(t+2,i.length-1)],l=s[0]-r[0],a=Math.max(0,Math.min(1,(e-r[0])/l));function c(h,u,f,d){if(h===u||u===f)return 0;let g=(u[d]-h[d])/(u[0]-h[0]),x=(f[d]-u[d])/(f[0]-u[0]);return g*x<=0?0:2*g*x/(g+x)}return r.map((h,u)=>h+(s[u]-h)*a*a*(3-2*a)+l*a*(1-a)*((1-a)*c(n,r,s,u)-a*c(r,s,o,u)))}var Tu=(i,e)=>g0(Nb,e?i:g0(Ob,i)[1]);var Dn=(...i)=>new k(...i),Xo=()=>new nt,Zi=(i,e=0,t=0)=>Xo().setFromEuler(new vt(i,e,t)),x0=Dn(0,1,0);function y0(i){i.updateMatrixWorld(!0);let e={},t={},n={},r={};i.traverse(a=>{a.isBone&&(e[a.name]=a,t[a.name]=a.getWorldQuaternion(Xo()),n[a.name]=a.getWorldPosition(Dn()),r[a.name]=a.position.clone())});let s=a=>e[a].getWorldPosition(Dn());function o(a,c,h=Dn()){let u=e[a],f=u.parent.getWorldQuaternion(Xo()).invert();u.position.copy(r[a]).add(h.applyQuaternion(f)),u.quaternion.copy(f).multiply(c).multiply(t[a]),u.updateMatrixWorld(!0)}let l=(a,c)=>Xo().setFromUnitVectors(a.clone().normalize(),c.clone().normalize());return(a,c,h,u,f)=>{let d=Math.min(c,.639),g=(Le,Ke)=>j((f-Le)/(Ke-Le)),x=g(4.79,5.66),m=g(6.85,7.81),p=Rt((f-5.28)/2.4)*5,y=g(5.25,5.59)*(1-g(7.32,7.68)),_=g(6.74,7.66),v=u.distanceTo(h.b);i.position.setScalar(0),i.quaternion.identity(),i.updateMatrixWorld(!0);let S=h.solo,[w,A,E,M,b,C,F,V,W,B,U,H]=Tu(S?h.seconds:d,S);x&&(A+=(-.186-A)*x,E+=(.679-E)*x,M+=(.146-M)*x,b+=(.31-b)*x,C+=(-.91-C)*x,F+=(.29-F)*x,V*=1-x,W*=1-x,B*=1-x,U*=1-x,H*=1-x,E+=.05*y,M+=.05*y);let O=(Le,Ke)=>j((d-Le)/(Ke-Le)),ie=S?j(w/.6):O(.008,.12)*(1-m),oe=S?-1:(d-.018)/.058,me=S?0:ie*(1-O(.15,.264)),Q=Math.cos(Math.PI*(oe-.43))*me+y*Math.sin(Math.PI*p),De=S?0:h.yaw,we=S?0:Math.atan2(Math.sin(a.home-De),Math.cos(a.home-De)),pe=Zi(0,we*(1-O(.028,.19)+_)),K=.269*(.55*Rt(oe/4)+.45*j(oe/4)),Y=j((w-3.74)/.43)*(1-x),he=j((w-3.61)/.25),be=-W*(1-he)+(1-x)*he*(.08+.39*j((w-3.84)/.32)),Me=V*(1-.26*Y),re=Dn(.019*Q+U,0,K+(S?.035*Y:-.047*j((w-2.95)/.66)+.108*Y+.015*j((w-4.055)/.17)));f>=4.75545&&(re.z=.345+(v-.345)*(.72*g(5.04,7.62)+.28*Rt(p/4.35)));let Pe=[],I=.011*ie+.009*me*Math.sin(oe*Math.PI)**2+.032*Y+.018*y;for(let Le of[-1,1]){let Ke="Foot"+Le,at=n[Ke].clone().applyAxisAngle(x0,we),Z=0,_t=we;for(let[gt,_e]of Le<0?[[0,.085],[2,.158]]:[[1,.14],[3,.37]]){let We=Rt((oe-gt)/.91),et=We*We*(3-2*We);at.lerp(n[Ke].clone().add(Dn(Le*.012,0,_e)),et),_t*=1-et,Z+=Math.sin(Math.PI*We)**2}for(let[gt,_e]of Le<0?[[0,.61],[2,1.14],[4,v]]:[[1,.88],[3,v]]){let We=Rt((p-gt)/.91),et=We*We*(3-2*We),pt=n[Ke].clone();gt>=3?(pt.applyAxisAngle(x0,we),_t=we*et):pt.x+=Le*.012,pt.z+=_e,at.lerp(pt,et),Z+=Math.sin(Math.PI*We)**2}at.y+=.047*Z,Pe.push({s:Le,target:at,lift:Z,turn:_t});let lt=n["Leg"+Le].clone().applyQuaternion(pe).add(re).sub(at);I=Math.max(I,lt.y-Math.sqrt(.619**2-lt.x*lt.x-lt.z*lt.z))}re.y=-I,o("Root",pe,re);let Fe=pe.clone().multiply(Zi(be,0,B*(1-.6*Y))).multiply(Zi(0,Me));o("Body",Fe),o("Head",Zi(.4*W,we*(1-O(.004,.098)+_)+.15*V,.45*B));for(let{s:Le,target:Ke,lift:at,turn:Z}of Pe){let _t="Leg"+Le,lt="Shin"+Le,gt="Foot"+Le,_e=n[lt].clone().sub(n[_t]),We=n[gt].clone().sub(n[lt]),et=Ke.clone().sub(s(_t)),pt=et.clone().normalize(),sn=(_e.lengthSq()-We.lengthSq()+et.lengthSq())/(2*et.length()),qt=Dn(.018*Le,0,1).applyQuaternion(pe),Fn=qt.addScaledVector(pt,-pt.dot(qt)).normalize().multiplyScalar(Math.sqrt(Math.max(0,_e.lengthSq()-sn*sn))).addScaledVector(pt,sn);o(_t,l(_e.clone().applyQuaternion(pe),Fn).multiply(pe)),o(lt,l(We.clone().applyQuaternion(pe),et.sub(Fn)).multiply(pe)),o(gt,Zi(0,Z))}let ve=pe.clone().multiply(Zi(.18*ie+.12*Y));o("Mantle",ve,Dn(0,I+.012*ie,0)),o("Train",ve.clone().multiply(Zi(.08*ie)));for(let Le of[-1,1])o("Wing"+Le,ve,Dn(0,0,-.045*ie));let Se=Math.sin(Math.PI*(oe-.44))*me+y*Math.sin(Math.PI*p),ye=pe.clone().multiply(Zi(.22*Se+.19*V,0,.09*ie+H));o("Arm1",ye),o("Forearm1",ye.clone().multiply(Zi(-.11*ie)));let se=s("Arm-1"),ee=n["Forearm-1"].clone().sub(n["Arm-1"]),le=n.Weapon.clone().sub(n["Forearm-1"]),Ee=Dn(A,E,M+.025*Se+.025*Y+(1-x)*.043*j((w-4.055)/.19)-(S?0:.088*Ht(w,3.84,4.03,4.3))).applyQuaternion(pe).add(Dn(.019*Q,-I,re.z)).sub(se),Ie=Math.min(Ee.length(),ee.length()+le.length()-8e-4),L=Ee.normalize(),T=(ee.lengthSq()-le.lengthSq()+Ie*Ie)/(2*Ie),R=Dn(-.7,-.95,-.55).applyQuaternion(pe),D=R.addScaledVector(L,-R.dot(L)).normalize().multiplyScalar(Math.sqrt(Math.max(0,ee.lengthSq()-T**2))).addScaledVector(L,T),z=L.multiplyScalar(Ie).sub(D);o("Arm-1",l(ee.clone().applyQuaternion(pe),D).multiply(pe));let N=S?0:Ht(w,3.94,4.055,4.17),ce=Dn(b-.363*N,C-.025*N,F).normalize().applyQuaternion(pe),J=Zi(-.305,0,.32),fe=l(le,z),Re=Dn(0,-1,0).applyQuaternion(J).applyQuaternion(fe),de=z.clone().normalize(),Te=Re.clone().projectOnPlane(de).normalize(),Xe=ce.clone().projectOnPlane(de).normalize(),Be=Math.atan2(de.dot(Te.clone().cross(Xe)),Te.dot(Xe));if(w>3.91&&w<4.32){let Le=j((w-3.91)/.08)*(1-j((w-4.22)/.1)),Ke=-3.14+2.58*j((w-3.98)/.235);Be+=Le*Math.atan2(Math.sin(Ke-Be),Math.cos(Ke-Be))}fe.premultiply(Xo().setFromAxisAngle(de,Be));let Ne=ce.clone().applyQuaternion(fe.clone().invert()),Je=le.clone().normalize(),G=Je.clone().cross(Dn(0,-1,0).applyQuaternion(J)).normalize(),Ce=Math.atan2(Je.clone().cross(Ne).dot(G),Je.dot(Ne)),ke=Math.max(0,.56-Ce);fe.multiply(Xo().setFromAxisAngle(G,-ke)),o("Forearm-1",fe);let Oe=fe.clone().multiply(J);Oe.premultiply(l(Dn(0,-1,0).applyQuaternion(Oe),ce)),o("Sword_hand",Oe),i.rotation.y=De,i.position.copy(u),i.updateMatrixWorld(!0);let ge=s("Weapon"),xe=s("Point"),ze=xe.clone().sub(ge).normalize();return{world:xe,sec:w,hips:s("Pelvis"),neck:s("Head"),direction:h.dir,wrist:ge,axis:ze,tail:xe.y,boots:[s("Foot1"),s("Foot-1")],blockPoint:ge.clone().addScaledVector(ze,.33),parry:ge.clone().addScaledVector(ze,.28),aim:h.aim}}}var $o=(...i)=>new k(...i),Ui=()=>new nt,Yo=(i,e=0,t=0)=>Ui().setFromEuler(new vt(i,e,t)),Au=i=>new nt(i.x,-i.y,-i.z,i.w),Ar=$o(0,1,0);function v0(i){i.updateMatrixWorld(!0);let e={},t={},n={},r={};i.traverse(a=>{a.isBone&&(e[a.name]=a,t[a.name]=a.getWorldQuaternion(Ui()),n[a.name]=a.getWorldPosition($o()),r[a.name]=a.position.clone())});function s(a,c){let h=e[a];h.quaternion.copy(h.parent.getWorldQuaternion(Ui()).invert()).multiply(c).multiply(t[a]),h.updateMatrixWorld(!0)}let o=a=>e[a].getWorldPosition($o()),l=e.Root;return(a,c,h,u)=>{i.scale.setScalar(1),i.position.setScalar(0),i.quaternion.identity(),i.updateMatrixWorld(!0);let{block:f,counter:d,wind:g,kill:x}=an(c),m=a.rotation.y,p=a.position.clone();function y(re){return re=re.clone().sub(p).applyAxisAngle(Ar,-m),re.x*=-1,re}let _=Au(a.spine.quaternion),v=[],S=n.Foot1.y,w=j(c/.225),A=j((c-.11)/.16),E=h.yaw+Math.PI;for(let re of[-1,1]){let Pe="Foot"+re,I=$o(-n[Pe].x,S,0).applyAxisAngle(Ar,a.home).add(u);{let Fe=$o(-re*.121,S,re*.091).applyAxisAngle(Ar,E).add(u),ve=j((w-(re===1?0:.45))/.55),Se=I.lerp(Fe,ve);Se.y+=.055*Math.sin(Math.PI*ve)**2;let ye=a.home+Math.atan2(Math.sin(E-a.home),Math.cos(E-a.home))*ve;v.push({side:re,target:y(Se),q:Yo(0,m-ye)})}}let M=n.Root.clone();M.y+=Math.min(0,a.spine.position.y-a.rest)*.48-.022*A,M.z=-.36*(.13*d-.082*f);for(let{side:re,target:Pe}of v){let I=n["Thigh"+re].clone().sub(n.Root).add(M).sub(Pe);M.y=Math.min(M.y,Pe.y+Math.sqrt(Math.max(.02,.454**2-I.x**2-I.z**2)))}l.position.copy(r.Root).add(M.sub(n.Root)),s("Root",Ui()),s("Spine",_),s("Head",_.clone().multiply(Au(a.head.quaternion)));let b=[];for(let{side:re,target:Pe,q:I}of v){let Fe="Thigh"+re,ve="Shin"+re,Se="Foot"+re,ye=n[ve].clone().sub(n[Fe]),se=n[Se].clone().sub(n[ve]),ee=Pe.clone().sub(o(Fe)),le=ee.clone().normalize(),Ee=(ye.lengthSq()-se.lengthSq()+ee.lengthSq())/(2*ee.length()),Ie=$o(re*.18,0,1),L=Ie.addScaledVector(le,-le.dot(Ie)).normalize().multiplyScalar(Math.sqrt(Math.max(0,ye.lengthSq()-Ee*Ee))).addScaledVector(le,Ee),T=Ui().setFromUnitVectors(ye.normalize(),L.clone().normalize());s(Fe,T),s(ve,Ui().setFromUnitVectors(se.normalize(),ee.sub(L).normalize())),s(Se,I),b.push(new vt().setFromQuaternion(T).x)}s("Front",Yo(Math.min(0,...b)*.96)),s("Back",Yo(Math.max(0,...b)*.85));let C=_.clone().multiply(Au(a["arm-1"].quaternion)).multiply(Yo(0,0,.13));s("UpperArm1",C),s("Forearm1",C.multiply(Au(a["fore-1"].quaternion)));let F=a.arm1.rotation,V=_.clone().multiply(Yo(F.x*.64,-F.y,-.24-F.z*.53));s("UpperArm-1",V);let W=V.clone().multiply(Yo(1.45+a.fore1.rotation.x*.75-.61*(1-Math.max(f,d,g,x))));s("Forearm-1",W);let B=o("SpearHand"),U=Ar.clone().applyQuaternion(a.blade.getWorldQuaternion(Ui())).applyAxisAngle(Ar,-m);U.x*=-1;let H=h.sword.blockPoint.clone().lerp(h.sword.parry,j((c-.365)/.063)),O=Math.max(f,d),ie=y(H).sub(B),oe=ie.length(),me=n.Pike_socket.clone().sub(n.SpearHand),Q=Ui().setFromUnitVectors(Ar,ie.clone().normalize()),De=me.clone().applyQuaternion(Q);U.lerp(ie.clone().sub(De).normalize(),O).normalize();let we=Ui().setFromUnitVectors(Ar,U);if(O>.001){let re=me.clone().applyQuaternion(we),Pe=Math.sqrt(Math.max(0,oe**2-me.x**2-me.z**2))-me.y,I=re.addScaledVector(U,Pe),Fe=Ui().setFromUnitVectors(I.normalize(),ie.clone().normalize());we.premultiply(Ui().slerp(Fe,O))}s("SpearHand",we);let pe=e.Pike_socket,K=.187+.23*f+.226*d-.16*Ht(c,.37,.403,.435);pe.position.copy(r.Pike_socket).addScaledVector(Ar.clone().applyQuaternion(t.SpearHand.clone().invert()),K),i.scale.x=-1,i.position.copy(a.position),i.rotation.y=m,i.updateMatrixWorld(!0);let Y=o("Pike_socket"),he=Ar.clone().transformDirection(pe.matrixWorld),be=H.clone().sub(Y),Me=be.dot(he);return{distance:oe,extension:K,miss:be.addScaledVector(he,-Me).length(),along:Me,tail:Y.y-.6912*he.y,lowest:Math.min(o("Foot1").y,o("Foot-1").y),hip:o("Root").y}}}var En=(...i)=>new k(...i),Ko=()=>new nt,ji=(i,e=0,t=0)=>Ko().setFromEuler(new vt(i,e,t)),_0=En(0,1,0);function b0(i){i.updateMatrixWorld(!0);let e={},t={},n={},r={};i.traverse(a=>{a.isBone&&(e[a.name]=a,t[a.name]=a.getWorldQuaternion(Ko()),n[a.name]=a.getWorldPosition(En()),r[a.name]=a.position.clone())});let s=a=>e[a].getWorldPosition(En());function o(a,c,h=En()){let u=e[a],f=u.parent.getWorldQuaternion(Ko()).invert();u.position.copy(r[a]).add(h.applyQuaternion(f)),u.quaternion.copy(f).multiply(c).multiply(t[a]),u.updateMatrixWorld(!0)}let l=(a,c)=>Ko().setFromUnitVectors(a.clone().normalize(),c.clone().normalize());return(a,c,h,u,f)=>{let d=Math.min(c,.639),g=(Le,Ke)=>j((f-Le)/(Ke-Le)),x=g(4.79,5.66),m=g(6.85,7.81),p=Rt((f-5.28)/2.4)*5,y=g(5.25,5.59)*(1-g(7.32,7.68)),_=g(6.74,7.66),v=u.distanceTo(h.b);i.position.setScalar(0),i.quaternion.identity(),i.updateMatrixWorld(!0);let S=h.solo,[w,A,E,M,b,C,F,V,W,B,U,H]=Tu(S?h.seconds:d,S);x&&(A+=(-.186-A)*x,E+=(.679-E)*x,M+=(.146-M)*x,b+=(.31-b)*x,C+=(-.91-C)*x,F+=(.29-F)*x,V*=1-x,W*=1-x,B*=1-x,U*=1-x,H*=1-x,E+=.05*y,M+=.05*y);let O=(Le,Ke)=>j((d-Le)/(Ke-Le)),ie=S?j(w/.6):O(.008,.12)*(1-m),oe=S?-1:(d-.018)/.058,me=S?0:ie*(1-O(.15,.264)),Q=Math.cos(Math.PI*(oe-.43))*me+y*Math.sin(Math.PI*p),De=S?0:h.yaw,we=S?0:Math.atan2(Math.sin(a.home-De),Math.cos(a.home-De)),pe=ji(0,we*(1-O(.028,.19)+_)),K=.269*(.55*Rt(oe/4)+.45*j(oe/4)),Y=j((w-3.74)/.43)*(1-x),he=j((w-3.61)/.25),be=-W*(1-he)+(1-x)*he*(.08+.39*j((w-3.84)/.32)),Me=V*(1-.26*Y),re=En(.019*Q+U,0,K+(S?.035*Y:-.047*j((w-2.95)/.66)+.108*Y+.015*j((w-4.055)/.17)));f>=4.75545&&(re.z=.345+(v-.345)*(.72*g(5.04,7.62)+.28*Rt(p/4.35)));let Pe=[],I=.011*ie+.009*me*Math.sin(oe*Math.PI)**2+.032*Y+.018*y;for(let Le of[-1,1]){let Ke="Foot"+Le,at=n[Ke].clone().applyAxisAngle(_0,we),Z=0,_t=we;for(let[gt,_e]of Le<0?[[0,.085],[2,.158]]:[[1,.14],[3,.37]]){let We=Rt((oe-gt)/.91),et=We*We*(3-2*We);at.lerp(n[Ke].clone().add(En(Le*.012,0,_e)),et),_t*=1-et,Z+=Math.sin(Math.PI*We)**2}for(let[gt,_e]of Le<0?[[0,.61],[2,1.14],[4,v]]:[[1,.88],[3,v]]){let We=Rt((p-gt)/.91),et=We*We*(3-2*We),pt=n[Ke].clone();gt>=3?(pt.applyAxisAngle(_0,we),_t=we*et):pt.x+=Le*.012,pt.z+=_e,at.lerp(pt,et),Z+=Math.sin(Math.PI*We)**2}at.y+=.047*Z,Pe.push({s:Le,target:at,lift:Z,turn:_t});let lt=n["Thigh"+Le].clone().applyQuaternion(pe).add(re).sub(at);I=Math.max(I,lt.y-Math.sqrt((n["Thigh"+Le].distanceTo(n["Shin"+Le])+n["Shin"+Le].distanceTo(n[Ke]))**2-lt.x*lt.x-lt.z*lt.z))}re.y=-I,o("Root",pe,re);let Fe=pe.clone().multiply(ji(be,0,B*(1-.6*Y))).multiply(ji(0,Me));o("Body",Fe),o("Skirt",pe.clone().multiply(ji(-.19*ie-.13*Y))),o("Head",ji(.4*W,we*(1-O(.004,.098)+_)+.15*V,.45*B));for(let{s:Le,target:Ke,lift:at,turn:Z}of Pe){let _t="Thigh"+Le,lt="Shin"+Le,gt="Foot"+Le,_e=n[lt].clone().sub(n[_t]),We=n[gt].clone().sub(n[lt]),et=Ke.clone().sub(s(_t)),pt=et.clone().normalize(),sn=(_e.lengthSq()-We.lengthSq()+et.lengthSq())/(2*et.length()),qt=En(0,0,1).applyQuaternion(pe),Fn=qt.addScaledVector(pt,-pt.dot(qt)).normalize().multiplyScalar(Math.sqrt(Math.max(0,_e.lengthSq()-sn*sn))).addScaledVector(pt,sn);o(_t,l(_e.clone().applyQuaternion(pe),Fn).multiply(pe)),o(lt,l(We.clone().applyQuaternion(pe),et.sub(Fn)).multiply(pe)),o(gt,ji(0,Z))}let ve=pe.clone().multiply(ji(.18*ie+.12*Y));o("Mantle",ve,En(0,I+.012*ie,0)),o("Train",ve.clone().multiply(ji(.08*ie)));for(let Le of[-1,1])o("Wing"+Le,ve,En(0,0,-.045*ie));let Se=Math.sin(Math.PI*(oe-.44))*me+y*Math.sin(Math.PI*p),ye=pe.clone().multiply(ji(.22*Se+.19*V,0,-.025*ie+H));o("Arm1",ye),o("Forearm1",ye.clone().multiply(ji(-.11*ie)));let se=s("Arm-1"),ee=n["Forearm-1"].clone().sub(n["Arm-1"]),le=n.Weapon.clone().sub(n["Forearm-1"]),Ee=En(A,E+.09*Ht(w,2.85,3.3,3.75),M+.025*Se+.025*Y+(1-x)*.043*j((w-4.055)/.19)-(S?0:.088*Ht(w,3.84,4.03,4.3))).applyQuaternion(pe).add(En(.019*Q,-I,re.z)).sub(se),Ie=Math.min(Ee.length(),ee.length()+le.length()-8e-4),L=Ee.normalize(),T=(ee.lengthSq()-le.lengthSq()+Ie*Ie)/(2*Ie),R=En(-.7,-.95,-.55).applyQuaternion(pe),D=R.addScaledVector(L,-R.dot(L)).normalize().multiplyScalar(Math.sqrt(Math.max(0,ee.lengthSq()-T**2))).addScaledVector(L,T),z=L.multiplyScalar(Ie).sub(D);o("Arm-1",l(ee.clone().applyQuaternion(pe),D).multiply(pe));let N=S?0:Ht(w,3.94,4.055,4.17),ce=En(b-.363*N,C-.025*N,F).normalize().applyQuaternion(pe),J=l(En(0,-1,0),n.Point.clone().sub(n.Weapon)),fe=l(le,z),Re=En(0,-1,0).applyQuaternion(J).applyQuaternion(fe),de=z.clone().normalize(),Te=Re.clone().projectOnPlane(de).normalize(),Xe=ce.clone().projectOnPlane(de).normalize(),Be=Math.atan2(de.dot(Te.clone().cross(Xe)),Te.dot(Xe));if(w>3.91&&w<4.32){let Le=j((w-3.91)/.08)*(1-j((w-4.22)/.1)),Ke=-3.14+2.58*j((w-3.98)/.235);Be+=Le*Math.atan2(Math.sin(Ke-Be),Math.cos(Ke-Be))}fe.premultiply(Ko().setFromAxisAngle(de,Be));let Ne=ce.clone().applyQuaternion(fe.clone().invert()),Je=le.clone().normalize(),G=Je.clone().cross(En(0,-1,0).applyQuaternion(J)).normalize(),Ce=Math.atan2(Je.clone().cross(Ne).dot(G),Je.dot(Ne)),ke=Math.max(0,.56-Ce);fe.multiply(Ko().setFromAxisAngle(G,-ke)),o("Forearm-1",fe);let Oe=fe.clone().multiply(J);Oe.premultiply(l(En(0,-1,0).applyQuaternion(Oe),ce)),o("Grip",Oe.multiply(J.clone().invert())),i.rotation.y=De,i.position.copy(u),i.updateMatrixWorld(!0);let ge=s("Weapon"),xe=s("Point"),ze=xe.clone().sub(ge).normalize();return{world:xe,sec:w,hips:s("Pelvis"),neck:s("Head"),direction:h.dir,wrist:ge,axis:ze,tail:xe.y,boots:[s("Foot1"),s("Foot-1")],blockPoint:ge.clone().addScaledVector(ze,.33),parry:ge.clone().addScaledVector(ze,.28),aim:h.aim}}}function Eu(i){let e={value:-1},t={value:new k},n=new Map,r=[];return i.traverseVisible(s=>{if(!s.isMesh||s.material.transparent||!s.material.map&&!s.isSkinnedMesh)return;let o=s.material;if(!n.has(o)){let l=o.clone();l.customProgramCacheKey=()=>o.customProgramCacheKey()+"fracturesV1",l.onBeforeCompile=(a,c)=>{o.onBeforeCompile(a,c),a.uniforms.hitCenter=t,a.uniforms.hitRange=e,a.vertexShader=`varying vec3 impactPos;
`+a.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 impactPos=(modelMatrix*vec4(transformed,1.)).xyz;`),a.fragmentShader=`varying vec3 impactPos;uniform vec3 hitCenter;uniform float hitRange;
`+a.fragmentShader.replace("#include <opaque_fragment>",`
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
 #include <opaque_fragment>`)},n.set(o,l)}s.material=n.get(o),r.push([s,o])}),{update(s,o){t.value.copy(s),e.value=o},dispose(){for(let[s,o]of r)s.material=o;for(let s of n.values())s.dispose()}}}function Bb(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createImageData(128,128);for(let n=0;n<16384;n++){let r=n%128-64,s=Math.floor(n/128)-64,o=.72+.09*Math.sin(r*.18+s*.07)*Math.cos(s*.32)+Math.random()*.19,l=Math.pow(Math.max(0,1-Math.hypot(r,s)/64),1.9)*o;t.data.set([255,255,255,l*255],n*4)}return e.putImageData(t,0,0),new fi(i)}function M0(i){let e=new Kt({color:16757061,transparent:!0,depthWrite:!1,blending:vr,toneMapped:!1}),t=new Ci(new Wn(1),e,95);t.frustumCulled=!1;let n=new Ri(16750134,0,3.5),r=new St;r.add(n,t),i.add(r),r.visible=!1;let s=Bb(),o=[],l=Math.random;for(let g=0;g<28;g++){let x=new Sa(new yo({map:s,transparent:!0,depthWrite:!1,color:g===0?16757603:g%2?14274490:9537918,blending:g===0?vr:hr}));o.push(x),r.add(x)}let a=new Vt,c=new k(0,1,0),h=new k,u=Array.from({length:95},()=>new k(l()*2-1,l()*1.6-.41,l()*2-1).multiplyScalar(.22+l()*1.41)),f=new k,d=new k;return{frame(g,x,m,p,y){let _=g>=.592,v=g>=.64,S=(g-(_?.592:.344))*5.8;if(r.visible=S>=0&&g<.94,!r.visible)return;_?v||f.copy(m):d.copy(x),v&&f.lengthSq()===0&&f.copy(m);let w=_?f:d,A=Math.exp(-S*12)+(v?Math.exp(-(g-.64)*78)*.06:0);n.position.copy(w).addScaledVector(p,-.09),n.intensity=(y?.24:1)*(_?1.25:2.4)*A,o[0].position.copy(n.position),o[0].scale.setScalar(1+A*.82),o[0].material.opacity=A*(_?.18:.69);let E=S*(_?.73:1);t.count=_?12:48,t.visible=E<.69,e.opacity=Rt(1-E/.68);for(let M=0;M<t.count;M++){let b=u[M],C=E*(.8+M%5*.09);a.position.copy(w).addScaledVector(b,C).addScaledVector(p,C*(_?.9:.15)),a.position.y-=C*C*2.48,h.copy(b).addScaledVector(p,_?.9:.15),h.y-=C*4.96,a.quaternion.setFromUnitVectors(c,h.normalize());let F=a.position.y<=.005?0:Rt(1-C*1.3);a.scale.set(.004,.024+M%6*.006,.004).multiplyScalar(F),a.updateMatrix(),t.setMatrixAt(M,a.matrix)}t.instanceMatrix.needsUpdate=!0;for(let M=1;M<o.length;M++){let b=o[M],C=M>15,F=(g-.64)*5.8-(C?.24:0)-M%4*.031;if(b.visible=F>0,!b.visible)continue;let V=1-Math.exp(-F*1.7),W=u[M];b.position.copy(f).addScaledVector(p,V*.47).addScaledVector(W,V*(C?.84:.55)),b.position.y=C?.06+.14*V:Math.max(.04,f.y+W.y*V*.38-.25*V),b.scale.setScalar((.28+V*1.24)*(C?1.48:1)),b.material.opacity=(C?.24:.055)*Lt(F/.08)*(1-Lt((F-.19)/1.05))}},clear(){n.intensity=0,r.visible=!1,f.set(0,0,0)}}}var jf=(...i)=>new k(...i),zb=jf(0,1,0),Vb={p:[Kf,Kf,Math.SQRT2],r:[Qf,Qf,2],n:[(i,e)=>f0(i,h0(i,e)),u0,Math.sqrt(5)],b:[p0,d0,Math.SQRT2],q:[y0,m0,Math.SQRT2],k:[b0,v0,Math.SQRT2]};async function S0(i){let[e,t,n,r,s,o]=await Promise.all([Xr("pawn",null),Xr("lion-cinematic",null),hu("dawn-cinematic",null),Xr("solstice-cinematic",null),fu("lily-cinematic",null),du("regent-cinematic",null)]),l={p:e,r:t,n,b:r,q:s,k:o},a=c=>Gb(l,i,c);return a.kingModel=o.model,a}function Hb(i){let e=[];for(let n of[!1,!0]){let r=i==="p"?n?4:3:i==="n"?3:i==="r"?4:n?5:4;for(let s=0;s<r;s++){let o;if(i==="p"){let l=(n?[.24,.49,.74,1]:[.33,.7,1])[s];e.push((a,c)=>j(n?(c-.75)/.219:(c-.018)/.244)>=l);continue}i==="r"?o=n?5.4+.57*(s+.9):.19+.545*(s+.9):i==="n"?o=n?5.53+.76*s:(1.506+1.16*s-.42)/1.77:o=n?5.28+.48*(s+.91):(.018+(s+.91)*.058)*2.55/.263,e.push(l=>l>=o)}}let t=0;return(n,r,s)=>{for(;e[t]?.(n,r);)gn("step",s,i),t++}}function Gb(i,e,{scene:t,u:n,target:r,a:s,b:o,c:l,dir:a,marble:c,study:h,exchange:u}){let f=n.typeId,[d,g,x]=Vb[f],m=[n,r].map((B,U)=>{let H=gu(i[B.typeId].model);return H.name=U?u?"Defender "+B.typeId:"Sun Guard defender":"Cinematic "+f,H.traverse(O=>{O.isSkinnedMesh&&(O.material=e[B.typeId].materials[+(B.color==="b")])}),t.add(H),B.visible=!1,H}),[p,y]=m,_=d(p,i[f].clip),v=u?u(y):g(y),S=h?null:Eu(y),w=Hb(f),A=[];for(let B of[n,r])B.traverse(U=>{U.isGroup&&A.push([U,U.position.clone(),U.rotation.clone()])});let E=[];for(let B of m)B.traverse(U=>{if(!U.isBone||!U.name.startsWith("Foot"))return;let H=n.children.find(ie=>ie.isMesh&&ie.material.transparent),O=H.clone();O.material=H.material.clone(),O.scale.setScalar((B===p?f:r.typeId)==="n"?.31:.56),t.add(O),E.push({actor:B,bone:U,shadow:O,opacity:H.material.opacity})});let M=l.clone().addScaledVector(a,-x),b=s.clone().sub(M),C=o.clone().sub(l),F=jf(),V,W;return{start:M,span:x,center:F,release:Bo,frameCamera:(B,U,H)=>Wb(B,u&&r.typeId==="n"?"n":f,U,H),reset(){for(let[B,U,H]of A)B.position.copy(U),B.rotation.copy(H)},pose(B,U,H,O){let{yaw:ie,aim:oe,clash:me,stop:Q}=H;if(n.updateMatrixWorld(!0),r.updateMatrixWorld(!0),f==="n"){H.course=ie+Math.asin(.79/Math.sqrt(5));let we=(pe,K,Y)=>jf(pe,K,1.83+Y).applyAxisAngle(zb,H.course).add(M);me.copy(we(-.626,1.017,.1)),H.riposte=we(-.36,1.035,.105),H.finish=l.clone().addScaledVector(a,-.098).setY(.805)}if(u)v(B,H,l,r,()=>"prn".includes(f)?_(n,!0,B,H,M,U):_(n,B,H,M,U),p);else if("prn".includes(f))v(r,!1,B,H,l,U),_(n,!0,B,H,M,U),f==="r"&&oe.copy(Q).addScaledVector(a,.782).setY(.665),f==="n"&&oe.copy(H.finish);else{let we=_(n,B,H,M,U);f==="b"?H.staff=we:H.sword=we,v(r,B,H,l,U),me.copy(we.blockPoint),f!=="b"&&me.lerp(we.parry,j((B-.365)/.063))}if(p.position.addScaledVector(b,1-H.f).addScaledVector(C,H.end),p.updateMatrixWorld(!0),y.updateMatrixWorld(!0),p.getObjectByName(f==="n"?"Barrel":"Root").getWorldPosition(F).setY(0),O){W=(u?a0:mu)(y,e[r.typeId].materials[+(r.color==="b")]),V=o0(t,W,c,H),V.group.name=u?"Defender fragments":"Sun Guard fragments";return}let De=!h&&U>=Bo;y.visible=!De,De&&(V.seek(U),V.group.visible=U<pi),S?.update(oe,B<.592||De?-1:Lt((B-.592)/.048)*1.43);for(let{actor:we,bone:pe,shadow:K,opacity:Y}of E){let he=pe.getWorldPosition(K.position);K.visible=we.visible,K.material.opacity=Y*Ct.clamp(1-(he.y-.1)*12,.08,1),he.y=.004}h||w(U,B,(B<.64?-.23:.18)*(f==="r"?-1:1))},dispose(){S?.dispose();for(let{shadow:H}of E)H.removeFromParent(),H.material.dispose();for(let H of m)H.removeFromParent(),H.traverse(O=>{O.isSkinnedMesh&&O.skeleton.dispose()});let B=new Set,U=new Set;for(let H of[W,V?.group])H&&(H.removeFromParent(),H.traverse(O=>{O.isMesh&&(B.add(O.geometry),O.material!==c&&U.add(O.material))}));B.forEach(H=>H.dispose()),U.forEach(H=>H.dispose())}}}function Wb(i,e,t,n){let r=0,s=0;if(e==="r"){let o=j((t-.51)/.08);r=.245-.23*o,s=.17-.14*o}else if(e==="n"){let o=j((t-.419)/.061)*(1-j((t-.546)/.055));r=.24+.11*o+.08*(1-j((t-.32)/.17)),s=.14+.04*o}else e==="b"?r=.085+.09*j((t-.32)/.14)*(1-j((t-.546)/.078)):(e==="q"||e==="k")&&(r=.085+.117*j((t-.13)/.15)*(1-j((t-.56)/.115))+.185*j((t-.431)/.106)*(1-j((t-.552)/.066)));i.zoom=1-n*r,i.position.y+=s*n,i.updateProjectionMatrix(),i.updateMatrixWorld()}function Cu(){return s0(S0)}var Ni=(...i)=>new k(...i),zs=()=>new nt,w0=Ni(0,1,0),qb={n:["Spine","Head","Arm-1","Elbow-1","Hand-1","Sword"],r:["Spine","Head","UpperArm-1","Forearm-1","HammerHand","Hammer_socket"],b:["Prelate","Portrait","Sleeve1","Forearm1","Grip","Cross_staff"],q:["Body","Head","Arm-1","Forearm-1","Sword_hand","Weapon"]};function Qo(i,e){return t=>{let n={},r=[];t.updateMatrixWorld(!0),t.traverse(g=>{g.isBone&&(n[g.name]=g,r.push([g,g.position.clone(),g.quaternion.clone()]))});let[s,o,l,a,c,h]=qb[i].map(g=>n[g]),u=c.getWorldQuaternion(zs()),f=Ni(0,i==="q"?-1:1,0).applyQuaternion(u.clone().invert());function d(g,x,m=0,p=0){let y=g.parent.getWorldQuaternion(zs());g.quaternion.premultiply(y.clone().invert().multiply(zs().setFromEuler(new vt(x,m,p))).multiply(y))}return(g,x,m,p,y,_)=>{let{dir:v,clash:S,aim:w,stop:A}=x,{block:E,counter:M}=an(g),b=j((g-.125)/.19),C=j((g-.592)/.047),F=j((g-.443)/.108),V=j((g-.242)/.102)*(1-F),W=j((g-.366)/.074),B=i==="n",U=i==="r",H=i==="b",O=p.rotation.y+(e?.turn??(B?.68:0))*b;for(let[re,Pe,I]of r)re.position.copy(Pe),re.quaternion.copy(I);t.position.setScalar(0),t.rotation.set(0,0,0);let ie=B?.215*E+.03*M+.13*C:0,oe=Ni(0,0,-.36);if(B){let re=.33*E+.12*M,Pe=n.Neck.getWorldPosition(Ni());d(n.Neck,re);for(let I of[n.BitTarget,n.ReinBridge]){let Fe=I.getWorldPosition(Ni()).sub(Pe).applyAxisAngle(Ni(1,0,0),re).add(Pe);I.position.copy(I.parent.worldToLocal(Fe)),d(I,re)}for(let I of[1,-1]){let Fe=n["FootHind"+I],ve=n["Hind"+I],Se=Fe.getWorldPosition(Ni()),ye=Se.clone().sub(oe).applyAxisAngle(Ni(1,0,0),ie).add(oe).sub(Se);ve.position.copy(ve.parent.worldToLocal(ve.getWorldPosition(Ni()).add(ye))),d(Fe,ie),d(n["UpperFore"+I],-(.43+I*.08)*E),d(n["JointFore"+I],.75*E)}}let me=e?.lean!=null?e.lean*E:H?.53*E:U?.09*E:.21*E;d(s,-me+ie*.85+(U?.17:.27)*M-.37*C,(H?-.5:.34)*b-.56*M+.28*C,H?.32*E:-.13*C),d(o,.4*me-.24*C,-.2*b+.31*M),d(l,-(H?.35:U?.12:.83)*b-(U?.09:.36)*M+(U||B?.22:.62)*F,H?-.4*b:.29*b),d(a,-(U?.1:.34)*b+.35*M),U&&d(n.UpperArm1,-.92*b,.38*b),!B&&!U&&d(n[H?"Sleeve-1":"Arm1"],-.26*b,.28*b),t.rotation.set(-ie,O,0,"YXZ"),t.position.copy(m),B&&t.position.add(oe.clone().applyAxisAngle(w0,O)).sub(oe.clone().applyQuaternion(t.quaternion)),t.updateMatrixWorld(!0);let Q,De;if(e)({goal:Q,strike:De}=e.exchange({t:g,info:x,c:m,attack:y,hero:_,thrust:W,hand:c}));else{if(B?(w.copy(m).addScaledVector(v,-.26).setY(.856),S.copy(m).addScaledVector(v,-.48).setY(1.095)):U?w.copy(x.finish):H?(x.stop=A.clone().addScaledVector(v,-.032*j((g-.45)/.1)),S.copy(A).addScaledVector(v,.46).setY(.93),w.copy(x.stop).addScaledVector(v,.782).setY(.665)):w.copy(m).addScaledVector(v,-.082).setY(.9),De=y(),i==="q"){S.copy(De.blockPoint);let re=_.getObjectByName("Cross_staff"),Pe=De.axis.clone().multiplyScalar(.05*j((g-.535)/.057)*(1-j((g-.64)/.105)));re.position.add(Pe.clone().applyQuaternion(re.parent.getWorldQuaternion(zs()).invert())),re.updateMatrixWorld(!0),De.world.add(Pe)}Q=S.clone().lerp(U?x.riposte:i==="q"?De.parry:A.clone().addScaledVector(v,B?.26:.115).setY(B?.88:H?.86:.92),W)}let we=c.getWorldPosition(Ni()),pe=Q.clone().sub(we),K=pe.length(),Y=f.clone().applyQuaternion(c.getWorldQuaternion(zs())),he=Ni(.36,.85,.36).normalize().applyAxisAngle(w0,O),be=Y.clone().lerp(he,b*(1-F)*.8).normalize().lerp(pe.normalize(),V).normalize(),Me=c.parent.getWorldQuaternion(zs());c.quaternion.premultiply(Me.clone().invert().multiply(zs().setFromUnitVectors(Y,be)).multiply(Me)),(U||H)&&h.position.addScaledVector(f,V*Ct.clamp(K-(U?.165:.2),0,U?.48:.54)),t.updateMatrixWorld(!0)}}}var T0={pn:Qo("n"),nr:Qo("r"),rb:Qo("b"),bq:Qo("q")};var Xb={pb:[-.13,.76,0,-.1,.18],pr:[-.12,.42,.11,.08,.08],pq:[-.088,.934,0,.14,.17],nn:[-.167,1.164,.09,.85,.15],nb:[-.13,.77,0,-.18,.45],nq:[-.111,.991,0,.26,.17],bn:[-.26,.83,0,.67,.22],bb:[-.13,.82,0,-.17,.16],br:[-.117,.92,0,.24,.06],rn:[-.26,.665,0,.7,.23],rr:[-.163,.665,.039,.08,.07],rq:[-.1,.665,.109,.21,.24],qn:[-.26,.86,0,.72,.22],qb:[-.134,.64,0,-.19,.19],qr:[-.15,1,.06,.28,.08],qq:[-.12,.87,.08,.2,.26],kn:[-.26,.85,0,.7,.21],kb:[-.12,.97,0,-.13,.13],kr:[-.155,.716,0,.1,.07],kq:[-.097,.457,.09,.24,.22]};function Yb([i,e],[t,n,r,s,o]){return Qo(e,{turn:s,lean:o,exchange({t:l,info:a,c,attack:h,hero:u,thrust:f,hand:d}){let{dir:g,side:x,clash:m,aim:p,stop:y}=a,_=(E,M,b=0)=>c.clone().addScaledVector(g,E).addScaledVector(x,b).setY(M),v=j((l-.47)/.122)*(1-j((l-.64)/.105));if(p.copy(_(t,n,r)),(i==="p"||i==="r")&&m.copy(_(-.445,e==="n"?1.1:e==="r"?.96:.91)),i==="r"){let E=y.clone().addScaledVector(g,.782).setY(.665);a.stop=y.clone().addScaledVector(p.clone().sub(E),j((l-.42)/.104))}let S=h();if(i==="p"&&e==="q"){let E=u.getObjectByName("Pike_socket"),M=.075*v;E.translateY(M),E.updateMatrixWorld(!0),S.along-=M}if(S.blockPoint&&(m.copy(S.blockPoint),e==="n")){let E=b=>S.wrist.clone().addScaledVector(S.axis,b),M=d.getWorldPosition(new k).sub(S.wrist).dot(S.axis);m.copy(E(Ct.clamp(M,.19,i==="b"?.42:.58))),S.parry=E(Ct.clamp(M,i==="b"?-.24:.15,i==="b"?.4:.59))}if(i==="b"){let E=u.getObjectByName("Cross_staff"),M=Ct.clamp(p.clone().sub(S.world).dot(S.axis),-.13,.17)*v,b=S.axis.clone().multiplyScalar(M);E.position.add(b.clone().applyQuaternion(E.parent.getWorldQuaternion(new nt).invert())),E.updateMatrixWorld(!0),S.world.add(b)}if("nqk".includes(i)){let E=u.getObjectByName({n:"Hand-1",q:"Sword_hand",k:"Grip"}[i]),M=p.clone().sub(S.wrist),b=new nt().setFromUnitVectors(S.axis,M.clone().normalize()),C=new nt().slerp(b,v),F=E.parent.getWorldQuaternion(new nt);E.quaternion.premultiply(F.clone().invert().multiply(C).multiply(F)),E.updateMatrixWorld(!0),S.axis.applyQuaternion(C);let V=i==="n"?.7161:S.wrist.distanceTo(S.world);S.world.copy(S.wrist).addScaledVector(S.axis,Math.min(V,M.length())),S.range=V-M.length()}let w=a.riposte??S.parry??_(e==="n"?-.62:-.76,i==="p"?.85:.93);return{goal:m.clone().lerp(w,f),strike:S}}})}var A0=Object.fromEntries(Object.entries(Xb).map(([i,e])=>[i,Yb(i,e)]));var je={...T0,...A0};for(let i of Object.keys(Mr))if(i[1]!=="p"&&typeof je[i]!="function")throw Error("Missing capture "+i);async function E0(){let i=await Cu();return i.exchanges=je,i}function C0(i,e,t,n,r,s,o,l){let a={king:{value:new $e(e.x,e.z)},tip:{value:new $e(t.x,t.z)},time:{value:0},reach:{value:n.length&&!l?r:0}},c=new ft(new vn(8,8),new fn({uniforms:a,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 board;
    void main(){vec4 world=modelMatrix*vec4(position,1.);board=world.xz;
      gl_Position=projectionMatrix*viewMatrix*world;}`,fragmentShader:`varying vec2 board;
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
    }`}));c.rotation.x=-Math.PI/2,c.position.y=.009,i.add(c);let h=o?7:19,u=new Ci(new Wn(1),new Kt,h*(n.length+1));u.frustumCulled=!1,i.add(u);let f=new Vt,d=[],g=4721,x=()=>(g=g*16807%2147483647)/2147483647;function m(p,y,_){for(let v=0;v<h;v++){let S=x()*Math.PI*2,w=(.3+x())*(_?.44:.74),A=_||v%4===0;d.push({center:p,start:y+x()*(_?.03:.15),x:Math.cos(S)*w,z:Math.sin(S)*w,y:_?.015:.19+x()*.58,vy:_?.37+x()*.6:.4+x()*1.4,size:(.008+.015*x())*(_?.38:1),tint:new st(A?16764021:s?6445143:15193020)})}}if(!l){m(t,1.04,!0);for(let p of n)m(p.p.position,p.release,!1)}return{update(p){a.time.value=p,c.visible=p>=1.04&&p<1.5||a.reach.value>0&&p>2.18&&p<3.75;let y=0;for(let _ of d){let v=p-_.start;if(v<0||v>.86)continue;let S=_.size*(1-j((v-.51)/.35)),w=_.y+_.vy*v-4.9*v*v,A=w>=0?v:v+w/(9.8*v-_.vy)*.86;f.position.set(_.center.x+_.x*A,Math.max(S,w),_.center.z+_.z*A),f.rotation.set(v*9,_.x*8,_.z*12*v),f.scale.set(S,S*.62,S*.76),f.updateMatrix(),u.setMatrixAt(y,f.matrix),u.setColorAt(y++,_.tint)}u.visible=y>0,u.count=y,y&&(u.instanceMatrix.needsUpdate=!0,u.instanceColor.needsUpdate=!0)},dispose(){for(let p of[u,c])p.removeFromParent(),p.geometry.dispose(),p.material.dispose();u.dispose()}}}var Er=(...i)=>new k(...i),Pu=()=>new nt,R0=()=>new it,Ru=(i,e=0,t=0)=>Pu().setFromEuler(new vt(i,e,t)),Jf=(i,e)=>Pu().setFromUnitVectors(i.clone().normalize(),e.clone().normalize());function P0(i){let e={},t={},n={},r={};i.updateMatrixWorld(!0),i.traverse(u=>{u.isBone&&(e[u.name]=u,t[u.name]=u.getWorldPosition(Er()),n[u.name]=u.getWorldQuaternion(Pu()),r[u.name]=u.matrixWorld.clone())});let s=u=>e[u].getWorldPosition(Er());function o(u,f){let d=e[u];d.quaternion.copy(d.parent.getWorldQuaternion(Pu()).invert()).multiply(f).multiply(n[u]),d.updateMatrixWorld(!0)}function l(u,f,d,g,x){let m=t[f].clone().sub(t[u]),p=t[d].clone().sub(t[f]),y=g.clone().sub(s(u)),_=Math.min(y.length(),m.length()+p.length()-1e-5);y.normalize();let v=(m.lengthSq()-p.lengthSq()+_*_)/(2*_),S=x.addScaledVector(y,-y.dot(x)).normalize().multiplyScalar(Math.sqrt(Math.max(0,m.lengthSq()-v*v))).addScaledVector(y,v);o(u,Jf(m,S)),o(f,Jf(p,y.multiplyScalar(_).sub(S)))}function a(u,f){let d=e[u];d.matrixAutoUpdate=!1,d.matrix.copy(d.parent.matrixWorld).invert().multiply(f).multiply(r[u]),d.updateMatrixWorld(!0)}let c=t.Point.clone().sub(t.Grip),h=Er(-.186,.002,.335);return u=>{let f=(b,C)=>j((u-b)/(C-b)),d=f(.855,1.85),g=f(1.28,2.11),x=f(.63,1.04),m=Er(.016*d,-.449*d,.018*d),p=e.Pelvis;p.position.copy(p.parent.worldToLocal(t.Pelvis.clone().add(m))),p.updateMatrixWorld(!0);let y=.12*x+.24*g;o("Body",Ru(y,-.085*d)),o("Head",Ru(y+.37*g+.045*f(2.12,2.68)));let _=f(.7,1.48),v=f(.95,1.82);for(let b of[1,-1]){let C=t["Foot"+b].clone(),F=b===1?_:v;C.z+=(b===1?.332:-.336)*F,C.y+=.068*Math.sin(Math.PI*F)+(b===1?0:.067*F),l("Thigh"+b,"Shin"+b,"Foot"+b,C,Er(.055*b,0,1)),o("Foot"+b,Ru(b===1?0:1.26*v))}let S=t.Point.clone().lerp(h,x);S.y+=.047*Math.sin(Math.PI*x);let w=c.clone().normalize().lerp(Er(.036,-1,.172),x).normalize(),A=S.clone().addScaledVector(w,-c.length());l("Arm-1","Forearm-1","Grip",A,Er(-.92,-.64,-.52)),o("Grip",Jf(c,w));let E=t.Palm.clone().lerp(Er(.157,.51,.34),d);E.z+=.096*Math.sin(Math.PI*d),l("Arm1","Forearm1","Palm",E,Er(.86,-.75,-.5)),o("Palm",Ru(-.66*d));let M=R0().set(1,.014*d,0,0,0,1-.399*d,0,.003*d,0,.17*d,1,-.111*d,0,0,0,1);for(let b of["Mantle","Train","Wing1","Wing-1"])a(b,M);a("Skirt",R0().set(1,0,0,m.x,0,1-.2*d,0,-.274*d,0,-.42*d,1,.373*d,0,0,0,1))}}var Ji=(...i)=>new k(...i);async function I0(i,{color:e,units:t,cam:n,scene:r,run:s,army:o,veil:l,fill:a,edgeLight:c,overview:h,draw:u,free:f,low:d}){let g=Object.values(t),x=g.find(Q=>Q.typeId==="k"&&Q.color===e),m=gu(i);m.name="Last Oath",m.traverse(Q=>{Q.isSkinnedMesh&&(Q.material=x.finish)});let p=P0(m);r.add(m),x.restPose.visible=!1;let y=x.position.clone(),_=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,v=g.filter(Q=>Q!==x&&Q.color===e).map(Q=>({p:Q,d:Q.position.distanceTo(y)})),S=Math.max(1,...v.map(Q=>Q.d));for(let Q of v)Q.release=2.18+1.36*Q.d/S;let w=Ji(-.186,0,.335).applyAxisAngle(Ji(0,1,0),x.home).add(y),A=C0(r,y,w,v,S,e==="b",d,_),E=v.length?5.2:3.85;for(let{p:Q}of v)Q.restPose.name="oath",lu(Q.restPose);let M=new St;r.add(M);let b=n.position.clone(),C=x.children.filter(Q=>Q.isMesh&&Q.scale.x<.9),F=Ji(),V=(Q,De)=>{let we=Q.dot(F),pe=Math.abs(Q.x*F.z-Q.z*F.x);return 1-j((De-.61)/.29)*j((we-.08)/.4)*(1-j((pe-.54)/.68))*(1-j((we-2.4)/1.2))},W=Ji(-.6,.3,.8).applyAxisAngle(Ji(0,1,0),x.home).normalize(),B=Ji(Math.sin(x.home),0,Math.cos(x.home)),U=!1,H=!1,O=0,ie=-1,oe=Ji();function me(Q){A.update(Q),m.position.setScalar(0),m.rotation.set(0,0,0),m.updateMatrixWorld(!0),p(Q),m.position.copy(y),m.rotation.y=x.home,m.updateMatrixWorld(!0);for(let[he,be]of C.entries()){let Me=m.getObjectByName(he?"Foot-1":"Foot1").getWorldPosition(Ji());be.position.copy(x.worldToLocal(Me)).setY(.006)}!U&&Q>=1.04&&(U=!0,gn("oathTap",w.x/6,"k"));let De=j((Q-.08)/1.52),we=j((Q-(v.length?2.19:2.32))/(v.length?2.53:1.46)),pe=De*(1-we),K=!f()&&!_;if(K){let he=Ji(0,.19,0).lerp(y.clone().setY(.62-.09*j((Q-1)/.85)),pe),be=b.clone().sub(Ji(0,.19,0)),Me=Math.exp(Ct.lerp(Math.log(be.length()),Math.log(3.12*Math.max(1,1.07/n.aspect)),pe)),re=be.normalize().lerp(W,pe).normalize();n.position.copy(he).addScaledVector(re,Me),F.copy(re).setY(0).normalize(),n.lookAt(he),n.updateMatrixWorld(),a.position.copy(y).addScaledVector(W,2).setY(2.5),c.position.copy(y).addScaledVector(B,-1.3).setY(1.95),a.intensity=3.7*pe,c.intensity=8*pe}for(let he of g){if(he===x||!he.visible&&!he.ghosts&&!he.screened)continue;let be=K?V(oe.copy(he.position).sub(y),pe):1;l(he,be),he.screened=be<=.005}let Y=Q-O;for(;Y>0;){let he=Math.min(Y,.016666666666666666);Wr(he,j((Q-4.24)/.75),M),Y-=he}O=Q,Q>=1.95&&!H&&v.length&&(gn("oathCrack",y.x/6,"k"),H=!0);for(let he of v){let{p:be}=he;if(he.released||Q<he.release)continue;he.released=!0,be.screened=!1,be.visible=!0,l(be,1);let Me=M.children.length;Gr(be,o[e],be.position.clone().sub(y).normalize(),M);for(let re of M.children.slice(Me))re.v.multiplyScalar(.57),re.spin.multiplyScalar(.74);Q-ie>.17&&(gn(ie<0?"oathBreak":"oathStone",be.position.x/6,be.typeId),ie=Q)}if(Q>=4.99){M.visible=!1;return}for(let he of M.children){let be=K?V(oe.copy(he.position).sub(y),pe):1;he.visible=!0,l(he,be)}}await s(E,Q=>me(Q*E));for(let Q of g)Q.color!==e&&l(Q,1);for(let Q of M.children)l(Q,1);return A.dispose(),M.removeFromParent(),a.intensity=c.intensity=0,f()||h(),gn("end"),u(),()=>{m.removeFromParent(),m.traverse(Q=>{Q.isSkinnedMesh&&Q.skeleton.dispose()})}}var rt=!0;async function ot(){let i=await E0();return Rm(i),i.finale=e=>I0(i.capture.kingModel,e),i}function ed(i){let e=[];function t(f,d,g=0,x=1){e.push({id:f,profile:d,side:g,wrap:x})}let n=i==="k",r=i==="q",s=i==="b",o=i==="n",l=i==="p",a=i==="r";if(i==="h"){t("chest",[[99,8,45,0,-38],[106,29,100,0,-11],[120,43,125,0,-6],[148,53,128,0,-5],[177,52,121,0,-2],[201,31,78,0,14],[211,10,45,0,17]],0,1.55),t("neck",[[26,13,23,0,102],[42,19,34,0,102],[67,21,40,0,88],[105,33,47,0,79],[151,51,49,0,73],[178,46,36,0,80],[192,32,20,0,85]],0,1.42),t("muzzle",[[16,7,11,0,126],[24,15,21,0,128],[54,22,27,0,134],[71,14,20,0,143],[89,12,15,0,156],[99,9,10,0,161],[105,4,4,0,158]],0,1.38),t("tail",[[115,7,11,0,-115],[145,16,23,0,-142],[192,18,20,0,-149],[241,15,20,0,-150],[271,12,13,0,-150],[294,2,2,0,-154]],0,1.6);for(let f of[-1,1]){t("ear"+f,[[6,1,1,15,143],[19,5,5,13,139],[35,6,6,11,135]],f,1.3);for(let d=0;d<2;d++){let g=d?-110:73;t("hoof"+(d*2+(f===1?1:0)),[[154,19,34,26,g],[193,21,31,25,g],[224,12,19,22,g-3-d*17],[245,14,16,22,g-6-d*19],[264,9,12,22,g-10-d*17],[291,9,12,21,g-13-d*15],[303,11,14,21,g-10-d*16],[314,8,11,21,g-6-d*14],[331,13,19,21,g+3-d*12],[336,12,19,21,g+4-d*12]],f,1.35)}}return(r||s)&&(e.find(f=>f.id==="skirt").profile.push([245,44,31],[287,51,38],[328,57,41],[337,59,42]),r&&t("hair",[[29,13,10,0,-6],[48,17,15,0,-10],[71,24,17,0,-18],[91,28,17,0,-26],[120,14,12,0,-32],[129,4,6,0,-31]])),e}s&&t("head",[[6,1,2],[22,12,13],[32,18,17],[47,15,18],[57,17,20],[72,24,23],[85,20,21],[99,6,9,0,17]]),r&&t("head",[[25,14,14],[33,16,16],[42,16,19],[54,16,18],[61,13,16],[67,9,12],[83,11,12]]),l&&t("head",[[5,2,4],[9,9,13],[17,15,20],[27,17,23],[32,18,24],[36,16,22],[46,18,21],[51,12,16],[61,10,12]]),n&&t("head",[[14,16,16],[26,17,18],[34,18,19],[45,21,21],[55,23,23],[66,24,23],[76,16,15,0,12],[86,3,3,0,21]]),o&&t("head",[[5,2,6,4,-6],[14,10,19,5,-5],[26,11,24,7,-10],[35,16,22,3,-5],[46,18,23],[60,17,21],[71,20,21],[87,5,8,0,13]]),a&&t("head",[[8,16,18],[21,16,19],[25,15,18],[28,16,19],[43,17,20],[54,17,16]]),(n||r||s)&&t("cape",[[62,22,6,0,-12],[77,48,13,0,-21],[116,62,17,0,-26],[181,69,21,0,-35],[256,75,25,0,-41],[313,71,22,0,-46],[333,69,18,0,-49],[337,40,12,0,-48]],0,.75);let h=o?73:n?65:s?78:r?71:48,u=n||o||r||s?141:125;t("body",[[h-6,12,15],[h+1,24,23],[h+13,a?43:33,26],[h+31,a?44:34,a?36:31],[u-14,a?34:26,26],[u-5,a?33:25,23],[u,a?35:29,26],[u+12,a?39:31,25]],0,.51),t("skirt",[[u-3,a?34:27,23],[u+7,a?37:31,26],[u+34,a?49:37,29],[n?228:a?206:o?204:209,n?45:a?56:43,33],[n?251:a?223:o?216:215,n?43:a?54:40,30]],0,1.1);for(let f of[-1,1]){let d=a?1.24:1,g=n?130:o?138:s?142:r?134:122,x=o?186:n?179:s?188:173,m=a?57:l?40:o?39:r?36:44;t("arm"+f,[[h-3,4,6,m],[h+3,14,17,m],[h+14,19*d,24*d,m+1],[h+26,17*d,23*d,m+3],[h+38,18*d,24*d,m+5],[g-23,10*d,14*d,m+6],[g-7,13*d,16*d,m+8],[g+4,12*d,14*d,m+9]],f),t("fore"+f,[[g-10,10*d,13*d,m+8],[g,15*d,17*d,m+9,1],[g+10,12*d,15*d,m+11,4],[x-16,8*d,10*d,m+15,10],[x-10,10*d,12*d,m+16,13],[x-6,7*d,9*d,m+16,14],[x+2,11*d,12*d,m+16,17],[x+12,8*d,10*d,m+15,19],[x+15,3,4,m+15,18]],f);let p=a?36:n?23:24;t("leg"+f,[[u+23,16*d,20,p-4],[191,19*d,21,p],[216,13*d,16,p+2,3],[230,15*d,18,p+3,4],[241,13*d,15,p+3,3]],f),t("calf"+f,[[222,12*d,14,p+3,3],[234,14*d,16,p+3,2],[244,11*d,13,p+4,0],[258,15*d,16,p+5,-2],[280,12*d,14,p+6,-5],[303,9*d,11,p+8,-7],[312,11*d,13,p+8,-6],[317,10*d,11,p+9,-6],[329,12*d,24,p+10,4],[338,14*d,29,p+11,8],[341,13*d,27,p+11,8]],f,1.24)}return(r||s)&&(e.find(f=>f.id==="skirt").profile.push([245,44,31],[287,51,38],[328,57,41],[337,59,42]),r&&t("hair",[[29,13,10,0,-6],[48,17,15,0,-10],[71,24,17,0,-18],[91,28,17,0,-26],[120,14,12,0,-32],[129,4,6,0,-31]])),e}function L0(i,e,t){let{profile:n,side:r,id:s}=i,o=n[0][0]+t*(n.at(-1)[0]-n[0][0]),l=1;for(;l<n.length-1&&n[l][0]<o;)l++;let a=n[l-1],c=n[l],h=(o-a[0])/(c[0]-a[0]),u=_=>(a[_]||0)*(1-h)+(c[_]||0)*h,f=(e-.5)*2*Math.PI,d=Math.cos(f),g=Math.sin(f),x=s==="cape"||s==="skirt",m=x?1+(.014+.055*t)*Math.sin(f*16+t*1.4):1,p=u(3)*r+g*u(1)*m,y=u(4)+d*u(2)*m;return s==="head"&&Math.abs(f)<1&&(y+=Math.exp(-f*f*24)*2.6*Math.sin(t*Math.PI)),[p,o,y,d]}var k0={},$b={},td={},Du={},tl=Math.PI,Iu;function ku(i=()=>{}){if(!Iu){let e=0;Iu=Promise.all([..."pknrbqh"].map(async t=>{let n=await new dn().loadAsync("stone/"+t+".webp");n.colorSpace=Mt,n.anisotropy=1,k0[t]=n,i(++e)})).catch(t=>{throw Iu=null,t})}return Iu}function Kb(i,e,t){let n=i+e+t;if(td[n])return td[n];let r=k0[i]||null,s=e?7700370:16775922,o=t?new Da({color:s,map:r,emissive:e?1317411:1511950}):new Zt({color:s,roughness:e?.44:.54,metalness:e?.12:.02,map:r,bumpMap:r,bumpScale:.0045,emissive:e?856346:723204});return e&&!t&&(o.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 #ifdef USE_MAP
 vec3 albedo=texture2D(map,vMapUv).rgb;
 float gild=smoothstep(.16,.40,albedo.r-albedo.b);
 diffuseColor.rgb=mix(diffuseColor.rgb,albedo*vec3(.70,.51,.29),gild*.84);
 #endif`)}),td[n]=o,o}var ii=(...i)=>new k(...i);function Qb(i,e,t,n,r,s){let o=s+i.id+r;if(Du[o])return Du[o];let l=i.id==="head",a=r?2:l?46:22,c=r?10:l?48:24,h=new kt,u=[],f=[],d=[],g=new Set(i.profile.map(y=>(y[0]-i.profile[0][0])/(i.profile.at(-1)[0]-i.profile[0][0])));for(let y=0;y<=a;y++)g.add(y/a);let x=Array.from(g).sort((y,_)=>y-_);for(let y=0;y<x.length;y++)for(let _=0;_<=c;_++){let v=_/c,S=x[y],[w,A,E,M]=L0(i,v,S);if(l&&M>.4){let b=(v-.5)*2*tl,C={k:44,q:46,b:56,n:55,p:32,r:26}[s]||44,F=Math.exp(-b*b*46-(A-C-5)**2/24),V=Math.exp(-((Math.abs(b)-.37)**2)*38-(A-C)**2/7);E+=(F*4.4-V*1.9)*M}if(u.push(w*t-n.x,(341-A)*t-n.y,E*t-n.z),f.push((e%4+(4.5+503*v)/512)/4,1-(Math.floor(e/4)+(4.5+503*S)/512)/4),_&&y){let b=y*(c+1)+_;d.push(b-c-2,b-1,b,b-c-2,b,b-c-1)}}let m=(x.length-1)*(c+1);for(let y=1;y<c-1;y++)d.push(0,y,y+1,m,m+y+1,m+y);h.setAttribute("position",new mt(u,3)),h.setAttribute("uv",new mt(f,2)),h.setIndex(d),h.computeVertexNormals();let p=h.attributes.normal;for(let y=0;y<x.length;y++){let _=y*(c+1),v=ii().fromBufferAttribute(p,_).add(ii().fromBufferAttribute(p,_+c)).normalize();p.setXYZ(_,v.x,v.y,v.z),p.setXYZ(_+c,v.x,v.y,v.z)}return Du[o]=h,h}function nd(i,e,t){let n=new ft(e,t);return n.castShadow=n.receiveShadow=!0,i.add(n),n}function F0(i,e,t,n){let r=new Map;function s(a,c,h,u,f=e,d=0,g=0,x=0){a.rotateX(d),a.rotateY(g),a.rotateZ(x),a.translate(c,h,u),r.has(f)||r.set(f,[]),r.get(f).push(a.index?a.toNonIndexed():a)}function o(a,c,h,u=e){s(new Br(a,a,h-c,12),0,(c+h)/2,0,u)}function l(a,c=e,h=16){s(new La(a.map(([u,f])=>new $e(f,u)),h),0,0,0,c)}n(s,o,l);for(let[a,c]of r)nd(i,$n(c),a)}var Lu=new Zt({color:12040634,roughness:.27,metalness:.47}),Zb=new Zt({color:4404010,roughness:.72});function jb(i,e,t,n){F0(i,t,Lu,(r,s,o)=>{let l=e==="p"||e==="b",a=e==="r";s(.017,l?-.38:-.125,l?.71:a?.58:.15,Zb);for(let c=-5;c<=5;c++)s(.019,c*.019,c*.019+.005);if(o([[-.177,0],[-.156,.03],[-.129,.034],[-.12,.016]]),l)if(s(.012,.1,.77),s(.023,.675,.718),s(.026,-.393,-.365),e==="p")o([[.715,.012],[.76,.055],[.84,.032],[1.01,0]],Lu,4);else{for(let c=0;c<8;c++){let h=c*tl/4;r(new So(.066,.009,5,18),.045*Math.sin(h),.807,.045*Math.cos(h),t,0,h+tl/2,0)}o([[.72,.01],[.785,.042],[.856,.035],[.964,0]],n,8)}else if(a){r(new nn(.126,.139,.275),0,.504,0,n);for(let c of[-1,1])r(new nn(.159,.169,.036),0,.504,c*.135),r(new nn(.126,.137,.026),0,.504,c*.162,Lu),r(new Wn(.059),c*.069,.504,0,t);s(.038,.416,.597)}else{let c=e==="k"?.85:e==="n"?.78:.73;o([[.11,.024],[.151,.054],[.212,.045],[c-.105,.026],[c,0]],Lu,4);for(let h of[-1,1])r(new nn(.13,.023,.033),h*.06,.12,0,t,0,0,h*.16),r(new Wn(.026),h*.122,.131,0);r(new Wn(.045),0,.123,0)}})}function Jb(i,e,t,n,r){let s=new St,o=i==="n",l={p:1.03,b:1.346,k:1.458,n:1.088,r:1.28,q:1.394}[i],a=l/341,c=new Map([[s,ii()]]);function h(m,p,y){let _=new St;return _.name=p,_.position.copy(y).sub(c.get(m)),m.add(_),c.set(_,y),_}let u=h(s,"spine",ii(0,186*a,0)),f=h(u,"head",ii(0,(i==="b"?257:277)*a,0)),d={head:f,body:u,skirt:u,cape:u,hair:f},g=ed(i);for(let m of[-1,1]){let p=g.find(M=>M.id==="arm"+m).profile,y=g.find(M=>M.id==="fore"+m).profile,_=d["arm"+m]=h(u,"arm"+m,ii(m*p[0][3]*a,(341-p[1][0])*a,0)),v=d["fore"+m]=h(_,"fore"+m,ii(m*y[1][3]*a,(341-y[1][0])*a,0)),S=y.at(-3),w=h(v,m===1?"blade":"hand",ii(m*S[3]*a,(341-S[0])*a,S[4]*a));m===1&&jb(w,i,t,e);let A=d["leg"+m]=h(s,"leg"+m,ii(m*24*a,168*a,0)),E=d["calf"+m]=h(A,"calf"+m,ii(m*28*a,108*a,0));o&&(A.rotation.z=m*.495,E.rotation.z=-m*.49,A.rotation.x=-.72,E.rotation.x=1.04)}function x(m,p,y){p.forEach((_,v)=>{let S=d[_.id];nd(S,Qb(_,v,y,c.get(S),n,m),Kb(m,r,n))})}if(x(i,g,a),o){let m=h(s,"mount",ii());for(let y of["chest","tail","neck","muzzle","ear1","ear-1"])d[y]=m;let p=1.045/341;for(let y=0;y<4;y++)d["hoof"+y]=h(m,"hoof"+y,ii((y%2?1:-1)*.072,.448,y<2?.209:-.336));x("h",ed("h"),p);for(let y of[u,d.leg1,d["leg-1"]])y.position.y+=.19;d.skirt.children.find(y=>y.isMesh&&y.geometry===Du[i+"skirt"+n]).scale.y=.79}if(i==="k"||i==="q"||i==="b"||i==="r"){let m=h(f,"diadem",ii(0,a*(i==="r"?319:i==="b"?294:311),0));F0(m,t,e,(p,y,_)=>{let v=a*(i==="q"?16:18);for(let S=0;S<2;S++)p(new So(v,.0035,6,32),0,S*.017,0,t,tl/2);for(let S=0;S<12;S++){let w=S*tl/6,A=Math.sin(w)*v,E=Math.cos(w)*v;if(i==="r"){S%2&&p(new nn(.036,.049,.019),A,.034,E,e,0,w);continue}let M=(S%2?.061:.099)*(i==="b"?.62:1);p(new Ia(.012,M,5),A*1.06,M/2+.011,E*1.06,t,.16*Math.cos(w),0,-.16*Math.sin(w)),p(new Wn(.011),A*1.13,M+.013,E*1.13)}})}return s}function U0(i,e,t,n,r){let s=i+e.uuid+r,o=($b[s]??=Jb(i,e,t,r,e.color.r<.2)).clone();o.typeId=i;for(let l of["spine","head","blade","hand","leg1","leg-1","calf1","calf-1","arm1","arm-1","fore1","fore-1","hoof0","hoof1","hoof2","hoof3","mount"])o[l]=o.getObjectByName(l);return o.rest=o.spine.position.y,o.fore1.rotation.x=-.59,o["fore-1"].rotation.x=-.24,o.blade.rotation.x=.87,o}var D0=new Map;function N0(i){let e=i.typeId+i.color,t=D0.get(e);if(!t){let s=new Map,o=i.position.clone(),l=i.rotation.y;i.position.set(0,0,0),i.rotation.y=0,i.updateMatrixWorld(!0),i.traverse(a=>{if(!a.isMesh||a.material.transparent)return;let c=a.geometry.clone().applyMatrix4(a.matrixWorld);s.has(a.material)||s.set(a.material,[]),s.get(a.material).push(c.index?c.toNonIndexed():c)}),i.position.copy(o),i.rotation.y=l,t=new St;for(let[a,c]of s)nd(t,$n(c),a);D0.set(e,t)}let n=t.clone(),r=i.children.filter(s=>!s.isMesh);for(let s of r)s.visible=!1;i.add(n),i.awaken=()=>{i.remove(n);for(let s of r)s.visible=!0}}function eM(i){return i!==null?{comment:i,variations:[]}:{variations:[]}}function tM(i,e,t,n,r){let s={move:i,variations:r};return e&&(s.suffix=e),t&&(s.nag=t),n!==null&&(s.comment=n),s}function nM(...i){let[e,...t]=i,n=e;for(let r of t)r!==null&&(n.variations=[r,...r.variations],r.variations=[],n=r);return e}function iM(i,e){if(e.marker&&e.marker.comment){let t=e.root;for(;;){let n=t.variations[0];if(!n){t.comment=e.marker.comment;break}t=n}}return{headers:i,root:e.root,result:(e.marker&&e.marker.result)??void 0}}function rM(i,e){function t(){this.constructor=i}t.prototype=e.prototype,i.prototype=new t}function jo(i,e,t,n){var r=Error.call(this,i);return Object.setPrototypeOf&&Object.setPrototypeOf(r,jo.prototype),r.expected=e,r.found=t,r.location=n,r.name="SyntaxError",r}rM(jo,Error);function id(i,e,t){return t=t||" ",i.length>e?i:(e-=i.length,t+=t.repeat(e),i+t.slice(0,e))}jo.prototype.format=function(i){var e="Error: "+this.message;if(this.location){var t=null,n;for(n=0;n<i.length;n++)if(i[n].source===this.location.source){t=i[n].text.split(/\r\n|\n|\r/g);break}var r=this.location.start,s=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(r):r,o=this.location.source+":"+s.line+":"+s.column;if(t){var l=this.location.end,a=id("",s.line.toString().length," "),c=t[r.line-1],h=r.line===l.line?l.column:c.length+1,u=h-r.column||1;e+=`
 --> `+o+`
`+a+` |
`+s.line+" | "+c+`
`+a+" | "+id("",r.column-1," ")+id("",u,"^")}else e+=`
 at `+o}return e};jo.buildMessage=function(i,e){var t={literal:function(c){return'"'+r(c.text)+'"'},class:function(c){var h=c.parts.map(function(u){return Array.isArray(u)?s(u[0])+"-"+s(u[1]):s(u)});return"["+(c.inverted?"^":"")+h.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(c){return c.description}};function n(c){return c.charCodeAt(0).toString(16).toUpperCase()}function r(c){return c.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(h){return"\\x0"+n(h)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(h){return"\\x"+n(h)})}function s(c){return c.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(h){return"\\x0"+n(h)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(h){return"\\x"+n(h)})}function o(c){return t[c.type](c)}function l(c){var h=c.map(o),u,f;if(h.sort(),h.length>0){for(u=1,f=1;u<h.length;u++)h[u-1]!==h[u]&&(h[f]=h[u],f++);h.length=f}switch(h.length){case 1:return h[0];case 2:return h[0]+" or "+h[1];default:return h.slice(0,-1).join(", ")+", or "+h[h.length-1]}}function a(c){return c?'"'+r(c)+'"':"end of input"}return"Expected "+l(i)+" but "+a(e)+" found."};function sM(i,e){e=e!==void 0?e:{};var t={},n=e.grammarSource,r={pgn:vi},s=vi,o="[",l='"',a="]",c=".",h="O-O-O",u="O-O",f="0-0-0",d="0-0",g="$",x="{",m="}",p=";",y="(",_=")",v="1-0",S="0-1",w="1/2-1/2",A="*",E=/^[a-zA-Z]/,M=/^[^"]/,b=/^[0-9]/,C=/^[.]/,F=/^[a-zA-Z1-8\-=]/,V=/^[+#]/,W=/^[!?]/,B=/^[^}]/,U=/^[^\r\n]/,H=/^[ \t\r\n]/,O=qt("tag pair"),ie=et("[",!1),oe=et('"',!1),me=et("]",!1),Q=qt("tag name"),De=pt([["a","z"],["A","Z"]],!1,!1),we=qt("tag value"),pe=pt(['"'],!0,!1),K=qt("move number"),Y=pt([["0","9"]],!1,!1),he=et(".",!1),be=pt(["."],!1,!1),Me=qt("standard algebraic notation"),re=et("O-O-O",!1),Pe=et("O-O",!1),I=et("0-0-0",!1),Fe=et("0-0",!1),ve=pt([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),Se=pt(["+","#"],!1,!1),ye=qt("suffix annotation"),se=pt(["!","?"],!1,!1),ee=qt("NAG"),le=et("$",!1),Ee=qt("brace comment"),Ie=et("{",!1),L=pt(["}"],!0,!1),T=et("}",!1),R=qt("rest of line comment"),D=et(";",!1),z=pt(["\r",`
`],!0,!1),N=qt("variation"),ce=et("(",!1),J=et(")",!1),fe=qt("game termination marker"),Re=et("1-0",!1),de=et("0-1",!1),Te=et("1/2-1/2",!1),Xe=et("*",!1),Be=qt("whitespace"),Ne=pt([" ","	","\r",`
`],!1,!1),Je=function(q,ne){return iM(q,ne)},G=function(q){return Object.fromEntries(q)},Ce=function(q,ne){return[q,ne]},ke=function(q,ne){return{root:q,marker:ne}},Oe=function(q,ne){return nM(eM(q),...ne.flat())},ge=function(q,ne,te,Ae,Ve){return tM(q,ne,te,Ae,Ve)},xe=function(q){return q},ze=function(q){return q.replace(/[\r\n]+/g," ")},Le=function(q){return q.trim()},Ke=function(q){return q},at=function(q,ne){return{result:q,comment:ne}},Z=e.peg$currPos|0,_t=[{line:1,column:1}],lt=Z,gt=e.peg$maxFailExpected||[],_e=e.peg$silentFails|0,We;if(e.startRule){if(!(e.startRule in r))throw new Error(`Can't start parsing from rule "`+e.startRule+'".');s=r[e.startRule]}function et(q,ne){return{type:"literal",text:q,ignoreCase:ne}}function pt(q,ne,te){return{type:"class",parts:q,inverted:ne,ignoreCase:te}}function sn(){return{type:"end"}}function qt(q){return{type:"other",description:q}}function Fn(q){var ne=_t[q],te;if(ne)return ne;if(q>=_t.length)te=_t.length-1;else for(te=q;!_t[--te];);for(ne=_t[te],ne={line:ne.line,column:ne.column};te<q;)i.charCodeAt(te)===10?(ne.line++,ne.column=1):ne.column++,te++;return _t[q]=ne,ne}function tr(q,ne,te){var Ae=Fn(q),Ve=Fn(ne),Qe={source:n,start:{offset:q,line:Ae.line,column:Ae.column},end:{offset:ne,line:Ve.line,column:Ve.column}};return Qe}function Ze(q){Z<lt||(Z>lt&&(lt=Z,gt=[]),gt.push(q))}function qs(q,ne,te){return new jo(jo.buildMessage(q,ne),q,ne,te)}function vi(){var q,ne,te;return q=Z,ne=nr(),te=X(),q=Je(ne,te),q}function nr(){var q,ne,te;for(q=Z,ne=[],te=Cr();te!==t;)ne.push(te),te=Cr();return te=xt(),q=G(ne),q}function Cr(){var q,ne,te,Ae,Ve,Qe,tn;return _e++,q=Z,xt(),i.charCodeAt(Z)===91?(ne=o,Z++):(ne=t,_e===0&&Ze(ie)),ne!==t?(xt(),te=zn(),te!==t?(xt(),i.charCodeAt(Z)===34?(Ae=l,Z++):(Ae=t,_e===0&&Ze(oe)),Ae!==t?(Ve=P(),i.charCodeAt(Z)===34?(Qe=l,Z++):(Qe=t,_e===0&&Ze(oe)),Qe!==t?(xt(),i.charCodeAt(Z)===93?(tn=a,Z++):(tn=t,_e===0&&Ze(me)),tn!==t?q=Ce(te,Ve):(Z=q,q=t)):(Z=q,q=t)):(Z=q,q=t)):(Z=q,q=t)):(Z=q,q=t),_e--,q===t&&_e===0&&Ze(O),q}function zn(){var q,ne,te;if(_e++,q=Z,ne=[],te=i.charAt(Z),E.test(te)?Z++:(te=t,_e===0&&Ze(De)),te!==t)for(;te!==t;)ne.push(te),te=i.charAt(Z),E.test(te)?Z++:(te=t,_e===0&&Ze(De));else ne=t;return ne!==t?q=i.substring(q,Z):q=ne,_e--,q===t&&(ne=t,_e===0&&Ze(Q)),q}function P(){var q,ne,te;for(_e++,q=Z,ne=[],te=i.charAt(Z),M.test(te)?Z++:(te=t,_e===0&&Ze(pe));te!==t;)ne.push(te),te=i.charAt(Z),M.test(te)?Z++:(te=t,_e===0&&Ze(pe));return q=i.substring(q,Z),_e--,ne=t,_e===0&&Ze(we),q}function X(){var q,ne,te;return q=Z,ne=ae(),xt(),te=At(),te===t&&(te=null),xt(),q=ke(ne,te),q}function ae(){var q,ne,te,Ae;for(q=Z,ne=qe(),ne===t&&(ne=null),te=[],Ae=ue();Ae!==t;)te.push(Ae),Ae=ue();return q=Oe(ne,te),q}function ue(){var q,ne,te,Ae,Ve,Qe,tn,_i;if(q=Z,xt(),$(),xt(),ne=Ue(),ne!==t){for(te=Ge(),te===t&&(te=null),Ae=[],Ve=Ye();Ve!==t;)Ae.push(Ve),Ve=Ye();for(Ve=xt(),Qe=qe(),Qe===t&&(Qe=null),tn=[],_i=tt();_i!==t;)tn.push(_i),_i=tt();q=ge(ne,te,Ae,Qe,tn)}else Z=q,q=t;return q}function $(){var q,ne,te,Ae,Ve,Qe;for(_e++,q=Z,ne=[],te=i.charAt(Z),b.test(te)?Z++:(te=t,_e===0&&Ze(Y));te!==t;)ne.push(te),te=i.charAt(Z),b.test(te)?Z++:(te=t,_e===0&&Ze(Y));if(i.charCodeAt(Z)===46?(te=c,Z++):(te=t,_e===0&&Ze(he)),te!==t){for(Ae=xt(),Ve=[],Qe=i.charAt(Z),C.test(Qe)?Z++:(Qe=t,_e===0&&Ze(be));Qe!==t;)Ve.push(Qe),Qe=i.charAt(Z),C.test(Qe)?Z++:(Qe=t,_e===0&&Ze(be));ne=[ne,te,Ae,Ve],q=ne}else Z=q,q=t;return _e--,q===t&&(ne=t,_e===0&&Ze(K)),q}function Ue(){var q,ne,te,Ae,Ve,Qe;if(_e++,q=Z,ne=Z,i.substr(Z,5)===h?(te=h,Z+=5):(te=t,_e===0&&Ze(re)),te===t&&(i.substr(Z,3)===u?(te=u,Z+=3):(te=t,_e===0&&Ze(Pe)),te===t&&(i.substr(Z,5)===f?(te=f,Z+=5):(te=t,_e===0&&Ze(I)),te===t&&(i.substr(Z,3)===d?(te=d,Z+=3):(te=t,_e===0&&Ze(Fe)),te===t))))if(te=Z,Ae=i.charAt(Z),E.test(Ae)?Z++:(Ae=t,_e===0&&Ze(De)),Ae!==t){if(Ve=[],Qe=i.charAt(Z),F.test(Qe)?Z++:(Qe=t,_e===0&&Ze(ve)),Qe!==t)for(;Qe!==t;)Ve.push(Qe),Qe=i.charAt(Z),F.test(Qe)?Z++:(Qe=t,_e===0&&Ze(ve));else Ve=t;Ve!==t?(Ae=[Ae,Ve],te=Ae):(Z=te,te=t)}else Z=te,te=t;return te!==t?(Ae=i.charAt(Z),V.test(Ae)?Z++:(Ae=t,_e===0&&Ze(Se)),Ae===t&&(Ae=null),te=[te,Ae],ne=te):(Z=ne,ne=t),ne!==t?q=i.substring(q,Z):q=ne,_e--,q===t&&(ne=t,_e===0&&Ze(Me)),q}function Ge(){var q,ne,te;for(_e++,q=Z,ne=[],te=i.charAt(Z),W.test(te)?Z++:(te=t,_e===0&&Ze(se));te!==t;)ne.push(te),ne.length>=2?te=t:(te=i.charAt(Z),W.test(te)?Z++:(te=t,_e===0&&Ze(se)));return ne.length<1?(Z=q,q=t):q=ne,_e--,q===t&&(ne=t,_e===0&&Ze(ye)),q}function Ye(){var q,ne,te,Ae,Ve;if(_e++,q=Z,xt(),i.charCodeAt(Z)===36?(ne=g,Z++):(ne=t,_e===0&&Ze(le)),ne!==t){if(te=Z,Ae=[],Ve=i.charAt(Z),b.test(Ve)?Z++:(Ve=t,_e===0&&Ze(Y)),Ve!==t)for(;Ve!==t;)Ae.push(Ve),Ve=i.charAt(Z),b.test(Ve)?Z++:(Ve=t,_e===0&&Ze(Y));else Ae=t;Ae!==t?te=i.substring(te,Z):te=Ae,te!==t?q=xe(te):(Z=q,q=t)}else Z=q,q=t;return _e--,q===t&&_e===0&&Ze(ee),q}function qe(){var q;return q=ct(),q===t&&(q=ut()),q}function ct(){var q,ne,te,Ae,Ve;if(_e++,q=Z,i.charCodeAt(Z)===123?(ne=x,Z++):(ne=t,_e===0&&Ze(Ie)),ne!==t){for(te=Z,Ae=[],Ve=i.charAt(Z),B.test(Ve)?Z++:(Ve=t,_e===0&&Ze(L));Ve!==t;)Ae.push(Ve),Ve=i.charAt(Z),B.test(Ve)?Z++:(Ve=t,_e===0&&Ze(L));te=i.substring(te,Z),i.charCodeAt(Z)===125?(Ae=m,Z++):(Ae=t,_e===0&&Ze(T)),Ae!==t?q=ze(te):(Z=q,q=t)}else Z=q,q=t;return _e--,q===t&&(ne=t,_e===0&&Ze(Ee)),q}function ut(){var q,ne,te,Ae,Ve;if(_e++,q=Z,i.charCodeAt(Z)===59?(ne=p,Z++):(ne=t,_e===0&&Ze(D)),ne!==t){for(te=Z,Ae=[],Ve=i.charAt(Z),U.test(Ve)?Z++:(Ve=t,_e===0&&Ze(z));Ve!==t;)Ae.push(Ve),Ve=i.charAt(Z),U.test(Ve)?Z++:(Ve=t,_e===0&&Ze(z));te=i.substring(te,Z),q=Le(te)}else Z=q,q=t;return _e--,q===t&&(ne=t,_e===0&&Ze(R)),q}function tt(){var q,ne,te,Ae;return _e++,q=Z,xt(),i.charCodeAt(Z)===40?(ne=y,Z++):(ne=t,_e===0&&Ze(ce)),ne!==t?(te=ae(),te!==t?(xt(),i.charCodeAt(Z)===41?(Ae=_,Z++):(Ae=t,_e===0&&Ze(J)),Ae!==t?q=Ke(te):(Z=q,q=t)):(Z=q,q=t)):(Z=q,q=t),_e--,q===t&&_e===0&&Ze(N),q}function At(){var q,ne,te;return _e++,q=Z,i.substr(Z,3)===v?(ne=v,Z+=3):(ne=t,_e===0&&Ze(Re)),ne===t&&(i.substr(Z,3)===S?(ne=S,Z+=3):(ne=t,_e===0&&Ze(de)),ne===t&&(i.substr(Z,7)===w?(ne=w,Z+=7):(ne=t,_e===0&&Ze(Te)),ne===t&&(i.charCodeAt(Z)===42?(ne=A,Z++):(ne=t,_e===0&&Ze(Xe))))),ne!==t?(xt(),te=qe(),te===t&&(te=null),q=at(ne,te)):(Z=q,q=t),_e--,q===t&&(ne=t,_e===0&&Ze(fe)),q}function xt(){var q,ne;for(_e++,q=[],ne=i.charAt(Z),H.test(ne)?Z++:(ne=t,_e===0&&Ze(Ne));ne!==t;)q.push(ne),ne=i.charAt(Z),H.test(ne)?Z++:(ne=t,_e===0&&Ze(Ne));return _e--,ne=t,_e===0&&Ze(Be),q}if(We=s(),e.peg$library)return{peg$result:We,peg$currPos:Z,peg$FAILED:t,peg$maxFailExpected:gt,peg$maxFailPos:lt};if(We!==t&&Z===i.length)return We;throw We!==t&&Z<i.length&&Ze(sn()),qs(gt,lt<i.length?i.charAt(lt):null,lt<i.length?tr(lt,lt+1):tr(lt,lt))}var Uu=0xffffffffffffffffn;function rd(i,e){return(i<<e|i>>64n-e)&0xffffffffffffffffn}function O0(i,e){return i*e&Uu}function oM(i){return function(){let e=BigInt(i&Uu),t=BigInt(i>>64n&Uu),n=O0(rd(O0(e,5n),7n),9n);return t^=e,e=(rd(e,24n)^t^t<<16n)&Uu,t=rd(t,37n),i=t<<64n|e,n}}var Ou=oM(0xa187eb39cdcaed8f31c4b365b102e01en),aM=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>Ou()))),lM=Array.from({length:8},()=>Ou()),cM=Array.from({length:16},()=>Ou()),sd=Ou(),kn="w",ri="b",ln="p",ud="n",Nu="b",il="r",ts="q",xn="k",od="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",Zo=class{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(e,t){let{color:n,piece:r,from:s,to:o,flags:l,captured:a,promotion:c}=t,h=_n(s),u=_n(o);this.color=n,this.piece=r,this.from=h,this.to=u,this.san=e._moveToSan(t,e._moves({legal:!0})),this.lan=h+u,this.before=e.fen(),e._makeMove(t),this.after=e.fen(),e._undoMove(),this.flags="";for(let f in dt)dt[f]&l&&(this.flags+=Vs[f]);a&&(this.captured=a),c&&(this.promotion=c,this.lan+=c)}isCapture(){return this.flags.indexOf(Vs.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(Vs.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(Vs.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(Vs.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(Vs.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(Vs.BIG_PAWN)>-1}},Cn=-1,Vs={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"};var dt={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},hd={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},uM={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},hM={...hd,...uM},ht={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},ad={b:[16,32,17,15],w:[-16,-32,-17,-15]},B0={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},fM=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],dM=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],pM={p:1,n:2,b:4,r:8,q:16,k:32},mM="pnbrqkPNBRQK",z0=[ud,Nu,il,ts],gM=7,xM=6,yM=1,vM=0,Fu={[xn]:dt.KSIDE_CASTLE,[ts]:dt.QSIDE_CASTLE},Jr={w:[{square:ht.a1,flag:dt.QSIDE_CASTLE},{square:ht.h1,flag:dt.KSIDE_CASTLE}],b:[{square:ht.a8,flag:dt.QSIDE_CASTLE},{square:ht.h8,flag:dt.KSIDE_CASTLE}]},_M={b:yM,w:xM},ld="--";function Hs(i){return i>>4}function rl(i){return i&15}function H0(i){return"0123456789".indexOf(i)!==-1}function _n(i){let e=rl(i),t=Hs(i);return"abcdefgh".substring(e,e+1)+"87654321".substring(t,t+1)}function nl(i){return i===kn?ri:kn}function bM(i){let e=i.split(/\s+/);if(e.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};let t=parseInt(e[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};let n=parseInt(e[4],10);if(isNaN(n)||n<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(e[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(e[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(e[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};let r=e[0].split("/");if(r.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let o=0;o<r.length;o++){let l=0,a=!1;for(let c=0;c<r[o].length;c++)if(H0(r[o][c])){if(a)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};l+=parseInt(r[o][c],10),a=!0}else{if(!/^[prnbqkPRNBQK]$/.test(r[o][c]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};l+=1,a=!1}if(l!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(e[3][1]=="3"&&e[1]=="w"||e[3][1]=="6"&&e[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};let s=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(let{color:o,regex:l}of s){if(!l.test(e[0]))return{ok:!1,error:`Invalid FEN: missing ${o} king`};if((e[0].match(l)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${o} kings`}}return Array.from(r[0]+r[7]).some(o=>o.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function MM(i,e){let t=i.from,n=i.to,r=i.piece,s=0,o=0,l=0;for(let a=0,c=e.length;a<c;a++){let h=e[a].from,u=e[a].to,f=e[a].piece;r===f&&t!==h&&n===u&&(s++,Hs(t)===Hs(h)&&o++,rl(t)===rl(h)&&l++)}return s>0?o>0&&l>0?_n(t):l>0?_n(t).charAt(1):_n(t).charAt(0):""}function es(i,e,t,n,r,s=void 0,o=dt.NORMAL){let l=Hs(n);if(r===ln&&(l===gM||l===vM))for(let a=0;a<z0.length;a++){let c=z0[a];i.push({color:e,from:t,to:n,piece:r,captured:s,promotion:c,flags:o|dt.PROMOTION})}else i.push({color:e,from:t,to:n,piece:r,captured:s,flags:o})}function V0(i){let e=i.charAt(0);return e>="a"&&e<="h"?i.match(/[a-h]\d.*[a-h]\d/)?void 0:ln:(e=e.toLowerCase(),e==="o"?xn:e)}function cd(i){return i.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}var Gs=class{_board=new Array(128);_turn=kn;_header={};_kings={w:Cn,b:Cn};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(e=od,{skipValidation:t=!1}={}){this.load(e,{skipValidation:t})}clear({preserveHeaders:e=!1}={}){this._board=new Array(128),this._kings={w:Cn,b:Cn},this._turn=kn,this._castling={w:0,b:0},this._epSquare=Cn,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=e?this._header:{...hM},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(e,{skipValidation:t=!1,preserveHeaders:n=!1}={}){let r=e.split(/\s+/);if(r.length>=2&&r.length<6){let l=["-","-","0","1"];e=r.concat(l.slice(-(6-r.length))).join(" ")}if(r=e.split(/\s+/),!t){let{ok:l,error:a}=bM(e);if(!l)throw new Error(a)}let s=r[0],o=0;this.clear({preserveHeaders:n});for(let l=0;l<s.length;l++){let a=s.charAt(l);if(a==="/")o+=8;else if(H0(a))o+=parseInt(a,10);else{let c=a<"a"?kn:ri;this._put({type:a.toLowerCase(),color:c},_n(o)),o++}}this._turn=r[1],r[2].indexOf("K")>-1&&(this._castling.w|=dt.KSIDE_CASTLE),r[2].indexOf("Q")>-1&&(this._castling.w|=dt.QSIDE_CASTLE),r[2].indexOf("k")>-1&&(this._castling.b|=dt.KSIDE_CASTLE),r[2].indexOf("q")>-1&&(this._castling.b|=dt.QSIDE_CASTLE),this._epSquare=r[3]==="-"?Cn:ht[r[3]],this._halfMoves=parseInt(r[4],10),this._moveNumber=parseInt(r[5],10),this._hash=this._computeHash(),this._updateSetup(e),this._incPositionCount()}fen({forceEnpassantSquare:e=!1}={}){let t=0,n="";for(let o=ht.a8;o<=ht.h1;o++){if(this._board[o]){t>0&&(n+=t,t=0);let{color:l,type:a}=this._board[o];n+=l===kn?a.toUpperCase():a.toLowerCase()}else t++;o+1&136&&(t>0&&(n+=t),o!==ht.h1&&(n+="/"),t=0,o+=8)}let r="";this._castling[kn]&dt.KSIDE_CASTLE&&(r+="K"),this._castling[kn]&dt.QSIDE_CASTLE&&(r+="Q"),this._castling[ri]&dt.KSIDE_CASTLE&&(r+="k"),this._castling[ri]&dt.QSIDE_CASTLE&&(r+="q"),r=r||"-";let s="-";if(this._epSquare!==Cn)if(e)s=_n(this._epSquare);else{let o=this._epSquare+(this._turn===kn?16:-16),l=[o+1,o-1];for(let a of l){if(a&136)continue;let c=this._turn;if(this._board[a]?.color===c&&this._board[a]?.type===ln){this._makeMove({color:c,from:a,to:this._epSquare,piece:ln,captured:ln,flags:dt.EP_CAPTURE});let h=!this._isKingAttacked(c);if(this._undoMove(),h){s=_n(this._epSquare);break}}}}return[n,this._turn,r,s,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(e){if(!this._board[e])return 0n;let{color:t,type:n}=this._board[e],r={w:0,b:1}[t],s={p:0,n:1,b:2,r:3,q:4,k:5}[n];return aM[r][s][e]}_epKey(){return this._epSquare===Cn?0n:lM[this._epSquare&7]}_castlingKey(){let e=this._castling.w>>5|this._castling.b>>3;return cM[e]}_computeHash(){let e=0n;for(let t=ht.a8;t<=ht.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(e^=this._pieceKey(t))}return e^=this._epKey(),e^=this._castlingKey(),this._turn==="b"&&(e^=sd),e}_updateSetup(e){this._history.length>0||(e!==od?(this._header.SetUp="1",this._header.FEN=e):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(od)}get(e){return this._board[ht[e]]}findPiece(e){let t=[];for(let n=ht.a8;n<=ht.h1;n++){if(n&136){n+=7;continue}!this._board[n]||this._board[n]?.color!==e.color||this._board[n].color===e.color&&this._board[n].type===e.type&&t.push(_n(n))}return t}put({type:e,color:t},n){return this._put({type:e,color:t},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(e,t){this._hash^=this._pieceKey(e),this._board[e]=t,this._hash^=this._pieceKey(e)}_put({type:e,color:t},n){if(mM.indexOf(e.toLowerCase())===-1||!(n in ht))return!1;let r=ht[n];if(e==xn&&!(this._kings[t]==Cn||this._kings[t]==r))return!1;let s=this._board[r];return s&&s.type===xn&&(this._kings[s.color]=Cn),this._set(r,{type:e,color:t}),e===xn&&(this._kings[t]=r),!0}_clear(e){this._hash^=this._pieceKey(e),delete this._board[e]}remove(e){let t=this.get(e);return this._clear(ht[e]),t&&t.type===xn&&(this._kings[t.color]=Cn),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();let e=this._board[ht.e1]?.type===xn&&this._board[ht.e1]?.color===kn,t=this._board[ht.e8]?.type===xn&&this._board[ht.e8]?.color===ri;(!e||this._board[ht.a1]?.type!==il||this._board[ht.a1]?.color!==kn)&&(this._castling.w&=-65),(!e||this._board[ht.h1]?.type!==il||this._board[ht.h1]?.color!==kn)&&(this._castling.w&=-33),(!t||this._board[ht.a8]?.type!==il||this._board[ht.a8]?.color!==ri)&&(this._castling.b&=-65),(!t||this._board[ht.h8]?.type!==il||this._board[ht.h8]?.color!==ri)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===Cn)return;let e=this._epSquare+(this._turn===kn?-16:16),t=this._epSquare+(this._turn===kn?16:-16),n=[t+1,t-1];if(this._board[e]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==nl(this._turn)||this._board[t]?.type!==ln){this._hash^=this._epKey(),this._epSquare=Cn;return}let r=s=>!(s&136)&&this._board[s]?.color===this._turn&&this._board[s]?.type===ln;n.some(r)||(this._hash^=this._epKey(),this._epSquare=Cn)}_attacked(e,t,n){let r=[];for(let s=ht.a8;s<=ht.h1;s++){if(s&136){s+=7;continue}if(this._board[s]===void 0||this._board[s].color!==e)continue;let o=this._board[s],l=s-t;if(l===0)continue;let a=l+119;if(fM[a]&pM[o.type]){if(o.type===ln){if(l>0&&o.color===kn||l<=0&&o.color===ri)if(n)r.push(_n(s));else return!0;continue}if(o.type==="n"||o.type==="k")if(n){r.push(_n(s));continue}else return!0;let c=dM[a],h=s+c,u=!1;for(;h!==t;){if(this._board[h]!=null){u=!0;break}h+=c}if(!u)if(n){r.push(_n(s));continue}else return!0}}return n?r:!1}attackers(e,t){return t?this._attacked(t,ht[e],!0):this._attacked(this._turn,ht[e],!0)}_isKingAttacked(e){let t=this._kings[e];return t===-1?!1:this._attacked(nl(e),t)}hash(){return this._hash.toString(16)}isAttacked(e,t){return this._attacked(t,ht[e])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let e={b:0,n:0,r:0,q:0,k:0,p:0},t=[],n=0,r=0;for(let s=ht.a8;s<=ht.h1;s++){if(r=(r+1)%2,s&136){s+=7;continue}let o=this._board[s];o&&(e[o.type]=o.type in e?e[o.type]+1:1,o.type===Nu&&t.push(r),n++)}if(n===2)return!0;if(n===3&&(e[Nu]===1||e[ud]===1))return!0;if(n===e[Nu]+2){let s=0,o=t.length;for(let l=0;l<o;l++)s+=t[l];if(s===0||s===o)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:e=!1,square:t=void 0,piece:n=void 0}={}){let r=this._moves({square:t,piece:n});return e?r.map(s=>new Zo(this,s)):r.map(s=>this._moveToSan(s,r))}_moves({legal:e=!0,piece:t=void 0,square:n=void 0}={}){let r=n?n.toLowerCase():void 0,s=t?.toLowerCase(),o=[],l=this._turn,a=nl(l),c=ht.a8,h=ht.h1,u=!1;if(r)if(r in ht)c=h=ht[r],u=!0;else return[];for(let d=c;d<=h;d++){if(d&136){d+=7;continue}if(!this._board[d]||this._board[d].color===a)continue;let{type:g}=this._board[d],x;if(g===ln){if(s&&s!==g)continue;x=d+ad[l][0],this._board[x]||(es(o,l,d,x,ln),x=d+ad[l][1],_M[l]===Hs(d)&&!this._board[x]&&es(o,l,d,x,ln,void 0,dt.BIG_PAWN));for(let m=2;m<4;m++)x=d+ad[l][m],!(x&136)&&(this._board[x]?.color===a?es(o,l,d,x,ln,this._board[x].type,dt.CAPTURE):x===this._epSquare&&es(o,l,d,x,ln,ln,dt.EP_CAPTURE))}else{if(s&&s!==g)continue;for(let m=0,p=B0[g].length;m<p;m++){let y=B0[g][m];for(x=d;x+=y,!(x&136);){if(!this._board[x])es(o,l,d,x,g);else{if(this._board[x].color===l)break;es(o,l,d,x,g,this._board[x].type,dt.CAPTURE);break}if(g===ud||g===xn)break}}}}if((s===void 0||s===xn)&&(!u||h===this._kings[l])){if(this._castling[l]&dt.KSIDE_CASTLE){let d=this._kings[l],g=d+2;!this._board[d+1]&&!this._board[g]&&!this._attacked(a,this._kings[l])&&!this._attacked(a,d+1)&&!this._attacked(a,g)&&es(o,l,this._kings[l],g,xn,void 0,dt.KSIDE_CASTLE)}if(this._castling[l]&dt.QSIDE_CASTLE){let d=this._kings[l],g=d-2;!this._board[d-1]&&!this._board[d-2]&&!this._board[d-3]&&!this._attacked(a,this._kings[l])&&!this._attacked(a,d-1)&&!this._attacked(a,g)&&es(o,l,this._kings[l],g,xn,void 0,dt.QSIDE_CASTLE)}}if(!e||this._kings[l]===-1)return o;let f=[];for(let d=0,g=o.length;d<g;d++)this._makeMove(o[d]),this._isKingAttacked(l)||f.push(o[d]),this._undoMove();return f}move(e,{strict:t=!1}={}){let n=null;if(typeof e=="string")n=this._moveFromSan(e,t);else if(e===null)n=this._moveFromSan(ld,t);else if(typeof e=="object"){let s=this._moves();for(let o=0,l=s.length;o<l;o++)if(e.from===_n(s[o].from)&&e.to===_n(s[o].to)&&(!("promotion"in s[o])||e.promotion===s[o].promotion)){n=s[o];break}}if(!n)throw typeof e=="string"?new Error(`Invalid move: ${e}`):new Error(`Invalid move: ${JSON.stringify(e)}`);if(this.isCheck()&&n.flags&dt.NULL_MOVE)throw new Error("Null move not allowed when in check");let r=new Zo(this,n);return this._makeMove(n),this._incPositionCount(),r}_push(e){this._history.push({move:e,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(e,t){this._hash^=this._pieceKey(e),this._board[t]=this._board[e],delete this._board[e],this._hash^=this._pieceKey(t)}_makeMove(e){let t=this._turn,n=nl(t);if(this._push(e),e.flags&dt.NULL_MOVE){t===ri&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=Cn;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),e.captured&&(this._hash^=this._pieceKey(e.to)),this._movePiece(e.from,e.to),e.flags&dt.EP_CAPTURE&&(this._turn===ri?this._clear(e.to-16):this._clear(e.to+16)),e.promotion&&(this._clear(e.to),this._set(e.to,{type:e.promotion,color:t})),this._board[e.to].type===xn){if(this._kings[t]=e.to,e.flags&dt.KSIDE_CASTLE){let r=e.to-1,s=e.to+1;this._movePiece(s,r)}else if(e.flags&dt.QSIDE_CASTLE){let r=e.to+1,s=e.to-2;this._movePiece(s,r)}this._castling[t]=0}if(this._castling[t]){for(let r=0,s=Jr[t].length;r<s;r++)if(e.from===Jr[t][r].square&&this._castling[t]&Jr[t][r].flag){this._castling[t]^=Jr[t][r].flag;break}}if(this._castling[n]){for(let r=0,s=Jr[n].length;r<s;r++)if(e.to===Jr[n][r].square&&this._castling[n]&Jr[n][r].flag){this._castling[n]^=Jr[n][r].flag;break}}if(this._hash^=this._castlingKey(),e.flags&dt.BIG_PAWN){let r;t===ri?r=e.to-16:r=e.to+16,!(e.to-1&136)&&this._board[e.to-1]?.type===ln&&this._board[e.to-1]?.color===n||!(e.to+1&136)&&this._board[e.to+1]?.type===ln&&this._board[e.to+1]?.color===n?(this._epSquare=r,this._hash^=this._epKey()):this._epSquare=Cn}else this._epSquare=Cn;e.piece===ln?this._halfMoves=0:e.flags&(dt.CAPTURE|dt.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===ri&&this._moveNumber++,this._turn=n,this._hash^=sd}undo(){let e=this._hash,t=this._undoMove();if(t){let n=new Zo(this,t);return this._decPositionCount(e),n}return null}_undoMove(){let e=this._history.pop();if(e===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let t=e.move;this._kings=e.kings,this._turn=e.turn,this._castling=e.castling,this._epSquare=e.epSquare,this._halfMoves=e.halfMoves,this._moveNumber=e.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=sd;let n=this._turn,r=nl(n);if(t.flags&dt.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:n})),t.captured)if(t.flags&dt.EP_CAPTURE){let s;n===ri?s=t.to-16:s=t.to+16,this._set(s,{type:ln,color:r})}else this._set(t.to,{type:t.captured,color:r});if(t.flags&(dt.KSIDE_CASTLE|dt.QSIDE_CASTLE)){let s,o;t.flags&dt.KSIDE_CASTLE?(s=t.to+1,o=t.to-1):(s=t.to-2,o=t.to+1),this._movePiece(o,s)}return t}pgn({newline:e=`
`,maxWidth:t=0}={}){let n=[],r=!1;for(let f in this._header)this._header[f]&&n.push(`[${f} "${this._header[f]}"]`+e),r=!0;r&&this._history.length&&n.push(e);let s=f=>{let d=this._comments[this.fen()];if(typeof d<"u"){let g=f.length>0?" ":"";f=`${f}${g}{${d}}`}return f},o=[];for(;this._history.length>0;)o.push(this._undoMove());let l=[],a="";for(o.length===0&&l.push(s(""));o.length>0;){a=s(a);let f=o.pop();if(!f)break;if(!this._history.length&&f.color==="b"){let d=`${this._moveNumber}. ...`;a=a?`${a} ${d}`:d}else f.color==="w"&&(a.length&&l.push(a),a=this._moveNumber+".");a=a+" "+this._moveToSan(f,this._moves({legal:!0})),this._makeMove(f)}if(a.length&&l.push(s(a)),l.push(this._header.Result||"*"),t===0)return n.join("")+l.join(" ");let c=function(){return n.length>0&&n[n.length-1]===" "?(n.pop(),!0):!1},h=function(f,d){for(let g of d.split(" "))if(g){if(f+g.length>t){for(;c();)f--;n.push(e),f=0}n.push(g),f+=g.length,n.push(" "),f++}return c()&&f--,f},u=0;for(let f=0;f<l.length;f++){if(u+l[f].length>t&&l[f].includes("{")){u=h(u,l[f]);continue}u+l[f].length>t&&f!==0?(n[n.length-1]===" "&&n.pop(),n.push(e),u=0):f!==0&&(n.push(" "),u++),n.push(l[f]),u+=l[f].length}return n.join("")}header(...e){for(let t=0;t<e.length;t+=2)typeof e[t]=="string"&&typeof e[t+1]=="string"&&(this._header[e[t]]=e[t+1]);return this._header}setHeader(e,t){return this._header[e]=t??hd[e]??null,this.getHeaders()}removeHeader(e){return e in this._header?(this._header[e]=hd[e]||null,!0):!1}getHeaders(){let e={};for(let[t,n]of Object.entries(this._header))n!==null&&(e[t]=n);return e}loadPgn(e,{strict:t=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(e=e.replace(new RegExp(n,"g"),`
`));let r=sM(e);this.reset();let s=r.headers,o="";for(let c in s)c.toLowerCase()==="fen"&&(o=s[c]),this.header(c,s[c]);if(!t)o&&this.load(o,{preserveHeaders:!0});else if(s.SetUp==="1"){if(!("FEN"in s))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(s.FEN,{preserveHeaders:!0})}let l=r.root;for(;l;){if(l.move){let c=this._moveFromSan(l.move,t);if(c==null)throw new Error(`Invalid move in PGN: ${l.move}`);this._makeMove(c),this._incPositionCount()}l.comment!==void 0&&(this._comments[this.fen()]=l.comment),l=l.variations[0]}let a=r.result;a&&Object.keys(this._header).length&&this._header.Result!==a&&this.setHeader("Result",a)}_moveToSan(e,t){let n="";if(e.flags&dt.KSIDE_CASTLE)n="O-O";else if(e.flags&dt.QSIDE_CASTLE)n="O-O-O";else{if(e.flags&dt.NULL_MOVE)return ld;if(e.piece!==ln){let r=MM(e,t);n+=e.piece.toUpperCase()+r}e.flags&(dt.CAPTURE|dt.EP_CAPTURE)&&(e.piece===ln&&(n+=_n(e.from)[0]),n+="x"),n+=_n(e.to),e.promotion&&(n+="="+e.promotion.toUpperCase())}return this._makeMove(e),this.isCheck()&&(this.isCheckmate()?n+="#":n+="+"),this._undoMove(),n}_moveFromSan(e,t=!1){let n=cd(e);if(t||(n==="0-0"?n="O-O":n==="0-0-0"&&(n="O-O-O")),n==ld)return{color:this._turn,from:0,to:0,piece:"k",flags:dt.NULL_MOVE};let r=V0(n),s=this._moves({legal:!0,piece:r});for(let f=0,d=s.length;f<d;f++)if(n===cd(this._moveToSan(s[f],s)))return s[f];if(t)return null;let o,l,a,c,h,u=!1;if(l=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),l?(o=l[1],a=l[2],c=l[3],h=l[4],a.length==1&&(u=!0)):(l=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),l&&(o=l[1],a=l[2],c=l[3],h=l[4],a.length==1&&(u=!0))),r=V0(n),s=this._moves({legal:!0,piece:o||r}),!c)return null;for(let f=0,d=s.length;f<d;f++)if(a){if((!o||o.toLowerCase()==s[f].piece)&&ht[a]==s[f].from&&ht[c]==s[f].to&&(!h||h.toLowerCase()==s[f].promotion))return s[f];if(u){let g=_n(s[f].from);if((!o||o.toLowerCase()==s[f].piece)&&ht[c]==s[f].to&&(a==g[0]||a==g[1])&&(!h||h.toLowerCase()==s[f].promotion))return s[f]}}else if(n===cd(this._moveToSan(s[f],s)).replace("x",""))return s[f];return null}ascii(){let e=`   +------------------------+
`;for(let t=ht.a8;t<=ht.h1;t++){if(rl(t)===0&&(e+=" "+"87654321"[Hs(t)]+" |"),this._board[t]){let n=this._board[t].type,s=this._board[t].color===kn?n.toUpperCase():n.toLowerCase();e+=" "+s+" "}else e+=" . ";t+1&136&&(e+=`|
`,t+=8)}return e+=`   +------------------------+
`,e+="     a  b  c  d  e  f  g  h",e}perft(e){let t=this._moves({legal:!1}),n=0,r=this._turn;for(let s=0,o=t.length;s<o;s++)this._makeMove(t[s]),this._isKingAttacked(r)||(e-1>0?n+=this.perft(e-1):n++),this._undoMove();return n}setTurn(e){return this._turn==e?!1:(this.move("--"),!0)}turn(){return this._turn}board(){let e=[],t=[];for(let n=ht.a8;n<=ht.h1;n++)this._board[n]==null?t.push(null):t.push({square:_n(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(e.push(t),t=[],n+=8);return e}squareColor(e){if(e in ht){let t=ht[e];return(Hs(t)+rl(t))%2===0?"light":"dark"}return null}history({verbose:e=!1}={}){let t=[],n=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){let r=t.pop();if(!r)break;e?n.push(new Zo(this,r)):n.push(this._moveToSan(r,this._moves())),this._makeMove(r)}return n}_getPositionCount(e){return this._positionCount.get(e)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(e){let t=this._positionCount.get(e)??0;t===1?this._positionCount.delete(e):this._positionCount.set(e,t-1)}_pruneComments(){let e=[],t={},n=r=>{r in this._comments&&(t[r]=this._comments[r])};for(;this._history.length>0;)e.push(this._undoMove());for(n(this.fen());;){let r=e.pop();if(!r)break;this._makeMove(r),n(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(e){this._comments[this.fen()]=e.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){let e=this._comments[this.fen()];return delete this._comments[this.fen()],e}getComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>({fen:e,comment:this._comments[e]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>{let t=this._comments[e];return delete this._comments[e],{fen:e,comment:t}})}setCastlingRights(e,t){for(let r of[xn,ts])t[r]!==void 0&&(t[r]?this._castling[e]|=Fu[r]:this._castling[e]&=~Fu[r]);this._updateCastlingRights();let n=this.getCastlingRights(e);return(t[xn]===void 0||t[xn]===n[xn])&&(t[ts]===void 0||t[ts]===n[ts])}getCastlingRights(e){return{[xn]:(this._castling[e]&Fu[xn])!==0,[ts]:(this._castling[e]&Fu[ts])!==0}}moveNumber(){return this._moveNumber}};function G0(i){let e=new Map;for(let t of i.children){if(!t.isMesh||!t.receiveShadow||t.material.transparent)continue;let n=e.get(t.material)||[];n.push(t),e.set(t.material,n)}for(let[t,n]of e){if(n.length<2)continue;let r=n.map(o=>(o.updateMatrix(),(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(o.matrix))),s=new ft($n(r),t);s.receiveShadow=!0,s.matrixAutoUpdate=!1,i.remove(...n),i.add(s)}}function W0(i,e,t){let n,r=null,s=!0,o=0,l=0,a=0,c=[],h=i.shadowMap;function u(){n&&(n.visible=!1);for(let g of c)g.visible=!0;c.length=0,r=null,s=!0,h.autoUpdate=!0,o=l=a=0}function f(){t.updateWorldMatrix(!0,!0);for(let g of t.children)for(let x of g.children)x.isMesh&&x.material.transparent&&x.geometry.type==="PlaneGeometry"&&x.visible&&c.push(x);c.length&&(n||(n=new Ci(c[0].geometry,c[0].material,96),e.add(n)),n.count=c.length,c.forEach((g,x)=>{n.setMatrixAt(x,g.matrixWorld),g.visible=!1}),n.instanceMatrix.needsUpdate=!0,n.computeBoundingSphere(),n.visible=!0)}function d(g,x){let m=!["play","thinking"].includes(g),p=r!==t.children[0];(m||p||s)&&(c.length&&u(),m||f(),r=t.children[0],h.needsUpdate=!0),h.autoUpdate=!1,s=m;let y=i.xr,_=y.getSession()?.frameRate;_&&o&&x-o<250&&(x-o>1450/_?(l++,a=0):(l=Math.max(0,l-.12),a++),(l>=4||a>_*5)&&(y.setFoveation(Ct.clamp(y.getFoveation()+(l>=4?.12:-.04),.35,1)),l=a=0)),o=x}return{update:d,release:u}}function SM(i,e,t){let n=Number(e.has("KeyD"))-Number(e.has("KeyA")),r=Number(e.has("KeyW"))-Number(e.has("KeyS")),s=i.rotation.y,o=1.65*Math.min(t,.08)/Math.max(1,Math.hypot(n,r)),l=i.position;l.x=Ct.clamp(l.x+(n*Math.cos(s)-r*Math.sin(s))*o,-3.96,3.96),l.z=Ct.clamp(l.z-(n*Math.sin(s)+r*Math.cos(s))*o,-3.96,3.96)}function q0(i,e,t,n,r,s){let o=new $t(74,1,.025,100);o.position.copy(e).y=.94,o.rotation.set(-.17,t?Math.PI:0,0,"YXZ");let l=new Set,a=new AbortController,c={signal:a.signal},h=performance.now(),u,f=!1,d=0,g=!1,x=document.getElementById("lookHint");function m(y){let _=i.clientWidth/i.clientHeight;_!==o.aspect&&(o.aspect=_,o.updateProjectionMatrix()),SM(o,l,(y-h)/1e3),h=y,o.updateMatrixWorld(),n(y,o),u=requestAnimationFrame(m)}function p(y){!g&&!f||(d+=Math.abs(y.movementX)+Math.abs(y.movementY),o.rotation.y-=y.movementX*.0025,o.rotation.x=Ct.clamp(o.rotation.x-y.movementY*.0025,-1.55,1.55))}document.addEventListener("keydown",y=>{if(!(y.ctrlKey||y.metaKey||y.altKey)){if(y.key==="Escape")return s();/^Key[WASD]$/.test(y.code)&&(y.preventDefault(),l.add(y.code))}},c),document.addEventListener("keyup",y=>l.delete(y.code),c),window.addEventListener("blur",()=>{l.clear(),f=!1},c),document.addEventListener("mousemove",p,c),i.addEventListener("mousedown",y=>{y.button===0&&(d=0,f=!0)},c),document.addEventListener("mouseup",y=>{y.button!==0||!f||(f=!1,d<5&&(o.updateMatrixWorld(),r(o)))},c),document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===i?(g=!0,x.textContent="Mouse to look"):g&&s()},c),document.body.classList.add("walking"),i.focus(),x.textContent="Drag to look";try{i.requestPointerLock?.()?.catch(()=>{})}catch{}return u=requestAnimationFrame(m),()=>{a.abort(),cancelAnimationFrame(u),document.pointerLockElement===i&&document.exitPointerLock(),document.body.classList.remove("walking")}}var wM="abcdefgh";function X0(i,e,t){let n=Math.floor((i-32)/56),r=Math.floor((e-88)/56);return n<0||n>7||r<0||r>7?null:wM[t?7-n:n]+(t?r+1:8-r)}function Y0(){let i=document.createElement("canvas");i.width=512,i.height=640;let e=i.getContext("2d"),t=new fi(i);t.colorSpace=Mt,t.generateMipmaps=!1,t.minFilter=cn;let n=new ft(new vn(.26,.325),new Kt({map:t,toneMapped:!1,transparent:!0,depthTest:!1}));n.renderOrder=900;let r=new ft(new Pa(.004,16),new Kt({color:5438207,depthTest:!1,transparent:!0,toneMapped:!1}));r.renderOrder=901,n.add(r);let s;function o(c,h,u,f,d){e.fillStyle=d,e.font="bold "+f+"px Georgia, serif",e.textAlign="center",e.textBaseline="middle",e.fillText(c,h,u)}function l({game:c,status:h,selected:u},f,d,g,x,m){let p=f?-1:1;r.visible=d&&Math.max(Math.abs(g.x),Math.abs(g.z))<=4,r.position.set(g.x*p*.0284375,(8-g.z*56*p)*.26/512,.001);let y=[c.fen(),h,u,f,d,x,m].join("/");if(s===y)return;s=y,e.fillStyle="#100f16",e.fillRect(0,0,512,640),e.strokeStyle="#c49b58",e.lineWidth=4,e.strokeRect(6,6,500,628),o(x?"Choose promotion":m?"Illegal move":h,256,48,29,m?"#ff7766":"#ffe4b1");for(let v=0;v<8;v++)for(let S=0;S<8;S++){let w=32+S*56,A=88+v*56,E=X0(w,A,f),M=c.get(E);e.fillStyle=E===m?"#dd4539":E===u?"#efac36":(S+v)%2?"#715847":"#c4ab83",e.fillRect(w,A,56,56),M&&(e.fillStyle=M.color==="w"?"#fff3da":"#17161c",e.beginPath(),e.arc(w+28,A+28,23,0,Math.PI*2),e.fill(),o(M.type.toUpperCase(),w+28,A+30,30,M.color==="w"?"#241b15":"#ffedc7"))}let _=x?["Queen","Rook","Bishop","Knight"]:[d?"Overview":"Enter Board","Exit VR"];_.forEach((v,S)=>{let w=480/_.length,A=16+S*w;e.fillStyle="#463322",e.fillRect(A+4,552,w-8,68),o(v,A+w/2,587,x?25:29,"#ffe2a5")}),t.needsUpdate=!0}function a(c,h,u){let f=c.x*512,d=(1-c.y)*640;return d>=552&&d<=620&&f>=16&&f<496?u?"qrbn"[Math.floor((f-16)/120)]:f<256?"toggle":"exit":u?null:X0(f,d,h)}return{panel:n,update:l,target:a}}function $0(){let i=document.createElement("canvas");i.width=1024,i.height=192;let e=i.getContext("2d"),t=new fi(i);t.colorSpace=Mt;let n=new ft(new vn(1.25,.234375),new Kt({map:t,toneMapped:!1})),r;return n.write=(s,o)=>{n.visible=!!s,!(!s||r===s+o)&&(r=s+o,e.fillStyle="#100f16",e.fillRect(0,0,1024,192),e.lineWidth=4,e.strokeStyle="#ab884b",e.strokeRect(8,8,1008,176),e.textAlign="center",e.fillStyle="#ffe2a5",e.font="bold 50px Georgia",e.fillText(s,512,80),e.fillStyle="#fff3da",e.font="34px Georgia",e.fillText(o,512,142),t.needsUpdate=!0)},n}var K0=[[-3.95,10.06,2.15,.62],[-5.55,3.55,1.62,1],[-5.55,8.35,1.62,1],[-6.35,11.8,5.51,.45],[-6.19,14.26,1.01,.48],[-8.48,12.56,1.1,.55],[3.95,10.06,2.15,.62],[5.55,3.55,1.62,1],[5.55,8.35,1.62,1],[6.35,11.8,5.51,.45],[6.19,14.26,1.01,.48],[8.48,12.56,1.1,.55]];var Q0=[[-3.52,10.23,2.04,.78],[-6.4,12.15,5.5,.45],[-6.19,14.26,1.01,.48],[-5.55,3.55,1.62,1],[-5.55,8.35,1.62,1],[3.52,10.23,2.04,.78],[6.4,12.15,5.5,.45],[6.19,14.26,1.01,.48],[5.55,3.55,1.62,1],[5.55,8.35,1.62,1]];var Z0=[[0,9.37,1.76,.58]];function CM(){let i=35,e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,t=512,n=new Uint8Array(t*t*4);for(let s=0;s<4;s++){let o=new Float32Array(t*t);for(let l=4;l<=t;l*=2){let a=Float32Array.from({length:l*l},()=>e()-.5),c=(u,f)=>a[f%l*l+u%l],h=u=>u*u*(3-2*u);for(let u=0;u<t;u++)for(let f=0;f<t;f++){let d=f*l/t,g=u*l/t,x=Math.floor(d),m=Math.floor(g),p=h(d-x),y=h(g-m);o[u*t+f]+=((1-y)*(c(x,m)*(1-p)+c(x+1,m)*p)+y*(c(x,m+1)*(1-p)+c(x+1,m+1)*p))*Math.pow(4/l,s===0?.36:s===1?.65:.17)}}o.forEach((l,a)=>n[a*4+s]=Ct.clamp(128+l*103,0,255))}let r=new Sn(n,t,t);return r.wrapS=r.wrapT=Hi,r.generateMipmaps=!0,r.minFilter=Lh,r.magFilter=cn,r.needsUpdate=!0,r}var RM=`
varying vec3 p,N,C;
void main(){
 p=(modelMatrix*vec4(position,1.)).xyz;
 N=normalize(mat3(modelMatrix)*normal);
 C=color.rgb;
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,PM=`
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
 if(kind==2||kind==3||kind==11){
   float d=length(vec3(q.x-3.52,p.y-2.27,p.z-10.23));
   color+=flame*.23*flicker*shade*max(0.,1./(.55+d*d)-.07)*(.87+.44*n.x);
 }
 if(kind==4&&q.x>4. && q.y>4.)color+=moon*.012*shade;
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
 // Cool grazing light on the springers and vault. Warm bounce pools at the capitals.
 if(kind>=12 && kind<=14){
    float along=mod(p.z+2.2,4.4)-2.2;
    float wash=exp(-.105*sq(q.x-5.1)-.33*sq(along));
    float ridge=exp(-q.x*.48);
    float sky=.62+.38*cos(1.428*p.z);
    vec3 skyTint=moon*(.026+.082*wash+.038*sky+.045*ridge);
    float reliefLight=.5+.33*abs(n.x)+.19*abs(n.y)+.12*n.z;
    color=shade*(.32+.68*ao)*reliefLight*skyTint;
    if(kind==12)color*=.41;
    if(kind==13)color*=1.22;
    if(kind==14)color=shade*vec3(.21,.116,.045)*(.61+dot(n,V)*.33+.42*max(0.,n.x));
    color+=flame*.009*exp(-sq((q.x-6.9)*.95))*flicker;
    if(kind==12)color*=.39+.4*wash+.14*g.a;
    if(kind==14)color*=.43+1.9*pow(max(0.,dot(n,normalize(V+vec3(.3,-.44,-.6)))),20.);
 }
 if(kind==15){
    color=vec3(.126,.056,.021)*(.29+shade*.69)*(.39+abs(n.x)+.75*abs(n.y));
    color+=vec3(.23,.16,.085)*pow(max(0.,dot(n,normalize(V+vec3(.3,.55,-.72)))),20.);
 }
 if(kind==16)color=vec3(.009,.003,.001);
 if(kind==9){
   float plank=floor(abs(p.x)/.257);
   float grainX=p.x+.014*g.g+.052*texture2D(grain,uv*vec2(.32,.08)).y;
   float striation=texture2D(grain,vec2(grainX*1.17,uv.y*.146)).a;
   color*=.38+.26*hash(vec2(plank,1.))+.45*striation+.13*grit.a;
   color*=.83+.16*sin(grainX*260.+grit.a*4.);
   color+=flame*.049*exp(-sq((q.x-2.62)*1.3)-sq((p.y-2.)*.57))*flicker;
 }
 if(kind==2||kind==3||kind==1||kind==11){
   float nearBay=exp(-sq((q.x-6.58)*.83)-sq((p.y-6.62)*.59));
   color+=moon*shade*(.048*nearBay+.044*exp(-sq((q.x-3.04)*.94)-sq((p.y-6.1)*.43)-sq((p.z-12.)*.39)));
 }
 if(q.x>7. && kind!=7 && kind!=8){
   float sideLamp=exp(-sq(mod(p.z+2.2,4.4)-2.2)*.65-sq((p.y-2.)*.56));
   color+=flame*sideLamp*.054*shade;
 }
 float mist=(1.-exp(-.024*distance(cameraPosition,p)))*smoothstep(6.,15.,z);
 color+=mist*moon*(.009+.096*exp(-sq(p.x*.29)-sq((p.y-3.)*.3)));
 color+=moon*.047*exp(-sq((p.z-13.)*.43)-sq((p.y-6.55)*.42)-sq(p.x*.39));
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
}`;async function IM(i){let e=await fetch("castle/"+i+".bin");if(!e.ok)throw new Error("Castle "+i+" HTTP "+e.status);let t=e.body.pipeThrough(new DecompressionStream("gzip"));return new ti().parseAsync(await new Response(t).arrayBuffer(),"")}function j0(){let i=Promise.all(["landing","entry","aisle","vault","pier"].map(IM)),e=CM(),t=new St,n=[],r=[],s=new Map,o={grain:{value:e},time:{value:0}};function l(m){return s.has(m)||s.set(m,new fn({vertexColors:!0,side:m===5?wn:Jn,defines:{kind:m},uniforms:o,vertexShader:RM,fragmentShader:PM})),s.get(m)}let a=new vn(21,33);a.setAttribute("color",new mt(new Array(12).fill(1),3));let c=new ft(a,l(10));c.rotation.x=-Math.PI/2,c.renderOrder=3,c.position.y=-.045,t.add(c);let h={Arch:1,Shaft:2,Moulding:3,Trim:3,Wall:4,Iron:5,Coal:6,Glass:7,Lead:8,Stone:11};Object.assign(h,{Web:12,Rib:13,Boss:14,Brass:15,Oak:9,Inlay:16});let u=[[0,0,0,K0],[1,Math.PI,0,Q0],[4,Math.PI/2,-11,[]],[4,-Math.PI/2,11,[]]];for(let m=-2;m<=2;m++){for(let p of[-1,1])u.push([2,p*Math.PI/2,m*4.4,Z0]);u.push([3,0,m*4.4,[]])}for(let[,m,p,y]of u)for(let[_,v,S,w]of y){let A=new k(_,S,-v).applyAxisAngle(new k(0,1,0),m);A.z+=p,A.scaleFire=w,n.push(A)}function f(m,p,y,_,v,S){let w=new nn(_,v,S);w.setAttribute("color",new mt(new Float32Array(w.attributes.position.count*3).fill(.18),3));let A=new ft(w,l(4));A.position.set(m,p,y),A.renderOrder=6,t.add(A)}f(0,12.68,0,21,.2,32.4);for(let m of[-1,1])f(m*10.43,6,0,.15,13,32);t.ready=i.then(m=>{for(let[p,y,_]of u){let v=m[p].scene.clone();v.rotation.y=y,v.position.z=_,v.traverse(w=>{if(!w.isMesh)return;let A=h[w.name];if(!A)throw Error("Unmapped material "+w.name);w.material=l(A),w.renderOrder=A===4?5:1}),t.add(v),v.updateMatrixWorld(!0);let S=new hn().setFromObject(v);r.push({group:v,bounds:S}),v.traverse(w=>{w.matrixAutoUpdate=!1})}t.userData.landing=!0}).catch(m=>{console.error(m);let p=document.createElement("p");p.style.cssText="position:fixed;top:20%;left:20%;background:#18100e;padding:20px;z-index:50",p.textContent="The castle could not load. Reload the page to retry.",document.body.append(p)}),LM(t,n,o);let d=[new fr,new fr],g=new it,x=new it;return t.tick=(m,p,y,_)=>{o.time.value=m*.001;let v=y?Math.min(2,y.length):1;for(let S=0;S<v;S++)y?(g.fromArray(y[S].transform.matrix).premultiply(_.matrixWorld).invert(),x.fromArray(y[S].projectionMatrix).multiply(g)):x.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),d[S].setFromProjectionMatrix(x);for(let{group:S,bounds:w}of r)S.visible=d[0].intersectsBox(w)||v===2&&d[1].intersectsBox(w)},t}function LM(i,e,t){let n=new kt,r=[],s=[],o=[],l=[];e.forEach((h,u)=>{let f=h.scaleFire||.52;for(let g=0;g<4;g++)r.push(h.x,h.y,h.z),s.push(g%2,Math.floor(g/2)),o.push(f);let d=4*u;l.push(d,d+1,d+2,d+2,d+1,d+3)}),n.setAttribute("position",new mt(r,3)),n.setAttribute("uv",new mt(s,2)),n.setAttribute("fireSize",new mt(o,1)),n.setIndex(l);let a=new fn({uniforms:t,depthWrite:!1,transparent:!0,blending:vr,side:wn,forceSinglePass:!0,vertexShader:`attribute float fireSize;
 varying vec2 st;
 varying float seed;
 void main(){
  st=uv*3.2-vec2(1.6,1.1);
  seed=position.x*3.17+position.z;
  vec3 right=normalize(cross(vec3(0.,1.,0.),cameraPosition-position));
  gl_Position=projectionMatrix*viewMatrix*vec4(position+fireSize*(st.x*right+vec3(0.,st.y,0.)),1.);
 }`,fragmentShader:`uniform sampler2D grain;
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
 }`});i.add(new ft(n,a));let c=new ft(new vn(12,10),new fn({transparent:!0,depthWrite:!1,blending:vr,uniforms:t,vertexShader:`varying vec3 world;
 void main(){world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,fragmentShader:`varying vec3 world;uniform sampler2D grain;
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
 }`}));c.position.set(0,5,-9.3),i.add(c)}var ns=(...i)=>new k(...i),DM="abcdefgh";function J0(i,e){for(let t of e?"65473281":"34526718")for(let n of"edfcgbha")if(!i.get(n+t))return n+t}function kM(i,e,t,n,r,s,o){let l=r?.94/o:6;i.scale.setScalar(l),i.rotation.y=(n?Math.PI:0)-t,i.position.copy(r?s:ns(0,9,n?-5.55:5.55)).sub(ns(e.x,r?0:e.y,e.z).multiplyScalar(l).applyQuaternion(i.quaternion))}function eg(i,e,t,n,r,s,o){let l=i.xr,a=W0(i,e,o),c=j0();c.ready?.then(()=>{if(!l.isPresenting&&!Me)return i.compileAsync(c,new $t,e)}).catch(console.warn);let h=e.children.filter(se=>se.isPointLight&&se.intensity).map(se=>({light:se,intensity:se.intensity,distance:se.distance}));function u(se){for(let{light:ee,intensity:le,distance:Ee}of h)ee.intensity=le/(se*se),ee.distance=Ee/se}let f=!1,d,g,x,m,p,y,_,v,S,w,A,E,M,b,C,F,V,W,B,U,H,O=new Es,ie=new Hn(ns(0,1,0),0),oe=ns(),me=ns();function Q(se,ee,le=d){let Ee=new ft(se,new Kt({color:ee,toneMapped:!1,side:wn}));return le.add(Ee),Ee}function De(){H&&!b&&!C&&(b={start:performance.now(),changed:!1})}function we(){d=new St,g=new $t(70,1,.035,100),d.add(g),x=Y0(),m=$0(),d.add(m),d.add(x.panel),e.add(d,c),y=Q(new Mo(.15,16,12),460296),Object.assign(y.material,{transparent:!0,depthTest:!1,depthWrite:!1}),y.renderOrder=1e3,_=Q(new nn(.98,.006,.98),5565695,c),Object.assign(_.material,{transparent:!0,opacity:.39,depthWrite:!1}),v=new St,c.add(v);for(let se of[-1,1])Q(new nn(.85,.022,.105),16720912,v).rotation.y=se*Math.PI/4;S=Array.from({length:28},()=>{let se=Q(new ws(.105,.16,24),6159303,c);return se.rotation.x=-Math.PI/2,se}),w=[0,1].map(se=>{let ee=l.getController(se),le=l.getControllerGrip(se);d.add(ee,le);let Ee=Q(new Br(.001,.001,1,6),16768408,ee);Ee.rotation.x=Math.PI/2;let Ie=Q(new Mo(.006,10,8),16774090,ee);Object.assign(Ie.material,{transparent:!0,depthTest:!1}),Ie.renderOrder=902;let L={pointer:ee,grip:le,beam:Ee,tip:Ie};return ee.addEventListener("connected",T=>L.side=T.data.handedness),ee.addEventListener("disconnected",()=>L.side=null),ee.addEventListener("squeezestart",De),ee.addEventListener("selectstart",()=>{if(!f||!H||b||!ee.visible)return;let T=K(L);if(T==="exit")return l.getSession().end();if(T==="toggle")return De();let R=n();if(!(!T||R.state!=="play"))if(C){if(T.length===1){let D=C;C=null,R.commit(R.selected,D,T)}}else r(T)}),L}),l.addEventListener("sessionend",Se)}function pe(){let{origin:se}=O.ray,ee=null,le=12;if(O.ray.intersectPlane(ie,oe)){le=se.distanceTo(oe);let Ee=Math.floor(oe.x+4),Ie=Math.floor(oe.z+4);Ee>=0&&Ee<8&&Ie>=0&&Ie<8&&(ee=DM[Ee]+(8-Ie))}for(let Ee of Y)!Ee.box.containsPoint(se)&&O.ray.intersectBox(Ee.box,oe)&&se.distanceTo(oe)<le&&(le=se.distanceTo(oe),ee=Ee.square);return{choice:ee,distance:le}}function K(se){let{pointer:ee,beam:le,tip:Ee,side:Ie}=se;ee.updateWorldMatrix(!0,!1),O.setFromXRController(ee);let L=Ie!=="left"&&x.panel.visible&&O.intersectObject(x.panel,!1)[0],T=null,R=12;L?(R=L.distance,T=x.target(L.uv,E,C)):!C&&n().state==="play"&&({choice:T,distance:R}=pe());let D=Math.min(R/d.scale.x,20);return le.scale.y=D,le.position.z=-D/2,Ee.position.z=-D,Ee.visible=!!T,le.material.color.set(T?16768132:9535076),T}let Y=[],he;function be(se){let ee=se.game.fen();he!==ee&&(he=ee,Y=se.game.board().flat().filter(Boolean).map(({square:le,type:Ee})=>{let Ie={p:1.03,b:1.346,k:1.458,n:1.088,r:1.28,q:1.394}[Ee];return{square:le,box:new hn().setFromCenterAndSize(t(le).setY(Ie/2),ns(.52,Ie,.52))}})),B!==ee+se.selected&&(B=ee+se.selected,U=se.selected?[...new Set(se.game.moves({square:se.selected,verbose:!0}).map(le=>le.to))]:[],S.forEach((le,Ee)=>{le.visible=!!U[Ee],le.visible&&(le.position.copy(t(U[Ee])).y=.019);let Ie=U[Ee]&&se.game.get(U[Ee]);le.scale.setScalar(Ie?2.9:1)})),v.visible=!!F,F&&(v.position.copy(t(F)).y=.028)}let Me;function re(se){return n().state!=="play"?null:(O.setFromCamera({x:0,y:0},se),pe().choice)}function Pe(se,ee){se>V&&(F=null),be(n());let le=re(ee);_.visible=!!le,le&&(_.position.copy(t(le)).y=.009,_.material.color.set(F===le?16720662:5565695)),a.update(n().state,se),c.tick(se,ee),i.render(e,ee)}function I(){Me&&(Me(),Me=null,c.visible=!1,a.release(),s())}function Fe(){if(f||Me)return;d||we(),d.visible=!1,c.visible=!0,F=null;let se=n();Me=q0(i.domElement,t(J0(se.game,se.flipped)),se.flipped,Pe,ee=>{let le=re(ee);le&&r(le)},I)}function ve(se,ee){if(!f||!ee)return;let le=ee.getViewerPose(l.getReferenceSpace());if(!le)return;let Ee=le.transform.position;if(!H||b&&!b.changed&&se-b.start>=230){H?(A=!A,b.changed=!0):(M=Ee.y>.5?Ee.y:1.65,p=se+6500);let z=ns(0,0,-1).applyQuaternion(le.transform.orientation),N=Math.atan2(-z.x,-z.z);kM(d,Ee,N,E,A,t(J0(n().game,E)),M),m.rotation.y=N,m.position.set(0,-.26,-1.55).applyQuaternion(m.quaternion).add(Ee),u(d.scale.x),H=!0}let Ie=b?(se-b.start)/230:0;y.visible=!!b,y.position.copy(Ee),y.material.opacity=Ct.clamp(Math.min(Ie,2-Ie),0,1),Ie>=2&&(b=null);let L=W;W=null,L?.(se);let T=n();se>V&&(F=null),(A||T.selected||T.state==="duel")&&(p=0),C?m.write("Promote your pawn","Raise your left wrist and choose a piece"):T.state==="over"||T.state==="failed"?m.write(T.state==="over"?T.status:"Engine unavailable","Choose Exit VR on your wrist to continue"):se<p?m.write("Look down to command your army","Trigger to select   \xB7   Grip to enter board   \xB7   Left wrist for map"):m.write(null),be(T),d.updateMatrixWorld(!0),me.copy(Ee).applyMatrix4(d.matrixWorld);let R=w.find(z=>z.side==="left"&&z.grip.visible),D=x.panel;D.visible=!!R&&R.grip.position.y>Ee.y-.48,D.visible&&(D.position.copy(R.grip.position),D.position.y+=.115,D.quaternion.setFromRotationMatrix(new it().lookAt(Ee,D.position,ns(0,1,0))),D.updateMatrixWorld(!0),x.update(T,E,A,me,C,F)),_.visible=!1;for(let z of w){if(!z.pointer.visible||!z.side)continue;let N=K(z);N?.length===2&&T.state==="play"&&(!_.visible||z.side!=="left")&&(_.visible=!0,_.position.copy(t(N)).y=.009,_.material.color.set(F===N?16720662:5565695))}a.update(T.state,se),c.tick(se,g,le.views,d),i.render(e,g)}function Se(){f=H=!1,i.setAnimationLoop(null),l.enabled=!1,d.visible=c.visible=!1,document.body.classList.remove("immersive"),u(1),a.release(),s(),W&&(requestAnimationFrame(W),W=null)}async function ye(){if(f||Me)return;let se=await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"]});try{d||we(),E=n().flipped,A=H=!1,b=C=F=null,f=d.visible=c.visible=l.enabled=!0,l.setReferenceSpaceType("local-floor"),document.body.classList.add("immersive"),i.setAnimationLoop(ve),l.setFoveation(.55),await l.setSession(se)}catch(ee){throw await se.end().catch(()=>{}),f&&Se(),ee}}return{enter:ye,enterBoard:Fe,leaveBoard:I,get walking(){return!!Me},get active(){return f},schedule(se){W=se},reject(se){F=se,V=performance.now()+650},promote(se){C=se}}}function tg(i){let e,t=new bs,n=new gr(-1,1,1,-1,0,1),r={colorTex:{value:null},zTex:{value:null},blur:{value:0},focusDistance:{value:3},pixel:{value:new $e}},s=new fn({uniforms:r,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 varying vec2 coord;
 uniform sampler2D colorTex,zTex;
 uniform float blur,focusDistance;
 uniform vec2 pixel;
 void main(){
 float z=texture2D(zTex,coord).r;
 float d=5./(100.-z*99.95);
 float strength=smoothstep(.52,2.42,abs(d-focusDistance))*blur;
 vec4 src=texture2D(colorTex,coord);
 vec4 color=src;
 if(strength>.02){
 vec2 v=vec2(.97,.26);
 for(int i=0;i<12;i++){
 v=mat2(-.73737,.67549,-.67549,-.73737)*v;
 color+=texture2D(colorTex,coord+pixel*v*sqrt(float(i)+1.)*strength*2.5);
 }
 color/=13.;
 }
 vec3 rgb=color.rgb/max(color.a,.001);
 vec2 uv=coord-.5;
 rgb*=mix(vec3(1.),vec3(1.04,1.,.965)*(1.-.78*dot(uv,uv)),blur);
 rgb=mix(rgb,rgb*vec3(.69,.8,.96)+vec3(.014,.021,.03),strength*.59);
 gl_FragColor=vec4(rgb,color.a);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 gl_FragColor.rgb*=gl_FragColor.a;
 }`});t.add(new ft(new vn(2,2),s));let o=new $e;return(l,a,c,h)=>{i.getDrawingBufferSize(o);let u=Math.min(1,1512/Math.max(o.x,o.y)),f=Math.floor(o.x*u),d=Math.floor(o.y*u);e||(e=new ui(f,d,{type:i.extensions.has("EXT_color_buffer_float")?Hr:ei,depthTexture:new Ss(f,d)})),(e.width!==f||e.height!==d)&&e.setSize(f,d),i.setRenderTarget(e),i.render(l,a),i.setRenderTarget(null),r.pixel.value.set(1/f,1/d),r.focusDistance.value=h,r.blur.value=c,r.colorTex.value=e.texture,r.zTex.value=e.depthTexture,i.render(t,n)}}function ng(i,e,t){if(!i.ownerDocument)return{show(){},hide(){},layout(){}};let n=document.createElement("div");n.className="insignia",i.append(n);let r=new Map,s=!1;function o(l){if(!s||!l)return;let a=new Set;for(let[c,h]of Object.entries(l)){if(!h.visible||e.letters==="Off")continue;a.add(c);let u=r.get(c);u||(u=document.createElement("span"),n.append(u),r.set(c,u));let f=h.typeId.toUpperCase();u.textContent=f,u.className=h.color,u.setAttribute("aria-label",(h.color==="w"?"White ":"Black ")+{K:"king",N:"knight",B:"bishop",Q:"queen",P:"pawn",R:"rook"}[f]+" on "+c);let d=h.position.clone(),g=new k(1,0,0).applyQuaternion(t.quaternion),x=new k().crossVectors(g,t.up),m=d.clone().project(t),p=d.clone().addScaledVector(g,1).project(t),y=Math.abs(m.x-p.x)*innerWidth/2,_=d.addScaledVector(g,e.letters==="Large"?.247:.278).addScaledVector(x,e.letters==="Large"?.202:.244).project(t),v=Math.max(e.letters==="Large"?19:16,Math.min(e.letters==="Large"?38:30,y*(e.letters==="Large"?.39:.29)));Object.assign(u.style,{left:(_.x+1)*50+"%",top:(1-_.y)*50+"%",width:v+"px",height:v+"px",fontSize:Math.round(v*.64)+"px"})}for(let[c,h]of r)a.has(c)||(h.remove(),r.delete(c))}return{layout:o,show(l){s=!0,o(l),n.style.opacity="1"},hide(){s=!1,n.style.opacity="0"}}}var sl=new k;function xi(i,e,t,n,r,s){let o=2*Math.PI*r/4,l=Math.max(s-2*r,0),a=Math.PI/4;sl.copy(e),sl[n]=0,sl.normalize();let c=.5*o/(o+l),h=1-sl.angleTo(i)/a;return Math.sign(sl[t])===1?h*c:l/(o+l)+c+c*(1-h)}var ol=class i extends nn{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let a=new k,c=new k,h=new k(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,x=new k,m=.5/o;for(let p=0,y=0;p<u.length;p+=3,y+=2)switch(a.fromArray(u,p),c.copy(a),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(a.x)+c.x*s,u[p+1]=h.y*Math.sign(a.y)+c.y*s,u[p+2]=h.z*Math.sign(a.z)+c.z*s,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[y+0]=xi(x,c,"z","y",s,n),d[y+1]=1-xi(x,c,"y","z",s,t);break;case 1:x.set(-1,0,0),d[y+0]=1-xi(x,c,"z","y",s,n),d[y+1]=1-xi(x,c,"y","z",s,t);break;case 2:x.set(0,1,0),d[y+0]=1-xi(x,c,"x","z",s,e),d[y+1]=xi(x,c,"z","x",s,n);break;case 3:x.set(0,-1,0),d[y+0]=1-xi(x,c,"x","z",s,e),d[y+1]=1-xi(x,c,"z","x",s,n);break;case 4:x.set(0,0,1),d[y+0]=1-xi(x,c,"x","y",s,e),d[y+1]=1-xi(x,c,"y","x",s,t);break;case 5:x.set(0,0,-1),d[y+0]=xi(x,c,"x","y",s,e),d[y+1]=1-xi(x,c,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Ws=(...i)=>new k(...i),si=Math.PI,fd=Math.random,is=i=>Ws(i.charCodeAt(0)-100.5,0,4.5-i[1]),rs=(i,e=.45,t=.04,n={})=>new Zt({color:i,roughness:e,metalness:t,...n});function ig(i){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d"),n=t.createImageData(512,512),r=Float32Array.from({length:65536},fd);function s(l,a){let c=Math.floor(l),h=Math.floor(a),u=Lt(l-c),f=Lt(a-h),d=(g,x)=>r[(g&255)+256*(x&255)];return(1-f)*(d(c,h)*(1-u)+d(c+1,h)*u)+f*(d(c,h+1)*(1-u)+d(c+1,h+1)*u)}for(let l=0;l<512;l++)for(let a=0;a<512;a++){let c=0;for(let f=1;f<=128;f*=2)c+=(s(a*f/120,l*f/120)-.5)/f**.86;let h=Math.abs(Math.sin(a*.014+l*.009+4*c)),u=(i?32:226)+(i?1:-1)*(c*26+36*Math.exp(-h*8)+50*Math.exp(-h*89)+fd()*7);n.data.set([u,u,u,255],(a+512*l)*4)}t.putImageData(n,0,0);let o=new fi(e);return o.colorSpace=Mt,o}function rg(i,e,t,n,r=null){let s=new ou({antialias:e.quality==="High",alpha:!0}),o=new bs,l=new $t(27,1,.05,100),a=new Es,c=new Hn(Ws(0,1,0),0);i.append(s.domElement);let h=tg(s),u=M0(o),f=0,d=3,g=ng(i,e,l);s.domElement.setAttribute("aria-label","Chessboard. Type a move such as e2e4."),s.domElement.tabIndex=0;let x=s.getContext(),m=x.getExtension("WEBGL_debug_renderer_info"),p=m&&/swiftshader|llvmpipe/i.test(x.getParameter(m.UNMASKED_RENDERER_WEBGL)),y=!1,_=!1;s.shadowMap.enabled=!0,s.shadowMap.type=ac,s.toneMapping=gc,s.toneMappingExposure=.98;let v=ig(!1),S=ig(!0),w=rs(14001757,.31,.56),A=rs(3156003,.55,.36),E=rs(526601),M={w:rs(15063231,.58,.05,{map:v,bumpMap:v,bumpScale:.008}),b:rs(3422016,.43,.19,{bumpMap:S,bumpScale:.014})},b={w,b:rs(11243890,.34,.6)};function C(R,D,z,N,ce){let J=new ft(R,D);return J.position.set(z,N,ce),o.add(J),J.receiveShadow=!0,J}for(let[R,D,z]of[[8.83,-.34,A],[8.75,-.24,w],[8.69,-.209,E],[8.61,-.19,A],[8.16,-.173,w],[8.09,-.16,E]])C(new ol(R,.3,R,2,.037),z,0,D,0);let F=new ol(.994,.14,.994,1,.014),V=[rs(16774621,.32,.08,{map:v,bumpMap:v,bumpScale:.003}),rs(12766169,.27,.16,{map:S,bumpMap:S,bumpScale:.003})];for(let R=0;R<8;R++)for(let D=0;D<8;D++)C(F,V[(D+R)%2],D-3.5,-.071,R-3.5).rotation.y=Math.floor(fd()*4)*si/2;for(let R of[-1,1])for(let D=0;D<2;D++){let z=C(new nn(8.49,.028,.021),w,D?R*4.24:0,-.033,D?0:R*4.24);z.rotation.y=D*si/2;for(let N=0;N<9;N++){let ce=C(new Wn(N===0||N===8?.108:.056),w,D?R*4.15:N-4,-.038,D?N-4:R*4.15);ce.scale.y=.46}}let W=new St;if(o.add(W),typeof document.createElement("canvas").getContext("2d").fillText=="function")for(let R=0;R<8;R++)for(let D=0;D<4;D++){let z=document.createElement("canvas");z.width=z.height=96;let N=z.getContext("2d");N.fillStyle="#ffe2a4",N.font="bold 78px Georgia",N.textAlign="center",N.fillText(D%2?String(8-R):"ABCDEFGH"[R],48,76);let ce=new fi(z);ce.colorSpace=Mt;let J=new ft(new vn(.188,.188),new Kt({map:ce,transparent:!0,depthWrite:!1,toneMapped:!1}));J.position.set(D%2?D===1?-4.15:4.15:R-3.5,-.032,D%2?R-3.5:D===0?4.15:-4.15),J.rotation.x=-si/2,W.add(J)}let B=new zr(16769979,2.25);B.position.set(-4,8,4),B.castShadow=!0,B.shadow.mapSize.set(1536,1536),Object.assign(B.shadow.camera,{left:-6.6,right:6.6,top:6.6,bottom:-6.6,near:.1,far:23}),B.shadow.normalBias=.012,B.shadow.bias=-18e-5;let U=new zr(12639487,2.28);U.position.set(1,3,-6),o.add(U,B,new Ua(13163519,12023875,1.26));for(let R of[-5,5]){let D=new Ri(16747321,29,10);D.position.set(R,2,-1),o.add(D)}let H=new Ri(16768943,0,7),O=new Ri(13099775,0,6);o.add(H,O),G0(o);let ie=C(new ws(.407,.468,64),new Kt({color:16761928,toneMapped:!1}),0,.013,0);ie.rotation.x=-si/2,ie.visible=!1;let oe=new St,me=new St;o.add(oe,me);let Q={},De=0,we,pe=!1;function K(R=De){for(let D of W.children)D.rotation.z=-R;l.fov=27,l.position.set(Math.sin(R)*we*.525,we*.851,Math.cos(R)*we*.525),l.lookAt(0,.19,0),l.updateProjectionMatrix(),l.updateMatrixWorld()}let Y=n&&eg(s,o,is,n,t,he,oe);function he(){Y?.active||(l.aspect=innerWidth/innerHeight,we=Math.max(20.35,19.1/l.aspect+2.45),y=e.quality==="Low"||e.quality==="Auto"&&(_||p||innerWidth<700),s.setPixelRatio(y?Math.min(1.55,970/innerWidth):Math.min(devicePixelRatio,e.quality==="High"?2:e.quality==="Low"?.8:1.38)),s.setSize(innerWidth,innerHeight),B.castShadow=!y,B.shadow.camera.updateProjectionMatrix(),K(),g.layout(Q),be())}function be(){pe||Y?.active||Y?.walking||(f>.015&&!y&&s.setRenderTarget?h(o,l,f,d):s.render(o,l))}window.addEventListener("resize",he),s.domElement.addEventListener("webglcontextlost",R=>{R.preventDefault(),pe=!0}),s.domElement.addEventListener("webglcontextrestored",()=>{pe=!1,he()});let Me=document.createElement("canvas");Me.width=Me.height=128;let re=Me.getContext("2d"),Pe=re.createRadialGradient(64,64,0,64,64,64);Pe.addColorStop(0,"#0009"),Pe.addColorStop(.43,"#0005"),Pe.addColorStop(1,"#0000"),re.fillStyle=Pe,re.fillRect(0,0,128,128);let I=new Kt({map:new fi(Me),transparent:!0,depthWrite:!1}),Fe=new vn(.8,.59);function ve(R,D,z,N=!1,ce=!1){let J=r&&!ce&&!N,fe=J?r.piece(R,D):U0(R,M[D],b[D],E,!N),Re=new ft(Fe,I);if(Re.rotation.x=-si/2,Re.position.y=.007,fe.add(Re),!fe.mount)for(let de of[-1,1]){let Te=Re.clone();Te.scale.set(.6,.65,1),Te.position.set(de*.127,.006,.026),fe.add(Te)}return fe.position.copy(is(z)),fe.color=D,fe.rotation.y=D==="w"?si:0,fe.home=fe.rotation.y,!N&&!J&&N0(fe),Q[z]=fe,oe.add(fe),fe}let Se;function ye(R,D){Se?.(),Se=null,oe.clear(),_&&!y&&e.quality==="Auto"&&he(),Q={},cu(me),ie.visible=!1;for(let z of R.flat())z&&ve(z.type,z.color,z.square);De=D?si:0,K(),g.show(Q),be()}function se(R){ie.visible=!!R,R&&(ie.position.copy(is(R)).y=.014),be()}s.domElement.onclick=R=>{if(Y?.active||Y?.walking)return;a.setFromCamera({x:R.clientX/innerWidth*2-1,y:1-2*R.clientY/innerHeight},l);let D=a.ray.intersectPlane(c,Ws());if(!D)return;let z=Math.floor(D.x+4),N=Math.floor(D.z+4),ce=z>=0&&z<8&&N>=0&&N<8?"abcdefgh"[z]+(8-N):null;if(!ce||!Q[ce]){let J=a.intersectObjects(oe.children,!0).find(fe=>{let Re=fe.object;for(;Re;){if(!Re.visible)return!1;Re=Re.parent}return!fe.object.material.transparent});if(J){let fe=J.object;for(;fe.parent!==oe;)fe=fe.parent;let Re=Object.keys(Q).find(de=>Q[de]===fe);(!ce||!ie.visible&&Math.abs(D.z-fe.position.z)<.87)&&(ce=Re)}}ce&&t(ce)};function ee(R){Y?.active?Y.schedule(R):requestAnimationFrame(R)}function le(R,D,z=!1){return new Promise(N=>{let ce=performance.now(),J=0,fe=0;function Re(de){let Te=document.hidden&&!Y?.active?0:Math.min(.4,Math.max(0,(de-ce)/1e3));ce=de,z&&Ns((J+Te)/R)>=.485&&Ns(J/R)<.69&&(Te=Math.min(Te,.105)),J+=Te,D(Rt(J/R),Math.min(.11,Te)),be(),fe++,fe===3&&J>.32&&e.quality==="Auto"&&!y&&(_=!0),J<R?ee(Re):(location.hostname==="127.0.0.1"&&console.info("Animation",fe,"frames",J.toFixed(2),"seconds",y?"low":"high"),N())}ee(Re)})}function Ee(R,D,z){let N=Math.max(2,Math.round(z*2.2)),ce=Math.sin(D*si*N),J=Math.sin(si*D);R.spine.position.y=R.rest+Math.abs(ce)*.026,R.spine.rotation.y=.15*ce;for(let fe of[1,-1])R.mount||(R["leg"+fe].rotation.x=ce*fe*.47,R["calf"+fe].rotation.x=Math.max(0,-ce*fe)*.54),R["arm"+fe].rotation.x=-ce*fe*.26;if(R.typeId==="n"){R.position.y=J*(z>1.6?1.1:.04);for(let fe=0;fe<4;fe++)R["hoof"+fe].rotation.x=(fe%2?1:-1)*ce*.62}!R.silentSteps&&D>0&&R.step!==Math.floor(D*N)&&(R.step=Math.floor(D*N),(!R.mount||R.step%2===0)&&gn("step",R.position.x/5,R.typeId))}function Ie(R,D){if(R.visible=D>.005,!!R.visible){if(D>.995){if(R.ghosts){for(let[z,N,ce]of R.ghosts)z.material=N,ce.dispose();R.ghosts=null}return}R.ghosts||(R.ghosts=[],R.traverseVisible(z=>{if(!z.isMesh)return;let N=z.material,ce=N.clone();ce.onBeforeCompile=N.onBeforeCompile,ce.customProgramCacheKey=N.customProgramCacheKey.bind(N),ce.transparent=!0,ce.depthWrite=!1,z.material=ce,R.ghosts.push([z,N,ce])}));for(let[z,N,ce]of R.ghosts)ce.opacity=N.opacity*D}}async function L(R){g.hide(),ie.visible=!1;let D=Q[R.from],z=is(R.from),N=is(R.to),ce=z.distanceTo(N),J=Q[R.flags.includes("e")?R.to[0]+R.from[1]:R.to];if(D.awaken?.(),J?.awaken?.(),!J){gn("wake",D.position.x/6,D.typeId);let lt=R.flags.includes("k")||R.flags.includes("q"),gt=R.to[0]==="g",_e=Q[(gt?"h":"a")+R.from[1]];if(lt&&_e.awaken?.(),r){let We=[r.motion(D,z,N,lt)];if(lt){let et=is((gt?"f":"d")+R.from[1]);We.push(r.motion(_e,_e.position.clone(),et,!0))}await le(Math.max(...We.map(et=>et.seconds)),et=>{for(let pt of We)pt.sample(et)});return}await le(.51+ce*.178,We=>{let et=Lt((We-.1)/.8);D.position.lerpVectors(z,N,et),Ee(D,et,ce);let pt=Math.atan2(N.x-z.x,N.z-z.z)-D.home;if(D.rotation.y=D.home+Math.atan2(Math.sin(pt),Math.cos(pt))*Ht(We,0,.5,1),lt){let sn=Lt((We-.35)/.65);_e.position.lerpVectors(is((gt?"h":"a")+R.from[1]),is((gt?"f":"d")+R.from[1]),sn),_e.position.z+=(R.color==="w"?-.47:.47)*Math.sin(si*sn),Ee(_e,sn,3)}});return}if(!y||r){let lt=(gt,_e)=>{oe.remove(gt);let We=ve(gt.typeId,gt.color,_e,!y,!0);return We.awaken?.(),We};D=lt(D,R.from),J=lt(J,R.flags.includes("e")?R.to[0]+R.from[1]:R.to)}let fe=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,Re=J.position.clone(),de=Re.clone().sub(z).normalize(),Te=Ws(de.z,0,-de.x),Xe=Math.atan2(de.x,de.z),[Be,Ne,Je,G]=Mr[R.piece+R.captured],Ce=R.piece==="n"?1.01:.89,ke=Re.clone().addScaledVector(de,-Ce),Oe=R.study||r?.exchanges?.[R.piece+R.captured],ge=(R.captured==="p"||Oe)&&r?.capture?r.capture({study:R.study,exchange:Oe,scene:o,u:D,target:J,a:z,b:N,c:Re,dir:de,marble:M[J.color]}):null;ge?(z=ge.start,N=Re,ce=ge.span,D.silentSteps=!0):lu(J);let xe=ge?null:Eu(J),ze=Mr[R.piece+R.captured],Le=Te.z*Math.cos(De)<0?-1:1,Ke=[[.09,"wake",-.35,D.typeId],[.29,"swing",-.35,D.typeId],[.344,"clash",0,J.typeId],[.386,"swing",.4,J.typeId],[.44,"riposte",-.22,D.typeId],[.463,"swell",0,D.typeId],[.544,"swing",-.28,D.typeId],[.592,"crack",.18,J.typeId],[.64,"break",.26,J.typeId]],at=0,Z=!1;function _t(lt,gt,_e=!1){ge?.reset();let We=_e?.64:Ns(lt),{block:et,counter:pt,kill:sn,wind:qt}=an(We),Fn=j((We-.018)/.244),tr=j((We-.75)/.219);if(D.position.lerpVectors(z,ke,Fn).addScaledVector(de,.085*et+.151*sn-.137*pt-.078*qt).lerp(N,tr),We<.75&&D.position.addScaledVector(Te,.105*pt-.063*qt),We<.262)Ee(D,Fn,Math.max(.1,ce-Ce));else if(We<.73){D.position.y=0,D.spine.position.y=D.rest,D.mount||(D.leg1.rotation.x=D["leg-1"].rotation.x=D.calf1.rotation.x=D["calf-1"].rotation.x=0);for(let zn=0;zn<4;zn++)D["hoof"+zn]&&(D["hoof"+zn].rotation.x=0)}else We>.73&&Ee(D,tr,1);D.rotation.y=D.home+Yr(D.home,Xe)*j(We/.18)*(1-j((We-.794)/.193)),J.rotation.y=J.home+Yr(J.home,Xe+si)*j(We/.225),J.position.copy(Re).addScaledVector(Te,(Ne==="slip"?.235:.065)*pt).addScaledVector(de,.082*et-.13*pt+.086*Ht(We,.592,.64,.8));let{aim:Ze,clash:qs}=c0(D,J,We,ze,de,Te,Re);for(;at<Ke.length&&!_e&&!R.study&&We>=Ke[at][0];){let[zn,P,X,ae]=Ke[at++];gn(P,X*Le,ae)}if(_e||(We>=.796&&(D.head.rotation.x=0,D["arm-1"].rotation.z=0,D.spine.rotation.x=D.spine.rotation.z=D.head.rotation.y=0,D.blade.rotation.x=.87,D.fore1.rotation.x=-.59,D.arm1.rotation.y=D.arm1.rotation.z=0,D["fore-1"].rotation.x=-.24),Z&&Wr(gt*(.19+.91*Lt((We-.658)/.084)),Lt((We-.878)/.122),me)),ge&&(ge.pose(We,lt*pi,{aim:Ze,clash:qs,dir:de,side:Te,f:Fn,stop:ke,yaw:Xe,end:tr,b:N},_e),_e)||(!ge&&!Z&&xe.update(Ze,We<.592?-1:Lt((We-.592)/.048)*1.43),!ge&&!Z&&We>=.64&&(Z=!0,xe.dispose(),Gr(J,M[J.color],de,me,Ze)),R.study||u.frame(We,qs,Ze,de,fe),Y?.active||Y?.walking))return;let vi=Zm(l,{victim:J.typeId,angle:De,distance:we,attacker:ge?{position:ge.center,typeId:D.typeId}:D,point:Re,dir:Oe&&R.piece==="n"?de.clone().applyAxisAngle(Ws(0,1,0),-.94):de,t:We,shot:+G,reduced:fe,tall:ge?!!Oe||"rn".includes(R.piece):R.piece==="k"||R.captured==="q"||R.piece==="q"});ge?.frameCamera(l,We,vi),f=vi,d=l.position.distanceTo((ge?.center??D.position).clone().lerp(Re,.5).setY(.77)),i.style?.setProperty("--cinema",vi.toFixed(3));let nr=l.position.clone().sub(Re).setY(0).normalize(),Cr=Ws(nr.z,0,-nr.x);H.intensity=4.4*vi,O.intensity=15.5*vi,H.position.copy(Re).addScaledVector(nr,1.7).addScaledVector(Cr,-.9),H.position.y=1.94,O.position.copy(Re).addScaledVector(nr,-1.25).addScaledVector(Cr,.39),O.position.y=1.68;for(let zn of oe.children)if(zn!==D&&zn!==J){let P=zn.position.clone().sub(Re).addScaledVector(de,.45),X=Lt((P.dot(nr)-.18)/.38)*(1-Lt((Math.abs(P.dot(Cr))-1.15)/.85)),ae=Math.max(X,y&&P.length()>4?1:0),ue=1-j((vi-.25)/.71)*ae;Ie(zn,ue)}}if(R.study){let lt=ge.release+.45;i.classList?.add("combat"),await le(lt,(gt,_e)=>_t(Math.min(ge.release,gt*lt)/pi,_e),!0)}else ge&&_t(ge.release/pi,0,!0),Ja(!0,D.typeId,$r),i.classList?.add("combat"),await le(pi,_t,!0);ge?.dispose(),l.zoom=1,f=0,i.classList?.remove("combat"),u.clear(),K(),Ja(!1),cu(me)}async function T(R){if(g.hide(),r?.finale){Se=await r.finale({low:y,color:R,units:Q,cam:l,scene:o,run:le,army:M,veil:Ie,fill:H,edgeLight:O,overview:K,draw:be,free:()=>Y?.active||Y?.walking});return}if(r)for(let[N,ce]of Object.entries(Q))ce.color===R&&(oe.remove(ce),ve(ce.typeId,R,N,!1,!0));let D=oe.children.filter(N=>N.color===R),z=D.find(N=>N.typeId==="k");Ja(!0,"k"),z.awaken?.(),await le(3.65,(N,ce)=>{let J=Lt(N/.32);z.spine.rotation.x=.76*J,z.spine.position.y=z.rest-.25*J,z.leg1.rotation.x=-1.2*J,z.blade.rotation.x=1.99*J;for(let fe of D)fe.visible&&N>.39+z.position.distanceTo(fe.position)*.036&&(Gr(fe,M[fe.color],Ws(),me),gn("break",fe.position.x/5));Wr(ce,Lt((N-.83)/.17),me)}),Ja(!1),gn("end"),cu(me),be()}return he(),{vr:Y,hasCaptures:!!r?.capture,units:()=>Q,rubble:me,cam:l,size:he,labels:()=>g.layout(Q),sync:ye,select:se,move:L,defeat:T,flip:async()=>{g.hide();let R=De;await le(.84,D=>K(R+si*Lt(D))),De=R?0:si,K(),g.show(Q),be()}}}async function pd(){let i=typeof ot=="function"?await ot():null;return rg(Tt("world"),Gt,ug,FM,i)}var Tt=i=>document.getElementById(i),oi=Tt("panel"),Bu=Tt("home"),Oi=Tt("status"),Gt={quality:"Auto",letters:"Normal",effects:77,music:44,mute:!1,color:"White",orientation:"Fixed",elo:1500};try{Object.assign(Gt,JSON.parse(localStorage.wizardsPrefs||"{}"))}catch{}var Ot,Yt,Jt="home",ls=!1,cl="w",yi,al,og,ss="",sg,ll={r:"Rook",n:"Knight",b:"Bishop",q:"Queen",k:"King",p:"Pawn"};function Vu(){try{localStorage.wizardsPrefs=JSON.stringify(Gt)}catch{}Yf(Gt),Tt("sound").querySelector("use").setAttribute("href",Gt.mute?"#silent":"#volume"),Tt("sound").ariaLabel=Gt.mute?"Enable sound":"Mute sound"}Vu();for(let i=0;i<60;i++)Tt("motes").insertAdjacentHTML("beforeend",'<b style="left:'+Math.random()*100+"%;top:"+Math.random()*127+"%;animation-delay:-"+Math.random()*15+"s;animation-duration:"+(5+Math.random()*12)+'s"></b>');document.addEventListener("pointerdown",()=>$f(Gt));document.addEventListener("keydown",()=>$f(Gt));Tt("sound").onclick=()=>{Gt.mute=!Gt.mute,Vu()};document.fullscreenEnabled||(Tt("full").hidden=!0);Tt("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();function er(i,e=1450){clearTimeout(sg),Tt("feedback").textContent=i,sg=setTimeout(()=>Tt("feedback").textContent="",e)}function Bi(i,e,t,n=()=>{}){Yt?.vr?.leaveBoard(),oi.innerHTML=(n?'<button class=x aria-label="Close" id=exit>\xD7</button>':"")+"<h2>"+i+"</h2>"+e,n&&(Tt("exit").onclick=()=>{oi.close(),n()}),oi.oncancel=r=>{r.preventDefault(),n&&Tt("exit").click()};for(let[r,[s,o]]of Object.entries(t).entries()){let l=document.createElement("button");l.className="cta "+(r?"":"gold"),l.textContent=s,l.onclick=()=>{oi.close(),o()},oi.append(l)}oi.open||oi.showModal()}function ea(i,e){return"<div class=row>"+e.map(t=>'<button data-prop="'+i+'" class="'+(Gt[i]===t?"active":"")+'">'+t+"</button>").join("")+"</div>"}oi.addEventListener("click",i=>{let e=i.target;if(e.dataset.prop){Gt[e.dataset.prop]=e.textContent,e.dataset.prop==="letters"&&Yt?.labels();for(let t of e.parentNode.children)t.classList.toggle("active",t===e);Vu()}});function md(i,e,t=0,n=100,r=1){return"<label>"+i+" \xB7 <output>"+Gt[e]+'</output><input type=range data-key="'+e+'" min='+t+" max="+n+" step="+r+" value="+Gt[e]+"></label>"}oi.oninput=i=>{let e=i.target;Gt[e.dataset.key]=+e.value,e.previousElementSibling.textContent=e.value,Vu()};Tt("settings").onclick=()=>{if(lg()||Jt==="thinking"){er("Available between moves");return}let i=()=>Yt?.size();Bi("Settings",md("Music","music")+md("Sound effects","effects")+"<label>Graphics quality</label>"+ea("quality",["Low","Auto","High"])+"<label>Piece letters</label>"+ea("letters",["Off","Normal","Large"]),{Done:i},i)};Tt("help").onclick=()=>Bi("How to Play","<p>White moves first. K king, Q queen, R rook, B bishop, N knight, P pawn. Change piece letters in Settings. Select a warrior, then its destination. Select it again to cancel. On a keyboard, type both squares, like e2e4.</p><p>Standard chess rules apply. Trap the opposing king to win. Captures play out as duels, and the attacker always wins.</p><p>Threefold repetition and the fifty-move rule trigger automatic draws here.</p><p>Choose Enter Board on desktop. Walk with WASD, look with the mouse and click to select at the center dot. Press Esc to return.</p><p>In VR, look down at the board. Point and pull the trigger to select. Squeeze the grip to change views. Raise your left controller to see the map, then aim at it with your right controller to move, promote or exit.</p>",{Understood:()=>{}});function ag(i){Bi(i?"Play Computer":"Two Players",i?"<label>Play as</label>"+ea("color",["White","Random","Black"])+md("Stockfish \xB7 Approx. Elo","elo",1320,3190,10):"<p>Share one device. Keep White at the bottom or rotate the board after each turn.</p>"+ea("orientation",["Fixed","Rotate"]),{"Begin Match":()=>{ls=i,hl()}})}Tt("cpu").onclick=()=>ag(!0);Tt("local").onclick=()=>ag(!1);function lg(){return["moving","loading","ending","turning","duel"].includes(Jt)}function Jo(){clearTimeout(og),al?.terminate(),al=null}function as(){Tt("views").hidden=!0,Jo(),Tt("world").hidden=!0,Jt="home",Bu.hidden=!1,Oi.hidden=Tt("menu").hidden=!0,er("")}Tt("menu").onclick=()=>{if(lg())return;let i=Jt==="thinking";i&&Jo();let e=()=>{i&&Hu()};Bi("Game Menu","",{Resume:e,"Restart Match":hl,"Main Menu":as},e)};function gd(){return ls?cl==="b":Gt.orientation==="Rotate"&&Ot.turn()==="b"}var os;function cg(){if(location.hash!=="#gallery"){os=Ot.isGameOver()?null:{moves:Ot.history(),human:cl,computer:ls,elo:Gt.elo,orientation:Gt.orientation};try{os?localStorage.wizardsMatch=JSON.stringify(os):localStorage.removeItem("wizardsMatch")}catch{}Tt("resume").hidden=!os}}try{let i=JSON.parse(localStorage.wizardsMatch);if(i&&Array.isArray(i.moves)&&i.moves.length<5e3&&["w","b"].includes(i.human)&&typeof i.computer=="boolean"&&Number.isInteger(i.elo)&&i.elo>=1320&&i.elo<=3190&&["Fixed","Rotate"].includes(i.orientation)){let e=new Gs;for(let t of i.moves)e.move(t);e.isGameOver()||(os=i,Tt("resume").hidden=!1)}}catch{}Tt("resume").onclick=()=>hl(os);var dd=Tt("enterVR");Tt("enterBoard").onclick=()=>{Jt!=="play"&&Jt!=="thinking"||(ss="",er(""),Yt.vr.enterBoard())};Tt("leaveBoard").onclick=()=>Yt.vr.leaveBoard();dd.onclick=async()=>{if(!(Jt!=="play"&&Jt!=="thinking")){dd.disabled=Tt("enterBoard").disabled=!0;try{await Yt.vr.enter()}catch(i){console.warn(i),er("VR unavailable \xB7 Use a headset browser with floor tracking over HTTPS or localhost.",5e3)}finally{dd.disabled=Tt("enterBoard").disabled=!1}}};function FM(){return{game:Ot,selected:yi,state:Jt,status:Oi.textContent,flipped:gd(),commit:ul}}function hl(i){if(Jo(),cl=Gt.color==="Random"?Math.random()<.5?"w":"b":Gt.color[0].toLowerCase(),Ot=new Gs,i){for(let e of i.moves)Ot.move(e);cl=i.human,ls=i.computer,Gt.elo=i.elo,Gt.orientation=i.orientation}yi=null,ss="",Jt="loading",Bu.hidden=!0,Tt("world").hidden=!1,Oi.hidden=Tt("menu").hidden=!1,Oi.textContent="Preparing the chamber\u2026",er(""),requestAnimationFrame(()=>requestAnimationFrame(async()=>{try{await ku(e=>Oi.textContent="Carving the armies \xB7 "+e+" / 7"),await pu(),Yt??=await pd(),Yt.sync(Ot.board(),gd())}catch(e){if(console.error(e),as(),e?.target?.src){Bi("Artwork unavailable","<p>The statue textures could not be loaded. Check your connection and retry.</p>",{Retry:()=>hl(i),Back:()=>{}});return}Bi("Graphics unavailable","<p>The 3D chamber needs WebGL 2. Enable hardware acceleration or try another browser.</p>",{Back:()=>{}});return}Tt("world").animate([{opacity:.2},{opacity:1}],{duration:600}),Hu()}))}function Hu(){if(Ot.history().length)cg();else if(os){os=null,Tt("resume").hidden=!0;try{localStorage.removeItem("wizardsMatch")}catch{}}let i=ls&&Ot.turn()!==cl,e=Ot.turn()==="w"?"White":"Black";Tt("views").hidden=!1,Jt=i?"thinking":"play",Oi.textContent=e+(i?" is thinking\u2026":" to move")+(Ot.inCheck()?" \xB7 Check":""),i&&UM()}function UM(){Jo();let i;function e(){i!==al||Jt!=="thinking"||(Jo(),Jt="failed",Bi("Engine unavailable","<p>Stockfish could not finish its move. Your board is intact.</p>",{Retry:Hu,"Main Menu":as},null))}try{al=i=new Worker("stockfish-17.1-lite-single-03e3232.js")}catch{i=null,e();return}og=setTimeout(e,25e3),i.onerror=e,i.onmessage=t=>{if(i!==al)return;let n=String(t.data);if(n.includes("uciok"))for(let r of["setoption name UCI_LimitStrength value true","setoption name UCI_Elo value "+Gt.elo,"isready"])i.postMessage(r);if(n.includes("readyok")&&(i.postMessage("position fen "+Ot.fen()),i.postMessage("go movetime 600")),n.startsWith("bestmove")){let r=n.split(" ")[1];if(!Ot.moves({verbose:!0}).some(s=>s.lan===r))return e();Jo(),ul(r.slice(0,2),r.slice(2,4),r[4])}},i.postMessage("uci")}function ug(i){if(Jt!=="play"||oi.open)return;ss="";let e=Ot.get(i);if(e?.color===Ot.turn()){yi=yi===i?null:i,Yt.select(yi),gn("select"),er(yi?ll[e.type]+" \xB7 "+i:"");return}if(!yi)return;let t=Ot.moves({square:yi,verbose:!0}).find(n=>n.to===i);if(!t){Yt.vr?.reject(i),gn("error"),er("Illegal move");return}if(t.promotion){if(Yt.vr?.active)return Yt.vr.promote(i);Bi("Promote pawn","",Object.fromEntries(["q","r","b","n"].map(n=>[ll[n],()=>ul(yi,i,n)])));return}ul(yi,i)}document.addEventListener("keydown",i=>{if(!(Yt?.vr?.active||Yt?.vr?.walking||Jt!=="play"||oi.open||i.ctrlKey||i.metaKey)){if(i.key==="Escape"){ss="",yi=null,Yt.select(null),er("");return}/^[a-h]$/i.test(i.key)?(ss=i.key.toLowerCase(),er(ss+"\u2026")):ss&&/^[1-8]$/.test(i.key)&&ug(ss+i.key)}});var zu;async function ul(i,e,t){if(!["play","thinking"].includes(Jt))return;let n=Ot.move({from:i,to:e,promotion:t});if(Jt=n.captured?"duel":"moving",yi=null,er(""),Oi.textContent=n.san,document.body.classList.toggle("dueling",!!n.captured),await Yt.move(n),document.body.classList.remove("dueling"),Yt.sync(Ot.board(),ls?gd():Gt.orientation==="Rotate"&&n.color==="b"),t0(Ot),Ot.isGameOver()){cg(),oi.close(),Jt="ending";let r=Ot.isCheckmate();r&&(Oi.textContent="Checkmate",await Yt.defeat(Ot.turn()));let s=r?(Ot.turn()==="b"?"White":"Black")+" wins":"Draw";Oi.textContent=s,Tt("views").hidden=!0,Jt="over",Bi(s,"<p>"+(r?"Checkmate":Ot.isStalemate()?"Stalemate":Ot.isThreefoldRepetition()?"Threefold repetition":Ot.isInsufficientMaterial()?"Insufficient material":"Fifty-move rule")+"</p>",zu?{"Review another":zu,"Main Menu":as}:{Rematch:hl,"Main Menu":as},null);return}!ls&&Gt.orientation==="Rotate"&&(Jt="turning",await Yt.flip()),Hu()}if(["localhost","127.0.0.1"].includes(location.hostname)&&location.hash==="#gallery")if(typeof rt<"u"&&new URLSearchParams(location.search).has("oath")){async function i(e,t){if(as(),ls=!1,Ot=new Gs,typeof e=="string")Ot.load(e);else for(let n of e)Ot.move(n);Jt="loading",Bu.hidden=!0,Tt("world").hidden=!1,Oi.hidden=!1,Oi.textContent="The Last Oath",await Promise.all([ku(),pu()]),Yt??=await pd(),Yt.sync(Ot.board(),!1),await new Promise(n=>setTimeout(n,450)),Jt="play",await ul(t.slice(0,2),t.slice(2))}zu=()=>Bi("The Last Oath \xB7 Effects r01","<p>Choose the losing king. Playback starts with the final move.</p>",{"Ivory \xB7 Full army":()=>i(["f3","e5","g4"],"d8h4"),"Nero \xB7 Capture mate":()=>i(["e4","e5","Bc4","Nc6","Qh5","Nf6"],"h5f7"),"Nero \xB7 Lone king":()=>i("k7/8/1QK5/8/8/8/8/8 w - - 0 1","b6b7"),"Ivory \xB7 Lone king":()=>i("8/8/8/8/8/5kq1/8/7K b - - 0 1","g3g2")},as),zu()}else{let s=function(){Bi(e?"Complete captures \xB7 r01":n?"Remaining exchanges \xB7 r01":i?"Defender exchanges \xB7 r02":r?"Capture a pawn":"Duel gallery",(n?"<style>dialog:has(#batch){width:min(96%,720px);padding:22px 16px}#batch{display:grid;grid-template-columns:repeat(auto-fit,minmax(142px,1fr));gap:6px}#batch button{background:#191818;border:1px solid #6e5734;border-radius:4px}#batch button:hover,#batch button:focus{background:#533f26}#batch button:last-of-type{margin:0}dialog:has(#batch) h2{margin-bottom:12px;font-size:22px}</style><div id=pairs><div id=batch>":'<div id=pairs style="display:grid;grid-template-columns:repeat('+(i||r?2:5)+',1fr);gap:12px">')+Object.keys(Mr).filter(o=>t?Object.hasOwn(t,o):!r||o[1]==="p").map(o=>(n?'<button style="font-size:13px;padding:5px;min-height:34px" data-pair="':'<button data-pair="')+o+'">'+(t?ll[o[0]]+" vs "+ll[o[1]]:r?ll[o[0]]:o)+"</button>").join("")+(n?"</div>":"")+"</div><label>Attacker</label>"+ea("color",["White","Black"])+ea("arena",["Center","Corner","Crowded"]),{},as),Tt("pairs").onclick=async o=>{let l=o.target.dataset.pair;if(!Mr[l])return;oi.close(),Bu.hidden=!0,Tt("world").hidden=!1,Jt="duel",await Promise.all([ku(),pu()]),Yt??=await pd();let a=Gt.color==="Black"?"b":"w",c=Gt.arena==="Corner"?"a8":"e5",h=c==="a8"?"b7":"d4";if(Yt.hasCaptures&&(t||l[1]==="p"||typeof je=="object")){let f=Gt.arena==="Corner",d=a==="b",g=f?{p:"b7a8",n:"b6a8",r:"a6a8",b:"b7a8",q:"b7a8",k:"b7a8"}:{p:"d4e5",r:"d3d5",n:"d3e5",b:"c3d4",q:"c3d4",k:"c3d4"},x=!f&&d&&l[0]==="r"?"e3e5":g[l[0]],m=p=>d?"hgfedcba"[p.charCodeAt(0)-97]+(9-p[1]):p;h=m(x.slice(0,2)),c=m(x.slice(2))}let u=Gt.arena==="Crowded"?new Gs().board().flat().filter(Boolean):[];Yt.hasCaptures&&(u=u.filter(f=>f.square!==h&&f.square!==c&&!(l[0]==="k"&&f.type==="k"&&f.color===a))),u.push({square:h,type:l[0],color:a},{square:c,type:l[1],color:a==="w"?"b":"w"}),Yt.sync(u,a==="b"),await Yt.move({from:h,to:c,piece:l[0],captured:l[1],study:i?.[l],flags:"c"}),s()}},i=typeof exchangeStudies=="object"&&new URLSearchParams(location.search).has("defenders")?exchangeStudies:null,e=typeof je=="object"&&new URLSearchParams(location.search).has("complete")?je:null,t=e||i,n=e||i&&Object.keys(i).length===20,r=new URLSearchParams(location.search).has("captures");s()}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

chess.js/dist/esm/chess.js:
  (**
   * @license
   * Copyright (c) 2025, Jeff Hlywa (jhlywa@gmail.com)
   * All rights reserved.
   *
   * Redistribution and use in source and binary forms, with or without
   * modification, are permitted provided that the following conditions are met:
   *
   * 1. Redistributions of source code must retain the above copyright notice,
   *    this list of conditions and the following disclaimer.
   * 2. Redistributions in binary form must reproduce the above copyright notice,
   *    this list of conditions and the following disclaimer in the documentation
   *    and/or other materials provided with the distribution.
   *
   * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
   * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
   * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
   * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
   * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
   * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
   * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
   * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
   * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
   * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
   * POSSIBILITY OF SUCH DAMAGE.
   *)
*/
