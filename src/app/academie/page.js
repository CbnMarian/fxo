"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { MODULES, ALL_LESSONS, TOTAL_LESSONS } from "@/lib/curriculum";

const KEY = "fxo_academy_progress_v1";

function loadProgress() {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(window.localStorage.getItem(KEY) || "{}");
  } catch {
    return {};
  }
}

export default function Academie() {
  const [progress, setProgress] = useState({});
  const [activeId, setActiveId] = useState(ALL_LESSONS[0].id);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const lesson = useMemo(() => ALL_LESSONS.find((l) => l.id === activeId), [activeId]);
  const idx = useMemo(() => ALL_LESSONS.findIndex((l) => l.id === activeId), [activeId]);
  const doneCount = Object.values(progress).filter(Boolean).length;

  function markRead(id) {
    const next = { ...progress, [id]: true };
    setProgress(next);
    if (typeof window !== "undefined") window.localStorage.setItem(KEY, JSON.stringify(next));
  }

  function goNext() {
    markRead(activeId);
    const n = ALL_LESSONS[idx + 1];
    if (n) {
      setActiveId(n.id);
      if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <main className="min-h-screen max-w-6xl mx-auto px-4 py-8">
      {/* header */}
      <header className="flex items-center justify-between mb-6 border-b border-[color:var(--color-line)] pb-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Academie</h1>
          <p className="text-xs text-[color:var(--color-muted)]">de la începător la pro · cap-coadă · fără hype</p>
        </div>
        <Link href="/" className="text-sm text-[color:var(--color-accent)] hover:underline">
          ← înapoi la panou
        </Link>
      </header>

      {/* bara de progres */}
      <div className="mb-6">
        <div className="flex justify-between text-xs text-[color:var(--color-muted)] mb-1">
          <span>Progres</span>
          <span className="mono">{doneCount} / {TOTAL_LESSONS} lecții</span>
        </div>
        <div className="h-1.5 rounded-full bg-[color:var(--color-surface)] overflow-hidden">
          <div className="h-full bg-[color:var(--color-accent)] transition-all" style={{ width: `${(doneCount / TOTAL_LESSONS) * 100}%` }} />
        </div>
      </div>

      <div className="grid lg:grid-cols-[280px_1fr] gap-6">
        {/* sidebar module/lectii */}
        <aside className="space-y-5 lg:max-h-[calc(100vh-180px)] lg:overflow-y-auto lg:sticky lg:top-6 pr-1">
          {MODULES.map((m) => (
            <div key={m.id}>
              <h3 className="text-xs uppercase tracking-wide text-[color:var(--color-muted)] mb-2">{m.title}</h3>
              <ul className="space-y-1">
                {m.lessons.map((l) => {
                  const active = l.id === activeId;
                  const done = progress[l.id];
                  return (
                    <li key={l.id}>
                      <button
                        onClick={() => setActiveId(l.id)}
                        className={`w-full text-left text-sm px-2 py-1.5 rounded-md flex items-center gap-2 transition ${
                          active
                            ? "bg-[color:var(--color-accent)]/10 text-[color:var(--color-accent)]"
                            : "text-[color:var(--color-muted)] hover:text-[color:var(--color-text)]"
                        }`}
                      >
                        <span className={`shrink-0 w-4 h-4 rounded-full border text-[10px] flex items-center justify-center ${done ? "border-[color:var(--color-up)] text-[color:var(--color-up)]" : "border-[color:var(--color-line)]"}`}>
                          {done ? "✓" : ""}
                        </span>
                        <span>{l.title}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </aside>

        {/* continut lectie */}
        <article className="rounded-xl border border-[color:var(--color-line)] bg-[color:var(--color-surface)] p-6 lg:p-8">
          <div className="text-xs text-[color:var(--color-muted)] mb-1">{lesson.moduleTitle} · ~{lesson.minutes} min</div>
          <h2 className="text-xl lg:text-2xl font-semibold mb-5">{lesson.title}</h2>

          <div className="space-y-4 leading-relaxed">
            {lesson.blocks.map((b, i) => (
              <Block key={i} b={b} />
            ))}
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-[color:var(--color-line)] pt-4">
            {progress[activeId] ? (
              <span className="text-sm text-[color:var(--color-up)]">✓ citită</span>
            ) : (
              <button onClick={() => markRead(activeId)} className="text-sm text-[color:var(--color-muted)] hover:text-[color:var(--color-text)]">
                marchează ca citită
              </button>
            )}
            {idx < ALL_LESSONS.length - 1 ? (
              <button onClick={goNext} className="px-4 py-2 rounded-md bg-[color:var(--color-accent)] text-[color:var(--color-bg)] font-medium text-sm hover:opacity-90">
                Următoarea lecție →
              </button>
            ) : (
              <Link href="/" className="px-4 py-2 rounded-md border border-[color:var(--color-line)] text-sm hover:border-[color:var(--color-text)]">
                Ai terminat. Mergi la panou →
              </Link>
            )}
          </div>
        </article>
      </div>

      <footer className="mt-10 text-center text-xs text-[color:var(--color-muted)]">
        Instrument educativ. Nu e sfat de investiții. Scopul: să înțelegi piața și riscul, nu să te îmbogățești rapid.
      </footer>
    </main>
  );
}

function Block({ b }) {
  switch (b.k) {
    case "h":
      return <h3 className="text-base font-semibold text-[color:var(--color-text)] pt-2">{b.t}</h3>;
    case "ul":
      return (
        <ul className="space-y-1.5">
          {b.t.map((it, i) => (
            <li key={i} className="flex gap-2 text-sm">
              <span className="text-[color:var(--color-accent)] mt-0.5">›</span>
              <span>{it}</span>
            </li>
          ))}
        </ul>
      );
    case "warn":
      return (
        <div className="rounded-lg border border-[color:var(--color-down)]/40 bg-[color:var(--color-down)]/5 px-4 py-3 text-sm">
          <span className="text-[color:var(--color-down)] font-medium">Capcană: </span>
          {b.t}
        </div>
      );
    case "tip":
      return (
        <div className="rounded-lg border border-[color:var(--color-accent)]/30 bg-[color:var(--color-accent)]/5 px-4 py-3 text-sm">
          <span className="text-[color:var(--color-accent)] font-medium">În FXO: </span>
          {b.t}
        </div>
      );
    case "key":
      return (
        <div className="rounded-lg border border-[color:var(--color-up)]/30 bg-[color:var(--color-up)]/5 px-4 py-3">
          <div className="text-[color:var(--color-up)] font-medium text-sm mb-2">Ce reții</div>
          <ul className="space-y-1">
            {b.t.map((it, i) => (
              <li key={i} className="flex gap-2 text-sm">
                <span className="text-[color:var(--color-up)]">✓</span>
                <span>{it}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    default:
      return <p className="text-sm text-[color:var(--color-text)]/90">{b.t}</p>;
  }
}
