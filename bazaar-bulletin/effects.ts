import type { EffectKind, Target } from "./types";

// One entry per effect kind: how it looks and how it reads. Add a new kind here and in the
// EffectKind type in types.ts, and every item can use it.
export interface EffectInfo {
  color:  string;                 // colour of its badge on the item card
  unit:   "" | "s";               // "s" when the amount is seconds
  target: Target;                 // who it normally affects
  text:   (v: { amount: number; count: number; target: Target }) => string;
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

// "2 enemy items", "1 adjacent item", "this item", "all your items"
function items(count: number, target: Target) {
  switch (target) {
    case "enemyItems": return plural(count, "enemy item");
    case "adjacent":   return plural(count, "adjacent item");
    case "self":       return "this item";
    case "all":        return "all your items";
    default:           return plural(count, "item");
  }
}

export const EFFECTS: Record<EffectKind, EffectInfo> = {
  damage: { color: "#e0453a", unit: "",  target: "enemy",      text: ({ amount }) => `Deal ${amount} damage` },
  burn:   { color: "#f08a24", unit: "",  target: "enemy",      text: ({ amount }) => `Burn the enemy for ${amount}` },
  poison: { color: "#5fb83a", unit: "",  target: "enemy",      text: ({ amount }) => `Poison the enemy for ${amount}` },
  shield: { color: "#8c98b0", unit: "",  target: "player",     text: ({ amount }) => `Gain ${amount} shield` },
  heal:   { color: "#e8649a", unit: "",  target: "player",     text: ({ amount }) => `Heal ${amount}` },
  regen:  { color: "#3fbf8f", unit: "",  target: "player",     text: ({ amount }) => `Gain ${amount} regeneration` },
  slow:   { color: "#8b6fe0", unit: "s", target: "enemyItems", text: ({ amount, count, target }) => `Slow ${items(count, target)} for ${amount}s` },
  freeze: { color: "#4fc3f0", unit: "s", target: "enemyItems", text: ({ amount, count, target }) => `Freeze ${items(count, target)} for ${amount}s` },
  haste:  { color: "#e6b422", unit: "s", target: "adjacent",   text: ({ amount, count, target }) => `Haste ${items(count, target)} for ${amount}s` },
  charge: { color: "#3f7fe0", unit: "s", target: "adjacent",   text: ({ amount, count, target }) => `Charge ${items(count, target)} for ${amount}s` },
};