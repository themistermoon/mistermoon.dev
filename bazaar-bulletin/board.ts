import { SLOTS, type Item } from "./types";

// The board has 10 slots in a row. Items are 2 slots tall, so only their width matters here.
export const BOARD_SLOTS = 10;

// An item sitting on the board. `start` is the index of its leftmost slot (0 to 9).
// Every placement is its own copy: `uid` tells copies of the same item apart.
export interface PlacedItem {
  uid:   number;
  item:  Item;
  start: number;
}

export const slotsOf = (item: Item) => SLOTS[item.size];

// Keeps an item inside the board, so a large item dropped near the right-hand edge
// snaps back to the last slots that fit it.
export const clampStart = (item: Item, start: number) =>
  Math.max(0, Math.min(start, BOARD_SLOTS - slotsOf(item)));

// True when `item` fits at `start` without leaving the board or overlapping another item.
// `ignoreUid` is the item being moved, which doesn't block itself.
export function canPlace(board: PlacedItem[], item: Item, start: number, ignoreUid?: number) {
  const end = start + slotsOf(item);
  if (start < 0 || end > BOARD_SLOTS) return false;
  return board.every((p) => p.uid === ignoreUid || end <= p.start || p.start + slotsOf(p.item) <= start);
}