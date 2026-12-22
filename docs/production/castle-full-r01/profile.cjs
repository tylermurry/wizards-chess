const { chromium } = require("playwright");
(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME,
    args: ["--enable-gpu", "--use-angle=metal"],
  });
  try {
    const p = await browser.newPage({ viewport: { width: 960, height: 720 } });
    p.on("response", (r) => {
      if (r.status() >= 400) console.error("HTTP", r.url());
    });
    p.on("pageerror", (e) => console.log(e));
    p.on("console", (e) => {
      if (e.type() !== "warning") console.log(e.text().slice(0, 200));
    });
    await p.addInitScript(() => {
      localStorage.wizardsPrefs = JSON.stringify({
        mute: true,
        quality: "Auto",
      });
      WebGL2RenderingContext.prototype.makeXRCompatible = async () => {};
      delete window.XRWebGLBinding;
      window.XRWebGLLayer = class {
        framebufferWidth = 2880;
        framebufferHeight = 1536;
        framebuffer = null;
        getViewport(v) {
          return { x: v.i * 1440, y: 0, width: 1440, height: 1536 };
        }
      };
      window.yaw = 0;
      window.pitch = -1;
      window.leftY = 0.75;
      window.headX = 0;
      function transform(x, y, z, a, b = 0) {
        const c = Math.cos(a),
          s = Math.sin(a),
          cy = Math.cos(b),
          sy = Math.sin(b),
          u = Math.sin(a / 2),
          v = Math.cos(a / 2),
          l = Math.sin(b / 2),
          r = Math.cos(b / 2);
        return {
          matrix: [
            cy,
            0,
            -sy,
            0,
            sy * s,
            c,
            cy * s,
            0,
            sy * c,
            -s,
            cy * c,
            0,
            x,
            y,
            z,
            1,
          ],
          position: { x, y, z },
          orientation: { x: u * r, y: v * l, z: -u * l, w: v * r },
        };
      }
      let inputs = ["right", "left"].map((handedness, i) => ({
        handedness,
        gripSpace: i + 1,
        targetRaySpace: i + 1,
      }));
      let frame = {
        get session() {
          return window.session;
        },
        getViewerPose() {
          const t = transform(headX, 1.65, 0, pitch, yaw);
          return {
            transform: t,
            views: [0, 1].map((i) => ({
              i,
              transform: transform(
                headX + (i - 0.5) * 0.064 * Math.cos(yaw),
                1.65,
                -(i - 0.5) * 0.064 * Math.sin(yaw),
                pitch,
                yaw,
              ),
              projectionMatrix: [
                1.04, 0, 0, 0, 0, 1.0, 0, 0, 0, 0, -1.001, -1, 0, 0, -0.07, 0,
              ],
            })),
          };
        },
        getPose(space) {
          return {
            transform:
              space === 1
                ? transform(...aim)
                : transform(-0.17, leftY, -0.44, -0.2),
          };
        },
      };
      window.aim = [0.5 / 6, 1.32, 0, -Math.atan2(9 - 1.98 - 0.5, 5.55 - 2.5)];
      class Session extends EventTarget {
        visibilityState = "visible";
        renderState = {};
        updateRenderState(o) {
          Object.assign(this.renderState, o);
        }
        async requestReferenceSpace() {
          return {};
        }
        requestAnimationFrame(cb) {
          return requestAnimationFrame((t) => {
            if (!this.started) {
              this.started = true;
              this.dispatchEvent(
                Object.assign(new Event("inputsourceschange"), {
                  added: inputs,
                  removed: [],
                }),
              );
            }
            if (window.turnStart)
              yaw = Math.PI * Math.min(1, (t - turnStart) / 2200);
            const start = performance.now();
            cb(t, frame);
            const gl = document
              .querySelector("#world canvas")
              .getContext("webgl2");
            if (window.profile) {
              const log = window.profile;
              const f = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
              gl.flush();
              const poll = () => {
                const done = gl.clientWaitSync(f, 0, 0);
                if (done === gl.TIMEOUT_EXPIRED) {
                  const port = new MessageChannel();
                  port.port1.onmessage = () => {
                    port.port1.close();
                    port.port2.close();
                    poll();
                  };
                  port.port2.postMessage(null);
                  return;
                }
                gl.deleteSync(f);
                if (done !== gl.WAIT_FAILED)
                  log.gpu.push(performance.now() - start);
              };
              poll();
              log.starts.push(start);
            }
            window.framesXR = (window.framesXR || 0) + 1;
          });
        }
        cancelAnimationFrame(id) {
          cancelAnimationFrame(id);
        }
        async end() {
          this.dispatchEvent(new Event("end"));
        }
      }
      window.fire = (type = "selectstart") =>
        session.dispatchEvent(
          Object.assign(new Event(type), { inputSource: inputs[0], frame }),
        );
      Object.defineProperty(navigator, "xr", {
        value: { requestSession: async () => (window.session = new Session()) },
      });
    });
    await p.goto(process.argv[2] || "http://127.0.0.1:8198");
    await p.click("#local");
    await p.getByText("Begin Match").click();
    await p.click("#enterVR");
    await p.waitForFunction(() => window.reviewStats?.loaded, null, {
      timeout: 15000,
    });
    console.log(
      await p.evaluate(() => {
        const gl = document.querySelector("#world canvas").getContext("webgl2");
        return gl.getParameter(
          gl.getExtension("WEBGL_debug_renderer_info").UNMASKED_RENDERER_WEBGL,
        );
      }),
    );
    async function sample(name, ms = 2300) {
      await p.evaluate(() => (window.profile = { gpu: [], starts: [] }));
      await p.waitForTimeout(ms);
      console.log(
        name,
        await p.evaluate(() => {
          const { starts, gpu } = window.profile;
          window.profile = null;
          const dist = (a) => {
            a.sort((a, b) => a - b);
            return [0.5, 0.95].map((f) =>
              Number(a[Math.floor(f * a.length)]?.toFixed(2)),
            );
          };
          return {
            ...window.reviewStats,
            frames: starts.length,
            dt: dist(starts.slice(1).map((t, i) => t - starts[i])),
            fence: dist(gpu),
          };
        }),
      );
    }
    await p.waitForTimeout(1600);
    await sample("above");
    const aimAt = async (x, z, h = 0) => {
      await p.evaluate(
        ([x, z, h]) =>
          (aim = [x / 6, 1.32, 0, -Math.atan2(7.02 - h, 5.55 - z)]),
        [x, z, h],
      );
      await p.waitForTimeout(180);
      await p.evaluate(() => fire());
    };
    await aimAt(0.5, 2.5, 0.5);
    await aimAt(0.5, 0.5);
    await p.waitForFunction(
      () => document.querySelector("#status").textContent === "Black to move",
    );
    await aimAt(-0.5, -2.5, 0.5);
    await aimAt(-0.5, -0.5);
    await p.waitForFunction(
      () => document.querySelector("#status").textContent === "White to move",
    );
    await p.evaluate(() => {
      pitch = 0.11;
      fire("squeezestart");
    });
    await p.waitForTimeout(1050);
    await sample("floor");
    await p.evaluate(() => {
      leftY = 0.6;
      aim = [0, 1.3, 0, -0.47];
    });
    await p.waitForTimeout(200);
    await p.evaluate(() => fire());
    await p.evaluate(() => (aim = [-1.755, 1.3, 0, -0.2]));
    await p.waitForTimeout(200);
    await p.evaluate(() => fire());
    await sample("capture", 7600);
    await p.waitForFunction(
      () => document.querySelector("#status").textContent === "Black to move",
    );
    console.log(await p.evaluate(() => localStorage.wizardsMatch));
    if (process.env.TOUR) {
      await p.evaluate(() => {
        pitch = 0.22;
        window.turnStart = performance.now();
      });
      await sample("turn");
      await p.evaluate(() => {
        window.turnStart = 0;
        yaw = Math.PI;
      });
      await sample("doors");
      await p.screenshot({ path: __dirname + "/stereo-doors.jpg" });
      await p.evaluate(() => {
        pitch = 1.54;
        yaw = 0;
      });
      await sample("ceiling");
      await p.screenshot({ path: __dirname + "/stereo-vault.jpg" });
    }
    await p.evaluate(() => session.end());
    await p.waitForSelector("#enterVR", { state: "visible" });
  } finally {
    await browser.close();
  }
})();
