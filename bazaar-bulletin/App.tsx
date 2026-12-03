import { useRef, useState, type DragEvent, type MouseEvent } from "react";
import { BOARD_SLOTS, canPlace, clampStart, slotsOf, type PlacedItem } from "./board";
import { describeAbility, describeStats } from "./describe";
import ItemCard from "./ItemCard";
import { ITEMS } from "./items";
import type { Item } from "./types";

// What is being dragged: a fresh copy from the shelf, or an item already on the board.
type Drag = { kind: "new"; item: Item } | { kind: "move"; uid: number };

export default function App() {
  const [board, setBoard] = useState<PlacedItem[]>([]);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [hover, setHover] = useState<{ start: number; ok: boolean } | null>(null);
  const [tip, setTip] = useState<{ item: Item; rect: DOMRect } | null>(null);
  const nextUid = useRef(1);
  const grab = useRef(0); // which slot of the item the mouse is holding
  const boardEl = useRef<HTMLDivElement>(null);

  const dragged = drag === null ? null : drag.kind === "new" ? drag.item : board.find((p) => p.uid === drag.uid)?.item ?? null;
  const movingUid = drag?.kind === "move" ? drag.uid : undefined;

  // Which slot (0 to 9) is under the mouse.
  const slotAt = (e: DragEvent) => {
    const r = boardEl.current!.getBoundingClientRect();
    return Math.floor(((e.clientX - r.left) / r.width) * BOARD_SLOTS);
  };

  // Where the dragged item would land if dropped now, and whether it fits there.
  const target = (item: Item, e: DragEvent) => {
    const start = clampStart(item, slotAt(e) - grab.current);
    return { start, ok: canPlace(board, item, start, movingUid) };
  };

  const startDrag = (e: DragEvent<HTMLElement>, item: Item, next: Drag) => {
    const r = e.currentTarget.getBoundingClientRect();
    const n = slotsOf(item);
    grab.current = Math.max(0, Math.min(n - 1, Math.floor(((e.clientX - r.left) / r.width) * n)));
    e.dataTransfer.effectAllowed = next.kind === "move" ? "move" : "copy";
    e.dataTransfer.setData("text/plain", item.id); // Firefox needs data set to start a drag
    setTip(null);
    setDrag(next);
  };

  const endDrag = () => { setDrag(null); setHover(null); };

  const showTip = (e: MouseEvent<HTMLElement>, item: Item) =>
    setTip({ item, rect: e.currentTarget.getBoundingClientRect() });

  // Over the board: valid spots accept the drop. Anywhere else, an item that is being moved
  // can be dropped to remove it (see the handlers on <main>).
  const onBoardDragOver = (e: DragEvent) => {
    if (!dragged) return;
    e.stopPropagation();
    const t = target(dragged, e);
    setHover(t);
    if (t.ok) {
      e.preventDefault();
      e.dataTransfer.dropEffect = drag?.kind === "move" ? "move" : "copy";
    }
  };

  const onBoardDrop = (e: DragEvent) => {
    if (!dragged || !drag) return;
    e.preventDefault();
    e.stopPropagation();
    const t = target(dragged, e);
    if (t.ok) {
      if (drag.kind === "new") setBoard((b) => [...b, { uid: nextUid.current++, item: drag.item, start: t.start }]);
      else setBoard((b) => b.map((p) => (p.uid === drag.uid ? { ...p, start: t.start } : p)));
    }
    endDrag();
  };

  const onPageDragOver = (e: DragEvent) => {
    if (drag?.kind !== "move") return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    setHover(null);
  };

  const onPageDrop = (e: DragEvent) => {
    if (drag?.kind !== "move") return;
    e.preventDefault();
    const uid = drag.uid;
    setBoard((b) => b.filter((p) => p.uid !== uid)); // dropped off the board: remove it
    endDrag();
  };

  return (
    <main onDragOver={onPageDragOver} onDrop={onPageDrop}>
      <section className="panel board-panel">
        <div className="panel-head">
          <span>Board</span>
          <button type="button" onClick={() => setBoard([])} disabled={board.length === 0}>Clear</button>
        </div>
        <div className="board-frame">
          <div
            className="board"
            ref={boardEl}
            aria-label="Board"
            onDragOver={onBoardDragOver}
            onDrop={onBoardDrop}
            onDragLeave={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHover(null);
            }}
          >
            {Array.from({ length: BOARD_SLOTS }, (_, i) => (
              <div className="slot" key={i} style={{ gridColumn: i + 1 }} />
            ))}
            {board.map((p) => (
              <ItemCard
                key={p.uid}
                item={p.item}
                draggable
                className={movingUid === p.uid ? "lifting" : ""}
                style={{ gridColumn: `${p.start + 1} / span ${slotsOf(p.item)}` }}
                onDragStart={(e) => startDrag(e, p.item, { kind: "move", uid: p.uid })}
                onDragEnd={endDrag}
                onMouseEnter={(e) => showTip(e, p.item)}
                onMouseLeave={() => setTip(null)}
              />
            ))}
            {dragged && hover && (
              <div
                className={`preview ${hover.ok ? "ok" : "bad"}`}
                style={{ gridColumn: `${hover.start + 1} / span ${slotsOf(dragged)}` }}
              />
            )}
          </div>
        </div>
      </section>

      <section className="panel shelf-panel">
        <div className="panel-head">
          <span>Items</span>
          <span className="hint">Drag items onto the board. Drag them off to remove them.</span>
        </div>
        <div className="shelf">
          {ITEMS.map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              draggable
              style={{ width: `calc(var(--slot) * ${slotsOf(item)} - 4px)` }}
              onDragStart={(e) => startDrag(e, item, { kind: "new", item })}
              onDragEnd={endDrag}
              onMouseEnter={(e) => showTip(e, item)}
              onMouseLeave={() => setTip(null)}
            />
          ))}
        </div>
      </section>

      {tip && !drag && (
        <aside
          className="tip"
          style={{
            left: tip.rect.left + tip.rect.width / 2,
            // Show above items in the lower half of the window, below items in the upper half.
            ...(tip.rect.top > window.innerHeight / 2
              ? { top: tip.rect.top - 8, transform: "translate(-50%, -100%)" }
              : { top: tip.rect.bottom + 8, transform: "translateX(-50%)" }),
          }}
        >
          <div className={`tip-name tier-${tip.item.tier}`}>{tip.item.name}</div>
          <div className="tip-meta">{tip.item.tier} · {tip.item.size} · {tip.item.tags.join(", ")}</div>
          {describeStats(tip.item).map((s) => <div className="tip-stat" key={s}>{s}</div>)}
          {tip.item.abilities.map((a, i) => <p key={i}>{describeAbility(tip.item, a)}</p>)}
        </aside>
      )}
    </main>
  );
}