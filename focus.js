import * as T from "three";
// Render combat in linear color and use scene depth to isolate the two actors.
// The pass falls back to the standard renderer on low graphics.
export function lens(renderer) {
  let target;
  const screen = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const uniforms = {
    colorTex: { value: null },
    zTex: { value: null },
    blur: { value: 0 },
    focusDistance: { value: 3 },
    pixel: { value: new T.Vector2() },
  };
  const shader = new T.ShaderMaterial({
    uniforms,
    depthTest: false,
    depthWrite: false,
    vertexShader: `varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: `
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
 }`,
  });
  screen.add(new T.Mesh(new T.PlaneGeometry(2, 2), shader));
  const size = new T.Vector2();
  function resize() {
    renderer.getDrawingBufferSize(size);
    const ratio = Math.min(1, 1512 / Math.max(size.x, size.y));
    let w = Math.floor(size.x * ratio),
      h = Math.floor(size.y * ratio);
    if (!target) {
      target = new T.WebGLRenderTarget(w, h, {
        type: renderer.extensions.has("EXT_color_buffer_float")
          ? T.HalfFloatType
          : T.UnsignedByteType,
        depthTexture: new T.DepthTexture(w, h),
      });
    }
    if (target.width !== w || target.height !== h) target.setSize(w, h);
    uniforms.pixel.value.set(1 / w, 1 / h);
  }
  function film(scene, cam, zoom, depth) {
    resize();
    renderer.setRenderTarget(target);
    renderer.render(scene, cam);
    renderer.setRenderTarget(null);
    uniforms.focusDistance.value = depth;
    uniforms.blur.value = zoom;
    uniforms.colorTex.value = target.texture;
    uniforms.zTex.value = target.depthTexture;
    renderer.render(screen, camera);
  }
  film.prepare = (compile) => {
    resize();
    const previous = renderer.getRenderTarget();
    renderer.setRenderTarget(target);
    try {
      compile();
    } finally {
      renderer.setRenderTarget(previous);
    }
    renderer.compile(screen, camera);
  };
  return film;
}
