"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import {
  roadmap,
  topics,
  dplearn,
  TOTAL_ROADMAP,
  TOTAL_TOPICS,
  TOTAL_DP_LEARN,
  type Question,
} from "@/data/questions";
import { useAuth } from "./AuthProvider";

const STORAGE_KEY = "soul-abhi:solved:v1";
const THEME_KEY = "soul-abhi:theme:v1";

type SolvedMap = Record<number, true>;

function allQuestionIds(): number[] {
  const ids: number[] = [];
  for (const w of roadmap) for (const d of w.days) for (const q of d.questions) ids.push(q.id);
  for (const t of topics) for (const q of t.questions) ids.push(q.id);
  return Array.from(new Set(ids));
}

/* ---------- localStorage-backed progress (fallback when logged out) ---------- */
function useSolved(auth: ReturnType<typeof useAuth>) {
  const [solved, setSolved] = useState<SolvedMap>({});
  const [ready, setReady] = useState(false);
  const authed = !!auth.user;

  useEffect(() => {
    if (!auth.ready) return;
    let active = true;
    if (authed) {
      fetch("/api/progress")
        .then((r) => (r.ok ? r.json() : { solved: {} }))
        .then((d) => {
          if (active) {
            setSolved((d.solved as SolvedMap) || {});
            setReady(true);
          }
        })
        .catch(() => {
          if (active) {
            setSolved({});
            setReady(true);
          }
        });
    } else {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) setSolved(JSON.parse(raw));
      } catch {
        /* ignore corrupt storage */
      }
      setReady(true);
    }
    return () => {
      active = false;
    };
  }, [auth.ready, authed]);

  const persistLocal = useCallback((next: SolvedMap) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* storage may be full / disabled */
    }
  }, []);

  const writeRemote = useCallback(
    async (id: number, solvedState: boolean) => {
      await fetch("/api/progress", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-csrf-token": auth.csrf || "",
        },
        body: JSON.stringify({ questionId: id, solved: solvedState }),
      });
    },
    [auth.csrf]
  );

  const toggle = useCallback(
    async (id: number) => {
      const willSolve = !solved[id];
      const next = { ...solved };
      if (willSolve) next[id] = true;
      else delete next[id];
      setSolved(next);
      if (authed) {
        try {
          await writeRemote(id, willSolve);
        } catch {
          /* keep optimistic local state */
        }
      } else {
        persistLocal(next);
      }
    },
    [solved, authed, writeRemote, persistLocal]
  );

  const markSolved = useCallback(
    async (id: number) => {
      if (solved[id]) return;
      const next = { ...solved, [id]: true as const };
      setSolved(next);
      if (authed) {
        try {
          await writeRemote(id, true);
        } catch {
          /* keep optimistic local state */
        }
      } else {
        persistLocal(next);
      }
    },
    [solved, authed, writeRemote, persistLocal]
  );

  const reset = useCallback(async () => {
    setSolved({});
    if (authed) {
      const updates = allQuestionIds().map((id) => ({ questionId: id, solved: false }));
      try {
        await fetch("/api/progress/bulk", {
          method: "POST",
          headers: {
            "content-type": "application/json",
            "x-csrf-token": auth.csrf || "",
          },
          body: JSON.stringify({ updates }),
        });
      } catch {
        /* ignore */
      }
    } else {
      persistLocal({});
    }
  }, [authed, auth.csrf, persistLocal]);

  return { solved, ready, toggle, markSolved, reset };
}

/* ---------- Theme ---------- */
function useTheme() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const saved = (localStorage.getItem(THEME_KEY) as "light" | "dark") || "light";
    setTheme(saved);
    document.documentElement.setAttribute("data-theme", saved);
  }, []);

  const toggle = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {}
      return next;
    });
  }, []);

  return { theme, toggle };
}

/* ---------- Card ---------- */
function Card({
  q,
  done,
  onToggle,
  onOpen,
}: {
  q: Question;
  done: boolean;
  onToggle: () => void;
  onOpen: () => void;
}) {
  return (
    <div className={`card${done ? " done" : ""}`}>
      <div className="card-top">
        <span className="card-id">#{q.id}</span>
        <span className="diff">{q.difficulty}</span>
      </div>
      <div className="card-title">{q.title}</div>
      <div className="card-actions">
        <a
          className="open-link"
          href={q.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onOpen}
        >
          Open ↗
        </a>
        <button
          className="check"
          onClick={onToggle}
          aria-pressed={done}
          title={done ? "Mark as unsolved" : "Mark as solved"}
        >
          {done ? "Solved" : "Mark"}
        </button>
      </div>
    </div>
  );
}

