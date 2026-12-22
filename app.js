import { prepare } from "./army.js";
import { Chess } from "chess.js";
import { stage } from "./stage.js";
import { sound, mix, unlock, preload, checkCue } from "./audio.js";
import { fights } from "./duels.js";
const $ = (s) => document.getElementById(s),
  panel = $("panel"),
  home = $("home"),
  hud = $("status"),
  opts = {
    quality: "Auto",
    letters: "Normal",
    effects: 77,
    music: 44,
    mute: false,
    color: "White",
    orientation: "Fixed",
    elo: 1500,
  };
try {
  Object.assign(opts, JSON.parse(localStorage.wizardsPrefs || "{}"));
} catch {}
let game,
  view,
  state = "home",
  computer = false,
  human = "w",
  selected,
  worker,
  timeout,
  typed = "",
  feedbackTimer;
const names = {
  r: "Rook",
  n: "Knight",
  b: "Bishop",
  q: "Queen",
  k: "King",
  p: "Pawn",
};
function save() {
  try {
    localStorage.wizardsPrefs = JSON.stringify(opts);
  } catch {}
  mix(opts);
  $("sound")
    .querySelector("use")
    .setAttribute("href", opts.mute ? "#silent" : "#volume");
  $("sound").ariaLabel = opts.mute ? "Enable sound" : "Mute sound";
}
save();
for (let i = 0; i < 60; i++)
  $("motes").insertAdjacentHTML(
    "beforeend",
    '<b style="left:' +
      Math.random() * 100 +
      "%;top:" +
      Math.random() * 127 +
      "%;animation-delay:-" +
      Math.random() * 15 +
      "s;animation-duration:" +
      (5 + Math.random() * 12) +
      's"></b>',
  );
document.addEventListener("pointerdown", () => unlock(opts));
document.addEventListener("keydown", () => unlock(opts));
$("sound").onclick = () => {
  opts.mute = !opts.mute;
  save();
};
if (!document.fullscreenEnabled) $("full").hidden = true;
$("full").onclick = () =>
  document.fullscreenElement
    ? document.exitFullscreen()
    : document.documentElement.requestFullscreen();
function msg(text, ms = 1450) {
  clearTimeout(feedbackTimer);
  $("feedback").textContent = text;
  feedbackTimer = setTimeout(() => ($("feedback").textContent = ""), ms);
}
function modal(title, html, actions, close = () => {}) {
  view?.vr?.leaveBoard();
  panel.innerHTML =
    (close ? '<button class=x aria-label="Close" id=exit>×</button>' : "") +
    "<h2>" +
    title +
    "</h2>" +
    html;
  if (close)
    $("exit").onclick = () => {
      panel.close();
      close();
    };
  panel.oncancel = (e) => {
    e.preventDefault();
    if (close) $("exit").click();
  };
  for (let [i, [title, fn]] of Object.entries(actions).entries()) {
    let b = document.createElement("button");
    b.className = "cta " + (i ? "" : "gold");
    b.textContent = title;
    b.onclick = () => {
      panel.close();
      fn();
    };
    panel.append(b);
  }
  if (!panel.open) panel.showModal();
}
function choices(prop, values) {
  return (
    "<div class=row>" +
    values
      .map(
        (v) =>
          '<button data-prop="' +
          prop +
          '" class="' +
          (opts[prop] === v ? "active" : "") +
          '">' +
          v +
          "</button>",
      )
      .join("") +
    "</div>"
  );
}
panel.addEventListener("click", (e) => {
  let b = e.target;
  if (!b.dataset.prop) return;
  opts[b.dataset.prop] = b.textContent;
  if (b.dataset.prop === "letters") view?.labels();
  for (let el of b.parentNode.children) el.classList.toggle("active", el === b);
  save();
});
function slider(label, key, min = 0, max = 100, step = 1) {
  return (
    "<label>" +
    label +
    " · <output>" +
    opts[key] +
    '</output><input type=range data-key="' +
    key +
    '" min=' +
    min +
    " max=" +
    max +
    " step=" +
    step +
    " value=" +
    opts[key] +
    "></label>"
  );
}
panel.oninput = (e) => {
  let el = e.target;
  opts[el.dataset.key] = +el.value;
  el.previousElementSibling.textContent = el.value;
  save();
};
$("settings").onclick = () => {
  if (locked() || state === "thinking") {
    msg("Available between moves");
    return;
  }
  let apply = () => view?.size();
  modal(
    "Settings",
    slider("Music", "music") +
      slider("Sound effects", "effects") +
      "<label>Graphics quality</label>" +
      choices("quality", ["Low", "Auto", "High"]) +
      "<label>Piece letters</label>" +
      choices("letters", ["Off", "Normal", "Large"]),
    { Done: apply },
    apply,
  );
};
$("help").onclick = () =>
  modal(
    "How to Play",
    "<p>White moves first. K king, Q queen, R rook, B bishop, N knight, P pawn. Change piece letters in Settings. Select a warrior, then its destination. Select it again to cancel. On a keyboard, type both squares, like e2e4.</p><p>Standard chess rules apply. Trap the opposing king to win. Captures play out as duels, and the attacker always wins.</p><p>Threefold repetition and the fifty-move rule trigger automatic draws here.</p><p>Choose Enter Board on desktop. Walk with WASD, look with the mouse and click to select at the center dot. Press Esc to return.</p><p>In VR, look down at the board. Point and pull the trigger to select. Squeeze the grip to change views. Raise your left controller to see the map, then aim at it with your right controller to move, promote or exit.</p>",
    { Understood: () => {} },
  );
