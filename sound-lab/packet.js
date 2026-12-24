import { decodeSignal } from "../lan.js";

// The acoustic modem accepts at most 140 bytes. Keep the original ICE
// credentials and DTLS fingerprint intact. Never transmit arbitrary SDP.
const bytes = (hex) => hex.match(/../g).map((v) => parseInt(v, 16));
const hex = (data) =>
  Array.from(data, (x) => x.toString(16).padStart(2, "0")).join("");
const word = (n) => [n >> 8, n & 255];
const chars = (s) => [s.length, ...new TextEncoder().encode(s)];
const uuid =
  /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}\.local$/i;

export function pack(code) {
  const offer = code.startsWith("WC1-I-");
  decodeSignal(code, offer ? "offer" : "answer");
  const [id, mid, user, pwd, fp, setup, port, candidates] = JSON.parse(
    atob(code.slice(6)),
  );
  const out = [
    87,
    67,
    1,
    offer ? 0 : setup === "active" ? 1 : 2,
    ...bytes(id),
    ...bytes(fp),
    ...word(port),
    ...chars(mid),
    ...chars(user),
    ...chars(pwd),
  ];
  let count = 0;
  for (const [host, p] of candidates) {
    const address = uuid.test(host)
      ? [0, ...bytes(host.split(".")[0].replaceAll("-", ""))]
      : chars(host);
    if (out.length + 2 + address.length > 140) continue;
    out.push(...word(p), ...address);
    count++;
  }
  if (!count)
    throw Error(
      "This browser's network details are too long for one sound packet.",
    );
  return Uint8Array.from(out);
}
export function unpack(data, offer) {
  let pos = 0;
  function read(n) {
    if (pos + n > data.length) throw Error("Incomplete packet");
    pos += n;
    return data.subarray(pos - n, pos);
  }
  const byte = () => read(1)[0],
    number = () => byte() * 256 + byte(),
    text = () => new TextDecoder().decode(read(byte()));
  if (hex(read(3)) !== "574301") throw Error("Wrong format");
  const kind = byte();
  if (kind > 2 || offer !== (kind === 0)) throw Error("Wrong direction");
  const id = hex(read(12)),
    fp = hex(read(32)).toUpperCase(),
    port = number(),
    mid = text(),
    user = text(),
    pwd = text(),
    candidates = [];
  while (pos < data.length) {
    const p = number();
    let host;
    if (data[pos] === 0) {
      byte();
      host = [4, 2, 2, 2, 6].map((n) => hex(read(n))).join("-") + ".local";
    } else host = text();
    candidates.push([host, p, 2113937151 - candidates.length]);
  }
  const code =
    (offer ? "WC1-I-" : "WC1-R-") +
    btoa(
      JSON.stringify([
        id,
        mid,
        user,
        pwd,
        fp,
        ["actpass", "active", "passive"][kind],
        port,
        candidates,
      ]),
    );
  decodeSignal(code, offer ? "offer" : "answer");
  return code;
}
