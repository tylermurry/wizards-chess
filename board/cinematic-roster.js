import { loadReviewBoard as loadBoard } from "./roster.js";
import { loadCaptures } from "./captures.js";
export function loadReviewBoard() {
  return loadBoard(loadCaptures);
}
