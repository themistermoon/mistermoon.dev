// Every item in the app lives here. These nine are placeholders: edit them freely.
//
// To add an item, copy one entry, change its id, and edit the fields. It appears on the shelf
// automatically. The fields are described in types.ts. A complete example:
//
//   {
//     id: "my-item", name: "My Item", size: "medium", tier: "silver", tags: ["Weapon"],
//     cooldown: [6, 5, 4, 3],                     // seconds at bronze, silver, gold, diamond
//     crit: 10, ammo: 3, multicast: 2,            // all optional
//     abilities: [
//       { trigger: "use", effects: [
//         { kind: "damage", amount: [10, 20, 40, 80] },
//         { kind: "slow", amount: 2, count: 1 },  // slow 1 enemy item for 2 seconds
//       ] },
//       { trigger: "fightStart", effects: [{ kind: "shield", amount: 10 }] },
//     ],
//     color: "#cfe3f5",
//   },
//
// A single number (amount: 5) is the same at every tier. Four numbers scale with tier.
// Effect kinds: damage, burn, poison, shield, heal, regen, slow, freeze, haste, charge.

import type { Item } from "./types";

export const ITEMS: Item[] = [
  // ---- Small (1 slot wide, 2 tall) ----
  {
    id: "training-dagger", name: "Training Dagger", size: "small", tier: "bronze", tags: ["Weapon"],
    cooldown: 3,
    abilities: [{ trigger: "use", effects: [{ kind: "damage", amount: [5, 10, 20, 40] }] }],
    color: "#7f98b8",
  },
  {
    id: "ember-vial", name: "Ember Vial", size: "small", tier: "silver", tags: ["Potion"],
    cooldown: 5,
    abilities: [{ trigger: "use", effects: [{ kind: "burn", amount: [3, 6, 9, 12] }] }],
    color: "#c9743a",
  },
  {
    id: "warding-charm", name: "Warding Charm", size: "small", tier: "bronze", tags: ["Apparel"],
    // No cooldown: it only does something once, at the start of each fight.
    abilities: [{ trigger: "fightStart", effects: [{ kind: "shield", amount: [10, 20, 40, 80] }] }],
    color: "#8c98b0",
  },

  // ---- Medium (2 slots wide, 2 tall) ----
  {
    id: "venom-blowgun", name: "Venom Blowgun", size: "medium", tier: "bronze", tags: ["Weapon"],
    cooldown: 4,
    abilities: [{ trigger: "use", effects: [
      { kind: "damage", amount: [4, 8, 16, 32] },
      { kind: "poison", amount: [2, 4, 6, 8] },
    ] }],
    color: "#5f9a48",
  },
  {
    id: "frost-lantern", name: "Frost Lantern", size: "medium", tier: "silver", tags: ["Tool"],
    cooldown: [6, 5, 4, 3],
    abilities: [{ trigger: "use", effects: [{ kind: "freeze", amount: [1, 2, 3, 4], count: 1 }] }],
    color: "#4fa8c8",
  },
  {
    id: "healing-spring", name: "Healing Spring", size: "medium", tier: "gold", tags: ["Property"],
    cooldown: 6,
    abilities: [
      { trigger: "use", effects: [{ kind: "heal", amount: [10, 20, 40, 80] }] },
      { trigger: "fightStart", effects: [{ kind: "regen", amount: [1, 2, 3, 4] }] },
    ],
    color: "#4fb58a",
  },

  // ---- Large (3 slots wide, 2 tall) ----
  {
    id: "siege-crossbow", name: "Siege Crossbow", size: "large", tier: "bronze", tags: ["Weapon"],
    cooldown: [10, 9, 8, 7], crit: 10,
    abilities: [{ trigger: "use", effects: [
      { kind: "damage", amount: [40, 80, 160, 320] },
      { kind: "slow", amount: 2, count: [1, 1, 2, 2] },
    ] }],
    color: "#a07a50",
  },
  {
    id: "phoenix-brazier", name: "Phoenix Brazier", size: "large", tier: "gold", tags: ["Tool"],
    cooldown: 7,
    abilities: [{ trigger: "use", effects: [
      { kind: "burn", amount: [8, 12, 16, 20] },
      { kind: "haste", amount: [2, 3, 4, 5], count: 2 },
    ] }],
    color: "#d9663a",
  },
  {
    id: "tower-shield", name: "Tower Shield", size: "large", tier: "silver", tags: ["Apparel"],
    cooldown: 6,
    abilities: [{ trigger: "use", effects: [
      { kind: "shield", amount: [30, 60, 120, 240] },
      { kind: "charge", amount: [1, 2, 3, 4], count: 1 },
    ] }],
    color: "#7c8aa6",
  },
];