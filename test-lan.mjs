import assert from "node:assert/strict";
import { encodeSignal, decodeSignal } from "./lan.js";

const id = "10".repeat(12);
const data = [
  "a=ice-ufrag:abcd",
  "a=ice-pwd:" + "a".repeat(24),
  "a=mid:0",
  "a=sctp-port:5000",
  "a=fingerprint:sha-256 " + Array(32).fill("AB").join(":"),
];
const candidate = (ip, kind = "host") =>
  "a=candidate:2 1 udp 2113937151 " + ip + " 55000 typ " + kind;
function signal(type, ...addresses) {
  return encodeSignal(
    {
      type,
      sdp: [
        ...data,
        type === "offer" ? "a=setup:actpass" : "a=setup:active",
        ...addresses,
      ].join("\r\n"),
    },
    id,
  );
}
for (const type of ["offer", "answer"]) {
  for (const ip of [
    "test-123.local",
    "10.10.2.42",
    "172.16.0.1",
    "192.168.1.8",
    "169.254.3.4",
    "fd00::1",
    "fe80::2",
  ]) {
    const code = signal(
      type,
      candidate(ip),
      candidate("203.0.113.1"),
      candidate("10.1.2.3", "relay"),
    );
    const parsed = decodeSignal("  " + code + "\n", type, id);
    assert.equal(parsed.id, id);
    assert.equal(parsed.description.type, type);
    assert(parsed.description.sdp.includes(" " + ip + " "));
    assert.equal(parsed.description.sdp.match(/a=candidate:/g).length, 1);
    assert.throws(() => decodeSignal(code, type, "00".repeat(12)));
    assert.throws(() =>
      decodeSignal(code, type === "offer" ? "answer" : "offer"),
    );
  }
}
for (const ip of [
  "example.com",
  "8.8.8.8",
  "172.32.1.1",
  "2001:db8::1",
  "localhost",
  "127.0.0.1",
  "172.16.0.256",
  "010.1.1.1",
  "evil.local.example.org",
]) {
  assert.throws(() => signal("offer", candidate(ip)));
}
const code = signal("offer", candidate("10.0.0.1"));
const dataFromQR = JSON.parse(atob(code.slice(6)));
for (const inject of [
  (a) => (a[7][0][0] = "8.8.8.8"),
  (a) => (a[7][0][1] = 70000),
  (a) => (a[2] += "\r\na=sendrecv"),
  (a) => (a[7] = []),
  (a) => (a[4] = "invalid"),
]) {
  const changed = structuredClone(dataFromQR);
  inject(changed);
  assert.throws(() =>
    decodeSignal("WC1-I-" + btoa(JSON.stringify(changed)), "offer"),
  );
}
console.log(
  "LAN invitations, replies, address restrictions and malformed input checks passed",
);
