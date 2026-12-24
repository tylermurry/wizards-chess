import { loadReviewBoard as loadBoard } from "./cinematic-roster.js";
import { exchangeStudies as representatives } from "./defender-review.js";
import { exchangeStudies as remaining } from "./remaining-review.js";
import { fights } from "../duels.js";

export const capturePairs = { ...representatives, ...remaining };
for (const pair of Object.keys(fights)) {
  if (pair[1] !== "p" && typeof capturePairs[pair] !== "function")
    throw Error("Missing capture " + pair);
}
export async function loadReviewBoard() {
  const board = await loadBoard();
  board.exchanges = capturePairs;
  return board;
}
