import * as T from "three";

const files = "abcdefgh";
export function mapCell(x, y, black) {
  const i = Math.floor((x - 32) / 56),
    j = Math.floor((y - 88) / 56);
  if (i < 0 || i > 7 || j < 0 || j > 7) return null;
  return files[black ? 7 - i : i] + (black ? j + 1 : 8 - j);
}

export function wrist() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 640;
  const c = canvas.getContext("2d"),
    texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.generateMipmaps = false;
  texture.minFilter = T.LinearFilter;
  const panel = new T.Mesh(
    new T.PlaneGeometry(0.26, 0.325),
    new T.MeshBasicMaterial({
      map: texture,
      toneMapped: false,
      transparent: true,
      depthTest: false,
    }),
  );
  panel.renderOrder = 900;
  const marker = new T.Mesh(
    new T.CircleGeometry(0.004, 16),
    new T.MeshBasicMaterial({
      color: 0x52faff,
      depthTest: false,
      transparent: true,
      toneMapped: false,
    }),
  );
  marker.renderOrder = 901;
  panel.add(marker);
  let last;
  function label(text, x, y, size, color) {
    c.fillStyle = color;
    c.font = "bold " + size + "px Georgia, serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(text, x, y);
  }
  function update(
    { game, status, selected },
    black,
    ground,
    eye,
    promotion,
    bad,
  ) {
    const sign = black ? -1 : 1;
    marker.visible = ground && Math.max(Math.abs(eye.x), Math.abs(eye.z)) <= 4;
    marker.position.set(
      eye.x * sign * 0.0284375,
      ((8 - eye.z * 56 * sign) * 0.26) / 512,
      0.001,
    );
    const key = [
      game.fen(),
      status,
      selected,
      black,
      ground,
      promotion,
      bad,
    ].join("/");
    if (last === key) return;
    last = key;
    c.fillStyle = "#100f16";
    c.fillRect(0, 0, 512, 640);
    c.strokeStyle = "#c49b58";
    c.lineWidth = 4;
    c.strokeRect(6, 6, 500, 628);
    label(
      promotion ? "Choose promotion" : bad ? "Illegal move" : status,
      256,
      48,
      29,
      bad ? "#ff7766" : "#ffe4b1",
    );
    for (let j = 0; j < 8; j++)
      for (let i = 0; i < 8; i++) {
        const x = 32 + i * 56,
          y = 88 + j * 56,
          sq = mapCell(x, y, black),
          p = game.get(sq);
        c.fillStyle =
          sq === bad
            ? "#dd4539"
            : sq === selected
              ? "#efac36"
              : (i + j) % 2
                ? "#715847"
                : "#c4ab83";
        c.fillRect(x, y, 56, 56);
        if (p) {
          c.fillStyle = p.color === "w" ? "#fff3da" : "#17161c";
          c.beginPath();
          c.arc(x + 28, y + 28, 23, 0, Math.PI * 2);
          c.fill();
          label(
            p.type.toUpperCase(),
            x + 28,
            y + 30,
            30,
            p.color === "w" ? "#241b15" : "#ffedc7",
          );
        }
      }
    const labels = promotion
      ? ["Queen", "Rook", "Bishop", "Knight"]
      : [ground ? "Overview" : "Enter Board", "Exit VR"];
    labels.forEach((l, i) => {
      const w = 480 / labels.length,
        x = 16 + i * w;
      c.fillStyle = "#463322";
      c.fillRect(x + 4, 552, w - 8, 68);
      label(l, x + w / 2, 587, promotion ? 25 : 29, "#ffe2a5");
    });
    texture.needsUpdate = true;
  }
  function target(uv, black, promotion) {
    const x = uv.x * 512,
      y = (1 - uv.y) * 640;
    if (y >= 552 && y <= 620 && x >= 16 && x < 496) {
      return promotion
        ? "qrbn"[Math.floor((x - 16) / 120)]
        : x < 256
          ? "toggle"
          : "exit";
    }
    return promotion ? null : mapCell(x, y, black);
  }
  return { panel, update, target };
}

// Anchor prompts in the chamber so head movements remain independent.
export function promptBoard() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 192;
  const c = canvas.getContext("2d"),
    map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  const sign = new T.Mesh(
    new T.PlaneGeometry(1.25, 0.234375),
    new T.MeshBasicMaterial({ map, toneMapped: false }),
  );
  let last;
  sign.write = (text, detail) => {
    sign.visible = !!text;
    if (!text || last === text + detail) return;
    last = text + detail;
    c.fillStyle = "#100f16";
    c.fillRect(0, 0, 1024, 192);
    c.lineWidth = 4;
    c.strokeStyle = "#ab884b";
    c.strokeRect(8, 8, 1008, 176);
    c.textAlign = "center";
    c.fillStyle = "#ffe2a5";
    c.font = "bold 50px Georgia";
    c.fillText(text, 512, 80);
    c.fillStyle = "#fff3da";
    c.font = "34px Georgia";
    c.fillText(detail, 512, 142);
    map.needsUpdate = true;
  };
  return sign;
}
