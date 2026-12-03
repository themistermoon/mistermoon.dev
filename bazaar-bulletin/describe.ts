import { EFFECTS } from "./effects";
import { TIERS, type Ability, type Effect, type Item, type Scalable, type Tier } from "./types";

// Reads a Scalable value at a given tier.
export const valueAt = (v: Scalable, tier: Tier): number =>
  typeof v === "number" ? v : v[TIERS.indexOf(tier)];

const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

// The value an effect has on its badge, and the text of one effect, e.g. "Burn the enemy for 6".
export const effectAmount = (e: Effect, tier: Tier) => valueAt(e.amount, tier);

export function describeEffect(e: Effect, tier: Tier): string {
  const info = EFFECTS[e.kind];
  return info.text({
    amount: valueAt(e.amount, tier),
    count:  e.count === undefined ? 1 : valueAt(e.count, tier),
    target: e.target ?? info.target,
  });
}

export const cooldownOf = (item: Item) =>
  item.cooldown === undefined ? null : valueAt(item.cooldown, item.tier);

function describeTrigger(item: Item, ability: Ability): string {
  if (ability.trigger === "fightStart") return "At the start of each fight";
  const cd = cooldownOf(item);
  return cd === null ? "When used" : `Every ${cd}s`;
}

// e.g. "Every 4s: Deal 4 damage, poison the enemy for 2"
export function describeAbility(item: Item, ability: Ability): string {
  const effects = ability.effects.map((e) => describeEffect(e, item.tier));
  return `${describeTrigger(item, ability)}: ${effects.map((t, i) => (i === 0 ? t : lowerFirst(t))).join(", ")}`;
}

// The extra stats on an item, e.g. ["Cooldown 4s", "Crit chance 10%"].
export function describeStats(item: Item): string[] {
  const out: string[] = [];
  const cd = cooldownOf(item);
  if (cd !== null) out.push(`Cooldown ${cd}s`);
  if (item.ammo !== undefined) out.push(`Ammo ${item.ammo}`);
  if (item.multicast !== undefined) out.push(`Multicast ${item.multicast}`);
  if (item.crit !== undefined) out.push(`Crit chance ${valueAt(item.crit, item.tier)}%`);
  return out;
}