import { useEffect, useRef, useState } from "react";
import { ABOUT, APPLICATIONS, PAPERS, PROJECTS, type Paper } from "./data";
import Socials from "./socials";

const TITLE = "mistermoon.dev";

// Typing speed. The title is typed slowly for effect. The page body is typed fast enough
// that any page is fully readable in roughly BODY_TARGET_MS, however long its text is.
const TITLE_CPS      = 30;    // characters per second
const BODY_TARGET_MS = 1400;
const BODY_MIN_CPS   = 150;
const BODY_DELAY_MS  = 150;   // pause between the title finishing and the page starting

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const route = () => window.location.hash.replace(/^#\/?/, "");
const goHome = () => { window.location.hash = "/"; };

/* ---------- Page content, described as data ---------- */

// A Seg is one piece of text that gets typed. `start` is the index of its first character
// within the whole page, so the typewriter only needs a single running counter.
interface Seg { text: string; start: number }
interface Row { href: string; external?: boolean; label: Seg; desc: Seg }
type Block =
  | { kind: "h2" | "h3" | "p"; seg: Seg }
  | { kind: "list"; rows: Row[] };

// Turns the current route into a list of blocks, with every piece of text numbered in
// reading order. `back` is the label of the back button (project pages only).
function buildPage(id: string) {
  let pos = 0;
  const seg = (text: string): Seg => {
    const s = { text, start: pos };
    pos += text.length;
    return s;
  };
  const paperRows = (papers: Paper[]): Row[] =>
    papers.map((p) => ({ href: p.file, external: true, label: seg(`${p.title} ↗`), desc: seg(p.description) }));

  const blocks: Block[] = [];
  const project = PROJECTS.find((p) => p.id === id);

  if (project) {
    blocks.push({ kind: "h2", seg: seg(project.title) });
    project.body.forEach((t) => blocks.push({ kind: "p", seg: seg(t) }));
    const papers = PAPERS.filter((p) => p.project === project.id);
    if (papers.length) {
      blocks.push({ kind: "h3", seg: seg("papers") });
      blocks.push({ kind: "list", rows: paperRows(papers) });
    }
    const back = seg("← back");
    return { blocks, back, total: pos };
  }

  blocks.push({ kind: "h2", seg: seg("about") });
  blocks.push({ kind: "p", seg: seg(ABOUT.trim()) });
  blocks.push({ kind: "h2", seg: seg("projects") });
  blocks.push({
    kind: "list",
    rows: PROJECTS.map((p) => ({ href: `#/${p.id}`, label: seg(p.title), desc: seg(p.description) })),
  });
  blocks.push({ kind: "h2", seg: seg("papers") });
  blocks.push({ kind: "list", rows: paperRows(PAPERS) });
  blocks.push({ kind: "h2", seg: seg("applications") });
  blocks.push({
    kind: "list",
    rows: APPLICATIONS.map((a) => ({ href: a.path, label: seg(a.title), desc: seg(a.description) })),
  });
  return { blocks, back: null, total: pos };
}

/* ---------- Typewriter ---------- */

// Returns how many characters (out of `total`) have been typed so far.
function useTypewriter(total: number, cps: number, run = true, delayMs = 0) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run || reduced) return;
    let raf = 0;
    let t0 = 0;
    const frame = (now: number) => {
      if (!t0) t0 = now;
      const elapsed = Math.max(0, now - t0 - delayMs);
      const next = Math.min(total, Math.floor((elapsed / 1000) * cps));
      setN(next);
      if (next < total) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [total, cps, run, delayMs]);
  return reduced ? total : n;
}

// Shows the typed part of a Seg, plus a cursor while it is the one being typed.
// The untyped remainder is rendered invisibly so the layout never shifts or re-wraps.
// The full text is also included for screen readers.
function Typed({ seg, n, live }: { seg: Seg; n: number; live: boolean }) {
  const shown  = Math.max(0, Math.min(seg.text.length, n - seg.start));
  const typing = live && n >= seg.start && n < seg.start + seg.text.length;
  return (
    <>
      <span className="sr">{seg.text}</span>
      <span aria-hidden>
        {seg.text.slice(0, shown)}
        {typing && <span className="cursor" />}
        <span className="ghost">{seg.text.slice(shown)}</span>
      </span>
    </>
  );
}

/* ---------- Components ---------- */

function Page({ id, live }: { id: string; live: boolean }) {
  const { blocks, back, total } = buildPage(id);
  const n = useTypewriter(total, Math.max(BODY_MIN_CPS, total / (BODY_TARGET_MS / 1000)), live, BODY_DELAY_MS);
  const started = (s: Seg) => live && n >= s.start;

  return (
    <>
      {blocks.map((b, i) => {
        if (b.kind === "list") {
          return (
            <div className="list" key={i}>
              {b.rows.map((r) => (
                <div className="item" key={r.href}>
                  <a
                    href={r.href}
                    className={started(r.label) ? undefined : "pending"}
                    {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    <Typed seg={r.label} n={n} live={live} />
                  </a>
                  <span className="dim"><Typed seg={r.desc} n={n} live={live} /></span>
                </div>
              ))}
            </div>
          );
        }
        const Tag = b.kind;
        return (
          <Tag className={b.kind === "p" ? "out" : started(b.seg) ? undefined : "pending"} key={i}>
            <Typed seg={b.seg} n={n} live={live} />
          </Tag>
        );
      })}

      {back && (
        <button type="button" className={`back${started(back) ? "" : " pending"}`} onClick={goHome}>
          <Typed seg={back} n={n} live={live} />
        </button>
      )}
    </>
  );
}

export default function App() {
  const [hash, setHash] = useState(route());
  const term = useRef<HTMLDivElement>(null);

  const titleN   = useTypewriter(TITLE.length, TITLE_CPS);
  const titleSeg = { text: TITLE, start: 0 };
  const titleDone = titleN >= TITLE.length;

  useEffect(() => {
    const onHash = () => { setHash(route()); term.current?.scrollTo(0, 0); };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return (
    <main className="screen">
      <div className="glow" aria-hidden />
      <div className="term" ref={term}>
        <h1>
          <a href="#/"><Typed seg={titleSeg} n={titleN} live /></a>
        </h1>
        {/* key makes the page start typing from scratch each time the route changes */}
        <Page key={hash} id={hash} live={titleDone} />
      </div>
      <Socials />
      <div className="crt" aria-hidden />
    </main>
  );
}
