(()=>{var Tp=0,Yh=1,Ap=2;var $h=1,Mc=2,Ki=3,Jn=0,Bn=1,wn=2,vr=0,fr=1,_r=2,Kh=3,Qh=4,Ep=5,Ur=100,Cp=101,Rp=102,Pp=103,Ip=104,kp=200,Lp=201,Dp=202,Fp=203,$l=204,Kl=205,Up=206,Np=207,Op=208,Bp=209,zp=210,Vp=211,Hp=212,Gp=213,Wp=214,Sc=0,wc=1,Tc=2,ys=3,Ac=4,Ec=5,Cc=6,Rc=7,Pc=0,qp=1,Xp=2,br=0,Yp=1,$p=2,Kp=3,Ic=4,Qp=5,Zp=6,jp=7,Oh="attached",Jp="detached",Zh=300,Rs=301,Ps=302,$n=303,kc=304,Ya=306,Gi=1e3,Vi=1001,Nr=1002,bn=1003,Lc=1004;var Is=1005;var cn=1006,Co=1007;var Ii=1008,jh=1008,ei=1009,Jh=1010,ef=1011,Ro=1012,Dc=1013,Hr=1014,en=1015,Gr=1016,Fc=1017,Uc=1018,Po=1020,tf=35902,nf=35899,rf=1021,sf=1022,jt=1023,fo=1026,Io=1027,Nc=1028,Oc=1029,of=1030,Bc=1031;var zc=1033,$a=33776,Ka=33777,Qa=33778,Za=33779,Vc=35840,Hc=35841,Gc=35842,Wc=35843,qc=36196,Xc=37492,Yc=37496,$c=37808,Kc=37809,Qc=37810,Zc=37811,jc=37812,Jc=37813,eu=37814,tu=37815,nu=37816,iu=37817,ru=37818,su=37819,ou=37820,au=37821,lu=36492,cu=36494,uu=36495,hu=36283,fu=36284,du=36285,pu=36286,ja=2200,em=2201,tm=2202,vs=2300,_s=2301,Yl=2302,gs=2400,xs=2401,va=2402,mu=2500,nm=2501,af=0,Ja=1,ko=2,im=3200,rm=3201;var gu=0,sm=1,Mr="",Tt="srgb",Mn="srgb-linear",_a="linear",zt="srgb";var ms=7680;var Bh=519,om=512,am=513,lm=514,lf=515,cm=516,um=517,hm=518,fm=519,Ql=35044;var cf="300 es",Ai=2e3,ba=2001;var Wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Od=1234567,ma=Math.PI/180,bs=180/Math.PI;function Ei(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function Mt(i,e,t){return Math.max(e,Math.min(t,i))}function uf(i,e){return(i%e+e)%e}function Ng(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Og(i,e,t){return i!==e?(t-i)/(e-i):0}function ga(i,e,t){return(1-t)*i+t*e}function Bg(i,e,t,n){return ga(i,e,1-Math.exp(-t*n))}function zg(i,e=1){return e-Math.abs(uf(i,e*2)-e)}function Vg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Hg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Gg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Wg(i,e){return i+Math.random()*(e-i)}function qg(i){return i*(.5-Math.random())}function Xg(i){i!==void 0&&(Od=i);let e=Od+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Yg(i){return i*ma}function $g(i){return i*bs}function Kg(i){return(i&i-1)===0&&i!==0}function Qg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function jg(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),m=o((n-e)/2);switch(r){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ti(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var _t={DEG2RAD:ma,RAD2DEG:bs,generateUUID:Ei,clamp:Mt,euclideanModulo:uf,mapLinear:Ng,inverseLerp:Og,lerp:ga,damp:Bg,pingpong:zg,smoothstep:Vg,smootherstep:Hg,randInt:Gg,randFloat:Wg,randFloatSpread:qg,seededRandom:Xg,degToRad:Yg,radToDeg:$g,isPowerOfTwo:Kg,ceilPowerOfTwo:Qg,floorPowerOfTwo:Zg,setQuaternionFromProperEuler:jg,normalize:Bt,denormalize:Ti},Be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},st=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],f=s[o+0],d=s[o+1],m=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(h!==x||l!==f||c!==d||u!==m){let g=1-a,p=l*f+c*d+u*m+h*x,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let S=Math.sqrt(_),w=Math.atan2(S,p*y);g=Math.sin(g*w)/S,a=Math.sin(a*w)/S}let v=a*y;if(l=l*g+f*v,c=c*g+d*v,u=u*g+m*v,h=h*g+x*v,g===1-a){let S=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=S,c*=S,u*=S,h*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return e[t]=a*m+u*h+l*d-c*f,e[t+1]=l*m+u*f+c*h-a*d,e[t+2]=c*m+u*d+a*f-l*h,e[t+3]=u*m-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),h=a(s/2),f=l(n/2),d=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h+f*d*m;break;case"YZX":this._x=f*u*h+c*d*m,this._y=c*d*h+f*u*m,this._z=c*u*m-f*d*h,this._w=c*u*h-f*d*m;break;case"XZY":this._x=f*u*h-c*d*m,this._y=c*d*h-f*u*m,this._z=c*u*m+f*d*h,this._w=c*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ah.copy(this).projectOnVector(e),this.sub(ah)}reflect(e){return this.sub(ah.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ah=new L,Bd=new st,yt=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],x=r[0],g=r[3],p=r[6],y=r[1],_=r[4],v=r[7],S=r[2],w=r[5],A=r[8];return s[0]=o*x+a*y+l*S,s[3]=o*g+a*_+l*w,s[6]=o*p+a*v+l*A,s[1]=c*x+u*y+h*S,s[4]=c*g+u*_+h*w,s[7]=c*p+u*v+h*A,s[2]=f*x+d*y+m*S,s[5]=f*g+d*_+m*w,s[8]=f*p+d*v+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,m=t*h+n*f+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=h*x,e[1]=(r*c-u*n)*x,e[2]=(a*n-r*o)*x,e[3]=f*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(lh.makeScale(e,t)),this}rotate(e){return this.premultiply(lh.makeRotation(-e)),this}translate(e,t){return this.premultiply(lh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lh=new yt;function hf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function po(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dm(){let i=po("canvas");return i.style.display="block",i}var zd={};function mo(i){i in zd||(zd[i]=!0,console.warn(i))}function pm(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Vd=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hd=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jg(){let i={enabled:!0,workingColorSpace:Mn,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===zt&&(r.r=hr(r.r),r.g=hr(r.g),r.b=hr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===zt&&(r.r=ho(r.r),r.g=ho(r.g),r.b=ho(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Mr?_a:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return mo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return mo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Mn]:{primaries:e,whitePoint:n,transfer:_a,toXYZ:Vd,fromXYZ:Hd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:n,transfer:zt,toXYZ:Vd,fromXYZ:Hd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),i}var It=Jg();function hr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ho(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ys,Zl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ys===void 0&&(Ys=po("canvas")),Ys.width=e.width,Ys.height=e.height;let r=Ys.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ys}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=po("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=hr(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hr(t[n]/255)*255):t[n]=hr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ex=0,go=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=Ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ch(r[o].image)):s.push(ch(r[o]))}else s=ch(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function ch(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tx=0,uh=new L,un=class i extends Wi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Vi,r=Vi,s=cn,o=Ii,a=jt,l=ei,c=i.DEFAULT_ANISOTROPY,u=Mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=Ei(),this.name="",this.source=new go(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(uh).x}get height(){return this.source.getSize(uh).y}get depth(){return this.source.getSize(uh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gi:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case Nr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gi:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case Nr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Zh;un.DEFAULT_ANISOTROPY=1;var Ft=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,v=(d+1)/2,S=(p+1)/2,w=(u+f)/4,A=(h+x)/4,E=(m+g)/4;return _>v&&_>S?_<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(_),r=w/n,s=A/n):v>S?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=w/r,s=E/r):S<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),n=A/s,r=E/s),this.set(n,r,s,t),this}let y=Math.sqrt((g-m)*(g-m)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-x)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jl=class extends Wi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new un(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new go(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ui=class extends jl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ma=class extends un{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jl=class extends un{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Mi):Mi.fromBufferAttribute(s,o),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vl.copy(n.boundingBox)),vl.applyMatrix4(e.matrixWorld),this.union(vl)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ra),_l.subVectors(this.max,ra),$s.subVectors(e.a,ra),Ks.subVectors(e.b,ra),Qs.subVectors(e.c,ra),Pr.subVectors(Ks,$s),Ir.subVectors(Qs,Ks),hs.subVectors($s,Qs);let t=[0,-Pr.z,Pr.y,0,-Ir.z,Ir.y,0,-hs.z,hs.y,Pr.z,0,-Pr.x,Ir.z,0,-Ir.x,hs.z,0,-hs.x,-Pr.y,Pr.x,0,-Ir.y,Ir.x,0,-hs.y,hs.x,0];return!hh(t,$s,Ks,Qs,_l)||(t=[1,0,0,0,1,0,0,0,1],!hh(t,$s,Ks,Qs,_l))?!1:(bl.crossVectors(Pr,Ir),t=[bl.x,bl.y,bl.z],hh(t,$s,Ks,Qs,_l))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rr=[new L,new L,new L,new L,new L,new L,new L,new L],Mi=new L,vl=new hn,$s=new L,Ks=new L,Qs=new L,Pr=new L,Ir=new L,hs=new L,ra=new L,_l=new L,bl=new L,fs=new L;function hh(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){fs.fromArray(i,s);let a=r.x*Math.abs(fs.x)+r.y*Math.abs(fs.y)+r.z*Math.abs(fs.z),l=e.dot(fs),c=t.dot(fs),u=n.dot(fs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var nx=new hn,sa=new L,fh=new L,Wn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):nx.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sa.subVectors(e,this.center);let t=sa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(sa,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sa.copy(e.center).add(fh)),this.expandByPoint(sa.copy(e.center).sub(fh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sr=new L,dh=new L,Ml=new L,kr=new L,ph=new L,Sl=new L,mh=new L,Or=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=sr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sr.copy(this.origin).addScaledVector(this.direction,t),sr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){dh.copy(e).add(t).multiplyScalar(.5),Ml.copy(t).sub(e).normalize(),kr.copy(this.origin).sub(dh);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Ml),a=kr.dot(this.direction),l=-kr.dot(Ml),c=kr.lengthSq(),u=Math.abs(1-o*o),h,f,d,m;if(u>0)if(h=o*l-a,f=o*a-l,m=s*u,h>=0)if(f>=-m)if(f<=m){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(dh).addScaledVector(Ml,f),d}intersectSphere(e,t){sr.subVectors(e.center,this.origin);let n=sr.dot(this.direction),r=sr.dot(sr)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,sr)!==null}intersectTriangle(e,t,n,r,s){ph.subVectors(t,e),Sl.subVectors(n,e),mh.crossVectors(ph,Sl);let o=this.direction.dot(mh),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;kr.subVectors(this.origin,e);let l=a*this.direction.dot(Sl.crossVectors(kr,Sl));if(l<0)return null;let c=a*this.direction.dot(ph.cross(kr));if(c<0||l+c>o)return null;let u=-a*kr.dot(mh);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nt=class i{constructor(e,t,n,r,s,o,a,l,c,u,h,f,d,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,h,f,d,m,x,g)}set(e,t,n,r,s,o,a,l,c,u,h,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Zs.setFromMatrixColumn(e,0).length(),s=1/Zs.setFromMatrixColumn(e,1).length(),o=1/Zs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,m=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+m*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,m=c*u,x=c*h;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,m=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,m=a*u,x=a*h;t[0]=l*u,t[4]=m*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=m*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+m,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-m,t[2]=m*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ix,e,rx)}lookAt(e,t,n){let r=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Lr.crossVectors(n,Zn),Lr.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Lr.crossVectors(n,Zn)),Lr.normalize(),wl.crossVectors(Zn,Lr),r[0]=Lr.x,r[4]=wl.x,r[8]=Zn.x,r[1]=Lr.y,r[5]=wl.y,r[9]=Zn.y,r[2]=Lr.z,r[6]=wl.z,r[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],y=n[3],_=n[7],v=n[11],S=n[15],w=r[0],A=r[4],E=r[8],b=r[12],M=r[1],C=r[5],F=r[9],V=r[13],W=r[2],B=r[6],U=r[10],H=r[14],O=r[3],ne=r[7],re=r[11],me=r[15];return s[0]=o*w+a*M+l*W+c*O,s[4]=o*A+a*C+l*B+c*ne,s[8]=o*E+a*F+l*U+c*re,s[12]=o*b+a*V+l*H+c*me,s[1]=u*w+h*M+f*W+d*O,s[5]=u*A+h*C+f*B+d*ne,s[9]=u*E+h*F+f*U+d*re,s[13]=u*b+h*V+f*H+d*me,s[2]=m*w+x*M+g*W+p*O,s[6]=m*A+x*C+g*B+p*ne,s[10]=m*E+x*F+g*U+p*re,s[14]=m*b+x*V+g*H+p*me,s[3]=y*w+_*M+v*W+S*O,s[7]=y*A+_*C+v*B+S*ne,s[11]=y*E+_*F+v*U+S*re,s[15]=y*b+_*V+v*H+S*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+s*l*h-r*c*h-s*a*f+n*c*f+r*a*d-n*l*d)+x*(+t*l*d-t*c*f+s*o*f-r*o*d+r*c*u-s*l*u)+g*(+t*c*h-t*a*d-s*o*h+n*o*d+s*a*u-n*c*u)+p*(-r*a*u-t*l*h+t*a*f+r*o*h-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],y=h*g*c-x*f*c+x*l*d-a*g*d-h*l*p+a*f*p,_=m*f*c-u*g*c-m*l*d+o*g*d+u*l*p-o*f*p,v=u*x*c-m*h*c+m*a*d-o*x*d-u*a*p+o*h*p,S=m*h*l-u*x*l-m*a*f+o*x*f+u*a*g-o*h*g,w=t*y+n*_+r*v+s*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return e[0]=y*A,e[1]=(x*f*s-h*g*s-x*r*d+n*g*d+h*r*p-n*f*p)*A,e[2]=(a*g*s-x*l*s+x*r*c-n*g*c-a*r*p+n*l*p)*A,e[3]=(h*l*s-a*f*s-h*r*c+n*f*c+a*r*d-n*l*d)*A,e[4]=_*A,e[5]=(u*g*s-m*f*s+m*r*d-t*g*d-u*r*p+t*f*p)*A,e[6]=(m*l*s-o*g*s-m*r*c+t*g*c+o*r*p-t*l*p)*A,e[7]=(o*f*s-u*l*s+u*r*c-t*f*c-o*r*d+t*l*d)*A,e[8]=v*A,e[9]=(m*h*s-u*x*s-m*n*d+t*x*d+u*n*p-t*h*p)*A,e[10]=(o*x*s-m*a*s+m*n*c-t*x*c-o*n*p+t*a*p)*A,e[11]=(u*a*s-o*h*s-u*n*c+t*h*c+o*n*d-t*a*d)*A,e[12]=S*A,e[13]=(u*x*r-m*h*r+m*n*f-t*x*f-u*n*g+t*h*g)*A,e[14]=(m*a*r-o*x*r-m*n*l+t*x*l+o*n*g-t*a*g)*A,e[15]=(o*h*r-u*a*r+u*n*l-t*h*l-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,m=s*h,x=o*u,g=o*h,p=a*h,y=l*c,_=l*u,v=l*h,S=n.x,w=n.y,A=n.z;return r[0]=(1-(x+p))*S,r[1]=(d+v)*S,r[2]=(m-_)*S,r[3]=0,r[4]=(d-v)*w,r[5]=(1-(f+p))*w,r[6]=(g+y)*w,r[7]=0,r[8]=(m+_)*A,r[9]=(g-y)*A,r[10]=(1-(f+x))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Zs.set(r[0],r[1],r[2]).length(),o=Zs.set(r[4],r[5],r[6]).length(),a=Zs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Si.copy(this);let c=1/s,u=1/o,h=1/a;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=u,Si.elements[5]*=u,Si.elements[6]*=u,Si.elements[8]*=h,Si.elements[9]*=h,Si.elements[10]*=h,t.setFromRotationMatrix(Si),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Ai,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r),m,x;if(l)m=s/(o-s),x=o*s/(o-s);else if(a===Ai)m=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===ba)m=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Ai,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r),m,x;if(l)m=1/(o-s),x=o/(o-s);else if(a===Ai)m=-2/(o-s),x=-(o+s)/(o-s);else if(a===ba)m=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zs=new L,Si=new nt,ix=new L(0,0,0),rx=new L(1,1,1),Lr=new L,wl=new L,Zn=new L,Gd=new nt,Wd=new st,vt=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wd.setFromEuler(this),this.setFromQuaternion(Wd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vt.DEFAULT_ORDER="XYZ";var xo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sx=0,qd=new L,js=new st,or=new nt,Tl=new L,oa=new L,ox=new L,ax=new st,Xd=new L(1,0,0),Yd=new L(0,1,0),$d=new L(0,0,1),Kd={type:"added"},lx={type:"removed"},Js={type:"childadded",child:null},gh={type:"childremoved",child:null},Vt=class i extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new vt,n=new st,r=new L(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new nt},normalMatrix:{value:new yt}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(Xd,e)}rotateY(e){return this.rotateOnAxis(Yd,e)}rotateZ(e){return this.rotateOnAxis($d,e)}translateOnAxis(e,t){return qd.copy(e).applyQuaternion(this.quaternion),this.position.add(qd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xd,e)}translateY(e){return this.translateOnAxis(Yd,e)}translateZ(e){return this.translateOnAxis($d,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(or.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tl.copy(e):Tl.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?or.lookAt(oa,Tl,this.up):or.lookAt(Tl,oa,this.up),this.quaternion.setFromRotationMatrix(or),r&&(or.extractRotation(r.matrixWorld),js.setFromRotationMatrix(or),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kd),Js.child=e,this.dispatchEvent(Js),Js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lx),gh.child=e,this.dispatchEvent(gh),gh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),or.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),or.multiply(e.parent.matrixWorld)),e.applyMatrix4(or),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kd),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,e,ox),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,ax,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Vt.DEFAULT_UP=new L(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wi=new L,ar=new L,xh=new L,lr=new L,eo=new L,to=new L,Qd=new L,yh=new L,vh=new L,_h=new L,bh=new Ft,Mh=new Ft,Sh=new Ft,ur=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),wi.subVectors(e,t),r.cross(wi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){wi.subVectors(r,t),ar.subVectors(n,t),xh.subVectors(e,t);let o=wi.dot(wi),a=wi.dot(ar),l=wi.dot(xh),c=ar.dot(ar),u=ar.dot(xh),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,m=(o*u-a*l)*f;return s.set(1-d-m,m,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,lr)===null?!1:lr.x>=0&&lr.y>=0&&lr.x+lr.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,lr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,lr.x),l.addScaledVector(o,lr.y),l.addScaledVector(a,lr.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return bh.setScalar(0),Mh.setScalar(0),Sh.setScalar(0),bh.fromBufferAttribute(e,t),Mh.fromBufferAttribute(e,n),Sh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(bh,s.x),o.addScaledVector(Mh,s.y),o.addScaledVector(Sh,s.z),o}static isFrontFacing(e,t,n,r){return wi.subVectors(n,t),ar.subVectors(e,t),wi.cross(ar).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),ar.subVectors(this.a,this.b),wi.cross(ar).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;eo.subVectors(r,n),to.subVectors(s,n),yh.subVectors(e,n);let l=eo.dot(yh),c=to.dot(yh);if(l<=0&&c<=0)return t.copy(n);vh.subVectors(e,r);let u=eo.dot(vh),h=to.dot(vh);if(u>=0&&h<=u)return t.copy(r);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(eo,o);_h.subVectors(e,s);let d=eo.dot(_h),m=to.dot(_h);if(m>=0&&d<=m)return t.copy(s);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(to,a);let g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return Qd.subVectors(s,r),a=(h-u)/(h-u+(d-m)),t.copy(r).addScaledVector(Qd,a);let p=1/(g+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(eo,o).addScaledVector(to,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dr={h:0,s:0,l:0},Al={h:0,s:0,l:0};function wh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ot=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=It.workingColorSpace){return this.r=e,this.g=t,this.b=n,It.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=It.workingColorSpace){if(e=uf(e,1),t=Mt(t,0,1),n=Mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=wh(o,s,e+1/3),this.g=wh(o,s,e),this.b=wh(o,s,e-1/3)}return It.colorSpaceToWorking(this,r),this}setStyle(e,t=Tt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let n=mm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}copyLinearToSRGB(e){return this.r=ho(e.r),this.g=ho(e.g),this.b=ho(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return It.workingToColorSpace(Pn.copy(this),e),Math.round(Mt(Pn.r*255,0,255))*65536+Math.round(Mt(Pn.g*255,0,255))*256+Math.round(Mt(Pn.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.workingToColorSpace(Pn.copy(this),t);let n=Pn.r,r=Pn.g,s=Pn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=It.workingColorSpace){return It.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=Tt){It.workingToColorSpace(Pn.copy(this),e);let t=Pn.r,n=Pn.g,r=Pn.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Dr),this.setHSL(Dr.h+e,Dr.s+t,Dr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Dr),e.getHSL(Al);let n=ga(Dr.h,Al.h,t),r=ga(Dr.s,Al.s,t),s=ga(Dr.l,Al.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new ot;ot.NAMES=mm;var cx=0,In=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cx++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=fr,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$l,this.blendDst=Kl,this.blendEquation=Ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fr&&(n.blending=this.blending),this.side!==Jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$l&&(n.blendSrc=this.blendSrc),this.blendDst!==Kl&&(n.blendDst=this.blendDst),this.blendEquation!==Ur&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Kt=class extends In{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vt,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var on=new L,El=new Be,ux=0,Lt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ux++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ql,this.updateRanges=[],this.gpuType=en,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)El.fromBufferAttribute(this,t),El.applyMatrix3(e),this.setXY(t,El.x,El.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ti(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ti(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ti(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ti(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),r=Bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),r=Bt(r,this.array),s=Bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ql&&(e.usage=this.usage),e}};var Sa=class extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wa=class extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},hx=0,ci=new nt,Th=new Vt,no=new L,jn=new hn,aa=new hn,yn=new L,kt=class i extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hf(e)?wa:Sa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new yt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,t,n){return ci.makeTranslation(e,t,n),this.applyMatrix4(ci),this}scale(e,t,n){return ci.makeScale(e,t,n),this.applyMatrix4(ci),this}lookAt(e){return Th.lookAt(e),Th.updateMatrix(),this.applyMatrix4(Th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(no).negate(),this.translate(no.x,no.y,no.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ut(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];jn.setFromBufferAttribute(s),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];aa.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(jn.min,aa.min),jn.expandByPoint(yn),yn.addVectors(jn.max,aa.max),jn.expandByPoint(yn)):(jn.expandByPoint(aa.min),jn.expandByPoint(aa.max))}jn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)yn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(yn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)yn.fromBufferAttribute(a,c),l&&(no.fromBufferAttribute(e,c),yn.add(no)),r=Math.max(r,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new L,l[E]=new L;let c=new L,u=new L,h=new L,f=new Be,d=new Be,m=new Be,x=new L,g=new L;function p(E,b,M){c.fromBufferAttribute(n,E),u.fromBufferAttribute(n,b),h.fromBufferAttribute(n,M),f.fromBufferAttribute(s,E),d.fromBufferAttribute(s,b),m.fromBufferAttribute(s,M),u.sub(c),h.sub(c),d.sub(f),m.sub(f);let C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(x.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(C),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(C),a[E].add(x),a[b].add(x),a[M].add(x),l[E].add(g),l[b].add(g),l[M].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let E=0,b=y.length;E<b;++E){let M=y[E],C=M.start,F=M.count;for(let V=C,W=C+F;V<W;V+=3)p(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let _=new L,v=new L,S=new L,w=new L;function A(E){S.fromBufferAttribute(r,E),w.copy(S);let b=a[E];_.copy(b),_.sub(S.multiplyScalar(S.dot(b))).normalize(),v.crossVectors(w,b);let C=v.dot(l[E])<0?-1:1;o.setXYZW(E,_.x,_.y,_.z,C)}for(let E=0,b=y.length;E<b;++E){let M=y[E],C=M.start,F=M.count;for(let V=C,W=C+F;V<W;V+=3)A(e.getX(V+0)),A(e.getX(V+1)),A(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new L,s=new L,o=new L,a=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let p=0;p<u;p++)f[m++]=c[d++]}return new Lt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zd=new nt,ds=new Or,Cl=new Wn,jd=new L,Rl=new L,Pl=new L,Il=new L,Ah=new L,kl=new L,Jd=new L,Ll=new L,dt=class extends Vt{constructor(e=new kt,t=new Kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){kl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(Ah.fromBufferAttribute(h,e),o?kl.addScaledVector(Ah,u):kl.addScaledVector(Ah.sub(t),u))}t.add(kl)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cl.copy(n.boundingSphere),Cl.applyMatrix4(s),ds.copy(e.ray).recast(e.near),!(Cl.containsPoint(ds.origin)===!1&&(ds.intersectSphere(Cl,jd)===null||ds.origin.distanceToSquared(jd)>(e.far-e.near)**2))&&(Zd.copy(s).invert(),ds.copy(e.ray).applyMatrix4(Zd),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,S=_;v<S;v+=3){let w=a.getX(v),A=a.getX(v+1),E=a.getX(v+2);r=Dl(this,p,e,n,c,u,h,w,A,E),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);r=Dl(this,o,e,n,c,u,h,y,_,v),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],y=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,S=_;v<S;v+=3){let w=v,A=v+1,E=v+2;r=Dl(this,p,e,n,c,u,h,w,A,E),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let y=g,_=g+1,v=g+2;r=Dl(this,o,e,n,c,u,h,y,_,v),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function fx(i,e,t,n,r,s,o,a){let l;if(e.side===Bn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===Jn,a),l===null)return null;Ll.copy(a),Ll.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ll);return c<t.near||c>t.far?null:{distance:c,point:Ll.clone(),object:i}}function Dl(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Rl),i.getVertexPosition(l,Pl),i.getVertexPosition(c,Il);let u=fx(i,e,t,n,Rl,Pl,Il,Jd);if(u){let h=new L;ur.getBarycoord(Jd,Rl,Pl,Il,h),r&&(u.uv=ur.getInterpolatedAttribute(r,a,l,c,h,new Be)),s&&(u.uv1=ur.getInterpolatedAttribute(s,a,l,c,h,new Be)),o&&(u.normal=ur.getInterpolatedAttribute(o,a,l,c,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new L,materialIndex:0};ur.getNormal(Rl,Pl,Il,f.normal),u.face=f,u.barycoord=h}return u}var nn=class i extends kt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,r,o,2),m("x","z","y",1,-1,e,n,-t,r,o,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(h,2));function m(x,g,p,y,_,v,S,w,A,E,b){let M=v/A,C=S/E,F=v/2,V=S/2,W=w/2,B=A+1,U=E+1,H=0,O=0,ne=new L;for(let re=0;re<U;re++){let me=re*C-V;for(let Q=0;Q<B;Q++){let Le=Q*M-F;ne[x]=Le*y,ne[g]=me*_,ne[p]=W,c.push(ne.x,ne.y,ne.z),ne[x]=0,ne[g]=0,ne[p]=w>0?1:-1,u.push(ne.x,ne.y,ne.z),h.push(Q/A),h.push(1-re/E),H+=1}}for(let re=0;re<E;re++)for(let me=0;me<A;me++){let Q=f+me+B*re,Le=f+me+B*(re+1),Se=f+(me+1)+B*(re+1),pe=f+(me+1)+B*re;l.push(Q,Le,pe),l.push(Le,Se,pe),O+=6}a.addGroup(d,O,b),d+=O,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ks(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function kn(i){let e={};for(let t=0;t<i.length;t++){let n=ks(i[t]);for(let r in n)e[r]=n[r]}return e}function dx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ff(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:It.workingColorSpace}var gm={clone:ks,merge:kn},px=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends In{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=px,this.fragmentShader=mx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ks(e.uniforms),this.uniformsGroups=dx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ta=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fr=new L,ep=new Be,tp=new Be,$t=class extends Ta{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ma*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bs*2*Math.atan(Math.tan(ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fr.x,Fr.y).multiplyScalar(-e/Fr.z),Fr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fr.x,Fr.y).multiplyScalar(-e/Fr.z)}getViewSize(e,t){return this.getViewBounds(e,ep,tp),t.subVectors(tp,ep)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ma*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},io=-90,ro=1,ec=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new $t(io,ro,e,t);r.layers=this.layers,this.add(r);let s=new $t(io,ro,e,t);s.layers=this.layers,this.add(s);let o=new $t(io,ro,e,t);o.layers=this.layers,this.add(o);let a=new $t(io,ro,e,t);a.layers=this.layers,this.add(a);let l=new $t(io,ro,e,t);l.layers=this.layers,this.add(l);let c=new $t(io,ro,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ba)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Aa=class extends un{constructor(e=[],t=Rs,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tc=class extends ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Aa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new nn(5,5,5),s=new fn({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bn,blending:vr});s.uniforms.tEquirect.value=t;let o=new dt(r,s),a=t.minFilter;return t.minFilter===Ii&&(t.minFilter=cn),new ec(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},At=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},gx={type:"move"},yo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gx)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new At;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ms=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vt,this.environmentIntensity=1,this.environmentRotation=new vt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ci=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ql,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},On=new L,hi=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyMatrix4(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.applyNormalMatrix(e),this.setXYZ(t,On.x,On.y,On.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)On.fromBufferAttribute(this,t),On.transformDirection(e),this.setXYZ(t,On.x,On.y,On.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Bt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ti(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ti(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ti(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ti(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),r=Bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),n=Bt(n,this.array),r=Bt(r,this.array),s=Bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},vo=class extends In{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},so,la=new L,oo=new L,ao=new L,lo=new Be,ca=new Be,xm=new nt,Fl=new L,ua=new L,Ul=new L,np=new Be,Eh=new Be,ip=new Be,Ea=class extends Vt{constructor(e=new vo){if(super(),this.isSprite=!0,this.type="Sprite",so===void 0){so=new kt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ci(t,5);so.setIndex([0,1,2,0,2,3]),so.setAttribute("position",new hi(n,3,0,!1)),so.setAttribute("uv",new hi(n,2,3,!1))}this.geometry=so,this.material=e,this.center=new Be(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),oo.setFromMatrixScale(this.matrixWorld),xm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ao.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&oo.multiplyScalar(-ao.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Nl(Fl.set(-.5,-.5,0),ao,o,oo,r,s),Nl(ua.set(.5,-.5,0),ao,o,oo,r,s),Nl(Ul.set(.5,.5,0),ao,o,oo,r,s),np.set(0,0),Eh.set(1,0),ip.set(1,1);let a=e.ray.intersectTriangle(Fl,ua,Ul,!1,la);if(a===null&&(Nl(ua.set(-.5,.5,0),ao,o,oo,r,s),Eh.set(0,1),a=e.ray.intersectTriangle(Fl,Ul,ua,!1,la),a===null))return;let l=e.ray.origin.distanceTo(la);l<e.near||l>e.far||t.push({distance:l,point:la.clone(),uv:ur.getInterpolation(la,Fl,ua,Ul,np,Eh,ip,new Be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Nl(i,e,t,n,r,s){lo.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(ca.x=s*lo.x-r*lo.y,ca.y=r*lo.x+s*lo.y):ca.copy(lo),i.copy(e),i.x+=ca.x,i.y+=ca.y,i.applyMatrix4(xm)}var rp=new L,sp=new Ft,op=new Ft,xx=new L,ap=new nt,Ol=new L,Ch=new Wn,lp=new nt,Rh=new Or,Ca=class extends dt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Oh,this.bindMatrix=new nt,this.bindMatrixInverse=new nt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new hn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ol),this.boundingBox.expandByPoint(Ol)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ol),this.boundingSphere.expandByPoint(Ol)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ch.copy(this.boundingSphere),Ch.applyMatrix4(r),e.ray.intersectsSphere(Ch)!==!1&&(lp.copy(r).invert(),Rh.copy(e.ray).applyMatrix4(lp),!(this.boundingBox!==null&&Rh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Rh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ft,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Oh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Jp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;sp.fromBufferAttribute(r.attributes.skinIndex,e),op.fromBufferAttribute(r.attributes.skinWeight,e),rp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=op.getComponent(s);if(o!==0){let a=sp.getComponent(s);ap.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(xx.copy(rp).applyMatrix4(ap),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},_o=class extends Vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Sn=class extends un{constructor(e=null,t=1,n=1,r,s,o,a,l,c=bn,u=bn,h,f){super(null,o,a,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cp=new nt,yx=new nt,Ra=class i{constructor(e=[],t=[]){this.uuid=Ei(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new nt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new nt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:yx;cp.multiplyMatrices(a,t[s]),cp.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Sn(t,e,e,jt,en);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new _o),this.bones.push(o),this.boneInverses.push(new nt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Br=class extends Lt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},co=new nt,up=new nt,Bl=[],hp=new hn,vx=new nt,ha=new dt,fa=new Wn,Ri=class extends dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Br(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,vx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,co),hp.copy(e.boundingBox).applyMatrix4(co),this.boundingBox.union(hp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,co),fa.copy(e.boundingSphere).applyMatrix4(co),this.boundingSphere.union(fa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ha.geometry=this.geometry,ha.material=this.material,ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(n),e.ray.intersectsSphere(fa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,co),up.multiplyMatrices(n,co),ha.matrixWorld=up,ha.raycast(e,Bl);for(let o=0,a=Bl.length;o<a;o++){let l=Bl[o];l.instanceId=s,l.object=this,t.push(l)}Bl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sn(new Float32Array(r*this.count),r,this.count,Nc,en));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ph=new L,_x=new L,bx=new yt,Gn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ph.subVectors(n,t).cross(_x.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ph),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bx.getNormalMatrix(e),r=this.coplanarPoint(Ph).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ps=new Wn,Mx=new Be(.5,.5),zl=new L,dr=class{constructor(e=new Gn,t=new Gn,n=new Gn,r=new Gn,s=new Gn,o=new Gn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ai,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],m=s[8],x=s[9],g=s[10],p=s[11],y=s[12],_=s[13],v=s[14],S=s[15];if(r[0].setComponents(c-o,d-u,p-m,S-y).normalize(),r[1].setComponents(c+o,d+u,p+m,S+y).normalize(),r[2].setComponents(c+a,d+h,p+x,S+_).normalize(),r[3].setComponents(c-a,d-h,p-x,S-_).normalize(),n)r[4].setComponents(l,f,g,v).normalize(),r[5].setComponents(c-l,d-f,p-g,S-v).normalize();else if(r[4].setComponents(c-l,d-f,p-g,S-v).normalize(),t===Ai)r[5].setComponents(c+l,d+f,p+g,S+v).normalize();else if(t===ba)r[5].setComponents(l,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){ps.center.set(0,0,0);let t=Mx.distanceTo(e.center);return ps.radius=.7071067811865476+t,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(zl.x=r.normal.x>0?e.max.x:e.min.x,zl.y=r.normal.y>0?e.max.y:e.min.y,zl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(zl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var bo=class extends In{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nc=new L,ic=new L,fp=new nt,da=new Or,Vl=new Wn,Ih=new L,dp=new L,Ss=class extends Vt{constructor(e=new kt,t=new bo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)nc.fromBufferAttribute(t,r-1),ic.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=nc.distanceTo(ic);e.setAttribute("lineDistance",new ut(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vl.copy(n.boundingSphere),Vl.applyMatrix4(r),Vl.radius+=s,e.ray.intersectsSphere(Vl)===!1)return;fp.copy(r).invert(),da.copy(e.ray).applyMatrix4(fp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=u.getX(x),y=u.getX(x+1),_=Hl(this,e,da,l,p,y,x);_&&t.push(_)}if(this.isLineLoop){let x=u.getX(m-1),g=u.getX(d),p=Hl(this,e,da,l,x,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=Hl(this,e,da,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Hl(this,e,da,l,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Hl(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(nc.fromBufferAttribute(a,r),ic.fromBufferAttribute(a,s),t.distanceSqToSegment(nc,ic,Ih,dp)>n)return;Ih.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ih);if(!(c<e.near||c>e.far))return{distance:c,point:dp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var pp=new L,mp=new L,Pa=class extends Ss{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)pp.fromBufferAttribute(t,r),mp.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+pp.distanceTo(mp);e.setAttribute("lineDistance",new ut(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ia=class extends Ss{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Mo=class extends In{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gp=new nt,zh=new Or,Gl=new Wn,Wl=new L,ka=class extends Vt{constructor(e=new kt,t=new Mo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gl.copy(n.boundingSphere),Gl.applyMatrix4(r),Gl.radius+=s,e.ray.intersectsSphere(Gl)===!1)return;gp.copy(r).invert(),zh.copy(e.ray).applyMatrix4(gp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=c.getX(m);Wl.fromBufferAttribute(h,g),xp(Wl,g,l,r,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let m=f,x=d;m<x;m++)Wl.fromBufferAttribute(h,m),xp(Wl,m,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function xp(i,e,t,n,r,s,o){let a=zh.distanceSqToPoint(i);if(a<t){let l=new L;zh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var fi=class extends un{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ws=class extends un{constructor(e,t,n=Hr,r,s,o,a=bn,l=bn,c,u=fo,h=1){if(u!==fo&&u!==Io)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new go(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},La=class extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Da=class i extends kt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new L,u=new Be;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(a,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},zr=class i extends kt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],d=[],m=0,x=[],g=n/2,p=0;y(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new ut(h,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(d,2));function y(){let v=new L,S=new L,w=0,A=(t-e)/n;for(let E=0;E<=s;E++){let b=[],M=E/s,C=M*(t-e)+e;for(let F=0;F<=r;F++){let V=F/r,W=V*l+a,B=Math.sin(W),U=Math.cos(W);S.x=C*B,S.y=-M*n+g,S.z=C*U,h.push(S.x,S.y,S.z),v.set(B,A,U).normalize(),f.push(v.x,v.y,v.z),d.push(V,1-M),b.push(m++)}x.push(b)}for(let E=0;E<r;E++)for(let b=0;b<s;b++){let M=x[b][E],C=x[b+1][E],F=x[b+1][E+1],V=x[b][E+1];(e>0||b!==0)&&(u.push(M,C,V),w+=3),(t>0||b!==s-1)&&(u.push(C,F,V),w+=3)}c.addGroup(p,w,0),p+=w}function _(v){let S=m,w=new Be,A=new L,E=0,b=v===!0?e:t,M=v===!0?1:-1;for(let F=1;F<=r;F++)h.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),m++;let C=m;for(let F=0;F<=r;F++){let W=F/r*l+a,B=Math.cos(W),U=Math.sin(W);A.x=b*U,A.y=g*M,A.z=b*B,h.push(A.x,A.y,A.z),f.push(0,M,0),w.x=B*.5+.5,w.y=U*.5*M+.5,d.push(w.x,w.y),m++}for(let F=0;F<r;F++){let V=S+F,W=C+F;v===!0?u.push(W,W+1,V):u.push(W+1,W,V),E+=3}c.addGroup(p,E,v===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fa=class i extends zr{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},rc=class i extends kt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),c(n),u(),this.setAttribute("position",new ut(s,3)),this.setAttribute("normal",new ut(s.slice(),3)),this.setAttribute("uv",new ut(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new L,v=new L,S=new L;for(let w=0;w<t.length;w+=3)d(t[w+0],_),d(t[w+1],v),d(t[w+2],S),l(_,v,S,y)}function l(y,_,v,S){let w=S+1,A=[];for(let E=0;E<=w;E++){A[E]=[];let b=y.clone().lerp(v,E/w),M=_.clone().lerp(v,E/w),C=w-E;for(let F=0;F<=C;F++)F===0&&E===w?A[E][F]=b:A[E][F]=b.clone().lerp(M,F/C)}for(let E=0;E<w;E++)for(let b=0;b<2*(w-E)-1;b++){let M=Math.floor(b/2);b%2===0?(f(A[E][M+1]),f(A[E+1][M]),f(A[E][M])):(f(A[E][M+1]),f(A[E+1][M+1]),f(A[E+1][M]))}}function c(y){let _=new L;for(let v=0;v<s.length;v+=3)_.x=s[v+0],_.y=s[v+1],_.z=s[v+2],_.normalize().multiplyScalar(y),s[v+0]=_.x,s[v+1]=_.y,s[v+2]=_.z}function u(){let y=new L;for(let _=0;_<s.length;_+=3){y.x=s[_+0],y.y=s[_+1],y.z=s[_+2];let v=g(y)/2/Math.PI+.5,S=p(y)/Math.PI+.5;o.push(v,1-S)}m(),h()}function h(){for(let y=0;y<o.length;y+=6){let _=o[y+0],v=o[y+2],S=o[y+4],w=Math.max(_,v,S),A=Math.min(_,v,S);w>.9&&A<.1&&(_<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function f(y){s.push(y.x,y.y,y.z)}function d(y,_){let v=y*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function m(){let y=new L,_=new L,v=new L,S=new L,w=new Be,A=new Be,E=new Be;for(let b=0,M=0;b<s.length;b+=9,M+=6){y.set(s[b+0],s[b+1],s[b+2]),_.set(s[b+3],s[b+4],s[b+5]),v.set(s[b+6],s[b+7],s[b+8]),w.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),E.set(o[M+4],o[M+5]),S.copy(y).add(_).add(v).divideScalar(3);let C=g(S);x(w,M+0,y,C),x(A,M+2,_,C),x(E,M+4,v,C)}}function x(y,_,v,S){S<0&&y.x===1&&(o[_]=y.x-1),v.x===0&&v.z===0&&(o[_]=S/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],f=n[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Be:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,r=[],s=[],o=[],a=new L,l=new nt;for(let d=0;d<=e;d++){let m=d/e;r[d]=this.getTangentAt(m,new L)}s[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Mt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(Mt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],d*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ua=class extends di{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Be){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},sc=class extends Ua{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function df(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var ql=new L,kh=new df,Lh=new df,Dh=new df,So=class extends di{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new L){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(ql.subVectors(r[0],r[1]).add(r[0]),c=ql);let h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(ql.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=ql),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),kh.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,x,g),Lh.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,x,g),Dh.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,x,g)}else this.curveType==="catmullrom"&&(kh.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Lh.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Dh.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(kh.calc(l),Lh.calc(l),Dh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yp(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function Sx(i,e){let t=1-i;return t*t*e}function wx(i,e){return 2*(1-i)*i*e}function Tx(i,e){return i*i*e}function xa(i,e,t,n){return Sx(i,e)+wx(i,t)+Tx(i,n)}function Ax(i,e){let t=1-i;return t*t*t*e}function Ex(i,e){let t=1-i;return 3*t*t*i*e}function Cx(i,e){return 3*(1-i)*i*i*e}function Rx(i,e){return i*i*i*e}function ya(i,e,t,n,r){return Ax(i,e)+Ex(i,t)+Cx(i,n)+Rx(i,r)}var oc=class extends di{constructor(e=new Be,t=new Be,n=new Be,r=new Be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Be){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ya(e,r.x,s.x,o.x,a.x),ya(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ac=class extends di{constructor(e=new L,t=new L,n=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new L){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ya(e,r.x,s.x,o.x,a.x),ya(e,r.y,s.y,o.y,a.y),ya(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lc=class extends di{constructor(e=new Be,t=new Be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cc=class extends di{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uc=class extends di{constructor(e=new Be,t=new Be,n=new Be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Be){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(xa(e,r.x,s.x,o.x),xa(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Na=class extends di{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(xa(e,r.x,s.x,o.x),xa(e,r.y,s.y,o.y),xa(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hc=class extends di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Be){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(yp(a,l.x,c.x,u.x,h.x),yp(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Be().fromArray(r))}return this}},Px=Object.freeze({__proto__:null,ArcCurve:sc,CatmullRomCurve3:So,CubicBezierCurve:oc,CubicBezierCurve3:ac,EllipseCurve:Ua,LineCurve:lc,LineCurve3:cc,QuadraticBezierCurve:uc,QuadraticBezierCurve3:Na,SplineCurve:hc});var Oa=class i extends kt{constructor(e=[new Be(0,-.5),new Be(.5,0),new Be(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Mt(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,h=new L,f=new Be,d=new L,m=new L,x=new L,g=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let y=0;y<=t;y++){let _=n+y*u*r,v=Math.sin(_),S=Math.cos(_);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*v,h.y=e[w].y,h.z=e[w].x*S,o.push(h.x,h.y,h.z),f.x=y/t,f.y=w/(e.length-1),a.push(f.x,f.y);let A=l[3*w+0]*v,E=l[3*w+1],b=l[3*w+0]*S;c.push(A,E,b)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){let v=_+y*e.length,S=v,w=v+e.length,A=v+e.length+1,E=v+1;s.push(S,w,E),s.push(A,E,w)}this.setIndex(s),this.setAttribute("position",new ut(o,3)),this.setAttribute("uv",new ut(a,2)),this.setAttribute("normal",new ut(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},qn=class i extends rc{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},vn=class i extends kt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,d=[],m=[],x=[],g=[];for(let p=0;p<u;p++){let y=p*f-o;for(let _=0;_<c;_++){let v=_*h-s;m.push(v,-y,0),x.push(0,0,1),g.push(_/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let _=y+c*p,v=y+c*(p+1),S=y+1+c*(p+1),w=y+1+c*p;d.push(_,v,w),d.push(v,S,w)}this.setIndex(d),this.setAttribute("position",new ut(m,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ts=class i extends kt{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],u=[],h=e,f=(t-e)/r,d=new L,m=new Be;for(let x=0;x<=r;x++){for(let g=0;g<=n;g++){let p=s+g/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,u.push(m.x,m.y)}h+=f}for(let x=0;x<r;x++){let g=x*(n+1);for(let p=0;p<n;p++){let y=p+g,_=y,v=y+n+1,S=y+n+2,w=y+1;a.push(_,v,w),a.push(v,S,w)}}this.setIndex(a),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var wo=class i extends kt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new L,f=new L,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let y=[],_=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){let w=S/t;h.x=-e*Math.cos(r+w*s)*Math.sin(o+_*a),h.y=e*Math.cos(o+_*a),h.z=e*Math.sin(r+w*s)*Math.sin(o+_*a),m.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),g.push(w+v,1-_),y.push(c++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let _=u[p][y+1],v=u[p][y],S=u[p+1][y],w=u[p+1][y+1];(p!==0||o>0)&&d.push(_,v,w),(p!==n-1||l<Math.PI)&&d.push(v,S,w)}this.setIndex(d),this.setAttribute("position",new ut(m,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var To=class i extends kt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new L,h=new L,f=new L;for(let d=0;d<=n;d++)for(let m=0;m<=r;m++){let x=m/r*s,g=d/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(x),h.y=(e+t*Math.cos(g))*Math.sin(x),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(m/r),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=r;m++){let x=(r+1)*d+m-1,g=(r+1)*(d-1)+m-1,p=(r+1)*(d-1)+m,y=(r+1)*d+m;o.push(x,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ba=class i extends kt{constructor(e=new Na(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,c=new Be,u=new L,h=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new ut(h,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(d,2));function x(){for(let _=0;_<t;_++)g(_);g(s===!1?t:0),y(),p()}function g(_){u=e.getPointAt(_/t,u);let v=o.normals[_],S=o.binormals[_];for(let w=0;w<=r;w++){let A=w/r*Math.PI*2,E=Math.sin(A),b=-Math.cos(A);l.x=b*v.x+E*S.x,l.y=b*v.y+E*S.y,l.z=b*v.z+E*S.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let v=1;v<=r;v++){let S=(r+1)*(_-1)+(v-1),w=(r+1)*_+(v-1),A=(r+1)*_+v,E=(r+1)*(_-1)+v;m.push(S,w,E),m.push(w,A,E)}}function y(){for(let _=0;_<=t;_++)for(let v=0;v<=r;v++)c.x=_/t,c.y=v/r,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Px[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Zt=class extends In{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gu,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xn=class extends Zt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var za=class extends In{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gu,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vt,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fc=class extends In{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=im,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dc=class extends In{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ix(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function kx(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function vp(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)r[o++]=i[a+l]}return r}function ym(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}var pr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pc=class extends pr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gs,endingEnd:gs}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case xs:s=e,a=2*t-n;break;case va:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case xs:o=e,l=2*n-t;break;case va:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(r-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,y=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,_=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let S=0;S!==a;++S)s[S]=p*o[u+S]+y*o[c+S]+_*o[l+S]+v*o[h+S];return s}},Va=class extends pr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*h+o[l+f]*u;return s}},mc=class extends pr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Yn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xl(t,this.TimeBufferType),this.values=Xl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xl(e.times,Array),values:Xl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case vs:t=this.InterpolantFactoryMethodDiscrete;break;case _s:t=this.InterpolantFactoryMethodLinear;break;case Yl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vs;case this.InterpolantFactoryMethodLinear:return _s;case this.InterpolantFactoryMethodSmooth:return Yl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Ix(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Yl,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let m=0;m!==n;++m){let x=t[h+m];if(x!==t[f+m]||x!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=_s;var mr=class extends Yn{constructor(e,t,n){super(e,t,n)}};mr.prototype.ValueTypeName="bool";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=vs;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends Yn{constructor(e,t,n,r){super(e,t,n,r)}};Ha.prototype.ValueTypeName="color";var qi=class extends Yn{constructor(e,t,n,r){super(e,t,n,r)}};qi.prototype.ValueTypeName="number";var gc=class extends pr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)st.slerpFlat(s,0,o,c-a,o,c,l);return s}},Xi=class extends Yn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new gc(this.times,this.values,this.getValueSize(),e)}};Xi.prototype.ValueTypeName="quaternion";Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var gr=class extends Yn{constructor(e,t,n){super(e,t,n)}};gr.prototype.ValueTypeName="string";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=vs;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Yn{constructor(e,t,n,r){super(e,t,n,r)}};Yi.prototype.ValueTypeName="vector";var As=class{constructor(e="",t=-1,n=[],r=mu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Ei(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Dx(n[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(Yn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let u=kx(l);l=vp(l,1,u),c=vp(c,1,u),!r&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new qi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(s);if(u&&u.length>1){let h=u[1],f=r[h];f||(r[h]=f=[]),f.push(c)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,m,x){if(d.length!==0){let g=[],p=[];ym(d,g,p,m),g.length!==0&&x.push(new h(f,g,p))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let y=0;y!==f[m].morphTargets.length;++y){let _=f[m];g.push(_.time),p.push(_.morphTarget===x?1:0)}r.push(new qi(".morphTargetInfluence["+x+"]",g,p))}l=d.length*o}else{let d=".bones["+t[h].name+"]";n(Yi,d+".position",f,"pos",r),n(Xi,d+".quaternion",f,"rot",r),n(Yi,d+".scale",f,"scl",r)}}return r.length===0?null:new this(s,l,r,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Lx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return qi;case"vector":case"vector2":case"vector3":case"vector4":return Yi;case"color":return Ha;case"quaternion":return Xi;case"bool":case"boolean":return mr;case"string":return gr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Dx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Lx(i.type);if(i.times===void 0){let t=[],n=[];ym(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Hi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},xc=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],m=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},vm=new xc,$i=class{constructor(e){this.manager=e!==void 0?e:vm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};$i.DEFAULT_MATERIAL_NAME="__DEFAULT";var cr={},Vh=class extends Error{constructor(e,t){super(e),this.response=t}},Ao=class extends $i{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Hi.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(cr[e]!==void 0){cr[e].push({onLoad:t,onProgress:n,onError:r});return}cr[e]=[],cr[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=cr[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){y();function y(){h.read().then(({done:_,value:v})=>{if(_)p.close();else{x+=v.byteLength;let S=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let w=0,A=u.length;w<A;w++){let E=u[w];E.onProgress&&E.onProgress(S)}p.enqueue(v),y()}},_=>{p.error(_)})}}});return new Response(g)}else throw new Vh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{Hi.add(`file:${e}`,c);let u=cr[e];delete cr[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=cr[e];if(u===void 0)throw this.manager.itemError(e),c;delete cr[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var uo=new WeakMap,yc=class extends $i{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Hi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let h=uo.get(o);h===void 0&&(h=[],uo.set(o,h)),h.push({onLoad:t,onError:r})}return o}let a=po("img");function l(){u(),t&&t(this);let h=uo.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}uo.delete(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),Hi.remove(`image:${e}`);let f=uo.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(h)}uo.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Hi.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var dn=class extends $i{constructor(e){super(e)}load(e,t,n,r){let s=new un,o=new yc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Es=class extends Vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ga=class extends Es{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Fh=new nt,_p=new L,bp=new L,Wa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;_p.setFromMatrixPosition(e.matrixWorld),t.position.copy(_p),bp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bp),t.updateMatrixWorld(),Fh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Hh=class extends Wa{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=bs*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},qa=class extends Es{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Hh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Mp=new nt,pa=new L,Uh=new L,Gh=class extends Wa{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Be(4,2),this._viewportCount=6,this._viewports=[new Ft(2,1,1,1),new Ft(0,1,1,1),new Ft(3,1,1,1),new Ft(1,1,1,1),new Ft(3,0,1,1),new Ft(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),pa.setFromMatrixPosition(e.matrixWorld),n.position.copy(pa),Uh.copy(n.position),Uh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Uh),n.updateMatrixWorld(),r.makeTranslation(-pa.x,-pa.y,-pa.z),Mp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mp,n.coordinateSystem,n.reversedDepth)}},Pi=class extends Es{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Gh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},xr=class extends Ta{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wh=class extends Wa{constructor(){super(new xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vr=class extends Es{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new Wh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var yr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Nh=new WeakMap,Xa=class extends $i{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Hi.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{if(Nh.has(o)===!0)r&&r(Nh.get(o)),s.manager.itemError(e),s.manager.itemEnd(e);else return t&&t(c),s.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Hi.add(`image-bitmap:${e}`,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),Nh.set(l,c),Hi.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Hi.add(`image-bitmap:${e}`,l),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var vc=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var _c=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,s,o;switch(t){case"quaternion":r=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":r=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:r=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,s=e*r+r,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==r;++a)n[s+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,s,0,a,r)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let l=t*this._origIndex;this._mixBufferRegion(n,r,l,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let s=n,o=r;s!==o;++s)t[s]=t[r+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,s){if(r>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,r){st.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,s){let o=this._workIndex*s;st.multiplyQuaternionsFlat(e,o,e,t,e,n),st.slerpFlat(e,t,e,t,e,o,r)}_lerp(e,t,n,r,s){let o=1-r;for(let a=0;a!==s;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*r}}_lerpAdditive(e,t,n,r,s){for(let o=0;o!==s;++o){let a=t+o;e[a]=e[a]+e[n+o]*r}}},pf="\\[\\]\\.:\\/",Fx=new RegExp("["+pf+"]","g"),mf="[^"+pf+"]",Ux="[^"+pf.replace("\\.","")+"]",Nx=/((?:WC+[\/:])*)/.source.replace("WC",mf),Ox=/(WCOD+)?/.source.replace("WCOD",Ux),Bx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mf),zx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mf),Vx=new RegExp("^"+Nx+Ox+Bx+zx+"$"),Hx=["material","materials","bones","map"],qh=class{constructor(e,t,n){let r=n||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fx,"")}static parseTrackName(e){let t=Vx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Hx.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=qh;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bc=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let s=t.tracks,o=s.length,a=new Array(o),l={endingStart:gs,endingEnd:gs};for(let c=0;c!==o;++c){let u=s[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=em,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let r=this._clip.duration,s=e._clip.duration,o=s/r,a=r/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,s=r.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=r._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=s,l[1]=s+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let l=(e-s)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case nm:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case mu:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(r,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,s=this._loopCount,o=n===tm;if(e===0)return s===-1?r:o&&(s&1)===1?t-r:r;if(n===ja){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),r>=t||r<0){let a=Math.floor(r/t);r-=t*a,s+=Math.abs(a);let l=this.repetitions-s;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=r;if(o&&(s&1)===1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings;n?(r.endingStart=xs,r.endingEnd=xs):(e?r.endingStart=this.zeroSlopeAtStart?xs:gs:r.endingStart=va,t?r.endingEnd=this.zeroSlopeAtEnd?xs:gs:r.endingEnd=va)}_scheduleFading(e,t,n){let r=this._mixer,s=r.time,o=this._weightInterpolant;o===null&&(o=r._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=s,l[0]=t,a[1]=s+e,l[1]=n,this}},Gx=new Float32Array(1),Eo=class extends Wi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,s=r.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==s;++h){let f=r[h],d=f.name,m=u[d];if(m!==void 0)++m.referenceCount,o[h]=m;else{if(m=o[h],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,d));continue}let x=t&&t._propertyBindings[h].binding.parsedPath;m=new _c(Wt.create(n,d,x),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,d),o[h]=m}a[h].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,r=e._clip.uuid,s=this._actionsByClip[r];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,r,n)}let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,s=this._actionsByClip,o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=r.length,r.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,o=this._actionsByClip,a=o[s],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],l.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,s=this._bindings,o=r[t];o===void 0&&(o={},r[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[r],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[r]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Va(new Float32Array(2),new Float32Array(2),1,Gx),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,s=t[r];e.__cacheIndex=r,t[r]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let r=t||this._root,s=r.uuid,o=typeof e=="string"?As.findByName(r,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=mu),l!==void 0){let h=l.actionByRoot[s];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new bc(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,s),u}existingAction(e,t){let n=t||this._root,r=n.uuid,s=typeof e=="string"?As.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(r,e,s,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,s=r[n];if(s!==void 0){let o=s.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete r[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let r=this._bindingsByRootAndName,s=r[t];if(s!==void 0)for(let o in s){let a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Sp=new nt,Cs=class{constructor(e,t,n=0,r=1/0){this.ray=new Or(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new xo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Sp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sp),this}intersectObject(e,t=!0,n=[]){return Xh(e,this,n,t),n.sort(wp),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Xh(e[r],this,n,t);return n.sort(wp),n}};function wp(i,e){return i.distance-e.distance}function Xh(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)Xh(s[o],e,t,!0)}}function gf(i,e,t,n){let r=Wx(n);switch(t){case rf:return i*e;case Nc:return i*e/r.components*r.byteLength;case Oc:return i*e/r.components*r.byteLength;case of:return i*e*2/r.components*r.byteLength;case Bc:return i*e*2/r.components*r.byteLength;case sf:return i*e*3/r.components*r.byteLength;case jt:return i*e*4/r.components*r.byteLength;case zc:return i*e*4/r.components*r.byteLength;case $a:case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qa:case Za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hc:case Wc:return Math.max(i,16)*Math.max(e,8)/4;case Vc:case Gc:return Math.max(i,8)*Math.max(e,8)/2;case qc:case Xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Qc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case jc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case eu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case tu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case nu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case iu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ru:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case su:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ou:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case au:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case lu:case cu:case uu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case hu:case fu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case du:case pu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wx(i){switch(i){case ei:case Jh:return{byteLength:1,components:1};case Ro:case ef:case Gr:return{byteLength:2,components:1};case Fc:case Uc:return{byteLength:2,components:4};case Hr:case Dc:case en:return{byteLength:4,components:1};case tf:case nf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Gm(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Xx(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){let m=h[f],x=h[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){let x=h[d];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Yx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$x=`#ifdef USE_ALPHAHASH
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
#endif`,Kx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jx=`#ifdef USE_AOMAP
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
#endif`,e1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,t1=`#ifdef USE_BATCHING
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
#endif`,n1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,i1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,o1=`#ifdef USE_IRIDESCENCE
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
#endif`,a1=`#ifdef USE_BUMPMAP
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
#endif`,l1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,f1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,d1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,p1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,m1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,g1=`#define PI 3.141592653589793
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
} // validated`,x1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,y1=`vec3 transformedNormal = objectNormal;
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
#endif`,v1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,S1="gl_FragColor = linearToOutputTexel( gl_FragColor );",w1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T1=`#ifdef USE_ENVMAP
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
#endif`,A1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,E1=`#ifdef USE_ENVMAP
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
#endif`,C1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,R1=`#ifdef USE_ENVMAP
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
#endif`,P1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,k1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,D1=`#ifdef USE_GRADIENTMAP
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
}`,F1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,N1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,O1=`uniform bool receiveShadow;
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
#endif`,B1=`#ifdef USE_ENVMAP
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
#endif`,z1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,V1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,H1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,W1=`PhysicalMaterial material;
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
#endif`,q1=`struct PhysicalMaterial {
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
}`,X1=`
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
#endif`,Y1=`#if defined( RE_IndirectDiffuse )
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
#endif`,$1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ey=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ty=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ny=`#if defined( USE_POINTS_UV )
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
#endif`,iy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ry=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,oy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ay=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ly=`#ifdef USE_MORPHTARGETS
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
#endif`,cy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,py=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,my=`#ifdef USE_NORMALMAP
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
#endif`,gy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_y=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,by=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,My=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ty=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ay=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ey=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ry=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Py=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Iy=`float getShadowMask() {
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
}`,ky=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ly=`#ifdef USE_SKINNING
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
#endif`,Dy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fy=`#ifdef USE_SKINNING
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
#endif`,Uy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ny=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Oy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,By=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zy=`#ifdef USE_TRANSMISSION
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
#endif`,Vy=`#ifdef USE_TRANSMISSION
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
#endif`,Hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yy=`uniform sampler2D t2D;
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
}`,$y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ky=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jy=`#include <common>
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
}`,Jy=`#if DEPTH_PACKING == 3200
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
}`,ev=`#define DISTANCE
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
}`,tv=`#define DISTANCE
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rv=`uniform float scale;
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
}`,sv=`uniform vec3 diffuse;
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
}`,ov=`#include <common>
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
}`,av=`uniform vec3 diffuse;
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
}`,lv=`#define LAMBERT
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
}`,cv=`#define LAMBERT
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
}`,uv=`#define MATCAP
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
}`,hv=`#define MATCAP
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
}`,fv=`#define NORMAL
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
}`,dv=`#define NORMAL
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
}`,pv=`#define PHONG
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
}`,mv=`#define PHONG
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
}`,gv=`#define STANDARD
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
}`,xv=`#define STANDARD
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
}`,yv=`#define TOON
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
}`,vv=`#define TOON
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
}`,_v=`uniform float size;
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
}`,bv=`uniform vec3 diffuse;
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
}`,Mv=`#include <common>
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
}`,Sv=`uniform vec3 color;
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
}`,wv=`uniform float rotation;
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
}`,Tv=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:Yx,alphahash_pars_fragment:$x,alphamap_fragment:Kx,alphamap_pars_fragment:Qx,alphatest_fragment:Zx,alphatest_pars_fragment:jx,aomap_fragment:Jx,aomap_pars_fragment:e1,batching_pars_vertex:t1,batching_vertex:n1,begin_vertex:i1,beginnormal_vertex:r1,bsdfs:s1,iridescence_fragment:o1,bumpmap_pars_fragment:a1,clipping_planes_fragment:l1,clipping_planes_pars_fragment:c1,clipping_planes_pars_vertex:u1,clipping_planes_vertex:h1,color_fragment:f1,color_pars_fragment:d1,color_pars_vertex:p1,color_vertex:m1,common:g1,cube_uv_reflection_fragment:x1,defaultnormal_vertex:y1,displacementmap_pars_vertex:v1,displacementmap_vertex:_1,emissivemap_fragment:b1,emissivemap_pars_fragment:M1,colorspace_fragment:S1,colorspace_pars_fragment:w1,envmap_fragment:T1,envmap_common_pars_fragment:A1,envmap_pars_fragment:E1,envmap_pars_vertex:C1,envmap_physical_pars_fragment:B1,envmap_vertex:R1,fog_vertex:P1,fog_pars_vertex:I1,fog_fragment:k1,fog_pars_fragment:L1,gradientmap_pars_fragment:D1,lightmap_pars_fragment:F1,lights_lambert_fragment:U1,lights_lambert_pars_fragment:N1,lights_pars_begin:O1,lights_toon_fragment:z1,lights_toon_pars_fragment:V1,lights_phong_fragment:H1,lights_phong_pars_fragment:G1,lights_physical_fragment:W1,lights_physical_pars_fragment:q1,lights_fragment_begin:X1,lights_fragment_maps:Y1,lights_fragment_end:$1,logdepthbuf_fragment:K1,logdepthbuf_pars_fragment:Q1,logdepthbuf_pars_vertex:Z1,logdepthbuf_vertex:j1,map_fragment:J1,map_pars_fragment:ey,map_particle_fragment:ty,map_particle_pars_fragment:ny,metalnessmap_fragment:iy,metalnessmap_pars_fragment:ry,morphinstance_vertex:sy,morphcolor_vertex:oy,morphnormal_vertex:ay,morphtarget_pars_vertex:ly,morphtarget_vertex:cy,normal_fragment_begin:uy,normal_fragment_maps:hy,normal_pars_fragment:fy,normal_pars_vertex:dy,normal_vertex:py,normalmap_pars_fragment:my,clearcoat_normal_fragment_begin:gy,clearcoat_normal_fragment_maps:xy,clearcoat_pars_fragment:yy,iridescence_pars_fragment:vy,opaque_fragment:_y,packing:by,premultiplied_alpha_fragment:My,project_vertex:Sy,dithering_fragment:wy,dithering_pars_fragment:Ty,roughnessmap_fragment:Ay,roughnessmap_pars_fragment:Ey,shadowmap_pars_fragment:Cy,shadowmap_pars_vertex:Ry,shadowmap_vertex:Py,shadowmask_pars_fragment:Iy,skinbase_vertex:ky,skinning_pars_vertex:Ly,skinning_vertex:Dy,skinnormal_vertex:Fy,specularmap_fragment:Uy,specularmap_pars_fragment:Ny,tonemapping_fragment:Oy,tonemapping_pars_fragment:By,transmission_fragment:zy,transmission_pars_fragment:Vy,uv_pars_fragment:Hy,uv_pars_vertex:Gy,uv_vertex:Wy,worldpos_vertex:qy,background_vert:Xy,background_frag:Yy,backgroundCube_vert:$y,backgroundCube_frag:Ky,cube_vert:Qy,cube_frag:Zy,depth_vert:jy,depth_frag:Jy,distanceRGBA_vert:ev,distanceRGBA_frag:tv,equirect_vert:nv,equirect_frag:iv,linedashed_vert:rv,linedashed_frag:sv,meshbasic_vert:ov,meshbasic_frag:av,meshlambert_vert:lv,meshlambert_frag:cv,meshmatcap_vert:uv,meshmatcap_frag:hv,meshnormal_vert:fv,meshnormal_frag:dv,meshphong_vert:pv,meshphong_frag:mv,meshphysical_vert:gv,meshphysical_frag:xv,meshtoon_vert:yv,meshtoon_frag:vv,points_vert:_v,points_frag:bv,shadow_vert:Mv,shadow_frag:Sv,sprite_vert:wv,sprite_frag:Tv},Ge={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},Qi={basic:{uniforms:kn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:kn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new ot(0)}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:kn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:kn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:kn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new ot(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:kn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:kn([Ge.points,Ge.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:kn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:kn([Ge.common,Ge.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:kn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:kn([Ge.sprite,Ge.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distanceRGBA:{uniforms:kn([Ge.common,Ge.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distanceRGBA_vert,fragmentShader:St.distanceRGBA_frag},shadow:{uniforms:kn([Ge.lights,Ge.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};Qi.physical={uniforms:kn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var xu={r:0,b:0,g:0},Ls=new vt,Av=new nt;function Ev(i,e,t,n,r,s,o){let a=new ot(0),l=s===!0?0:1,c,u,h=null,f=0,d=null;function m(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function x(_){let v=!1,S=m(_);S===null?p(a,l):S&&S.isColor&&(p(S,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,v){let S=m(v);S&&(S.isCubeTexture||S.mapping===Ya)?(u===void 0&&(u=new dt(new nn(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:ks(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Ls.copy(v.backgroundRotation),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Av.makeRotationFromEuler(Ls)),u.material.toneMapped=It.getTransfer(S.colorSpace)!==zt,(h!==S||f!==S.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=S,f=S.version,d=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new dt(new vn(2,2),new fn({name:"BackgroundMaterial",uniforms:ks(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=It.getTransfer(S.colorSpace)!==zt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||f!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,f=S.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,v){_.getRGB(xu,ff(i)),n.buffers.color.setClear(xu.r,xu.g,xu.b,v,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:x,addToRenderList:g,dispose:y}}function Cv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(M,C,F,V,W){let B=!1,U=h(V,F,C);s!==U&&(s=U,c(s.object)),B=d(M,V,F,W),B&&m(M,V,F,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(M,C,F,V),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,C,F){let V=F.wireframe===!0,W=n[M.id];W===void 0&&(W={},n[M.id]=W);let B=W[C.id];B===void 0&&(B={},W[C.id]=B);let U=B[V];return U===void 0&&(U=f(l()),B[V]=U),U}function f(M){let C=[],F=[],V=[];for(let W=0;W<t;W++)C[W]=0,F[W]=0,V[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:F,attributeDivisors:V,object:M,attributes:{},index:null}}function d(M,C,F,V){let W=s.attributes,B=C.attributes,U=0,H=F.getAttributes();for(let O in H)if(H[O].location>=0){let re=W[O],me=B[O];if(me===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(me=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(me=M.instanceColor)),re===void 0||re.attribute!==me||me&&re.data!==me.data)return!0;U++}return s.attributesNum!==U||s.index!==V}function m(M,C,F,V){let W={},B=C.attributes,U=0,H=F.getAttributes();for(let O in H)if(H[O].location>=0){let re=B[O];re===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(re=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(re=M.instanceColor));let me={};me.attribute=re,re&&re.data&&(me.data=re.data),W[O]=me,U++}s.attributes=W,s.attributesNum=U,s.index=V}function x(){let M=s.newAttributes;for(let C=0,F=M.length;C<F;C++)M[C]=0}function g(M){p(M,0)}function p(M,C){let F=s.newAttributes,V=s.enabledAttributes,W=s.attributeDivisors;F[M]=1,V[M]===0&&(i.enableVertexAttribArray(M),V[M]=1),W[M]!==C&&(i.vertexAttribDivisor(M,C),W[M]=C)}function y(){let M=s.newAttributes,C=s.enabledAttributes;for(let F=0,V=C.length;F<V;F++)C[F]!==M[F]&&(i.disableVertexAttribArray(F),C[F]=0)}function _(M,C,F,V,W,B,U){U===!0?i.vertexAttribIPointer(M,C,F,W,B):i.vertexAttribPointer(M,C,F,V,W,B)}function v(M,C,F,V){x();let W=V.attributes,B=F.getAttributes(),U=C.defaultAttributeValues;for(let H in B){let O=B[H];if(O.location>=0){let ne=W[H];if(ne===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(ne=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(ne=M.instanceColor)),ne!==void 0){let re=ne.normalized,me=ne.itemSize,Q=e.get(ne);if(Q===void 0)continue;let Le=Q.buffer,Se=Q.type,pe=Q.bytesPerElement,$=Se===i.INT||Se===i.UNSIGNED_INT||ne.gpuType===Dc;if(ne.isInterleavedBufferAttribute){let Y=ne.data,he=Y.stride,be=ne.offset;if(Y.isInstancedInterleavedBuffer){for(let Me=0;Me<O.locationSize;Me++)p(O.location+Me,Y.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Me=0;Me<O.locationSize;Me++)g(O.location+Me);i.bindBuffer(i.ARRAY_BUFFER,Le);for(let Me=0;Me<O.locationSize;Me++)_(O.location+Me,me/O.locationSize,Se,re,he*pe,(be+me/O.locationSize*Me)*pe,$)}else{if(ne.isInstancedBufferAttribute){for(let Y=0;Y<O.locationSize;Y++)p(O.location+Y,ne.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Y=0;Y<O.locationSize;Y++)g(O.location+Y);i.bindBuffer(i.ARRAY_BUFFER,Le);for(let Y=0;Y<O.locationSize;Y++)_(O.location+Y,me/O.locationSize,Se,re,me*pe,me/O.locationSize*Y*pe,$)}}else if(U!==void 0){let re=U[H];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(O.location,re);break;case 3:i.vertexAttrib3fv(O.location,re);break;case 4:i.vertexAttrib4fv(O.location,re);break;default:i.vertexAttrib1fv(O.location,re)}}}}y()}function S(){E();for(let M in n){let C=n[M];for(let F in C){let V=C[F];for(let W in V)u(V[W].object),delete V[W];delete C[F]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let F in C){let V=C[F];for(let W in V)u(V[W].object),delete V[W];delete C[F]}delete n[M.id]}function A(M){for(let C in n){let F=n[C];if(F[M.id]===void 0)continue;let V=F[M.id];for(let W in V)u(V[W].object),delete V[W];delete F[M.id]}}function E(){b(),o=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function Rv(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];t.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x]*f[x];t.update(m,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Pv(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==jt&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let E=A===Gr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==ei&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==en&&!E)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=m>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:S,maxSamples:w}}function Iv(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Gn,a=new yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||r;return r=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let m=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!r||m===null||m.length===0||s&&!g)s?u(null):c();else{let y=s?0:n,_=y*4,v=p.clippingState||null;l.value=v,v=u(m,f,_,d);for(let S=0;S!==_;++S)v[S]=t[S];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,m){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,v=d;_!==x;++_,v+=4)o.copy(h[_]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function kv(i){let e=new WeakMap;function t(o,a){return a===$n?o.mapping=Rs:a===kc&&(o.mapping=Ps),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===$n||a===kc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new tc(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Do=4,_m=[.125,.215,.35,.446,.526,.582],Us=20,xf=new xr,bm=new ot,yf=null,vf=0,_f=0,bf=!1,Fs=(1+Math.sqrt(5))/2,Lo=1/Fs,Mm=[new L(-Fs,Lo,0),new L(Fs,Lo,0),new L(-Lo,0,Fs),new L(Lo,0,Fs),new L(0,Fs,-Lo),new L(0,Fs,Lo),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Lv=new L,_u=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=Lv}=s;yf=this._renderer.getRenderTarget(),vf=this._renderer.getActiveCubeFace(),_f=this._renderer.getActiveMipmapLevel(),bf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(yf,vf,_f),this._renderer.xr.enabled=bf,e.scissorTest=!1,yu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Rs||e.mapping===Ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yf=this._renderer.getRenderTarget(),vf=this._renderer.getActiveCubeFace(),_f=this._renderer.getActiveMipmapLevel(),bf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:Gr,format:jt,colorSpace:Mn,depthBuffer:!1},r=Sm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sm(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dv(s)),this._blurMaterial=Fv(s,e,t)}return r}_compileMaterial(e){let t=new dt(this._lodPlanes[0],e);this._renderer.compile(t,xf)}_sceneToCubeUV(e,t,n,r,s){let l=new $t(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(bm),h.toneMapping=br,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let x=new Kt({name:"PMREM.Background",side:Bn,depthWrite:!1,depthTest:!1}),g=new dt(new nn,x),p=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,p=!0):(x.color.copy(bm),p=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[_],s.y,s.z)):v===1?(l.up.set(0,0,c[_]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[_],s.z)):(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[_]));let S=this._cubeSize;yu(r,v*S,_>2?S:0,S,S),h.setRenderTarget(r),p&&h.render(g,l),h.render(e,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Rs||e.mapping===Ps;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wm());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new dt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;yu(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,xf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Mm[(r-s-1)%Mm.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new dt(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Us-1),x=s/m,g=isFinite(s)?1+Math.floor(u*x):Us;g>Us&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Us}`);let p=[],y=0;for(let A=0;A<Us;++A){let E=A/x,b=Math.exp(-E*E/2);p.push(b),A===0?y+=b:A<g&&(y+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-n;let v=this._sizeLods[r],S=3*v*(r>_-Do?r-_+Do:0),w=4*(this._cubeSize-v);yu(t,S,w,3*v,2*v),l.setRenderTarget(t),l.render(h,xf)}};function Dv(i){let e=[],t=[],n=[],r=i,s=i-Do+1+_m.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-Do?l=_m[o-i+Do-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,x=3,g=2,p=1,y=new Float32Array(x*m*d),_=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let w=0;w<d;w++){let A=w%3*2/3-1,E=w>2?0:-1,b=[A,E,0,A+2/3,E,0,A+2/3,E+1,0,A,E,0,A+2/3,E+1,0,A,E+1,0];y.set(b,x*m*w),_.set(f,g*m*w);let M=[w,w,w,w,w,w];v.set(M,p*m*w)}let S=new kt;S.setAttribute("position",new Lt(y,x)),S.setAttribute("uv",new Lt(_,g)),S.setAttribute("faceIndex",new Lt(v,p)),e.push(S),r>Do&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Sm(i,e,t){let n=new ui(i,e,t);return n.texture.mapping=Ya,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yu(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Fv(i,e,t){let n=new Float32Array(Us),r=new L(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:Us,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:If(),fragmentShader:`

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
		`,blending:vr,depthTest:!1,depthWrite:!1})}function wm(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:If(),fragmentShader:`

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
		`,blending:vr,depthTest:!1,depthWrite:!1})}function Tm(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:If(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vr,depthTest:!1,depthWrite:!1})}function If(){return`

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
	`}function Uv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===$n||l===kc,u=l===Rs||l===Ps;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new _u(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new _u(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Nv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&mo("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Ov(i,e,t,n){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,m=h.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let _=0,v=y.length;_<v;_+=3){let S=y[_+0],w=y[_+1],A=y[_+2];f.push(S,w,w,A,A,S)}}else if(m!==void 0){let y=m.array;x=m.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let S=_+0,w=_+1,A=_+2;f.push(S,w,w,A,A,S)}}else return;let g=new(hf(f)?wa:Sa)(f,1);g.version=x;let p=s.get(h);p&&e.remove(p),s.set(h,g)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Bv(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,s,f*o,m),t.update(d,n,m))}function u(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function h(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,x,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*x[y];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function zv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Vv(i,e,t){let n=new WeakMap,r=new Ft;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*S*4*h),A=new Ma(w,v,S,h);A.type=en,A.needsUpdate=!0;let E=_*4;for(let M=0;M<h;M++){let C=g[M],F=p[M],V=y[M],W=v*S*4*M;for(let B=0;B<C.count;B++){let U=B*E;d===!0&&(r.fromBufferAttribute(C,B),w[W+U+0]=r.x,w[W+U+1]=r.y,w[W+U+2]=r.z,w[W+U+3]=0),m===!0&&(r.fromBufferAttribute(F,B),w[W+U+4]=r.x,w[W+U+5]=r.y,w[W+U+6]=r.z,w[W+U+7]=0),x===!0&&(r.fromBufferAttribute(V,B),w[W+U+8]=r.x,w[W+U+9]=r.y,w[W+U+10]=r.z,w[W+U+11]=V.itemSize===4?r.w:1)}}f={count:h,texture:A,size:new Be(v,S)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Hv(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Wm=new un,Am=new ws(1,1),qm=new Ma,Xm=new Jl,Ym=new Aa,Em=[],Cm=[],Rm=new Float32Array(16),Pm=new Float32Array(9),Im=new Float32Array(4);function Uo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Em[r];if(s===void 0&&(s=new Float32Array(r),Em[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function pn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Mu(i,e){let t=Cm[e];t===void 0&&(t=new Int32Array(e),Cm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Gv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2fv(this.addr,e),mn(t,e)}}function qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;i.uniform3fv(this.addr,e),mn(t,e)}}function Xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4fv(this.addr,e),mn(t,e)}}function Yv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Im.set(n),i.uniformMatrix2fv(this.addr,!1,Im),mn(t,n)}}function $v(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Pm.set(n),i.uniformMatrix3fv(this.addr,!1,Pm),mn(t,n)}}function Kv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Rm.set(n),i.uniformMatrix4fv(this.addr,!1,Rm),mn(t,n)}}function Qv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2iv(this.addr,e),mn(t,e)}}function jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3iv(this.addr,e),mn(t,e)}}function Jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4iv(this.addr,e),mn(t,e)}}function e_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function t_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2uiv(this.addr,e),mn(t,e)}}function n_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3uiv(this.addr,e),mn(t,e)}}function i_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4uiv(this.addr,e),mn(t,e)}}function r_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Am.compareFunction=lf,s=Am):s=Wm,t.setTexture2D(e||s,r)}function s_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Xm,r)}function o_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Ym,r)}function a_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||qm,r)}function l_(i){switch(i){case 5126:return Gv;case 35664:return Wv;case 35665:return qv;case 35666:return Xv;case 35674:return Yv;case 35675:return $v;case 35676:return Kv;case 5124:case 35670:return Qv;case 35667:case 35671:return Zv;case 35668:case 35672:return jv;case 35669:case 35673:return Jv;case 5125:return e_;case 36294:return t_;case 36295:return n_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return r_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return o_;case 36289:case 36303:case 36311:case 36292:return a_}}function c_(i,e){i.uniform1fv(this.addr,e)}function u_(i,e){let t=Uo(e,this.size,2);i.uniform2fv(this.addr,t)}function h_(i,e){let t=Uo(e,this.size,3);i.uniform3fv(this.addr,t)}function f_(i,e){let t=Uo(e,this.size,4);i.uniform4fv(this.addr,t)}function d_(i,e){let t=Uo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function p_(i,e){let t=Uo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function m_(i,e){let t=Uo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function g_(i,e){i.uniform1iv(this.addr,e)}function x_(i,e){i.uniform2iv(this.addr,e)}function y_(i,e){i.uniform3iv(this.addr,e)}function v_(i,e){i.uniform4iv(this.addr,e)}function __(i,e){i.uniform1uiv(this.addr,e)}function b_(i,e){i.uniform2uiv(this.addr,e)}function M_(i,e){i.uniform3uiv(this.addr,e)}function S_(i,e){i.uniform4uiv(this.addr,e)}function w_(i,e,t){let n=this.cache,r=e.length,s=Mu(t,r);pn(n,s)||(i.uniform1iv(this.addr,s),mn(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Wm,s[o])}function T_(i,e,t){let n=this.cache,r=e.length,s=Mu(t,r);pn(n,s)||(i.uniform1iv(this.addr,s),mn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Xm,s[o])}function A_(i,e,t){let n=this.cache,r=e.length,s=Mu(t,r);pn(n,s)||(i.uniform1iv(this.addr,s),mn(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Ym,s[o])}function E_(i,e,t){let n=this.cache,r=e.length,s=Mu(t,r);pn(n,s)||(i.uniform1iv(this.addr,s),mn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||qm,s[o])}function C_(i){switch(i){case 5126:return c_;case 35664:return u_;case 35665:return h_;case 35666:return f_;case 35674:return d_;case 35675:return p_;case 35676:return m_;case 5124:case 35670:return g_;case 35667:case 35671:return x_;case 35668:case 35672:return y_;case 35669:case 35673:return v_;case 5125:return __;case 36294:return b_;case 36295:return M_;case 36296:return S_;case 35678:case 36198:case 36298:case 36306:case 35682:return w_;case 35679:case 36299:case 36307:return T_;case 35680:case 36300:case 36308:case 36293:return A_;case 36289:case 36303:case 36311:case 36292:return E_}}var Sf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=l_(t.type)}},wf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=C_(t.type)}},Tf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Mf=/(\w+)(\])?(\[|\.)?/g;function km(i,e){i.seq.push(e),i.map[e.id]=e}function R_(i,e,t){let n=i.name,r=n.length;for(Mf.lastIndex=0;;){let s=Mf.exec(n),o=Mf.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){km(t,c===void 0?new Sf(a,i,e):new wf(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Tf(a),km(t,h)),t=h}}}var Fo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);R_(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Lm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var P_=37297,I_=0;function k_(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Dm=new yt;function L_(i){It._getMatrix(Dm,It.workingColorSpace,i);let e=`mat3( ${Dm.elements.map(t=>t.toFixed(4))} )`;switch(It.getTransfer(i)){case _a:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Fm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+k_(i.getShaderSource(e),a)}else return s}function D_(i,e){let t=L_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function F_(i,e){let t;switch(e){case Yp:t="Linear";break;case $p:t="Reinhard";break;case Kp:t="Cineon";break;case Ic:t="ACESFilmic";break;case Zp:t="AgX";break;case jp:t="Neutral";break;case Qp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vu=new L;function U_(){It.getLuminanceCoefficients(vu);let i=vu.x.toFixed(4),e=vu.y.toFixed(4),t=vu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(el).join(`
`)}function O_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function B_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function el(i){return i!==""}function Um(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Nm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var z_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Af(i){return i.replace(z_,H_)}var V_=new Map;function H_(i,e){let t=St[e];if(t===void 0){let n=V_.get(e);if(n!==void 0)t=St[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Af(t)}var G_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Om(i){return i.replace(G_,W_)}function W_(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Bm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function q_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===$h?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Mc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ki&&(e="SHADOWMAP_TYPE_VSM"),e}function X_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Rs:case Ps:e="ENVMAP_TYPE_CUBE";break;case Ya:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Y_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ps&&(e="ENVMAP_MODE_REFRACTION"),e}function $_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Pc:e="ENVMAP_BLENDING_MULTIPLY";break;case qp:e="ENVMAP_BLENDING_MIX";break;case Xp:e="ENVMAP_BLENDING_ADD";break}return e}function K_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Q_(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=q_(t),c=X_(t),u=Y_(t),h=$_(t),f=K_(t),d=N_(t),m=O_(s),x=r.createProgram(),g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(el).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(el).join(`
`),p.length>0&&(p+=`
`)):(g=[Bm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(el).join(`
`),p=[Bm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==br?"#define TONE_MAPPING":"",t.toneMapping!==br?St.tonemapping_pars_fragment:"",t.toneMapping!==br?F_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,D_("linearToOutputTexel",t.outputColorSpace),U_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(el).join(`
`)),o=Af(o),o=Um(o,t),o=Nm(o,t),a=Af(a),a=Um(a,t),a=Nm(a,t),o=Om(o),a=Om(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===cf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=y+g+o,v=y+p+a,S=Lm(r,r.VERTEX_SHADER,_),w=Lm(r,r.FRAGMENT_SHADER,v);r.attachShader(x,S),r.attachShader(x,w),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function A(C){if(i.debug.checkShaderErrors){let F=r.getProgramInfoLog(x)||"",V=r.getShaderInfoLog(S)||"",W=r.getShaderInfoLog(w)||"",B=F.trim(),U=V.trim(),H=W.trim(),O=!0,ne=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,S,w);else{let re=Fm(r,S,"vertex"),me=Fm(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+re+`
`+me)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(U===""||H==="")&&(ne=!1);ne&&(C.diagnostics={runnable:O,programLog:B,vertexShader:{log:U,prefix:g},fragmentShader:{log:H,prefix:p}})}r.deleteShader(S),r.deleteShader(w),E=new Fo(r,x),b=B_(r,x)}let E;this.getUniforms=function(){return E===void 0&&A(this),E};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(x,P_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=I_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=w,this}var Z_=0,Ef=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Cf(e),t.set(e,n)),n}},Cf=class{constructor(e){this.id=Z_++,this.code=e,this.usedTimes=0}};function j_(i,e,t,n,r,s,o){let a=new xo,l=new Ef,c=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,C,F,V){let W=F.fog,B=V.geometry,U=b.isMeshStandardMaterial?F.environment:null,H=(b.isMeshStandardMaterial?t:e).get(b.envMap||U),O=H&&H.mapping===Ya?H.image.height:null,ne=m[b.type];b.precision!==null&&(d=r.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let re=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,me=re!==void 0?re.length:0,Q=0;B.morphAttributes.position!==void 0&&(Q=1),B.morphAttributes.normal!==void 0&&(Q=2),B.morphAttributes.color!==void 0&&(Q=3);let Le,Se,pe,$;if(ne){let at=Qi[ne];Le=at.vertexShader,Se=at.fragmentShader}else Le=b.vertexShader,Se=b.fragmentShader,l.update(b),pe=l.getVertexShaderID(b),$=l.getFragmentShaderID(b);let Y=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),be=V.isInstancedMesh===!0,Me=V.isBatchedMesh===!0,se=!!b.map,Pe=!!b.matcap,I=!!H,Fe=!!b.aoMap,ve=!!b.lightMap,we=!!b.bumpMap,ye=!!b.normalMap,oe=!!b.displacementMap,ee=!!b.emissiveMap,le=!!b.metalnessMap,Ee=!!b.roughnessMap,Ie=b.anisotropy>0,k=b.clearcoat>0,T=b.dispersion>0,R=b.iridescence>0,D=b.sheen>0,z=b.transmission>0,N=Ie&&!!b.anisotropyMap,ce=k&&!!b.clearcoatMap,J=k&&!!b.clearcoatNormalMap,fe=k&&!!b.clearcoatRoughnessMap,Re=R&&!!b.iridescenceMap,de=R&&!!b.iridescenceThicknessMap,Te=D&&!!b.sheenColorMap,Ye=D&&!!b.sheenRoughnessMap,ze=!!b.specularMap,Ne=!!b.specularColorMap,et=!!b.specularIntensityMap,G=z&&!!b.transmissionMap,Ce=z&&!!b.thicknessMap,De=!!b.gradientMap,Oe=!!b.alphaMap,ge=b.alphaTest>0,xe=!!b.alphaHash,Ve=!!b.extensions,ke=br;b.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(ke=i.toneMapping);let Qe={shaderID:ne,shaderType:b.type,shaderName:b.name,vertexShader:Le,fragmentShader:Se,defines:b.defines,customVertexShaderID:pe,customFragmentShaderID:$,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Me,batchingColor:Me&&V._colorsTexture!==null,instancing:be,instancingColor:be&&V.instanceColor!==null,instancingMorph:be&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Mn,alphaToCoverage:!!b.alphaToCoverage,map:se,matcap:Pe,envMap:I,envMapMode:I&&H.mapping,envMapCubeUVHeight:O,aoMap:Fe,lightMap:ve,bumpMap:we,normalMap:ye,displacementMap:f&&oe,emissiveMap:ee,normalMapObjectSpace:ye&&b.normalMapType===sm,normalMapTangentSpace:ye&&b.normalMapType===gu,metalnessMap:le,roughnessMap:Ee,anisotropy:Ie,anisotropyMap:N,clearcoat:k,clearcoatMap:ce,clearcoatNormalMap:J,clearcoatRoughnessMap:fe,dispersion:T,iridescence:R,iridescenceMap:Re,iridescenceThicknessMap:de,sheen:D,sheenColorMap:Te,sheenRoughnessMap:Ye,specularMap:ze,specularColorMap:Ne,specularIntensityMap:et,transmission:z,transmissionMap:G,thicknessMap:Ce,gradientMap:De,opaque:b.transparent===!1&&b.blending===fr&&b.alphaToCoverage===!1,alphaMap:Oe,alphaTest:ge,alphaHash:xe,combine:b.combine,mapUv:se&&x(b.map.channel),aoMapUv:Fe&&x(b.aoMap.channel),lightMapUv:ve&&x(b.lightMap.channel),bumpMapUv:we&&x(b.bumpMap.channel),normalMapUv:ye&&x(b.normalMap.channel),displacementMapUv:oe&&x(b.displacementMap.channel),emissiveMapUv:ee&&x(b.emissiveMap.channel),metalnessMapUv:le&&x(b.metalnessMap.channel),roughnessMapUv:Ee&&x(b.roughnessMap.channel),anisotropyMapUv:N&&x(b.anisotropyMap.channel),clearcoatMapUv:ce&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:J&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:de&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ye&&x(b.sheenRoughnessMap.channel),specularMapUv:ze&&x(b.specularMap.channel),specularColorMapUv:Ne&&x(b.specularColorMap.channel),specularIntensityMapUv:et&&x(b.specularIntensityMap.channel),transmissionMapUv:G&&x(b.transmissionMap.channel),thicknessMapUv:Ce&&x(b.thicknessMap.channel),alphaMapUv:Oe&&x(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ye||Ie),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!B.attributes.uv&&(se||Oe),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:he,skinning:V.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Q,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ke,decodeVideoTexture:se&&b.map.isVideoTexture===!0&&It.getTransfer(b.map.colorSpace)===zt,decodeVideoTextureEmissive:ee&&b.emissiveMap.isVideoTexture===!0&&It.getTransfer(b.emissiveMap.colorSpace)===zt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===wn,flipSided:b.side===Bn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ve&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&b.extensions.multiDraw===!0||Me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Qe.vertexUv1s=c.has(1),Qe.vertexUv2s=c.has(2),Qe.vertexUv3s=c.has(3),c.clear(),Qe}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)M.push(C),M.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(y(M,b),_(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function y(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function _(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let M=m[b.type],C;if(M){let F=Qi[M];C=gm.clone(F.uniforms)}else C=b.uniforms;return C}function S(b,M){let C;for(let F=0,V=u.length;F<V;F++){let W=u[F];if(W.cacheKey===M){C=W,++C.usedTimes;break}}return C===void 0&&(C=new Q_(i,M,b,s),u.push(C)),C}function w(b){if(--b.usedTimes===0){let M=u.indexOf(b);u[M]=u[u.length-1],u.pop(),b.destroy()}}function A(b){l.remove(b)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:S,releaseProgram:w,releaseShaderCache:A,programs:u,dispose:E}}function J_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function eb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function zm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Vm(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,f,d,m,x,g){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:x,group:g},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=x,p.group=g),e++,p}function a(h,f,d,m,x,g){let p=o(h,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function l(h,f,d,m,x,g){let p=o(h,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||eb),n.length>1&&n.sort(f||zm),r.length>1&&r.sort(f||zm)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function tb(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Vm,i.set(n,[o])):r>=s.length?(o=new Vm,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function nb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new ot};break;case"SpotLight":t={position:new L,direction:new L,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function ib(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var rb=0;function sb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ob(i){let e=new nb,t=ib(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let r=new L,s=new nt,o=new nt;function a(c){let u=0,h=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,y=0,_=0,v=0,S=0,w=0,A=0;c.sort(sb);for(let b=0,M=c.length;b<M;b++){let C=c[b],F=C.color,V=C.intensity,W=C.distance,B=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=F.r*V,h+=F.g*V,f+=F.b*V;else if(C.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(C.sh.coefficients[U],V);A++}else if(C.isDirectionalLight){let U=e.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let H=C.shadow,O=t.get(C);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=C.shadow.matrix,y++}n.directional[d]=U,d++}else if(C.isSpotLight){let U=e.get(C);U.position.setFromMatrixPosition(C.matrixWorld),U.color.copy(F).multiplyScalar(V),U.distance=W,U.coneCos=Math.cos(C.angle),U.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),U.decay=C.decay,n.spot[x]=U;let H=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,H.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[x]=H.matrix,C.castShadow){let O=t.get(C);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=B,v++}x++}else if(C.isRectAreaLight){let U=e.get(C);U.color.copy(F).multiplyScalar(V),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=U,g++}else if(C.isPointLight){let U=e.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),U.distance=C.distance,U.decay=C.decay,C.castShadow){let H=C.shadow,O=t.get(C);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,O.shadowCameraNear=H.camera.near,O.shadowCameraFar=H.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=C.shadow.matrix,_++}n.point[m]=U,m++}else if(C.isHemisphereLight){let U=e.get(C);U.skyColor.copy(C.color).multiplyScalar(V),U.groundColor.copy(C.groundColor).multiplyScalar(V),n.hemi[p]=U,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let E=n.hash;(E.directionalLength!==d||E.pointLength!==m||E.spotLength!==x||E.rectAreaLength!==g||E.hemiLength!==p||E.numDirectionalShadows!==y||E.numPointShadows!==_||E.numSpotShadows!==v||E.numSpotMaps!==S||E.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+S-w,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,E.directionalLength=d,E.pointLength=m,E.spotLength=x,E.rectAreaLength=g,E.hemiLength=p,E.numDirectionalShadows=y,E.numPointShadows=_,E.numSpotShadows=v,E.numSpotMaps=S,E.numLightProbes=A,n.version=rb++)}function l(c,u){let h=0,f=0,d=0,m=0,x=0,g=u.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let _=c[p];if(_.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),h++}else if(_.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),o.identity(),s.copy(_.matrixWorld),s.premultiply(g),o.extractRotation(s),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function Hm(i){let e=new ob(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function ab(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Hm(i),e.set(r,[a])):s>=o.length?(a=new Hm(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var lb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cb=`uniform sampler2D shadow_pass;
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
}`;function ub(i,e,t){let n=new dr,r=new Be,s=new Be,o=new Ft,a=new fc({depthPacking:rm}),l=new dc,c={},u=t.maxTextureSize,h={[Jn]:Bn,[Bn]:Jn,[wn]:wn},f=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:lb,fragmentShader:cb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new kt;m.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new dt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$h;let p=this.type;this.render=function(w,A,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),F=i.state;F.setBlending(vr),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let V=p!==Ki&&this.type===Ki,W=p===Ki&&this.type!==Ki;for(let B=0,U=w.length;B<U;B++){let H=w[B],O=H.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let ne=O.getFrameExtents();if(r.multiply(ne),s.copy(O.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ne.x),r.x=s.x*ne.x,O.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ne.y),r.y=s.y*ne.y,O.mapSize.y=s.y)),O.map===null||V===!0||W===!0){let me=this.type!==Ki?{minFilter:bn,magFilter:bn}:{};O.map!==null&&O.map.dispose(),O.map=new ui(r.x,r.y,me),O.map.texture.name=H.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let re=O.getViewportCount();for(let me=0;me<re;me++){let Q=O.getViewport(me);o.set(s.x*Q.x,s.y*Q.y,s.x*Q.z,s.y*Q.w),F.viewport(o),O.updateMatrices(H,me),n=O.getFrustum(),v(A,E,O.camera,H,this.type)}O.isPointLightShadow!==!0&&this.type===Ki&&y(O,E),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(b,M,C)};function y(w,A){let E=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ui(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,E,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,E,d,x,null)}function _(w,A,E,b){let M=null,C=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)M=C;else if(M=E.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let F=M.uuid,V=A.uuid,W=c[F];W===void 0&&(W={},c[F]=W);let B=W[V];B===void 0&&(B=M.clone(),W[V]=B,A.addEventListener("dispose",S)),M=B}if(M.visible=A.visible,M.wireframe=A.wireframe,b===Ki?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:h[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,E.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let F=i.properties.get(M);F.light=E}return M}function v(w,A,E,b,M){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Ki)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let V=e.update(w),W=w.material;if(Array.isArray(W)){let B=V.groups;for(let U=0,H=B.length;U<H;U++){let O=B[U],ne=W[O.materialIndex];if(ne&&ne.visible){let re=_(w,ne,b,M);w.onBeforeShadow(i,w,A,E,V,re,O),i.renderBufferDirect(E,null,V,re,w,O),w.onAfterShadow(i,w,A,E,V,re,O)}}}else if(W.visible){let B=_(w,W,b,M);w.onBeforeShadow(i,w,A,E,V,B,null),i.renderBufferDirect(E,null,V,B,w,null),w.onAfterShadow(i,w,A,E,V,B,null)}}let F=w.children;for(let V=0,W=F.length;V<W;V++)v(F[V],A,E,b,M)}function S(w){w.target.removeEventListener("dispose",S);for(let E in c){let b=c[E],M=w.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var hb={[Sc]:wc,[Tc]:Cc,[Ac]:Rc,[ys]:Ec,[wc]:Sc,[Cc]:Tc,[Rc]:Ac,[Ec]:ys};function fb(i,e){function t(){let G=!1,Ce=new Ft,De=null,Oe=new Ft(0,0,0,0);return{setMask:function(ge){De!==ge&&!G&&(i.colorMask(ge,ge,ge,ge),De=ge)},setLocked:function(ge){G=ge},setClear:function(ge,xe,Ve,ke,Qe){Qe===!0&&(ge*=ke,xe*=ke,Ve*=ke),Ce.set(ge,xe,Ve,ke),Oe.equals(Ce)===!1&&(i.clearColor(ge,xe,Ve,ke),Oe.copy(Ce))},reset:function(){G=!1,De=null,Oe.set(-1,0,0,0)}}}function n(){let G=!1,Ce=!1,De=null,Oe=null,ge=null;return{setReversed:function(xe){if(Ce!==xe){let Ve=e.get("EXT_clip_control");xe?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),Ce=xe;let ke=ge;ge=null,this.setClear(ke)}},getReversed:function(){return Ce},setTest:function(xe){xe?Y(i.DEPTH_TEST):he(i.DEPTH_TEST)},setMask:function(xe){De!==xe&&!G&&(i.depthMask(xe),De=xe)},setFunc:function(xe){if(Ce&&(xe=hb[xe]),Oe!==xe){switch(xe){case Sc:i.depthFunc(i.NEVER);break;case wc:i.depthFunc(i.ALWAYS);break;case Tc:i.depthFunc(i.LESS);break;case ys:i.depthFunc(i.LEQUAL);break;case Ac:i.depthFunc(i.EQUAL);break;case Ec:i.depthFunc(i.GEQUAL);break;case Cc:i.depthFunc(i.GREATER);break;case Rc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Oe=xe}},setLocked:function(xe){G=xe},setClear:function(xe){ge!==xe&&(Ce&&(xe=1-xe),i.clearDepth(xe),ge=xe)},reset:function(){G=!1,De=null,Oe=null,ge=null,Ce=!1}}}function r(){let G=!1,Ce=null,De=null,Oe=null,ge=null,xe=null,Ve=null,ke=null,Qe=null;return{setTest:function(at){G||(at?Y(i.STENCIL_TEST):he(i.STENCIL_TEST))},setMask:function(at){Ce!==at&&!G&&(i.stencilMask(at),Ce=at)},setFunc:function(at,Z,bt){(De!==at||Oe!==Z||ge!==bt)&&(i.stencilFunc(at,Z,bt),De=at,Oe=Z,ge=bt)},setOp:function(at,Z,bt){(xe!==at||Ve!==Z||ke!==bt)&&(i.stencilOp(at,Z,bt),xe=at,Ve=Z,ke=bt)},setLocked:function(at){G=at},setClear:function(at){Qe!==at&&(i.clearStencil(at),Qe=at)},reset:function(){G=!1,Ce=null,De=null,Oe=null,ge=null,xe=null,Ve=null,ke=null,Qe=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,_=null,v=null,S=null,w=null,A=new ot(0,0,0),E=0,b=!1,M=null,C=null,F=null,V=null,W=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,H=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(O)[1]),U=H>=1):O.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),U=H>=2);let ne=null,re={},me=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),Le=new Ft().fromArray(me),Se=new Ft().fromArray(Q);function pe(G,Ce,De,Oe){let ge=new Uint8Array(4),xe=i.createTexture();i.bindTexture(G,xe),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<De;Ve++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(Ce,0,i.RGBA,1,1,Oe,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(Ce+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return xe}let $={};$[i.TEXTURE_2D]=pe(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(i.DEPTH_TEST),o.setFunc(ys),we(!1),ye(Yh),Y(i.CULL_FACE),Fe(vr);function Y(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function he(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function be(G,Ce){return h[G]!==Ce?(i.bindFramebuffer(G,Ce),h[G]=Ce,G===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Ce),G===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Ce),!0):!1}function Me(G,Ce){let De=d,Oe=!1;if(G){De=f.get(Ce),De===void 0&&(De=[],f.set(Ce,De));let ge=G.textures;if(De.length!==ge.length||De[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,Ve=ge.length;xe<Ve;xe++)De[xe]=i.COLOR_ATTACHMENT0+xe;De.length=ge.length,Oe=!0}}else De[0]!==i.BACK&&(De[0]=i.BACK,Oe=!0);Oe&&i.drawBuffers(De)}function se(G){return m!==G?(i.useProgram(G),m=G,!0):!1}let Pe={[Ur]:i.FUNC_ADD,[Cp]:i.FUNC_SUBTRACT,[Rp]:i.FUNC_REVERSE_SUBTRACT};Pe[Pp]=i.MIN,Pe[Ip]=i.MAX;let I={[kp]:i.ZERO,[Lp]:i.ONE,[Dp]:i.SRC_COLOR,[$l]:i.SRC_ALPHA,[zp]:i.SRC_ALPHA_SATURATE,[Op]:i.DST_COLOR,[Up]:i.DST_ALPHA,[Fp]:i.ONE_MINUS_SRC_COLOR,[Kl]:i.ONE_MINUS_SRC_ALPHA,[Bp]:i.ONE_MINUS_DST_COLOR,[Np]:i.ONE_MINUS_DST_ALPHA,[Vp]:i.CONSTANT_COLOR,[Hp]:i.ONE_MINUS_CONSTANT_COLOR,[Gp]:i.CONSTANT_ALPHA,[Wp]:i.ONE_MINUS_CONSTANT_ALPHA};function Fe(G,Ce,De,Oe,ge,xe,Ve,ke,Qe,at){if(G===vr){x===!0&&(he(i.BLEND),x=!1);return}if(x===!1&&(Y(i.BLEND),x=!0),G!==Ep){if(G!==g||at!==b){if((p!==Ur||v!==Ur)&&(i.blendEquation(i.FUNC_ADD),p=Ur,v=Ur),at)switch(G){case fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _r:i.blendFunc(i.ONE,i.ONE);break;case Kh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Kh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}y=null,_=null,S=null,w=null,A.set(0,0,0),E=0,g=G,b=at}return}ge=ge||Ce,xe=xe||De,Ve=Ve||Oe,(Ce!==p||ge!==v)&&(i.blendEquationSeparate(Pe[Ce],Pe[ge]),p=Ce,v=ge),(De!==y||Oe!==_||xe!==S||Ve!==w)&&(i.blendFuncSeparate(I[De],I[Oe],I[xe],I[Ve]),y=De,_=Oe,S=xe,w=Ve),(ke.equals(A)===!1||Qe!==E)&&(i.blendColor(ke.r,ke.g,ke.b,Qe),A.copy(ke),E=Qe),g=G,b=!1}function ve(G,Ce){G.side===wn?he(i.CULL_FACE):Y(i.CULL_FACE);let De=G.side===Bn;Ce&&(De=!De),we(De),G.blending===fr&&G.transparent===!1?Fe(vr):Fe(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),s.setMask(G.colorWrite);let Oe=G.stencilWrite;a.setTest(Oe),Oe&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ee(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):he(i.SAMPLE_ALPHA_TO_COVERAGE)}function we(G){M!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),M=G)}function ye(G){G!==Tp?(Y(i.CULL_FACE),G!==C&&(G===Yh?i.cullFace(i.BACK):G===Ap?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):he(i.CULL_FACE),C=G}function oe(G){G!==F&&(U&&i.lineWidth(G),F=G)}function ee(G,Ce,De){G?(Y(i.POLYGON_OFFSET_FILL),(V!==Ce||W!==De)&&(i.polygonOffset(Ce,De),V=Ce,W=De)):he(i.POLYGON_OFFSET_FILL)}function le(G){G?Y(i.SCISSOR_TEST):he(i.SCISSOR_TEST)}function Ee(G){G===void 0&&(G=i.TEXTURE0+B-1),ne!==G&&(i.activeTexture(G),ne=G)}function Ie(G,Ce,De){De===void 0&&(ne===null?De=i.TEXTURE0+B-1:De=ne);let Oe=re[De];Oe===void 0&&(Oe={type:void 0,texture:void 0},re[De]=Oe),(Oe.type!==G||Oe.texture!==Ce)&&(ne!==De&&(i.activeTexture(De),ne=De),i.bindTexture(G,Ce||$[G]),Oe.type=G,Oe.texture=Ce)}function k(){let G=re[ne];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function R(){try{i.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function D(){try{i.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function z(){try{i.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function N(){try{i.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ce(){try{i.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function J(){try{i.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function fe(){try{i.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Re(){try{i.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function de(){try{i.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Te(G){Le.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),Le.copy(G))}function Ye(G){Se.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),Se.copy(G))}function ze(G,Ce){let De=c.get(Ce);De===void 0&&(De=new WeakMap,c.set(Ce,De));let Oe=De.get(G);Oe===void 0&&(Oe=i.getUniformBlockIndex(Ce,G.name),De.set(G,Oe))}function Ne(G,Ce){let Oe=c.get(Ce).get(G);l.get(Ce)!==Oe&&(i.uniformBlockBinding(Ce,Oe,G.__bindingPointIndex),l.set(Ce,Oe))}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ne=null,re={},h={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,y=null,_=null,v=null,S=null,w=null,A=new ot(0,0,0),E=0,b=!1,M=null,C=null,F=null,V=null,W=null,Le.set(0,0,i.canvas.width,i.canvas.height),Se.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Y,disable:he,bindFramebuffer:be,drawBuffers:Me,useProgram:se,setBlending:Fe,setMaterial:ve,setFlipSided:we,setCullFace:ye,setLineWidth:oe,setPolygonOffset:ee,setScissorTest:le,activeTexture:Ee,bindTexture:Ie,unbindTexture:k,compressedTexImage2D:T,compressedTexImage3D:R,texImage2D:Re,texImage3D:de,updateUBOMapping:ze,uniformBlockBinding:Ne,texStorage2D:J,texStorage3D:fe,texSubImage2D:D,texSubImage3D:z,compressedTexSubImage2D:N,compressedTexSubImage3D:ce,scissor:Te,viewport:Ye,reset:et}}function db(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(k,T){return d?new OffscreenCanvas(k,T):po("canvas")}function x(k,T,R){let D=1,z=Ie(k);if((z.width>R||z.height>R)&&(D=R/Math.max(z.width,z.height)),D<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let N=Math.floor(D*z.width),ce=Math.floor(D*z.height);h===void 0&&(h=m(N,ce));let J=T?m(N,ce):h;return J.width=N,J.height=ce,J.getContext("2d").drawImage(k,0,0,N,ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+N+"x"+ce+")."),J}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),k;return k}function g(k){return k.generateMipmaps}function p(k){i.generateMipmap(k)}function y(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(k,T,R,D,z=!1){if(k!==null){if(i[k]!==void 0)return i[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let N=T;if(T===i.RED&&(R===i.FLOAT&&(N=i.R32F),R===i.HALF_FLOAT&&(N=i.R16F),R===i.UNSIGNED_BYTE&&(N=i.R8)),T===i.RED_INTEGER&&(R===i.UNSIGNED_BYTE&&(N=i.R8UI),R===i.UNSIGNED_SHORT&&(N=i.R16UI),R===i.UNSIGNED_INT&&(N=i.R32UI),R===i.BYTE&&(N=i.R8I),R===i.SHORT&&(N=i.R16I),R===i.INT&&(N=i.R32I)),T===i.RG&&(R===i.FLOAT&&(N=i.RG32F),R===i.HALF_FLOAT&&(N=i.RG16F),R===i.UNSIGNED_BYTE&&(N=i.RG8)),T===i.RG_INTEGER&&(R===i.UNSIGNED_BYTE&&(N=i.RG8UI),R===i.UNSIGNED_SHORT&&(N=i.RG16UI),R===i.UNSIGNED_INT&&(N=i.RG32UI),R===i.BYTE&&(N=i.RG8I),R===i.SHORT&&(N=i.RG16I),R===i.INT&&(N=i.RG32I)),T===i.RGB_INTEGER&&(R===i.UNSIGNED_BYTE&&(N=i.RGB8UI),R===i.UNSIGNED_SHORT&&(N=i.RGB16UI),R===i.UNSIGNED_INT&&(N=i.RGB32UI),R===i.BYTE&&(N=i.RGB8I),R===i.SHORT&&(N=i.RGB16I),R===i.INT&&(N=i.RGB32I)),T===i.RGBA_INTEGER&&(R===i.UNSIGNED_BYTE&&(N=i.RGBA8UI),R===i.UNSIGNED_SHORT&&(N=i.RGBA16UI),R===i.UNSIGNED_INT&&(N=i.RGBA32UI),R===i.BYTE&&(N=i.RGBA8I),R===i.SHORT&&(N=i.RGBA16I),R===i.INT&&(N=i.RGBA32I)),T===i.RGB&&(R===i.UNSIGNED_INT_5_9_9_9_REV&&(N=i.RGB9_E5),R===i.UNSIGNED_INT_10F_11F_11F_REV&&(N=i.R11F_G11F_B10F)),T===i.RGBA){let ce=z?_a:It.getTransfer(D);R===i.FLOAT&&(N=i.RGBA32F),R===i.HALF_FLOAT&&(N=i.RGBA16F),R===i.UNSIGNED_BYTE&&(N=ce===zt?i.SRGB8_ALPHA8:i.RGBA8),R===i.UNSIGNED_SHORT_4_4_4_4&&(N=i.RGBA4),R===i.UNSIGNED_SHORT_5_5_5_1&&(N=i.RGB5_A1)}return(N===i.R16F||N===i.R32F||N===i.RG16F||N===i.RG32F||N===i.RGBA16F||N===i.RGBA32F)&&e.get("EXT_color_buffer_float"),N}function v(k,T){let R;return k?T===null||T===Hr||T===Po?R=i.DEPTH24_STENCIL8:T===en?R=i.DEPTH32F_STENCIL8:T===Ro&&(R=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Hr||T===Po?R=i.DEPTH_COMPONENT24:T===en?R=i.DEPTH_COMPONENT32F:T===Ro&&(R=i.DEPTH_COMPONENT16),R}function S(k,T){return g(k)===!0||k.isFramebufferTexture&&k.minFilter!==bn&&k.minFilter!==cn?Math.log2(Math.max(T.width,T.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?T.mipmaps.length:1}function w(k){let T=k.target;T.removeEventListener("dispose",w),E(T),T.isVideoTexture&&u.delete(T)}function A(k){let T=k.target;T.removeEventListener("dispose",A),M(T)}function E(k){let T=n.get(k);if(T.__webglInit===void 0)return;let R=k.source,D=f.get(R);if(D){let z=D[T.__cacheKey];z.usedTimes--,z.usedTimes===0&&b(k),Object.keys(D).length===0&&f.delete(R)}n.remove(k)}function b(k){let T=n.get(k);i.deleteTexture(T.__webglTexture);let R=k.source,D=f.get(R);delete D[T.__cacheKey],o.memory.textures--}function M(k){let T=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(T.__webglFramebuffer[D]))for(let z=0;z<T.__webglFramebuffer[D].length;z++)i.deleteFramebuffer(T.__webglFramebuffer[D][z]);else i.deleteFramebuffer(T.__webglFramebuffer[D]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[D])}else{if(Array.isArray(T.__webglFramebuffer))for(let D=0;D<T.__webglFramebuffer.length;D++)i.deleteFramebuffer(T.__webglFramebuffer[D]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let D=0;D<T.__webglColorRenderbuffer.length;D++)T.__webglColorRenderbuffer[D]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[D]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let R=k.textures;for(let D=0,z=R.length;D<z;D++){let N=n.get(R[D]);N.__webglTexture&&(i.deleteTexture(N.__webglTexture),o.memory.textures--),n.remove(R[D])}n.remove(k)}let C=0;function F(){C=0}function V(){let k=C;return k>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+r.maxTextures),C+=1,k}function W(k){let T=[];return T.push(k.wrapS),T.push(k.wrapT),T.push(k.wrapR||0),T.push(k.magFilter),T.push(k.minFilter),T.push(k.anisotropy),T.push(k.internalFormat),T.push(k.format),T.push(k.type),T.push(k.generateMipmaps),T.push(k.premultiplyAlpha),T.push(k.flipY),T.push(k.unpackAlignment),T.push(k.colorSpace),T.join()}function B(k,T){let R=n.get(k);if(k.isVideoTexture&&le(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&R.__version!==k.version){let D=k.image;if(D===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(D.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(R,k,T);return}}else k.isExternalTexture&&(R.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,R.__webglTexture,i.TEXTURE0+T)}function U(k,T){let R=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&R.__version!==k.version){$(R,k,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,R.__webglTexture,i.TEXTURE0+T)}function H(k,T){let R=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&R.__version!==k.version){$(R,k,T);return}t.bindTexture(i.TEXTURE_3D,R.__webglTexture,i.TEXTURE0+T)}function O(k,T){let R=n.get(k);if(k.version>0&&R.__version!==k.version){Y(R,k,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+T)}let ne={[Gi]:i.REPEAT,[Vi]:i.CLAMP_TO_EDGE,[Nr]:i.MIRRORED_REPEAT},re={[bn]:i.NEAREST,[Lc]:i.NEAREST_MIPMAP_NEAREST,[Is]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[Co]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},me={[om]:i.NEVER,[fm]:i.ALWAYS,[am]:i.LESS,[lf]:i.LEQUAL,[lm]:i.EQUAL,[hm]:i.GEQUAL,[cm]:i.GREATER,[um]:i.NOTEQUAL};function Q(k,T){if(T.type===en&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===cn||T.magFilter===Co||T.magFilter===Is||T.magFilter===Ii||T.minFilter===cn||T.minFilter===Co||T.minFilter===Is||T.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,ne[T.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,ne[T.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,ne[T.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,re[T.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,re[T.minFilter]),T.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,me[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===bn||T.minFilter!==Is&&T.minFilter!==Ii||T.type===en&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let R=e.get("EXT_texture_filter_anisotropic");i.texParameterf(k,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Le(k,T){let R=!1;k.__webglInit===void 0&&(k.__webglInit=!0,T.addEventListener("dispose",w));let D=T.source,z=f.get(D);z===void 0&&(z={},f.set(D,z));let N=W(T);if(N!==k.__cacheKey){z[N]===void 0&&(z[N]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,R=!0),z[N].usedTimes++;let ce=z[k.__cacheKey];ce!==void 0&&(z[k.__cacheKey].usedTimes--,ce.usedTimes===0&&b(T)),k.__cacheKey=N,k.__webglTexture=z[N].texture}return R}function Se(k,T,R){return Math.floor(Math.floor(k/R)/T)}function pe(k,T,R,D){let N=k.updateRanges;if(N.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,R,D,T.data);else{N.sort((de,Te)=>de.start-Te.start);let ce=0;for(let de=1;de<N.length;de++){let Te=N[ce],Ye=N[de],ze=Te.start+Te.count,Ne=Se(Ye.start,T.width,4),et=Se(Te.start,T.width,4);Ye.start<=ze+1&&Ne===et&&Se(Ye.start+Ye.count-1,T.width,4)===Ne?Te.count=Math.max(Te.count,Ye.start+Ye.count-Te.start):(++ce,N[ce]=Ye)}N.length=ce+1;let J=i.getParameter(i.UNPACK_ROW_LENGTH),fe=i.getParameter(i.UNPACK_SKIP_PIXELS),Re=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let de=0,Te=N.length;de<Te;de++){let Ye=N[de],ze=Math.floor(Ye.start/4),Ne=Math.ceil(Ye.count/4),et=ze%T.width,G=Math.floor(ze/T.width),Ce=Ne,De=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,et),i.pixelStorei(i.UNPACK_SKIP_ROWS,G),t.texSubImage2D(i.TEXTURE_2D,0,et,G,Ce,De,R,D,T.data)}k.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,J),i.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function $(k,T,R){let D=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(D=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(D=i.TEXTURE_3D);let z=Le(k,T),N=T.source;t.bindTexture(D,k.__webglTexture,i.TEXTURE0+R);let ce=n.get(N);if(N.version!==ce.__version||z===!0){t.activeTexture(i.TEXTURE0+R);let J=It.getPrimaries(It.workingColorSpace),fe=T.colorSpace===Mr?null:It.getPrimaries(T.colorSpace),Re=T.colorSpace===Mr||J===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let de=x(T.image,!1,r.maxTextureSize);de=Ee(T,de);let Te=s.convert(T.format,T.colorSpace),Ye=s.convert(T.type),ze=_(T.internalFormat,Te,Ye,T.colorSpace,T.isVideoTexture);Q(D,T);let Ne,et=T.mipmaps,G=T.isVideoTexture!==!0,Ce=ce.__version===void 0||z===!0,De=N.dataReady,Oe=S(T,de);if(T.isDepthTexture)ze=v(T.format===Io,T.type),Ce&&(G?t.texStorage2D(i.TEXTURE_2D,1,ze,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,ze,de.width,de.height,0,Te,Ye,null));else if(T.isDataTexture)if(et.length>0){G&&Ce&&t.texStorage2D(i.TEXTURE_2D,Oe,ze,et[0].width,et[0].height);for(let ge=0,xe=et.length;ge<xe;ge++)Ne=et[ge],G?De&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ne.width,Ne.height,Te,Ye,Ne.data):t.texImage2D(i.TEXTURE_2D,ge,ze,Ne.width,Ne.height,0,Te,Ye,Ne.data);T.generateMipmaps=!1}else G?(Ce&&t.texStorage2D(i.TEXTURE_2D,Oe,ze,de.width,de.height),De&&pe(T,de,Te,Ye)):t.texImage2D(i.TEXTURE_2D,0,ze,de.width,de.height,0,Te,Ye,de.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){G&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,ze,et[0].width,et[0].height,de.depth);for(let ge=0,xe=et.length;ge<xe;ge++)if(Ne=et[ge],T.format!==jt)if(Te!==null)if(G){if(De)if(T.layerUpdates.size>0){let Ve=gf(Ne.width,Ne.height,T.format,T.type);for(let ke of T.layerUpdates){let Qe=Ne.data.subarray(ke*Ve/Ne.data.BYTES_PER_ELEMENT,(ke+1)*Ve/Ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,ke,Ne.width,Ne.height,1,Te,Qe)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Ne.width,Ne.height,de.depth,Te,Ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,ze,Ne.width,Ne.height,de.depth,0,Ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?De&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,Ne.width,Ne.height,de.depth,Te,Ye,Ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,ze,Ne.width,Ne.height,de.depth,0,Te,Ye,Ne.data)}else{G&&Ce&&t.texStorage2D(i.TEXTURE_2D,Oe,ze,et[0].width,et[0].height);for(let ge=0,xe=et.length;ge<xe;ge++)Ne=et[ge],T.format!==jt?Te!==null?G?De&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,Ne.width,Ne.height,Te,Ne.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,ze,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?De&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Ne.width,Ne.height,Te,Ye,Ne.data):t.texImage2D(i.TEXTURE_2D,ge,ze,Ne.width,Ne.height,0,Te,Ye,Ne.data)}else if(T.isDataArrayTexture)if(G){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,ze,de.width,de.height,de.depth),De)if(T.layerUpdates.size>0){let ge=gf(de.width,de.height,T.format,T.type);for(let xe of T.layerUpdates){let Ve=de.data.subarray(xe*ge/de.data.BYTES_PER_ELEMENT,(xe+1)*ge/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,xe,de.width,de.height,1,Te,Ye,Ve)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Te,Ye,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,de.width,de.height,de.depth,0,Te,Ye,de.data);else if(T.isData3DTexture)G?(Ce&&t.texStorage3D(i.TEXTURE_3D,Oe,ze,de.width,de.height,de.depth),De&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Te,Ye,de.data)):t.texImage3D(i.TEXTURE_3D,0,ze,de.width,de.height,de.depth,0,Te,Ye,de.data);else if(T.isFramebufferTexture){if(Ce)if(G)t.texStorage2D(i.TEXTURE_2D,Oe,ze,de.width,de.height);else{let ge=de.width,xe=de.height;for(let Ve=0;Ve<Oe;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,ze,ge,xe,0,Te,Ye,null),ge>>=1,xe>>=1}}else if(et.length>0){if(G&&Ce){let ge=Ie(et[0]);t.texStorage2D(i.TEXTURE_2D,Oe,ze,ge.width,ge.height)}for(let ge=0,xe=et.length;ge<xe;ge++)Ne=et[ge],G?De&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Te,Ye,Ne):t.texImage2D(i.TEXTURE_2D,ge,ze,Te,Ye,Ne);T.generateMipmaps=!1}else if(G){if(Ce){let ge=Ie(de);t.texStorage2D(i.TEXTURE_2D,Oe,ze,ge.width,ge.height)}De&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,Ye,de)}else t.texImage2D(i.TEXTURE_2D,0,ze,Te,Ye,de);g(T)&&p(D),ce.__version=N.version,T.onUpdate&&T.onUpdate(T)}k.__version=T.version}function Y(k,T,R){if(T.image.length!==6)return;let D=Le(k,T),z=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+R);let N=n.get(z);if(z.version!==N.__version||D===!0){t.activeTexture(i.TEXTURE0+R);let ce=It.getPrimaries(It.workingColorSpace),J=T.colorSpace===Mr?null:It.getPrimaries(T.colorSpace),fe=T.colorSpace===Mr||ce===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let Re=T.isCompressedTexture||T.image[0].isCompressedTexture,de=T.image[0]&&T.image[0].isDataTexture,Te=[];for(let xe=0;xe<6;xe++)!Re&&!de?Te[xe]=x(T.image[xe],!0,r.maxCubemapSize):Te[xe]=de?T.image[xe].image:T.image[xe],Te[xe]=Ee(T,Te[xe]);let Ye=Te[0],ze=s.convert(T.format,T.colorSpace),Ne=s.convert(T.type),et=_(T.internalFormat,ze,Ne,T.colorSpace),G=T.isVideoTexture!==!0,Ce=N.__version===void 0||D===!0,De=z.dataReady,Oe=S(T,Ye);Q(i.TEXTURE_CUBE_MAP,T);let ge;if(Re){G&&Ce&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,et,Ye.width,Ye.height);for(let xe=0;xe<6;xe++){ge=Te[xe].mipmaps;for(let Ve=0;Ve<ge.length;Ve++){let ke=ge[Ve];T.format!==jt?ze!==null?G?De&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ve,0,0,ke.width,ke.height,ze,ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ve,et,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ve,0,0,ke.width,ke.height,ze,Ne,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ve,et,ke.width,ke.height,0,ze,Ne,ke.data)}}}else{if(ge=T.mipmaps,G&&Ce){ge.length>0&&Oe++;let xe=Ie(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Oe,et,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(de){G?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Te[xe].width,Te[xe].height,ze,Ne,Te[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,et,Te[xe].width,Te[xe].height,0,ze,Ne,Te[xe].data);for(let Ve=0;Ve<ge.length;Ve++){let Qe=ge[Ve].image[xe].image;G?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ve+1,0,0,Qe.width,Qe.height,ze,Ne,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ve+1,et,Qe.width,Qe.height,0,ze,Ne,Qe.data)}}else{G?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ze,Ne,Te[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,et,ze,Ne,Te[xe]);for(let Ve=0;Ve<ge.length;Ve++){let ke=ge[Ve];G?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ve+1,0,0,ze,Ne,ke.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ve+1,et,ze,Ne,ke.image[xe])}}}g(T)&&p(i.TEXTURE_CUBE_MAP),N.__version=z.version,T.onUpdate&&T.onUpdate(T)}k.__version=T.version}function he(k,T,R,D,z,N){let ce=s.convert(R.format,R.colorSpace),J=s.convert(R.type),fe=_(R.internalFormat,ce,J,R.colorSpace),Re=n.get(T),de=n.get(R);if(de.__renderTarget=T,!Re.__hasExternalTextures){let Te=Math.max(1,T.width>>N),Ye=Math.max(1,T.height>>N);z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?t.texImage3D(z,N,fe,Te,Ye,T.depth,0,ce,J,null):t.texImage2D(z,N,fe,Te,Ye,0,ce,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,k),ee(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,D,z,de.__webglTexture,0,oe(T)):(z===i.TEXTURE_2D||z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,D,z,de.__webglTexture,N),t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(k,T,R){if(i.bindRenderbuffer(i.RENDERBUFFER,k),T.depthBuffer){let D=T.depthTexture,z=D&&D.isDepthTexture?D.type:null,N=v(T.stencilBuffer,z),ce=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=oe(T);ee(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,J,N,T.width,T.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,J,N,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,N,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,k)}else{let D=T.textures;for(let z=0;z<D.length;z++){let N=D[z],ce=s.convert(N.format,N.colorSpace),J=s.convert(N.type),fe=_(N.internalFormat,ce,J,N.colorSpace),Re=oe(T);R&&ee(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,fe,T.width,T.height):ee(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,fe,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,fe,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(k,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,k),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let D=n.get(T.depthTexture);D.__renderTarget=T,(!D.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),B(T.depthTexture,0);let z=D.__webglTexture,N=oe(T);if(T.depthTexture.format===fo)ee(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,z,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,z,0);else if(T.depthTexture.format===Io)ee(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,z,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,z,0);else throw new Error("Unknown depthTexture format")}function se(k){let T=n.get(k),R=k.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==k.depthTexture){let D=k.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),D){let z=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,D.removeEventListener("dispose",z)};D.addEventListener("dispose",z),T.__depthDisposeCallback=z}T.__boundDepthTexture=D}if(k.depthTexture&&!T.__autoAllocateDepthBuffer){if(R)throw new Error("target.depthTexture not supported in Cube render targets");let D=k.texture.mipmaps;D&&D.length>0?Me(T.__webglFramebuffer[0],k):Me(T.__webglFramebuffer,k)}else if(R){T.__webglDepthbuffer=[];for(let D=0;D<6;D++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[D]),T.__webglDepthbuffer[D]===void 0)T.__webglDepthbuffer[D]=i.createRenderbuffer(),be(T.__webglDepthbuffer[D],k,!1);else{let z=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,N=T.__webglDepthbuffer[D];i.bindRenderbuffer(i.RENDERBUFFER,N),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,N)}}else{let D=k.texture.mipmaps;if(D&&D.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),be(T.__webglDepthbuffer,k,!1);else{let z=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,N=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,N),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,N)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(k,T,R){let D=n.get(k);T!==void 0&&he(D.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),R!==void 0&&se(k)}function I(k){let T=k.texture,R=n.get(k),D=n.get(T);k.addEventListener("dispose",A);let z=k.textures,N=k.isWebGLCubeRenderTarget===!0,ce=z.length>1;if(ce||(D.__webglTexture===void 0&&(D.__webglTexture=i.createTexture()),D.__version=T.version,o.memory.textures++),N){R.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps&&T.mipmaps.length>0){R.__webglFramebuffer[J]=[];for(let fe=0;fe<T.mipmaps.length;fe++)R.__webglFramebuffer[J][fe]=i.createFramebuffer()}else R.__webglFramebuffer[J]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){R.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)R.__webglFramebuffer[J]=i.createFramebuffer()}else R.__webglFramebuffer=i.createFramebuffer();if(ce)for(let J=0,fe=z.length;J<fe;J++){let Re=n.get(z[J]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(k.samples>0&&ee(k)===!1){R.__webglMultisampledFramebuffer=i.createFramebuffer(),R.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let J=0;J<z.length;J++){let fe=z[J];R.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,R.__webglColorRenderbuffer[J]);let Re=s.convert(fe.format,fe.colorSpace),de=s.convert(fe.type),Te=_(fe.internalFormat,Re,de,fe.colorSpace,k.isXRRenderTarget===!0),Ye=oe(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye,Te,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,R.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(R.__webglDepthRenderbuffer=i.createRenderbuffer(),be(R.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(N){t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture),Q(i.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps&&T.mipmaps.length>0)for(let fe=0;fe<T.mipmaps.length;fe++)he(R.__webglFramebuffer[J][fe],k,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,fe);else he(R.__webglFramebuffer[J],k,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);g(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ce){for(let J=0,fe=z.length;J<fe;J++){let Re=z[J],de=n.get(Re),Te=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Te=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,de.__webglTexture),Q(Te,Re),he(R.__webglFramebuffer,k,Re,i.COLOR_ATTACHMENT0+J,Te,0),g(Re)&&p(Te)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(J=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,D.__webglTexture),Q(J,T),T.mipmaps&&T.mipmaps.length>0)for(let fe=0;fe<T.mipmaps.length;fe++)he(R.__webglFramebuffer[fe],k,T,i.COLOR_ATTACHMENT0,J,fe);else he(R.__webglFramebuffer,k,T,i.COLOR_ATTACHMENT0,J,0);g(T)&&p(J),t.unbindTexture()}k.depthBuffer&&se(k)}function Fe(k){let T=k.textures;for(let R=0,D=T.length;R<D;R++){let z=T[R];if(g(z)){let N=y(k),ce=n.get(z).__webglTexture;t.bindTexture(N,ce),p(N),t.unbindTexture()}}}let ve=[],we=[];function ye(k){if(k.samples>0){if(ee(k)===!1){let T=k.textures,R=k.width,D=k.height,z=i.COLOR_BUFFER_BIT,N=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(k),J=T.length>1;if(J)for(let Re=0;Re<T.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer);let fe=k.texture.mipmaps;fe&&fe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let Re=0;Re<T.length;Re++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(z|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(z|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[Re]);let de=n.get(T[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,de,0)}i.blitFramebuffer(0,0,R,D,0,0,R,D,z,i.NEAREST),l===!0&&(ve.length=0,we.length=0,ve.push(i.COLOR_ATTACHMENT0+Re),k.depthBuffer&&k.resolveDepthBuffer===!1&&(ve.push(N),we.push(N),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,we)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let Re=0;Re<T.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,ce.__webglColorRenderbuffer[Re]);let de=n.get(T[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,de,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){let T=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function oe(k){return Math.min(r.maxSamples,k.samples)}function ee(k){let T=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function le(k){let T=o.render.frame;u.get(k)!==T&&(u.set(k,T),k.update())}function Ee(k,T){let R=k.colorSpace,D=k.format,z=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||R!==Mn&&R!==Mr&&(It.getTransfer(R)===zt?(D!==jt||z!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",R)),T}function Ie(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=F,this.setTexture2D=B,this.setTexture2DArray=U,this.setTexture3D=H,this.setTextureCube=O,this.rebindTextures=Pe,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Fe,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=he,this.useMultisampledRTT=ee}function pb(i,e){function t(n,r=Mr){let s,o=It.getTransfer(r);if(n===ei)return i.UNSIGNED_BYTE;if(n===Fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jh)return i.BYTE;if(n===ef)return i.SHORT;if(n===Ro)return i.UNSIGNED_SHORT;if(n===Dc)return i.INT;if(n===Hr)return i.UNSIGNED_INT;if(n===en)return i.FLOAT;if(n===Gr)return i.HALF_FLOAT;if(n===rf)return i.ALPHA;if(n===sf)return i.RGB;if(n===jt)return i.RGBA;if(n===fo)return i.DEPTH_COMPONENT;if(n===Io)return i.DEPTH_STENCIL;if(n===Nc)return i.RED;if(n===Oc)return i.RED_INTEGER;if(n===of)return i.RG;if(n===Bc)return i.RG_INTEGER;if(n===zc)return i.RGBA_INTEGER;if(n===$a||n===Ka||n===Qa||n===Za)if(o===zt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===$a)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Za)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===$a)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ka)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Za)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vc||n===Hc||n===Gc||n===Wc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Vc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Hc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qc||n===Xc||n===Yc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===qc||n===Xc)return o===zt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Yc)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$c||n===Kc||n===Qc||n===Zc||n===jc||n===Jc||n===eu||n===tu||n===nu||n===iu||n===ru||n===su||n===ou||n===au)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===$c)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kc)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qc)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zc)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jc)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jc)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===eu)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tu)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nu)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===iu)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ru)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===su)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ou)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===au)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lu||n===cu||n===uu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===lu)return o===zt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hu||n===fu||n===du||n===pu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===hu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===fu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===du)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Po?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var mb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gb=`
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

}`,Rf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new La(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fn({vertexShader:mb,fragmentShader:gb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pf=class extends Wi{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Rf,p={},y=t.getContextAttributes(),_=null,v=null,S=[],w=[],A=new Be,E=null,b=new $t;b.viewport=new Ft;let M=new $t;M.viewport=new Ft;let C=[b,M],F=new vc,V=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Y=S[$];return Y===void 0&&(Y=new yo,S[$]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function($){let Y=S[$];return Y===void 0&&(Y=new yo,S[$]=Y),Y.getGripSpace()},this.getHand=function($){let Y=S[$];return Y===void 0&&(Y=new yo,S[$]=Y),Y.getHandSpace()};function B($){let Y=w.indexOf($.inputSource);if(Y===-1)return;let he=S[Y];he!==void 0&&(he.update($.inputSource,$.frame,c||o),he.dispatchEvent({type:$.type,data:$.inputSource}))}function U(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",H);for(let $=0;$<S.length;$++){let Y=w[$];Y!==null&&(w[$]=null,S[$].disconnect(Y))}V=null,W=null,g.reset();for(let $ in p)delete p[$];e.setRenderTarget(_),d=null,f=null,h=null,r=null,v=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",U),r.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,be=null,Me=null;y.depth&&(Me=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=y.stencil?Io:fo,be=y.stencil?Po:Hr);let se={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(se),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new ui(f.textureWidth,f.textureHeight,{format:jt,type:ei,depthTexture:new ws(f.textureWidth,f.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let he={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,he),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new ui(d.framebufferWidth,d.framebufferHeight,{format:jt,type:ei,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),pe.setContext(r),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H($){for(let Y=0;Y<$.removed.length;Y++){let he=$.removed[Y],be=w.indexOf(he);be>=0&&(w[be]=null,S[be].disconnect(he))}for(let Y=0;Y<$.added.length;Y++){let he=$.added[Y],be=w.indexOf(he);if(be===-1){for(let se=0;se<S.length;se++)if(se>=w.length){w.push(he),be=se;break}else if(w[se]===null){w[se]=he,be=se;break}if(be===-1)break}let Me=S[be];Me&&Me.connect(he)}}let O=new L,ne=new L;function re($,Y,he){O.setFromMatrixPosition(Y.matrixWorld),ne.setFromMatrixPosition(he.matrixWorld);let be=O.distanceTo(ne),Me=Y.projectionMatrix.elements,se=he.projectionMatrix.elements,Pe=Me[14]/(Me[10]-1),I=Me[14]/(Me[10]+1),Fe=(Me[9]+1)/Me[5],ve=(Me[9]-1)/Me[5],we=(Me[8]-1)/Me[0],ye=(se[8]+1)/se[0],oe=Pe*we,ee=Pe*ye,le=be/(-we+ye),Ee=le*-we;if(Y.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ee),$.translateZ(le),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Me[10]===-1)$.projectionMatrix.copy(Y.projectionMatrix),$.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let Ie=Pe+le,k=I+le,T=oe-Ee,R=ee+(be-Ee),D=Fe*I/k*Ie,z=ve*I/k*Ie;$.projectionMatrix.makePerspective(T,R,D,z,Ie,k),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function me($,Y){Y===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Y.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let Y=$.near,he=$.far;g.texture!==null&&(g.depthNear>0&&(Y=g.depthNear),g.depthFar>0&&(he=g.depthFar)),F.near=M.near=b.near=Y,F.far=M.far=b.far=he,(V!==F.near||W!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),V=F.near,W=F.far),F.layers.mask=$.layers.mask|6,b.layers.mask=F.layers.mask&3,M.layers.mask=F.layers.mask&5;let be=$.parent,Me=F.cameras;me(F,be);for(let se=0;se<Me.length;se++)me(Me[se],be);Me.length===2?re(F,b,M):F.projectionMatrix.copy(b.projectionMatrix),Q($,F,be)};function Q($,Y,he){he===null?$.matrix.copy(Y.matrixWorld):($.matrix.copy(he.matrixWorld),$.matrix.invert(),$.matrix.multiply(Y.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Y.projectionMatrix),$.projectionMatrixInverse.copy(Y.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=bs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function($){return p[$]};let Le=null;function Se($,Y){if(u=Y.getViewerPose(c||o),m=Y,u!==null){let he=u.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let be=!1;he.length!==F.cameras.length&&(F.cameras.length=0,be=!0);for(let I=0;I<he.length;I++){let Fe=he[I],ve=null;if(d!==null)ve=d.getViewport(Fe);else{let ye=h.getViewSubImage(f,Fe);ve=ye.viewport,I===0&&(e.setRenderTargetTextures(v,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(v))}let we=C[I];we===void 0&&(we=new $t,we.layers.enable(I),we.viewport=new Ft,C[I]=we),we.matrix.fromArray(Fe.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(Fe.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(ve.x,ve.y,ve.width,ve.height),I===0&&(F.matrix.copy(we.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),be===!0&&F.cameras.push(we)}let Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let I=h.getDepthInformation(he[0]);I&&I.isValid&&I.texture&&g.init(I,r.renderState)}if(Me&&Me.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let I=0;I<he.length;I++){let Fe=he[I].camera;if(Fe){let ve=p[Fe];ve||(ve=new La,p[Fe]=ve);let we=h.getCameraImage(Fe);ve.sourceTexture=we}}}}for(let he=0;he<S.length;he++){let be=w[he],Me=S[he];be!==null&&Me!==void 0&&Me.update(be,Y,c||o)}Le&&Le($,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),m=null}let pe=new Gm;pe.setAnimationLoop(Se),this.setAnimationLoop=function($){Le=$},this.dispose=function(){}}},Ds=new vt,xb=new nt;function yb(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,ff(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,y,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),h(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,y,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Bn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Bn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let y=e.get(p),_=y.envMap,v=y.envMapRotation;_&&(g.envMap.value=_,Ds.copy(v),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),g.envMapRotation.value.setFromMatrix4(xb.makeRotationFromEuler(Ds)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,y,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Bn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function vb(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function c(y,_){let v=r[y.id];v===void 0&&(m(y),v=u(y),r[y.id]=v,y.addEventListener("dispose",g));let S=_.program;n.updateUBOMapping(y,S);let w=e.render.frame;s[y.id]!==w&&(f(y),s[y.id]=w)}function u(y){let _=h();y.__bindingPointIndex=_;let v=i.createBuffer(),S=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=r[y.id],v=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,A=v.length;w<A;w++){let E=Array.isArray(v[w])?v[w]:[v[w]];for(let b=0,M=E.length;b<M;b++){let C=E[b];if(d(C,w,b,S)===!0){let F=C.__offset,V=Array.isArray(C.value)?C.value:[C.value],W=0;for(let B=0;B<V.length;B++){let U=V[B],H=x(U);typeof U=="number"||typeof U=="boolean"?(C.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,F+W,C.__data)):U.isMatrix3?(C.__data[0]=U.elements[0],C.__data[1]=U.elements[1],C.__data[2]=U.elements[2],C.__data[3]=0,C.__data[4]=U.elements[3],C.__data[5]=U.elements[4],C.__data[6]=U.elements[5],C.__data[7]=0,C.__data[8]=U.elements[6],C.__data[9]=U.elements[7],C.__data[10]=U.elements[8],C.__data[11]=0):(U.toArray(C.__data,W),W+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,v,S){let w=y.value,A=_+"_"+v;if(S[A]===void 0)return typeof w=="number"||typeof w=="boolean"?S[A]=w:S[A]=w.clone(),!0;{let E=S[A];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return S[A]=w,!0}else if(E.equals(w)===!1)return E.copy(w),!0}return!1}function m(y){let _=y.uniforms,v=0,S=16;for(let A=0,E=_.length;A<E;A++){let b=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,C=b.length;M<C;M++){let F=b[M],V=Array.isArray(F.value)?F.value:[F.value];for(let W=0,B=V.length;W<B;W++){let U=V[W],H=x(U),O=v%S,ne=O%H.boundary,re=O+ne;v+=ne,re!==0&&S-re<H.storage&&(v+=S-re),F.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=v,v+=H.storage}}}let w=v%S;return w>0&&(v+=S-w),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function p(){for(let y in r)i.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var bu=class{constructor(e={}){let{canvas:t=dm(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=br,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,S=!1;this._outputColorSpace=Tt;let w=0,A=0,E=null,b=-1,M=null,C=new Ft,F=new Ft,V=null,W=new ot(0),B=0,U=t.width,H=t.height,O=1,ne=null,re=null,me=new Ft(0,0,U,H),Q=new Ft(0,0,U,H),Le=!1,Se=new dr,pe=!1,$=!1,Y=new nt,he=new L,be=new Ft,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function Pe(){return E===null?O:1}let I=n;function Fe(P,X){return t.getContext(P,X)}try{let P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",ge,!1),I===null){let X="webgl2";if(I=Fe(X,P),I===null)throw Fe(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ve,we,ye,oe,ee,le,Ee,Ie,k,T,R,D,z,N,ce,J,fe,Re,de,Te,Ye,ze,Ne,et;function G(){ve=new Nv(I),ve.init(),ze=new pb(I,ve),we=new Pv(I,ve,e,ze),ye=new fb(I,ve),we.reversedDepthBuffer&&f&&ye.buffers.depth.setReversed(!0),oe=new zv(I),ee=new J_,le=new db(I,ve,ye,ee,we,ze,oe),Ee=new kv(v),Ie=new Uv(v),k=new Xx(I),Ne=new Cv(I,k),T=new Ov(I,k,oe,Ne),R=new Hv(I,T,k,oe),de=new Vv(I,we,le),J=new Iv(ee),D=new j_(v,Ee,Ie,ve,we,Ne,J),z=new yb(v,ee),N=new tb,ce=new ab(ve),Re=new Ev(v,Ee,Ie,ye,R,d,l),fe=new ub(v,R,we),et=new vb(I,oe,we,ye),Te=new Rv(I,ve,oe),Ye=new Bv(I,ve,oe),oe.programs=D.programs,v.capabilities=we,v.extensions=ve,v.properties=ee,v.renderLists=N,v.shadowMap=fe,v.state=ye,v.info=oe}G();let Ce=new Pf(v,I);this.xr=Ce,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let P=ve.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ve.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(P){P!==void 0&&(O=P,this.setSize(U,H,!1))},this.getSize=function(P){return P.set(U,H)},this.setSize=function(P,X,ae=!0){if(Ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=P,H=X,t.width=Math.floor(P*O),t.height=Math.floor(X*O),ae===!0&&(t.style.width=P+"px",t.style.height=X+"px"),this.setViewport(0,0,P,X)},this.getDrawingBufferSize=function(P){return P.set(U*O,H*O).floor()},this.setDrawingBufferSize=function(P,X,ae){U=P,H=X,O=ae,t.width=Math.floor(P*ae),t.height=Math.floor(X*ae),this.setViewport(0,0,P,X)},this.getCurrentViewport=function(P){return P.copy(C)},this.getViewport=function(P){return P.copy(me)},this.setViewport=function(P,X,ae,ue){P.isVector4?me.set(P.x,P.y,P.z,P.w):me.set(P,X,ae,ue),ye.viewport(C.copy(me).multiplyScalar(O).round())},this.getScissor=function(P){return P.copy(Q)},this.setScissor=function(P,X,ae,ue){P.isVector4?Q.set(P.x,P.y,P.z,P.w):Q.set(P,X,ae,ue),ye.scissor(F.copy(Q).multiplyScalar(O).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(P){ye.setScissorTest(Le=P)},this.setOpaqueSort=function(P){ne=P},this.setTransparentSort=function(P){re=P},this.getClearColor=function(P){return P.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(P=!0,X=!0,ae=!0){let ue=0;if(P){let K=!1;if(E!==null){let Ue=E.texture.format;K=Ue===zc||Ue===Bc||Ue===Oc}if(K){let Ue=E.texture.type,We=Ue===ei||Ue===Hr||Ue===Ro||Ue===Po||Ue===Fc||Ue===Uc,$e=Re.getClearColor(),Xe=Re.getClearAlpha(),ct=$e.r,ht=$e.g,rt=$e.b;We?(m[0]=ct,m[1]=ht,m[2]=rt,m[3]=Xe,I.clearBufferuiv(I.COLOR,0,m)):(x[0]=ct,x[1]=ht,x[2]=rt,x[3]=Xe,I.clearBufferiv(I.COLOR,0,x))}else ue|=I.COLOR_BUFFER_BIT}X&&(ue|=I.DEPTH_BUFFER_BIT),ae&&(ue|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Re.dispose(),N.dispose(),ce.dispose(),ee.dispose(),Ee.dispose(),Ie.dispose(),R.dispose(),Ne.dispose(),et.dispose(),D.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",bt),Ce.removeEventListener("sessionend",lt),gt.stop()};function De(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Oe(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let P=oe.autoReset,X=fe.enabled,ae=fe.autoUpdate,ue=fe.needsUpdate,K=fe.type;G(),oe.autoReset=P,fe.enabled=X,fe.autoUpdate=ae,fe.needsUpdate=ue,fe.type=K}function ge(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function xe(P){let X=P.target;X.removeEventListener("dispose",xe),Ve(X)}function Ve(P){ke(P),ee.remove(P)}function ke(P){let X=ee.get(P).programs;X!==void 0&&(X.forEach(function(ae){D.releaseProgram(ae)}),P.isShaderMaterial&&D.releaseShaderCache(P))}this.renderBufferDirect=function(P,X,ae,ue,K,Ue){X===null&&(X=Me);let We=K.isMesh&&K.matrixWorld.determinant()<0,$e=je(P,X,ae,ue,K);ye.setMaterial(ue,We);let Xe=ae.index,ct=1;if(ue.wireframe===!0){if(Xe=T.getWireframeAttribute(ae),Xe===void 0)return;ct=2}let ht=ae.drawRange,rt=ae.attributes.position,Ct=ht.start*ct,xt=(ht.start+ht.count)*ct;Ue!==null&&(Ct=Math.max(Ct,Ue.start*ct),xt=Math.min(xt,(Ue.start+Ue.count)*ct)),Xe!==null?(Ct=Math.max(Ct,0),xt=Math.min(xt,Xe.count)):rt!=null&&(Ct=Math.max(Ct,0),xt=Math.min(xt,rt.count));let q=xt-Ct;if(q<0||q===1/0)return;Ne.setup(K,ue,$e,ae,Xe);let ie,te=Te;if(Xe!==null&&(ie=k.get(Xe),te=Ye,te.setIndex(ie)),K.isMesh)ue.wireframe===!0?(ye.setLineWidth(ue.wireframeLinewidth*Pe()),te.setMode(I.LINES)):te.setMode(I.TRIANGLES);else if(K.isLine){let Ae=ue.linewidth;Ae===void 0&&(Ae=1),ye.setLineWidth(Ae*Pe()),K.isLineSegments?te.setMode(I.LINES):K.isLineLoop?te.setMode(I.LINE_LOOP):te.setMode(I.LINE_STRIP)}else K.isPoints?te.setMode(I.POINTS):K.isSprite&&te.setMode(I.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)mo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),te.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(ve.get("WEBGL_multi_draw"))te.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Ae=K._multiDrawStarts,He=K._multiDrawCounts,Ze=K._multiDrawCount,tn=Xe?k.get(Xe).bytesPerElement:1,bi=ee.get(ue).currentProgram.getUniforms();for(let Qn=0;Qn<Ze;Qn++)bi.setValue(I,"_gl_DrawID",Qn),te.render(Ae[Qn]/tn,He[Qn])}else if(K.isInstancedMesh)te.renderInstances(Ct,q,K.count);else if(ae.isInstancedBufferGeometry){let Ae=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,He=Math.min(ae.instanceCount,Ae);te.renderInstances(Ct,q,He)}else te.render(Ct,q)};function Qe(P,X,ae){P.transparent===!0&&P.side===wn&&P.forceSinglePass===!1?(P.side=Bn,P.needsUpdate=!0,qt(P,X,ae),P.side=Jn,P.needsUpdate=!0,qt(P,X,ae),P.side=wn):qt(P,X,ae)}this.compile=function(P,X,ae=null){ae===null&&(ae=P),p=ce.get(ae),p.init(X),_.push(p),ae.traverseVisible(function(K){K.isLight&&K.layers.test(X.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),P!==ae&&P.traverseVisible(function(K){K.isLight&&K.layers.test(X.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();let ue=new Set;return P.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ue=K.material;if(Ue)if(Array.isArray(Ue))for(let We=0;We<Ue.length;We++){let $e=Ue[We];Qe($e,ae,K),ue.add($e)}else Qe(Ue,ae,K),ue.add(Ue)}),p=_.pop(),ue},this.compileAsync=function(P,X,ae=null){let ue=this.compile(P,X,ae);return new Promise(K=>{function Ue(){if(ue.forEach(function(We){ee.get(We).currentProgram.isReady()&&ue.delete(We)}),ue.size===0){K(P);return}setTimeout(Ue,10)}ve.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let at=null;function Z(P){at&&at(P)}function bt(){gt.stop()}function lt(){gt.start()}let gt=new Gm;gt.setAnimationLoop(Z),typeof self<"u"&&gt.setContext(self),this.setAnimationLoop=function(P){at=P,Ce.setAnimationLoop(P),P===null?gt.stop():gt.start()},Ce.addEventListener("sessionstart",bt),Ce.addEventListener("sessionend",lt),this.render=function(P,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(X),X=Ce.getCamera()),P.isScene===!0&&P.onBeforeRender(v,P,X,E),p=ce.get(P,_.length),p.init(X),_.push(p),Y.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Se.setFromProjectionMatrix(Y,Ai,X.reversedDepth),$=this.localClippingEnabled,pe=J.init(this.clippingPlanes,$),g=N.get(P,y.length),g.init(),y.push(g),Ce.enabled===!0&&Ce.isPresenting===!0){let Ue=v.xr.getDepthSensingMesh();Ue!==null&&_e(Ue,X,-1/0,v.sortObjects)}_e(P,X,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ne,re),se=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,se&&Re.addToRenderList(g,P),this.info.render.frame++,pe===!0&&J.beginShadows();let ae=p.state.shadowsArray;fe.render(ae,P,X),pe===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset();let ue=g.opaque,K=g.transmissive;if(p.setupLights(),X.isArrayCamera){let Ue=X.cameras;if(K.length>0)for(let We=0,$e=Ue.length;We<$e;We++){let Xe=Ue[We];tt(ue,K,P,Xe)}se&&Re.render(P);for(let We=0,$e=Ue.length;We<$e;We++){let Xe=Ue[We];qe(g,P,Xe,Xe.viewport)}}else K.length>0&&tt(ue,K,P,X),se&&Re.render(P),qe(g,P,X);E!==null&&A===0&&(le.updateMultisampleRenderTarget(E),le.updateRenderTargetMipmap(E)),P.isScene===!0&&P.onAfterRender(v,P,X),Ne.resetDefaultState(),b=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],pe===!0&&J.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function _e(P,X,ae,ue){if(P.visible===!1)return;if(P.layers.test(X.layers)){if(P.isGroup)ae=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(X);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Se.intersectsSprite(P)){ue&&be.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Y);let We=R.update(P),$e=P.material;$e.visible&&g.push(P,We,$e,ae,be.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Se.intersectsObject(P))){let We=R.update(P),$e=P.material;if(ue&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),be.copy(P.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),be.copy(We.boundingSphere.center)),be.applyMatrix4(P.matrixWorld).applyMatrix4(Y)),Array.isArray($e)){let Xe=We.groups;for(let ct=0,ht=Xe.length;ct<ht;ct++){let rt=Xe[ct],Ct=$e[rt.materialIndex];Ct&&Ct.visible&&g.push(P,We,Ct,ae,be.z,rt)}}else $e.visible&&g.push(P,We,$e,ae,be.z,null)}}let Ue=P.children;for(let We=0,$e=Ue.length;We<$e;We++)_e(Ue[We],X,ae,ue)}function qe(P,X,ae,ue){let K=P.opaque,Ue=P.transmissive,We=P.transparent;p.setupLightsView(ae),pe===!0&&J.setGlobalState(v.clippingPlanes,ae),ue&&ye.viewport(C.copy(ue)),K.length>0&&mt(K,X,ae),Ue.length>0&&mt(Ue,X,ae),We.length>0&&mt(We,X,ae),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function tt(P,X,ae,ue){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ue.id]===void 0&&(p.state.transmissionRenderTarget[ue.id]=new ui(1,1,{generateMipmaps:!0,type:ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float")?Gr:ei,minFilter:Ii,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:It.workingColorSpace}));let Ue=p.state.transmissionRenderTarget[ue.id],We=ue.viewport||C;Ue.setSize(We.z*v.transmissionResolutionScale,We.w*v.transmissionResolutionScale);let $e=v.getRenderTarget(),Xe=v.getActiveCubeFace(),ct=v.getActiveMipmapLevel();v.setRenderTarget(Ue),v.getClearColor(W),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),se&&Re.render(ae);let ht=v.toneMapping;v.toneMapping=br;let rt=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),p.setupLightsView(ue),pe===!0&&J.setGlobalState(v.clippingPlanes,ue),mt(P,ae,ue),le.updateMultisampleRenderTarget(Ue),le.updateRenderTargetMipmap(Ue),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let xt=0,q=X.length;xt<q;xt++){let ie=X[xt],te=ie.object,Ae=ie.geometry,He=ie.material,Ze=ie.group;if(He.side===wn&&te.layers.test(ue.layers)){let tn=He.side;He.side=Bn,He.needsUpdate=!0,sn(te,ae,ue,Ae,He,Ze),He.side=tn,He.needsUpdate=!0,Ct=!0}}Ct===!0&&(le.updateMultisampleRenderTarget(Ue),le.updateRenderTargetMipmap(Ue))}v.setRenderTarget($e,Xe,ct),v.setClearColor(W,B),rt!==void 0&&(ue.viewport=rt),v.toneMapping=ht}function mt(P,X,ae){let ue=X.isScene===!0?X.overrideMaterial:null;for(let K=0,Ue=P.length;K<Ue;K++){let We=P[K],$e=We.object,Xe=We.geometry,ct=We.group,ht=We.material;ht.allowOverride===!0&&ue!==null&&(ht=ue),$e.layers.test(ae.layers)&&sn($e,X,ae,Xe,ht,ct)}}function sn(P,X,ae,ue,K,Ue){P.onBeforeRender(v,X,ae,ue,K,Ue),P.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),K.onBeforeRender(v,X,ae,ue,P,Ue),K.transparent===!0&&K.side===wn&&K.forceSinglePass===!1?(K.side=Bn,K.needsUpdate=!0,v.renderBufferDirect(ae,X,ue,K,P,Ue),K.side=Jn,K.needsUpdate=!0,v.renderBufferDirect(ae,X,ue,K,P,Ue),K.side=wn):v.renderBufferDirect(ae,X,ue,K,P,Ue),P.onAfterRender(v,X,ae,ue,K,Ue)}function qt(P,X,ae){X.isScene!==!0&&(X=Me);let ue=ee.get(P),K=p.state.lights,Ue=p.state.shadowsArray,We=K.state.version,$e=D.getParameters(P,K.state,Ue,X,ae),Xe=D.getProgramCacheKey($e),ct=ue.programs;ue.environment=P.isMeshStandardMaterial?X.environment:null,ue.fog=X.fog,ue.envMap=(P.isMeshStandardMaterial?Ie:Ee).get(P.envMap||ue.environment),ue.envMapRotation=ue.environment!==null&&P.envMap===null?X.environmentRotation:P.envMapRotation,ct===void 0&&(P.addEventListener("dispose",xe),ct=new Map,ue.programs=ct);let ht=ct.get(Xe);if(ht!==void 0){if(ue.currentProgram===ht&&ue.lightsStateVersion===We)return nr(P,$e),ht}else $e.uniforms=D.getUniforms(P),P.onBeforeCompile($e,v),ht=D.acquireProgram($e,Xe),ct.set(Xe,ht),ue.uniforms=$e.uniforms;let rt=ue.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(rt.clippingPlanes=J.uniform),nr(P,$e),ue.needsLights=_i(P),ue.lightsStateVersion=We,ue.needsLights&&(rt.ambientLightColor.value=K.state.ambient,rt.lightProbe.value=K.state.probe,rt.directionalLights.value=K.state.directional,rt.directionalLightShadows.value=K.state.directionalShadow,rt.spotLights.value=K.state.spot,rt.spotLightShadows.value=K.state.spotShadow,rt.rectAreaLights.value=K.state.rectArea,rt.ltc_1.value=K.state.rectAreaLTC1,rt.ltc_2.value=K.state.rectAreaLTC2,rt.pointLights.value=K.state.point,rt.pointLightShadows.value=K.state.pointShadow,rt.hemisphereLights.value=K.state.hemi,rt.directionalShadowMap.value=K.state.directionalShadowMap,rt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,rt.spotShadowMap.value=K.state.spotShadowMap,rt.spotLightMatrix.value=K.state.spotLightMatrix,rt.spotLightMap.value=K.state.spotLightMap,rt.pointShadowMap.value=K.state.pointShadowMap,rt.pointShadowMatrix.value=K.state.pointShadowMatrix),ue.currentProgram=ht,ue.uniformsList=null,ht}function Un(P){if(P.uniformsList===null){let X=P.currentProgram.getUniforms();P.uniformsList=Fo.seqWithValue(X.seq,P.uniforms)}return P.uniformsList}function nr(P,X){let ae=ee.get(P);ae.outputColorSpace=X.outputColorSpace,ae.batching=X.batching,ae.batchingColor=X.batchingColor,ae.instancing=X.instancing,ae.instancingColor=X.instancingColor,ae.instancingMorph=X.instancingMorph,ae.skinning=X.skinning,ae.morphTargets=X.morphTargets,ae.morphNormals=X.morphNormals,ae.morphColors=X.morphColors,ae.morphTargetsCount=X.morphTargetsCount,ae.numClippingPlanes=X.numClippingPlanes,ae.numIntersection=X.numClipIntersection,ae.vertexAlphas=X.vertexAlphas,ae.vertexTangents=X.vertexTangents,ae.toneMapping=X.toneMapping}function je(P,X,ae,ue,K){X.isScene!==!0&&(X=Me),le.resetTextureUnits();let Ue=X.fog,We=ue.isMeshStandardMaterial?X.environment:null,$e=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Mn,Xe=(ue.isMeshStandardMaterial?Ie:Ee).get(ue.envMap||We),ct=ue.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,ht=!!ae.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),rt=!!ae.morphAttributes.position,Ct=!!ae.morphAttributes.normal,xt=!!ae.morphAttributes.color,q=br;ue.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(q=v.toneMapping);let ie=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,te=ie!==void 0?ie.length:0,Ae=ee.get(ue),He=p.state.lights;if(pe===!0&&($===!0||P!==M)){let Nn=P===M&&ue.id===b;J.setState(ue,P,Nn)}let Ze=!1;ue.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==He.state.version||Ae.outputColorSpace!==$e||K.isBatchedMesh&&Ae.batching===!1||!K.isBatchedMesh&&Ae.batching===!0||K.isBatchedMesh&&Ae.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Ae.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Ae.instancing===!1||!K.isInstancedMesh&&Ae.instancing===!0||K.isSkinnedMesh&&Ae.skinning===!1||!K.isSkinnedMesh&&Ae.skinning===!0||K.isInstancedMesh&&Ae.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ae.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ae.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ae.instancingMorph===!1&&K.morphTexture!==null||Ae.envMap!==Xe||ue.fog===!0&&Ae.fog!==Ue||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==J.numPlanes||Ae.numIntersection!==J.numIntersection)||Ae.vertexAlphas!==ct||Ae.vertexTangents!==ht||Ae.morphTargets!==rt||Ae.morphNormals!==Ct||Ae.morphColors!==xt||Ae.toneMapping!==q||Ae.morphTargetsCount!==te)&&(Ze=!0):(Ze=!0,Ae.__version=ue.version);let tn=Ae.currentProgram;Ze===!0&&(tn=qt(ue,X,K));let bi=!1,Qn=!1,ia=!1,Qt=tn.getUniforms(),ai=Ae.uniforms;if(ye.useProgram(tn.program)&&(bi=!0,Qn=!0,ia=!0),ue.id!==b&&(b=ue.id,Qn=!0),bi||M!==P){ye.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Qt.setValue(I,"projectionMatrix",P.projectionMatrix),Qt.setValue(I,"viewMatrix",P.matrixWorldInverse);let Hn=Qt.map.cameraPosition;Hn!==void 0&&Hn.setValue(I,he.setFromMatrixPosition(P.matrixWorld)),we.logarithmicDepthBuffer&&Qt.setValue(I,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&Qt.setValue(I,"isOrthographic",P.isOrthographicCamera===!0),M!==P&&(M=P,Qn=!0,ia=!0)}if(K.isSkinnedMesh){Qt.setOptional(I,K,"bindMatrix"),Qt.setOptional(I,K,"bindMatrixInverse");let Nn=K.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),Qt.setValue(I,"boneTexture",Nn.boneTexture,le))}K.isBatchedMesh&&(Qt.setOptional(I,K,"batchingTexture"),Qt.setValue(I,"batchingTexture",K._matricesTexture,le),Qt.setOptional(I,K,"batchingIdTexture"),Qt.setValue(I,"batchingIdTexture",K._indirectTexture,le),Qt.setOptional(I,K,"batchingColorTexture"),K._colorsTexture!==null&&Qt.setValue(I,"batchingColorTexture",K._colorsTexture,le));let li=ae.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&de.update(K,ae,tn),(Qn||Ae.receiveShadow!==K.receiveShadow)&&(Ae.receiveShadow=K.receiveShadow,Qt.setValue(I,"receiveShadow",K.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(ai.envMap.value=Xe,ai.flipEnvMap.value=Xe.isCubeTexture&&Xe.isRenderTargetTexture===!1?-1:1),ue.isMeshStandardMaterial&&ue.envMap===null&&X.environment!==null&&(ai.envMapIntensity.value=X.environmentIntensity),Qn&&(Qt.setValue(I,"toneMappingExposure",v.toneMappingExposure),Ae.needsLights&&Xs(ai,ia),Ue&&ue.fog===!0&&z.refreshFogUniforms(ai,Ue),z.refreshMaterialUniforms(ai,ue,O,H,p.state.transmissionRenderTarget[P.id]),Fo.upload(I,Un(Ae),ai,le)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(Fo.upload(I,Un(Ae),ai,le),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&Qt.setValue(I,"center",K.center),Qt.setValue(I,"modelViewMatrix",K.modelViewMatrix),Qt.setValue(I,"normalMatrix",K.normalMatrix),Qt.setValue(I,"modelMatrix",K.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){let Nn=ue.uniformsGroups;for(let Hn=0,oh=Nn.length;Hn<oh;Hn++){let us=Nn[Hn];et.update(us,tn),et.bind(us,tn)}}return tn}function Xs(P,X){P.ambientLightColor.needsUpdate=X,P.lightProbe.needsUpdate=X,P.directionalLights.needsUpdate=X,P.directionalLightShadows.needsUpdate=X,P.pointLights.needsUpdate=X,P.pointLightShadows.needsUpdate=X,P.spotLights.needsUpdate=X,P.spotLightShadows.needsUpdate=X,P.rectAreaLights.needsUpdate=X,P.hemisphereLights.needsUpdate=X}function _i(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(P,X,ae){let ue=ee.get(P);ue.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ue.__autoAllocateDepthBuffer===!1&&(ue.__useRenderToTexture=!1),ee.get(P.texture).__webglTexture=X,ee.get(P.depthTexture).__webglTexture=ue.__autoAllocateDepthBuffer?void 0:ae,ue.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,X){let ae=ee.get(P);ae.__webglFramebuffer=X,ae.__useDefaultFramebuffer=X===void 0};let ir=I.createFramebuffer();this.setRenderTarget=function(P,X=0,ae=0){E=P,w=X,A=ae;let ue=!0,K=null,Ue=!1,We=!1;if(P){let Xe=ee.get(P);if(Xe.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(I.FRAMEBUFFER,null),ue=!1;else if(Xe.__webglFramebuffer===void 0)le.setupRenderTarget(P);else if(Xe.__hasExternalTextures)le.rebindTextures(P,ee.get(P.texture).__webglTexture,ee.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let rt=P.depthTexture;if(Xe.__boundDepthTexture!==rt){if(rt!==null&&ee.has(rt)&&(P.width!==rt.image.width||P.height!==rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(P)}}let ct=P.texture;(ct.isData3DTexture||ct.isDataArrayTexture||ct.isCompressedArrayTexture)&&(We=!0);let ht=ee.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ht[X])?K=ht[X][ae]:K=ht[X],Ue=!0):P.samples>0&&le.useMultisampledRTT(P)===!1?K=ee.get(P).__webglMultisampledFramebuffer:Array.isArray(ht)?K=ht[ae]:K=ht,C.copy(P.viewport),F.copy(P.scissor),V=P.scissorTest}else C.copy(me).multiplyScalar(O).floor(),F.copy(Q).multiplyScalar(O).floor(),V=Le;if(ae!==0&&(K=ir),ye.bindFramebuffer(I.FRAMEBUFFER,K)&&ue&&ye.drawBuffers(P,K),ye.viewport(C),ye.scissor(F),ye.setScissorTest(V),Ue){let Xe=ee.get(P.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+X,Xe.__webglTexture,ae)}else if(We){let Xe=X;for(let ct=0;ct<P.textures.length;ct++){let ht=ee.get(P.textures[ct]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+ct,ht.__webglTexture,ae,Xe)}}else if(P!==null&&ae!==0){let Xe=ee.get(P.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Xe.__webglTexture,ae)}b=-1},this.readRenderTargetPixels=function(P,X,ae,ue,K,Ue,We,$e=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=ee.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&We!==void 0&&(Xe=Xe[We]),Xe){ye.bindFramebuffer(I.FRAMEBUFFER,Xe);try{let ct=P.textures[$e],ht=ct.format,rt=ct.type;if(!we.textureFormatReadable(ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!we.textureTypeReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=P.width-ue&&ae>=0&&ae<=P.height-K&&(P.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+$e),I.readPixels(X,ae,ue,K,ze.convert(ht),ze.convert(rt),Ue))}finally{let ct=E!==null?ee.get(E).__webglFramebuffer:null;ye.bindFramebuffer(I.FRAMEBUFFER,ct)}}},this.readRenderTargetPixelsAsync=async function(P,X,ae,ue,K,Ue,We,$e=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=ee.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&We!==void 0&&(Xe=Xe[We]),Xe)if(X>=0&&X<=P.width-ue&&ae>=0&&ae<=P.height-K){ye.bindFramebuffer(I.FRAMEBUFFER,Xe);let ct=P.textures[$e],ht=ct.format,rt=ct.type;if(!we.textureFormatReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!we.textureTypeReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ct=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ct),I.bufferData(I.PIXEL_PACK_BUFFER,Ue.byteLength,I.STREAM_READ),P.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+$e),I.readPixels(X,ae,ue,K,ze.convert(ht),ze.convert(rt),0);let xt=E!==null?ee.get(E).__webglFramebuffer:null;ye.bindFramebuffer(I.FRAMEBUFFER,xt);let q=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await pm(I,q,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ct),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Ue),I.deleteBuffer(Ct),I.deleteSync(q),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,X=null,ae=0){let ue=Math.pow(2,-ae),K=Math.floor(P.image.width*ue),Ue=Math.floor(P.image.height*ue),We=X!==null?X.x:0,$e=X!==null?X.y:0;le.setTexture2D(P,0),I.copyTexSubImage2D(I.TEXTURE_2D,ae,0,0,We,$e,K,Ue),ye.unbindTexture()};let Rr=I.createFramebuffer(),Vn=I.createFramebuffer();this.copyTextureToTexture=function(P,X,ae=null,ue=null,K=0,Ue=null){Ue===null&&(K!==0?(mo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ue=K,K=0):Ue=0);let We,$e,Xe,ct,ht,rt,Ct,xt,q,ie=P.isCompressedTexture?P.mipmaps[Ue]:P.image;if(ae!==null)We=ae.max.x-ae.min.x,$e=ae.max.y-ae.min.y,Xe=ae.isBox3?ae.max.z-ae.min.z:1,ct=ae.min.x,ht=ae.min.y,rt=ae.isBox3?ae.min.z:0;else{let li=Math.pow(2,-K);We=Math.floor(ie.width*li),$e=Math.floor(ie.height*li),P.isDataArrayTexture?Xe=ie.depth:P.isData3DTexture?Xe=Math.floor(ie.depth*li):Xe=1,ct=0,ht=0,rt=0}ue!==null?(Ct=ue.x,xt=ue.y,q=ue.z):(Ct=0,xt=0,q=0);let te=ze.convert(X.format),Ae=ze.convert(X.type),He;X.isData3DTexture?(le.setTexture3D(X,0),He=I.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(le.setTexture2DArray(X,0),He=I.TEXTURE_2D_ARRAY):(le.setTexture2D(X,0),He=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,X.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,X.unpackAlignment);let Ze=I.getParameter(I.UNPACK_ROW_LENGTH),tn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),bi=I.getParameter(I.UNPACK_SKIP_PIXELS),Qn=I.getParameter(I.UNPACK_SKIP_ROWS),ia=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ie.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ie.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ct),I.pixelStorei(I.UNPACK_SKIP_ROWS,ht),I.pixelStorei(I.UNPACK_SKIP_IMAGES,rt);let Qt=P.isDataArrayTexture||P.isData3DTexture,ai=X.isDataArrayTexture||X.isData3DTexture;if(P.isDepthTexture){let li=ee.get(P),Nn=ee.get(X),Hn=ee.get(li.__renderTarget),oh=ee.get(Nn.__renderTarget);ye.bindFramebuffer(I.READ_FRAMEBUFFER,Hn.__webglFramebuffer),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,oh.__webglFramebuffer);for(let us=0;us<Xe;us++)Qt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ee.get(P).__webglTexture,K,rt+us),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ee.get(X).__webglTexture,Ue,q+us)),I.blitFramebuffer(ct,ht,We,$e,Ct,xt,We,$e,I.DEPTH_BUFFER_BIT,I.NEAREST);ye.bindFramebuffer(I.READ_FRAMEBUFFER,null),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(K!==0||P.isRenderTargetTexture||ee.has(P)){let li=ee.get(P),Nn=ee.get(X);ye.bindFramebuffer(I.READ_FRAMEBUFFER,Rr),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,Vn);for(let Hn=0;Hn<Xe;Hn++)Qt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,li.__webglTexture,K,rt+Hn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,li.__webglTexture,K),ai?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Nn.__webglTexture,Ue,q+Hn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Nn.__webglTexture,Ue),K!==0?I.blitFramebuffer(ct,ht,We,$e,Ct,xt,We,$e,I.COLOR_BUFFER_BIT,I.NEAREST):ai?I.copyTexSubImage3D(He,Ue,Ct,xt,q+Hn,ct,ht,We,$e):I.copyTexSubImage2D(He,Ue,Ct,xt,ct,ht,We,$e);ye.bindFramebuffer(I.READ_FRAMEBUFFER,null),ye.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ai?P.isDataTexture||P.isData3DTexture?I.texSubImage3D(He,Ue,Ct,xt,q,We,$e,Xe,te,Ae,ie.data):X.isCompressedArrayTexture?I.compressedTexSubImage3D(He,Ue,Ct,xt,q,We,$e,Xe,te,ie.data):I.texSubImage3D(He,Ue,Ct,xt,q,We,$e,Xe,te,Ae,ie):P.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Ue,Ct,xt,We,$e,te,Ae,ie.data):P.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Ue,Ct,xt,ie.width,ie.height,te,ie.data):I.texSubImage2D(I.TEXTURE_2D,Ue,Ct,xt,We,$e,te,Ae,ie);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ze),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,tn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,bi),I.pixelStorei(I.UNPACK_SKIP_ROWS,Qn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ia),Ue===0&&X.generateMipmaps&&I.generateMipmap(He),ye.unbindTexture()},this.initRenderTarget=function(P){ee.get(P).__webglFramebuffer===void 0&&le.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?le.setTextureCube(P,0):P.isData3DTexture?le.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?le.setTexture2DArray(P,0):le.setTexture2D(P,0),ye.unbindTexture()},this.resetState=function(){w=0,A=0,E=null,ye.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}};var Tn=(...i)=>new L(...i),tl=new WeakMap;function $m(i,e){tl.has(i)||tl.set(i,e)}function Km(i,e){if(tl.has(i))return tl.get(i);i.computeBoundingBox();let t=i.boundingBox,n=t.getSize(Tn()),r=t.getCenter(Tn()),o=e==="oath"?8:e==="spine"||e==="mount"?n.length()>.4?4:2:/^(arm|fore|calf|leg|hoof)/.test(e)?2:1;if(o===1||n.length()<.14)return[{shell:i}];let{position:a}=i.attributes,l=i.index,c=[],u=["position","normal","uv"],h=i.attributes.bindPoint?[...u,"detail","sideUV","bindPoint"]:i.attributes.detail&&i.attributes.sideUV?[...u,"detail","sideUV"]:u,f=Array.from({length:a.count},(x,g)=>{let p=[];for(let y of h){let _=i.attributes[y];for(let v=0;v<_.itemSize;v++)p.push(_.getComponent(g,v))}return p});for(let x=0;x<(l?.count??a.count);x+=3)c.push([0,1,2].map(g=>f[l?l.getX(x+g):x+g]));let d=[];function m(x,g){if(!x.length)return;if(g===0){let E=function(b,M=u){let C=M.reduce((B,U)=>B+i.attributes[U].itemSize,0),F=new kt,V=new Ci(new Float32Array(b),C),W=0;for(let B of M){let U=i.attributes[B].itemSize;F.setAttribute(B,new hi(V,U,W)),W+=U}return F.computeBoundingBox(),F},w=[],A=[];for(let b of x)for(let M=2;M<b.length;M++)(b.cap?A:w).push(...b[0],...b[M-1],...b[M]);w.length&&d.push({shell:E(w,h),cap:A.length?E(A):null});return}let p=(g===3?Tn(.22,1,-.17):g===2?Tn(.92,.37,-.46):n.z>n.y?Tn(.29,-.32,1):Tn(-.38,1,.34)).normalize(),y=r.dot(p)+n.length()*(g===2?.021:-.024),_=w=>p.x*w[0]+p.y*w[1]+p.z*w[2]-y,v=[[],[]],S=[];for(let w of x){let A=w.map(_);if(A.every(M=>M>=0)){v[0].push(w);continue}if(A.every(M=>M<=0)){v[1].push(w);continue}let E=[[],[]],b=[];for(let M=0;M<w.length;M++){let C=w[M],F=(M+1)%w.length,V=w[F];if(A[M]>=0&&E[0].push(C),A[M]<=0&&E[1].push(C),A[M]===0&&b.push(C),A[M]*A[F]<0){let W=A[M]/(A[M]-A[F]),B=C.map((U,H)=>U+(V[H]-U)*W);E[0].push(B),E[1].push(B),b.push(B)}}b.length===2&&S.push(b),E.forEach((M,C)=>{M.cap=w.cap,v[C].push(M)})}if(S.length){let w=Tn();for(let[A,E]of S)w.add(Tn(...A)).add(Tn(...E));w.multiplyScalar(.5/S.length);for(let[A,E]of S)for(let b=0;b<2;b++){let M=p.clone().multiplyScalar(b?1:-1),C=[w,Tn(...A),Tn(...E)].map(F=>[...F.toArray(),...M.toArray(),F.x+F.y*.41,F.z+F.y*.52]);Tn(...A).sub(w).cross(Tn(...E).sub(w)).dot(M)<0&&C.reverse(),C.cap=!0,v[b].push(C)}}v.forEach(w=>m(w,g-1))}return m(c,Math.log2(o)),tl.set(i,d),d}function Su(i){i.traverseVisible(e=>{e.isMesh&&!e.material.transparent&&Km(e.geometry,e.parent.name)})}function Wr(i,e,t,n,r){i.awaken?.(),i.updateWorldMatrix(!0,!0);let s=i.fragmentRandom??Math.random,o=new Map,a=[],l=i.position,c=r||l.clone().setY(.68);i.traverseVisible(u=>{if(!u.isMesh||u.material.transparent)return;let h=u.parent.name;for(let f of Km(u.geometry,h)){let d=["diadem","blade","head"].includes(h),m=d&&o.get(u.parent);m||(m=new At,m.name=h,a.push(m),d&&o.set(u.parent,m));for(let[x,g]of[[f.shell,u.material],[f.cap,e]]){if(!x)continue;let p=new dt(x,g);p.castShadow=p.receiveShadow=!0,p.applyMatrix4(u.matrixWorld),f.contact&&(x===f.shell?p.contact=f.contact:p.interior=!0),m.add(p)}}});for(let u of a){new hn().setFromObject(u).getCenter(u.position);let f=u.position.clone().sub(c),d=f.length(),m=Math.exp(-d*3);for(let S of u.children)S.position.sub(u.position);let x=u.position.clone().sub(l).setY(0),g=Tn(t.z,0,-t.x),p=s()-.5,y=/^(hoof|calf)/.test(u.name);u.delay=r?Math.min(.32,d*.31)+(y?.065:0):d*.09,u.v=x.multiplyScalar(1.24).addScaledVector(t,.26+.69*m).addScaledVector(g,p*.43).addScaledVector(f.normalize(),.36*m),u.v.y=.04+.44*m+p*.14,u.spin=Tn(t.z,0,-t.x).multiplyScalar(1.6+m*4).add(Tn(p*5,s()*3-1.5,s()*4-2)),u.name==="blade"&&u.spin.multiplyScalar(1.35);let _=[],v=Tn();for(let S of u.children){if(S.updateMatrix(),S.interior)continue;if(S.contact){for(let A=0;A<S.contact.length;A+=3)v.fromArray(S.contact,A).applyMatrix4(S.matrix),_.push(v.x,v.y,v.z);continue}let w=S.geometry.attributes.position;for(let A=0;A<w.count;A++)v.fromBufferAttribute(w,A).applyMatrix4(S.matrix),_.push(v.x,v.y,v.z)}u.support=new Float32Array(_),n.add(u)}i.visible=!1}var _b=new nt;function qr(i,e,t){for(let n of t.children){let r=i;if(n.delay>0){if(n.delay-=i,n.delay>=0)continue;r=-n.delay}n.v.y-=r*9.8,n.position.addScaledVector(n.v,r),n.rotation.x+=n.spin.x*r,n.rotation.y+=n.spin.y*r,n.rotation.z+=n.spin.z*r;let s=_b.makeRotationFromQuaternion(n.quaternion).elements,o=n.support,a=0;for(let l=0;l<o.length;l+=3)a=Math.max(a,-(s[1]*o[l]+s[5]*o[l+1]+s[9]*o[l+2]));n.scale.setScalar(1-e),a*=n.scale.x,n.position.y<a&&(n.position.y=a,n.v.y=Math.abs(n.v.y)*.18,n.v.x*=.69,n.v.z*=.69,n.spin.multiplyScalar(.62))}}function wu(i){i.clear()}function Qm({array:i,stride:e,layout:t}){let n=new kt,r=new Ci(i,e);for(let[s,o,a]of t)n.setAttribute(s,new hi(r,o,a));return n.computeBoundingBox(),n.computeBoundingSphere(),n}function Zm(i){let e;try{e=new Worker("oath-worker.js");let t=[];e.onerror=()=>e.terminate(),e.onmessage=({data:{id:n,cuts:r}})=>{$m(t[n],r.map(({shell:s,cap:o,contact:a})=>({shell:Qm(s),cap:o&&Qm(o),contact:a}))),n===t.length-1&&e.terminate()};for(let n of"prbnq")for(let r of i.piece(n,"w").restPose.children){let s=r.geometry,o={};for(let a of["position","normal","uv","detail","sideUV"]){let l=s.attributes[a];l&&(l.isInterleavedBufferAttribute&&(l=l.clone()),o[a]={array:l.array,itemSize:l.itemSize,normalized:l.normalized})}e.postMessage({id:t.push(s)-1,attributes:o,index:s.index?.array})}}catch{e?.terminate()}}function jm(i){let{position:e,detail:t}=i.attributes,n=i.index.array,r=[],s=new Map;function o(c){let u=t.getX(c),h=Math.abs(e.getX(c)),f=e.getY(c),d=e.getZ(c),m=f>.125&&f<.143?"ankle":f>.229&&f<.247?"calf":null;return!m||h<.04||h>.142||Math.abs(d)>.1||![2,5].includes(u)?null:[Math.sign(e.getX(c)),m,u===5?"strap":"stud"].join("/")}for(let c=0;c<n.length;c+=3){let u=n[c],h=n[c+1],f=n[c+2],d=o(u);if(d!==o(h)||d!==o(f))throw Error("Unexpected boundary in pawn fittings");d?s.set(d,(s.get(d)||0)+1):r.push(u,h,f)}if(s.size!==8)throw Error("Expected two straps and studs on each leg");let a=i.clone().setIndex(r),l=a.attributes.detail;for(let c=0;c<e.count;c++){let u=e.getY(c);t.getX(c)===12&&(u>.106&&u<.143||u>.232&&u<.247)&&l.setY(c,Math.max(t.getY(c),u<.12?.83:.97))}return a}function Jm(i,e){let{position:t,detail:n}=i.attributes,r=i.index.array,s=Int32Array.from({length:t.count},(c,u)=>u);function o(c){for(;s[c]!==c;)s[c]=s[s[c]],c=s[c];return c}for(let c=0;c<r.length;c+=3){let u=o(r[c]);s[o(r[c+1])]=u,s[o(r[c+2])]=u}let a=new Map;for(let c=0;c<t.count;c++){let u=o(c);a.has(u)||a.set(u,[n.getX(c),1/0,-1/0,1/0,-1/0,1/0,-1/0]);let h=a.get(u);for(let[f,d]of[t.getX(c),t.getY(c),t.getZ(c)].entries())h[f*2+1]=Math.min(h[f*2+1],Math.round(d*1e3)),h[f*2+2]=Math.max(h[f*2+2],Math.round(d*1e3))}let l=new Map;for(let[c,[u,h,f,d,m,x,g]]of a){let p=0;if(e==="b"&&[11,22,25].includes(u)&&(p=1),e==="r"&&u===16&&h<0&&f>0&&m>830&&(p=1),e==="q"||e==="k"){let y=e==="k";y&&(u===21||u===11&&(d<450&&m>820||h<0&&f>0&&d>860&&d<900))&&(p=1),!y&&(u===11&&d<200&&m>740||u===13&&d<180&&m>740)&&(p=1),u===2&&(m-d>280||d<60||y&&h>-55&&f<70&&d>410&&m<870&&x>98)&&(p=1),(u===5||u===2&&h<-50&&g>128&&d>480&&m<830)&&(p=2),y&&u===11&&h<0&&f>0&&d>=480&&d<600&&(p=3),y&&u===24&&(p=1),p===0&&(u===1||u===11||u===13)&&d>690&&m<1120&&(h>45||f<-45)&&(p=3)}e==="k"&&u===11&&d<410&&m>1e3&&(h>150||f<-150)&&(p=4),e==="k"&&u===2&&d>360&&d<405&&m>680&&m<720&&(h>230||f<-230)&&(p=5),l.set(c,p)}for(let c=0;c<t.count;c++)n.setX(c,n.getX(c)+l.get(o(c))/16)}function Ln(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new kt,c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)h.push(d.getX(m)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in s){let h=e0(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);let m=e0(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}return l}function e0(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new Lt(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,d=u.count;f<d;f++)for(let m=0;m<t;m++){let x=u.getComponent(f,m);a.setComponent(f+h,m,x)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}function kf(i,e){if(e===af)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ko||e===Ja){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===ko)for(let o=1;o<=n;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function bb(i){let e=i.clone(),{position:t,detail:n}=e.attributes;for(let r=0;r<t.count;r++){let s=t.getY(r),o=t.getX(r),a=t.getZ(r);if((n.getX(r)===13||n.getX(r)===2)&&Math.abs(o)<.06&&s>1.105&&s<1.15){t.setY(r,1.105+.16*(s-1.105));continue}if(s<1.116||!(n.getX(r)===21)&&s<1.245)continue;let c=Math.exp(-(((s-1.202)/.032)**2)),u=Math.exp(-(((s-1.177)/.016)**2)),h=_t.smoothstep(s,1.119,1.155);t.setXYZ(r,o*(1+.065*c-.145*u),s-.022*h+.003*u+.003*u*(o/.044)**2,a+.003*c)}return e}function Mb(){let i=[];function t(a,l){let c=Math.max(0,Math.cos(a)),u=.071-.024*Math.sin(l*2.7)+.015*l,h=1.094+l*(.08-.055*c**2);return new L(Math.sin(a)*u,h,Math.cos(a)*u*.91-.006)}let n=[],r=[];for(let a=0;a<=16;a++)for(let l=0;l<128;l++){n.push(...t(l*Math.PI*2/128,a/16).toArray());let c=a*128+l,u=a*128+(l+1)%128;a&&r.push(c-128,c,u,u,u-128,c-128)}let s=new kt;s.setIndex(r),s.setAttribute("position",new ut(n,3)),s.computeVertexNormals();let o=s.clone().setIndex(r.reverse());for(let a=0;a<o.attributes.normal.array.length;a++)o.attributes.normal.array[a]*=-1;i.push(s,o);for(let a of[.25,.91,1]){let l=new So(Array.from({length:128},(c,u)=>t(2*Math.PI*u/128,a)),!0);i.push(new Ba(l,128,a===1?.0016:9e-4,6,!0))}return i}function Sb(i){let e=bb(i),{position:t,detail:n}=e.attributes,r=i.attributes.position,s=_t.smoothstep;for(let o=0;o<t.count;o++){let a=n.getX(o),l=r.getX(o),c=r.getY(o),u=r.getZ(o),h=Math.abs(l);if((a===13||a===2)&&h<.06&&c>1.105&&c<1.15){t.setY(o,1.099+.12*(c-1.105));continue}if(a!==21)continue;let f=(pe,$,Y,he)=>Math.exp(-(((h-pe)/Y)**2+((c-$)/he)**2));if(c<1.154){if(u>-.05){let pe=1-s(c,1.136,1.154);t.setY(o,t.getY(o)-pe*.02),n.setY(o,.94)}continue}let d=s(u,-.016,.056),m=f(0,1.178,.2,.024),x=f(0,1.207,.2,.029),g=f(0,1.166,.05,.014),p=f(.018,1.191,.011,.011)*d,y=f(.022,1.234,.016,.012)*d,_=f(0,1.212,.014,.016)*d,v=f(.009,1.245,.016,.01)*d,[S,w,A,E,b,M,C]=[-.045,.045,-.001,.001,-.035,.001,.001],F=s(h,.038,.064)*s(c,1.178,1.21)*(1-s(c,1.236,1.263)),V=t.getX(o)*(1+S*x+w*m+b*y+.028*p+F*.015),W=t.getY(o)+E*p+M*v+-.003*g+.003*y,B=t.getZ(o)+A*_+C*f(.032,1.199,.02,.022)*d,[U,H,O,ne]=[.29,.11,.003,-6e-4],re=f(.022,1.237,.023,.016)*d,me=f(.014,1.248,.021,.015)*d,Q=f(.017,1.191,.012,.012)*d,Le=re*(H*(h-.021)-U*(c-1.237))-O*me+Q*ne,Se=O*.42*me-.001*re;t.setXYZ(o,V,W+Le,B+Se)}return e}function t0(i,e){let t=Sb(i),n=e?.bones.findIndex(s=>s.name==="Body");if(n===-1)throw Error("Missing queen torso");let r=Mb();for(let[s,o]of r.entries()){let a=o.attributes.position.count;for(let[l,c]of Object.entries(t.attributes)){if(o.attributes[l])continue;let u=new Lt(new c.array.constructor(a*c.itemSize),c.itemSize,c.normalized);o.setAttribute(l,u);for(let h=0;h<a;h++)l==="detail"&&u.setXYZ(h,s<2?26:27,1,0),l==="skinIndex"&&u.setX(h,n),l==="skinWeight"&&u.setX(h,1)}}return Ln([t,...r])}function Tu(i,e,t){return e==="p"?jm(i):(e==="n"||(e==="q"&&(i=t0(i,t)),Jm(i,e)),i)}function Au(i,e){i.traverse(t=>{t.isSkinnedMesh&&(t.geometry=Tu(t.geometry,e,t.skeleton))})}var wb=`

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
 diffuseColor.rgb=c`;function n0(i,e,t){let n=i.onBeforeCompile.bind(i);i.onBeforeCompile=(r,s)=>{if(n(r,s),e==="p"){r.fragmentShader=r.fragmentShader.replace(" diffuseColor.rgb=c",wb);return}let o={n:"y>1.18 || (z>.28 && y>.99 && x<.095) || (kind==2. && y>.67)",b:"(kind>=19. && kind<=21.) || kind==2. || kind==24. || y>1.16 || (y>.875 && x<.082)",r:"y>1.11 || (x>.32 && y>.76 && y<.935 && localP.x<0.) || (kind==2. && x>.26 && y<.12) || (kind==2. && y>.67) || (z>.04 && length(vec2(x,y-.91))<.078)",q:"kind>=19. || y>1.23 || (kind==2. && y>.74) || (z>.05 && length(vec2(x,y-1.01))<.104)",k:"kind==19. || kind==20. || kind==22. || kind==23. || y>1.30 || (kind==2. && y>.825) || (z>.05 && length(vec2(x,y-.997))<.091)"}[e];e!=="n"&&(r.vertexShader=`varying float surfaceId;
`+r.vertexShader.replace("info=detail;","info=detail;info.x=floor(info.x+.5);").replace("void main() {","void main() { surfaceId=floor(fract(detail.x)*16.+.5);"),r.fragmentShader=`varying float surfaceId;
`+r.fragmentShader.replaceAll("info.y","surfaceAO").replace("float kind=floor(info.x+.5);","float kind=floor(info.x+.5); float surfaceAO=info.y;")),r.fragmentShader=r.fragmentShader.replace(" diffuseColor.rgb=c",`
 {
 float x=abs(localP.x),y=localP.y,z=localP.z;
 ${e!=="n"?`
 ${e==="q"?`
 if(kind==26. || kind==27.){
 bool trim=kind==27.;
 c=trim?vec3(.7913,.3763,.07036):${t?"vec3(.0222,.0273,.0409)":"vec3(.8879,.7991,.6939)"};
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
 }`:""}
 bool royal=${"qk".includes(e)};
 if(royal && kind!=19. && kind!=23. && kind!=21.)surfaceAO=max(surfaceAO,surfaceId==3.?.84:.65);
 ${e==="k"?`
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
 else`:""}
 if(surfaceId==2.){c=vec3(.92,.49,.115);gloss=.29;metal=.74;relief=0.;}
 else if(surfaceId==1.){}
 else if(surfaceId==3. || (royal && (kind==3. || kind==6.))){c=stone*.84;gloss=.46;metal=.045;relief=0.;}
 else`:""}
 if((kind==0. || kind==1. || kind==2. || kind==7. || kind>=10.) && !(${o})){
 c=mix(stone,${t?"vec3(.014,.018,.026)":"vec3(.54,.50,.46)"},.30)*(.71+.14*n);
 relief=0.;metal=.045;gloss=.46;goldCoverage=0.;
 }
 }
 diffuseColor.rgb=c`)}}var ti=class extends $i{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Bf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new Jf(t)})}load(e,t,n,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=yr.extractUrlBase(e);o=yr.resolveURL(c,this.path)}else o=yr.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new Ao(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===a0){try{o[Pt.KHR_BINARY_GLTF]=new ed(e)}catch(h){r&&r(h);return}s=JSON.parse(o[Pt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new ad(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],f=s.extensionsRequired||[];switch(h){case Pt.KHR_MATERIALS_UNLIT:o[h]=new Nf;break;case Pt.KHR_DRACO_MESH_COMPRESSION:o[h]=new td(s,this.dracoLoader);break;case Pt.KHR_TEXTURE_TRANSFORM:o[h]=new nd;break;case Pt.KHR_MESH_QUANTIZATION:o[h]=new id;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function Tb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Uf=class{constructor(e){this.parser=e,this.name=Pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,u=new ot(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Mn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Vr(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Pi(u),c.distance=h;break;case"spot":c=new qa(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Zi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Nf=class{constructor(){this.name=Pt.KHR_MATERIALS_UNLIT}getMaterialType(){return Kt}extendParams(e,t,n){let r=[];e.color=new ot(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Mn),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,Tt))}return Promise.all(r)}},Of=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Bf=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Be(a,a)}return Promise.all(s)}},zf=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Vf=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Hf=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new ot(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Mn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Tt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Gf=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Wf=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ot().setRGB(a[0],a[1],a[2],Mn),Promise.all(s)}},qf=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Xf=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ot().setRGB(a[0],a[1],a[2],Mn),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Tt)),Promise.all(s)}},Yf=class{constructor(e){this.parser=e,this.name=Pt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},$f=class{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Kf=class{constructor(e){this.parser=e,this.name=Pt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Qf=class{constructor(e){this.parser=e,this.name=Pt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Zf=class{constructor(e){this.parser=e,this.name=Pt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},jf=class{constructor(e){this.name=Pt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=r.byteOffset||0,c=r.byteLength||0,u=r.count,h=r.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,r.mode,r.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,r.mode,r.filter),d})})}else return null}},Jf=class{constructor(e){this.name=Pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==pi.TRIANGLES&&c.mode!==pi.TRIANGLE_STRIP&&c.mode!==pi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let m of h){let x=new nt,g=new L,p=new st,y=new L(1,1,1),_=new Ri(m.geometry,m.material,f);for(let v=0;v<f;v++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&y.fromBufferAttribute(l.SCALE,v),_.setMatrixAt(v,x.compose(g,p,y));for(let v in l)if(v==="_COLOR_0"){let S=l[v];_.instanceColor=new Br(S.array,S.itemSize,S.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,l[v]);Vt.prototype.copy.call(_,m),this.parser.assignFinalMaterial(_),d.push(_)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},a0="glTF",nl=12,i0={JSON:1313821514,BIN:5130562},ed=class{constructor(e){this.name=Pt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,nl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==a0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-nl,s=new DataView(e,nl),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===i0.JSON){let c=new Uint8Array(e,nl+o,a);this.content=n.decode(c)}else if(l===i0.BIN){let c=nl+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},td=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=sd[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=sd[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=No[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,f){r.decodeDracoFile(u,function(d){for(let m in d.attributes){let x=d.attributes[m],g=l[m];g!==void 0&&(x.normalized=g)}h(d)},a,c,Mn,f)})})}},nd=class{constructor(){this.name=Pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},id=class{constructor(){this.name=Pt.KHR_MESH_QUANTIZATION}},Eu=class extends pr{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=r-t,h=(n-t)/u,f=h*h,d=f*h,m=e*c,x=m-c,g=-2*d+3*f,p=d-f,y=1-g,_=p-f+h;for(let v=0;v!==a;v++){let S=o[x+v+a],w=o[x+v+l]*u,A=o[m+v+a],E=o[m+v]*u;s[v]=y*S+_*w+g*A+p*E}return s}},Ab=new st,rd=class extends Eu{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return Ab.fromArray(s).normalize().toArray(s),s}},pi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},No={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},r0={9728:bn,9729:cn,9984:Lc,9985:Co,9986:Is,9987:Ii},s0={33071:Vi,33648:Nr,10497:Gi},Lf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},sd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Xr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Eb={CUBICSPLINE:void 0,LINEAR:_s,STEP:vs},Df={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Cb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Zt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Jn})),i.DefaultMaterial}function Ns(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Zi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Rb(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(r){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(s){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Pb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ib(i){let e,t=i.extensions&&i.extensions[Pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ff(t.attributes):e=i.indices+":"+Ff(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Ff(i.targets[n]);return e}function Ff(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function od(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function kb(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Lb=new nt,ad=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Tb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&o<98?this.textureLoader=new dn(this.options.manager):this.textureLoader=new Xa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ao(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return Ns(s,a,r),Zi(a,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())s(u,a.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Pt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){n.load(yr.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=Lf[r.type],a=No[r.componentType],l=r.normalized===!0,c=new a(r.count*o);return Promise.resolve(new Lt(c,o,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=Lf[r.type],c=No[r.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=r.byteOffset||0,d=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,m=r.normalized===!0,x,g;if(d&&d!==h){let p=Math.floor(f/d),y="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+p+":"+r.count,_=t.cache.get(y);_||(x=new c(a,p*d,r.count*d/u),_=new Ci(x,d/u),t.cache.add(y,_)),g=new hi(_,l,f%d/u,m)}else a===null?x=new c(r.count*l):x=new c(a,f,r.count*l),g=new Lt(x,l,m);if(r.sparse!==void 0){let p=Lf.SCALAR,y=No[r.sparse.indices.componentType],_=r.sparse.indices.byteOffset||0,v=r.sparse.values.byteOffset||0,S=new y(o[1],_,r.sparse.count*p),w=new c(o[2],v,r.sparse.count*l);a!==null&&(g=new Lt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,E=S.length;A<E;A++){let b=S[A];if(g.setX(b,w[A*l]),l>=2&&g.setY(b,w[A*l+1]),l>=3&&g.setZ(b,w[A*l+2]),l>=4&&g.setW(b,w[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let r=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(s.samplers||{})[o.sampler]||{};return u.magFilter=r0[f.magFilter]||cn,u.minFilter=r0[f.minFilter]||Ii,u.wrapS=s0[f.wrapS]||Gi,u.wrapT=s0[f.wrapT]||Gi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==bn&&u.minFilter!==cn,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=r.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(x){let g=new un(x);g.needsUpdate=!0,f(g)}),t.load(yr.resolveURL(h,s.path),m,void 0,d)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),Zi(h,o),h.userData.mimeType=o.mimeType||kb(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Pt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Pt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[Pt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Mo,In.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new bo,In.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(r||s||o){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Zt}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],o,a={},l=s.extensions||{},c=[];if(l[Pt.KHR_MATERIALS_UNLIT]){let h=r[Pt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,s,t))}else{let h=s.pbrMetallicRoughness||{};if(a.color=new ot(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Mn),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Tt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=wn);let u=s.alphaMode||Df.OPAQUE;if(u===Df.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Df.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Kt&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Be(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;a.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&o!==Kt&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Kt){let h=s.emissiveFactor;a.emissive=new ot().setRGB(h[0],h[1],h[2],Mn)}return s.emissiveTexture!==void 0&&o!==Kt&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Tt)),Promise.all(c).then(function(){let h=new o(a);return s.name&&(h.name=s.name),Zi(h,s),t.associations.set(h,{materials:e}),s.extensions&&Ns(r,h,s),h})}createUniqueName(e){let t=Wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(a){return n[Pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return o0(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=Ib(c),h=r[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[Pt.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=o0(new kt,c,t),r[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?Cb(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,m=u.length;d<m;d++){let x=u[d],g=o[d],p,y=c[d];if(g.mode===pi.TRIANGLES||g.mode===pi.TRIANGLE_STRIP||g.mode===pi.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new Ca(x,y):new dt(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===pi.TRIANGLE_STRIP?p.geometry=kf(p.geometry,Ja):g.mode===pi.TRIANGLE_FAN&&(p.geometry=kf(p.geometry,ko));else if(g.mode===pi.LINES)p=new Pa(x,y);else if(g.mode===pi.LINE_STRIP)p=new Ss(x,y);else if(g.mode===pi.LINE_LOOP)p=new Ia(x,y);else if(g.mode===pi.POINTS)p=new ka(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Pb(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),Zi(p,s),g.extensions&&Ns(r,p,g),t.assignFinalMaterial(p),h.push(p)}for(let d=0,m=h.length;d<m;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return s.extensions&&Ns(r,h[0],s),h[0];let f=new At;s.extensions&&Ns(r,f,s),t.associations.set(f,{meshes:e});for(let d=0,m=h.length;d<m;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new $t(_t.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new xr(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Zi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),o=r,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new nt;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ra(a,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=r.channels.length;h<f;h++){let d=r.channels[h],m=r.samplers[d.sampler],x=d.target,g=x.node,p=r.parameters!==void 0?r.parameters[m.input]:m.input,y=r.parameters!==void 0?r.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(m),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],m=h[2],x=h[3],g=h[4],p=[];for(let _=0,v=f.length;_<v;_++){let S=f[_],w=d[_],A=m[_],E=x[_],b=g[_];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let M=n._createAnimationTracks(S,w,A,E,b);if(M)for(let C=0;C<M.length;C++)p.push(M[C])}let y=new As(s,void 0,p);return Zi(y,r),y})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=r.weights.length;l<c;l++)a.morphTargetInfluences[l]=r.weights[l]}),o})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=r.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Lb)});for(let d=0,m=h.length;d<m;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(s.isBone===!0?u=new _o:c.length>1?u=new At:c.length===1?u=c[0]:u=new Vt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(s.name&&(u.userData.name=s.name,u.name=o),Zi(u,s),s.extensions&&Ns(n,u,s),s.matrix!==void 0){let h=new nt;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let h=r.associations.get(u);r.associations.set(u,{...h})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new At;n.name&&(s.name=r.createUniqueName(n.name)),Zi(s,n),n.extensions&&Ns(t,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(r.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)s.add(l[u]);let c=u=>{let h=new Map;for(let[f,d]of r.associations)(f instanceof In||f instanceof un)&&h.set(f,d);return u.traverse(f=>{let d=r.associations.get(f);d!=null&&h.set(f,d)}),h};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){let o=[],a=e.name?e.name:e.uuid,l=[];Xr[s.path]===Xr.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Xr[s.path]){case Xr.weights:c=qi;break;case Xr.rotation:c=Xi;break;case Xr.translation:case Xr.scale:c=Yi;break;default:n.itemSize===1?c=qi:c=Yi;break}let u=r.interpolation!==void 0?Eb[r.interpolation]:_s,h=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let m=new c(l[f]+"."+Xr[s.path],t.array,h,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=od(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof Xi?rd:Eu;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Db(i,e,t){let n=e.attributes,r=new hn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(r.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){let u=od(No[a.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new L,l=new L;for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let x=od(No[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;let o=new Wn;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function o0(i,e,t){let n=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=sd[o]||o.toLowerCase();a in i.attributes||r.push(s(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(o)}return It.workingColorSpace!==Mn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${It.workingColorSpace}" not supported.`),Zi(i,e),Db(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?Rb(i,e.targets,t):i})}function Fb(){let t=new Float32Array(131072);for(let r=0;r<128;r++)for(let s=0;s<256;s++){let o=s/256,a=r/128,l=(f,d)=>Math.exp(-(f*f)/(d*d)),c=l(a-.49,.16)*(l(o-.05,.038)+l(o-.54,.022)+l(o-.93,.03)),u=l(a-.7,.18)*(l(o-.35,.066)+l(o-.8,.055)),h=.13+.24*a+.8*l(a-.83,.075);t.set([h+c*5+u*2.5,h+c*2.3+u*3.4,h+c*.7+u*5,1],4*(r*256+s))}let n=new Sn(t,256,128,jt,en);return n.mapping=$n,n.needsUpdate=!0,n}var Ub=Fb(),Nb={value:!1};function Ob(i,e,t,n,r,s=null,o=!1){let a=new Zt({envMap:Ub,envMapIntensity:.73});return a.customProgramCacheKey=()=>(o?"lion2":s?"bastion":"sun")+i,a.onBeforeCompile=l=>{l.uniforms.audit=Nb,l.uniforms.inlay={value:s||n},l.uniforms.upper={value:n},l.uniforms.lower={value:r},l.uniforms.art={value:e},l.uniforms.plate={value:t};let c=`varying vec3 localP; varying vec3 info;varying vec2 flank; varying vec2 artwork;
`;l.vertexShader=c+`attribute vec3 detail;attribute vec2 sideUV;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 localP=position;info=detail;flank=sideUV;artwork=uv;`),l.fragmentShader=c+`uniform bool audit; uniform sampler2D art,plate,upper,lower,inlay;
 vec3 cleanPlate(vec3 p){
  float excess=max(0.,p.g-max(p.r,p.b));
  return mix(vec3(p.r,min(p.g,p.r+.008),p.b),vec3(.34,.30,.24),smoothstep(.025,.24,excess));
 }
 float hash2(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float noise2(vec2 p){
 vec2 f=fract(p);f=f*f*(3.-2.*f);p=floor(p);
 return mix(mix(hash2(p),hash2(p+vec2(1.,0.)),f.x),mix(hash2(p+vec2(0.,1.)),hash2(p+1.),f.x),f.y);}
 `+l.fragmentShader.replace("#include <map_fragment>",`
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
#include <opaque_fragment>`),l.fragmentShader=l.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 if(audit)gl_FragColor=vec4(goldCoverage,1.,0.,1.);`)},a}async function l0(){let[i,e,t]=await Promise.all(["guide","concept","detail"].map(async n=>{let r=await new dn().loadAsync(n+".png");return r.colorSpace=Tt,r.flipY=!1,r.anisotropy=8,r}));return[!1,!0].map(n=>Ob(n,i,e,i,e,t,!0))}var zb=["Stone","Enamel","Gold","Shade","Steel","Hide","Mail","Sun","Shaft","Sole","Cloth","Upper","Lower","Atlas","Helmet","Plate","Engraving","Study","Gear"];function Vb(){let t=new Float32Array(131072);for(let r=0;r<128;r++)for(let s=0;s<256;s++){let o=s/256,a=r/128,l=(f,d)=>Math.exp(-(f*f)/(d*d)),c=l(a-.49,.16)*(l(o-.05,.038)+l(o-.54,.022)+l(o-.93,.03)),u=l(a-.7,.18)*(l(o-.35,.066)+l(o-.8,.055)),h=.13+.24*a+.8*l(a-.83,.075);t.set([h+c*5+u*2.5,h+c*2.3+u*3.4,h+c*.7+u*5,1],4*(r*256+s))}let n=new Sn(t,256,128,jt,en);return n.mapping=$n,n.needsUpdate=!0,n}var Hb=Vb(),c0,u0,Gb={value:!1};function Wb(i,e,t,n,r,s=null,o=!1,a=!1){let l=new Zt({envMap:Hb,envMapIntensity:.73});return l.customProgramCacheKey=()=>(a?"dawn":o?"lion2":s?"bastion":"sun")+i,l.onBeforeCompile=c=>{c.uniforms.views={value:c0},c.uniforms.gear={value:u0},c.uniforms.audit=Gb,c.uniforms.inlay={value:s||n},c.uniforms.upper={value:n},c.uniforms.lower={value:r},c.uniforms.art={value:e},c.uniforms.plate={value:t};let u=`varying vec3 localP; varying vec3 info;varying vec2 flank; varying vec2 artwork;
`;c.vertexShader=u+`attribute vec3 detail;attribute vec2 sideUV;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 localP=position;info=detail;flank=sideUV;artwork=uv;`),c.fragmentShader=u+`uniform bool audit; uniform sampler2D views,gear; uniform sampler2D art,plate,upper,lower,inlay;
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
 if(${a?"false":"true"} && kind==1. && pixel.y<153.){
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
   if(${s||a?"false":"true"} && kind<11.5 && localP.z>.06 && length((pixel-vec2(1.,269.))/vec2(24.,29.))<1.)gilt=1.;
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
   if(${a?"true":"false"}){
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
 if(${a?"true":"false"}){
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
 if(audit)gl_FragColor=vec4(goldCoverage,1.,0.,1.);`)},l}function qb(i,e){c0=i,u0=e}async function Cu(i,e){let{scene:t,animations:n}=await new ti().loadAsync(i+".glb"),r=[];t.traverse(s=>{s.isSkinnedMesh&&r.push(s)});for(let s of new Set(r.map(o=>o.skeleton))){let o=r.filter(l=>l.skeleton===s),a=o[0];a.geometry=Ln(o.map(l=>{let c=l.geometry,u=c.attributes.color,h=zb.indexOf(l.material.name);if(h<0)throw Error(l.material.name);let f=new Float32Array(u.count*3);for(let d=0;d<u.count;d++)f.set([h,u.getX(d),u.getY(d)],3*d);return c.setAttribute("detail",new Lt(f,3)),c.setAttribute("sideUV",c.attributes.uv1||c.attributes.uv),c.deleteAttribute("uv1"),c.deleteAttribute("color"),c})),o.slice(1).forEach(l=>l.removeFromParent()),a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1}return t.traverse(s=>{s.isSkinnedMesh&&(s.material=e)}),{model:t,clip:n[0]}}async function h0(){let[i,e,t,n]=await Promise.all(["horse","rider","armor","equipment"].map(async r=>{let s=await new dn().loadAsync(r+".png");return s.colorSpace=Tt,s.flipY=!1,s.anisotropy=8,s}));return qb(t,n),[!1,!0].map(r=>Wb(r,i,e,i,e,null,!1,!0))}var f0=["Stone","Enamel","Gold","Shade","Steel","Hide","Mail","Sun","Shaft","Sole","Cloth","Upper","Lower","Atlas","Helmet","Plate","Engraving","Study","Gear","PortraitStone","HandStone","Likeness","Drapery","Chased","Repousse","Orphrey"];async function d0(i){let{scene:e}=await new ti().loadAsync(i+".glb");e.updateMatrixWorld(!0);let t=[];return e.traverse(n=>{if(!n.isMesh)return;let r=n.geometry.applyMatrix4(n.matrixWorld),s=r.attributes.color,o=f0.indexOf(n.material.name);if(o<0)throw Error(n.material.name);let a=r.attributes.uv1||r.attributes.uv,l=new Float32Array(3*s.count);for(let c=0;c<s.count;c++)l[3*c]=o,l[3*c+1]=s.getX(c),l[3*c+2]=s.getY(c);r.deleteAttribute("color"),r.deleteAttribute("uv1"),r.setAttribute("sideUV",a),r.setAttribute("detail",new Lt(l,3)),t.push(r)}),Ln(t)}function Yb(){let t=new Float32Array(131072);for(let r=0;r<128;r++)for(let s=0;s<256;s++){let o=s/256,a=r/128,l=(f,d)=>Math.exp(-(f*f)/(d*d)),c=l(a-.49,.16)*(l(o-.05,.038)+l(o-.54,.022)+l(o-.93,.03)),u=l(a-.7,.18)*(l(o-.35,.066)+l(o-.8,.055)),h=.13+.24*a+.8*l(a-.83,.075);t.set([h+c*5+u*2.5,h+c*2.3+u*3.4,h+c*.7+u*5,1],4*(r*256+s))}let n=new Sn(t,256,128,jt,en);return n.mapping=$n,n.needsUpdate=!0,n}var $b=Yb(),p0,m0,g0,x0,Kb={value:!1};function ld(i,e,t,n,r,s=null,o=!1,a=!1,l=!1){let c=l&&e!==n,u=new Zt({envMap:$b,envMapIntensity:.73});return u.customProgramCacheKey=()=>(l?c?"solstice":"prelate":a?"dawn":o?"lion2":s?"bastion":"sun")+i,u.onBeforeCompile=h=>{h.uniforms.hands={value:g0},h.uniforms.views={value:p0},h.uniforms.gear={value:m0},h.uniforms.audit=Kb,h.uniforms.inlay={value:c?x0:s||n},h.uniforms.upper={value:n},h.uniforms.lower={value:r},h.uniforms.art={value:e},h.uniforms.plate={value:t};let f=`varying vec3 localP; varying vec3 info;varying vec2 flank; varying vec2 artwork;
`;h.vertexShader=f+`attribute vec3 detail;attribute vec2 sideUV;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 localP=position;info=detail;flank=sideUV;artwork=uv;`),h.fragmentShader=f+`uniform bool audit; uniform sampler2D views,gear,hands; uniform sampler2D art,plate,upper,lower,inlay;
 vec3 cleanPlate(vec3 p){
  float excess=max(0.,p.g-max(p.r,p.b));
  return mix(vec3(p.r,min(p.g,p.r+.008),p.b),vec3(.34,.30,.24),smoothstep(.025,.24,excess));
 }
 float hash2(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float noise2(vec2 p){
 vec2 f=fract(p);f=f*f*(3.-2.*f);p=floor(p);
 return mix(mix(hash2(p),hash2(p+vec2(1.,0.)),f.x),mix(hash2(p+vec2(0.,1.)),hash2(p+1.),f.x),f.y);}
 `+h.fragmentShader.replace("#include <map_fragment>",`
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
 if(${a?"false":"true"} && kind==1. && pixel.y<153.){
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
   if(${s||a?"false":"true"} && kind<11.5 && localP.z>.06 && length((pixel-vec2(1.,269.))/vec2(24.,29.))<1.)gilt=1.;
   if(kind==16.)gilt*=engraving;
   // Keep sculpt shadows out of the gilding mask on faces and hands.
   if(${l?"true":"false"}){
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
   if(${a?"true":"false"}){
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
 if(${a?"true":"false"}){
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
 if(${l?"true":"false"} && kind==5.){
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
#include <opaque_fragment>`),h.fragmentShader=h.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 if(audit)gl_FragColor=vec4(goldCoverage,1.,0.,1.);`)},u}async function Yr(i,e){let{scene:t,animations:n}=await new ti().loadAsync(i+".glb"),r=[];t.traverse(o=>{o.isSkinnedMesh&&r.push(o)});let s=r[0];return s.geometry=Ln(r.map(o=>{let a=o.geometry,l=a.attributes.color,c=f0.indexOf(o.material.name);if(c<0)throw Error(o.material.name);let u=new Float32Array(l.count*3);for(let h=0;h<l.count;h++)u.set([c,l.getX(h),l.getY(h)],3*h);return a.setAttribute("detail",new Lt(u,3)),a.setAttribute("sideUV",a.attributes.uv1||a.attributes.uv),a.deleteAttribute("uv1"),a.deleteAttribute("color"),a})),r.slice(1).forEach(o=>o.removeFromParent()),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,t.traverse(o=>{o.isSkinnedMesh&&(o.material=e)}),{model:t,clip:n[0]}}async function y0(){let[i,e,t,n,r,s]=await Promise.all(["prelate","portrait","regalia","mantle","hands","orphrey"].map(async o=>{let a=await new dn().loadAsync(o+".png");return a.colorSpace=Tt,a.flipY=!1,a.anisotropy=8,a}));return s.wrapS=Nr,g0=r,x0=s,p0??=i,m0??=t,[!1,!0].map(o=>ld(o,n,t,i,e,null,!1,!0,!0))}var Zb=["Stone","Enamel","Gold","Shade","Steel","Hide","Mail","Sun","Shaft","Sole","Cloth","Upper","Lower","Atlas","Helmet","Plate","Engraving","Study","Gear","PortraitStone","HandStone","Coiffure"];function jb(){let t=new Float32Array(131072);for(let r=0;r<128;r++)for(let s=0;s<256;s++){let o=s/256,a=r/128,l=(f,d)=>Math.exp(-(f*f)/(d*d)),c=l(a-.49,.16)*(l(o-.05,.038)+l(o-.54,.022)+l(o-.93,.03)),u=l(a-.7,.18)*(l(o-.35,.066)+l(o-.8,.055)),h=.13+.24*a+.8*l(a-.83,.075);t.set([h+c*5+u*2.5,h+c*2.3+u*3.4,h+c*.7+u*5,1],4*(r*256+s))}let n=new Sn(t,256,128,jt,en);return n.mapping=$n,n.needsUpdate=!0,n}var Jb=jb(),eM,tM,nM,v0,iM={value:!1};function rM(i,e,t,n,r,s=null,o=!1,a=!1,l=!1,c=!1){let u=new Zt({envMap:Jb,envMapIntensity:.73});return u.customProgramCacheKey=()=>(c?"lily":l?"prelate":a?"dawn":o?"lion2":s?"bastion":"sun")+i,u.onBeforeCompile=h=>{h.uniforms.hands={value:c?t:nM},h.uniforms.views={value:c?v0:eM},h.uniforms.gear={value:tM},h.uniforms.audit=iM,h.uniforms.inlay={value:s||n},h.uniforms.upper={value:n},h.uniforms.lower={value:r},h.uniforms.art={value:e},h.uniforms.plate={value:t};let f=`varying vec3 localP; varying vec3 info;varying vec2 flank; varying vec2 artwork;
`;h.vertexShader=f+`attribute vec3 detail;attribute vec2 sideUV;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 localP=position;info=detail;flank=sideUV;artwork=uv;`),h.fragmentShader=f+`uniform bool audit; uniform sampler2D views,gear,hands; uniform sampler2D art,plate,upper,lower,inlay;
 vec3 cleanPlate(vec3 p){
  float excess=max(0.,p.g-max(p.r,p.b));
  return mix(vec3(p.r,min(p.g,p.r+.008),p.b),vec3(.34,.30,.24),smoothstep(.025,.24,excess));
 }
 float hash2(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float noise2(vec2 p){
 vec2 f=fract(p);f=f*f*(3.-2.*f);p=floor(p);
 return mix(mix(hash2(p),hash2(p+vec2(1.,0.)),f.x),mix(hash2(p+vec2(0.,1.)),hash2(p+1.),f.x),f.y);}
 `+h.fragmentShader.replace("#include <map_fragment>",`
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
 if(${a?"false":"true"} && kind==1. && pixel.y<153.){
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
   if(${s||a?"false":"true"} && kind<11.5 && localP.z>.06 && length((pixel-vec2(1.,269.))/vec2(24.,29.))<1.)gilt=1.;
   if(kind==16.)gilt*=engraving;
   // Keep sculpt shadows out of the gilding mask on faces and hands.
   if(${l?"true":"false"}){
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
   if(${a?"true":"false"}){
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
 if(${a?"true":"false"}){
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
 if(${l?"true":"false"} && kind==5.){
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
#include <opaque_fragment>`),h.fragmentShader=h.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 if(audit)gl_FragColor=vec4(goldCoverage,1.,0.,1.);`)},u}async function Ru(i,e){let{scene:t,animations:n}=await new ti().loadAsync(i+".glb"),r=[];t.traverse(o=>{o.isSkinnedMesh&&r.push(o)});let s=r[0];return s.geometry=Ln(r.map(o=>{let a=o.geometry,l=a.attributes.color,c=Zb.indexOf(o.material.name);if(c<0)throw Error(o.material.name);let u=new Float32Array(l.count*3);for(let h=0;h<l.count;h++)u.set([c,l.getX(h),l.getY(h)],3*h);return a.setAttribute("detail",new Lt(u,3)),a.setAttribute("sideUV",a.attributes.uv1||a.attributes.uv),a.deleteAttribute("uv1"),a.deleteAttribute("color"),a})),r.slice(1).forEach(o=>o.removeFromParent()),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,s.material=e,{model:t,clip:n[0]}}async function _0(){let[i,e,t,n,r]=await Promise.all(["turn","hand","fit","atlas","hair"].map(async s=>{let o=await new dn().loadAsync(s+".png");return o.colorSpace=Tt,o.flipY=!1,o.anisotropy=8,o}));return v0=r,[!1,!0].map(s=>rM(s,i,e,t,n,null,!1,!0,!0,!0))}var oM=["Stone","Enamel","Gold","Shade","Steel","Hide","Mail","Sun","Shaft","Sole","Cloth","Upper","Lower","Atlas","Helmet","Plate","Engraving","Study","Gear","PortraitStone","HandStone","Robe","HandDetail","Portrait","Solar"];function aM(){let t=new Float32Array(131072);for(let r=0;r<128;r++)for(let s=0;s<256;s++){let o=s/256,a=r/128,l=(f,d)=>Math.exp(-(f*f)/(d*d)),c=l(a-.49,.16)*(l(o-.05,.038)+l(o-.54,.022)+l(o-.93,.03)),u=l(a-.7,.18)*(l(o-.35,.066)+l(o-.8,.055)),h=.13+.24*a+.8*l(a-.83,.075);t.set([h+c*5+u*2.5,h+c*2.3+u*3.4,h+c*.7+u*5,1],4*(r*256+s))}let n=new Sn(t,256,128,jt,en);return n.mapping=$n,n.needsUpdate=!0,n}var lM=aM(),cM,uM,hM,fM={value:!1};function dM(i,e,t,n,r,s=null,o=!1,a=!1,l=!1,c=!1){let u=new Zt({envMap:lM,envMapIntensity:.73});return u.customProgramCacheKey=()=>(l?"prelate":a?"dawn":o?"lion2":s?"bastion":"sun")+i,u.onBeforeCompile=h=>{h.uniforms.hands={value:c?t:hM},h.uniforms.views={value:cM},h.uniforms.gear={value:uM},h.uniforms.audit=fM,h.uniforms.inlay={value:s||n},h.uniforms.upper={value:n},h.uniforms.lower={value:r},h.uniforms.art={value:e},h.uniforms.plate={value:t};let f=`varying vec3 localP; varying vec3 info;varying vec2 flank; varying vec2 artwork;
`;h.vertexShader=f+`attribute vec3 detail;attribute vec2 sideUV;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 localP=position;info=detail;flank=sideUV;artwork=uv;`),h.fragmentShader=f+`uniform bool audit; uniform sampler2D views,gear,hands; uniform sampler2D art,plate,upper,lower,inlay;
 vec3 cleanPlate(vec3 p){
  float excess=max(0.,p.g-max(p.r,p.b));
  return mix(vec3(p.r,min(p.g,p.r+.008),p.b),vec3(.34,.30,.24),smoothstep(.025,.24,excess));
 }
 float hash2(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float noise2(vec2 p){
 vec2 f=fract(p);f=f*f*(3.-2.*f);p=floor(p);
 return mix(mix(hash2(p),hash2(p+vec2(1.,0.)),f.x),mix(hash2(p+vec2(0.,1.)),hash2(p+1.),f.x),f.y);}
 `+h.fragmentShader.replace("#include <map_fragment>",`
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
 if(${a?"false":"true"} && kind==1. && pixel.y<153.){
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
   if(${s||a?"false":"true"} && kind<11.5 && localP.z>.06 && length((pixel-vec2(1.,269.))/vec2(24.,29.))<1.)gilt=1.;
   if(kind==16.)gilt*=engraving;
   // Keep sculpt shadows out of the gilding mask on faces and hands.
   if(${l?"true":"false"}){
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
   if(${a?"true":"false"}){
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
 if(${a?"true":"false"}){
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
 if(${l?"true":"false"} && kind==5.){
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
#include <opaque_fragment>`),h.fragmentShader=h.fragmentShader.replace("#include <dithering_fragment>",`#include <dithering_fragment>
 if(audit)gl_FragColor=vec4(goldCoverage,1.,0.,1.);`)},u}async function Pu(i,e){let{scene:t,animations:n}=await new ti().loadAsync(i+".glb"),r=[];t.traverse(o=>{o.isSkinnedMesh&&r.push(o)});let s=r[0];return s.geometry=Ln(r.map(o=>{let a=o.geometry,l=a.attributes.color,c=oM.indexOf(o.material.name);if(c<0)throw Error(o.material.name);let u=new Float32Array(l.count*3);for(let h=0;h<l.count;h++)u.set([c,l.getX(h),l.getY(h)],3*h);return a.setAttribute("detail",new Lt(u,3)),a.setAttribute("sideUV",a.attributes.uv1||a.attributes.uv),a.deleteAttribute("uv1"),a.deleteAttribute("color"),a})),r.slice(1).forEach(o=>o.removeFromParent()),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,s.material=e,{model:t,clip:n[0]}}async function b0(){let[i,e,t]=await Promise.all(["views","detailhand","portraitart"].map(async n=>{let r=await new dn().loadAsync(n+".png");return r.colorSpace=Tt,r.flipY=!1,r.anisotropy=8,r}));return[!1,!0].map(n=>dM(n,i,e,i,t,null,!1,!0,!0,!0))}var mM={p:"jab-block-cut-1 duck-rear-jab-2 cut-parry-jab-3 jab-wall-low-4 low-riposte-jab-5",n:"sweep-block-down-2 jab-rear-sweep-4 down-slip-cut-1 ride-wall-down-5 sweep-parry-jab-3",b:"jab-slip-down-4 sweep-rear-low-5 cut-parry-sweep-2 duck-counter-jab-3 down-riposte-cut-1",r:"down-block-sweep-5 brace-rear-down-3 sweep-slip-down-4 down-wall-cut-1 low-riposte-sweep-2",q:"cut-block-jab-3 low-rear-cut-1 jab-parry-low-5 slip-counter-down-2 sweep-riposte-cut-4",k:"brace-block-cut-4 down-rear-jab-1 cut-parry-down-5 jab-wall-sweep-3 brace-riposte-low-2"},Sr={};for(let[i,e]of Object.entries(mM))e.split(" ").forEach((t,n)=>Sr[i+"pnbrq"[n]]=t.split("-"));var Rt=i=>Math.max(0,Math.min(1,i)),Dt=i=>Rt(i)**2*(3-2*Rt(i)),Ht=(i,e,t,n)=>Dt((i-e)/(t-e))-Dt((i-t)/(n-t));function cd(i,e,t,n=0){let[r,s,o,a,l,c]={jab:[-.69,-.56,0,.32,1.98,.15],cut:[-.52,-1.04,.17,.26,1.9,.32],low:[-.33,-1.15,-.35,.59,2.15,.1],down:[-.31,-.46,.15,.37,2.01,.2],sweep:[-.64,-1.34,.25,.17,1.82,.41],duck:[-.27,.47,.58,.61,.66,.61],slip:[-.28,-.53,-.61,.13,.84,.17],ride:[-.4,.71,.22,-.22,1.26,.2],block:[-.17,.32,.16,-.19,.54,.99],wall:[-.2,.57,0,.18,.23,1.14],brace:[-.49,.32,.05,.15,.9,1],rear:[-.51,.63,-.1,-.48,1.28,.31],counter:[-.75,-.61,0,.25,2.13,.5],riposte:[-.65,-.91,-.35,.25,2.04,.4],parry:[-.94,-.7,.22,-.2,1.34,.31]}[e],u=e==="down",h=Math.min(1,t),f=["block","wall","brace","parry","rear","slip"].includes(e),d=Math.max(h,n);i.spine.rotation.set(a*h*.66-.16*n,s*h*.48+.49*n,o*h*.72),i.head.rotation.y=-i.spine.rotation.y*.67;let m=(f?-.59:-1.04)*h+r*h*.34-n*(u?2.71:1.66);i.arm1.rotation.set(m,-.15*h,-n*.53+.15*h),i.fore1.rotation.x=-.59+.43*h-.45*n,i["arm-1"].rotation.x=-c*h*1.44,i["fore-1"].rotation.x=-.24-c*h*.86,i.blade.rotation.x=.87*(1-d)+(l-.39-m-i.fore1.rotation.x-a*.58)*h+(.07-m-i.fore1.rotation.x)*n,i.mount&&e==="rear"&&(i.mount.rotation.x=-.23*h)}function j(i){return i=Rt(i),i*i*i*(10+i*(-15+6*i))}function $r(i,e){return Math.atan2(Math.sin(e-i),Math.cos(e-i))}var ud=2.55,M0=2.65,fd=5.85,dd=.263,il=.723,Kr=ud-dd*fd,hd=Kr+il*fd,mi=hd+M0;function Os(i){let e=i*mi;return e<ud?dd*e/ud:e<hd?(e-Kr)/fd:Math.min(1,il+(1-il)*(e-hd)/M0)}function S0(i,{angle:e,distance:t,attacker:n,point:r,dir:s,t:o,shot:a,reduced:l,tall:c,victim:u}){let h=j(o/dd),f=j((o-il)/(1-il)),d=h*(1-f),m=j((o-.214)/.3),x=j((o-.49)/.234),g=new L(0,.19,0),p=n.position.clone().lerp(r,.5-.18*j((o-.65)/.16)),y={p:1.03,n:1.39,b:1.346,q:1.394,k:1.458,r:1.28},_=Math.max(y[n.typeId]||1.2,y[u]||1.2);p.y=_*.55+.074*m-.15*j((o-.603)/.124);let v=g.clone().lerp(p,d),S=Math.atan2(s.x,s.z)+Math.PI/2;Math.cos(S-e)<-1e-6&&(S+=Math.PI);let w=l?0:(.41-.79*j((o-.195)/.562))*(a%2?1:-1)+.055*(a-3),A=e+$r(e,S)*d+w*d,E=Math.atan2(t*.851-.19,t*.525),b=_t.lerp(E,l?.52:.26-.218*m+.123*x+.019*(a-3),d),M=Math.hypot(t*.851-.19,t*.525),C=(l?3.6:3.01-.74*m+.75*x+(c?.18:0))+Math.max(0,n.position.distanceTo(r)-1)**1.12*.69,F=Math.exp(_t.lerp(Math.log(M),Math.log(C*Math.max(1,.9/i.aspect)),d));return i.position.setFromSphericalCoords(F,Math.PI/2-b,A).add(v),i.fov=27+d*(12-(l?0:3.4*(m-x))),i.lookAt(v),i.updateProjectionMatrix(),i.updateMatrixWorld(),d}var w0="check select error step0 step1 step2 chain grind blade haft maul hammer shield parry depth rupture crack scree gallop breath siege0 siege1 siege2 crown embers hearth flare vault".split(" "),Bo=new Map,Ut,A0,Oo,Zr,rl,Qr,sl,gM=0,T0=-10,Bs=()=>.93+Math.random()*.14;function jr(i,e,t=.018){let n=Ut.currentTime;i.gain.cancelScheduledValues(n),i.gain.setTargetAtTime(e,n,t)}function pd(i){Ut&&(jr(Oo,i.music/100),jr(Zr,i.effects/100),jr(rl,i.mute?0:.87))}function zs(i,e,t,n=0,r=1,s=0,o=!1){if(!Ut||!Bo.has(i))return;let a=Ut.createBufferSource(),l=Ut.createGain(),c=Ut.createStereoPanner();return a.buffer=Bo.get(i),a.loop=o,a.playbackRate.value=r,c.pan.value=Math.max(-1,Math.min(1,n)),l.gain.value=t,a.connect(l).connect(c).connect(e),a.start(Ut.currentTime+s),{amp:l,src:a}}function md(i){if(Ut){Ut.state!=="running"&&Ut.resume().catch(()=>{});return}if(!window.AudioContext)return;try{Ut=new AudioContext({latencyHint:"interactive"})}catch{return}Oo=Ut.createGain(),Zr=Ut.createGain(),Qr=Ut.createGain(),rl=Ut.createGain();let e=Ut.createDynamicsCompressor();Object.assign(e.threshold,{value:-8}),e.knee.value=8,e.ratio.value=12,e.attack.value=.002,e.release.value=.19,Qr.connect(Oo),Oo.connect(rl),Zr.connect(rl),rl.connect(e).connect(Ut.destination),pd(i),Ut.resume().catch(()=>{}),document.addEventListener("visibilitychange",()=>{(document.hidden?Ut.suspend():Ut.resume()).catch(()=>{})}),A0=Promise.allSettled(w0.map(async t=>{let n=await fetch("sound/"+t+".mp3",{signal:globalThis.AbortSignal?.timeout?.(14e3)});if(!n.ok)throw Error(t);let r=await Ut.decodeAudioData(await n.arrayBuffer());if(Bo.set(t,r),t==="vault"&&zs(t,Qr,.68,0,1,0,!0),t==="embers"||t==="hearth"){let s=zs(t,Zr,0,0,1,0,!0);jr(s.amp,t==="embers"?.21:.16,.48)}})).then(t=>{location.hostname==="127.0.0.1"&&console.info("Sound library",Bo.size,"of",w0.length,"decoded");for(let n of t)n.status==="rejected"&&console.warn("Audio unavailable",n.reason)})}function Iu(){return A0||Promise.resolve()}function xM(){sl&&(jr(sl.amp,0,.13),sl.src.stop(Ut.currentTime+.72),sl=null)}function ol(i,e="k",t=0){Ut&&(jr(Qr,i?.1:1,i?.12+t*.35:.51),xM(),i&&(sl=zs("siege"+{p:0,k:0,n:1,r:1,q:2,b:2}[e],Oo,1.14,0,1,t),zs("depth",Zr,.6,0,.88),zs("grind",Zr,.65,0,Bs())))}function E0(i){return!i.inCheck()||i.isGameOver()?!1:(gn("check"),!0)}function gn(i,e=0,t="p"){if(!Ut)return;let n=(s,o=1,a=Bs(),l=0,c=e)=>zs(s,Zr,o,c,a,l),r=t==="r"?"maul":t==="p"||t==="b"?"haft":"blade";switch(i){case"check":{if(location.hostname==="127.0.0.1"&&console.info("Check warning",Bo.has("check")?"loaded":"fallback"),Bo.has("check"))n("check",1.12,1);else for(let[s,o]of[[293.66,0],[466.16,.238]]){let a=Ut.createOscillator(),l=Ut.createGain();a.frequency.value=s;let c=Ut.currentTime+o;l.gain.setValueAtTime(.23,c),l.gain.exponentialRampToValueAtTime(1e-4,c+1.5),a.connect(l).connect(Zr),a.start(c),a.stop(c+1.5)}jr(Qr,.21,.035),Qr.gain.setTargetAtTime(1,Ut.currentTime+1.2,.37);break}case"step":n(t==="n"?"gallop":"step"+gM++%3,t==="n"?.58:.69,Bs()*(t==="r"?.76:1));break;case"select":n(i,.49);break;case"error":n(i,.62);break;case"wake":n("chain",.39),n("grind",.27,1.44);break;case"swing":n(r,.81,t==="r"?.93:1.04);break;case"oathTap":n("parry",.52,1.18);break;case"oathCrack":n("crack",.73,.86),n("depth",.32,.92);break;case"oathBreak":n("rupture",.63,.88),n("scree",.42,.91,.46);break;case"oathStone":n("crack",.22,t==="r"?.78:1.03),n("scree",.19,t==="n"?.82:1.1,.44);break;case"clash":n(t==="r"?"hammer":t==="p"?"shield":"parry",1.04),n("chain",.42,1.25,.062,-e);break;case"riposte":n("parry",.66,1.22),n("step2",.46,.84,.045);break;case"swell":n("breath",.71,1);break;case"crack":n("crack",.95),n("hammer",.72,.8);break;case"break":{let s=Ut.currentTime-T0<.28;T0=Ut.currentTime,s?n("crack",.29,Bs()):(n("depth",.38,.93),n("flare",.16,Bs(),.015),n("rupture",.71,t==="r"?.81:Bs()),n("hammer",.43,.71,.49,e),n("scree",.89,Bs(),.42,-e*.6));break}case"end":zs("crown",Oo,1),jr(Qr,.15),Qr.gain.setTargetAtTime(1,Ut.currentTime+7,1);break}}var C0=new L(0,1,0);function R0(i,e){let t=new Eo(i),n=t.clipAction(e).setLoop(ja,1);n.clampWhenFinished=!0;let r=[];i.traverse(o=>{o.isBone&&r.push([o,new L,new st])});function s(o){n.reset().play(),t.setTime(o)}return(o,a=0,l=0)=>{if(s(o),!!a){for(let[c,u,h]of r)u.copy(c.position),h.copy(c.quaternion);s(l);for(let[c,u,h]of r)c.position.lerp(u,1-a),c.quaternion.slerp(h,1-a)}}}function P0({model:i,skins:e,play:t},n,r,s,o=!1){let a=o&&n.typeId==="r",l=n.typeId,c=s.clone().sub(r),u=c.length(),h=l==="n",f=l==="p"||l==="r",d=l==="b",m=c.clone().applyAxisAngle(C0,-n.home),x=!h&&!f&&Math.abs(m.x)>.5&&Math.abs(m.z)>.5,g=h?192:f||d?384:264,p=h?385:x?(g+1)*(m.x<0?1:2):0,y=h?new L(-1,0,2):x?new L(Math.sign(m.x),0,1):new L(0,0,1),_=h?Math.sqrt(5):f?.574:x||l==="q"?Math.SQRT2:1;y.normalize();let v=$r(Math.atan2(y.x,y.z),Math.atan2(m.x,m.z)),S=i.getObjectByName(h?"Barrel":"Root"),w=new L,A=new L;i.removeFromParent(),i.position.setScalar(0),t(p/60),S.getWorldPosition(w);for(let U of e)U.material=n.finish;n.restPose.visible=!1,n.add(i);let E=n.children.filter(U=>U.isMesh),b=f?1.4:d?1.08:1.12,M=h?0:Math.max(0,Math.round((u-Math.max(_,1))*(f?1.7:d?2.3:1.55))),C=f?1.62:d?2.32:1.58,F=g/60+M*b,V=h?1.52:1.17+.42*u+(a?.33:0),W=h?1:(f?4:d?10:6)+2*M,B=0;return{seconds:V,sample(U){let H=a?Math.max(0,(U-.16)/.84):U,O=H*F,ne=Math.min(M,Math.max(0,Math.floor((O-C)/b))),re=O-ne*b,me=ne<M?j((re-C-b+.2)/.2):0,Q=f?j((re-4.48)/1.92):0;t(p/60+re,me||Q,me?p/60+re-b:0),i.updateWorldMatrix(!0,!1),S.getWorldPosition(A),i.worldToLocal(A).sub(w),A.y=0;let Le=A.dot(y);i.position.copy(A).negate();let Se=!M&&!f,pe=f?1.35:d?.22:.42,$=F-(f?1.77:d?.45:.6),Y=_t.clamp((O-pe)/($-pe),0,1),he=Se?Le/_:Y*.78+j(Y)*.22,be=j(H/.19)*j((1-H)/.18);if(n.rotation.y=n.home+v*be,n.position.lerpVectors(r,s,he),A.addScaledVector(y,-Le),f&&(A.x-=.077*j((re-3.18)/1.47)*(1-Q)),n.position.add(A.applyAxisAngle(C0,n.rotation.y)),o){let se=Math.sin(Math.PI*he);n.position.z=r.z+(n.color==="w"?1:-1)*(a?.48:-.31)*se}if(h)for(let se of E)se.visible=re<.68||re>2.28;let Me=h?+(re>=2.42):Math.floor(he*W+.09);Me>B&&(gn("step",n.position.x/5,l),B=Me),U>=1&&(i.removeFromParent(),n.position.copy(s),n.rotation.y=n.home,n.restPose.visible=!0)}}}async function yM(){let i=await Promise.all(["p","sun","upper","lower"].map(async e=>{let t=await new dn().loadAsync(e+".png");return t.colorSpace=Tt,t.flipY=!1,t.anisotropy=8,t}));return[!1,!0].map(e=>ld(e,...i))}function vM(i){let e=i.geometry.clone(),{position:t,normal:n}=e.attributes,r=new L,s=new L;for(let o=0;o<t.count;o++)r.fromBufferAttribute(t,o),s.fromBufferAttribute(n,o).add(r),i.applyBoneTransform(o,r).applyMatrix4(i.matrixWorld),i.applyBoneTransform(o,s).applyMatrix4(i.matrixWorld).sub(r).normalize(),t.setXYZ(o,r.x,r.y,r.z),n.setXYZ(o,s.x,s.y,s.z);return e.deleteAttribute("skinIndex"),e.deleteAttribute("skinWeight"),e.computeBoundingBox(),e.computeBoundingSphere(),e}async function zo(i,e,t,n){let[{model:r,clip:s},o,a]=await Promise.all([t(e,null),n(),i==="p"?d0("rank"):null]),l=R0(r,s);l(0),r.updateMatrixWorld(!0);let c=[];r.traverse(h=>{h.isSkinnedMesh&&c.push(h)});let u=a?[Tu(a,i)]:c.map(h=>Tu(vM(h),i));Au(r,i);for(let[h,f]of o.entries())n0(f,i,!!h),f.customProgramCacheKey=()=>"board-"+i+h;return{model:r,skins:c,play:l,surfaces:u,materials:o}}async function I0(i){let[e,t,n,r,s,o]=await Promise.all([zo("p","pawn",Yr,yM),zo("r","lion",Yr,l0),zo("n","dawn",Cu,h0),zo("b","solstice",Yr,y0),zo("q","lily",Ru,_0),zo("k","regent",Pu,b0)]),a={p:e,r:t,n,b:r,q:s,k:o};return{capture:i?await i(a):null,piece(l,c){let u=new At,h=a[l];u.typeId=l,u.mount=l==="n",u.finish=h.materials[+(c==="b")],u.restPose=new At;for(let f of h.surfaces){let d=new dt(f,u.finish);d.castShadow=d.receiveShadow=!0,u.restPose.add(d)}return u.add(u.restPose),u},motion(l,...c){return P0(a[l.typeId],l,...c)}}}var Vo=Kr+.64*5.85;function ku(i,e){let t;i.traverse(p=>{p.isSkinnedMesh&&(t=p)}),i.updateMatrixWorld(!0),t.skeleton.update();let n=t.geometry,r=n.attributes,s=t.skeleton,o=s.bones.map((p,y)=>new yt().setFromMatrix4(new nt().fromArray(s.boneMatrices,16*y).premultiply(t.bindMatrixInverse).multiply(t.bindMatrix))),a=new L,l=a.clone(),c=a.clone(),u=r.position.clone(),h=r.normal.clone(),f=new Map,d=s.bones.map(p=>p.name);for(let p=0;p<r.position.count;p++){t.getVertexPosition(p,a),u.setXYZ(p,a.x,a.y,a.z),l.setScalar(0);for(let y=0;y<4;y++){let _=r.skinWeight.getComponent(p,y);_&&l.addScaledVector(c.fromBufferAttribute(r.normal,p).applyMatrix3(o[r.skinIndex.getComponent(p,y)]),_)}l.normalize(),h.setXYZ(p,l.x,l.y,l.z)}let m={position:u,normal:h,uv:r.uv,detail:r.detail,sideUV:r.sideUV,bindPoint:r.position};for(let p=0;p<n.index.count;p+=3){let y=[0,1,2].map(S=>n.index.getX(p+S)),_=d[r.skinIndex.getX(y[0])],v=_==="Pike_socket"?"blade":_==="Head"?"head":_==="Spine"?"spine":_.replace(/^(Foot|Shin)/,"calf").replace("Thigh","leg").replace("UpperArm","arm").replace("Forearm","fore");f.has(v)||f.set(v,[]),f.get(v).push(...y)}let x=new At;x.position.copy(i.position);let g=e.clone();g.customProgramCacheKey=()=>e.customProgramCacheKey()+"-frozen",g.onBeforeCompile=(p,y)=>{e.onBeforeCompile(p,y),p.vertexShader=`attribute vec3 bindPoint;
`+p.vertexShader.replace("localP=position;","localP=bindPoint;")};for(let[p,y]of f){let _=new kt,v=[...new Set(y)],S=new Map(v.map((E,b)=>[E,b]));_.setIndex(y.map(E=>S.get(E)));for(let[E,b]of Object.entries(m)){let M=new ut(v.length*b.itemSize,b.itemSize);v.forEach((C,F)=>M.copyAt(F,b,C)),_.setAttribute(E,M)}let w=new At;w.name=p,x.add(w);let A=new dt(_,g);A.applyMatrix4(t.matrixWorld),A.position.sub(x.position),w.add(A)}return x}function k0(i,e,t,n){let r=new At;i.add(r),Wr(e,t,n.dir,r,n.aim),r.visible=!1;let s=r.children,o=60,a=Math.ceil((mi-Vo)*o),l=new Float32Array((a+1)*s.length*8);for(let h=0;h<=a;h++){let f=Os((Vo+h/o)/mi);h&&qr((.19+.91*Dt((f-.658)/.084))/o,Dt((f-.878)/.122),r),s.forEach((d,m)=>{let x=8*(h*s.length+m);d.position.toArray(l,x),d.quaternion.toArray(l,x+3),l[x+7]=d.scale.x})}let c=new L,u=new st;return{group:r,frames:l,seek(h){let f=_t.clamp((h-Vo)*o,0,a),d=Math.min(a-1,Math.floor(f)),m=f-d;s.forEach((x,g)=>{let p=(d*s.length+g)*8,y=p+s.length*8;x.position.fromArray(l,p).lerp(c.fromArray(l,y),m),x.quaternion.fromArray(l,p+3).slerp(u.fromArray(l,y+3),m),x.scale.setScalar(_t.lerp(l[p+7],l[y+7],m))})}}}function L0(i,e){let t=new At;t.position.copy(i.position),i.updateMatrixWorld(!0),i.traverse(r=>{if(!r.isSkinnedMesh)return;let s=ku(r,e);for(let o of[...s.children]){o.position.copy(s.position).sub(t.position);let a=o.name;/^(Sword|Weapon|Hammer_socket|Cross_staff|Strike|Point)$/.test(a)?o.name="blade":/^(Body|Prelate|Pelvis|Mantle|Train|Rider|Hips)$/.test(a)?o.name="spine":a==="Barrel"?o.name="mount":/^(Sleeve|Arm|Elbow)/.test(a)?o.name="arm":/^(Leg|Shin|UpperHind|UpperFore)/.test(a)?o.name="leg":/^(Joint|Fetlock|calf)/.test(a)?o.name="hoof":/^(Poll|Portrait)$/.test(a)&&(o.name="head"),t.add(o)}});let n=1931;return t.fragmentRandom=()=>(n=Math.imul(n,1664525)+1013904223>>>0)/4294967296,t}function Lu(i){let e=new Map,t=new Map,n=i.clone();return D0(i,n,function(r,s){e.set(s,r),t.set(r,s)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,o=e.get(r),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(l){return t.get(l)}),s.bind(s.skeleton,s.bindMatrix)}),n}function D0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)D0(i.children[n],e.children[n],t)}var _M=new L(0,1,0);function Du(i,e,t){if(!t)return;let n=i.blade;n.parent.updateWorldMatrix(!0,!1);let r=n.parent.worldToLocal(e.clone()).sub(n.position).normalize(),s=_M.clone().applyQuaternion(n.quaternion),o=new st().setFromUnitVectors(s,r).multiply(n.quaternion);n.quaternion.slerp(o,Rt(t))}function an(i){let e=Dt((i-.287)/.057)*(1-Dt((i-.367)/.063)),t=Dt((i-.359)/.077)*(1-Dt((i-.448)/.063)),n=Ht(i,.438,.551,.608),r=Dt((i-.543)/.054)*(1-Dt((i-.643)/.155));return{block:e,counter:t,wind:n,kill:r}}function F0(i,e,t,n,r,s,o){let[a,l,c]=n,{block:u,counter:h,wind:f,kill:d}=an(t),m={p:.64,n:.94,r:.81,b:.84,k:.93,q:.86},x=Ht(t,.204,.277,.344),g=Ht(t,.19,.322,.395),p=o.clone().addScaledVector(r,-.075);p.y=m[e.typeId]*(c==="low"?.68:c==="down"?1.19:1);let y=i.position.clone().lerp(o,.51);y.y=(m[i.typeId]+m[e.typeId])*.56+.046;let _=c==="sweep"||c==="cut"?1:c==="jab"?-.3:.38;if(t>=.2&&t<.796){let S=t<.434;if(cd(i,S?a:c,S?u:d,S?x:f),i.spine.rotation.y+=_*(.32*f-.53*Ht(t,.602,.696,.803)),i.spine.rotation.x-=h*.34,i.head.rotation.x=-.14*h+.11*f,i.spine.position.y=i.rest-.042*f-.04*h-.038*d,i.arm1.rotation.z+=_*.62*f,i["arm-1"].rotation.z=-.32*(f+h),!i.mount){let w=Ht(t,.19,.438,.798);i.leg1.rotation.x=-.32*w-.17*d,i["leg-1"].rotation.x=.27*w,i.calf1.rotation.x=.3*w}}if(t<.643){cd(e,l,Rt(.81*g+h),.24*Ht(t,.32,.376,.43));let S=j((t-.595)/.04);e.spine.rotation.x+=-.21*u+.27*h-.33*S,e.spine.rotation.y+=.38*g-.37*h+.17*S,e.head.rotation.x=-.15*u-.36*S,e.mount||(e.leg1.rotation.x=-.28*g,e["leg-1"].rotation.x=.19*g),e.spine.position.y=e.rest-.046*u-.06*h,Du(e,y,Dt((t-.26)/.084)*(1-Dt((t-.37)/.046)));let w=i.position.clone().addScaledVector(r,.09);w.y=m[i.typeId],Du(e,w,h)}Du(i,y,u);let v=p.clone().addScaledVector(s,_*.69*j((t-.64)/.088));return v.y-=.32*j((t-.64)/.101),Du(i,v,d),{aim:p,clash:y}}var wr=(...i)=>new L(...i),ki=()=>new st,Ho=(i,e=0,t=0)=>ki().setFromEuler(new vt(i,e,t)),Fu=i=>new st(i.x,-i.y,-i.z,i.w),gi=wr(0,1,0);function gd(i){i.updateMatrixWorld(!0);let e={},t={},n={},r={};i.traverse(l=>{l.isBone&&(e[l.name]=l,t[l.name]=l.getWorldQuaternion(ki()),n[l.name]=l.getWorldPosition(wr()),r[l.name]=l.position.clone())});function s(l,c){let u=e[l];u.quaternion.copy(u.parent.getWorldQuaternion(ki()).invert()).multiply(c).multiply(t[l]),u.updateMatrixWorld(!0)}let o=l=>e[l].getWorldPosition(wr()),a=e.Root;return(l,c,u,h,f)=>{i.scale.setScalar(1),i.position.setScalar(0),i.quaternion.identity(),i.updateMatrixWorld(!0);let{block:d,counter:m,wind:x,kill:g}=an(u),p=l.rotation.y;function y(I){return I=I.clone().sub(l.position).applyAxisAngle(gi,-p),I.x*=-1,I}let _=Fu(l.spine.quaternion),v=h.f,S=[],w=c?v:j(u/.225),A=j((u-.11)/.16)*(1-h.end),E=h.yaw+(c?0:Math.PI);for(let I of[-1,1]){let Fe="Foot"+I,ve=wr(-I*.101,.09,0).applyAxisAngle(gi,l.home).add(f),we=wr(-I*.121,.09,I*(c?.132:.091)).applyAxisAngle(gi,E).add(c?h.stop:f),ye=c&&I===1,oe=wr(-I*.106,.09,.218).applyAxisAngle(gi,E).add(f),ee=ye?j(w/.33):c?j((w-.26)/.44):j((w-(I===1?0:.45))/.55),le=ye?j((w-.62)/.38):0,Ee=ye?.72*ee+.28*le:ee,Ie=ve.lerp(ye?oe:we,ee).lerp(we,le);Ie.y+=.055*Math.sin(Math.PI*(ee+le))**2;let k=l.home+Math.atan2(Math.sin(E-l.home),Math.cos(E-l.home))*Ee;if(c&&h.end>0){let T=I===-1,R=h.end,D=wr(-I*.105,.09,T?.36:.605).applyAxisAngle(gi,E).add(h.stop),z=wr(-I*.101,.09,0).applyAxisAngle(gi,l.home).add(h.b),N=j((R-(T?0:.24))/.25),ce=j((R-(T?.49:.74))/.26);Ie.lerp(D,N).lerp(z,ce),Ie.y+=.052*Math.sin(Math.PI*(N+ce))**2,k+=Math.atan2(Math.sin(l.home-E),Math.cos(l.home-E))*ce}S.push({side:I,target:y(Ie),q:Ho(0,p-k)})}let b=n.Root.clone();b.y+=Math.min(0,l.spine.position.y-l.rest)*.48-.022*A,b.z=-.36*(c?.085*d+.151*g-.137*m-.078*x:.13*m-.082*d);for(let{side:I,target:Fe}of S){let ve=n["Thigh"+I].clone().sub(n.Root).add(b).sub(Fe);b.y=Math.min(b.y,Fe.y+Math.sqrt(Math.max(.02,.454**2-ve.x**2-ve.z**2)))}a.position.copy(r.Root).add(b.sub(n.Root)),s("Root",ki()),s("Spine",_),s("Head",_.clone().multiply(Fu(l.head.quaternion)));let M=[];for(let{side:I,target:Fe,q:ve}of S){let we="Thigh"+I,ye="Shin"+I,oe="Foot"+I,ee=n[ye].clone().sub(n[we]),le=n[oe].clone().sub(n[ye]),Ee=Fe.clone().sub(o(we)),Ie=Ee.clone().normalize(),k=(ee.lengthSq()-le.lengthSq()+Ee.lengthSq())/(2*Ee.length()),T=wr(I*.18,0,1),R=T.addScaledVector(Ie,-Ie.dot(T)).normalize().multiplyScalar(Math.sqrt(Math.max(0,ee.lengthSq()-k*k))).addScaledVector(Ie,k),D=ki().setFromUnitVectors(ee.normalize(),R.clone().normalize());s(we,D),s(ye,ki().setFromUnitVectors(le.normalize(),Ee.sub(R).normalize())),s(oe,ve),M.push(new vt().setFromQuaternion(D).x)}s("Front",Ho(Math.min(0,...M)*.96)),s("Back",Ho(Math.max(0,...M)*.85));let C=_.clone().multiply(Fu(l["arm-1"].quaternion)).multiply(Ho(0,0,.13));s("UpperArm1",C),s("Forearm1",C.multiply(Fu(l["fore-1"].quaternion)));let F=l.arm1.rotation,V=1-j((u-.64)/.128),W=c?j((u-.55)/.05)*V:0,B=_.clone().multiply(Ho(F.x*.64+.66*W,-F.y,-.24-F.z*.53-.12*W));s("UpperArm-1",B);let U=B.clone().multiply(Ho(1.45+l.fore1.rotation.x*.75-(c?.58:.61)*(1-Math.max(d,c?0:m,x,g))-.21*W));s("Forearm-1",U);let H=o("SpearHand"),O=gi.clone().applyQuaternion(l.blade.getWorldQuaternion(ki())).applyAxisAngle(gi,-p);O.x*=-1;let ne=c?h.clash.clone().lerp(h.aim,j((u-.44)/.09)):h.clash.clone().lerp(h.stop.clone().addScaledVector(h.dir,-.04).setY(.64),j((u-.365)/.061));c&&u>.64&&(ne.addScaledVector(h.side,.69*j((u-.64)/.088)),ne.y-=.32*j((u-.64)/.101));let re=c?Math.max(d,g,j((u-.54)/.052))*V:Math.max(d,m),me=y(ne).sub(H),Q=me.length(),Le=n.Pike_socket.clone().sub(n.SpearHand),Se=ki().setFromUnitVectors(gi,me.clone().normalize()),pe=Le.clone().applyQuaternion(Se);O.lerp(me.clone().sub(pe).normalize(),re).normalize();let $=ki().setFromUnitVectors(gi,O);if(re>.001){let I=Le.clone().applyQuaternion($),Fe=Math.sqrt(Math.max(0,Q**2-Le.x**2-Le.z**2))-Le.y,ve=I.addScaledVector(O,Fe),we=ki().setFromUnitVectors(ve.normalize(),me.clone().normalize());$.premultiply(ki().slerp(we,re))}s("SpearHand",$);let Y=e.Pike_socket,he=.129;Y.position.copy(r.Pike_socket).addScaledVector(gi.clone().applyQuaternion(t.SpearHand.clone().invert()),he),i.scale.x=-1,i.position.copy(l.position),i.rotation.y=p,i.updateMatrixWorld(!0);let be=o("Pike_socket"),Me=gi.clone().transformDirection(Y.matrixWorld),se=ne.clone().sub(be),Pe=se.dot(Me);return{distance:Q,extension:he,miss:se.addScaledVector(Me,-Pe).length(),along:Pe,tail:be.y-.6912*Me.y,lowest:Math.min(o("Foot1").y,o("Foot-1").y),hip:o("Root").y}}}var An=(...i)=>new L(...i),ni=()=>new st,rn=(i,e=0,t=0)=>ni().setFromEuler(new vt(i,e,t)),Uu=i=>new st(i.x,-i.y,-i.z,i.w),Li=An(0,1,0);function xd(i){i.updateMatrixWorld(!0);let e={},t={},n={},r={};i.traverse(l=>{l.isBone&&(e[l.name]=l,t[l.name]=l.getWorldQuaternion(ni()),n[l.name]=l.getWorldPosition(An()),r[l.name]=l.position.clone())});function s(l,c){let u=e[l];u.quaternion.copy(u.parent.getWorldQuaternion(ni()).invert()).multiply(c).multiply(t[l]),u.updateMatrixWorld(!0)}let o=l=>e[l].getWorldPosition(An()),a=e.Root;return(l,c,u,h,f,d)=>{i.scale.setScalar(1),i.position.setScalar(0),i.quaternion.identity(),i.updateMatrixWorld(!0);let{block:m,counter:x,wind:g,kill:p}=an(u),y=l.rotation.y,_=u*2.55/.263,v=j((u-.64)/.106),S=u<=.64?Math.min(4,(_-.19)/.545):4+Math.max(0,(d-5.4)/.57),w=u>.64?j((d-5.36)/.31)*(1-j((d-7.28)/.4)):j(_/.45)*(1-j((_-2.03)/.44)),A=Math.sin(Math.PI*S)*w,E=j((u-.432)/.091),b=j((u-.493)/.099),M=j((u-.595)/.043),C=Ht(u,.184,.271,.344),F=j(u/.17),V=l.position.clone();if(c){let T=Rt((_-.13)/2.28),R=.86*(.56*T+.44*T*T*(3-2*T));V.copy(f).addScaledVector(h.dir,R-.008*m-.068*x-.061*E+.122*b-.004*M)}if(c&&u>.64){let T=Rt((d-5.32)/2.43);V.copy(f).addScaledVector(h.dir,.917+1.083*(.63*T+.37*T*T*(3-2*T)))}function W(T){return T=T.clone().sub(V).applyAxisAngle(Li,-y),T.x*=-1,T}let B=c?rn(.064*F+.135*m-.15*x-.17*E+.47*b+.08*M,.084*A+.22*m-.22*E+.64*b,-.046*A):Uu(l.spine.quaternion);c&&B.slerp(rn(.064*w,.084*A,-.046*A),v);let U=h.f,H=[],O=n.Foot1.y,ne=c?U:j(u/.225),re=j((u-.11)/.16),me=h.yaw+(c?0:Math.PI);for(let T of[-1,1]){let R="Foot"+T,D=An(-n[R].x,O,0).applyAxisAngle(Li,l.home).add(f);if(c){let z=D.clone(),N=0;for(let[ce,J]of T<0?[[0,.183],[2,.722],[4,1.29],[6,2]]:[[1,.447],[3,1.006],[5,1.64],[7,2]]){let fe=Rt((S-ce)/.9),Re=D.clone().addScaledVector(h.dir,J);if(z.lerp(Re,fe*fe*(3-2*fe)),fe>0&&fe<1){N=.132*Ht(fe,0,.27,.63)-.086*Ht(fe,.63,.8,1);let de=An(0,-O,N>0?.162:-.08);z.add(de.clone().sub(de.clone().applyQuaternion(rn(N))).applyAxisAngle(Li,me)),z.y+=.035*Math.sin(Math.PI*fe)**2}}H.push({side:T,target:W(z),q:rn(N)})}else{let z=An(-T*.121,O,T*.091).applyAxisAngle(Li,me).add(f),N=j((ne-(T===1?0:.45))/.55),ce=D.lerp(z,N);ce.y+=.055*Math.sin(Math.PI*N)**2;let J=l.home+Math.atan2(Math.sin(me-l.home),Math.cos(me-l.home))*N;H.push({side:T,target:W(ce),q:rn(0,y-J)})}}let Q=n.Root.clone();c?(Q.y+=.046*v+.042*j((d-7.42)/.44),Q.x+=.064*A,Q.y-=.042*j(_/.47)+.018*w*Math.cos(2*Math.PI*S)+.028*m+.026*x-.013*E+.062*b-.003*M):(Q.y+=Math.min(0,l.spine.position.y-l.rest)*.48-.022*re,Q.z=-.36*(.13*x-.082*m));for(let{side:T,target:R}of H){let D=n["Thigh"+T].clone().sub(n.Root).add(Q).sub(R);Q.y=Math.min(Q.y,R.y+Math.sqrt(Math.max(.02,(c?.6175:.454)**2-D.x**2-D.z**2)))}a.position.copy(r.Root).add(Q.sub(n.Root)),s("Root",ni()),s("Spine",B),s("Head",B.clone().multiply(Uu(l.head.quaternion)));let Le=[];for(let{side:T,target:R,q:D}of H){let z="Thigh"+T,N="Shin"+T,ce="Foot"+T,J=n[N].clone().sub(n[z]),fe=n[ce].clone().sub(n[N]),Re=R.clone().sub(o(z)),de=Re.clone().normalize(),Te=(J.lengthSq()-fe.lengthSq()+Re.lengthSq())/(2*Re.length()),Ye=An(T*.18,0,1),ze=Ye.addScaledVector(de,-de.dot(Ye)).normalize().multiplyScalar(Math.sqrt(Math.max(0,J.lengthSq()-Te*Te))).addScaledVector(de,Te),Ne=ni().setFromUnitVectors(J.normalize(),ze.clone().normalize());s(z,Ne),s(N,ni().setFromUnitVectors(fe.normalize(),Re.sub(ze).normalize())),s(ce,D),Le.push(new vt().setFromQuaternion(Ne).x)}s("Front",rn(Math.min(0,...Le)*.96)),s("Back",rn(Math.max(0,...Le)*.85));let Se=c?B.clone().multiply(rn(-.19*F-.27*A+(-.48*E+.51*b)*(1-v),0,.18)):B.clone().multiply(Uu(l["arm-1"].quaternion)).multiply(rn(0,0,.13));if(s("UpperArm1",Se),s("Forearm1",Se.multiply(c?rn(-.38*F+(-.43*E+.27*b)*(1-v)):Uu(l["fore-1"].quaternion))),c){let R=e.Hammer_socket;R.position.copy(r.Hammer_socket).addScaledVector(Li.clone().applyQuaternion(t.HammerHand.clone().invert()),.46);let D=h.stop.clone().addScaledVector(h.dir,.782).setY(.665),z=h.clash.clone().lerp(D,E),N=An(85*1.28/990,131*1.28/990+.46,0),ce=Rt((u-.512)/.08),J=ce*ce*(1.7-.7*ce),fe=.21+.048*A-.74*C+1.08*m+.29*x-1.09*j((u-.428)/.059)+1.94*J+.06*M,Re=.18+.29*m+.65*E-.55*J,de=rn(fe).multiply(rn(0,0,-Re)).multiply(rn(0,-Math.PI/2));de.slerp(rn(.21+.048*A).multiply(rn(0,0,-.18)).multiply(rn(0,-Math.PI/2)),v);let Te=An(-.39-.063*x,.692+.049*F+.025*A+.595*C+.127*x,.227+.06*A-.17*C),Ye=W(z).sub(N.clone().applyQuaternion(de));Te.lerp(Ye,m),Te.lerp(An(-.43,1.32,.14),E);let ze=W(D).sub(N.clone().applyQuaternion(rn(1.06).multiply(rn(0,0,-.28)).multiply(rn(0,-Math.PI/2))));Te.lerp(ze,j((u-.542)/.05)),Te.lerp(An(-.39,.741+.025*A,.227+.06*A),v);let Ne=o("UpperArm-1"),et=n["Forearm-1"].clone().sub(n["UpperArm-1"]),G=n.HammerHand.clone().sub(n["Forearm-1"]),Ce=Te.clone().sub(Ne),De=_t.clamp(Ce.length(),Math.abs(et.length()-G.length())+.001,et.length()+G.length()-.001);Ce.normalize();let Oe=(et.lengthSq()-G.lengthSq()+De*De)/(2*De),ge=An(.1+1.8*E-2.9*j((u-.564)/.028),-1,-.96+1.7*E-2*j((u-.564)/.028));ge.lerp(An(.1,-1,-.96),v);let xe=ge.addScaledVector(Ce,-ge.dot(Ce)).normalize().multiplyScalar(Math.sqrt(Math.max(0,et.lengthSq()-Oe*Oe))).addScaledVector(Ce,Oe),Ve=j((u-.435)/.085),ke=j((u-.505)/.087),Qe=j((u-.52)/.072),at=An(-.145,.014,.12).lerp(An(-.038,-.181,-.04),ke).normalize(),Z=An(.02,Math.cos(.18+2.3*Qe),Math.sin(.18+2.3*Qe)).normalize(),bt=j((u-.572)/.02),lt=xe.clone().normalize(),gt=Ce.multiplyScalar(De).sub(xe).normalize();lt.lerp(at,Ve*(1-bt)).normalize(),gt.lerp(Z,Ve*(1-bt)).normalize(),s("UpperArm-1",ni().setFromUnitVectors(et.normalize(),lt)),s("Forearm-1",ni().setFromUnitVectors(G.normalize(),gt)),s("HammerHand",de),i.scale.x=-1,i.position.copy(V),i.rotation.y=y,i.updateMatrixWorld(!0);let _e=(mt,sn)=>R.localToWorld(An(mt,sn,0).applyQuaternion(t.Hammer_socket.clone().invert())),qe=_e(85*1.28/990,133*1.28/990),tt=_e(0,-564*1.28/990);return{miss:qe.distanceTo(z),tail:tt.y,lowest:Math.min(o("Foot1").y,o("Foot-1").y),world:qe,pitch:fe,wrist:o("HammerHand"),elbow:o("Forearm-1"),shoulder:o("UpperArm-1"),boots:[o("Foot1"),o("Foot-1")],contact:z}}let pe=l.arm1.rotation,$=B.clone().multiply(rn(pe.x*.64,-pe.y,-.24-pe.z*.53));s("UpperArm-1",$);let Y=$.clone().multiply(rn(1.45+l.fore1.rotation.x*.75-.61*(1-Math.max(m,x,g,p))));s("Forearm-1",Y);let he=o("SpearHand"),be=Li.clone().applyQuaternion(l.blade.getWorldQuaternion(ni())).applyAxisAngle(Li,-y);be.x*=-1;let Me=h.clash.clone().lerp(h.stop.clone().addScaledVector(h.dir,-.04).setY(.81),j((u-.365)/.061)),se=Math.max(m,x),Pe=W(Me).sub(he),I=Pe.length(),Fe=n.Pike_socket.clone().sub(n.SpearHand),ve=ni().setFromUnitVectors(Li,Pe.clone().normalize()),we=Fe.clone().applyQuaternion(ve);be.lerp(Pe.clone().sub(we).normalize(),se).normalize();let ye=ni().setFromUnitVectors(Li,be);if(se>.001){let T=Fe.clone().applyQuaternion(ye),R=Math.sqrt(Math.max(0,I**2-Fe.x**2-Fe.z**2))-Fe.y,D=T.addScaledVector(be,R),z=ni().setFromUnitVectors(D.normalize(),Pe.clone().normalize());ye.premultiply(ni().slerp(z,se))}s("SpearHand",ye);let oe=e.Pike_socket,ee=.129;oe.position.copy(r.Pike_socket).addScaledVector(Li.clone().applyQuaternion(t.SpearHand.clone().invert()),ee),i.scale.x=-1,i.position.copy(l.position),i.rotation.y=y,i.updateMatrixWorld(!0);let le=o("Pike_socket"),Ee=Li.clone().transformDirection(oe.matrixWorld),Ie=Me.clone().sub(le),k=Ie.dot(Ee);return{distance:I,extension:ee,miss:Ie.addScaledVector(Ee,-k).length(),along:k,tail:le.y-.6912*Ee.y,lowest:Math.min(o("Foot1").y,o("Foot-1").y),hip:o("Root").y}}}var Di=(...i)=>new L(...i),Xt=()=>new st,xi=(i,e=0,t=0)=>Xt().setFromEuler(new vt(i,e,t)),Nu=i=>new st(i.x,-i.y,-i.z,i.w),Kn=Di(0,1,0);function U0(i){i.updateMatrixWorld(!0);let e={},t={},n={},r={};i.traverse(l=>{l.isBone&&(e[l.name]=l,t[l.name]=l.getWorldQuaternion(Xt()),n[l.name]=l.getWorldPosition(Di()),r[l.name]=l.position.clone())});function s(l,c){let u=e[l];u.quaternion.copy(u.parent.getWorldQuaternion(Xt()).invert()).multiply(c).multiply(t[l]),u.updateMatrixWorld(!0)}let o=l=>e[l].getWorldPosition(Di()),a=e.Root;return(l,c,u,h,f)=>{i.scale.setScalar(1),i.position.setScalar(0),i.quaternion.identity(),i.updateMatrixWorld(!0);let{block:d,counter:m,wind:x,kill:g}=an(u),p=l.rotation.y,y=l.position.clone();function _(Pe){return Pe=Pe.clone().sub(y).applyAxisAngle(Kn,-p),Pe.x*=-1,Pe}let v=Nu(l.spine.quaternion),S=[],w=n.Foot1.y,A=j(u/.225),E=j((u-.11)/.16),b=h.yaw+Math.PI;for(let Pe of[-1,1]){let I="Foot"+Pe,Fe=Di(-n[I].x,w,0).applyAxisAngle(Kn,l.home).add(f),ve=Di(-Pe*.121,w,Pe*.091).applyAxisAngle(Kn,b).add(f),we=j((A-(Pe===1?0:.45))/.55),ye=Fe.lerp(ve,we);ye.y+=.055*Math.sin(Math.PI*we)**2;let oe=l.home+Math.atan2(Math.sin(b-l.home),Math.cos(b-l.home))*we;S.push({side:Pe,target:_(ye),q:xi(0,p-oe)})}let M=n.Root.clone();M.y+=Math.min(0,l.spine.position.y-l.rest)*.48-.022*E,M.z=-.36*(.13*m-.082*d);for(let{side:Pe,target:I}of S){let Fe=n["Thigh"+Pe].clone().sub(n.Root).add(M).sub(I);M.y=Math.min(M.y,I.y+Math.sqrt(Math.max(.02,.454**2-Fe.x**2-Fe.z**2)))}a.position.copy(r.Root).add(M.sub(n.Root)),s("Root",Xt()),s("Spine",v),s("Head",v.clone().multiply(Nu(l.head.quaternion)));let C=[];for(let{side:Pe,target:I,q:Fe}of S){let ve="Thigh"+Pe,we="Shin"+Pe,ye="Foot"+Pe,oe=n[we].clone().sub(n[ve]),ee=n[ye].clone().sub(n[we]),le=I.clone().sub(o(ve)),Ee=le.clone().normalize(),Ie=(oe.lengthSq()-ee.lengthSq()+le.lengthSq())/(2*le.length()),k=Di(Pe*.18,0,1),T=k.addScaledVector(Ee,-Ee.dot(k)).normalize().multiplyScalar(Math.sqrt(Math.max(0,oe.lengthSq()-Ie*Ie))).addScaledVector(Ee,Ie),R=Xt().setFromUnitVectors(oe.normalize(),T.clone().normalize());s(ve,R),s(we,Xt().setFromUnitVectors(ee.normalize(),le.sub(T).normalize())),s(ye,Fe),C.push(new vt().setFromQuaternion(R).x)}s("Front",xi(Math.min(0,...C)*.96)),s("Back",xi(Math.max(0,...C)*.85));let F=v.clone().multiply(Nu(l["arm-1"].quaternion)).multiply(xi(0,0,.13));s("UpperArm1",F),s("Forearm1",F.multiply(Nu(l["fore-1"].quaternion)));let V=l.arm1.rotation,W=v.clone().multiply(xi(V.x*.64,-V.y,-.24-V.z*.53));s("UpperArm-1",W);let B=W.clone().multiply(xi(1.45+l.fore1.rotation.x*.75-.61*(1-Math.max(d,m,x,g))));s("Forearm-1",B);let U=o("SpearHand"),H=Kn.clone().applyQuaternion(l.blade.getWorldQuaternion(Xt())).applyAxisAngle(Kn,-p);H.x*=-1;let O=h.clash.clone().lerp(h.riposte,j((u-.365)/.061)),ne=Math.max(d,m),re=_(O).sub(U),me=re.length(),Q=n.Pike_socket.clone().sub(n.SpearHand),Le=Xt().setFromUnitVectors(Kn,re.clone().normalize()),Se=Q.clone().applyQuaternion(Le);H.lerp(re.clone().sub(Se).normalize(),ne).normalize();let pe=Xt().setFromUnitVectors(Kn,H);if(ne>.001){let Pe=Q.clone().applyQuaternion(pe),I=Math.sqrt(Math.max(0,me**2-Q.x**2-Q.z**2))-Q.y,Fe=Pe.addScaledVector(H,I),ve=Xt().setFromUnitVectors(Fe.normalize(),re.clone().normalize());pe.premultiply(Xt().slerp(ve,ne))}s("SpearHand",pe);let $=e.Pike_socket,Y=.129;$.position.copy(r.Pike_socket).addScaledVector(Kn.clone().applyQuaternion(t.SpearHand.clone().invert()),Y),i.scale.x=-1,i.position.copy(l.position),i.rotation.y=p,i.updateMatrixWorld(!0);let he=o("Pike_socket"),be=Kn.clone().transformDirection($.matrixWorld),Me=O.clone().sub(he),se=Me.dot(be);return{pole:he,axis:be,hand:o("SpearHand"),distance:me,extension:Y,miss:Me.addScaledVector(be,-se).length(),along:se,tail:he.y-.6912*be.y,lowest:Math.min(o("Foot1").y,o("Foot-1").y),hip:o("Root").y}}}function N0(i,e){let t={},n={},r={};i.updateMatrixWorld(!0),i.traverse(m=>{m.isBone&&(t[m.name]=m,n[m.name]=m.getWorldQuaternion(Xt()),r[m.name]=m.getWorldPosition(Di()))});let s=e.tracks.map(m=>{let[x,g]=m.name.split(".");return[t[x][g],m.createInterpolant()]}),o=m=>t[m].getWorldPosition(Di());function a(m,x){let g=t[m];g.quaternion.copy(g.parent.getWorldQuaternion(Xt()).invert()).multiply(x).multiply(n[m]),g.updateMatrixWorld(!0)}function l(m,x){return r[x].clone().sub(r[m])}let c=l("Arm-1","Elbow-1"),u=l("Elbow-1","Hand-1");function h(m,x,g){let p=o("Arm-1"),y=m.clone().sub(p),_=c.length(),v=u.length(),S=_t.clamp(y.length(),Math.abs(_-v)+.002,_+v-.002);y.normalize();let w=(_*_-v*v+S*S)/(2*S),A=Di(-.48,-.78,-.93),E=A.addScaledVector(y,-A.dot(y)).normalize().multiplyScalar(Math.sqrt(Math.max(0,_*_-w*w))).addScaledVector(y,w),b=(C,F,V)=>{let W=t[C].getWorldQuaternion(Xt()).multiply(n[C].clone().invert());a(C,W.slerp(Xt().setFromUnitVectors(F.clone().normalize(),V.clone().normalize()),g))};b("Arm-1",c,E),b("Elbow-1",u,y.multiplyScalar(S).sub(E));let M=o("Hand-1");return b("Hand-1",Kn,x(M)),M}function f(m,...x){for(let g=1;g<x.length;g++){let[p,y,_=0]=x[g-1],[v,S,w=0]=x[g];if(m>v)continue;let A=v-p,E=Rt((m-p)/A);return y+(S-y)*E*E*(3-2*E)+A*E*(1-E)*((1-E)*_-E*w)}return x.at(-1)[1]}function d(m,x,g){let p=o("Arm-1"),y=x.clone().sub(p).setY(0).normalize(),_=C=>y.clone().multiplyScalar(Math.cos(C)).addScaledVector(Kn,Math.sin(C)),v=Math.PI/180,S=f(m,[-.82,-36],[-.48,13],[-.26,-5,-175],[0,-70,-95],[.105,-75],[.28,-70])*v,w=f(m,[-.82,45],[-.39,78],[-.17,42,-355],[0,-13,-260],[.1,-26],[.28,-20])*v;function A(C,F){let V=t[C].getWorldQuaternion(Xt()).multiply(n[C].clone().invert());a(C,V.slerp(F,g))}A("Arm-1",Xt().setFromUnitVectors(c.clone().normalize(),_(S))),A("Elbow-1",Xt().setFromUnitVectors(u.clone().normalize(),_(w)));let E=f(m,[-.82,55],[-.37,108],[-.19,70,-360],[0,-27.9,-535],[.052,-41],[.16,-36],[.28,-37])*v,b=_(E),M=_(E+Math.PI/2);A("Hand-1",Xt().setFromRotationMatrix(new nt().makeBasis(M,b,M.clone().cross(b))))}return(m,x,g,p,y)=>{i.position.setScalar(0),i.quaternion.identity();let _=g*2.55/.263,v=Math.min(5.32,.42+_*1.77);for(let[z,N]of s)z.fromArray(N.evaluate(v));i.updateMatrixWorld(!0);let{block:S,counter:w,wind:A}=an(g),E=j((g-.174)/.092),b=5.85*(g-.592),M=j((b+.88)/.37),C=j((g-.538)/.054),F=Rt((g-.295)/.049),V=j((g-.353)/.074),W=.055*S-.084*w+.078*C;function B(z,N){let ce=t[z],J=ce.parent.getWorldQuaternion(Xt());ce.quaternion.premultiply(J.clone().invert().multiply(N).multiply(J)),ce.updateMatrixWorld(!0)}let U=o("Neck"),H=xi(W,.037*w,0);B("Neck",H);for(let z of["BitTarget","ReinBridge"]){let N=t[z];N.position.copy(N.parent.worldToLocal(o(z).sub(U).applyQuaternion(H).add(U))),B(z,H)}B("Tail",xi(-.11*w,0,.14*S-.18*w+.13*C)),B("Switch",xi(0,0,.17*Ht(g,.36,.46,.59)));let O=o("Barrel").z-r.Barrel.z,ne=z=>z.clone().sub(y).applyAxisAngle(Kn,-p.course),re=ne(p.clash),me=ne(p.finish),Q=E*(.12+.19*S-.2*w-.11*A+.43*C),Le=xi(.04+.11*S-.18*w+.25*C,-.18*E-.27*S+.29*A-.48*C,Q),Se=f(b,[-.51,0],[-.235,.36,2.9],[0,1,1.3],[.09,1.06],[.28,.96]);Le.slerp(xi(-.1+.31*Se,-.24+.36*Se,.03+.51*Se),M);let pe=t.Spine.getWorldQuaternion(Xt()).multiply(n.Spine.clone().invert()),$=o("Arm1"),Y=o("Hand1"),he=t.Hand1.getWorldQuaternion(Xt()),be=o("Elbow1");a("Spine",pe.slerp(Le,E));let Me=o("Arm1"),se=Y.clone().sub(Me),Pe=se.length(),I=be.distanceTo($),Fe=be.distanceTo(Y),ve=Math.min(Pe,I+Fe-1e-4),we=(I*I-Fe*Fe+ve*ve)/(2*ve);se.normalize();let ye=be.clone().sub(Me),oe=ye.addScaledVector(se,-ye.dot(se)).normalize().multiplyScalar(Math.sqrt(Math.max(0,I*I-we*we))).addScaledVector(se,we);B("Arm1",Xt().setFromUnitVectors(o("Elbow1").sub(Me).normalize(),oe.clone().normalize())),B("Elbow1",Xt().setFromUnitVectors(o("Hand1").sub(o("Elbow1")).normalize(),se.multiplyScalar(ve).sub(oe).normalize())),t.Hand1.quaternion.copy(t.Hand1.parent.getWorldQuaternion(Xt()).invert()).multiply(he),t.Hand1.updateMatrixWorld(!0),a("Head",xi(.2*E+.25*C,-.82*E,.11*C));let ee=(...z)=>{let N=Di(...z[0].slice(1));for(let ce=1;ce<z.length;ce++)N.lerp(Di(...z[ce].slice(1)),j((g-z[ce-1][0])/(z[ce][0]-z[ce-1][0])));return N},le=ee([.18,-.28,1.23,.157],[.271,-.401,1.31,.026],[.344,-.41,1.19,.193],[.372,-.41,1.19,.193],[.436,-.33,1.34,-.065],[.525,-.337,1.55,-.012]);le.z+=O,M<1&&h(le,z=>{let N=ee([.18,-.12,1,.14],[.277,-.76,.3,-.6],[.344,-.78,.1,-.68],[.363,-.78,.1,-.68],[.439,-.51,.48,-.5],[.536,-.1,.88,-.52]).normalize();return N.lerp(re.clone().sub(z).normalize(),F*(1-V)).normalize(),N},E),M>0&&d(b,me,M);let Ee=Kn.clone().applyQuaternion(t["Hand-1"].getWorldQuaternion(Xt()).multiply(n["Hand-1"].clone().invert()));i.position.copy(y),i.rotation.y=p.course,i.updateMatrixWorld(!0);let Ie=Ee.applyAxisAngle(Kn,p.course),k=o("Hand-1"),T=g<.45?p.clash:p.finish,R=T.clone().sub(k).dot(Ie),D=k.clone().addScaledVector(Ie,R);return{wrist:k,elbow:o("Elbow-1"),shoulder:o("Arm-1"),axis:Ie,tip:k.clone().addScaledVector(Ie,.7161),world:D,along:R,miss:T.distanceTo(D),clock:v,boots:Object.entries(t).filter(([z])=>z.startsWith("Foot")).map(([z])=>[z,o(z)])}}}var yd=Kr+.64*5.85;var al=(...i)=>new L(...i),Jr=()=>new st,Ou=al(0,1,0);function O0(i,e){let t={},n={},r={},s=[],o=a=>t[a].getWorldPosition(al());return i.updateMatrixWorld(!0),i.traverse(a=>{a.isBone&&(t[a.name]=a,n[a.name]=o(a.name),r[a.name]=a.getWorldQuaternion(Jr()),s.push([a,a.position.clone(),a.quaternion.clone()]))}),(a,l,c,u,h,f)=>{for(let[m,x,g]of s)m.position.copy(x),m.quaternion.copy(g);let d=e(a,l,Math.min(c,.64),u,h);if(f>yd){i.position.set(0,0,0),i.quaternion.identity(),i.updateMatrixWorld(!0);let{course:m}=u,x=$r(m,a.home),g=f-yd,p=j(g/1.08),y=t["Hand-1"],_=y.getWorldQuaternion(Jr()).slerp(r["Hand-1"],p);for(let C of["Barrel","Rider"]){let F=t[C];F.position.copy(F.parent.worldToLocal(o(C).sub(al(0,0,1.83))))}for(let[C,F,V]of s)C.position.lerp(F,p),C.quaternion.slerp(V,p);i.updateMatrixWorld(!0),y.quaternion.copy(y.parent.getWorldQuaternion(Jr()).invert()).multiply(_);let v=h.clone().add(al(0,0,1.83).applyAxisAngle(Ou,m)),S=_t.clamp((f-5.23)/2.39,0,1),w=C=>C<.12?C*C/.24:C-.06,A=S<.5?w(S)/.88:1-w(1-S)/.88,E=v.clone().lerp(u.b,A),b=m+x*A,M=.009*Math.sin(Math.PI*S)**2*Math.sin(6*Math.PI*(f-5.23)/.76);E.y+=M;for(let[C,F]of["Hind-1","Fore-1","Hind1","Fore1"].entries()){let V=0,W=0;for(let Se=0;Se<3;Se++){let pe=_t.clamp((f-5.23-.19*C-.76*Se)/.3,0,1);V+=j(pe)/3,W+=Math.sin(Math.PI*pe)**2}let B=[F,"Upper"+F,"Joint"+F,"Fetlock"+F,"Foot"+F],U=B.map(Se=>n[Se]),H=(Se,pe)=>U[4].clone().applyAxisAngle(Ou,pe).add(Se),O=H(v,m).lerp(H(u.b,a.home),V).sub(E).applyAxisAngle(Ou,-b);O.y+=.083*W;let ne=O.clone().sub(U[4]),re=Jr().setFromEuler(new vt(.21*W,x*(V-A),0)),me=[o(F),U[1].clone().addScaledVector(ne,.2),U[2].clone().addScaledVector(ne,.5).add(al(0,0,(C%2?.08:-.08)*W)),U[3].clone().sub(U[4]).applyQuaternion(re).add(O),O],Q=j(g/.35),Le=B.map(Se=>[o(Se),t[Se].getWorldQuaternion(Jr())]);B.forEach((Se,pe)=>{let $=t[Se],Y=pe===4?re:Jr().setFromUnitVectors(U[pe+1].clone().sub(U[pe]).normalize(),me[pe+1].clone().sub(me[pe]).normalize());$.position.copy($.parent.worldToLocal(Le[pe][0].lerp(me[pe],Q))),$.quaternion.copy($.parent.getWorldQuaternion(Jr()).invert()).multiply(Le[pe][1].slerp(Y.multiply(r[Se]),Q)),$.updateMatrixWorld(!0)})}i.position.copy(E),i.rotation.y=b,i.updateMatrixWorld(!0),d.wrist=o("Hand-1"),d.elbow=o("Elbow-1"),d.shoulder=o("Arm-1"),d.axis=Ou.clone().applyQuaternion(y.getWorldQuaternion(Jr()).multiply(r["Hand-1"].clone().invert())),d.tip=d.wrist.clone().addScaledVector(d.axis,.7161),d.boots=d.boots.map(([C])=>[C,o(C)])}return d.lowest=Math.min(...d.boots.map(([,m])=>m.y)),d}}var Wo=(...i)=>new L(...i),Fi=()=>new st,Go=(i,e=0,t=0)=>Fi().setFromEuler(new vt(i,e,t)),Bu=i=>new st(i.x,-i.y,-i.z,i.w),Tr=Wo(0,1,0);function B0(i){i.updateMatrixWorld(!0);let e={},t={},n={},r={};i.traverse(l=>{l.isBone&&(e[l.name]=l,t[l.name]=l.getWorldQuaternion(Fi()),n[l.name]=l.getWorldPosition(Wo()),r[l.name]=l.position.clone())});function s(l,c){let u=e[l];u.quaternion.copy(u.parent.getWorldQuaternion(Fi()).invert()).multiply(c).multiply(t[l]),u.updateMatrixWorld(!0)}let o=l=>e[l].getWorldPosition(Wo()),a=e.Root;return(l,c,u,h)=>{i.scale.setScalar(1),i.position.setScalar(0),i.quaternion.identity(),i.updateMatrixWorld(!0);let{block:f,counter:d,wind:m,kill:x}=an(c),g=l.rotation.y,p=l.position.clone();function y(se){return se=se.clone().sub(p).applyAxisAngle(Tr,-g),se.x*=-1,se}let _=Bu(l.spine.quaternion),v=[],S=n.Foot1.y,w=j(c/.225),A=j((c-.11)/.16),E=u.yaw+Math.PI;for(let se of[-1,1]){let Pe="Foot"+se,I=Wo(-n[Pe].x,S,0).applyAxisAngle(Tr,l.home).add(h);{let Fe=Wo(-se*.121,S,se*.091).applyAxisAngle(Tr,E).add(h),ve=j((w-(se===1?0:.45))/.55),we=I.lerp(Fe,ve);we.y+=.055*Math.sin(Math.PI*ve)**2;let ye=l.home+Math.atan2(Math.sin(E-l.home),Math.cos(E-l.home))*ve;v.push({side:se,target:y(we),q:Go(0,g-ye)})}}let b=n.Root.clone();b.y+=Math.min(0,l.spine.position.y-l.rest)*.48-.022*A,b.z=-.36*(.13*d-.082*f);for(let{side:se,target:Pe}of v){let I=n["Thigh"+se].clone().sub(n.Root).add(b).sub(Pe);b.y=Math.min(b.y,Pe.y+Math.sqrt(Math.max(.02,.454**2-I.x**2-I.z**2)))}a.position.copy(r.Root).add(b.sub(n.Root)),s("Root",Fi()),s("Spine",_),s("Head",_.clone().multiply(Bu(l.head.quaternion)));let M=[];for(let{side:se,target:Pe,q:I}of v){let Fe="Thigh"+se,ve="Shin"+se,we="Foot"+se,ye=n[ve].clone().sub(n[Fe]),oe=n[we].clone().sub(n[ve]),ee=Pe.clone().sub(o(Fe)),le=ee.clone().normalize(),Ee=(ye.lengthSq()-oe.lengthSq()+ee.lengthSq())/(2*ee.length()),Ie=Wo(se*.18,0,1),k=Ie.addScaledVector(le,-le.dot(Ie)).normalize().multiplyScalar(Math.sqrt(Math.max(0,ye.lengthSq()-Ee*Ee))).addScaledVector(le,Ee),T=Fi().setFromUnitVectors(ye.normalize(),k.clone().normalize());s(Fe,T),s(ve,Fi().setFromUnitVectors(oe.normalize(),ee.sub(k).normalize())),s(we,I),M.push(new vt().setFromQuaternion(T).x)}s("Front",Go(Math.min(0,...M)*.96)),s("Back",Go(Math.max(0,...M)*.85));let C=_.clone().multiply(Bu(l["arm-1"].quaternion)).multiply(Go(0,0,.13));s("UpperArm1",C),s("Forearm1",C.multiply(Bu(l["fore-1"].quaternion)));let F=l.arm1.rotation,V=_.clone().multiply(Go(F.x*.64,-F.y,-.24-F.z*.53));s("UpperArm-1",V);let W=V.clone().multiply(Go(1.45+l.fore1.rotation.x*.75-.61*(1-Math.max(f,d,m,x))));s("Forearm-1",W);let B=o("SpearHand"),U=Tr.clone().applyQuaternion(l.blade.getWorldQuaternion(Fi())).applyAxisAngle(Tr,-g);U.x*=-1;let H=u.staff.blockPoint.clone().lerp(u.staff.parry,j((c-.365)/.063)),O=Math.max(f,d),ne=y(H).sub(B),re=ne.length(),me=n.Pike_socket.clone().sub(n.SpearHand),Q=Fi().setFromUnitVectors(Tr,ne.clone().normalize()),Le=me.clone().applyQuaternion(Q);U.lerp(ne.clone().sub(Le).normalize(),O).normalize();let Se=Fi().setFromUnitVectors(Tr,U);if(O>.001){let se=me.clone().applyQuaternion(Se),Pe=Math.sqrt(Math.max(0,re**2-me.x**2-me.z**2))-me.y,I=se.addScaledVector(U,Pe),Fe=Fi().setFromUnitVectors(I.normalize(),ne.clone().normalize());Se.premultiply(Fi().slerp(Fe,O))}s("SpearHand",Se);let pe=e.Pike_socket,$=.187-.09*f+.148*d-.16*Ht(c,.37,.403,.435);pe.position.copy(r.Pike_socket).addScaledVector(Tr.clone().applyQuaternion(t.SpearHand.clone().invert()),$),i.scale.x=-1,i.position.copy(l.position),i.rotation.y=g,i.updateMatrixWorld(!0);let Y=o("Pike_socket"),he=Tr.clone().transformDirection(pe.matrixWorld),be=H.clone().sub(Y),Me=be.dot(he);return{distance:re,extension:$,miss:be.addScaledVector(he,-Me).length(),along:Me,tail:Y.y-.6912*he.y,lowest:Math.min(o("Foot1").y,o("Foot-1").y),hip:o("Root").y}}}var Nt=(...i)=>new L(...i),zu=()=>new st,zn=(i,e=0,t=0)=>zu().setFromEuler(new vt(i,e,t)),qo=Nt(0,1,0);function z0(i){i.updateMatrixWorld(!0);let e={},t={},n={},r={};i.traverse(l=>{l.isBone&&(e[l.name]=l,t[l.name]=l.getWorldQuaternion(zu()),n[l.name]=l.getWorldPosition(Nt()),r[l.name]=l.position.clone())});let s=l=>e[l].getWorldPosition(Nt());function o(l,c,u=Nt()){let h=e[l],f=h.parent.getWorldQuaternion(zu()).invert();h.position.copy(r[l]).add(u.applyQuaternion(f)),h.quaternion.copy(f).multiply(c).multiply(t[l]),h.updateMatrixWorld(!0)}let a=(l,c)=>zu().setFromUnitVectors(l.clone().normalize(),c.clone().normalize());return(l,c,u,h,f)=>{let d=Math.min(c,.64),m=(oe,ee)=>j((f-oe)/(ee-oe)),x=m(4.79,5.64),g=m(6.82,7.81),p=Rt((f-5.28)/2.4)*5,y=m(5.25,5.59)*(1-m(7.32,7.68)),_=m(6.74,7.66),v=h.distanceTo(u.b);i.position.setScalar(0),i.quaternion.identity(),i.updateMatrixWorld(!0);let{block:S,counter:w}=an(d),A=(oe,ee)=>j((d-oe)/(ee-oe)),E=A(.008,.12)*(1-g),b=A(.15,.264)*(1-x),M=A(.43,.537)*(1-x),C=A(.526,.615)*(1-x),F=A(.593,.64)*(1-x),V=(d-.018)/.058,W=E*(1-b)*(1-x),B=Math.cos(Math.PI*(V-.43))*W+y*Math.sin(Math.PI*p),U=u.yaw,H=Math.atan2(Math.sin(l.home-U),Math.cos(l.home-U)),O=zn(0,H*(1-A(.028,.19)+_)),ne=.44*(.55*Rt(V/4)+.45*j(V/4)),re=Nt(.032*B-.043*w,0,ne+.043*S-.044*w-.026*M+.097*C);c>.64&&(re.z=.511+(v-.511)*(.72*m(5.04,7.62)+.28*Rt(p/4.35)));let me=[],Q=.014*E+.009*W*Math.sin(V*Math.PI)**2+.02*b+.023*S+.014*w-.012*M+.065*C;for(let oe of[-1,1]){let ee="Foot"+oe,le=n[ee].clone().applyAxisAngle(qo,H),Ee=0,Ie=H;for(let[T,R]of oe<0?[[0,.085],[2,.318]]:[[1,.226],[3,.552]]){let D=Rt((V-T)/.91),z=D*D*(3-2*D);le.lerp(n[ee].clone().add(Nt(oe*.012,0,R)),z),Ie*=1-z,Ee+=Math.sin(Math.PI*D)**2}for(let[T,R]of oe<0?[[0,.73],[2,1.16],[4,v]]:[[1,.95],[3,v]]){let D=Rt((p-T)/.91),z=D*D*(3-2*D),N=n[ee].clone();T>=3?(N.applyAxisAngle(qo,H),Ie=H*z):N.x+=oe*.012,N.z+=R,le.lerp(N,z),Ee+=Math.sin(Math.PI*D)**2}le.y+=.047*Ee,me.push({s:oe,target:le,lift:Ee,turn:Ie});let k=n["Thigh"+oe].clone().applyQuaternion(O).add(re).sub(le);Q=Math.max(Q,k.y-Math.sqrt(.624**2-k.x*k.x-k.z*k.z))}re.y=-Q,o("Root",O,re);let Le=O.clone().multiply(zn(.058*E+.16*S-.13*w-.08*M+.46*C+.07*F,-.044*B-.34*S+.18*w+.24*M-.67*C,.042*B+.08*w));o("Prelate",Le),o("Portrait",zn(.04*E+.12*C,H*(1-A(.004,.098)+_)-.1*S-.07*C));for(let{s:oe,target:ee,lift:le,turn:Ee}of me){let Ie="Thigh"+oe,k="Shin"+oe,T="Foot"+oe,R=n[k].clone().sub(n[Ie]),D=n[T].clone().sub(n[k]),z=ee.clone().sub(s(Ie)),N=z.clone().normalize(),ce=(R.lengthSq()-D.lengthSq()+z.lengthSq())/(2*z.length()),J=Nt(.018*oe,0,1).applyQuaternion(O),fe=J.addScaledVector(N,-N.dot(J)).normalize().multiplyScalar(Math.sqrt(Math.max(0,R.lengthSq()-ce*ce))).addScaledVector(N,ce);o(Ie,a(R.clone().applyQuaternion(O),fe).multiply(O)),o(k,a(D.clone().applyQuaternion(O),z.sub(fe)).multiply(O)),o(T,zn(0,Ee));let de=1.65*Math.max(0,ee.clone().sub(re).applyQuaternion(O.clone().invert()).z-n[T].z)+.06*le+.046*E;o("Robe"+oe,O.clone().multiply(zn(-de)),Nt(-.023*B,Q+.029*E+.05*le,0)),o("Stole"+oe,O.clone().multiply(zn(-de-.03*E,0,oe*.024*E)),Nt(0,Q*.55,0)),o("Fringe"+oe,O.clone().multiply(zn(-de-.05*E-.045*w-.09*C)))}o("RearHem",O.clone().multiply(zn(.13*E)),Nt(0,Q+.014*E,0)),o("Mantle",O.clone().multiply(zn(.08*E+.085*C)),Nt(0,Q+.025*E,.06*C)),o("Train",O.clone().multiply(zn(.17*E+.06*C)));for(let oe of[-1,1])o("Wing"+oe,O.clone().multiply(zn(.09*E+.06*C,0,.045*oe*E)));let Se=Le.clone().multiply(zn(-.18*E+.14*B-.24*M+.51*C,0,-.12*E));o("Sleeve-1",Se),o("Forearm-1",Se.clone().multiply(zn(-.38*E-.22*w)));let pe=A(.369,.438),$=A(.524,.604),Y=A(.539,.612),he=n.Forearm1.clone().sub(n.Sleeve1),be=n.Grip.clone().sub(n.Forearm1),Me=he.clone().normalize().lerp(Nt(.54,-.44,.71),E).lerp(Nt(.33,-.2,.92),S).lerp(Nt(.62,-.26,.74),pe).lerp(Nt(.62,.71,.33),M).lerp(Nt(.32,-.4,.83),$),se=be.clone().normalize().lerp(Nt(.45,.32,.89),E).lerp(Nt(.58,.04,.81),S).lerp(Nt(.57,.23,.8),pe).lerp(Nt(.53,.51,.68),M).lerp(Nt(.53,-.28,.77),Y);for(let[oe,ee,le]of[[Me,Nt(.54,-.44,.71),he],[se,Nt(.45,.32,.89),be]])oe.lerp(ee,x).lerp(le.clone().normalize(),g);o("Sleeve1",a(he,Me).premultiply(O)),o("Forearm1",a(be,se).premultiply(O)),e.Grip.position.copy(r.Grip),e.Grip.updateMatrixWorld(!0);let Pe=(.264*A(.055,.254)+.013*A(.41,.533))*(1-g),I=e.Cross_staff;I.position.copy(r.Cross_staff).addScaledVector(qo.clone().applyQuaternion(t.Grip.clone().invert()),Pe);let Fe=u.aim.clone().sub(h).applyAxisAngle(qo,-U);for(let oe=0;oe<4;oe++){let ee=s("Grip"),le=Nt(0,1,0).lerp(Nt(-.04,.998,.025),E).lerp(Nt(-.22,.95,.18),A(.205,.275)).lerp(Nt(-.54,.01,.84),S).lerp(Nt(-.13,.99,.04),pe).lerp(Nt(-.18,.86,-.49),M).normalize(),Ee=Fe.clone().sub(ee).normalize();le.lerp(Ee,A(.542,.605)).normalize().applyAxisAngle(Nt(1,0,0),.31*F).lerp(Nt(.12,.99,.05),x).normalize().lerp(qo,g).normalize().applyQuaternion(O);let Ie=ee.clone().sub(s("Forearm1"));Ie.addScaledVector(le,-le.dot(Ie)).normalize(),o("Grip",a(qo,le).multiply(zn(0,H*_)),Ie.multiplyScalar(.011))}I.quaternion.copy(t.Grip.clone().invert().multiply(zn(0,.99*A(.46,.57)*(1-x))).multiply(t.Cross_staff)),i.rotation.y=U,i.position.copy(h),i.updateMatrixWorld(!0);let ve=s("Grip"),we=s("Strike"),ye=we.clone().sub(ve).normalize();return{world:we,wrist:ve,axis:ye,elbow:s("Forearm1"),shoulder:s("Sleeve1"),tail:ve.y-(.942-Pe)*ye.y,boots:[s("Foot1"),s("Foot-1")],blockPoint:ve.clone().addScaledVector(ye,.33),parry:ve.clone().addScaledVector(ye,-.19),slide:Pe,aim:u.aim}}}var Yo=(...i)=>new L(...i),Ui=()=>new st,Xo=(i,e=0,t=0)=>Ui().setFromEuler(new vt(i,e,t)),Vu=i=>new st(i.x,-i.y,-i.z,i.w),Ar=Yo(0,1,0);function V0(i){i.updateMatrixWorld(!0);let e={},t={},n={},r={};i.traverse(l=>{l.isBone&&(e[l.name]=l,t[l.name]=l.getWorldQuaternion(Ui()),n[l.name]=l.getWorldPosition(Yo()),r[l.name]=l.position.clone())});function s(l,c){let u=e[l];u.quaternion.copy(u.parent.getWorldQuaternion(Ui()).invert()).multiply(c).multiply(t[l]),u.updateMatrixWorld(!0)}let o=l=>e[l].getWorldPosition(Yo()),a=e.Root;return(l,c,u,h)=>{i.scale.setScalar(1),i.position.setScalar(0),i.quaternion.identity(),i.updateMatrixWorld(!0);let{block:f,counter:d,wind:m,kill:x}=an(c),g=l.rotation.y,p=l.position.clone();function y(se){return se=se.clone().sub(p).applyAxisAngle(Ar,-g),se.x*=-1,se}let _=Vu(l.spine.quaternion),v=[],S=n.Foot1.y,w=j(c/.225),A=j((c-.11)/.16),E=u.yaw+Math.PI;for(let se of[-1,1]){let Pe="Foot"+se,I=Yo(-n[Pe].x,S,0).applyAxisAngle(Ar,l.home).add(h);{let Fe=Yo(-se*.121,S,se*.091).applyAxisAngle(Ar,E).add(h),ve=j((w-(se===1?0:.45))/.55),we=I.lerp(Fe,ve);we.y+=.055*Math.sin(Math.PI*ve)**2;let ye=l.home+Math.atan2(Math.sin(E-l.home),Math.cos(E-l.home))*ve;v.push({side:se,target:y(we),q:Xo(0,g-ye)})}}let b=n.Root.clone();b.y+=Math.min(0,l.spine.position.y-l.rest)*.48-.022*A,b.z=-.36*(.13*d-.082*f);for(let{side:se,target:Pe}of v){let I=n["Thigh"+se].clone().sub(n.Root).add(b).sub(Pe);b.y=Math.min(b.y,Pe.y+Math.sqrt(Math.max(.02,.454**2-I.x**2-I.z**2)))}a.position.copy(r.Root).add(b.sub(n.Root)),s("Root",Ui()),s("Spine",_),s("Head",_.clone().multiply(Vu(l.head.quaternion)));let M=[];for(let{side:se,target:Pe,q:I}of v){let Fe="Thigh"+se,ve="Shin"+se,we="Foot"+se,ye=n[ve].clone().sub(n[Fe]),oe=n[we].clone().sub(n[ve]),ee=Pe.clone().sub(o(Fe)),le=ee.clone().normalize(),Ee=(ye.lengthSq()-oe.lengthSq()+ee.lengthSq())/(2*ee.length()),Ie=Yo(se*.18,0,1),k=Ie.addScaledVector(le,-le.dot(Ie)).normalize().multiplyScalar(Math.sqrt(Math.max(0,ye.lengthSq()-Ee*Ee))).addScaledVector(le,Ee),T=Ui().setFromUnitVectors(ye.normalize(),k.clone().normalize());s(Fe,T),s(ve,Ui().setFromUnitVectors(oe.normalize(),ee.sub(k).normalize())),s(we,I),M.push(new vt().setFromQuaternion(T).x)}s("Front",Xo(Math.min(0,...M)*.96)),s("Back",Xo(Math.max(0,...M)*.85));let C=_.clone().multiply(Vu(l["arm-1"].quaternion)).multiply(Xo(0,0,.13));s("UpperArm1",C),s("Forearm1",C.multiply(Vu(l["fore-1"].quaternion)));let F=l.arm1.rotation,V=_.clone().multiply(Xo(F.x*.64,-F.y,-.24-F.z*.53));s("UpperArm-1",V);let W=V.clone().multiply(Xo(1.45+l.fore1.rotation.x*.75-.61*(1-Math.max(f,d,m,x))));s("Forearm-1",W);let B=o("SpearHand"),U=Ar.clone().applyQuaternion(l.blade.getWorldQuaternion(Ui())).applyAxisAngle(Ar,-g);U.x*=-1;let H=u.sword.blockPoint.clone().lerp(u.sword.parry,j((c-.365)/.063)),O=Math.max(f,d),ne=y(H).sub(B),re=ne.length(),me=n.Pike_socket.clone().sub(n.SpearHand),Q=Ui().setFromUnitVectors(Ar,ne.clone().normalize()),Le=me.clone().applyQuaternion(Q);U.lerp(ne.clone().sub(Le).normalize(),O).normalize();let Se=Ui().setFromUnitVectors(Ar,U);if(O>.001){let se=me.clone().applyQuaternion(Se),Pe=Math.sqrt(Math.max(0,re**2-me.x**2-me.z**2))-me.y,I=se.addScaledVector(U,Pe),Fe=Ui().setFromUnitVectors(I.normalize(),ne.clone().normalize());Se.premultiply(Ui().slerp(Fe,O))}s("SpearHand",Se);let pe=e.Pike_socket,$=.187+.23*f+.226*d-.16*Ht(c,.37,.403,.435);pe.position.copy(r.Pike_socket).addScaledVector(Ar.clone().applyQuaternion(t.SpearHand.clone().invert()),$),i.scale.x=-1,i.position.copy(l.position),i.rotation.y=g,i.updateMatrixWorld(!0);let Y=o("Pike_socket"),he=Ar.clone().transformDirection(pe.matrixWorld),be=H.clone().sub(Y),Me=be.dot(he);return{distance:re,extension:$,miss:be.addScaledVector(he,-Me).length(),along:Me,tail:Y.y-.6912*he.y,lowest:Math.min(o("Foot1").y,o("Foot-1").y),hip:o("Root").y}}}var bM=[[0,-.186,.679,.146,.31,-.91,.29,0,0,0,0,0],[.33,-.186,.679,.146,.31,-.91,.29,0,0,0,0,0],[.64,-.246,.711,.186,.39,-.78,.51,-.05,.02,.01,-.01,0],[.84,-.329,.838,.225,.34,-.32,.91,-.13,.025,.02,-.02,0],[.96,-.369,.935,.221,.32,.39,.86,-.17,.02,.02,-.025,0],[1.14,-.354,1.067,.197,.38,.87,.31,-.24,0,.04,-.025,.04],[1.34,-.305,1.137,.23,.22,.96,.17,-.23,-.02,.04,-.024,.05],[1.45,-.186,1.16,.341,-.14,.87,.49,.02,0,0,-.012,.05],[1.55,.012,1.126,.435,-.61,.36,.71,.49,.03,-.05,.008,.08],[1.66,.201,1.06,.394,-.81,.4,.42,.96,.08,-.1,.033,.09],[1.8,.297,1.037,.316,-.55,.8,.22,1.13,.09,-.12,.046,.08],[1.98,.284,1.055,.335,-.52,.83,.18,1.1,.08,-.11,.045,.075],[2.15,.226,1.117,.375,-.34,.89,.28,.97,.05,-.09,.036,.08],[2.32,.124,1.175,.409,.18,.86,.5,.7,.04,-.055,.018,.07],[2.45,-.013,1.158,.445,.66,.41,.63,.36,.04,-.01,0,.055],[2.56,-.183,1.093,.397,.74,.31,.59,.1,.07,.025,-.02,.05],[2.74,-.382,.986,.27,.64,.6,.48,-.23,.08,.055,-.04,.04],[2.88,-.402,.99,.218,.57,.72,.4,-.31,.06,.05,-.041,.035],[3.12,-.395,1.062,.165,.63,.73,.23,-.39,.015,.04,-.035,.08],[3.37,-.374,1.181,.088,.72,.56,-.42,-.46,-.06,.035,-.032,.27],[3.57,-.318,1.264,.02,.65,.04,-.76,-.54,-.115,-.025,-.025,.46],[3.72,-.232,1.316,.035,.44,-.43,-.79,-.48,-.14,-.11,-.014,.53],[3.81,-.165,1.352,.118,-.23,-.18,-.96,-.23,-.11,-.17,.006,.45],[3.88,-.078,1.344,.262,-.56,.62,-.54,.08,-.025,-.23,.025,.32],[3.95,.035,1.2,.454,-.58,.64,.5,.48,.13,-.28,.042,.19],[4.02,.141,.982,.526,-.27,.03,.96,.83,.32,-.28,.056,.11],[4.09,.235,.806,.496,.36,-.53,.77,1.04,.47,-.235,.069,.055],[4.19,.242,.687,.418,.48,-.79,.39,1.13,.55,-.18,.078,.02],[4.34,.213,.649,.37,.38,-.86,.34,1.13,.56,-.17,.076,.01],[4.6,.217,.668,.386,.44,-.82,.36,1.1,.53,-.17,.072,.01],[4.84,.218,.671,.386,.44,-.82,.36,1.09,.52,-.17,.071,.01]],MM=[[0,0],[.17,.33],[.277,1.31],[.344,1.55],[.38,1.94],[.44,2.51],[.47,2.88],[.518,3.67],[.551,3.88],[.569,3.97],[.592,4.055],[.623,4.23],[.639,4.4]];function H0(i,e){let t=0;for(;t<i.length-2&&i[t+1][0]<e;)t++;let n=i[Math.max(0,t-1)],r=i[t],s=i[t+1],o=i[Math.min(t+2,i.length-1)],a=s[0]-r[0],l=Math.max(0,Math.min(1,(e-r[0])/a));function c(u,h,f,d){if(u===h||h===f)return 0;let m=(h[d]-u[d])/(h[0]-u[0]),x=(f[d]-h[d])/(f[0]-h[0]);return m*x<=0?0:2*m*x/(m+x)}return r.map((u,h)=>u+(s[h]-u)*l*l*(3-2*l)+a*l*(1-l)*((1-l)*c(n,r,s,h)-l*c(r,s,o,h)))}var Hu=(i,e)=>H0(bM,e?i:H0(MM,i)[1]);var Dn=(...i)=>new L(...i),$o=()=>new st,ji=(i,e=0,t=0)=>$o().setFromEuler(new vt(i,e,t)),G0=Dn(0,1,0);function W0(i){i.updateMatrixWorld(!0);let e={},t={},n={},r={};i.traverse(l=>{l.isBone&&(e[l.name]=l,t[l.name]=l.getWorldQuaternion($o()),n[l.name]=l.getWorldPosition(Dn()),r[l.name]=l.position.clone())});let s=l=>e[l].getWorldPosition(Dn());function o(l,c,u=Dn()){let h=e[l],f=h.parent.getWorldQuaternion($o()).invert();h.position.copy(r[l]).add(u.applyQuaternion(f)),h.quaternion.copy(f).multiply(c).multiply(t[l]),h.updateMatrixWorld(!0)}let a=(l,c)=>$o().setFromUnitVectors(l.clone().normalize(),c.clone().normalize());return(l,c,u,h,f)=>{let d=Math.min(c,.639),m=(ke,Qe)=>j((f-ke)/(Qe-ke)),x=m(4.79,5.66),g=m(6.85,7.81),p=Rt((f-5.28)/2.4)*5,y=m(5.25,5.59)*(1-m(7.32,7.68)),_=m(6.74,7.66),v=h.distanceTo(u.b);i.position.setScalar(0),i.quaternion.identity(),i.updateMatrixWorld(!0);let S=u.solo,[w,A,E,b,M,C,F,V,W,B,U,H]=Hu(S?u.seconds:d,S);x&&(A+=(-.186-A)*x,E+=(.679-E)*x,b+=(.146-b)*x,M+=(.31-M)*x,C+=(-.91-C)*x,F+=(.29-F)*x,V*=1-x,W*=1-x,B*=1-x,U*=1-x,H*=1-x,E+=.05*y,b+=.05*y);let O=(ke,Qe)=>j((d-ke)/(Qe-ke)),ne=S?j(w/.6):O(.008,.12)*(1-g),re=S?-1:(d-.018)/.058,me=S?0:ne*(1-O(.15,.264)),Q=Math.cos(Math.PI*(re-.43))*me+y*Math.sin(Math.PI*p),Le=S?0:u.yaw,Se=S?0:Math.atan2(Math.sin(l.home-Le),Math.cos(l.home-Le)),pe=ji(0,Se*(1-O(.028,.19)+_)),$=.269*(.55*Rt(re/4)+.45*j(re/4)),Y=j((w-3.74)/.43)*(1-x),he=j((w-3.61)/.25),be=-W*(1-he)+(1-x)*he*(.08+.39*j((w-3.84)/.32)),Me=V*(1-.26*Y),se=Dn(.019*Q+U,0,$+(S?.035*Y:-.047*j((w-2.95)/.66)+.108*Y+.015*j((w-4.055)/.17)));f>=4.75545&&(se.z=.345+(v-.345)*(.72*m(5.04,7.62)+.28*Rt(p/4.35)));let Pe=[],I=.011*ne+.009*me*Math.sin(re*Math.PI)**2+.032*Y+.018*y;for(let ke of[-1,1]){let Qe="Foot"+ke,at=n[Qe].clone().applyAxisAngle(G0,Se),Z=0,bt=Se;for(let[gt,_e]of ke<0?[[0,.085],[2,.158]]:[[1,.14],[3,.37]]){let qe=Rt((re-gt)/.91),tt=qe*qe*(3-2*qe);at.lerp(n[Qe].clone().add(Dn(ke*.012,0,_e)),tt),bt*=1-tt,Z+=Math.sin(Math.PI*qe)**2}for(let[gt,_e]of ke<0?[[0,.61],[2,1.14],[4,v]]:[[1,.88],[3,v]]){let qe=Rt((p-gt)/.91),tt=qe*qe*(3-2*qe),mt=n[Qe].clone();gt>=3?(mt.applyAxisAngle(G0,Se),bt=Se*tt):mt.x+=ke*.012,mt.z+=_e,at.lerp(mt,tt),Z+=Math.sin(Math.PI*qe)**2}at.y+=.047*Z,Pe.push({s:ke,target:at,lift:Z,turn:bt});let lt=n["Leg"+ke].clone().applyQuaternion(pe).add(se).sub(at);I=Math.max(I,lt.y-Math.sqrt(.619**2-lt.x*lt.x-lt.z*lt.z))}se.y=-I,o("Root",pe,se);let Fe=pe.clone().multiply(ji(be,0,B*(1-.6*Y))).multiply(ji(0,Me));o("Body",Fe),o("Head",ji(.4*W,Se*(1-O(.004,.098)+_)+.15*V,.45*B));for(let{s:ke,target:Qe,lift:at,turn:Z}of Pe){let bt="Leg"+ke,lt="Shin"+ke,gt="Foot"+ke,_e=n[lt].clone().sub(n[bt]),qe=n[gt].clone().sub(n[lt]),tt=Qe.clone().sub(s(bt)),mt=tt.clone().normalize(),sn=(_e.lengthSq()-qe.lengthSq()+tt.lengthSq())/(2*tt.length()),qt=Dn(.018*ke,0,1).applyQuaternion(pe),Un=qt.addScaledVector(mt,-mt.dot(qt)).normalize().multiplyScalar(Math.sqrt(Math.max(0,_e.lengthSq()-sn*sn))).addScaledVector(mt,sn);o(bt,a(_e.clone().applyQuaternion(pe),Un).multiply(pe)),o(lt,a(qe.clone().applyQuaternion(pe),tt.sub(Un)).multiply(pe)),o(gt,ji(0,Z))}let ve=pe.clone().multiply(ji(.18*ne+.12*Y));o("Mantle",ve,Dn(0,I+.012*ne,0)),o("Train",ve.clone().multiply(ji(.08*ne)));for(let ke of[-1,1])o("Wing"+ke,ve,Dn(0,0,-.045*ne));let we=Math.sin(Math.PI*(re-.44))*me+y*Math.sin(Math.PI*p),ye=pe.clone().multiply(ji(.22*we+.19*V,0,.09*ne+H));o("Arm1",ye),o("Forearm1",ye.clone().multiply(ji(-.11*ne)));let oe=s("Arm-1"),ee=n["Forearm-1"].clone().sub(n["Arm-1"]),le=n.Weapon.clone().sub(n["Forearm-1"]),Ee=Dn(A,E,b+.025*we+.025*Y+(1-x)*.043*j((w-4.055)/.19)-(S?0:.088*Ht(w,3.84,4.03,4.3))).applyQuaternion(pe).add(Dn(.019*Q,-I,se.z)).sub(oe),Ie=Math.min(Ee.length(),ee.length()+le.length()-8e-4),k=Ee.normalize(),T=(ee.lengthSq()-le.lengthSq()+Ie*Ie)/(2*Ie),R=Dn(-.7,-.95,-.55).applyQuaternion(pe),D=R.addScaledVector(k,-R.dot(k)).normalize().multiplyScalar(Math.sqrt(Math.max(0,ee.lengthSq()-T**2))).addScaledVector(k,T),z=k.multiplyScalar(Ie).sub(D);o("Arm-1",a(ee.clone().applyQuaternion(pe),D).multiply(pe));let N=S?0:Ht(w,3.94,4.055,4.17),ce=Dn(M-.363*N,C-.025*N,F).normalize().applyQuaternion(pe),J=ji(-.305,0,.32),fe=a(le,z),Re=Dn(0,-1,0).applyQuaternion(J).applyQuaternion(fe),de=z.clone().normalize(),Te=Re.clone().projectOnPlane(de).normalize(),Ye=ce.clone().projectOnPlane(de).normalize(),ze=Math.atan2(de.dot(Te.clone().cross(Ye)),Te.dot(Ye));if(w>3.91&&w<4.32){let ke=j((w-3.91)/.08)*(1-j((w-4.22)/.1)),Qe=-3.14+2.58*j((w-3.98)/.235);ze+=ke*Math.atan2(Math.sin(Qe-ze),Math.cos(Qe-ze))}fe.premultiply($o().setFromAxisAngle(de,ze));let Ne=ce.clone().applyQuaternion(fe.clone().invert()),et=le.clone().normalize(),G=et.clone().cross(Dn(0,-1,0).applyQuaternion(J)).normalize(),Ce=Math.atan2(et.clone().cross(Ne).dot(G),et.dot(Ne)),De=Math.max(0,.56-Ce);fe.multiply($o().setFromAxisAngle(G,-De)),o("Forearm-1",fe);let Oe=fe.clone().multiply(J);Oe.premultiply(a(Dn(0,-1,0).applyQuaternion(Oe),ce)),o("Sword_hand",Oe),i.rotation.y=Le,i.position.copy(h),i.updateMatrixWorld(!0);let ge=s("Weapon"),xe=s("Point"),Ve=xe.clone().sub(ge).normalize();return{world:xe,sec:w,hips:s("Pelvis"),neck:s("Head"),direction:u.dir,wrist:ge,axis:Ve,tail:xe.y,boots:[s("Foot1"),s("Foot-1")],blockPoint:ge.clone().addScaledVector(Ve,.33),parry:ge.clone().addScaledVector(Ve,.28),aim:u.aim}}}var Qo=(...i)=>new L(...i),Ni=()=>new st,Ko=(i,e=0,t=0)=>Ni().setFromEuler(new vt(i,e,t)),Gu=i=>new st(i.x,-i.y,-i.z,i.w),Er=Qo(0,1,0);function q0(i){i.updateMatrixWorld(!0);let e={},t={},n={},r={};i.traverse(l=>{l.isBone&&(e[l.name]=l,t[l.name]=l.getWorldQuaternion(Ni()),n[l.name]=l.getWorldPosition(Qo()),r[l.name]=l.position.clone())});function s(l,c){let u=e[l];u.quaternion.copy(u.parent.getWorldQuaternion(Ni()).invert()).multiply(c).multiply(t[l]),u.updateMatrixWorld(!0)}let o=l=>e[l].getWorldPosition(Qo()),a=e.Root;return(l,c,u,h)=>{i.scale.setScalar(1),i.position.setScalar(0),i.quaternion.identity(),i.updateMatrixWorld(!0);let{block:f,counter:d,wind:m,kill:x}=an(c),g=l.rotation.y,p=l.position.clone();function y(se){return se=se.clone().sub(p).applyAxisAngle(Er,-g),se.x*=-1,se}let _=Gu(l.spine.quaternion),v=[],S=n.Foot1.y,w=j(c/.225),A=j((c-.11)/.16),E=u.yaw+Math.PI;for(let se of[-1,1]){let Pe="Foot"+se,I=Qo(-n[Pe].x,S,0).applyAxisAngle(Er,l.home).add(h);{let Fe=Qo(-se*.121,S,se*.091).applyAxisAngle(Er,E).add(h),ve=j((w-(se===1?0:.45))/.55),we=I.lerp(Fe,ve);we.y+=.055*Math.sin(Math.PI*ve)**2;let ye=l.home+Math.atan2(Math.sin(E-l.home),Math.cos(E-l.home))*ve;v.push({side:se,target:y(we),q:Ko(0,g-ye)})}}let b=n.Root.clone();b.y+=Math.min(0,l.spine.position.y-l.rest)*.48-.022*A,b.z=-.36*(.13*d-.082*f);for(let{side:se,target:Pe}of v){let I=n["Thigh"+se].clone().sub(n.Root).add(b).sub(Pe);b.y=Math.min(b.y,Pe.y+Math.sqrt(Math.max(.02,.454**2-I.x**2-I.z**2)))}a.position.copy(r.Root).add(b.sub(n.Root)),s("Root",Ni()),s("Spine",_),s("Head",_.clone().multiply(Gu(l.head.quaternion)));let M=[];for(let{side:se,target:Pe,q:I}of v){let Fe="Thigh"+se,ve="Shin"+se,we="Foot"+se,ye=n[ve].clone().sub(n[Fe]),oe=n[we].clone().sub(n[ve]),ee=Pe.clone().sub(o(Fe)),le=ee.clone().normalize(),Ee=(ye.lengthSq()-oe.lengthSq()+ee.lengthSq())/(2*ee.length()),Ie=Qo(se*.18,0,1),k=Ie.addScaledVector(le,-le.dot(Ie)).normalize().multiplyScalar(Math.sqrt(Math.max(0,ye.lengthSq()-Ee*Ee))).addScaledVector(le,Ee),T=Ni().setFromUnitVectors(ye.normalize(),k.clone().normalize());s(Fe,T),s(ve,Ni().setFromUnitVectors(oe.normalize(),ee.sub(k).normalize())),s(we,I),M.push(new vt().setFromQuaternion(T).x)}s("Front",Ko(Math.min(0,...M)*.96)),s("Back",Ko(Math.max(0,...M)*.85));let C=_.clone().multiply(Gu(l["arm-1"].quaternion)).multiply(Ko(0,0,.13));s("UpperArm1",C),s("Forearm1",C.multiply(Gu(l["fore-1"].quaternion)));let F=l.arm1.rotation,V=_.clone().multiply(Ko(F.x*.64,-F.y,-.24-F.z*.53));s("UpperArm-1",V);let W=V.clone().multiply(Ko(1.45+l.fore1.rotation.x*.75-.61*(1-Math.max(f,d,m,x))));s("Forearm-1",W);let B=o("SpearHand"),U=Er.clone().applyQuaternion(l.blade.getWorldQuaternion(Ni())).applyAxisAngle(Er,-g);U.x*=-1;let H=u.sword.blockPoint.clone().lerp(u.sword.parry,j((c-.365)/.063)),O=Math.max(f,d),ne=y(H).sub(B),re=ne.length(),me=n.Pike_socket.clone().sub(n.SpearHand),Q=Ni().setFromUnitVectors(Er,ne.clone().normalize()),Le=me.clone().applyQuaternion(Q);U.lerp(ne.clone().sub(Le).normalize(),O).normalize();let Se=Ni().setFromUnitVectors(Er,U);if(O>.001){let se=me.clone().applyQuaternion(Se),Pe=Math.sqrt(Math.max(0,re**2-me.x**2-me.z**2))-me.y,I=se.addScaledVector(U,Pe),Fe=Ni().setFromUnitVectors(I.normalize(),ne.clone().normalize());Se.premultiply(Ni().slerp(Fe,O))}s("SpearHand",Se);let pe=e.Pike_socket,$=.187+.23*f+.226*d-.16*Ht(c,.37,.403,.435);pe.position.copy(r.Pike_socket).addScaledVector(Er.clone().applyQuaternion(t.SpearHand.clone().invert()),$),i.scale.x=-1,i.position.copy(l.position),i.rotation.y=g,i.updateMatrixWorld(!0);let Y=o("Pike_socket"),he=Er.clone().transformDirection(pe.matrixWorld),be=H.clone().sub(Y),Me=be.dot(he);return{distance:re,extension:$,miss:be.addScaledVector(he,-Me).length(),along:Me,tail:Y.y-.6912*he.y,lowest:Math.min(o("Foot1").y,o("Foot-1").y),hip:o("Root").y}}}var En=(...i)=>new L(...i),Zo=()=>new st,Ji=(i,e=0,t=0)=>Zo().setFromEuler(new vt(i,e,t)),X0=En(0,1,0);function Y0(i){i.updateMatrixWorld(!0);let e={},t={},n={},r={};i.traverse(l=>{l.isBone&&(e[l.name]=l,t[l.name]=l.getWorldQuaternion(Zo()),n[l.name]=l.getWorldPosition(En()),r[l.name]=l.position.clone())});let s=l=>e[l].getWorldPosition(En());function o(l,c,u=En()){let h=e[l],f=h.parent.getWorldQuaternion(Zo()).invert();h.position.copy(r[l]).add(u.applyQuaternion(f)),h.quaternion.copy(f).multiply(c).multiply(t[l]),h.updateMatrixWorld(!0)}let a=(l,c)=>Zo().setFromUnitVectors(l.clone().normalize(),c.clone().normalize());return(l,c,u,h,f)=>{let d=Math.min(c,.639),m=(ke,Qe)=>j((f-ke)/(Qe-ke)),x=m(4.79,5.66),g=m(6.85,7.81),p=Rt((f-5.28)/2.4)*5,y=m(5.25,5.59)*(1-m(7.32,7.68)),_=m(6.74,7.66),v=h.distanceTo(u.b);i.position.setScalar(0),i.quaternion.identity(),i.updateMatrixWorld(!0);let S=u.solo,[w,A,E,b,M,C,F,V,W,B,U,H]=Hu(S?u.seconds:d,S);x&&(A+=(-.186-A)*x,E+=(.679-E)*x,b+=(.146-b)*x,M+=(.31-M)*x,C+=(-.91-C)*x,F+=(.29-F)*x,V*=1-x,W*=1-x,B*=1-x,U*=1-x,H*=1-x,E+=.05*y,b+=.05*y);let O=(ke,Qe)=>j((d-ke)/(Qe-ke)),ne=S?j(w/.6):O(.008,.12)*(1-g),re=S?-1:(d-.018)/.058,me=S?0:ne*(1-O(.15,.264)),Q=Math.cos(Math.PI*(re-.43))*me+y*Math.sin(Math.PI*p),Le=S?0:u.yaw,Se=S?0:Math.atan2(Math.sin(l.home-Le),Math.cos(l.home-Le)),pe=Ji(0,Se*(1-O(.028,.19)+_)),$=.269*(.55*Rt(re/4)+.45*j(re/4)),Y=j((w-3.74)/.43)*(1-x),he=j((w-3.61)/.25),be=-W*(1-he)+(1-x)*he*(.08+.39*j((w-3.84)/.32)),Me=V*(1-.26*Y),se=En(.019*Q+U,0,$+(S?.035*Y:-.047*j((w-2.95)/.66)+.108*Y+.015*j((w-4.055)/.17)));f>=4.75545&&(se.z=.345+(v-.345)*(.72*m(5.04,7.62)+.28*Rt(p/4.35)));let Pe=[],I=.011*ne+.009*me*Math.sin(re*Math.PI)**2+.032*Y+.018*y;for(let ke of[-1,1]){let Qe="Foot"+ke,at=n[Qe].clone().applyAxisAngle(X0,Se),Z=0,bt=Se;for(let[gt,_e]of ke<0?[[0,.085],[2,.158]]:[[1,.14],[3,.37]]){let qe=Rt((re-gt)/.91),tt=qe*qe*(3-2*qe);at.lerp(n[Qe].clone().add(En(ke*.012,0,_e)),tt),bt*=1-tt,Z+=Math.sin(Math.PI*qe)**2}for(let[gt,_e]of ke<0?[[0,.61],[2,1.14],[4,v]]:[[1,.88],[3,v]]){let qe=Rt((p-gt)/.91),tt=qe*qe*(3-2*qe),mt=n[Qe].clone();gt>=3?(mt.applyAxisAngle(X0,Se),bt=Se*tt):mt.x+=ke*.012,mt.z+=_e,at.lerp(mt,tt),Z+=Math.sin(Math.PI*qe)**2}at.y+=.047*Z,Pe.push({s:ke,target:at,lift:Z,turn:bt});let lt=n["Thigh"+ke].clone().applyQuaternion(pe).add(se).sub(at);I=Math.max(I,lt.y-Math.sqrt((n["Thigh"+ke].distanceTo(n["Shin"+ke])+n["Shin"+ke].distanceTo(n[Qe]))**2-lt.x*lt.x-lt.z*lt.z))}se.y=-I,o("Root",pe,se);let Fe=pe.clone().multiply(Ji(be,0,B*(1-.6*Y))).multiply(Ji(0,Me));o("Body",Fe),o("Skirt",pe.clone().multiply(Ji(-.19*ne-.13*Y))),o("Head",Ji(.4*W,Se*(1-O(.004,.098)+_)+.15*V,.45*B));for(let{s:ke,target:Qe,lift:at,turn:Z}of Pe){let bt="Thigh"+ke,lt="Shin"+ke,gt="Foot"+ke,_e=n[lt].clone().sub(n[bt]),qe=n[gt].clone().sub(n[lt]),tt=Qe.clone().sub(s(bt)),mt=tt.clone().normalize(),sn=(_e.lengthSq()-qe.lengthSq()+tt.lengthSq())/(2*tt.length()),qt=En(0,0,1).applyQuaternion(pe),Un=qt.addScaledVector(mt,-mt.dot(qt)).normalize().multiplyScalar(Math.sqrt(Math.max(0,_e.lengthSq()-sn*sn))).addScaledVector(mt,sn);o(bt,a(_e.clone().applyQuaternion(pe),Un).multiply(pe)),o(lt,a(qe.clone().applyQuaternion(pe),tt.sub(Un)).multiply(pe)),o(gt,Ji(0,Z))}let ve=pe.clone().multiply(Ji(.18*ne+.12*Y));o("Mantle",ve,En(0,I+.012*ne,0)),o("Train",ve.clone().multiply(Ji(.08*ne)));for(let ke of[-1,1])o("Wing"+ke,ve,En(0,0,-.045*ne));let we=Math.sin(Math.PI*(re-.44))*me+y*Math.sin(Math.PI*p),ye=pe.clone().multiply(Ji(.22*we+.19*V,0,-.025*ne+H));o("Arm1",ye),o("Forearm1",ye.clone().multiply(Ji(-.11*ne)));let oe=s("Arm-1"),ee=n["Forearm-1"].clone().sub(n["Arm-1"]),le=n.Weapon.clone().sub(n["Forearm-1"]),Ee=En(A,E+.09*Ht(w,2.85,3.3,3.75),b+.025*we+.025*Y+(1-x)*.043*j((w-4.055)/.19)-(S?0:.088*Ht(w,3.84,4.03,4.3))).applyQuaternion(pe).add(En(.019*Q,-I,se.z)).sub(oe),Ie=Math.min(Ee.length(),ee.length()+le.length()-8e-4),k=Ee.normalize(),T=(ee.lengthSq()-le.lengthSq()+Ie*Ie)/(2*Ie),R=En(-.7,-.95,-.55).applyQuaternion(pe),D=R.addScaledVector(k,-R.dot(k)).normalize().multiplyScalar(Math.sqrt(Math.max(0,ee.lengthSq()-T**2))).addScaledVector(k,T),z=k.multiplyScalar(Ie).sub(D);o("Arm-1",a(ee.clone().applyQuaternion(pe),D).multiply(pe));let N=S?0:Ht(w,3.94,4.055,4.17),ce=En(M-.363*N,C-.025*N,F).normalize().applyQuaternion(pe),J=a(En(0,-1,0),n.Point.clone().sub(n.Weapon)),fe=a(le,z),Re=En(0,-1,0).applyQuaternion(J).applyQuaternion(fe),de=z.clone().normalize(),Te=Re.clone().projectOnPlane(de).normalize(),Ye=ce.clone().projectOnPlane(de).normalize(),ze=Math.atan2(de.dot(Te.clone().cross(Ye)),Te.dot(Ye));if(w>3.91&&w<4.32){let ke=j((w-3.91)/.08)*(1-j((w-4.22)/.1)),Qe=-3.14+2.58*j((w-3.98)/.235);ze+=ke*Math.atan2(Math.sin(Qe-ze),Math.cos(Qe-ze))}fe.premultiply(Zo().setFromAxisAngle(de,ze));let Ne=ce.clone().applyQuaternion(fe.clone().invert()),et=le.clone().normalize(),G=et.clone().cross(En(0,-1,0).applyQuaternion(J)).normalize(),Ce=Math.atan2(et.clone().cross(Ne).dot(G),et.dot(Ne)),De=Math.max(0,.56-Ce);fe.multiply(Zo().setFromAxisAngle(G,-De)),o("Forearm-1",fe);let Oe=fe.clone().multiply(J);Oe.premultiply(a(En(0,-1,0).applyQuaternion(Oe),ce)),o("Grip",Oe.multiply(J.clone().invert())),i.rotation.y=Le,i.position.copy(h),i.updateMatrixWorld(!0);let ge=s("Weapon"),xe=s("Point"),Ve=xe.clone().sub(ge).normalize();return{world:xe,sec:w,hips:s("Pelvis"),neck:s("Head"),direction:u.dir,wrist:ge,axis:Ve,tail:xe.y,boots:[s("Foot1"),s("Foot-1")],blockPoint:ge.clone().addScaledVector(Ve,.33),parry:ge.clone().addScaledVector(Ve,.28),aim:u.aim}}}function Wu(i){let e={value:-1},t={value:new L},n=new Map,r=[];return i.traverseVisible(s=>{if(!s.isMesh||s.material.transparent||!s.material.map&&!s.isSkinnedMesh)return;let o=s.material;if(!n.has(o)){let a=o.clone();a.customProgramCacheKey=()=>o.customProgramCacheKey()+"fracturesV1",a.onBeforeCompile=(l,c)=>{o.onBeforeCompile(l,c),l.uniforms.hitCenter=t,l.uniforms.hitRange=e,l.vertexShader=`varying vec3 impactPos;
`+l.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 impactPos=(modelMatrix*vec4(transformed,1.)).xyz;`),l.fragmentShader=`varying vec3 impactPos;uniform vec3 hitCenter;uniform float hitRange;
`+l.fragmentShader.replace("#include <opaque_fragment>",`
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
 #include <opaque_fragment>`)},n.set(o,a)}s.material=n.get(o),r.push([s,o])}),{update(s,o){t.value.copy(s),e.value=o},dispose(){for(let[s,o]of r)s.material=o;for(let s of n.values())s.dispose()}}}function SM(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createImageData(128,128);for(let n=0;n<16384;n++){let r=n%128-64,s=Math.floor(n/128)-64,o=.72+.09*Math.sin(r*.18+s*.07)*Math.cos(s*.32)+Math.random()*.19,a=Math.pow(Math.max(0,1-Math.hypot(r,s)/64),1.9)*o;t.data.set([255,255,255,a*255],n*4)}return e.putImageData(t,0,0),new fi(i)}function $0(i){let e=new Kt({color:16757061,transparent:!0,depthWrite:!1,blending:_r,toneMapped:!1}),t=new Ri(new qn(1),e,95);t.frustumCulled=!1;let n=new Pi(16750134,0,3.5),r=new At;r.add(n,t),i.add(r),r.visible=!1;let s=SM(),o=[],a=Math.random;for(let m=0;m<28;m++){let x=new Ea(new vo({map:s,transparent:!0,depthWrite:!1,color:m===0?16757603:m%2?14274490:9537918,blending:m===0?_r:fr}));o.push(x),r.add(x)}let l=new Vt,c=new L(0,1,0),u=new L,h=Array.from({length:95},()=>new L(a()*2-1,a()*1.6-.41,a()*2-1).multiplyScalar(.22+a()*1.41)),f=new L,d=new L;return{frame(m,x,g,p,y){let _=m>=.592,v=m>=.64,S=(m-(_?.592:.344))*5.8;if(r.visible=S>=0&&m<.94,!r.visible)return;_?v||f.copy(g):d.copy(x),v&&f.lengthSq()===0&&f.copy(g);let w=_?f:d,A=Math.exp(-S*12)+(v?Math.exp(-(m-.64)*78)*.06:0);n.position.copy(w).addScaledVector(p,-.09),n.intensity=(y?.24:1)*(_?1.25:2.4)*A,o[0].position.copy(n.position),o[0].scale.setScalar(1+A*.82),o[0].material.opacity=A*(_?.18:.69);let E=S*(_?.73:1);t.count=_?12:48,t.visible=E<.69,e.opacity=Rt(1-E/.68);for(let b=0;b<t.count;b++){let M=h[b],C=E*(.8+b%5*.09);l.position.copy(w).addScaledVector(M,C).addScaledVector(p,C*(_?.9:.15)),l.position.y-=C*C*2.48,u.copy(M).addScaledVector(p,_?.9:.15),u.y-=C*4.96,l.quaternion.setFromUnitVectors(c,u.normalize());let F=l.position.y<=.005?0:Rt(1-C*1.3);l.scale.set(.004,.024+b%6*.006,.004).multiplyScalar(F),l.updateMatrix(),t.setMatrixAt(b,l.matrix)}t.instanceMatrix.needsUpdate=!0;for(let b=1;b<o.length;b++){let M=o[b],C=b>15,F=(m-.64)*5.8-(C?.24:0)-b%4*.031;if(M.visible=F>0,!M.visible)continue;let V=1-Math.exp(-F*1.7),W=h[b];M.position.copy(f).addScaledVector(p,V*.47).addScaledVector(W,V*(C?.84:.55)),M.position.y=C?.06+.14*V:Math.max(.04,f.y+W.y*V*.38-.25*V),M.scale.setScalar((.28+V*1.24)*(C?1.48:1)),M.material.opacity=(C?.24:.055)*Dt(F/.08)*(1-Dt((F-.19)/1.05))}},clear(){n.intensity=0,r.visible=!1,f.set(0,0,0)}}}var vd=(...i)=>new L(...i),wM=vd(0,1,0),TM={p:[gd,gd,Math.SQRT2],r:[xd,xd,2],n:[(i,e)=>O0(i,N0(i,e)),U0,Math.sqrt(5)],b:[z0,B0,Math.SQRT2],q:[W0,V0,Math.SQRT2],k:[Y0,q0,Math.SQRT2]};async function K0(i){let[e,t,n,r,s,o]=await Promise.all([Yr("pawn",null),Yr("lion-cinematic",null),Cu("dawn-cinematic",null),Yr("solstice-cinematic",null),Ru("lily-cinematic",null),Pu("regent-cinematic",null)]),a={p:e,r:t,n,b:r,q:s,k:o};for(let[c,{model:u}]of Object.entries(a))Au(u,c);let l=c=>EM(a,i,c);return l.kingModel=o.model,l}function AM(i){let e=[];for(let n of[!1,!0]){let r=i==="p"?n?4:3:i==="n"?3:i==="r"?4:n?5:4;for(let s=0;s<r;s++){let o;if(i==="p"){let a=(n?[.24,.49,.74,1]:[.33,.7,1])[s];e.push((l,c)=>j(n?(c-.75)/.219:(c-.018)/.244)>=a);continue}i==="r"?o=n?5.4+.57*(s+.9):.19+.545*(s+.9):i==="n"?o=n?5.53+.76*s:(1.506+1.16*s-.42)/1.77:o=n?5.28+.48*(s+.91):(.018+(s+.91)*.058)*2.55/.263,e.push(a=>a>=o)}}let t=0;return(n,r,s)=>{for(;e[t]?.(n,r);)gn("step",s,i),t++}}function EM(i,e,{scene:t,u:n,target:r,a:s,b:o,c:a,dir:l,marble:c,study:u,exchange:h}){let f=n.typeId,[d,m,x]=TM[f],g=[n,r].map((B,U)=>{let H=Lu(i[B.typeId].model);return H.name=U?h?"Defender "+B.typeId:"Sun Guard defender":"Cinematic "+f,H.traverse(O=>{O.isSkinnedMesh&&(O.material=e[B.typeId].materials[+(B.color==="b")])}),t.add(H),B.visible=!1,H}),[p,y]=g,_=d(p,i[f].clip),v=h?h(y):m(y),S=u?null:Wu(y),w=AM(f),A=[];for(let B of[n,r])B.traverse(U=>{U.isGroup&&A.push([U,U.position.clone(),U.rotation.clone()])});let E=[];for(let B of g)B.traverse(U=>{if(!U.isBone||!U.name.startsWith("Foot"))return;let H=n.children.find(ne=>ne.isMesh&&ne.material.transparent),O=H.clone();O.material=H.material.clone(),O.scale.setScalar((B===p?f:r.typeId)==="n"?.31:.56),t.add(O),E.push({actor:B,bone:U,shadow:O,opacity:H.material.opacity})});let b=a.clone().addScaledVector(l,-x),M=s.clone().sub(b),C=o.clone().sub(a),F=vd(),V,W;return{start:b,span:x,center:F,release:Vo,frameCamera:(B,U,H)=>CM(B,h&&r.typeId==="n"?"n":f,U,H),reset(){for(let[B,U,H]of A)B.position.copy(U),B.rotation.copy(H)},pose(B,U,H,O){let{yaw:ne,aim:re,clash:me,stop:Q}=H;if(n.updateMatrixWorld(!0),r.updateMatrixWorld(!0),f==="n"){H.course=ne+Math.asin(.79/Math.sqrt(5));let Se=(pe,$,Y)=>vd(pe,$,1.83+Y).applyAxisAngle(wM,H.course).add(b);me.copy(Se(-.626,1.017,.1)),H.riposte=Se(-.36,1.035,.105),H.finish=a.clone().addScaledVector(l,-.098).setY(.805)}if(h)v(B,H,a,r,()=>"prn".includes(f)?_(n,!0,B,H,b,U):_(n,B,H,b,U),p);else if("prn".includes(f))v(r,!1,B,H,a,U),_(n,!0,B,H,b,U),f==="r"&&re.copy(Q).addScaledVector(l,.782).setY(.665),f==="n"&&re.copy(H.finish);else{let Se=_(n,B,H,b,U);f==="b"?H.staff=Se:H.sword=Se,v(r,B,H,a,U),me.copy(Se.blockPoint),f!=="b"&&me.lerp(Se.parry,j((B-.365)/.063))}if(p.position.addScaledVector(M,1-H.f).addScaledVector(C,H.end),p.updateMatrixWorld(!0),y.updateMatrixWorld(!0),p.getObjectByName(f==="n"?"Barrel":"Root").getWorldPosition(F).setY(0),O){W=(h?L0:ku)(y,e[r.typeId].materials[+(r.color==="b")]),V=k0(t,W,c,H),V.group.name=h?"Defender fragments":"Sun Guard fragments";return}let Le=!u&&U>=Vo;y.visible=!Le,Le&&(V.seek(U),V.group.visible=U<mi),S?.update(re,B<.592||Le?-1:Dt((B-.592)/.048)*1.43);for(let{actor:Se,bone:pe,shadow:$,opacity:Y}of E){let he=pe.getWorldPosition($.position);$.visible=Se.visible,$.material.opacity=Y*_t.clamp(1-(he.y-.1)*12,.08,1),he.y=.004}u||w(U,B,(B<.64?-.23:.18)*(f==="r"?-1:1))},dispose(){S?.dispose();for(let{shadow:H}of E)H.removeFromParent(),H.material.dispose();for(let H of g)H.removeFromParent(),H.traverse(O=>{O.isSkinnedMesh&&O.skeleton.dispose()});let B=new Set,U=new Set;for(let H of[W,V?.group])H&&(H.removeFromParent(),H.traverse(O=>{O.isMesh&&(B.add(O.geometry),O.material!==c&&U.add(O.material))}));B.forEach(H=>H.dispose()),U.forEach(H=>H.dispose())}}}function CM(i,e,t,n){let r=0,s=0;if(e==="r"){let o=j((t-.51)/.08);r=.245-.23*o,s=.17-.14*o}else if(e==="n"){let o=j((t-.419)/.061)*(1-j((t-.546)/.055));r=.24+.11*o+.08*(1-j((t-.32)/.17)),s=.14+.04*o}else e==="b"?r=.085+.09*j((t-.32)/.14)*(1-j((t-.546)/.078)):(e==="q"||e==="k")&&(r=.085+.117*j((t-.13)/.15)*(1-j((t-.56)/.115))+.185*j((t-.431)/.106)*(1-j((t-.552)/.066)));i.zoom=1-n*r,i.position.y+=s*n,i.updateProjectionMatrix(),i.updateMatrixWorld()}function qu(){return I0(K0)}var Oi=(...i)=>new L(...i),Vs=()=>new st,Q0=Oi(0,1,0),RM={n:["Spine","Head","Arm-1","Elbow-1","Hand-1","Sword"],r:["Spine","Head","UpperArm-1","Forearm-1","HammerHand","Hammer_socket"],b:["Prelate","Portrait","Sleeve1","Forearm1","Grip","Cross_staff"],q:["Body","Head","Arm-1","Forearm-1","Sword_hand","Weapon"]};function jo(i,e){return t=>{let n={},r=[];t.updateMatrixWorld(!0),t.traverse(m=>{m.isBone&&(n[m.name]=m,r.push([m,m.position.clone(),m.quaternion.clone()]))});let[s,o,a,l,c,u]=RM[i].map(m=>n[m]),h=c.getWorldQuaternion(Vs()),f=Oi(0,i==="q"?-1:1,0).applyQuaternion(h.clone().invert());function d(m,x,g=0,p=0){let y=m.parent.getWorldQuaternion(Vs());m.quaternion.premultiply(y.clone().invert().multiply(Vs().setFromEuler(new vt(x,g,p))).multiply(y))}return(m,x,g,p,y,_)=>{let{dir:v,clash:S,aim:w,stop:A}=x,{block:E,counter:b}=an(m),M=j((m-.125)/.19),C=j((m-.592)/.047),F=j((m-.443)/.108),V=j((m-.242)/.102)*(1-F),W=j((m-.366)/.074),B=i==="n",U=i==="r",H=i==="b",O=p.rotation.y+(e?.turn??(B?.68:0))*M;for(let[se,Pe,I]of r)se.position.copy(Pe),se.quaternion.copy(I);t.position.setScalar(0),t.rotation.set(0,0,0);let ne=B?.215*E+.03*b+.13*C:0,re=Oi(0,0,-.36);if(B){let se=.33*E+.12*b,Pe=n.Neck.getWorldPosition(Oi());d(n.Neck,se);for(let I of[n.BitTarget,n.ReinBridge]){let Fe=I.getWorldPosition(Oi()).sub(Pe).applyAxisAngle(Oi(1,0,0),se).add(Pe);I.position.copy(I.parent.worldToLocal(Fe)),d(I,se)}for(let I of[1,-1]){let Fe=n["FootHind"+I],ve=n["Hind"+I],we=Fe.getWorldPosition(Oi()),ye=we.clone().sub(re).applyAxisAngle(Oi(1,0,0),ne).add(re).sub(we);ve.position.copy(ve.parent.worldToLocal(ve.getWorldPosition(Oi()).add(ye))),d(Fe,ne),d(n["UpperFore"+I],-(.43+I*.08)*E),d(n["JointFore"+I],.75*E)}}let me=e?.lean!=null?e.lean*E:H?.53*E:U?.09*E:.21*E;d(s,-me+ne*.85+(U?.17:.27)*b-.37*C,(H?-.5:.34)*M-.56*b+.28*C,H?.32*E:-.13*C),d(o,.4*me-.24*C,-.2*M+.31*b),d(a,-(H?.35:U?.12:.83)*M-(U?.09:.36)*b+(U||B?.22:.62)*F,H?-.4*M:.29*M),d(l,-(U?.1:.34)*M+.35*b),U&&d(n.UpperArm1,-.92*M,.38*M),!B&&!U&&d(n[H?"Sleeve-1":"Arm1"],-.26*M,.28*M),t.rotation.set(-ne,O,0,"YXZ"),t.position.copy(g),B&&t.position.add(re.clone().applyAxisAngle(Q0,O)).sub(re.clone().applyQuaternion(t.quaternion)),t.updateMatrixWorld(!0);let Q,Le;if(e)({goal:Q,strike:Le}=e.exchange({t:m,info:x,c:g,attack:y,hero:_,thrust:W,hand:c}));else{if(B?(w.copy(g).addScaledVector(v,-.26).setY(.856),S.copy(g).addScaledVector(v,-.48).setY(1.095)):U?w.copy(x.finish):H?(x.stop=A.clone().addScaledVector(v,-.032*j((m-.45)/.1)),S.copy(A).addScaledVector(v,.46).setY(.93),w.copy(x.stop).addScaledVector(v,.782).setY(.665)):w.copy(g).addScaledVector(v,-.082).setY(.9),Le=y(),i==="q"){S.copy(Le.blockPoint);let se=_.getObjectByName("Cross_staff"),Pe=Le.axis.clone().multiplyScalar(.05*j((m-.535)/.057)*(1-j((m-.64)/.105)));se.position.add(Pe.clone().applyQuaternion(se.parent.getWorldQuaternion(Vs()).invert())),se.updateMatrixWorld(!0),Le.world.add(Pe)}Q=S.clone().lerp(U?x.riposte:i==="q"?Le.parry:A.clone().addScaledVector(v,B?.26:.115).setY(B?.88:H?.86:.92),W)}let Se=c.getWorldPosition(Oi()),pe=Q.clone().sub(Se),$=pe.length(),Y=f.clone().applyQuaternion(c.getWorldQuaternion(Vs())),he=Oi(.36,.85,.36).normalize().applyAxisAngle(Q0,O),be=Y.clone().lerp(he,M*(1-F)*.8).normalize().lerp(pe.normalize(),V).normalize(),Me=c.parent.getWorldQuaternion(Vs());c.quaternion.premultiply(Me.clone().invert().multiply(Vs().setFromUnitVectors(Y,be)).multiply(Me)),(U||H)&&u.position.addScaledVector(f,V*_t.clamp($-(U?.165:.2),0,U?.48:.54)),t.updateMatrixWorld(!0)}}}var Z0={pn:jo("n"),nr:jo("r"),rb:jo("b"),bq:jo("q")};var PM={pb:[-.13,.76,0,-.1,.18],pr:[-.12,.42,.11,.08,.08],pq:[-.088,.934,0,.14,.17],nn:[-.167,1.164,.09,.85,.15],nb:[-.13,.77,0,-.18,.45],nq:[-.111,.991,0,.26,.17],bn:[-.26,.83,0,.67,.22],bb:[-.13,.82,0,-.17,.16],br:[-.117,.92,0,.24,.06],rn:[-.26,.665,0,.7,.23],rr:[-.163,.665,.039,.08,.07],rq:[-.1,.665,.109,.21,.24],qn:[-.26,.86,0,.72,.22],qb:[-.134,.64,0,-.19,.19],qr:[-.15,1,.06,.28,.08],qq:[-.12,.87,.08,.2,.26],kn:[-.26,.85,0,.7,.21],kb:[-.12,.97,0,-.13,.13],kr:[-.155,.716,0,.1,.07],kq:[-.097,.457,.09,.24,.22]};function IM([i,e],[t,n,r,s,o]){return jo(e,{turn:s,lean:o,exchange({t:a,info:l,c,attack:u,hero:h,thrust:f,hand:d}){let{dir:m,side:x,clash:g,aim:p,stop:y}=l,_=(E,b,M=0)=>c.clone().addScaledVector(m,E).addScaledVector(x,M).setY(b),v=j((a-.47)/.122)*(1-j((a-.64)/.105));if(p.copy(_(t,n,r)),(i==="p"||i==="r")&&g.copy(_(-.445,e==="n"?1.1:e==="r"?.96:.91)),i==="r"){let E=y.clone().addScaledVector(m,.782).setY(.665);l.stop=y.clone().addScaledVector(p.clone().sub(E),j((a-.42)/.104))}let S=u();if(i==="p"&&e==="q"){let E=h.getObjectByName("Pike_socket"),b=.075*v;E.translateY(b),E.updateMatrixWorld(!0),S.along-=b}if(S.blockPoint&&(g.copy(S.blockPoint),e==="n")){let E=M=>S.wrist.clone().addScaledVector(S.axis,M),b=d.getWorldPosition(new L).sub(S.wrist).dot(S.axis);g.copy(E(_t.clamp(b,.19,i==="b"?.42:.58))),S.parry=E(_t.clamp(b,i==="b"?-.24:.15,i==="b"?.4:.59))}if(i==="b"){let E=h.getObjectByName("Cross_staff"),b=_t.clamp(p.clone().sub(S.world).dot(S.axis),-.13,.17)*v,M=S.axis.clone().multiplyScalar(b);E.position.add(M.clone().applyQuaternion(E.parent.getWorldQuaternion(new st).invert())),E.updateMatrixWorld(!0),S.world.add(M)}if("nqk".includes(i)){let E=h.getObjectByName({n:"Hand-1",q:"Sword_hand",k:"Grip"}[i]),b=p.clone().sub(S.wrist),M=new st().setFromUnitVectors(S.axis,b.clone().normalize()),C=new st().slerp(M,v),F=E.parent.getWorldQuaternion(new st);E.quaternion.premultiply(F.clone().invert().multiply(C).multiply(F)),E.updateMatrixWorld(!0),S.axis.applyQuaternion(C);let V=i==="n"?.7161:S.wrist.distanceTo(S.world);S.world.copy(S.wrist).addScaledVector(S.axis,Math.min(V,b.length())),S.range=V-b.length()}let w=l.riposte??S.parry??_(e==="n"?-.62:-.76,i==="p"?.85:.93);return{goal:g.clone().lerp(w,f),strike:S}}})}var j0=Object.fromEntries(Object.entries(PM).map(([i,e])=>[i,IM(i,e)]));var Ke={...Z0,...j0};for(let i of Object.keys(Sr))if(i[1]!=="p"&&typeof Ke[i]!="function")throw Error("Missing capture "+i);async function J0(){let i=await qu();return i.exchanges=Ke,i}function eg(i,e,t,n,r,s,o,a){let l={king:{value:new Be(e.x,e.z)},tip:{value:new Be(t.x,t.z)},time:{value:0},reach:{value:n.length&&!a?r:0}},c=new dt(new vn(8,8),new fn({uniforms:l,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 board;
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
    }`}));c.rotation.x=-Math.PI/2,c.position.y=.009,i.add(c);let u=o?7:19,h=new Ri(new qn(1),new Kt,u*(n.length+1));h.frustumCulled=!1,i.add(h);let f=new Vt,d=[],m=4721,x=()=>(m=m*16807%2147483647)/2147483647;function g(p,y,_){for(let v=0;v<u;v++){let S=x()*Math.PI*2,w=(.3+x())*(_?.44:.74),A=_||v%4===0;d.push({center:p,start:y+x()*(_?.03:.15),x:Math.cos(S)*w,z:Math.sin(S)*w,y:_?.015:.19+x()*.58,vy:_?.37+x()*.6:.4+x()*1.4,size:(.008+.015*x())*(_?.38:1),tint:new ot(A?16764021:s?6445143:15193020)})}}if(!a){g(t,1.04,!0);for(let p of n)g(p.p.position,p.release,!1)}return{update(p){l.time.value=p,c.visible=p>=1.04&&p<1.5||l.reach.value>0&&p>2.18&&p<3.75;let y=0;for(let _ of d){let v=p-_.start;if(v<0||v>.86)continue;let S=_.size*(1-j((v-.51)/.35)),w=_.y+_.vy*v-4.9*v*v,A=w>=0?v:v+w/(9.8*v-_.vy)*.86;f.position.set(_.center.x+_.x*A,Math.max(S,w),_.center.z+_.z*A),f.rotation.set(v*9,_.x*8,_.z*12*v),f.scale.set(S,S*.62,S*.76),f.updateMatrix(),h.setMatrixAt(y,f.matrix),h.setColorAt(y++,_.tint)}h.visible=y>0,h.count=y,y&&(h.instanceMatrix.needsUpdate=!0,h.instanceColor.needsUpdate=!0)},dispose(){for(let p of[h,c])p.removeFromParent(),p.geometry.dispose(),p.material.dispose();h.dispose()}}}var Cr=(...i)=>new L(...i),Yu=()=>new st,tg=()=>new nt,Xu=(i,e=0,t=0)=>Yu().setFromEuler(new vt(i,e,t)),_d=(i,e)=>Yu().setFromUnitVectors(i.clone().normalize(),e.clone().normalize());function ng(i){let e={},t={},n={},r={};i.updateMatrixWorld(!0),i.traverse(h=>{h.isBone&&(e[h.name]=h,t[h.name]=h.getWorldPosition(Cr()),n[h.name]=h.getWorldQuaternion(Yu()),r[h.name]=h.matrixWorld.clone())});let s=h=>e[h].getWorldPosition(Cr());function o(h,f){let d=e[h];d.quaternion.copy(d.parent.getWorldQuaternion(Yu()).invert()).multiply(f).multiply(n[h]),d.updateMatrixWorld(!0)}function a(h,f,d,m,x){let g=t[f].clone().sub(t[h]),p=t[d].clone().sub(t[f]),y=m.clone().sub(s(h)),_=Math.min(y.length(),g.length()+p.length()-1e-5);y.normalize();let v=(g.lengthSq()-p.lengthSq()+_*_)/(2*_),S=x.addScaledVector(y,-y.dot(x)).normalize().multiplyScalar(Math.sqrt(Math.max(0,g.lengthSq()-v*v))).addScaledVector(y,v);o(h,_d(g,S)),o(f,_d(p,y.multiplyScalar(_).sub(S)))}function l(h,f){let d=e[h];d.matrixAutoUpdate=!1,d.matrix.copy(d.parent.matrixWorld).invert().multiply(f).multiply(r[h]),d.updateMatrixWorld(!0)}let c=t.Point.clone().sub(t.Grip),u=Cr(-.186,.002,.335);return h=>{let f=(M,C)=>j((h-M)/(C-M)),d=f(.855,1.85),m=f(1.28,2.11),x=f(.63,1.04),g=Cr(.016*d,-.449*d,.018*d),p=e.Pelvis;p.position.copy(p.parent.worldToLocal(t.Pelvis.clone().add(g))),p.updateMatrixWorld(!0);let y=.12*x+.24*m;o("Body",Xu(y,-.085*d)),o("Head",Xu(y+.37*m+.045*f(2.12,2.68)));let _=f(.7,1.48),v=f(.95,1.82);for(let M of[1,-1]){let C=t["Foot"+M].clone(),F=M===1?_:v;C.z+=(M===1?.332:-.336)*F,C.y+=.068*Math.sin(Math.PI*F)+(M===1?0:.067*F),a("Thigh"+M,"Shin"+M,"Foot"+M,C,Cr(.055*M,0,1)),o("Foot"+M,Xu(M===1?0:1.26*v))}let S=t.Point.clone().lerp(u,x);S.y+=.047*Math.sin(Math.PI*x);let w=c.clone().normalize().lerp(Cr(.036,-1,.172),x).normalize(),A=S.clone().addScaledVector(w,-c.length());a("Arm-1","Forearm-1","Grip",A,Cr(-.92,-.64,-.52)),o("Grip",_d(c,w));let E=t.Palm.clone().lerp(Cr(.157,.51,.34),d);E.z+=.096*Math.sin(Math.PI*d),a("Arm1","Forearm1","Palm",E,Cr(.86,-.75,-.5)),o("Palm",Xu(-.66*d));let b=tg().set(1,.014*d,0,0,0,1-.399*d,0,.003*d,0,.17*d,1,-.111*d,0,0,0,1);for(let M of["Mantle","Train","Wing1","Wing-1"])l(M,b);l("Skirt",tg().set(1,0,0,g.x,0,1-.2*d,0,-.274*d,0,-.42*d,1,.373*d,0,0,0,1))}}var er=(...i)=>new L(...i);async function ig(i,{color:e,units:t,cam:n,scene:r,run:s,army:o,veil:a,fill:l,edgeLight:c,overview:u,draw:h,free:f,low:d}){let m=Object.values(t),x=m.find(Q=>Q.typeId==="k"&&Q.color===e),g=Lu(i);g.name="Last Oath",g.traverse(Q=>{Q.isSkinnedMesh&&(Q.material=x.finish)});let p=ng(g);r.add(g),x.restPose.visible=!1;let y=x.position.clone(),_=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,v=m.filter(Q=>Q!==x&&Q.color===e).map(Q=>({p:Q,d:Q.position.distanceTo(y)})),S=Math.max(1,...v.map(Q=>Q.d));for(let Q of v)Q.release=2.18+1.36*Q.d/S;let w=er(-.186,0,.335).applyAxisAngle(er(0,1,0),x.home).add(y),A=eg(r,y,w,v,S,e==="b",d,_),E=v.length?5.2:3.85;for(let{p:Q}of v)Q.restPose.name="oath",Su(Q.restPose);let b=new At;r.add(b);let M=n.position.clone(),C=x.children.filter(Q=>Q.isMesh&&Q.scale.x<.9),F=er(),V=(Q,Le)=>{let Se=Q.dot(F),pe=Math.abs(Q.x*F.z-Q.z*F.x);return 1-j((Le-.61)/.29)*j((Se-.08)/.4)*(1-j((pe-.54)/.68))*(1-j((Se-2.4)/1.2))},W=er(-.6,.3,.8).applyAxisAngle(er(0,1,0),x.home).normalize(),B=er(Math.sin(x.home),0,Math.cos(x.home)),U=!1,H=!1,O=0,ne=-1,re=er();function me(Q){A.update(Q),g.position.setScalar(0),g.rotation.set(0,0,0),g.updateMatrixWorld(!0),p(Q),g.position.copy(y),g.rotation.y=x.home,g.updateMatrixWorld(!0);for(let[he,be]of C.entries()){let Me=g.getObjectByName(he?"Foot-1":"Foot1").getWorldPosition(er());be.position.copy(x.worldToLocal(Me)).setY(.006)}!U&&Q>=1.04&&(U=!0,gn("oathTap",w.x/6,"k"));let Le=j((Q-.08)/1.52),Se=j((Q-(v.length?2.19:2.32))/(v.length?2.53:1.46)),pe=Le*(1-Se),$=!f()&&!_;if($){let he=er(0,.19,0).lerp(y.clone().setY(.62-.09*j((Q-1)/.85)),pe),be=M.clone().sub(er(0,.19,0)),Me=Math.exp(_t.lerp(Math.log(be.length()),Math.log(3.12*Math.max(1,1.07/n.aspect)),pe)),se=be.normalize().lerp(W,pe).normalize();n.position.copy(he).addScaledVector(se,Me),F.copy(se).setY(0).normalize(),n.lookAt(he),n.updateMatrixWorld(),l.position.copy(y).addScaledVector(W,2).setY(2.5),c.position.copy(y).addScaledVector(B,-1.3).setY(1.95),l.intensity=3.7*pe,c.intensity=8*pe}for(let he of m){if(he===x||!he.visible&&!he.ghosts&&!he.screened)continue;let be=$?V(re.copy(he.position).sub(y),pe):1;a(he,be),he.screened=be<=.005}let Y=Q-O;for(;Y>0;){let he=Math.min(Y,.016666666666666666);qr(he,j((Q-4.24)/.75),b),Y-=he}O=Q,Q>=1.95&&!H&&v.length&&(gn("oathCrack",y.x/6,"k"),H=!0);for(let he of v){let{p:be}=he;if(he.released||Q<he.release)continue;he.released=!0,be.screened=!1,be.visible=!0,a(be,1);let Me=b.children.length;Wr(be,o[e],be.position.clone().sub(y).normalize(),b);for(let se of b.children.slice(Me))se.v.multiplyScalar(.57),se.spin.multiplyScalar(.74);Q-ne>.17&&(gn(ne<0?"oathBreak":"oathStone",be.position.x/6,be.typeId),ne=Q)}if(Q>=4.99){b.visible=!1;return}for(let he of b.children){let be=$?V(re.copy(he.position).sub(y),pe):1;he.visible=!0,a(he,be)}}await s(E,Q=>me(Q*E));for(let Q of m)Q.color!==e&&a(Q,1);for(let Q of b.children)a(Q,1);return A.dispose(),b.removeFromParent(),l.intensity=c.intensity=0,f()||u(),gn("end"),h(),()=>{g.removeFromParent(),g.traverse(Q=>{Q.isSkinnedMesh&&Q.skeleton.dispose()})}}var Je=!0;async function it(){let i=await J0();return Zm(i),i.finale=e=>ig(i.capture.kingModel,e),i}function bd(i){let e=[];function t(f,d,m=0,x=1){e.push({id:f,profile:d,side:m,wrap:x})}let n=i==="k",r=i==="q",s=i==="b",o=i==="n",a=i==="p",l=i==="r";if(i==="h"){t("chest",[[99,8,45,0,-38],[106,29,100,0,-11],[120,43,125,0,-6],[148,53,128,0,-5],[177,52,121,0,-2],[201,31,78,0,14],[211,10,45,0,17]],0,1.55),t("neck",[[26,13,23,0,102],[42,19,34,0,102],[67,21,40,0,88],[105,33,47,0,79],[151,51,49,0,73],[178,46,36,0,80],[192,32,20,0,85]],0,1.42),t("muzzle",[[16,7,11,0,126],[24,15,21,0,128],[54,22,27,0,134],[71,14,20,0,143],[89,12,15,0,156],[99,9,10,0,161],[105,4,4,0,158]],0,1.38),t("tail",[[115,7,11,0,-115],[145,16,23,0,-142],[192,18,20,0,-149],[241,15,20,0,-150],[271,12,13,0,-150],[294,2,2,0,-154]],0,1.6);for(let f of[-1,1]){t("ear"+f,[[6,1,1,15,143],[19,5,5,13,139],[35,6,6,11,135]],f,1.3);for(let d=0;d<2;d++){let m=d?-110:73;t("hoof"+(d*2+(f===1?1:0)),[[154,19,34,26,m],[193,21,31,25,m],[224,12,19,22,m-3-d*17],[245,14,16,22,m-6-d*19],[264,9,12,22,m-10-d*17],[291,9,12,21,m-13-d*15],[303,11,14,21,m-10-d*16],[314,8,11,21,m-6-d*14],[331,13,19,21,m+3-d*12],[336,12,19,21,m+4-d*12]],f,1.35)}}return(r||s)&&(e.find(f=>f.id==="skirt").profile.push([245,44,31],[287,51,38],[328,57,41],[337,59,42]),r&&t("hair",[[29,13,10,0,-6],[48,17,15,0,-10],[71,24,17,0,-18],[91,28,17,0,-26],[120,14,12,0,-32],[129,4,6,0,-31]])),e}s&&t("head",[[6,1,2],[22,12,13],[32,18,17],[47,15,18],[57,17,20],[72,24,23],[85,20,21],[99,6,9,0,17]]),r&&t("head",[[25,14,14],[33,16,16],[42,16,19],[54,16,18],[61,13,16],[67,9,12],[83,11,12]]),a&&t("head",[[5,2,4],[9,9,13],[17,15,20],[27,17,23],[32,18,24],[36,16,22],[46,18,21],[51,12,16],[61,10,12]]),n&&t("head",[[14,16,16],[26,17,18],[34,18,19],[45,21,21],[55,23,23],[66,24,23],[76,16,15,0,12],[86,3,3,0,21]]),o&&t("head",[[5,2,6,4,-6],[14,10,19,5,-5],[26,11,24,7,-10],[35,16,22,3,-5],[46,18,23],[60,17,21],[71,20,21],[87,5,8,0,13]]),l&&t("head",[[8,16,18],[21,16,19],[25,15,18],[28,16,19],[43,17,20],[54,17,16]]),(n||r||s)&&t("cape",[[62,22,6,0,-12],[77,48,13,0,-21],[116,62,17,0,-26],[181,69,21,0,-35],[256,75,25,0,-41],[313,71,22,0,-46],[333,69,18,0,-49],[337,40,12,0,-48]],0,.75);let u=o?73:n?65:s?78:r?71:48,h=n||o||r||s?141:125;t("body",[[u-6,12,15],[u+1,24,23],[u+13,l?43:33,26],[u+31,l?44:34,l?36:31],[h-14,l?34:26,26],[h-5,l?33:25,23],[h,l?35:29,26],[h+12,l?39:31,25]],0,.51),t("skirt",[[h-3,l?34:27,23],[h+7,l?37:31,26],[h+34,l?49:37,29],[n?228:l?206:o?204:209,n?45:l?56:43,33],[n?251:l?223:o?216:215,n?43:l?54:40,30]],0,1.1);for(let f of[-1,1]){let d=l?1.24:1,m=n?130:o?138:s?142:r?134:122,x=o?186:n?179:s?188:173,g=l?57:a?40:o?39:r?36:44;t("arm"+f,[[u-3,4,6,g],[u+3,14,17,g],[u+14,19*d,24*d,g+1],[u+26,17*d,23*d,g+3],[u+38,18*d,24*d,g+5],[m-23,10*d,14*d,g+6],[m-7,13*d,16*d,g+8],[m+4,12*d,14*d,g+9]],f),t("fore"+f,[[m-10,10*d,13*d,g+8],[m,15*d,17*d,g+9,1],[m+10,12*d,15*d,g+11,4],[x-16,8*d,10*d,g+15,10],[x-10,10*d,12*d,g+16,13],[x-6,7*d,9*d,g+16,14],[x+2,11*d,12*d,g+16,17],[x+12,8*d,10*d,g+15,19],[x+15,3,4,g+15,18]],f);let p=l?36:n?23:24;t("leg"+f,[[h+23,16*d,20,p-4],[191,19*d,21,p],[216,13*d,16,p+2,3],[230,15*d,18,p+3,4],[241,13*d,15,p+3,3]],f),t("calf"+f,[[222,12*d,14,p+3,3],[234,14*d,16,p+3,2],[244,11*d,13,p+4,0],[258,15*d,16,p+5,-2],[280,12*d,14,p+6,-5],[303,9*d,11,p+8,-7],[312,11*d,13,p+8,-6],[317,10*d,11,p+9,-6],[329,12*d,24,p+10,4],[338,14*d,29,p+11,8],[341,13*d,27,p+11,8]],f,1.24)}return(r||s)&&(e.find(f=>f.id==="skirt").profile.push([245,44,31],[287,51,38],[328,57,41],[337,59,42]),r&&t("hair",[[29,13,10,0,-6],[48,17,15,0,-10],[71,24,17,0,-18],[91,28,17,0,-26],[120,14,12,0,-32],[129,4,6,0,-31]])),e}function rg(i,e,t){let{profile:n,side:r,id:s}=i,o=n[0][0]+t*(n.at(-1)[0]-n[0][0]),a=1;for(;a<n.length-1&&n[a][0]<o;)a++;let l=n[a-1],c=n[a],u=(o-l[0])/(c[0]-l[0]),h=_=>(l[_]||0)*(1-u)+(c[_]||0)*u,f=(e-.5)*2*Math.PI,d=Math.cos(f),m=Math.sin(f),x=s==="cape"||s==="skirt",g=x?1+(.014+.055*t)*Math.sin(f*16+t*1.4):1,p=h(3)*r+m*h(1)*g,y=h(4)+d*h(2)*g;return s==="head"&&Math.abs(f)<1&&(y+=Math.exp(-f*f*24)*2.6*Math.sin(t*Math.PI)),[p,o,y,d]}var og={},kM={},Md={},Qu={},ll=Math.PI,$u;function Zu(i=()=>{}){if(!$u){let e=0;$u=Promise.all([..."pknrbqh"].map(async t=>{let n=await new dn().loadAsync("stone/"+t+".webp");n.colorSpace=Tt,n.anisotropy=1,og[t]=n,i(++e)})).catch(t=>{throw $u=null,t})}return $u}function LM(i,e,t){let n=i+e+t;if(Md[n])return Md[n];let r=og[i]||null,s=e?7700370:16775922,o=t?new za({color:s,map:r,emissive:e?1317411:1511950}):new Zt({color:s,roughness:e?.44:.54,metalness:e?.12:.02,map:r,bumpMap:r,bumpScale:.0045,emissive:e?856346:723204});return e&&!t&&(o.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 #ifdef USE_MAP
 vec3 albedo=texture2D(map,vMapUv).rgb;
 float gild=smoothstep(.16,.40,albedo.r-albedo.b);
 diffuseColor.rgb=mix(diffuseColor.rgb,albedo*vec3(.70,.51,.29),gild*.84);
 #endif`)}),Md[n]=o,o}var ii=(...i)=>new L(...i);function DM(i,e,t,n,r,s){let o=s+i.id+r;if(Qu[o])return Qu[o];let a=i.id==="head",l=r?2:a?46:22,c=r?10:a?48:24,u=new kt,h=[],f=[],d=[],m=new Set(i.profile.map(y=>(y[0]-i.profile[0][0])/(i.profile.at(-1)[0]-i.profile[0][0])));for(let y=0;y<=l;y++)m.add(y/l);let x=Array.from(m).sort((y,_)=>y-_);for(let y=0;y<x.length;y++)for(let _=0;_<=c;_++){let v=_/c,S=x[y],[w,A,E,b]=rg(i,v,S);if(a&&b>.4){let M=(v-.5)*2*ll,C={k:44,q:46,b:56,n:55,p:32,r:26}[s]||44,F=Math.exp(-M*M*46-(A-C-5)**2/24),V=Math.exp(-((Math.abs(M)-.37)**2)*38-(A-C)**2/7);E+=(F*4.4-V*1.9)*b}if(h.push(w*t-n.x,(341-A)*t-n.y,E*t-n.z),f.push((e%4+(4.5+503*v)/512)/4,1-(Math.floor(e/4)+(4.5+503*S)/512)/4),_&&y){let M=y*(c+1)+_;d.push(M-c-2,M-1,M,M-c-2,M,M-c-1)}}let g=(x.length-1)*(c+1);for(let y=1;y<c-1;y++)d.push(0,y,y+1,g,g+y+1,g+y);u.setAttribute("position",new ut(h,3)),u.setAttribute("uv",new ut(f,2)),u.setIndex(d),u.computeVertexNormals();let p=u.attributes.normal;for(let y=0;y<x.length;y++){let _=y*(c+1),v=ii().fromBufferAttribute(p,_).add(ii().fromBufferAttribute(p,_+c)).normalize();p.setXYZ(_,v.x,v.y,v.z),p.setXYZ(_+c,v.x,v.y,v.z)}return Qu[o]=u,u}function Sd(i,e,t){let n=new dt(e,t);return n.castShadow=n.receiveShadow=!0,i.add(n),n}function ag(i,e,t,n){let r=new Map;function s(l,c,u,h,f=e,d=0,m=0,x=0){l.rotateX(d),l.rotateY(m),l.rotateZ(x),l.translate(c,u,h),r.has(f)||r.set(f,[]),r.get(f).push(l.index?l.toNonIndexed():l)}function o(l,c,u,h=e){s(new zr(l,l,u-c,12),0,(c+u)/2,0,h)}function a(l,c=e,u=16){s(new Oa(l.map(([h,f])=>new Be(f,h)),u),0,0,0,c)}n(s,o,a);for(let[l,c]of r)Sd(i,Ln(c),l)}var Ku=new Zt({color:12040634,roughness:.27,metalness:.47}),FM=new Zt({color:4404010,roughness:.72});function UM(i,e,t,n){ag(i,t,Ku,(r,s,o)=>{let a=e==="p"||e==="b",l=e==="r";s(.017,a?-.38:-.125,a?.71:l?.58:.15,FM);for(let c=-5;c<=5;c++)s(.019,c*.019,c*.019+.005);if(o([[-.177,0],[-.156,.03],[-.129,.034],[-.12,.016]]),a)if(s(.012,.1,.77),s(.023,.675,.718),s(.026,-.393,-.365),e==="p")o([[.715,.012],[.76,.055],[.84,.032],[1.01,0]],Ku,4);else{for(let c=0;c<8;c++){let u=c*ll/4;r(new To(.066,.009,5,18),.045*Math.sin(u),.807,.045*Math.cos(u),t,0,u+ll/2,0)}o([[.72,.01],[.785,.042],[.856,.035],[.964,0]],n,8)}else if(l){r(new nn(.126,.139,.275),0,.504,0,n);for(let c of[-1,1])r(new nn(.159,.169,.036),0,.504,c*.135),r(new nn(.126,.137,.026),0,.504,c*.162,Ku),r(new qn(.059),c*.069,.504,0,t);s(.038,.416,.597)}else{let c=e==="k"?.85:e==="n"?.78:.73;o([[.11,.024],[.151,.054],[.212,.045],[c-.105,.026],[c,0]],Ku,4);for(let u of[-1,1])r(new nn(.13,.023,.033),u*.06,.12,0,t,0,0,u*.16),r(new qn(.026),u*.122,.131,0);r(new qn(.045),0,.123,0)}})}function NM(i,e,t,n,r){let s=new At,o=i==="n",a={p:1.03,b:1.346,k:1.458,n:1.088,r:1.28,q:1.394}[i],l=a/341,c=new Map([[s,ii()]]);function u(g,p,y){let _=new At;return _.name=p,_.position.copy(y).sub(c.get(g)),g.add(_),c.set(_,y),_}let h=u(s,"spine",ii(0,186*l,0)),f=u(h,"head",ii(0,(i==="b"?257:277)*l,0)),d={head:f,body:h,skirt:h,cape:h,hair:f},m=bd(i);for(let g of[-1,1]){let p=m.find(b=>b.id==="arm"+g).profile,y=m.find(b=>b.id==="fore"+g).profile,_=d["arm"+g]=u(h,"arm"+g,ii(g*p[0][3]*l,(341-p[1][0])*l,0)),v=d["fore"+g]=u(_,"fore"+g,ii(g*y[1][3]*l,(341-y[1][0])*l,0)),S=y.at(-3),w=u(v,g===1?"blade":"hand",ii(g*S[3]*l,(341-S[0])*l,S[4]*l));g===1&&UM(w,i,t,e);let A=d["leg"+g]=u(s,"leg"+g,ii(g*24*l,168*l,0)),E=d["calf"+g]=u(A,"calf"+g,ii(g*28*l,108*l,0));o&&(A.rotation.z=g*.495,E.rotation.z=-g*.49,A.rotation.x=-.72,E.rotation.x=1.04)}function x(g,p,y){p.forEach((_,v)=>{let S=d[_.id];Sd(S,DM(_,v,y,c.get(S),n,g),LM(g,r,n))})}if(x(i,m,l),o){let g=u(s,"mount",ii());for(let y of["chest","tail","neck","muzzle","ear1","ear-1"])d[y]=g;let p=1.045/341;for(let y=0;y<4;y++)d["hoof"+y]=u(g,"hoof"+y,ii((y%2?1:-1)*.072,.448,y<2?.209:-.336));x("h",bd("h"),p);for(let y of[h,d.leg1,d["leg-1"]])y.position.y+=.19;d.skirt.children.find(y=>y.isMesh&&y.geometry===Qu[i+"skirt"+n]).scale.y=.79}if(i==="k"||i==="q"||i==="b"||i==="r"){let g=u(f,"diadem",ii(0,l*(i==="r"?319:i==="b"?294:311),0));ag(g,t,e,(p,y,_)=>{let v=l*(i==="q"?16:18);for(let S=0;S<2;S++)p(new To(v,.0035,6,32),0,S*.017,0,t,ll/2);for(let S=0;S<12;S++){let w=S*ll/6,A=Math.sin(w)*v,E=Math.cos(w)*v;if(i==="r"){S%2&&p(new nn(.036,.049,.019),A,.034,E,e,0,w);continue}let b=(S%2?.061:.099)*(i==="b"?.62:1);p(new Fa(.012,b,5),A*1.06,b/2+.011,E*1.06,t,.16*Math.cos(w),0,-.16*Math.sin(w)),p(new qn(.011),A*1.13,b+.013,E*1.13)}})}return s}function lg(i,e,t,n,r){let s=i+e.uuid+r,o=(kM[s]??=NM(i,e,t,r,e.color.r<.2)).clone();o.typeId=i;for(let a of["spine","head","blade","hand","leg1","leg-1","calf1","calf-1","arm1","arm-1","fore1","fore-1","hoof0","hoof1","hoof2","hoof3","mount"])o[a]=o.getObjectByName(a);return o.rest=o.spine.position.y,o.fore1.rotation.x=-.59,o["fore-1"].rotation.x=-.24,o.blade.rotation.x=.87,o}var sg=new Map;function cg(i){let e=i.typeId+i.color,t=sg.get(e);if(!t){let s=new Map,o=i.position.clone(),a=i.rotation.y;i.position.set(0,0,0),i.rotation.y=0,i.updateMatrixWorld(!0),i.traverse(l=>{if(!l.isMesh||l.material.transparent)return;let c=l.geometry.clone().applyMatrix4(l.matrixWorld);s.has(l.material)||s.set(l.material,[]),s.get(l.material).push(c.index?c.toNonIndexed():c)}),i.position.copy(o),i.rotation.y=a,t=new At;for(let[l,c]of s)Sd(t,Ln(c),l);sg.set(e,t)}let n=t.clone(),r=i.children.filter(s=>!s.isMesh);for(let s of r)s.visible=!1;i.add(n),i.awaken=()=>{i.remove(n);for(let s of r)s.visible=!0}}function OM(i){return i!==null?{comment:i,variations:[]}:{variations:[]}}function BM(i,e,t,n,r){let s={move:i,variations:r};return e&&(s.suffix=e),t&&(s.nag=t),n!==null&&(s.comment=n),s}function zM(...i){let[e,...t]=i,n=e;for(let r of t)r!==null&&(n.variations=[r,...r.variations],r.variations=[],n=r);return e}function VM(i,e){if(e.marker&&e.marker.comment){let t=e.root;for(;;){let n=t.variations[0];if(!n){t.comment=e.marker.comment;break}t=n}}return{headers:i,root:e.root,result:(e.marker&&e.marker.result)??void 0}}function HM(i,e){function t(){this.constructor=i}t.prototype=e.prototype,i.prototype=new t}function ea(i,e,t,n){var r=Error.call(this,i);return Object.setPrototypeOf&&Object.setPrototypeOf(r,ea.prototype),r.expected=e,r.found=t,r.location=n,r.name="SyntaxError",r}HM(ea,Error);function wd(i,e,t){return t=t||" ",i.length>e?i:(e-=i.length,t+=t.repeat(e),i+t.slice(0,e))}ea.prototype.format=function(i){var e="Error: "+this.message;if(this.location){var t=null,n;for(n=0;n<i.length;n++)if(i[n].source===this.location.source){t=i[n].text.split(/\r\n|\n|\r/g);break}var r=this.location.start,s=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(r):r,o=this.location.source+":"+s.line+":"+s.column;if(t){var a=this.location.end,l=wd("",s.line.toString().length," "),c=t[r.line-1],u=r.line===a.line?a.column:c.length+1,h=u-r.column||1;e+=`
 --> `+o+`
`+l+` |
`+s.line+" | "+c+`
`+l+" | "+wd("",r.column-1," ")+wd("",h,"^")}else e+=`
 at `+o}return e};ea.buildMessage=function(i,e){var t={literal:function(c){return'"'+r(c.text)+'"'},class:function(c){var u=c.parts.map(function(h){return Array.isArray(h)?s(h[0])+"-"+s(h[1]):s(h)});return"["+(c.inverted?"^":"")+u.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(c){return c.description}};function n(c){return c.charCodeAt(0).toString(16).toUpperCase()}function r(c){return c.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(u){return"\\x0"+n(u)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(u){return"\\x"+n(u)})}function s(c){return c.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(u){return"\\x0"+n(u)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(u){return"\\x"+n(u)})}function o(c){return t[c.type](c)}function a(c){var u=c.map(o),h,f;if(u.sort(),u.length>0){for(h=1,f=1;h<u.length;h++)u[h-1]!==u[h]&&(u[f]=u[h],f++);u.length=f}switch(u.length){case 1:return u[0];case 2:return u[0]+" or "+u[1];default:return u.slice(0,-1).join(", ")+", or "+u[u.length-1]}}function l(c){return c?'"'+r(c)+'"':"end of input"}return"Expected "+a(i)+" but "+l(e)+" found."};function GM(i,e){e=e!==void 0?e:{};var t={},n=e.grammarSource,r={pgn:_i},s=_i,o="[",a='"',l="]",c=".",u="O-O-O",h="O-O",f="0-0-0",d="0-0",m="$",x="{",g="}",p=";",y="(",_=")",v="1-0",S="0-1",w="1/2-1/2",A="*",E=/^[a-zA-Z]/,b=/^[^"]/,M=/^[0-9]/,C=/^[.]/,F=/^[a-zA-Z1-8\-=]/,V=/^[+#]/,W=/^[!?]/,B=/^[^}]/,U=/^[^\r\n]/,H=/^[ \t\r\n]/,O=qt("tag pair"),ne=tt("[",!1),re=tt('"',!1),me=tt("]",!1),Q=qt("tag name"),Le=mt([["a","z"],["A","Z"]],!1,!1),Se=qt("tag value"),pe=mt(['"'],!0,!1),$=qt("move number"),Y=mt([["0","9"]],!1,!1),he=tt(".",!1),be=mt(["."],!1,!1),Me=qt("standard algebraic notation"),se=tt("O-O-O",!1),Pe=tt("O-O",!1),I=tt("0-0-0",!1),Fe=tt("0-0",!1),ve=mt([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),we=mt(["+","#"],!1,!1),ye=qt("suffix annotation"),oe=mt(["!","?"],!1,!1),ee=qt("NAG"),le=tt("$",!1),Ee=qt("brace comment"),Ie=tt("{",!1),k=mt(["}"],!0,!1),T=tt("}",!1),R=qt("rest of line comment"),D=tt(";",!1),z=mt(["\r",`
`],!0,!1),N=qt("variation"),ce=tt("(",!1),J=tt(")",!1),fe=qt("game termination marker"),Re=tt("1-0",!1),de=tt("0-1",!1),Te=tt("1/2-1/2",!1),Ye=tt("*",!1),ze=qt("whitespace"),Ne=mt([" ","	","\r",`
`],!1,!1),et=function(q,ie){return VM(q,ie)},G=function(q){return Object.fromEntries(q)},Ce=function(q,ie){return[q,ie]},De=function(q,ie){return{root:q,marker:ie}},Oe=function(q,ie){return zM(OM(q),...ie.flat())},ge=function(q,ie,te,Ae,He){return BM(q,ie,te,Ae,He)},xe=function(q){return q},Ve=function(q){return q.replace(/[\r\n]+/g," ")},ke=function(q){return q.trim()},Qe=function(q){return q},at=function(q,ie){return{result:q,comment:ie}},Z=e.peg$currPos|0,bt=[{line:1,column:1}],lt=Z,gt=e.peg$maxFailExpected||[],_e=e.peg$silentFails|0,qe;if(e.startRule){if(!(e.startRule in r))throw new Error(`Can't start parsing from rule "`+e.startRule+'".');s=r[e.startRule]}function tt(q,ie){return{type:"literal",text:q,ignoreCase:ie}}function mt(q,ie,te){return{type:"class",parts:q,inverted:ie,ignoreCase:te}}function sn(){return{type:"end"}}function qt(q){return{type:"other",description:q}}function Un(q){var ie=bt[q],te;if(ie)return ie;if(q>=bt.length)te=bt.length-1;else for(te=q;!bt[--te];);for(ie=bt[te],ie={line:ie.line,column:ie.column};te<q;)i.charCodeAt(te)===10?(ie.line++,ie.column=1):ie.column++,te++;return bt[q]=ie,ie}function nr(q,ie,te){var Ae=Un(q),He=Un(ie),Ze={source:n,start:{offset:q,line:Ae.line,column:Ae.column},end:{offset:ie,line:He.line,column:He.column}};return Ze}function je(q){Z<lt||(Z>lt&&(lt=Z,gt=[]),gt.push(q))}function Xs(q,ie,te){return new ea(ea.buildMessage(q,ie),q,ie,te)}function _i(){var q,ie,te;return q=Z,ie=ir(),te=X(),q=et(ie,te),q}function ir(){var q,ie,te;for(q=Z,ie=[],te=Rr();te!==t;)ie.push(te),te=Rr();return te=xt(),q=G(ie),q}function Rr(){var q,ie,te,Ae,He,Ze,tn;return _e++,q=Z,xt(),i.charCodeAt(Z)===91?(ie=o,Z++):(ie=t,_e===0&&je(ne)),ie!==t?(xt(),te=Vn(),te!==t?(xt(),i.charCodeAt(Z)===34?(Ae=a,Z++):(Ae=t,_e===0&&je(re)),Ae!==t?(He=P(),i.charCodeAt(Z)===34?(Ze=a,Z++):(Ze=t,_e===0&&je(re)),Ze!==t?(xt(),i.charCodeAt(Z)===93?(tn=l,Z++):(tn=t,_e===0&&je(me)),tn!==t?q=Ce(te,He):(Z=q,q=t)):(Z=q,q=t)):(Z=q,q=t)):(Z=q,q=t)):(Z=q,q=t),_e--,q===t&&_e===0&&je(O),q}function Vn(){var q,ie,te;if(_e++,q=Z,ie=[],te=i.charAt(Z),E.test(te)?Z++:(te=t,_e===0&&je(Le)),te!==t)for(;te!==t;)ie.push(te),te=i.charAt(Z),E.test(te)?Z++:(te=t,_e===0&&je(Le));else ie=t;return ie!==t?q=i.substring(q,Z):q=ie,_e--,q===t&&(ie=t,_e===0&&je(Q)),q}function P(){var q,ie,te;for(_e++,q=Z,ie=[],te=i.charAt(Z),b.test(te)?Z++:(te=t,_e===0&&je(pe));te!==t;)ie.push(te),te=i.charAt(Z),b.test(te)?Z++:(te=t,_e===0&&je(pe));return q=i.substring(q,Z),_e--,ie=t,_e===0&&je(Se),q}function X(){var q,ie,te;return q=Z,ie=ae(),xt(),te=Ct(),te===t&&(te=null),xt(),q=De(ie,te),q}function ae(){var q,ie,te,Ae;for(q=Z,ie=Xe(),ie===t&&(ie=null),te=[],Ae=ue();Ae!==t;)te.push(Ae),Ae=ue();return q=Oe(ie,te),q}function ue(){var q,ie,te,Ae,He,Ze,tn,bi;if(q=Z,xt(),K(),xt(),ie=Ue(),ie!==t){for(te=We(),te===t&&(te=null),Ae=[],He=$e();He!==t;)Ae.push(He),He=$e();for(He=xt(),Ze=Xe(),Ze===t&&(Ze=null),tn=[],bi=rt();bi!==t;)tn.push(bi),bi=rt();q=ge(ie,te,Ae,Ze,tn)}else Z=q,q=t;return q}function K(){var q,ie,te,Ae,He,Ze;for(_e++,q=Z,ie=[],te=i.charAt(Z),M.test(te)?Z++:(te=t,_e===0&&je(Y));te!==t;)ie.push(te),te=i.charAt(Z),M.test(te)?Z++:(te=t,_e===0&&je(Y));if(i.charCodeAt(Z)===46?(te=c,Z++):(te=t,_e===0&&je(he)),te!==t){for(Ae=xt(),He=[],Ze=i.charAt(Z),C.test(Ze)?Z++:(Ze=t,_e===0&&je(be));Ze!==t;)He.push(Ze),Ze=i.charAt(Z),C.test(Ze)?Z++:(Ze=t,_e===0&&je(be));ie=[ie,te,Ae,He],q=ie}else Z=q,q=t;return _e--,q===t&&(ie=t,_e===0&&je($)),q}function Ue(){var q,ie,te,Ae,He,Ze;if(_e++,q=Z,ie=Z,i.substr(Z,5)===u?(te=u,Z+=5):(te=t,_e===0&&je(se)),te===t&&(i.substr(Z,3)===h?(te=h,Z+=3):(te=t,_e===0&&je(Pe)),te===t&&(i.substr(Z,5)===f?(te=f,Z+=5):(te=t,_e===0&&je(I)),te===t&&(i.substr(Z,3)===d?(te=d,Z+=3):(te=t,_e===0&&je(Fe)),te===t))))if(te=Z,Ae=i.charAt(Z),E.test(Ae)?Z++:(Ae=t,_e===0&&je(Le)),Ae!==t){if(He=[],Ze=i.charAt(Z),F.test(Ze)?Z++:(Ze=t,_e===0&&je(ve)),Ze!==t)for(;Ze!==t;)He.push(Ze),Ze=i.charAt(Z),F.test(Ze)?Z++:(Ze=t,_e===0&&je(ve));else He=t;He!==t?(Ae=[Ae,He],te=Ae):(Z=te,te=t)}else Z=te,te=t;return te!==t?(Ae=i.charAt(Z),V.test(Ae)?Z++:(Ae=t,_e===0&&je(we)),Ae===t&&(Ae=null),te=[te,Ae],ie=te):(Z=ie,ie=t),ie!==t?q=i.substring(q,Z):q=ie,_e--,q===t&&(ie=t,_e===0&&je(Me)),q}function We(){var q,ie,te;for(_e++,q=Z,ie=[],te=i.charAt(Z),W.test(te)?Z++:(te=t,_e===0&&je(oe));te!==t;)ie.push(te),ie.length>=2?te=t:(te=i.charAt(Z),W.test(te)?Z++:(te=t,_e===0&&je(oe)));return ie.length<1?(Z=q,q=t):q=ie,_e--,q===t&&(ie=t,_e===0&&je(ye)),q}function $e(){var q,ie,te,Ae,He;if(_e++,q=Z,xt(),i.charCodeAt(Z)===36?(ie=m,Z++):(ie=t,_e===0&&je(le)),ie!==t){if(te=Z,Ae=[],He=i.charAt(Z),M.test(He)?Z++:(He=t,_e===0&&je(Y)),He!==t)for(;He!==t;)Ae.push(He),He=i.charAt(Z),M.test(He)?Z++:(He=t,_e===0&&je(Y));else Ae=t;Ae!==t?te=i.substring(te,Z):te=Ae,te!==t?q=xe(te):(Z=q,q=t)}else Z=q,q=t;return _e--,q===t&&_e===0&&je(ee),q}function Xe(){var q;return q=ct(),q===t&&(q=ht()),q}function ct(){var q,ie,te,Ae,He;if(_e++,q=Z,i.charCodeAt(Z)===123?(ie=x,Z++):(ie=t,_e===0&&je(Ie)),ie!==t){for(te=Z,Ae=[],He=i.charAt(Z),B.test(He)?Z++:(He=t,_e===0&&je(k));He!==t;)Ae.push(He),He=i.charAt(Z),B.test(He)?Z++:(He=t,_e===0&&je(k));te=i.substring(te,Z),i.charCodeAt(Z)===125?(Ae=g,Z++):(Ae=t,_e===0&&je(T)),Ae!==t?q=Ve(te):(Z=q,q=t)}else Z=q,q=t;return _e--,q===t&&(ie=t,_e===0&&je(Ee)),q}function ht(){var q,ie,te,Ae,He;if(_e++,q=Z,i.charCodeAt(Z)===59?(ie=p,Z++):(ie=t,_e===0&&je(D)),ie!==t){for(te=Z,Ae=[],He=i.charAt(Z),U.test(He)?Z++:(He=t,_e===0&&je(z));He!==t;)Ae.push(He),He=i.charAt(Z),U.test(He)?Z++:(He=t,_e===0&&je(z));te=i.substring(te,Z),q=ke(te)}else Z=q,q=t;return _e--,q===t&&(ie=t,_e===0&&je(R)),q}function rt(){var q,ie,te,Ae;return _e++,q=Z,xt(),i.charCodeAt(Z)===40?(ie=y,Z++):(ie=t,_e===0&&je(ce)),ie!==t?(te=ae(),te!==t?(xt(),i.charCodeAt(Z)===41?(Ae=_,Z++):(Ae=t,_e===0&&je(J)),Ae!==t?q=Qe(te):(Z=q,q=t)):(Z=q,q=t)):(Z=q,q=t),_e--,q===t&&_e===0&&je(N),q}function Ct(){var q,ie,te;return _e++,q=Z,i.substr(Z,3)===v?(ie=v,Z+=3):(ie=t,_e===0&&je(Re)),ie===t&&(i.substr(Z,3)===S?(ie=S,Z+=3):(ie=t,_e===0&&je(de)),ie===t&&(i.substr(Z,7)===w?(ie=w,Z+=7):(ie=t,_e===0&&je(Te)),ie===t&&(i.charCodeAt(Z)===42?(ie=A,Z++):(ie=t,_e===0&&je(Ye))))),ie!==t?(xt(),te=Xe(),te===t&&(te=null),q=at(ie,te)):(Z=q,q=t),_e--,q===t&&(ie=t,_e===0&&je(fe)),q}function xt(){var q,ie;for(_e++,q=[],ie=i.charAt(Z),H.test(ie)?Z++:(ie=t,_e===0&&je(Ne));ie!==t;)q.push(ie),ie=i.charAt(Z),H.test(ie)?Z++:(ie=t,_e===0&&je(Ne));return _e--,ie=t,_e===0&&je(ze),q}if(qe=s(),e.peg$library)return{peg$result:qe,peg$currPos:Z,peg$FAILED:t,peg$maxFailExpected:gt,peg$maxFailPos:lt};if(qe!==t&&Z===i.length)return qe;throw qe!==t&&Z<i.length&&je(sn()),Xs(gt,lt<i.length?i.charAt(lt):null,lt<i.length?nr(lt,lt+1):nr(lt,lt))}var Ju=0xffffffffffffffffn;function Td(i,e){return(i<<e|i>>64n-e)&0xffffffffffffffffn}function ug(i,e){return i*e&Ju}function WM(i){return function(){let e=BigInt(i&Ju),t=BigInt(i>>64n&Ju),n=ug(Td(ug(e,5n),7n),9n);return t^=e,e=(Td(e,24n)^t^t<<16n)&Ju,t=Td(t,37n),i=t<<64n|e,n}}var th=WM(0xa187eb39cdcaed8f31c4b365b102e01en),qM=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>th()))),XM=Array.from({length:8},()=>th()),YM=Array.from({length:16},()=>th()),Ad=th(),Fn="w",ri="b",ln="p",Id="n",eh="b",ul="r",ns="q",xn="k",Ed="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",Jo=class{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(e,t){let{color:n,piece:r,from:s,to:o,flags:a,captured:l,promotion:c}=t,u=_n(s),h=_n(o);this.color=n,this.piece=r,this.from=u,this.to=h,this.san=e._moveToSan(t,e._moves({legal:!0})),this.lan=u+h,this.before=e.fen(),e._makeMove(t),this.after=e.fen(),e._undoMove(),this.flags="";for(let f in pt)pt[f]&a&&(this.flags+=Hs[f]);l&&(this.captured=l),c&&(this.promotion=c,this.lan+=c)}isCapture(){return this.flags.indexOf(Hs.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(Hs.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(Hs.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(Hs.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(Hs.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(Hs.BIG_PAWN)>-1}},Cn=-1,Hs={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"};var pt={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},kd={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},$M={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},KM={...kd,...$M},ft={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},Cd={b:[16,32,17,15],w:[-16,-32,-17,-15]},hg={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},QM=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],ZM=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],jM={p:1,n:2,b:4,r:8,q:16,k:32},JM="pnbrqkPNBRQK",fg=[Id,eh,ul,ns],e2=7,t2=6,n2=1,i2=0,ju={[xn]:pt.KSIDE_CASTLE,[ns]:pt.QSIDE_CASTLE},es={w:[{square:ft.a1,flag:pt.QSIDE_CASTLE},{square:ft.h1,flag:pt.KSIDE_CASTLE}],b:[{square:ft.a8,flag:pt.QSIDE_CASTLE},{square:ft.h8,flag:pt.KSIDE_CASTLE}]},r2={b:n2,w:t2},Rd="--";function Gs(i){return i>>4}function hl(i){return i&15}function pg(i){return"0123456789".indexOf(i)!==-1}function _n(i){let e=hl(i),t=Gs(i);return"abcdefgh".substring(e,e+1)+"87654321".substring(t,t+1)}function cl(i){return i===Fn?ri:Fn}function s2(i){let e=i.split(/\s+/);if(e.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};let t=parseInt(e[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};let n=parseInt(e[4],10);if(isNaN(n)||n<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(e[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(e[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(e[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};let r=e[0].split("/");if(r.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let o=0;o<r.length;o++){let a=0,l=!1;for(let c=0;c<r[o].length;c++)if(pg(r[o][c])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};a+=parseInt(r[o][c],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(r[o][c]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};a+=1,l=!1}if(a!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(e[3][1]=="3"&&e[1]=="w"||e[3][1]=="6"&&e[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};let s=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(let{color:o,regex:a}of s){if(!a.test(e[0]))return{ok:!1,error:`Invalid FEN: missing ${o} king`};if((e[0].match(a)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${o} kings`}}return Array.from(r[0]+r[7]).some(o=>o.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function o2(i,e){let t=i.from,n=i.to,r=i.piece,s=0,o=0,a=0;for(let l=0,c=e.length;l<c;l++){let u=e[l].from,h=e[l].to,f=e[l].piece;r===f&&t!==u&&n===h&&(s++,Gs(t)===Gs(u)&&o++,hl(t)===hl(u)&&a++)}return s>0?o>0&&a>0?_n(t):a>0?_n(t).charAt(1):_n(t).charAt(0):""}function ts(i,e,t,n,r,s=void 0,o=pt.NORMAL){let a=Gs(n);if(r===ln&&(a===e2||a===i2))for(let l=0;l<fg.length;l++){let c=fg[l];i.push({color:e,from:t,to:n,piece:r,captured:s,promotion:c,flags:o|pt.PROMOTION})}else i.push({color:e,from:t,to:n,piece:r,captured:s,flags:o})}function dg(i){let e=i.charAt(0);return e>="a"&&e<="h"?i.match(/[a-h]\d.*[a-h]\d/)?void 0:ln:(e=e.toLowerCase(),e==="o"?xn:e)}function Pd(i){return i.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}var Ws=class{_board=new Array(128);_turn=Fn;_header={};_kings={w:Cn,b:Cn};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(e=Ed,{skipValidation:t=!1}={}){this.load(e,{skipValidation:t})}clear({preserveHeaders:e=!1}={}){this._board=new Array(128),this._kings={w:Cn,b:Cn},this._turn=Fn,this._castling={w:0,b:0},this._epSquare=Cn,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=e?this._header:{...KM},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(e,{skipValidation:t=!1,preserveHeaders:n=!1}={}){let r=e.split(/\s+/);if(r.length>=2&&r.length<6){let a=["-","-","0","1"];e=r.concat(a.slice(-(6-r.length))).join(" ")}if(r=e.split(/\s+/),!t){let{ok:a,error:l}=s2(e);if(!a)throw new Error(l)}let s=r[0],o=0;this.clear({preserveHeaders:n});for(let a=0;a<s.length;a++){let l=s.charAt(a);if(l==="/")o+=8;else if(pg(l))o+=parseInt(l,10);else{let c=l<"a"?Fn:ri;this._put({type:l.toLowerCase(),color:c},_n(o)),o++}}this._turn=r[1],r[2].indexOf("K")>-1&&(this._castling.w|=pt.KSIDE_CASTLE),r[2].indexOf("Q")>-1&&(this._castling.w|=pt.QSIDE_CASTLE),r[2].indexOf("k")>-1&&(this._castling.b|=pt.KSIDE_CASTLE),r[2].indexOf("q")>-1&&(this._castling.b|=pt.QSIDE_CASTLE),this._epSquare=r[3]==="-"?Cn:ft[r[3]],this._halfMoves=parseInt(r[4],10),this._moveNumber=parseInt(r[5],10),this._hash=this._computeHash(),this._updateSetup(e),this._incPositionCount()}fen({forceEnpassantSquare:e=!1}={}){let t=0,n="";for(let o=ft.a8;o<=ft.h1;o++){if(this._board[o]){t>0&&(n+=t,t=0);let{color:a,type:l}=this._board[o];n+=a===Fn?l.toUpperCase():l.toLowerCase()}else t++;o+1&136&&(t>0&&(n+=t),o!==ft.h1&&(n+="/"),t=0,o+=8)}let r="";this._castling[Fn]&pt.KSIDE_CASTLE&&(r+="K"),this._castling[Fn]&pt.QSIDE_CASTLE&&(r+="Q"),this._castling[ri]&pt.KSIDE_CASTLE&&(r+="k"),this._castling[ri]&pt.QSIDE_CASTLE&&(r+="q"),r=r||"-";let s="-";if(this._epSquare!==Cn)if(e)s=_n(this._epSquare);else{let o=this._epSquare+(this._turn===Fn?16:-16),a=[o+1,o-1];for(let l of a){if(l&136)continue;let c=this._turn;if(this._board[l]?.color===c&&this._board[l]?.type===ln){this._makeMove({color:c,from:l,to:this._epSquare,piece:ln,captured:ln,flags:pt.EP_CAPTURE});let u=!this._isKingAttacked(c);if(this._undoMove(),u){s=_n(this._epSquare);break}}}}return[n,this._turn,r,s,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(e){if(!this._board[e])return 0n;let{color:t,type:n}=this._board[e],r={w:0,b:1}[t],s={p:0,n:1,b:2,r:3,q:4,k:5}[n];return qM[r][s][e]}_epKey(){return this._epSquare===Cn?0n:XM[this._epSquare&7]}_castlingKey(){let e=this._castling.w>>5|this._castling.b>>3;return YM[e]}_computeHash(){let e=0n;for(let t=ft.a8;t<=ft.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(e^=this._pieceKey(t))}return e^=this._epKey(),e^=this._castlingKey(),this._turn==="b"&&(e^=Ad),e}_updateSetup(e){this._history.length>0||(e!==Ed?(this._header.SetUp="1",this._header.FEN=e):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(Ed)}get(e){return this._board[ft[e]]}findPiece(e){let t=[];for(let n=ft.a8;n<=ft.h1;n++){if(n&136){n+=7;continue}!this._board[n]||this._board[n]?.color!==e.color||this._board[n].color===e.color&&this._board[n].type===e.type&&t.push(_n(n))}return t}put({type:e,color:t},n){return this._put({type:e,color:t},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(e,t){this._hash^=this._pieceKey(e),this._board[e]=t,this._hash^=this._pieceKey(e)}_put({type:e,color:t},n){if(JM.indexOf(e.toLowerCase())===-1||!(n in ft))return!1;let r=ft[n];if(e==xn&&!(this._kings[t]==Cn||this._kings[t]==r))return!1;let s=this._board[r];return s&&s.type===xn&&(this._kings[s.color]=Cn),this._set(r,{type:e,color:t}),e===xn&&(this._kings[t]=r),!0}_clear(e){this._hash^=this._pieceKey(e),delete this._board[e]}remove(e){let t=this.get(e);return this._clear(ft[e]),t&&t.type===xn&&(this._kings[t.color]=Cn),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();let e=this._board[ft.e1]?.type===xn&&this._board[ft.e1]?.color===Fn,t=this._board[ft.e8]?.type===xn&&this._board[ft.e8]?.color===ri;(!e||this._board[ft.a1]?.type!==ul||this._board[ft.a1]?.color!==Fn)&&(this._castling.w&=-65),(!e||this._board[ft.h1]?.type!==ul||this._board[ft.h1]?.color!==Fn)&&(this._castling.w&=-33),(!t||this._board[ft.a8]?.type!==ul||this._board[ft.a8]?.color!==ri)&&(this._castling.b&=-65),(!t||this._board[ft.h8]?.type!==ul||this._board[ft.h8]?.color!==ri)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===Cn)return;let e=this._epSquare+(this._turn===Fn?-16:16),t=this._epSquare+(this._turn===Fn?16:-16),n=[t+1,t-1];if(this._board[e]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==cl(this._turn)||this._board[t]?.type!==ln){this._hash^=this._epKey(),this._epSquare=Cn;return}let r=s=>!(s&136)&&this._board[s]?.color===this._turn&&this._board[s]?.type===ln;n.some(r)||(this._hash^=this._epKey(),this._epSquare=Cn)}_attacked(e,t,n){let r=[];for(let s=ft.a8;s<=ft.h1;s++){if(s&136){s+=7;continue}if(this._board[s]===void 0||this._board[s].color!==e)continue;let o=this._board[s],a=s-t;if(a===0)continue;let l=a+119;if(QM[l]&jM[o.type]){if(o.type===ln){if(a>0&&o.color===Fn||a<=0&&o.color===ri)if(n)r.push(_n(s));else return!0;continue}if(o.type==="n"||o.type==="k")if(n){r.push(_n(s));continue}else return!0;let c=ZM[l],u=s+c,h=!1;for(;u!==t;){if(this._board[u]!=null){h=!0;break}u+=c}if(!h)if(n){r.push(_n(s));continue}else return!0}}return n?r:!1}attackers(e,t){return t?this._attacked(t,ft[e],!0):this._attacked(this._turn,ft[e],!0)}_isKingAttacked(e){let t=this._kings[e];return t===-1?!1:this._attacked(cl(e),t)}hash(){return this._hash.toString(16)}isAttacked(e,t){return this._attacked(t,ft[e])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let e={b:0,n:0,r:0,q:0,k:0,p:0},t=[],n=0,r=0;for(let s=ft.a8;s<=ft.h1;s++){if(r=(r+1)%2,s&136){s+=7;continue}let o=this._board[s];o&&(e[o.type]=o.type in e?e[o.type]+1:1,o.type===eh&&t.push(r),n++)}if(n===2)return!0;if(n===3&&(e[eh]===1||e[Id]===1))return!0;if(n===e[eh]+2){let s=0,o=t.length;for(let a=0;a<o;a++)s+=t[a];if(s===0||s===o)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:e=!1,square:t=void 0,piece:n=void 0}={}){let r=this._moves({square:t,piece:n});return e?r.map(s=>new Jo(this,s)):r.map(s=>this._moveToSan(s,r))}_moves({legal:e=!0,piece:t=void 0,square:n=void 0}={}){let r=n?n.toLowerCase():void 0,s=t?.toLowerCase(),o=[],a=this._turn,l=cl(a),c=ft.a8,u=ft.h1,h=!1;if(r)if(r in ft)c=u=ft[r],h=!0;else return[];for(let d=c;d<=u;d++){if(d&136){d+=7;continue}if(!this._board[d]||this._board[d].color===l)continue;let{type:m}=this._board[d],x;if(m===ln){if(s&&s!==m)continue;x=d+Cd[a][0],this._board[x]||(ts(o,a,d,x,ln),x=d+Cd[a][1],r2[a]===Gs(d)&&!this._board[x]&&ts(o,a,d,x,ln,void 0,pt.BIG_PAWN));for(let g=2;g<4;g++)x=d+Cd[a][g],!(x&136)&&(this._board[x]?.color===l?ts(o,a,d,x,ln,this._board[x].type,pt.CAPTURE):x===this._epSquare&&ts(o,a,d,x,ln,ln,pt.EP_CAPTURE))}else{if(s&&s!==m)continue;for(let g=0,p=hg[m].length;g<p;g++){let y=hg[m][g];for(x=d;x+=y,!(x&136);){if(!this._board[x])ts(o,a,d,x,m);else{if(this._board[x].color===a)break;ts(o,a,d,x,m,this._board[x].type,pt.CAPTURE);break}if(m===Id||m===xn)break}}}}if((s===void 0||s===xn)&&(!h||u===this._kings[a])){if(this._castling[a]&pt.KSIDE_CASTLE){let d=this._kings[a],m=d+2;!this._board[d+1]&&!this._board[m]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,d+1)&&!this._attacked(l,m)&&ts(o,a,this._kings[a],m,xn,void 0,pt.KSIDE_CASTLE)}if(this._castling[a]&pt.QSIDE_CASTLE){let d=this._kings[a],m=d-2;!this._board[d-1]&&!this._board[d-2]&&!this._board[d-3]&&!this._attacked(l,this._kings[a])&&!this._attacked(l,d-1)&&!this._attacked(l,m)&&ts(o,a,this._kings[a],m,xn,void 0,pt.QSIDE_CASTLE)}}if(!e||this._kings[a]===-1)return o;let f=[];for(let d=0,m=o.length;d<m;d++)this._makeMove(o[d]),this._isKingAttacked(a)||f.push(o[d]),this._undoMove();return f}move(e,{strict:t=!1}={}){let n=null;if(typeof e=="string")n=this._moveFromSan(e,t);else if(e===null)n=this._moveFromSan(Rd,t);else if(typeof e=="object"){let s=this._moves();for(let o=0,a=s.length;o<a;o++)if(e.from===_n(s[o].from)&&e.to===_n(s[o].to)&&(!("promotion"in s[o])||e.promotion===s[o].promotion)){n=s[o];break}}if(!n)throw typeof e=="string"?new Error(`Invalid move: ${e}`):new Error(`Invalid move: ${JSON.stringify(e)}`);if(this.isCheck()&&n.flags&pt.NULL_MOVE)throw new Error("Null move not allowed when in check");let r=new Jo(this,n);return this._makeMove(n),this._incPositionCount(),r}_push(e){this._history.push({move:e,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(e,t){this._hash^=this._pieceKey(e),this._board[t]=this._board[e],delete this._board[e],this._hash^=this._pieceKey(t)}_makeMove(e){let t=this._turn,n=cl(t);if(this._push(e),e.flags&pt.NULL_MOVE){t===ri&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=Cn;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),e.captured&&(this._hash^=this._pieceKey(e.to)),this._movePiece(e.from,e.to),e.flags&pt.EP_CAPTURE&&(this._turn===ri?this._clear(e.to-16):this._clear(e.to+16)),e.promotion&&(this._clear(e.to),this._set(e.to,{type:e.promotion,color:t})),this._board[e.to].type===xn){if(this._kings[t]=e.to,e.flags&pt.KSIDE_CASTLE){let r=e.to-1,s=e.to+1;this._movePiece(s,r)}else if(e.flags&pt.QSIDE_CASTLE){let r=e.to+1,s=e.to-2;this._movePiece(s,r)}this._castling[t]=0}if(this._castling[t]){for(let r=0,s=es[t].length;r<s;r++)if(e.from===es[t][r].square&&this._castling[t]&es[t][r].flag){this._castling[t]^=es[t][r].flag;break}}if(this._castling[n]){for(let r=0,s=es[n].length;r<s;r++)if(e.to===es[n][r].square&&this._castling[n]&es[n][r].flag){this._castling[n]^=es[n][r].flag;break}}if(this._hash^=this._castlingKey(),e.flags&pt.BIG_PAWN){let r;t===ri?r=e.to-16:r=e.to+16,!(e.to-1&136)&&this._board[e.to-1]?.type===ln&&this._board[e.to-1]?.color===n||!(e.to+1&136)&&this._board[e.to+1]?.type===ln&&this._board[e.to+1]?.color===n?(this._epSquare=r,this._hash^=this._epKey()):this._epSquare=Cn}else this._epSquare=Cn;e.piece===ln?this._halfMoves=0:e.flags&(pt.CAPTURE|pt.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===ri&&this._moveNumber++,this._turn=n,this._hash^=Ad}undo(){let e=this._hash,t=this._undoMove();if(t){let n=new Jo(this,t);return this._decPositionCount(e),n}return null}_undoMove(){let e=this._history.pop();if(e===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let t=e.move;this._kings=e.kings,this._turn=e.turn,this._castling=e.castling,this._epSquare=e.epSquare,this._halfMoves=e.halfMoves,this._moveNumber=e.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=Ad;let n=this._turn,r=cl(n);if(t.flags&pt.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:n})),t.captured)if(t.flags&pt.EP_CAPTURE){let s;n===ri?s=t.to-16:s=t.to+16,this._set(s,{type:ln,color:r})}else this._set(t.to,{type:t.captured,color:r});if(t.flags&(pt.KSIDE_CASTLE|pt.QSIDE_CASTLE)){let s,o;t.flags&pt.KSIDE_CASTLE?(s=t.to+1,o=t.to-1):(s=t.to-2,o=t.to+1),this._movePiece(o,s)}return t}pgn({newline:e=`
`,maxWidth:t=0}={}){let n=[],r=!1;for(let f in this._header)this._header[f]&&n.push(`[${f} "${this._header[f]}"]`+e),r=!0;r&&this._history.length&&n.push(e);let s=f=>{let d=this._comments[this.fen()];if(typeof d<"u"){let m=f.length>0?" ":"";f=`${f}${m}{${d}}`}return f},o=[];for(;this._history.length>0;)o.push(this._undoMove());let a=[],l="";for(o.length===0&&a.push(s(""));o.length>0;){l=s(l);let f=o.pop();if(!f)break;if(!this._history.length&&f.color==="b"){let d=`${this._moveNumber}. ...`;l=l?`${l} ${d}`:d}else f.color==="w"&&(l.length&&a.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(f,this._moves({legal:!0})),this._makeMove(f)}if(l.length&&a.push(s(l)),a.push(this._header.Result||"*"),t===0)return n.join("")+a.join(" ");let c=function(){return n.length>0&&n[n.length-1]===" "?(n.pop(),!0):!1},u=function(f,d){for(let m of d.split(" "))if(m){if(f+m.length>t){for(;c();)f--;n.push(e),f=0}n.push(m),f+=m.length,n.push(" "),f++}return c()&&f--,f},h=0;for(let f=0;f<a.length;f++){if(h+a[f].length>t&&a[f].includes("{")){h=u(h,a[f]);continue}h+a[f].length>t&&f!==0?(n[n.length-1]===" "&&n.pop(),n.push(e),h=0):f!==0&&(n.push(" "),h++),n.push(a[f]),h+=a[f].length}return n.join("")}header(...e){for(let t=0;t<e.length;t+=2)typeof e[t]=="string"&&typeof e[t+1]=="string"&&(this._header[e[t]]=e[t+1]);return this._header}setHeader(e,t){return this._header[e]=t??kd[e]??null,this.getHeaders()}removeHeader(e){return e in this._header?(this._header[e]=kd[e]||null,!0):!1}getHeaders(){let e={};for(let[t,n]of Object.entries(this._header))n!==null&&(e[t]=n);return e}loadPgn(e,{strict:t=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(e=e.replace(new RegExp(n,"g"),`
`));let r=GM(e);this.reset();let s=r.headers,o="";for(let c in s)c.toLowerCase()==="fen"&&(o=s[c]),this.header(c,s[c]);if(!t)o&&this.load(o,{preserveHeaders:!0});else if(s.SetUp==="1"){if(!("FEN"in s))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(s.FEN,{preserveHeaders:!0})}let a=r.root;for(;a;){if(a.move){let c=this._moveFromSan(a.move,t);if(c==null)throw new Error(`Invalid move in PGN: ${a.move}`);this._makeMove(c),this._incPositionCount()}a.comment!==void 0&&(this._comments[this.fen()]=a.comment),a=a.variations[0]}let l=r.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(e,t){let n="";if(e.flags&pt.KSIDE_CASTLE)n="O-O";else if(e.flags&pt.QSIDE_CASTLE)n="O-O-O";else{if(e.flags&pt.NULL_MOVE)return Rd;if(e.piece!==ln){let r=o2(e,t);n+=e.piece.toUpperCase()+r}e.flags&(pt.CAPTURE|pt.EP_CAPTURE)&&(e.piece===ln&&(n+=_n(e.from)[0]),n+="x"),n+=_n(e.to),e.promotion&&(n+="="+e.promotion.toUpperCase())}return this._makeMove(e),this.isCheck()&&(this.isCheckmate()?n+="#":n+="+"),this._undoMove(),n}_moveFromSan(e,t=!1){let n=Pd(e);if(t||(n==="0-0"?n="O-O":n==="0-0-0"&&(n="O-O-O")),n==Rd)return{color:this._turn,from:0,to:0,piece:"k",flags:pt.NULL_MOVE};let r=dg(n),s=this._moves({legal:!0,piece:r});for(let f=0,d=s.length;f<d;f++)if(n===Pd(this._moveToSan(s[f],s)))return s[f];if(t)return null;let o,a,l,c,u,h=!1;if(a=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),a?(o=a[1],l=a[2],c=a[3],u=a[4],l.length==1&&(h=!0)):(a=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),a&&(o=a[1],l=a[2],c=a[3],u=a[4],l.length==1&&(h=!0))),r=dg(n),s=this._moves({legal:!0,piece:o||r}),!c)return null;for(let f=0,d=s.length;f<d;f++)if(l){if((!o||o.toLowerCase()==s[f].piece)&&ft[l]==s[f].from&&ft[c]==s[f].to&&(!u||u.toLowerCase()==s[f].promotion))return s[f];if(h){let m=_n(s[f].from);if((!o||o.toLowerCase()==s[f].piece)&&ft[c]==s[f].to&&(l==m[0]||l==m[1])&&(!u||u.toLowerCase()==s[f].promotion))return s[f]}}else if(n===Pd(this._moveToSan(s[f],s)).replace("x",""))return s[f];return null}ascii(){let e=`   +------------------------+
`;for(let t=ft.a8;t<=ft.h1;t++){if(hl(t)===0&&(e+=" "+"87654321"[Gs(t)]+" |"),this._board[t]){let n=this._board[t].type,s=this._board[t].color===Fn?n.toUpperCase():n.toLowerCase();e+=" "+s+" "}else e+=" . ";t+1&136&&(e+=`|
`,t+=8)}return e+=`   +------------------------+
`,e+="     a  b  c  d  e  f  g  h",e}perft(e){let t=this._moves({legal:!1}),n=0,r=this._turn;for(let s=0,o=t.length;s<o;s++)this._makeMove(t[s]),this._isKingAttacked(r)||(e-1>0?n+=this.perft(e-1):n++),this._undoMove();return n}setTurn(e){return this._turn==e?!1:(this.move("--"),!0)}turn(){return this._turn}board(){let e=[],t=[];for(let n=ft.a8;n<=ft.h1;n++)this._board[n]==null?t.push(null):t.push({square:_n(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(e.push(t),t=[],n+=8);return e}squareColor(e){if(e in ft){let t=ft[e];return(Gs(t)+hl(t))%2===0?"light":"dark"}return null}history({verbose:e=!1}={}){let t=[],n=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){let r=t.pop();if(!r)break;e?n.push(new Jo(this,r)):n.push(this._moveToSan(r,this._moves())),this._makeMove(r)}return n}_getPositionCount(e){return this._positionCount.get(e)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(e){let t=this._positionCount.get(e)??0;t===1?this._positionCount.delete(e):this._positionCount.set(e,t-1)}_pruneComments(){let e=[],t={},n=r=>{r in this._comments&&(t[r]=this._comments[r])};for(;this._history.length>0;)e.push(this._undoMove());for(n(this.fen());;){let r=e.pop();if(!r)break;this._makeMove(r),n(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(e){this._comments[this.fen()]=e.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){let e=this._comments[this.fen()];return delete this._comments[this.fen()],e}getComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>({fen:e,comment:this._comments[e]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>{let t=this._comments[e];return delete this._comments[e],{fen:e,comment:t}})}setCastlingRights(e,t){for(let r of[xn,ns])t[r]!==void 0&&(t[r]?this._castling[e]|=ju[r]:this._castling[e]&=~ju[r]);this._updateCastlingRights();let n=this.getCastlingRights(e);return(t[xn]===void 0||t[xn]===n[xn])&&(t[ns]===void 0||t[ns]===n[ns])}getCastlingRights(e){return{[xn]:(this._castling[e]&ju[xn])!==0,[ns]:(this._castling[e]&ju[ns])!==0}}moveNumber(){return this._moveNumber}};function mg(i){let e=new Map;for(let t of i.children){if(!t.isMesh||!t.receiveShadow||t.material.transparent)continue;let n=e.get(t.material)||[];n.push(t),e.set(t.material,n)}for(let[t,n]of e){if(n.length<2)continue;let r=n.map(o=>(o.updateMatrix(),(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(o.matrix))),s=new dt(Ln(r),t);s.receiveShadow=!0,s.matrixAutoUpdate=!1,i.remove(...n),i.add(s)}}function gg(i,e,t){let n,r=null,s=!0,o=0,a=0,l=0,c=[],u=i.shadowMap;function h(){n&&(n.visible=!1);for(let m of c)m.visible=!0;c.length=0,r=null,s=!0,u.autoUpdate=!0,o=a=l=0}function f(){t.updateWorldMatrix(!0,!0);for(let m of t.children)for(let x of m.children)x.isMesh&&x.material.transparent&&x.geometry.type==="PlaneGeometry"&&x.visible&&c.push(x);c.length&&(n||(n=new Ri(c[0].geometry,c[0].material,96),e.add(n)),n.count=c.length,c.forEach((m,x)=>{n.setMatrixAt(x,m.matrixWorld),m.visible=!1}),n.instanceMatrix.needsUpdate=!0,n.computeBoundingSphere(),n.visible=!0)}function d(m,x){let g=!["play","thinking"].includes(m),p=r!==t.children[0];(g||p||s)&&(c.length&&h(),g||f(),r=t.children[0],u.needsUpdate=!0),u.autoUpdate=!1,s=g;let y=i.xr,_=y.getSession()?.frameRate;_&&o&&x-o<250&&(x-o>1450/_?(a++,l=0):(a=Math.max(0,a-.12),l++),(a>=4||l>_*5)&&(y.setFoveation(_t.clamp(y.getFoveation()+(a>=4?.12:-.04),.35,1)),a=l=0)),o=x}return{update:d,release:h}}function a2(i,e,t){let n=Number(e.has("KeyD"))-Number(e.has("KeyA")),r=Number(e.has("KeyW"))-Number(e.has("KeyS")),s=i.rotation.y,o=1.65*Math.min(t,.08)/Math.max(1,Math.hypot(n,r)),a=i.position;a.x=_t.clamp(a.x+(n*Math.cos(s)-r*Math.sin(s))*o,-3.96,3.96),a.z=_t.clamp(a.z-(n*Math.sin(s)+r*Math.cos(s))*o,-3.96,3.96)}function xg(i,e,t,n,r,s){let o=new $t(74,1,.025,100);o.position.copy(e).y=.94,o.rotation.set(-.17,t?Math.PI:0,0,"YXZ");let a=new Set,l=new AbortController,c={signal:l.signal},u=performance.now(),h,f=!1,d=0,m=!1,x=document.getElementById("lookHint");function g(y){let _=i.clientWidth/i.clientHeight;_!==o.aspect&&(o.aspect=_,o.updateProjectionMatrix()),a2(o,a,(y-u)/1e3),u=y,o.updateMatrixWorld(),n(y,o),h=requestAnimationFrame(g)}function p(y){!m&&!f||(d+=Math.abs(y.movementX)+Math.abs(y.movementY),o.rotation.y-=y.movementX*.0025,o.rotation.x=_t.clamp(o.rotation.x-y.movementY*.0025,-1.55,1.55))}document.addEventListener("keydown",y=>{if(!(y.ctrlKey||y.metaKey||y.altKey)){if(y.key==="Escape")return s();/^Key[WASD]$/.test(y.code)&&(y.preventDefault(),a.add(y.code))}},c),document.addEventListener("keyup",y=>a.delete(y.code),c),window.addEventListener("blur",()=>{a.clear(),f=!1},c),document.addEventListener("mousemove",p,c),i.addEventListener("mousedown",y=>{y.button===0&&(d=0,f=!0)},c),document.addEventListener("mouseup",y=>{y.button!==0||!f||(f=!1,d<5&&(o.updateMatrixWorld(),r(o)))},c),document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===i?(m=!0,x.textContent="Mouse to look"):m&&s()},c),document.body.classList.add("walking"),i.focus(),x.textContent="Drag to look";try{i.requestPointerLock?.()?.catch(()=>{})}catch{}return h=requestAnimationFrame(g),()=>{l.abort(),cancelAnimationFrame(h),document.pointerLockElement===i&&document.exitPointerLock(),document.body.classList.remove("walking")}}var l2="abcdefgh";function yg(i,e,t){let n=Math.floor((i-32)/56),r=Math.floor((e-88)/56);return n<0||n>7||r<0||r>7?null:l2[t?7-n:n]+(t?r+1:8-r)}function vg(){let i=document.createElement("canvas");i.width=512,i.height=640;let e=i.getContext("2d"),t=new fi(i);t.colorSpace=Tt,t.generateMipmaps=!1,t.minFilter=cn;let n=new dt(new vn(.26,.325),new Kt({map:t,toneMapped:!1,transparent:!0,depthTest:!1}));n.renderOrder=900;let r=new dt(new Da(.004,16),new Kt({color:5438207,depthTest:!1,transparent:!0,toneMapped:!1}));r.renderOrder=901,n.add(r);let s;function o(c,u,h,f,d){e.fillStyle=d,e.font="bold "+f+"px Georgia, serif",e.textAlign="center",e.textBaseline="middle",e.fillText(c,u,h)}function a({game:c,status:u,selected:h},f,d,m,x,g){let p=f?-1:1;r.visible=d&&Math.max(Math.abs(m.x),Math.abs(m.z))<=4,r.position.set(m.x*p*.0284375,(8-m.z*56*p)*.26/512,.001);let y=[c.fen(),u,h,f,d,x,g].join("/");if(s===y)return;s=y,e.fillStyle="#100f16",e.fillRect(0,0,512,640),e.strokeStyle="#c49b58",e.lineWidth=4,e.strokeRect(6,6,500,628),o(x?"Choose promotion":g?"Illegal move":u,256,48,29,g?"#ff7766":"#ffe4b1");for(let v=0;v<8;v++)for(let S=0;S<8;S++){let w=32+S*56,A=88+v*56,E=yg(w,A,f),b=c.get(E);e.fillStyle=E===g?"#dd4539":E===h?"#efac36":(S+v)%2?"#715847":"#c4ab83",e.fillRect(w,A,56,56),b&&(e.fillStyle=b.color==="w"?"#fff3da":"#17161c",e.beginPath(),e.arc(w+28,A+28,23,0,Math.PI*2),e.fill(),o(b.type.toUpperCase(),w+28,A+30,30,b.color==="w"?"#241b15":"#ffedc7"))}let _=x?["Queen","Rook","Bishop","Knight"]:[d?"Overview":"Enter Board","Exit VR"];_.forEach((v,S)=>{let w=480/_.length,A=16+S*w;e.fillStyle="#463322",e.fillRect(A+4,552,w-8,68),o(v,A+w/2,587,x?25:29,"#ffe2a5")}),t.needsUpdate=!0}function l(c,u,h){let f=c.x*512,d=(1-c.y)*640;return d>=552&&d<=620&&f>=16&&f<496?h?"qrbn"[Math.floor((f-16)/120)]:f<256?"toggle":"exit":h?null:yg(f,d,u)}return{panel:n,update:a,target:l}}function _g(){let i=document.createElement("canvas");i.width=1024,i.height=192;let e=i.getContext("2d"),t=new fi(i);t.colorSpace=Tt;let n=new dt(new vn(1.25,.234375),new Kt({map:t,toneMapped:!1})),r;return n.write=(s,o)=>{n.visible=!!s,!(!s||r===s+o)&&(r=s+o,e.fillStyle="#100f16",e.fillRect(0,0,1024,192),e.lineWidth=4,e.strokeStyle="#ab884b",e.strokeRect(8,8,1008,176),e.textAlign="center",e.fillStyle="#ffe2a5",e.font="bold 50px Georgia",e.fillText(s,512,80),e.fillStyle="#fff3da",e.font="34px Georgia",e.fillText(o,512,142),t.needsUpdate=!0)},n}var bg=[[-3.95,10.06,2.15,.62],[-5.55,3.55,1.62,1],[-5.55,8.35,1.62,1],[-6.35,11.8,5.51,.45],[-6.19,14.26,1.01,.48],[-8.48,12.56,1.1,.55],[3.95,10.06,2.15,.62],[5.55,3.55,1.62,1],[5.55,8.35,1.62,1],[6.35,11.8,5.51,.45],[6.19,14.26,1.01,.48],[8.48,12.56,1.1,.55]];var Mg=[[-3.52,10.23,2.04,.78],[-6.4,12.15,5.5,.45],[-6.19,14.26,1.01,.48],[-5.55,3.55,1.62,1],[-5.55,8.35,1.62,1],[3.52,10.23,2.04,.78],[6.4,12.15,5.5,.45],[6.19,14.26,1.01,.48],[5.55,3.55,1.62,1],[5.55,8.35,1.62,1]];var Sg=[[0,9.37,1.76,.58]];function f2(){let i=35,e=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,t=512,n=new Uint8Array(t*t*4);for(let s=0;s<4;s++){let o=new Float32Array(t*t);for(let a=4;a<=t;a*=2){let l=Float32Array.from({length:a*a},()=>e()-.5),c=(h,f)=>l[f%a*a+h%a],u=h=>h*h*(3-2*h);for(let h=0;h<t;h++)for(let f=0;f<t;f++){let d=f*a/t,m=h*a/t,x=Math.floor(d),g=Math.floor(m),p=u(d-x),y=u(m-g);o[h*t+f]+=((1-y)*(c(x,g)*(1-p)+c(x+1,g)*p)+y*(c(x,g+1)*(1-p)+c(x+1,g+1)*p))*Math.pow(4/a,s===0?.36:s===1?.65:.17)}}o.forEach((a,l)=>n[l*4+s]=_t.clamp(128+a*103,0,255))}let r=new Sn(n,t,t);return r.wrapS=r.wrapT=Gi,r.generateMipmaps=!0,r.minFilter=jh,r.magFilter=cn,r.needsUpdate=!0,r}var d2=`
varying vec3 p,N,C;
void main(){
 p=(modelMatrix*vec4(position,1.)).xyz;
 N=normalize(mat3(modelMatrix)*normal);
 C=color.rgb;
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,p2=`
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
}`;async function m2(i){let e=await fetch("castle/"+i+".bin");if(!e.ok)throw new Error("Castle "+i+" HTTP "+e.status);let t=e.body.pipeThrough(new DecompressionStream("gzip"));return new ti().parseAsync(await new Response(t).arrayBuffer(),"")}function wg(){let i=Promise.all(["landing","entry","aisle","vault","pier"].map(m2)),e=f2(),t=new At,n=[],r=[],s=new Map,o={grain:{value:e},time:{value:0}};function a(g){return s.has(g)||s.set(g,new fn({vertexColors:!0,side:g===5?wn:Jn,defines:{kind:g},uniforms:o,vertexShader:d2,fragmentShader:p2})),s.get(g)}let l=new vn(21,33);l.setAttribute("color",new ut(new Array(12).fill(1),3));let c=new dt(l,a(10));c.rotation.x=-Math.PI/2,c.renderOrder=3,c.position.y=-.045,t.add(c);let u={Arch:1,Shaft:2,Moulding:3,Trim:3,Wall:4,Iron:5,Coal:6,Glass:7,Lead:8,Stone:11};Object.assign(u,{Web:12,Rib:13,Boss:14,Brass:15,Oak:9,Inlay:16});let h=[[0,0,0,bg],[1,Math.PI,0,Mg],[4,Math.PI/2,-11,[]],[4,-Math.PI/2,11,[]]];for(let g=-2;g<=2;g++){for(let p of[-1,1])h.push([2,p*Math.PI/2,g*4.4,Sg]);h.push([3,0,g*4.4,[]])}for(let[,g,p,y]of h)for(let[_,v,S,w]of y){let A=new L(_,S,-v).applyAxisAngle(new L(0,1,0),g);A.z+=p,A.scaleFire=w,n.push(A)}function f(g,p,y,_,v,S){let w=new nn(_,v,S);w.setAttribute("color",new ut(new Float32Array(w.attributes.position.count*3).fill(.18),3));let A=new dt(w,a(4));A.position.set(g,p,y),A.renderOrder=6,t.add(A)}f(0,12.68,0,21,.2,32.4);for(let g of[-1,1])f(g*10.43,6,0,.15,13,32);t.ready=i.then(g=>{for(let[p,y,_]of h){let v=g[p].scene.clone();v.rotation.y=y,v.position.z=_,v.traverse(w=>{if(!w.isMesh)return;let A=u[w.name];if(!A)throw Error("Unmapped material "+w.name);w.material=a(A),w.renderOrder=A===4?5:1}),t.add(v),v.updateMatrixWorld(!0);let S=new hn().setFromObject(v);r.push({group:v,bounds:S}),v.traverse(w=>{w.matrixAutoUpdate=!1})}t.userData.landing=!0}).catch(g=>{console.error(g);let p=document.createElement("p");p.style.cssText="position:fixed;top:20%;left:20%;background:#18100e;padding:20px;z-index:50",p.textContent="The castle could not load. Reload the page to retry.",document.body.append(p)}),g2(t,n,o);let d=[new dr,new dr],m=new nt,x=new nt;return t.tick=(g,p,y,_)=>{o.time.value=g*.001;let v=y?Math.min(2,y.length):1;for(let S=0;S<v;S++)y?(m.fromArray(y[S].transform.matrix).premultiply(_.matrixWorld).invert(),x.fromArray(y[S].projectionMatrix).multiply(m)):x.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),d[S].setFromProjectionMatrix(x);for(let{group:S,bounds:w}of r)S.visible=d[0].intersectsBox(w)||v===2&&d[1].intersectsBox(w)},t}function g2(i,e,t){let n=new kt,r=[],s=[],o=[],a=[];e.forEach((u,h)=>{let f=u.scaleFire||.52;for(let m=0;m<4;m++)r.push(u.x,u.y,u.z),s.push(m%2,Math.floor(m/2)),o.push(f);let d=4*h;a.push(d,d+1,d+2,d+2,d+1,d+3)}),n.setAttribute("position",new ut(r,3)),n.setAttribute("uv",new ut(s,2)),n.setAttribute("fireSize",new ut(o,1)),n.setIndex(a);let l=new fn({uniforms:t,depthWrite:!1,transparent:!0,blending:_r,side:wn,forceSinglePass:!0,vertexShader:`attribute float fireSize;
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
 }`});i.add(new dt(n,l));let c=new dt(new vn(12,10),new fn({transparent:!0,depthWrite:!1,blending:_r,uniforms:t,vertexShader:`varying vec3 world;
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
 }`}));c.position.set(0,5,-9.3),i.add(c)}var is=(...i)=>new L(...i),x2="abcdefgh";function Tg(i,e){for(let t of e?"65473281":"34526718")for(let n of"edfcgbha")if(!i.get(n+t))return n+t}function y2(i,e,t,n,r,s,o){let a=r?.94/o:6;i.scale.setScalar(a),i.rotation.y=(n?Math.PI:0)-t,i.position.copy(r?s:is(0,9,n?-5.55:5.55)).sub(is(e.x,r?0:e.y,e.z).multiplyScalar(a).applyQuaternion(i.quaternion))}function Ag(i,e,t,n,r,s,o){let a=i.xr,l=gg(i,e,o),c=wg();c.ready?.then(()=>{if(!a.isPresenting&&!Me)return i.compileAsync(c,new $t,e)}).catch(console.warn);let u=e.children.filter(oe=>oe.isPointLight&&oe.intensity).map(oe=>({light:oe,intensity:oe.intensity,distance:oe.distance}));function h(oe){for(let{light:ee,intensity:le,distance:Ee}of u)ee.intensity=le/(oe*oe),ee.distance=Ee/oe}let f=!1,d,m,x,g,p,y,_,v,S,w,A,E,b,M,C,F,V,W,B,U,H,O=new Cs,ne=new Gn(is(0,1,0),0),re=is(),me=is();function Q(oe,ee,le=d){let Ee=new dt(oe,new Kt({color:ee,toneMapped:!1,side:wn}));return le.add(Ee),Ee}function Le(){H&&!M&&!C&&(M={start:performance.now(),changed:!1})}function Se(){d=new At,m=new $t(70,1,.035,100),d.add(m),x=vg(),g=_g(),d.add(g),d.add(x.panel),e.add(d,c),y=Q(new wo(.15,16,12),460296),Object.assign(y.material,{transparent:!0,depthTest:!1,depthWrite:!1}),y.renderOrder=1e3,_=Q(new nn(.98,.006,.98),5565695,c),Object.assign(_.material,{transparent:!0,opacity:.39,depthWrite:!1}),v=new At,c.add(v);for(let oe of[-1,1])Q(new nn(.85,.022,.105),16720912,v).rotation.y=oe*Math.PI/4;S=Array.from({length:28},()=>{let oe=Q(new Ts(.105,.16,24),6159303,c);return oe.rotation.x=-Math.PI/2,oe}),w=[0,1].map(oe=>{let ee=a.getController(oe),le=a.getControllerGrip(oe);d.add(ee,le);let Ee=Q(new zr(.001,.001,1,6),16768408,ee);Ee.rotation.x=Math.PI/2;let Ie=Q(new wo(.006,10,8),16774090,ee);Object.assign(Ie.material,{transparent:!0,depthTest:!1}),Ie.renderOrder=902;let k={pointer:ee,grip:le,beam:Ee,tip:Ie};return ee.addEventListener("connected",T=>k.side=T.data.handedness),ee.addEventListener("disconnected",()=>k.side=null),ee.addEventListener("squeezestart",Le),ee.addEventListener("selectstart",()=>{if(!f||!H||M||!ee.visible)return;let T=$(k);if(T==="exit")return a.getSession().end();if(T==="toggle")return Le();let R=n();if(!(!T||R.state!=="play"))if(C){if(T.length===1){let D=C;C=null,R.commit(R.selected,D,T)}}else r(T)}),k}),a.addEventListener("sessionend",we)}function pe(){let{origin:oe}=O.ray,ee=null,le=12;if(O.ray.intersectPlane(ne,re)){le=oe.distanceTo(re);let Ee=Math.floor(re.x+4),Ie=Math.floor(re.z+4);Ee>=0&&Ee<8&&Ie>=0&&Ie<8&&(ee=x2[Ee]+(8-Ie))}for(let Ee of Y)!Ee.box.containsPoint(oe)&&O.ray.intersectBox(Ee.box,re)&&oe.distanceTo(re)<le&&(le=oe.distanceTo(re),ee=Ee.square);return{choice:ee,distance:le}}function $(oe){let{pointer:ee,beam:le,tip:Ee,side:Ie}=oe;ee.updateWorldMatrix(!0,!1),O.setFromXRController(ee);let k=Ie!=="left"&&x.panel.visible&&O.intersectObject(x.panel,!1)[0],T=null,R=12;k?(R=k.distance,T=x.target(k.uv,E,C)):!C&&n().state==="play"&&({choice:T,distance:R}=pe());let D=Math.min(R/d.scale.x,20);return le.scale.y=D,le.position.z=-D/2,Ee.position.z=-D,Ee.visible=!!T,le.material.color.set(T?16768132:9535076),T}let Y=[],he;function be(oe){let ee=oe.game.fen();he!==ee&&(he=ee,Y=oe.game.board().flat().filter(Boolean).map(({square:le,type:Ee})=>{let Ie={p:1.03,b:1.346,k:1.458,n:1.088,r:1.28,q:1.394}[Ee];return{square:le,box:new hn().setFromCenterAndSize(t(le).setY(Ie/2),is(.52,Ie,.52))}})),B!==ee+oe.selected&&(B=ee+oe.selected,U=oe.selected?[...new Set(oe.game.moves({square:oe.selected,verbose:!0}).map(le=>le.to))]:[],S.forEach((le,Ee)=>{le.visible=!!U[Ee],le.visible&&(le.position.copy(t(U[Ee])).y=.019);let Ie=U[Ee]&&oe.game.get(U[Ee]);le.scale.setScalar(Ie?2.9:1)})),v.visible=!!F,F&&(v.position.copy(t(F)).y=.028)}let Me;function se(oe){return n().state!=="play"?null:(O.setFromCamera({x:0,y:0},oe),pe().choice)}function Pe(oe,ee){oe>V&&(F=null),be(n());let le=se(ee);_.visible=!!le,le&&(_.position.copy(t(le)).y=.009,_.material.color.set(F===le?16720662:5565695)),l.update(n().state,oe),c.tick(oe,ee),i.render(e,ee)}function I(){Me&&(Me(),Me=null,c.visible=!1,l.release(),s())}function Fe(){if(f||Me)return;d||Se(),d.visible=!1,c.visible=!0,F=null;let oe=n();Me=xg(i.domElement,t(Tg(oe.game,oe.flipped)),oe.flipped,Pe,ee=>{let le=se(ee);le&&r(le)},I)}function ve(oe,ee){if(!f||!ee)return;let le=ee.getViewerPose(a.getReferenceSpace());if(!le)return;let Ee=le.transform.position;if(!H||M&&!M.changed&&oe-M.start>=230){H?(A=!A,M.changed=!0):(b=Ee.y>.5?Ee.y:1.65,p=oe+6500);let z=is(0,0,-1).applyQuaternion(le.transform.orientation),N=Math.atan2(-z.x,-z.z);y2(d,Ee,N,E,A,t(Tg(n().game,E)),b),g.rotation.y=N,g.position.set(0,-.26,-1.55).applyQuaternion(g.quaternion).add(Ee),h(d.scale.x),H=!0}let Ie=M?(oe-M.start)/230:0;y.visible=!!M,y.position.copy(Ee),y.material.opacity=_t.clamp(Math.min(Ie,2-Ie),0,1),Ie>=2&&(M=null);let k=W;W=null,k?.(oe);let T=n();oe>V&&(F=null),(A||T.selected||T.state==="duel")&&(p=0),C?g.write("Promote your pawn","Raise your left wrist and choose a piece"):T.state==="over"||T.state==="failed"?g.write(T.state==="over"?T.status:"Engine unavailable","Choose Exit VR on your wrist to continue"):oe<p?g.write("Look down to command your army","Trigger to select   \xB7   Grip to enter board   \xB7   Left wrist for map"):g.write(null),be(T),d.updateMatrixWorld(!0),me.copy(Ee).applyMatrix4(d.matrixWorld);let R=w.find(z=>z.side==="left"&&z.grip.visible),D=x.panel;D.visible=!!R&&R.grip.position.y>Ee.y-.48,D.visible&&(D.position.copy(R.grip.position),D.position.y+=.115,D.quaternion.setFromRotationMatrix(new nt().lookAt(Ee,D.position,is(0,1,0))),D.updateMatrixWorld(!0),x.update(T,E,A,me,C,F)),_.visible=!1;for(let z of w){if(!z.pointer.visible||!z.side)continue;let N=$(z);N?.length===2&&T.state==="play"&&(!_.visible||z.side!=="left")&&(_.visible=!0,_.position.copy(t(N)).y=.009,_.material.color.set(F===N?16720662:5565695))}l.update(T.state,oe),c.tick(oe,m,le.views,d),i.render(e,m)}function we(){f=H=!1,i.setAnimationLoop(null),a.enabled=!1,d.visible=c.visible=!1,document.body.classList.remove("immersive"),h(1),l.release(),s(),W&&(requestAnimationFrame(W),W=null)}async function ye(){if(f||Me)return;let oe=await navigator.xr.requestSession("immersive-vr",{requiredFeatures:["local-floor"]});try{d||Se(),E=n().flipped,A=H=!1,M=C=F=null,f=d.visible=c.visible=a.enabled=!0,a.setReferenceSpaceType("local-floor"),document.body.classList.add("immersive"),i.setAnimationLoop(ve),a.setFoveation(.55),await a.setSession(oe)}catch(ee){throw await oe.end().catch(()=>{}),f&&we(),ee}}return{enter:ye,enterBoard:Fe,leaveBoard:I,get walking(){return!!Me},get active(){return f},schedule(oe){W=oe},reject(oe){F=oe,V=performance.now()+650},promote(oe){C=oe}}}function Eg(i){let e,t=new Ms,n=new xr(-1,1,1,-1,0,1),r={colorTex:{value:null},zTex:{value:null},blur:{value:0},focusDistance:{value:3},pixel:{value:new Be}},s=new fn({uniforms:r,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
 }`});t.add(new dt(new vn(2,2),s));let o=new Be;return(a,l,c,u)=>{i.getDrawingBufferSize(o);let h=Math.min(1,1512/Math.max(o.x,o.y)),f=Math.floor(o.x*h),d=Math.floor(o.y*h);e||(e=new ui(f,d,{type:i.extensions.has("EXT_color_buffer_float")?Gr:ei,depthTexture:new ws(f,d)})),(e.width!==f||e.height!==d)&&e.setSize(f,d),i.setRenderTarget(e),i.render(a,l),i.setRenderTarget(null),r.pixel.value.set(1/f,1/d),r.focusDistance.value=u,r.blur.value=c,r.colorTex.value=e.texture,r.zTex.value=e.depthTexture,i.render(t,n)}}function Cg(i,e,t){if(!i.ownerDocument)return{show(){},hide(){},layout(){}};let n=document.createElement("div");n.className="insignia",i.append(n);let r=new Map,s=!1;function o(a){if(!s||!a)return;let l=new Set;for(let[c,u]of Object.entries(a)){if(!u.visible||e.letters==="Off")continue;l.add(c);let h=r.get(c);h||(h=document.createElement("span"),n.append(h),r.set(c,h));let f=u.typeId.toUpperCase();h.textContent=f,h.className=u.color,h.setAttribute("aria-label",(u.color==="w"?"White ":"Black ")+{K:"king",N:"knight",B:"bishop",Q:"queen",P:"pawn",R:"rook"}[f]+" on "+c);let d=u.position.clone(),m=new L(1,0,0).applyQuaternion(t.quaternion),x=new L().crossVectors(m,t.up),g=d.clone().project(t),p=d.clone().addScaledVector(m,1).project(t),y=Math.abs(g.x-p.x)*innerWidth/2,_=d.addScaledVector(m,e.letters==="Large"?.247:.278).addScaledVector(x,e.letters==="Large"?.202:.244).project(t),v=Math.max(e.letters==="Large"?19:16,Math.min(e.letters==="Large"?38:30,y*(e.letters==="Large"?.39:.29)));Object.assign(h.style,{left:(_.x+1)*50+"%",top:(1-_.y)*50+"%",width:v+"px",height:v+"px",fontSize:Math.round(v*.64)+"px"})}for(let[c,u]of r)l.has(c)||(u.remove(),r.delete(c))}return{layout:o,show(a){s=!0,o(a),n.style.opacity="1"},hide(){s=!1,n.style.opacity="0"}}}var fl=new L;function yi(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;fl.copy(e),fl[n]=0,fl.normalize();let c=.5*o/(o+a),u=1-fl.angleTo(i)/l;return Math.sign(fl[t])===1?u*c:a/(o+a)+c+c*(1-u)}var dl=class i extends nn{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new L,c=new L,u=new L(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=h.length/6,x=new L,g=.5/o;for(let p=0,y=0;p<h.length;p+=3,y+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*s,h[p+1]=u.y*Math.sign(l.y)+c.y*s,h[p+2]=u.z*Math.sign(l.z)+c.z*s,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),d[y+0]=yi(x,c,"z","y",s,n),d[y+1]=1-yi(x,c,"y","z",s,t);break;case 1:x.set(-1,0,0),d[y+0]=1-yi(x,c,"z","y",s,n),d[y+1]=1-yi(x,c,"y","z",s,t);break;case 2:x.set(0,1,0),d[y+0]=1-yi(x,c,"x","z",s,e),d[y+1]=yi(x,c,"z","x",s,n);break;case 3:x.set(0,-1,0),d[y+0]=1-yi(x,c,"x","z",s,e),d[y+1]=1-yi(x,c,"z","x",s,n);break;case 4:x.set(0,0,1),d[y+0]=1-yi(x,c,"x","y",s,e),d[y+1]=1-yi(x,c,"y","x",s,t);break;case 5:x.set(0,0,-1),d[y+0]=yi(x,c,"x","y",s,e),d[y+1]=1-yi(x,c,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var qs=(...i)=>new L(...i),si=Math.PI,Ld=Math.random,rs=i=>qs(i.charCodeAt(0)-100.5,0,4.5-i[1]),ss=(i,e=.45,t=.04,n={})=>new Zt({color:i,roughness:e,metalness:t,...n});function Rg(i){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d"),n=t.createImageData(512,512),r=Float32Array.from({length:65536},Ld);function s(a,l){let c=Math.floor(a),u=Math.floor(l),h=Dt(a-c),f=Dt(l-u),d=(m,x)=>r[(m&255)+256*(x&255)];return(1-f)*(d(c,u)*(1-h)+d(c+1,u)*h)+f*(d(c,u+1)*(1-h)+d(c+1,u+1)*h)}for(let a=0;a<512;a++)for(let l=0;l<512;l++){let c=0;for(let f=1;f<=128;f*=2)c+=(s(l*f/120,a*f/120)-.5)/f**.86;let u=Math.abs(Math.sin(l*.014+a*.009+4*c)),h=(i?32:226)+(i?1:-1)*(c*26+36*Math.exp(-u*8)+50*Math.exp(-u*89)+Ld()*7);n.data.set([h,h,h,255],(l+512*a)*4)}t.putImageData(n,0,0);let o=new fi(e);return o.colorSpace=Tt,o}function Pg(i,e,t,n,r=null){let s=new bu({antialias:e.quality==="High",alpha:!0}),o=new Ms,a=new $t(27,1,.05,100),l=new Cs,c=new Gn(qs(0,1,0),0);i.append(s.domElement);let u=Eg(s),h=$0(o),f=0,d=3,m=Cg(i,e,a);s.domElement.setAttribute("aria-label","Chessboard. Type a move such as e2e4."),s.domElement.tabIndex=0;let x=s.getContext(),g=x.getExtension("WEBGL_debug_renderer_info"),p=g&&/swiftshader|llvmpipe/i.test(x.getParameter(g.UNMASKED_RENDERER_WEBGL)),y=!1,_=!1;s.shadowMap.enabled=!0,s.shadowMap.type=Mc,s.toneMapping=Ic,s.toneMappingExposure=.98;let v=Rg(!1),S=Rg(!0),w=ss(14001757,.31,.56),A=ss(3156003,.55,.36),E=ss(526601),b={w:ss(15063231,.58,.05,{map:v,bumpMap:v,bumpScale:.008}),b:ss(3422016,.43,.19,{bumpMap:S,bumpScale:.014})},M={w,b:ss(11243890,.34,.6)};function C(R,D,z,N,ce){let J=new dt(R,D);return J.position.set(z,N,ce),o.add(J),J.receiveShadow=!0,J}for(let[R,D,z]of[[8.83,-.34,A],[8.75,-.24,w],[8.69,-.209,E],[8.61,-.19,A],[8.16,-.173,w],[8.09,-.16,E]])C(new dl(R,.3,R,2,.037),z,0,D,0);let F=new dl(.994,.14,.994,1,.014),V=[ss(16774621,.32,.08,{map:v,bumpMap:v,bumpScale:.003}),ss(12766169,.27,.16,{map:S,bumpMap:S,bumpScale:.003})];for(let R=0;R<8;R++)for(let D=0;D<8;D++)C(F,V[(D+R)%2],D-3.5,-.071,R-3.5).rotation.y=Math.floor(Ld()*4)*si/2;for(let R of[-1,1])for(let D=0;D<2;D++){let z=C(new nn(8.49,.028,.021),w,D?R*4.24:0,-.033,D?0:R*4.24);z.rotation.y=D*si/2;for(let N=0;N<9;N++){let ce=C(new qn(N===0||N===8?.108:.056),w,D?R*4.15:N-4,-.038,D?N-4:R*4.15);ce.scale.y=.46}}let W=new At;if(o.add(W),typeof document.createElement("canvas").getContext("2d").fillText=="function")for(let R=0;R<8;R++)for(let D=0;D<4;D++){let z=document.createElement("canvas");z.width=z.height=96;let N=z.getContext("2d");N.fillStyle="#ffe2a4",N.font="bold 78px Georgia",N.textAlign="center",N.fillText(D%2?String(8-R):"ABCDEFGH"[R],48,76);let ce=new fi(z);ce.colorSpace=Tt;let J=new dt(new vn(.188,.188),new Kt({map:ce,transparent:!0,depthWrite:!1,toneMapped:!1}));J.position.set(D%2?D===1?-4.15:4.15:R-3.5,-.032,D%2?R-3.5:D===0?4.15:-4.15),J.rotation.x=-si/2,W.add(J)}let B=new Vr(16769979,2.25);B.position.set(-4,8,4),B.castShadow=!0,B.shadow.mapSize.set(1536,1536),Object.assign(B.shadow.camera,{left:-6.6,right:6.6,top:6.6,bottom:-6.6,near:.1,far:23}),B.shadow.normalBias=.012,B.shadow.bias=-18e-5;let U=new Vr(12639487,2.28);U.position.set(1,3,-6),o.add(U,B,new Ga(13163519,12023875,1.26));for(let R of[-5,5]){let D=new Pi(16747321,29,10);D.position.set(R,2,-1),o.add(D)}let H=new Pi(16768943,0,7),O=new Pi(13099775,0,6);o.add(H,O),mg(o);let ne=C(new Ts(.407,.468,64),new Kt({color:16761928,toneMapped:!1}),0,.013,0);ne.rotation.x=-si/2,ne.visible=!1;let re=new At,me=new At;o.add(re,me);let Q={},Le=0,Se,pe=!1;function $(R=Le){for(let D of W.children)D.rotation.z=-R;a.fov=27,a.position.set(Math.sin(R)*Se*.525,Se*.851,Math.cos(R)*Se*.525),a.lookAt(0,.19,0),a.updateProjectionMatrix(),a.updateMatrixWorld()}let Y=n&&Ag(s,o,rs,n,t,he,re);function he(){Y?.active||(a.aspect=innerWidth/innerHeight,Se=Math.max(20.35,19.1/a.aspect+2.45),y=e.quality==="Low"||e.quality==="Auto"&&(_||p||innerWidth<700),s.setPixelRatio(y?Math.min(1.55,970/innerWidth):Math.min(devicePixelRatio,e.quality==="High"?2:e.quality==="Low"?.8:1.38)),s.setSize(innerWidth,innerHeight),B.castShadow=!y,B.shadow.camera.updateProjectionMatrix(),$(),m.layout(Q),be())}function be(){pe||Y?.active||Y?.walking||(f>.015&&!y&&s.setRenderTarget?u(o,a,f,d):s.render(o,a))}window.addEventListener("resize",he),s.domElement.addEventListener("webglcontextlost",R=>{R.preventDefault(),pe=!0}),s.domElement.addEventListener("webglcontextrestored",()=>{pe=!1,he()});let Me=document.createElement("canvas");Me.width=Me.height=128;let se=Me.getContext("2d"),Pe=se.createRadialGradient(64,64,0,64,64,64);Pe.addColorStop(0,"#0009"),Pe.addColorStop(.43,"#0005"),Pe.addColorStop(1,"#0000"),se.fillStyle=Pe,se.fillRect(0,0,128,128);let I=new Kt({map:new fi(Me),transparent:!0,depthWrite:!1}),Fe=new vn(.8,.59);function ve(R,D,z,N=!1,ce=!1){let J=r&&!ce&&!N,fe=J?r.piece(R,D):lg(R,b[D],M[D],E,!N),Re=new dt(Fe,I);if(Re.rotation.x=-si/2,Re.position.y=.007,fe.add(Re),!fe.mount)for(let de of[-1,1]){let Te=Re.clone();Te.scale.set(.6,.65,1),Te.position.set(de*.127,.006,.026),fe.add(Te)}return fe.position.copy(rs(z)),fe.color=D,fe.rotation.y=D==="w"?si:0,fe.home=fe.rotation.y,!N&&!J&&cg(fe),Q[z]=fe,re.add(fe),fe}let we;function ye(R,D){we?.(),we=null,re.clear(),_&&!y&&e.quality==="Auto"&&he(),Q={},wu(me),ne.visible=!1;for(let z of R.flat())z&&ve(z.type,z.color,z.square);Le=D?si:0,$(),m.show(Q),be()}function oe(R){ne.visible=!!R,R&&(ne.position.copy(rs(R)).y=.014),be()}s.domElement.onclick=R=>{if(Y?.active||Y?.walking)return;l.setFromCamera({x:R.clientX/innerWidth*2-1,y:1-2*R.clientY/innerHeight},a);let D=l.ray.intersectPlane(c,qs());if(!D)return;let z=Math.floor(D.x+4),N=Math.floor(D.z+4),ce=z>=0&&z<8&&N>=0&&N<8?"abcdefgh"[z]+(8-N):null;if(!ce||!Q[ce]){let J=l.intersectObjects(re.children,!0).find(fe=>{let Re=fe.object;for(;Re;){if(!Re.visible)return!1;Re=Re.parent}return!fe.object.material.transparent});if(J){let fe=J.object;for(;fe.parent!==re;)fe=fe.parent;let Re=Object.keys(Q).find(de=>Q[de]===fe);(!ce||!ne.visible&&Math.abs(D.z-fe.position.z)<.87)&&(ce=Re)}}ce&&t(ce)};function ee(R){Y?.active?Y.schedule(R):requestAnimationFrame(R)}function le(R,D,z=!1){return new Promise(N=>{let ce=performance.now(),J=0,fe=0;function Re(de){let Te=document.hidden&&!Y?.active?0:Math.min(.4,Math.max(0,(de-ce)/1e3));ce=de,z&&Os((J+Te)/R)>=.485&&Os(J/R)<.69&&(Te=Math.min(Te,.105)),J+=Te,D(Rt(J/R),Math.min(.11,Te)),be(),fe++,fe===3&&J>.32&&e.quality==="Auto"&&!y&&(_=!0),J<R?ee(Re):(location.hostname==="127.0.0.1"&&console.info("Animation",fe,"frames",J.toFixed(2),"seconds",y?"low":"high"),N())}ee(Re)})}function Ee(R,D,z){let N=Math.max(2,Math.round(z*2.2)),ce=Math.sin(D*si*N),J=Math.sin(si*D);R.spine.position.y=R.rest+Math.abs(ce)*.026,R.spine.rotation.y=.15*ce;for(let fe of[1,-1])R.mount||(R["leg"+fe].rotation.x=ce*fe*.47,R["calf"+fe].rotation.x=Math.max(0,-ce*fe)*.54),R["arm"+fe].rotation.x=-ce*fe*.26;if(R.typeId==="n"){R.position.y=J*(z>1.6?1.1:.04);for(let fe=0;fe<4;fe++)R["hoof"+fe].rotation.x=(fe%2?1:-1)*ce*.62}!R.silentSteps&&D>0&&R.step!==Math.floor(D*N)&&(R.step=Math.floor(D*N),(!R.mount||R.step%2===0)&&gn("step",R.position.x/5,R.typeId))}function Ie(R,D){if(R.visible=D>.005,!!R.visible){if(D>.995){if(R.ghosts){for(let[z,N,ce]of R.ghosts)z.material=N,ce.dispose();R.ghosts=null}return}R.ghosts||(R.ghosts=[],R.traverseVisible(z=>{if(!z.isMesh)return;let N=z.material,ce=N.clone();ce.onBeforeCompile=N.onBeforeCompile,ce.customProgramCacheKey=N.customProgramCacheKey.bind(N),ce.transparent=!0,ce.depthWrite=!1,z.material=ce,R.ghosts.push([z,N,ce])}));for(let[z,N,ce]of R.ghosts)ce.opacity=N.opacity*D}}async function k(R){m.hide(),ne.visible=!1;let D=Q[R.from],z=rs(R.from),N=rs(R.to),ce=z.distanceTo(N),J=Q[R.flags.includes("e")?R.to[0]+R.from[1]:R.to];if(D.awaken?.(),J?.awaken?.(),!J){gn("wake",D.position.x/6,D.typeId);let lt=R.flags.includes("k")||R.flags.includes("q"),gt=R.to[0]==="g",_e=Q[(gt?"h":"a")+R.from[1]];if(lt&&_e.awaken?.(),r){let qe=[r.motion(D,z,N,lt)];if(lt){let tt=rs((gt?"f":"d")+R.from[1]);qe.push(r.motion(_e,_e.position.clone(),tt,!0))}await le(Math.max(...qe.map(tt=>tt.seconds)),tt=>{for(let mt of qe)mt.sample(tt)});return}await le(.51+ce*.178,qe=>{let tt=Dt((qe-.1)/.8);D.position.lerpVectors(z,N,tt),Ee(D,tt,ce);let mt=Math.atan2(N.x-z.x,N.z-z.z)-D.home;if(D.rotation.y=D.home+Math.atan2(Math.sin(mt),Math.cos(mt))*Ht(qe,0,.5,1),lt){let sn=Dt((qe-.35)/.65);_e.position.lerpVectors(rs((gt?"h":"a")+R.from[1]),rs((gt?"f":"d")+R.from[1]),sn),_e.position.z+=(R.color==="w"?-.47:.47)*Math.sin(si*sn),Ee(_e,sn,3)}});return}if(!y||r){let lt=(gt,_e)=>{re.remove(gt);let qe=ve(gt.typeId,gt.color,_e,!y,!0);return qe.awaken?.(),qe};D=lt(D,R.from),J=lt(J,R.flags.includes("e")?R.to[0]+R.from[1]:R.to)}let fe=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,Re=J.position.clone(),de=Re.clone().sub(z).normalize(),Te=qs(de.z,0,-de.x),Ye=Math.atan2(de.x,de.z),[ze,Ne,et,G]=Sr[R.piece+R.captured],Ce=R.piece==="n"?1.01:.89,De=Re.clone().addScaledVector(de,-Ce),Oe=R.study||r?.exchanges?.[R.piece+R.captured],ge=(R.captured==="p"||Oe)&&r?.capture?r.capture({study:R.study,exchange:Oe,scene:o,u:D,target:J,a:z,b:N,c:Re,dir:de,marble:b[J.color]}):null;ge?(z=ge.start,N=Re,ce=ge.span,D.silentSteps=!0):Su(J);let xe=ge?null:Wu(J),Ve=Sr[R.piece+R.captured],ke=Te.z*Math.cos(Le)<0?-1:1,Qe=[[.09,"wake",-.35,D.typeId],[.29,"swing",-.35,D.typeId],[.344,"clash",0,J.typeId],[.386,"swing",.4,J.typeId],[.44,"riposte",-.22,D.typeId],[.463,"swell",0,D.typeId],[.544,"swing",-.28,D.typeId],[.592,"crack",.18,J.typeId],[.64,"break",.26,J.typeId]],at=0,Z=!1;function bt(lt,gt,_e=!1){ge?.reset();let qe=_e?.64:Os(lt),{block:tt,counter:mt,kill:sn,wind:qt}=an(qe),Un=j((qe-.018)/.244),nr=j((qe-.75)/.219);if(D.position.lerpVectors(z,De,Un).addScaledVector(de,.085*tt+.151*sn-.137*mt-.078*qt).lerp(N,nr),qe<.75&&D.position.addScaledVector(Te,.105*mt-.063*qt),qe<.262)Ee(D,Un,Math.max(.1,ce-Ce));else if(qe<.73){D.position.y=0,D.spine.position.y=D.rest,D.mount||(D.leg1.rotation.x=D["leg-1"].rotation.x=D.calf1.rotation.x=D["calf-1"].rotation.x=0);for(let Vn=0;Vn<4;Vn++)D["hoof"+Vn]&&(D["hoof"+Vn].rotation.x=0)}else qe>.73&&Ee(D,nr,1);D.rotation.y=D.home+$r(D.home,Ye)*j(qe/.18)*(1-j((qe-.794)/.193)),J.rotation.y=J.home+$r(J.home,Ye+si)*j(qe/.225),J.position.copy(Re).addScaledVector(Te,(Ne==="slip"?.235:.065)*mt).addScaledVector(de,.082*tt-.13*mt+.086*Ht(qe,.592,.64,.8));let{aim:je,clash:Xs}=F0(D,J,qe,Ve,de,Te,Re);for(;at<Qe.length&&!_e&&!R.study&&qe>=Qe[at][0];){let[Vn,P,X,ae]=Qe[at++];gn(P,X*ke,ae)}if(_e||(qe>=.796&&(D.head.rotation.x=0,D["arm-1"].rotation.z=0,D.spine.rotation.x=D.spine.rotation.z=D.head.rotation.y=0,D.blade.rotation.x=.87,D.fore1.rotation.x=-.59,D.arm1.rotation.y=D.arm1.rotation.z=0,D["fore-1"].rotation.x=-.24),Z&&qr(gt*(.19+.91*Dt((qe-.658)/.084)),Dt((qe-.878)/.122),me)),ge&&(ge.pose(qe,lt*mi,{aim:je,clash:Xs,dir:de,side:Te,f:Un,stop:De,yaw:Ye,end:nr,b:N},_e),_e)||(!ge&&!Z&&xe.update(je,qe<.592?-1:Dt((qe-.592)/.048)*1.43),!ge&&!Z&&qe>=.64&&(Z=!0,xe.dispose(),Wr(J,b[J.color],de,me,je)),R.study||h.frame(qe,Xs,je,de,fe),Y?.active||Y?.walking))return;let _i=S0(a,{victim:J.typeId,angle:Le,distance:Se,attacker:ge?{position:ge.center,typeId:D.typeId}:D,point:Re,dir:Oe&&R.piece==="n"?de.clone().applyAxisAngle(qs(0,1,0),-.94):de,t:qe,shot:+G,reduced:fe,tall:ge?!!Oe||"rn".includes(R.piece):R.piece==="k"||R.captured==="q"||R.piece==="q"});ge?.frameCamera(a,qe,_i),f=_i,d=a.position.distanceTo((ge?.center??D.position).clone().lerp(Re,.5).setY(.77)),i.style?.setProperty("--cinema",_i.toFixed(3));let ir=a.position.clone().sub(Re).setY(0).normalize(),Rr=qs(ir.z,0,-ir.x);H.intensity=4.4*_i,O.intensity=15.5*_i,H.position.copy(Re).addScaledVector(ir,1.7).addScaledVector(Rr,-.9),H.position.y=1.94,O.position.copy(Re).addScaledVector(ir,-1.25).addScaledVector(Rr,.39),O.position.y=1.68;for(let Vn of re.children)if(Vn!==D&&Vn!==J){let P=Vn.position.clone().sub(Re).addScaledVector(de,.45),X=Dt((P.dot(ir)-.18)/.38)*(1-Dt((Math.abs(P.dot(Rr))-1.15)/.85)),ae=Math.max(X,y&&P.length()>4?1:0),ue=1-j((_i-.25)/.71)*ae;Ie(Vn,ue)}}if(R.study){let lt=ge.release+.45;i.classList?.add("combat"),await le(lt,(gt,_e)=>bt(Math.min(ge.release,gt*lt)/mi,_e),!0)}else ge&&bt(ge.release/mi,0,!0),ol(!0,D.typeId,Kr),i.classList?.add("combat"),await le(mi,bt,!0);ge?.dispose(),a.zoom=1,f=0,i.classList?.remove("combat"),h.clear(),$(),ol(!1),wu(me)}async function T(R){if(m.hide(),r?.finale){we=await r.finale({low:y,color:R,units:Q,cam:a,scene:o,run:le,army:b,veil:Ie,fill:H,edgeLight:O,overview:$,draw:be,free:()=>Y?.active||Y?.walking});return}if(r)for(let[N,ce]of Object.entries(Q))ce.color===R&&(re.remove(ce),ve(ce.typeId,R,N,!1,!0));let D=re.children.filter(N=>N.color===R),z=D.find(N=>N.typeId==="k");ol(!0,"k"),z.awaken?.(),await le(3.65,(N,ce)=>{let J=Dt(N/.32);z.spine.rotation.x=.76*J,z.spine.position.y=z.rest-.25*J,z.leg1.rotation.x=-1.2*J,z.blade.rotation.x=1.99*J;for(let fe of D)fe.visible&&N>.39+z.position.distanceTo(fe.position)*.036&&(Wr(fe,b[fe.color],qs(),me),gn("break",fe.position.x/5));qr(ce,Dt((N-.83)/.17),me)}),ol(!1),gn("end"),wu(me),be()}return he(),{vr:Y,hasCaptures:!!r?.capture,units:()=>Q,rubble:me,cam:a,size:he,labels:()=>m.layout(Q),sync:ye,select:oe,move:k,defeat:T,flip:async()=>{m.hide();let R=Le;await le(.84,D=>$(R+si*Dt(D))),Le=R?0:si,$(),m.show(Q),be()}}}async function Fd(){let i=typeof it=="function"?await it():null;return Pg(Et("world"),Gt,Ug,v2,i)}var Et=i=>document.getElementById(i),oi=Et("panel"),nh=Et("home"),Bi=Et("status"),Gt={quality:"Auto",letters:"Normal",effects:77,music:44,mute:!1,color:"White",orientation:"Fixed",elo:1500};try{Object.assign(Gt,JSON.parse(localStorage.wizardsPrefs||"{}"))}catch{}var Ot,Yt,Jt="home",cs=!1,gl="w",vi,pl,kg,os="",Ig,ml={r:"Rook",n:"Knight",b:"Bishop",q:"Queen",k:"King",p:"Pawn"};function rh(){try{localStorage.wizardsPrefs=JSON.stringify(Gt)}catch{}pd(Gt),Et("sound").querySelector("use").setAttribute("href",Gt.mute?"#silent":"#volume"),Et("sound").ariaLabel=Gt.mute?"Enable sound":"Mute sound"}rh();for(let i=0;i<60;i++)Et("motes").insertAdjacentHTML("beforeend",'<b style="left:'+Math.random()*100+"%;top:"+Math.random()*127+"%;animation-delay:-"+Math.random()*15+"s;animation-duration:"+(5+Math.random()*12)+'s"></b>');document.addEventListener("pointerdown",()=>md(Gt));document.addEventListener("keydown",()=>md(Gt));Et("sound").onclick=()=>{Gt.mute=!Gt.mute,rh()};document.fullscreenEnabled||(Et("full").hidden=!0);Et("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();function tr(i,e=1450){clearTimeout(Ig),Et("feedback").textContent=i,Ig=setTimeout(()=>Et("feedback").textContent="",e)}function zi(i,e,t,n=()=>{}){Yt?.vr?.leaveBoard(),oi.innerHTML=(n?'<button class=x aria-label="Close" id=exit>\xD7</button>':"")+"<h2>"+i+"</h2>"+e,n&&(Et("exit").onclick=()=>{oi.close(),n()}),oi.oncancel=r=>{r.preventDefault(),n&&Et("exit").click()};for(let[r,[s,o]]of Object.entries(t).entries()){let a=document.createElement("button");a.className="cta "+(r?"":"gold"),a.textContent=s,a.onclick=()=>{oi.close(),o()},oi.append(a)}oi.open||oi.showModal()}function na(i,e){return"<div class=row>"+e.map(t=>'<button data-prop="'+i+'" class="'+(Gt[i]===t?"active":"")+'">'+t+"</button>").join("")+"</div>"}oi.addEventListener("click",i=>{let e=i.target;if(e.dataset.prop){Gt[e.dataset.prop]=e.textContent,e.dataset.prop==="letters"&&Yt?.labels();for(let t of e.parentNode.children)t.classList.toggle("active",t===e);rh()}});function Ud(i,e,t=0,n=100,r=1){return"<label>"+i+" \xB7 <output>"+Gt[e]+'</output><input type=range data-key="'+e+'" min='+t+" max="+n+" step="+r+" value="+Gt[e]+"></label>"}oi.oninput=i=>{let e=i.target;Gt[e.dataset.key]=+e.value,e.previousElementSibling.textContent=e.value,rh()};Et("settings").onclick=()=>{if(Dg()||Jt==="thinking"){tr("Available between moves");return}let i=()=>Yt?.size();zi("Settings",Ud("Music","music")+Ud("Sound effects","effects")+"<label>Graphics quality</label>"+na("quality",["Low","Auto","High"])+"<label>Piece letters</label>"+na("letters",["Off","Normal","Large"]),{Done:i},i)};Et("help").onclick=()=>zi("How to Play","<p>White moves first. K king, Q queen, R rook, B bishop, N knight, P pawn. Change piece letters in Settings. Select a warrior, then its destination. Select it again to cancel. On a keyboard, type both squares, like e2e4.</p><p>Standard chess rules apply. Trap the opposing king to win. Captures play out as duels, and the attacker always wins.</p><p>Threefold repetition and the fifty-move rule trigger automatic draws here.</p><p>Choose Enter Board on desktop. Walk with WASD, look with the mouse and click to select at the center dot. Press Esc to return.</p><p>In VR, look down at the board. Point and pull the trigger to select. Squeeze the grip to change views. Raise your left controller to see the map, then aim at it with your right controller to move, promote or exit.</p>",{Understood:()=>{}});function Lg(i){zi(i?"Play Computer":"Two Players",i?"<label>Play as</label>"+na("color",["White","Random","Black"])+Ud("Stockfish \xB7 Approx. Elo","elo",1320,3190,10):"<p>Share one device. Keep White at the bottom or rotate the board after each turn.</p>"+na("orientation",["Fixed","Rotate"]),{"Begin Match":()=>{cs=i,yl()}})}Et("cpu").onclick=()=>Lg(!0);Et("local").onclick=()=>Lg(!1);function Dg(){return["moving","loading","ending","turning","duel"].includes(Jt)}function ta(){clearTimeout(kg),pl?.terminate(),pl=null}function ls(){Et("views").hidden=!0,ta(),Et("world").hidden=!0,Jt="home",nh.hidden=!1,Bi.hidden=Et("menu").hidden=!0,tr("")}Et("menu").onclick=()=>{if(Dg())return;let i=Jt==="thinking";i&&ta();let e=()=>{i&&sh()};zi("Game Menu","",{Resume:e,"Restart Match":yl,"Main Menu":ls},e)};function Nd(){return cs?gl==="b":Gt.orientation==="Rotate"&&Ot.turn()==="b"}var as;function Fg(){if(location.hash!=="#gallery"){as=Ot.isGameOver()?null:{moves:Ot.history(),human:gl,computer:cs,elo:Gt.elo,orientation:Gt.orientation};try{as?localStorage.wizardsMatch=JSON.stringify(as):localStorage.removeItem("wizardsMatch")}catch{}Et("resume").hidden=!as}}try{let i=JSON.parse(localStorage.wizardsMatch);if(i&&Array.isArray(i.moves)&&i.moves.length<5e3&&["w","b"].includes(i.human)&&typeof i.computer=="boolean"&&Number.isInteger(i.elo)&&i.elo>=1320&&i.elo<=3190&&["Fixed","Rotate"].includes(i.orientation)){let e=new Ws;for(let t of i.moves)e.move(t);e.isGameOver()||(as=i,Et("resume").hidden=!1)}}catch{}Et("resume").onclick=()=>yl(as);var Dd=Et("enterVR");Et("enterBoard").onclick=()=>{Jt!=="play"&&Jt!=="thinking"||(os="",tr(""),Yt.vr.enterBoard())};Et("leaveBoard").onclick=()=>Yt.vr.leaveBoard();Dd.onclick=async()=>{if(!(Jt!=="play"&&Jt!=="thinking")){Dd.disabled=Et("enterBoard").disabled=!0;try{await Yt.vr.enter()}catch(i){console.warn(i),tr("VR unavailable \xB7 Use a headset browser with floor tracking over HTTPS or localhost.",5e3)}finally{Dd.disabled=Et("enterBoard").disabled=!1}}};function v2(){return{game:Ot,selected:vi,state:Jt,status:Bi.textContent,flipped:Nd(),commit:xl}}function yl(i){if(ta(),gl=Gt.color==="Random"?Math.random()<.5?"w":"b":Gt.color[0].toLowerCase(),Ot=new Ws,i){for(let e of i.moves)Ot.move(e);gl=i.human,cs=i.computer,Gt.elo=i.elo,Gt.orientation=i.orientation}vi=null,os="",Jt="loading",nh.hidden=!0,Et("world").hidden=!1,Bi.hidden=Et("menu").hidden=!1,Bi.textContent="Preparing the chamber\u2026",tr(""),requestAnimationFrame(()=>requestAnimationFrame(async()=>{try{await Zu(e=>Bi.textContent="Carving the armies \xB7 "+e+" / 7"),await Iu(),Yt??=await Fd(),Yt.sync(Ot.board(),Nd())}catch(e){if(console.error(e),ls(),e?.target?.src){zi("Artwork unavailable","<p>The statue textures could not be loaded. Check your connection and retry.</p>",{Retry:()=>yl(i),Back:()=>{}});return}zi("Graphics unavailable","<p>The 3D chamber needs WebGL 2. Enable hardware acceleration or try another browser.</p>",{Back:()=>{}});return}Et("world").animate([{opacity:.2},{opacity:1}],{duration:600}),sh()}))}function sh(){if(Ot.history().length)Fg();else if(as){as=null,Et("resume").hidden=!0;try{localStorage.removeItem("wizardsMatch")}catch{}}let i=cs&&Ot.turn()!==gl,e=Ot.turn()==="w"?"White":"Black";Et("views").hidden=!1,Jt=i?"thinking":"play",Bi.textContent=e+(i?" is thinking\u2026":" to move")+(Ot.inCheck()?" \xB7 Check":""),i&&_2()}function _2(){ta();let i;function e(){i!==pl||Jt!=="thinking"||(ta(),Jt="failed",zi("Engine unavailable","<p>Stockfish could not finish its move. Your board is intact.</p>",{Retry:sh,"Main Menu":ls},null))}try{pl=i=new Worker("stockfish-17.1-lite-single-03e3232.js")}catch{i=null,e();return}kg=setTimeout(e,25e3),i.onerror=e,i.onmessage=t=>{if(i!==pl)return;let n=String(t.data);if(n.includes("uciok"))for(let r of["setoption name UCI_LimitStrength value true","setoption name UCI_Elo value "+Gt.elo,"isready"])i.postMessage(r);if(n.includes("readyok")&&(i.postMessage("position fen "+Ot.fen()),i.postMessage("go movetime 600")),n.startsWith("bestmove")){let r=n.split(" ")[1];if(!Ot.moves({verbose:!0}).some(s=>s.lan===r))return e();ta(),xl(r.slice(0,2),r.slice(2,4),r[4])}},i.postMessage("uci")}function Ug(i){if(Jt!=="play"||oi.open)return;os="";let e=Ot.get(i);if(e?.color===Ot.turn()){vi=vi===i?null:i,Yt.select(vi),gn("select"),tr(vi?ml[e.type]+" \xB7 "+i:"");return}if(!vi)return;let t=Ot.moves({square:vi,verbose:!0}).find(n=>n.to===i);if(!t){Yt.vr?.reject(i),gn("error"),tr("Illegal move");return}if(t.promotion){if(Yt.vr?.active)return Yt.vr.promote(i);zi("Promote pawn","",Object.fromEntries(["q","r","b","n"].map(n=>[ml[n],()=>xl(vi,i,n)])));return}xl(vi,i)}document.addEventListener("keydown",i=>{if(!(Yt?.vr?.active||Yt?.vr?.walking||Jt!=="play"||oi.open||i.ctrlKey||i.metaKey)){if(i.key==="Escape"){os="",vi=null,Yt.select(null),tr("");return}/^[a-h]$/i.test(i.key)?(os=i.key.toLowerCase(),tr(os+"\u2026")):os&&/^[1-8]$/.test(i.key)&&Ug(os+i.key)}});var ih;async function xl(i,e,t){if(!["play","thinking"].includes(Jt))return;let n=Ot.move({from:i,to:e,promotion:t});if(Jt=n.captured?"duel":"moving",vi=null,tr(""),Bi.textContent=n.san,document.body.classList.toggle("dueling",!!n.captured),await Yt.move(n),document.body.classList.remove("dueling"),Yt.sync(Ot.board(),cs?Nd():Gt.orientation==="Rotate"&&n.color==="b"),E0(Ot),Ot.isGameOver()){Fg(),oi.close(),Jt="ending";let r=Ot.isCheckmate();r&&(Bi.textContent="Checkmate",await Yt.defeat(Ot.turn()));let s=r?(Ot.turn()==="b"?"White":"Black")+" wins":"Draw";Bi.textContent=s,Et("views").hidden=!0,Jt="over",zi(s,"<p>"+(r?"Checkmate":Ot.isStalemate()?"Stalemate":Ot.isThreefoldRepetition()?"Threefold repetition":Ot.isInsufficientMaterial()?"Insufficient material":"Fifty-move rule")+"</p>",ih?{"Review another":ih,"Main Menu":ls}:{Rematch:yl,"Main Menu":ls},null);return}!cs&&Gt.orientation==="Rotate"&&(Jt="turning",await Yt.flip()),sh()}if(["localhost","127.0.0.1"].includes(location.hostname)&&location.hash==="#gallery")if(typeof Je<"u"&&new URLSearchParams(location.search).has("oath")){async function i(e,t){if(ls(),cs=!1,Ot=new Ws,typeof e=="string")Ot.load(e);else for(let n of e)Ot.move(n);Jt="loading",nh.hidden=!0,Et("world").hidden=!1,Bi.hidden=!1,Bi.textContent="The Last Oath",await Promise.all([Zu(),Iu()]),Yt??=await Fd(),Yt.sync(Ot.board(),!1),await new Promise(n=>setTimeout(n,450)),Jt="play",await xl(t.slice(0,2),t.slice(2))}ih=()=>zi("The Last Oath \xB7 Effects r01","<p>Choose the losing king. Playback starts with the final move.</p>",{"Ivory \xB7 Full army":()=>i(["f3","e5","g4"],"d8h4"),"Nero \xB7 Capture mate":()=>i(["e4","e5","Bc4","Nc6","Qh5","Nf6"],"h5f7"),"Nero \xB7 Lone king":()=>i("k7/8/1QK5/8/8/8/8/8 w - - 0 1","b6b7"),"Ivory \xB7 Lone king":()=>i("8/8/8/8/8/5kq1/8/7K b - - 0 1","g3g2")},ls),ih()}else{let s=function(){zi(e?"Complete captures \xB7 r01":n?"Remaining exchanges \xB7 r01":i?"Defender exchanges \xB7 r02":r?"Capture a pawn":"Duel gallery",(n?"<style>dialog:has(#batch){width:min(96%,720px);padding:22px 16px}#batch{display:grid;grid-template-columns:repeat(auto-fit,minmax(142px,1fr));gap:6px}#batch button{background:#191818;border:1px solid #6e5734;border-radius:4px}#batch button:hover,#batch button:focus{background:#533f26}#batch button:last-of-type{margin:0}dialog:has(#batch) h2{margin-bottom:12px;font-size:22px}</style><div id=pairs><div id=batch>":'<div id=pairs style="display:grid;grid-template-columns:repeat('+(i||r?2:5)+',1fr);gap:12px">')+Object.keys(Sr).filter(o=>t?Object.hasOwn(t,o):!r||o[1]==="p").map(o=>(n?'<button style="font-size:13px;padding:5px;min-height:34px" data-pair="':'<button data-pair="')+o+'">'+(t?ml[o[0]]+" vs "+ml[o[1]]:r?ml[o[0]]:o)+"</button>").join("")+(n?"</div>":"")+"</div><label>Attacker</label>"+na("color",["White","Black"])+na("arena",["Center","Corner","Crowded"]),{},ls),Et("pairs").onclick=async o=>{let a=o.target.dataset.pair;if(!Sr[a])return;oi.close(),nh.hidden=!0,Et("world").hidden=!1,Jt="duel",await Promise.all([Zu(),Iu()]),Yt??=await Fd();let l=Gt.color==="Black"?"b":"w",c=Gt.arena==="Corner"?"a8":"e5",u=c==="a8"?"b7":"d4";if(Yt.hasCaptures&&(t||a[1]==="p"||typeof Ke=="object")){let f=Gt.arena==="Corner",d=l==="b",m=f?{p:"b7a8",n:"b6a8",r:"a6a8",b:"b7a8",q:"b7a8",k:"b7a8"}:{p:"d4e5",r:"d3d5",n:"d3e5",b:"c3d4",q:"c3d4",k:"c3d4"},x=!f&&d&&a[0]==="r"?"e3e5":m[a[0]],g=p=>d?"hgfedcba"[p.charCodeAt(0)-97]+(9-p[1]):p;u=g(x.slice(0,2)),c=g(x.slice(2))}let h=Gt.arena==="Crowded"?new Ws().board().flat().filter(Boolean):[];Yt.hasCaptures&&(h=h.filter(f=>f.square!==u&&f.square!==c&&!(a[0]==="k"&&f.type==="k"&&f.color===l))),h.push({square:u,type:a[0],color:l},{square:c,type:a[1],color:l==="w"?"b":"w"}),Yt.sync(h,l==="b"),await Yt.move({from:u,to:c,piece:a[0],captured:a[1],study:i?.[a],flags:"c"}),s()}},i=typeof exchangeStudies=="object"&&new URLSearchParams(location.search).has("defenders")?exchangeStudies:null,e=typeof Ke=="object"&&new URLSearchParams(location.search).has("complete")?Ke:null,t=e||i,n=e||i&&Object.keys(i).length===20,r=new URLSearchParams(location.search).has("captures");s()}})();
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
