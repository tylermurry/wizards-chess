// Exchange only data-channel parameters. Never pass pasted SDP to WebRTC.
function check(ok) {
  if (!ok) throw Error("Invalid LAN invitation or reply.");
}
function localHost(host) {
  if (/^[a-z0-9][a-z0-9-]{0,62}\.local$/i.test(host)) return true;
  if (/^(fc|fd|fe[89ab])[a-f0-9:]+$/i.test(host) && host.includes(":")) {
    try {
      const ip = new URL("http://[" + host + "]/").hostname;
      return /^\[(?:f[cd][a-f0-9]{2}|fe[89ab][a-f0-9]):/i.test(ip);
    } catch {
      return false;
    }
  }
  const a = host.split(".").map(Number);
  if (
    a.length !== 4 ||
    a.join(".") !== host ||
    a.some((n) => !Number.isInteger(n) || n < 0 || n > 255)
  )
    return false;
  return (
    a[0] === 10 ||
    (a[0] === 172 && a[1] >= 16 && a[1] <= 31) ||
    (a[0] === 192 && a[1] === 168) ||
    (a[0] === 169 && a[1] === 254)
  );
}

export function encodeSignal({ type, sdp }, id) {
  const lines = sdp.split(/\r?\n/);
  const field = (name) =>
    lines.find((l) => l.startsWith("a=" + name + ":"))?.slice(name.length + 3);
  const candidates = [];
  for (const line of lines) {
    const c = line.split(" ");
    if (
      !line.startsWith("a=candidate:") ||
      c[1] !== "1" ||
      c[2].toLowerCase() !== "udp" ||
      c[7] !== "host" ||
      !localHost(c[4])
    )
      continue;
    candidates.push([c[4], Number(c[5]), Number(c[3])]);
  }
  if (!candidates.length)
    throw Error(
      "No local network address found. Check Wi-Fi and browser permissions.",
    );
  const data = [
    id,
    field("mid"),
    field("ice-ufrag"),
    field("ice-pwd"),
    field("fingerprint")
      ?.replace(/^sha-256 /i, "")
      .replaceAll(":", ""),
    field("setup"),
    Number(field("sctp-port")),
    candidates.slice(0, 16),
  ];
  const code =
    (type === "offer" ? "WC1-I-" : "WC1-R-") + btoa(JSON.stringify(data));
  decodeSignal(code, type, id);
  return code;
}

export function decodeSignal(text, type, expectedId) {
  check(typeof text === "string" && text.length < 8192);
  const code = text.replace(/\s/g, "");
  check(
    code.length < 4096 &&
      code.startsWith(type === "offer" ? "WC1-I-" : "WC1-R-"),
  );
  const [id, mid, user, pwd, hash, setup, port, addresses] = JSON.parse(
    atob(code.slice(6)),
  );
  const valid = (s, pattern) => typeof s === "string" && pattern.test(s);
  check(valid(id, /^[a-f0-9]{24}$/) && (!expectedId || id === expectedId));
  check(
    valid(mid, /^[\w-]{1,32}$/) &&
      valid(user, /^[\w+/]{4,256}$/) &&
      valid(pwd, /^[\w+/]{22,256}$/),
  );
  check(
    valid(hash, /^[a-f0-9]{64}$/i) &&
      (type === "offer"
        ? setup === "actpass"
        : setup === "active" || setup === "passive"),
  );
  const isPort = (p) => Number.isInteger(p) && p > 0 && p <= 65535;
  check(
    isPort(port) &&
      Array.isArray(addresses) &&
      addresses.length > 0 &&
      addresses.length <= 16,
  );
  const lines = [
    "v=0",
    "o=- 1 2 IN IP4 127.0.0.1",
    "s=-",
    "t=0 0",
    "a=group:BUNDLE " + mid,
    "m=application 9 UDP/DTLS/SCTP webrtc-datachannel",
    "c=IN IP4 0.0.0.0",
    "a=mid:" + mid,
    "a=ice-ufrag:" + user,
    "a=ice-pwd:" + pwd,
    "a=fingerprint:sha-256 " + hash.match(/../g).join(":"),
    "a=setup:" + setup,
    "a=sctp-port:" + port,
  ];
  addresses.forEach(([host, p, priority], i) => {
    check(
      typeof host === "string" &&
        localHost(host) &&
        isPort(p) &&
        Number.isInteger(priority) &&
        priority > 0 &&
        priority <= 2147483647,
    );
    lines.push(`a=candidate:${i + 1} 1 udp ${priority} ${host} ${p} typ host`);
  });
  lines.push("a=end-of-candidates", "");
  return { id, description: { type, sdp: lines.join("\r\n") } };
}

export function connection(host, onOpen, onClose) {
  const pc = new RTCPeerConnection({ iceServers: [] });
  let id = Array.from(crypto.getRandomValues(new Uint8Array(12)), (x) =>
    x.toString(16).padStart(2, "0"),
  ).join("");
  let closed = false,
    timer,
    channel,
    opened = false;
  function close(reason) {
    if (closed) return;
    closed = true;
    clearTimeout(timer);
    channel?.close();
    pc.close();
    if (reason) onClose(reason);
  }
  const lost = () =>
    close(
      "Connection lost. Check that both devices are on the same network and pair again.",
    );
  pc.onconnectionstatechange = () => {
    if (pc.connectionState === "failed") lost();
    if (pc.connectionState === "disconnected") {
      clearTimeout(timer);
      timer = setTimeout(lost, 10000);
    } else if (pc.connectionState === "connected" && opened)
      clearTimeout(timer);
  };
  function bind(dc) {
    if (channel || dc.label !== "wizards-1") {
      dc.close();
      return;
    }
    channel = dc;
    dc.onclose = dc.onerror = lost;
    dc.onopen = () => {
      if (closed || opened) return;
      opened = true;
      clearTimeout(timer);
      onOpen({
        color: host ? "w" : "b",
        close,
        send(data) {
          if (dc.readyState !== "open") {
            lost();
            return false;
          }
          try {
            dc.send(JSON.stringify(data));
            return true;
          } catch {
            lost();
            return false;
          }
        },
        listen(fn) {
          dc.onmessage = ({ data }) => {
            if (closed) return;
            try {
              check(typeof data === "string" && data.length < 512);
              fn(JSON.parse(data));
            } catch {
              close(
                "The boards fell out of sync. Pair again to start a new match.",
              );
            }
          };
        },
      });
    };
    if (dc.readyState === "open") dc.onopen();
  }
  if (host) bind(pc.createDataChannel("wizards-1"));
  else pc.ondatachannel = (e) => bind(e.channel);
  async function local() {
    await pc.setLocalDescription(
      host ? await pc.createOffer() : await pc.createAnswer(),
    );
    if (pc.iceGatheringState !== "complete")
      await new Promise((resolve) => {
        const done = () => {
          clearTimeout(limit);
          pc.onicegatheringstatechange = null;
          resolve();
        };
        const limit = setTimeout(done, 5000);
        pc.onicegatheringstatechange = () => {
          if (pc.iceGatheringState === "complete") done();
        };
      });
    return encodeSignal(pc.localDescription, id);
  }
  return {
    close,
    local,
    async accept(signal) {
      const remote = decodeSignal(
        signal,
        host ? "answer" : "offer",
        host ? id : null,
      );
      id = remote.id;
      await pc.setRemoteDescription(remote.description);
      if (host && !opened) timer = setTimeout(lost, 20000);
      if (!host) return local();
    },
  };
}
