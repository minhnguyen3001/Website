"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { categories, projects } from "@/data/projects";

// Key technologies shown on the map, each matched against project.tech entries.
const TECH: [label: string, matches: string[]][] = [
  ["Python", ["Python"]],
  ["TypeScript", ["TypeScript"]],
  ["R", ["R"]],
  ["Java", ["Java"]],
  ["Large language models", ["Large language models"]],
  ["Model Context Protocol", ["Model Context Protocol"]],
  ["Random forests", ["Random forests"]],
  ["Regression", ["Regression analysis"]],
  ["Django and JWT", ["Django", "JWT"]],
  ["VTK and trame", ["VTK", "trame"]],
  ["three.js", ["three.js / WebGL2"]],
  ["Web Workers", ["Web Workers"]],
  ["Playwright", ["Playwright"]],
  ["Raspberry Pi", ["Raspberry Pi"]],
];

type Node = { id: string; label: string; col: 0 | 1 | 2 };

export function TechMap() {
  const { nodes, edges } = useMemo(() => {
    const nodes: Node[] = [
      ...categories.map((c) => ({ id: `d:${c}`, label: c, col: 0 as const })),
      ...projects.map((p) => ({ id: `p:${p.slug}`, label: p.title, col: 1 as const })),
      ...TECH.map(([t]) => ({ id: `t:${t}`, label: t, col: 2 as const })),
    ];
    const edges: [string, string][] = [];
    for (const p of projects) {
      for (const c of p.categories) edges.push([`d:${c}`, `p:${p.slug}`]);
      for (const [t, m] of TECH) if (m.some((x) => p.tech.includes(x))) edges.push([`p:${p.slug}`, `t:${t}`]);
    }
    return { nodes, edges };
  }, []);

  const [active, setActive] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const focus = active ?? pinned;

  // Related = the node, its neighbours, and (for discipline/tech) the neighbours' neighbours across the project column.
  const related = useMemo(() => {
    if (!focus) return null;
    const near = (id: string) => edges.flatMap(([a, b]) => (a === id ? [b] : b === id ? [a] : []));
    const set = new Set([focus, ...near(focus)]);
    if (!focus.startsWith("p:")) for (const id of [...set]) if (id.startsWith("p:")) near(id).forEach((n) => set.add(n));
    return set;
  }, [focus, edges]);

  const wrap = useRef<HTMLDivElement>(null);
  const refs = useRef(new Map<string, HTMLButtonElement>());
  const [pos, setPos] = useState<Record<string, { l: number; r: number; y: number }>>({});
  const [size, setSize] = useState({ w: 0, h: 0, wide: false });

  const measure = useCallback(() => {
    const box = wrap.current?.getBoundingClientRect();
    if (!box) return;
    const next: typeof pos = {};
    refs.current.forEach((el, id) => {
      const r = el.getBoundingClientRect();
      next[id] = { l: r.left - box.left, r: r.right - box.left, y: r.top - box.top + r.height / 2 };
    });
    setPos(next);
    setSize({ w: box.width, h: box.height, wide: window.matchMedia("(min-width: 1024px)").matches });
  }, []);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (wrap.current) ro.observe(wrap.current);
    return () => ro.disconnect();
  }, [measure]);

  const colTitles = ["Disciplines", "Projects", "Technologies"];

  return (
    <div>
      <p className="mb-8 max-w-2xl text-haze">
        Select any discipline, project or technology to see what it connects to. Every link comes from the project list on this site.
      </p>
      <div ref={wrap} className="relative" onMouseLeave={() => setActive(null)}>
        {size.wide && (
          <svg className="pointer-events-none absolute inset-0" width={size.w} height={size.h} aria-hidden>
            {edges.map(([a, b]) => {
              const A = pos[a], B = pos[b];
              if (!A || !B) return null;
              const x1 = A.r + 8, x2 = B.l - 8, mx = (x1 + x2) / 2;
              const on = related?.has(a) && related.has(b);
              return (
                <path
                  key={a + b}
                  d={`M${x1},${A.y} C${mx},${A.y} ${mx},${B.y} ${x2},${B.y}`}
                  fill="none"
                  stroke={on ? "#f2b25c" : "#2a3b5c"}
                  strokeOpacity={related ? (on ? 0.9 : 0.25) : 0.7}
                  strokeWidth={on ? 1.4 : 1}
                  className="transition-[stroke,stroke-opacity] duration-200"
                />
              );
            })}
          </svg>
        )}
        <div className="relative grid gap-10 lg:grid-cols-3 lg:gap-24">
          {[0, 1, 2].map((col) => (
            <div key={col} className={col === 1 ? "lg:text-center" : col === 2 ? "lg:text-right" : ""}>
              <h3 className="mb-4 text-sm text-haze">{colTitles[col]}</h3>
              <ul className={`flex flex-wrap gap-2 lg:flex-col lg:gap-2.5 ${col === 1 ? "lg:items-center" : col === 2 ? "lg:items-end" : "lg:items-start"}`}>
                {nodes
                  .filter((n) => n.col === col)
                  .map((n) => {
                    const on = related?.has(n.id);
                    const dim = related && !on;
                    return (
                      <li key={n.id}>
                        <button
                          type="button"
                          ref={(el) => {
                            if (el) refs.current.set(n.id, el);
                            else refs.current.delete(n.id);
                          }}
                          aria-pressed={pinned === n.id}
                          onMouseEnter={() => setActive(n.id)}
                          onFocus={() => setActive(n.id)}
                          onBlur={() => setActive(null)}
                          onClick={() => setPinned((p) => (p === n.id ? null : n.id))}
                          className={`rounded-full border px-3.5 py-1.5 text-[0.95rem] transition-[color,border-color,opacity] duration-200 ${
                            on ? "border-sodium text-ink" : "border-rule text-haze"
                          } ${dim ? "opacity-35" : "opacity-100"} ${col === 1 ? "bg-deep" : "bg-night"}`}
                        >
                          {n.label}
                        </button>
                      </li>
                    );
                  })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
