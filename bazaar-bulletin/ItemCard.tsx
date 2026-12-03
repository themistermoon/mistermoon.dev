import type { HTMLAttributes } from "react";
import { EFFECTS } from "./effects";
import { cooldownOf, describeEffect, effectAmount } from "./describe";
import type { Item } from "./types";

type Props = { item: Item } & HTMLAttributes<HTMLDivElement>;

// One item card: name, art, cooldown, and a badge for every effect. The same card is used on
// the shelf and on the board; its width comes from the parent.
export default function ItemCard({ item, className = "", ...rest }: Props) {
    
  const cooldown = cooldownOf(item);
  return (
    <div className={`card tier-${item.tier} ${className}`} {...rest}>
      <div className="name">{item.name}</div>
      <div className="art" style={{ background: `radial-gradient(circle at 50% 40%, ${item.color}, #17122c 85%)` }}>
        <span className="initial">{item.name.charAt(0)}</span>
        {cooldown !== null && <span className="cd">{cooldown}s</span>}
      </div>
      <div className="chips">
        {item.abilities.flatMap((a) => a.effects).map((e, i) => (
          <span className="chip" key={i} style={{ background: EFFECTS[e.kind].color }} title={describeEffect(e, item.tier)}>
            {effectAmount(e, item.tier)}{EFFECTS[e.kind].unit}
          </span>
        ))}
      </div>
    </div>
  );
}