// Local review server only. Use the real game without writing its dist files.
import { build } from "esbuild";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { fileURLToPath } from "node:url";
const root = new URL("../../../", import.meta.url);
const result = await build({
  entryPoints: [fileURLToPath(new URL("app.js", root))],
  bundle: true,
  write: false,
  plugins: [
    {
      name: "review",
      setup(build) {
        build.onResolve({ filter: /^\.\/castle\.js$/ }, () => ({
          path: fileURLToPath(new URL("./finish.js", import.meta.url)),
        }));
        const performanceModule = fileURLToPath(
          new URL("./performance.js", import.meta.url),
        );
        build.onLoad({ filter: /\/stage\.js$/ }, async ({ path }) => ({
          contents:
            "import {batchBoard} from " +
            JSON.stringify(performanceModule) +
            ";\n" +
            (await readFile(path, "utf8"))
              .replace(
                "const ring = add(",
                "batchBoard(scene); const ring = add(",
              )
              .replace(
                "createVR(r, scene, pos, match, input, size)",
                "createVR(r, scene, pos, match, input, size, people)",
              ),
        }));
        build.onLoad({ filter: /\/vr\.js$/ }, async ({ path }) => ({
          contents:
            "import {roomBudget} from " +
            JSON.stringify(performanceModule) +
            ";\n" +
            (await readFile(path, "utf8"))
              .replace(
                "input, restore) {",
                "input, restore, people) { const budget=roomBudget(renderer,scene,people); const preloadedHall=castle(); preloadedHall.ready.then(()=>{if(!renderer.xr.isPresenting)return renderer.compileAsync(preloadedHall,new T.PerspectiveCamera(),scene)}).catch(console.warn);",
              )
              .replace("    restore();", "    budget.release();restore();")
              .replace(
                "    scaleLights(1);",
                "    budget.release();scaleLights(1);",
              )
              .replace(
                "    hall.tick(now, 1);",
                "    budget.update(match().state,now); hall.tick(now,cam);",
              )
              .replace(
                "    hall.tick(now, rig.scale.x);",
                "    budget.update(m.state,now); hall.tick(now,camera,pose.views,rig);",
              )
              .replace(
                "      await xr.setSession(session);",
                "      xr.setFoveation(.55); await xr.setSession(session);",
              )
              .replace("    hall = castle();", "    hall = preloadedHall;")

              .replace(
                "    renderer.render(scene, cam);",
                `
    if(window.referenceView){
      hover.visible=false;
      const rest=scene.children.filter(o=>o!==hall&&o.visible);
      rest.forEach(o=>o.visible=false);
      renderer.render(scene,cam);
      rest.forEach(o=>o.visible=true);
    }else renderer.render(scene,cam);
    window.reviewStats={...renderer.info.render,loaded:hall.userData.landing};
    `,
              )
              .replace(
                "    renderer.render(scene, camera);",
                "    renderer.render(scene, camera); window.reviewStats={...renderer.info.render,loaded:hall.userData.landing};",
              ),
        }));
        build.onLoad({ filter: /\/desktop\.js$/ }, async ({ path }) => ({
          contents: (await readFile(path, "utf8"))
            .replace(
              "  canvas.focus();",
              `
  canvas.focus();
  function preset(i){
    const [x,y,z,pitch,yaw,fov]=[
      [0,.94,1.5,.11,0,68],
      [0,.94,-1.5,.09,Math.PI,68],
      [0,9,5.55,-1.09,0,73],
      [3.85,.94,-1.62,.185,-.62,64],
      [0,.94,0,1.555,0,96],
      [1.1,1.12,-1.25,.36,-1.52,73],
      [0,1.74,3.74,.19,Math.PI,56],[0,1.56,4.1,-.196,0,55]
    ][i];
    window.referenceView=i===7;
    document.body.classList.toggle("emptyHall",i===7);
    camera.position.set(x,y,z); camera.rotation.set(pitch,yaw,0,'YXZ');
    camera.fov=fov;camera.updateProjectionMatrix();
  }
  preset(0);
  const toolbar=document.createElement('div');
  toolbar.style.cssText='position:fixed;top:0;right:0;z-index:9;display:flex;background:#0a1019de;flex-wrap:wrap;max-width:75%;';
  ['Front','Entrance','Above','Aisle','Vault','Gallery','Doors','Reference'].forEach((label,i)=>{
    const b=document.createElement('button');b.textContent=label;b.style.cssText='padding:10px;font-size:13px';
    b.onclick=()=>{preset(i)};
    toolbar.append(b)
  });
  const css=document.createElement("style");
  css.textContent='.emptyHall #walkHud,.emptyHall header,.emptyHall::after{display:none!important} #studyToolbar{opacity:.68} #studyToolbar:hover{opacity:1} .emptyHall #studyToolbar:not(:hover){opacity:0} #studyToolbar button{font-size:14px!important}';
  toolbar.append(css);
  toolbar.id='studyToolbar';
  document.body.append(toolbar);
  events.signal.addEventListener('abort',()=>{toolbar.remove();window.referenceView=false;document.body.classList.remove("emptyHall")});

  document.addEventListener("keydown",e=>{if(/^[1-8]$/.test(e.key))preset(Number(e.key)-1)}, options);
  `,
            )
            .replace("canvas.requestPointerLock?.()?.catch(() => {});", ""),
        }));
      },
    },
  ],
});
createServer(async (req, res) => {
  const path =
    new URL(req.url, "http://localhost").pathname.slice(1) || "index.html";
  if (!/^[\w./-]+$/.test(path) || path.includes(".."))
    return res.writeHead(404).end();
  if (path === "favicon.ico") return res.writeHead(204).end();
  try {
    const file =
      path === "game.js"
        ? result.outputFiles[0].contents
        : /^(landing|entry|aisle|vault|pier)\.glb$/.test(path)
          ? await readFile(new URL("./" + path + ".gz", import.meta.url))
          : await readFile(new URL("dist/" + path, root));
    if (path.endsWith(".glb")) res.setHeader("Content-Encoding", "gzip");
    res.setHeader(
      "Content-Type",
      {
        html: "text/html",
        glb: "model/gltf-binary",
        js: "text/javascript",
        css: "text/css",
        wasm: "application/wasm",
        mp3: "audio/mpeg",
        webp: "image/webp",
      }[path.split(".").pop()] || "application/octet-stream",
    );
    res.end(file);
  } catch {
    res.writeHead(404).end();
  }
}).listen(8198, "127.0.0.1", () => console.log("http://127.0.0.1:8198"));