/* ---------- Section (a day or a topic) ---------- */
function Section({
  idx,
  title,
  questions,
  solved,
  onToggle,
  onOpen,
}: {
  idx?: string;
  title: string;
  questions: Question[];
  solved: SolvedMap;
  onToggle: (id: number) => void;
  onOpen: (id: number) => void;
}) {
  const doneCount = questions.filter((q) => solved[q.id]).length;
  const pct = Math.round((doneCount / questions.length) * 100);

  return (
    <section className="section">
      <div className="section-head">
        <div className="section-title">
          {idx && <span className="idx">{idx}</span>}
          <h3>{title}</h3>
        </div>
        <div className="section-meta">
          <span className="section-count">
            {doneCount}/{questions.length}
          </span>
          <div className="mini-track">
            <div className="mini-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>
      <div className="section-theory">
        <h4>Before Doing question read this !!</h4>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        <p>Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        <p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</p>
      </div>
      <div className="grid">
        {questions.map((q) => (
          <Card
            key={`${title}-${q.id}`}
            q={q}
            done={!!solved[q.id]}
            onToggle={() => onToggle(q.id)}
            onOpen={() => onOpen(q.id)}
          />
        ))}
      </div>
    </section>
  );
}

/* ---------- Page ---------- */
export default function Home() {
  const auth = useAuth();
  const { solved, ready, toggle, markSolved, reset } = useSolved(auth);
  const { theme, toggle: toggleTheme } = useTheme();
  const [view, setView] = useState<"roadmap" | "topics" | "dplearn">("roadmap");

  const totalAll = TOTAL_ROADMAP + TOTAL_TOPICS + TOTAL_DP_LEARN;
  const solvedCount = useMemo(() => Object.keys(solved).length, [solved]);
  const overallPct = Math.round((solvedCount / totalAll) * 100);

  const handleReset = () => {
    if (confirm("Reset all progress? This clears your solved history.")) reset();
  };

  const handleLogout = () => {
    void auth.logout();
  };

  return (
    <>
      <header className="header">
        <div className="header-inner">
          <div className="brand">
            <h1>Soul-Abhi</h1>
            <span className="tag">DSA Path</span>
          </div>
          <div className="header-right">
            <span className="overall">
              <b>{solvedCount}</b> / {totalAll} solved · {overallPct}%
            </span>
            {auth.user ? (
              <>
                <span className="overall">{auth.user.email}</span>
                <button className="btn" onClick={handleLogout}>
                  Log out
                </button>
              </>
            ) : (
              <a className="btn" href="/login">
                
              </a>
            )}
            <button className="btn" onClick={toggleTheme}>
              {theme === "light" ? "Dark" : "Light"}
            </button>
            <button className="btn" onClick={handleReset}>
              Reset
            </button>
          </div>
        </div>
        <div className="topbar-track">
          <div className="topbar-fill" style={{ width: `${overallPct}%` }} />
        </div>
      </header>

      <main className="wrap">
        <div className="hero">
          <h2>30-Day DSA Roadmap</h2>
          <p>
            150 curated LeetCode problems across 30 days, plus a topic-wise
            continuation set. Solve day by day, tap <b>Mark</b> when you&apos;re
            done — your progress follows your account when you&apos;re signed in,
            or stays in this browser otherwise.
          </p>
        </div>

        <div className="tabs">
          <button
            className={`tab${view === "roadmap" ? " active" : ""}`}
            onClick={() => setView("roadmap")}
          >
            Roadmap · 30 Days
          </button>
          <button
            className={`tab${view === "topics" ? " active" : ""}`}
            onClick={() => setView("topics")}
          >
            By Topic
          </button>
          <button
            className={`tab${view === "dplearn" ? " active" : ""}`}
            onClick={() => setView("dplearn")}
          >
            DP Learn
          </button>
        </div>

        {/* Guard rendering counts until storage/session is read to avoid flash */}
        <div style={{ opacity: ready ? 1 : 0.4, transition: "opacity 0.2s" }}>
          {view === "roadmap" &&
            roadmap.map((week) => (
              <div key={week.week}>
                <div className="week-label">{week.week}</div>
                {week.days.map((day) => (
                  <Section
                    key={day.label}
                    idx={day.label}
                    title={dayTitle(day.label)}
                    questions={day.questions}
                    solved={solved}
                    onToggle={toggle}
                    onOpen={markSolved}
                  />
                ))}
              </div>
            ))}

          {view === "topics" &&
            topics.map((t) => (
              <Section
                key={t.topic}
                title={t.topic}
                questions={t.questions}
                solved={solved}
                onToggle={toggle}
                onOpen={markSolved}
              />
            ))}

          {view === "dplearn" &&
            dplearn.map((t) => (
              <Section
                key={t.topic}
                title={t.topic}
                questions={t.questions}
                solved={solved}
                onToggle={toggle}
                onOpen={markSolved}
              />
            ))}
        </div>

        <footer className="footer">
          <span>Soul-Abhi · built for the grind.</span>
          <span>
            {auth.user ? "Synced to your account." : "Stored locally · no account."}
          </span>
        </footer>
      </main>
    </>
  );
}

/* "Day 1" -> keep as-is; used as the section headline */
function dayTitle(label: string) {
  return label;
}