function setup(cpu) {
  modal(
    cpu ? "Play Computer" : "Two Players",
    cpu
      ? "<label>Play as</label>" +
          choices("color", ["White", "Random", "Black"]) +
          slider("Stockfish · Approx. Elo", "elo", 1320, 3190, 10)
      : "<p>Share one device. Keep White at the bottom or rotate the board after each turn.</p>" +
          choices("orientation", ["Fixed", "Rotate"]),
    {
      "Begin Match": () => {
        computer = cpu;
        start();
      },
    },
  );
}
$("cpu").onclick = () => setup(true);
$("local").onclick = () => setup(false);
function locked() {
  return ["moving", "loading", "ending", "turning", "duel"].includes(state);
}
function stop() {
  clearTimeout(timeout);
  worker?.terminate();
  worker = null;
}
function title() {
  $("views").hidden = true;
  stop();
  $("world").hidden = true;
  state = "home";
  home.hidden = false;
  hud.hidden = $("menu").hidden = true;
  msg("");
}
$("menu").onclick = () => {
  if (locked()) return;
  let paused = state === "thinking";
  if (paused) stop();
  const restart = () => {
    if (paused) turn();
  };
  modal(
    "Game Menu",
    "",
    { Resume: restart, "Restart Match": start, "Main Menu": title },
    restart,
  );
};
function flip() {
  return computer
    ? human === "b"
    : opts.orientation === "Rotate" && game.turn() === "b";
}
let saved;
function checkpoint() {
  if (location.hash === "#gallery") return;
  saved = game.isGameOver()
    ? null
    : {
        moves: game.history(),
        human,
        computer,
        elo: opts.elo,
        orientation: opts.orientation,
      };
  try {
    if (saved) localStorage.wizardsMatch = JSON.stringify(saved);
    else localStorage.removeItem("wizardsMatch");
  } catch {}
  $("resume").hidden = !saved;
}
try {
  const data = JSON.parse(localStorage.wizardsMatch);
  if (
    data &&
    Array.isArray(data.moves) &&
    data.moves.length < 5000 &&
    ["w", "b"].includes(data.human) &&
    typeof data.computer === "boolean" &&
    Number.isInteger(data.elo) &&
    data.elo >= 1320 &&
    data.elo <= 3190 &&
    ["Fixed", "Rotate"].includes(data.orientation)
  ) {
    let test = new Chess();
    for (let move of data.moves) test.move(move);
    if (!test.isGameOver()) {
      saved = data;
      $("resume").hidden = false;
    }
  }
} catch {}
$("resume").onclick = () => start(saved);
const enterVR = $("enterVR");
$("enterBoard").onclick = () => {
  if (state !== "play" && state !== "thinking") return;
  typed = "";
  msg("");
  view.vr.enterBoard();
};
$("leaveBoard").onclick = () => view.vr.leaveBoard();
enterVR.onclick = async () => {
  if (state !== "play" && state !== "thinking") return;
  enterVR.disabled = $("enterBoard").disabled = true;
  try {
    await view.vr.enter();
  } catch (error) {
    console.warn(error);
    msg(
      "VR unavailable · Use a headset browser with floor tracking over HTTPS or localhost.",
      5000,
    );
  } finally {
    enterVR.disabled = $("enterBoard").disabled = false;
  }
};
function match() {
  return {
    game,
    selected,
    state,
    status: hud.textContent,
    flipped: flip(),
    commit,
  };
}
function start(snapshot) {
  stop();
  human =
    opts.color === "Random"
      ? Math.random() < 0.5
        ? "w"
        : "b"
      : opts.color[0].toLowerCase();
  game = new Chess();
  if (snapshot) {
    for (let move of snapshot.moves) game.move(move);
    human = snapshot.human;
    computer = snapshot.computer;
    opts.elo = snapshot.elo;
    opts.orientation = snapshot.orientation;
  }
  selected = null;
  typed = "";
  state = "loading";
  home.hidden = true;
  $("world").hidden = false;
  hud.hidden = $("menu").hidden = false;
  hud.textContent = "Preparing the chamber…";
  msg("");
  requestAnimationFrame(() =>
    requestAnimationFrame(async () => {
      try {
        await prepare(
          (n) => (hud.textContent = "Carving the armies · " + n + " / 7"),
        );
        await preload();
        view ??= stage($("world"), opts, click, match);
        view.sync(game.board(), flip());
      } catch (e) {
        console.error(e);
        title();
        if (e?.target?.src) {
          modal(
            "Artwork unavailable",
            "<p>The statue textures could not be loaded. Check your connection and retry.</p>",
            { Retry: () => start(snapshot), Back: () => {} },
          );
          return;
        }
        modal(
          "Graphics unavailable",
          "<p>The 3D chamber needs WebGL 2. Enable hardware acceleration or try another browser.</p>",
          { Back: () => {} },
        );
        return;
      }
      $("world").animate([{ opacity: 0.2 }, { opacity: 1 }], { duration: 600 });
      turn();
    }),
  );
}
function turn() {
  if (game.history().length) checkpoint();
  else if (saved) {
    saved = null;
    $("resume").hidden = true;
    try {
      localStorage.removeItem("wizardsMatch");
    } catch {}
  }
  const cpu = computer && game.turn() !== human,
    who = game.turn() === "w" ? "White" : "Black";
  $("views").hidden = false;
  state = cpu ? "thinking" : "play";
  hud.textContent =
    who +
    (cpu ? " is thinking…" : " to move") +
    (game.inCheck() ? " · Check" : "");
  if (cpu) think();
}
function think() {
  stop();
  let w;
  function fail() {
    if (w !== worker || state !== "thinking") return;
    stop();
    state = "failed";
    modal(
      "Engine unavailable",
      "<p>Stockfish could not finish its move. Your board is intact.</p>",
      { Retry: turn, "Main Menu": title },
      null,
    );
  }
  try {
    worker = w = new Worker("stockfish-17.1-lite-single-03e3232.js");
  } catch {
    w = null;
    fail();
    return;
  }
  timeout = setTimeout(fail, 25000);
  w.onerror = fail;
  w.onmessage = (e) => {
    if (w !== worker) return;
    let line = String(e.data);
    if (line.includes("uciok"))
      for (let cmd of [
        "setoption name UCI_LimitStrength value true",
        "setoption name UCI_Elo value " + opts.elo,
        "isready",
      ])
        w.postMessage(cmd);
    if (line.includes("readyok")) {
      w.postMessage("position fen " + game.fen());
      w.postMessage("go movetime 600");
    }
    if (line.startsWith("bestmove")) {
      let m = line.split(" ")[1];
      if (!game.moves({ verbose: true }).some((a) => a.lan === m))
        return fail();
      stop();
      commit(m.slice(0, 2), m.slice(2, 4), m[4]);
    }
  };
  w.postMessage("uci");
}
function click(sq) {
  if (state !== "play" || panel.open) return;
  typed = "";
  let p = game.get(sq);
  if (p?.color === game.turn()) {
    selected = selected === sq ? null : sq;
    view.select(selected);
    sound("select");
    msg(selected ? names[p.type] + " · " + sq : "");
    return;
  }
  if (!selected) return;
  let m = game
    .moves({ square: selected, verbose: true })
    .find((m) => m.to === sq);
  if (!m) {
    view.vr?.reject(sq);
    sound("error");
    msg("Illegal move");
    return;
  }
  if (m.promotion) {
    if (view.vr?.active) return view.vr.promote(sq);
    modal(
      "Promote pawn",
      "",
      Object.fromEntries(
        ["q", "r", "b", "n"].map((t) => [
          names[t],
          () => commit(selected, sq, t),
        ]),
      ),
    );
    return;
  }
  commit(selected, sq);
}
document.addEventListener("keydown", (e) => {
  if (
    view?.vr?.active ||
    view?.vr?.walking ||
    state !== "play" ||
    panel.open ||
    e.ctrlKey ||
    e.metaKey
  )
    return;
  if (e.key === "Escape") {
    typed = "";
    selected = null;
    view.select(null);
    msg("");
    return;
  }
  if (/^[a-h]$/i.test(e.key)) {
    typed = e.key.toLowerCase();
    msg(typed + "…");
  } else if (typed && /^[1-8]$/.test(e.key)) click(typed + e.key);
});
async function commit(from, to, promotion) {
  if (!["play", "thinking"].includes(state)) return;
  let m = game.move({ from, to, promotion });
  state = m.captured ? "duel" : "moving";
  selected = null;
  msg("");
  hud.textContent = m.san;
  document.body.classList.toggle("dueling", !!m.captured);
  await view.move(m);
  document.body.classList.remove("dueling");
  view.sync(
    game.board(),
    computer ? flip() : opts.orientation === "Rotate" && m.color === "b",
  );
  checkCue(game);
  if (game.isGameOver()) {
    checkpoint();
    panel.close();
    state = "ending";
    let mate = game.isCheckmate();
    if (mate) {
      hud.textContent = "Checkmate";
      await view.defeat(game.turn());
    }
    let result = mate
      ? (game.turn() === "b" ? "White" : "Black") + " wins"
      : "Draw";
    hud.textContent = result;
    $("views").hidden = true;
    state = "over";
    modal(
      result,
      "<p>" +
        (mate
          ? "Checkmate"
          : game.isStalemate()
            ? "Stalemate"
            : game.isThreefoldRepetition()
              ? "Threefold repetition"
              : game.isInsufficientMaterial()
                ? "Insufficient material"
                : "Fifty-move rule") +
        "</p>",
      { Rematch: start, "Main Menu": title },
      null,
    );
    return;
  }
  if (!computer && opts.orientation === "Rotate") {
    state = "turning";
    await view.flip();
  }
  turn();
}
if (
  ["localhost", "127.0.0.1"].includes(location.hostname) &&
  location.hash === "#gallery"
) {
  function gallery() {
    modal(
      "Duel gallery",
      '<div id=pairs style="display:grid;grid-template-columns:repeat(5,1fr);gap:12px">' +
        Object.keys(fights)
          .map((k) => "<button>" + k + "</button>")
          .join("") +
        "</div><label>Attacker</label>" +
        choices("color", ["White", "Black"]) +
        choices("arena", ["Center", "Corner", "Crowded"]),
      {},
      title,
    );
    $("pairs").onclick = async (e) => {
      let pair = e.target.textContent;
      if (!fights[pair]) return;
      panel.close();
      home.hidden = true;
      $("world").hidden = false;
      state = "duel";
      await Promise.all([prepare(), preload()]);
      view ??= stage($("world"), opts, click, match);
      let color = opts.color === "Black" ? "b" : "w",
        to = opts.arena === "Corner" ? "a8" : "e5",
        from = to === "a8" ? "b7" : "d4";
      let board =
        opts.arena === "Crowded"
          ? new Chess().board().flat().filter(Boolean)
          : [];
      board.push(
        { square: from, type: pair[0], color },
        { square: to, type: pair[1], color: color === "w" ? "b" : "w" },
      );
      view.sync(board, color === "b");
      await view.move({
        from,
        to,
        piece: pair[0],
        captured: pair[1],
        flags: "c",
      });
      gallery();
    };
  }
  gallery();
}
