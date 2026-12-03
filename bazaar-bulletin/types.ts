// The shape of an item. You normally only edit items.ts; this file is the reference for what
// fields exist. It mirrors how items work in The Bazaar: a size, a tier, tags, a cooldown, and
// abilities that apply effects (damage, burn, poison, shield, heal, regen, slow, freeze...).

export const TIERS = ["bronze", "silver", "gold", "diamond"] as const;
export type Tier = (typeof TIERS)[number];

// A number that can scale with tier. Either one value used at every tier, or four values
// in tier order: [bronze, silver, gold, diamond]. The game shows these as "5 » 10 » 20 » 40".
export type Scalable = number | [number, number, number, number];

// Items take up 1, 2 or 3 of the board's slots and are always 2 slots tall.
export type Size = "small" | "medium" | "large";
export const SLOTS: Record<Size, number> = { small: 1, medium: 2, large: 3 };

// Add more tags freely.
export type Tag = "Weapon" | "Tool" | "Potion" | "Food" | "Apparel" | "Property";

// When an ability happens.
//   "use"        every time the item's cooldown finishes (or when it is otherwise used)
//   "fightStart" once, at the start of each fight
// To add a trigger, add it here and handle it in describeTrigger() in describe.ts.
export type Trigger = "use" | "fightStart";

// What an effect is applied to.
//   "enemy"      the opposing player        "player"      you
//   "enemyItems" items on the enemy's board "self"        this item
//   "adjacent"   items next to this one     "all"         all of your items
export type Target = "enemy" | "player" | "enemyItems" | "self" | "adjacent" | "all";

// To add an effect kind, add it here AND to EFFECTS in effects.ts (TypeScript will remind you).
export type EffectKind =
  | "damage" | "burn" | "poison"      // hurt the enemy
  | "shield" | "heal" | "regen"       // help you
  | "slow" | "freeze"                 // stop enemy items
  | "haste" | "charge";               // speed up your items

export interface Effect {
  kind:    EffectKind;
  amount:  Scalable;    // damage / shield / heal... points, or seconds for slow, freeze, haste, charge
  target?: Target;      // defaults to the usual target for this kind (see EFFECTS)
  count?:  Scalable;    // how many items it affects, for kinds that act on items. Default 1
}

export interface Ability {
  trigger: Trigger;
  effects: Effect[];    // everything that happens when the trigger fires
}

export interface Item {
  id:         string;       // unique
  name:       string;
  size:       Size;
  tier:       Tier;         // the tier this item is shown at; Scalable values are read at this tier
  tags:       Tag[];
  cooldown?:  Scalable;     // seconds between uses. Leave out for items that have no cooldown
  ammo?:      number;       // optional extras, shown in the description
  multicast?: number;
  crit?:      Scalable;     // crit chance in %
  abilities:  Ability[];
  color:      string;       // placeholder for item art
}