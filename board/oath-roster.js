import { warmCuts } from "./oath-cache.js";
import { loadReviewBoard as complete } from "./complete-roster.js";
import { lastOath } from "./last-oath.js";
export { capturePairs } from "./complete-roster.js";
export const oathReview = true;
export async function loadReviewBoard() {
  const board = await complete();
  warmCuts(board);
  board.finale = (args) => lastOath(board.capture.kingModel, args);
  return board;
}
