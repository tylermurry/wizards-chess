import { pairSound } from "./sound-lab/transport.js";
import qrcode from "qrcode-generator";
import jsQR from "jsqr";
import { connection, decodeSignal } from "./lan.js";

function renderCode(canvas, code) {
  const qr = qrcode(0, "M");
  qr.addData(code, "Byte");
  qr.make();
  const n = qr.getModuleCount(),
    scale = 8;
  canvas.width = canvas.height = (n + 8) * scale;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "black";
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++)
      if (qr.isDark(y, x))
        ctx.fillRect((x + 4) * scale, (y + 4) * scale, scale, scale);
}

function readCode(source, w, h) {
  const canvas = document.createElement("canvas"),
    scale = Math.min(1, 1280 / Math.max(w, h));
  canvas.width = w * scale;
  canvas.height = h * scale;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
  const frame = ctx.getImageData(0, 0, canvas.width, canvas.height);
  return jsQR(frame.data, frame.width, frame.height, {
    inversionAttempts: "dontInvert",
  })?.data;
}

export function pair(modal, quiet, connected, disconnected) {
  const $ = (id) => document.getElementById(id);
  let sound,
    method,
    peer,
    stream,
    tick,
    revision = 0,
    finished = false;
  function stopCamera() {
    revision++;
    clearTimeout(tick);
    stream?.getTracks().forEach((t) => t.stop());
    stream = null;
  }
  function cancel() {
    window.removeEventListener("pagehide", cancel);
    if (sound) {
      sound.cancel();
      sound = null;
      quiet(false);
    }
    stopCamera();
    peer?.close();
    peer = null;
  }
  function page(title, body) {
    stopCamera();
    modal(
      title,
      '<div class="pairing">' +
        body +
        '<p id="pairStatus" role="status"></p></div>',
      {},
      cancel,
    );
    $("panel").scrollTop = 0;
  }
  function fail(message) {
    if (finished) return disconnected(message);
    cancel();
    modal("Unable to pair", "<p id=pairError></p>", { "Try Again": choose });
    $("pairError").textContent = message;
  }
  function choose() {
    if (!window.RTCPeerConnection)
      return modal(
        "WebRTC unavailable",
        "<p>Try a browser with WebRTC enabled.</p>",
        { Back: () => {} },
      );
    modal(
      "Play over LAN",
      "<p>Pick opposite colors on the same Wi-Fi. The devices pair automatically using sound.</p><p>Allow microphone access and keep the speakers close at low volume. Pairing tones play even when the game is muted. Audio stays on your device.</p>",
      {
        "Play as White": () => startSound(true),
        "Play as Black": () => startSound(false),
        "Other options": alternatives,
      },
    );
  }
  function alternatives() {
    modal("Other options", "<p>Choose the same method on both devices.</p>", {
      "QR Code": () => manual("qr"),
      "Copy & Paste": () => manual("text"),
    }, choose);
  }
  function manual(mode) {
    method = mode;
    modal(
      mode === "qr" ? "QR Code" : "Copy &amp; Paste",
      "<p>White hosts and shares an invitation. Black joins and sends a reply. Share codes only with your opponent.</p>",
      { "Host Game": () => begin(true), "Join Game": () => begin(false) },
      choose,
    );
  }
  function finish(session) {
    finished = true;
    window.removeEventListener("pagehide", cancel);
    stopCamera();
    sound = null;
    quiet(false);
    $("panel").close();
    connected(session);
  }
  function startSound(host) {
    const side = host ? "White" : "Black";
    page(
      "Playing as " + side,
      '<p id="hint" role="status"></p><div id="meter" hidden><meter id="mic" max="1" aria-label="Microphone input"></meter><div id="level"></div></div><button class="cta" id="stop">Cancel</button>',
    );
    $("stop").onclick = () => {
      cancel();
      choose();
    };
    quiet(true);
    window.addEventListener("pagehide", cancel);
    sound = pairSound(host, false, {
      worklet: "./pair/input.js",
      connected: finish,
      failed: fail,
      display(title, hint) {
        $("pairStatus").textContent = title;
        $("hint").textContent = hint;
      },
      log() {},
      meter(value, label, seconds) {
        $("meter").hidden = value === null;
        if (value === null) return;
        $("mic").value = value;
        $("level").textContent = label + " · " + seconds + " s left";
      },
    });
  }
  async function begin(host) {
    page(host ? "Host Game" : "Join Game", "<p>Preparing the connection…</p>");
    const current = revision;
    try {
      peer = connection(host, finish, fail);
      if (!host) return receive(false);
      const code = await peer.local();
      if (current === revision && !finished) show(code, true);
    } catch (e) {
      if (!finished && current === revision) fail(e.message);
    }
  }
  function show(code, host) {
    const name = host ? "Invitation" : "Reply";
    page(
      name,
      "<p>" +
        (host
          ? "Have Black scan this code or send them the invitation text."
          : "Have White scan this reply or send them the text. Keep this window open.") +
        "</p>" +
        '<canvas id="qr" aria-label="' +
        name +
        ' QR code"></canvas><textarea readonly rows="2" id="outCode" aria-label="' +
        name +
        ' text" spellcheck="false"></textarea>' +
        '<button class="cta" id="copyCode">Copy ' +
        name +
        "</button>" +
        (host
          ? '<button class="cta gold" id="nextCode">Enter Reply</button>'
          : "<p>Waiting for White to connect…</p>"),
    );
    if (method === "text") {
      $("qr").hidden = true;
      $("panel").querySelector(".pairing p").textContent = host
        ? "Send this invitation to Black, then enter their reply."
        : "Send this reply to White and keep this window open.";
    }
    $("outCode").value = code;
    $("outCode").onclick = (e) => e.target.select();
    try {
      if (method === "qr") renderCode($("qr"), code);
    } catch {
      $("qr").hidden = true;
      $("pairStatus").textContent =
        "This code is too large for a QR image. Copy the text instead.";
    }
    $("copyCode").onclick = async (e) => {
      const button = e.currentTarget;
      $("outCode").select();
      try {
        await navigator.clipboard.writeText(code);
        button.textContent = "Copied";
      } catch {
        button.textContent = "Text selected · Copy manually";
      }
    };
    if (host) $("nextCode").onclick = () => receive(true, code);
  }
  function receive(host, invitation) {
    const name = host ? "Reply" : "Invitation";
    page(
      "Enter " + name,
      "<p>Scan the " +
        name.toLowerCase() +
        " on the other screen, open a QR image or paste the text below.</p>" +
        '<video muted playsinline id="finder" hidden></video><div class="row"><button id="scanCode">Scan QR</button><button id="imageCode">Open Image</button></div>' +
        '<input type="file" id="qrFile" accept="image/*" hidden><textarea rows="3" id="inCode" aria-label="' +
        name +
        ' text" placeholder="Paste ' +
        name.toLowerCase() +
        ' here" autocomplete="off" spellcheck="false"></textarea>' +
        '<button class="cta gold" id="submitCode">' +
        (host ? "Connect" : "Create Reply") +
        "</button>" +
        (host
          ? '<button class="backCode" id="showInvite">Show invitation</button>'
          : ""),
    );
    if (method === "text") {
      $("panel").querySelector(".pairing p").textContent =
        "Paste the " + name.toLowerCase() + " from your opponent.";
      $("scanCode").parentElement.hidden = true;
      $("inCode").focus();
    }
    const status = $("pairStatus"),
      video = $("finder"),
      scan = $("scanCode"),
      input = $("inCode");
    function stop() {
      stopCamera();
      video.srcObject = null;
      video.hidden = true;
      scan.textContent = "Scan QR";
    }
    async function submit(text) {
      stop();
      let signal;
      try {
        signal = decodeSignal(text, host ? "answer" : "offer");
      } catch {
        status.textContent =
          "Invalid " +
          name.toLowerCase() +
          ". Scan again or paste the complete text.";
        return;
      }
      if (host && signal.id !== decodeSignal(invitation, "offer").id) {
        status.textContent = "That reply belongs to another invitation.";
        return;
      }
      page(
        host ? "Connecting" : "Join Game",
        "<p>" +
          (host ? "Connecting to Black…" : "Preparing your reply…") +
          "</p>",
      );
      const current = revision;
      try {
        const reply = await peer.accept(text);
        if (current === revision && !finished && !host) show(reply, false);
      } catch (e) {
        if (current === revision && !finished) fail(e.message);
      }
    }
    $("submitCode").onclick = () => submit(input.value);
    if (host) $("showInvite").onclick = () => show(invitation, true);
    $("imageCode").onclick = () => $("qrFile").click();
    $("qrFile").onchange = async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      e.target.value = "";
      stop();
      const current = revision;
      try {
        const image = await createImageBitmap(file);
        const code = readCode(image, image.width, image.height);
        image.close();
        if (current === revision) submit(code || "");
      } catch {
        status.textContent =
          "Could not read the image. Paste the text instead.";
      }
    };
    scan.onclick = async () => {
      if (!video.hidden) return stop();
      const current = ++revision;
      video.hidden = false;
      scan.textContent = "Stop Camera";
      status.textContent = "Point the camera at the full QR code.";
      try {
        const media = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: "environment" },
            width: { ideal: 1280 },
          },
          audio: false,
        });
        if (current !== revision) {
          media.getTracks().forEach((t) => t.stop());
          return;
        }
        stream = media;
        video.srcObject = stream;
        await video.play();
        function poll() {
          if (current !== revision) return;
          const code =
            video.readyState >= 2 &&
            readCode(video, video.videoWidth, video.videoHeight);
          if (code) return submit(code);
          tick = setTimeout(poll, 200);
        }
        poll();
      } catch {
        if (current === revision) {
          stop();
          status.textContent =
            "Camera unavailable. Open a QR image or paste the text instead.";
        }
      }
    };
  }
  choose();
}
