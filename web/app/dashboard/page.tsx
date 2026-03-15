"use client";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

type NoteEntry = { id: string; title: string; updatedAt: number };

function loadNotes(): NoteEntry[] {
  try {
    return Object.keys(localStorage)
      .filter((k) => k.startsWith("nf.note."))
      .map((k) => {
        try {
          const data = JSON.parse(localStorage.getItem(k) || "");
          return { id: k.slice("nf.note.".length), title: data.title || "Untitled", updatedAt: data.updatedAt || 0 };
        } catch {
          return null;
        }
      })
      .filter((n): n is NoteEntry => n !== null)
      .sort((a, b) => b.updatedAt - a.updatedAt);
  } catch {
    return [];
  }
}

function newNoteId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

export default function Dashboard() {
  const sp = useSearchParams();
  const router = useRouter();
  const wsQP = sp.get("ws");
  const [ws, setWs] = useState<{ name: string; slug: string } | null>(null);
  const [notes, setNotes] = useState<NoteEntry[]>([]);

  // guard: require mock auth
  useEffect(() => {
    if (localStorage.getItem("nf.auth") !== "1") router.replace("/login?next=/dashboard");
  }, [router]);

  const resolvedSlug = useMemo(
    () => wsQP || (typeof window !== "undefined" ? localStorage.getItem("nf.lastWorkspace") : null) || "personal",
    [wsQP],
  );

  useEffect(() => {
    try {
      const raw = localStorage.getItem("nf.ws");
      if (raw) {
        const obj = JSON.parse(raw);
        setWs(obj);
        localStorage.setItem("nf.lastWorkspace", obj.slug);
      } else {
        const fallback = { name: "Personal", slug: "personal" };
        setWs(fallback);
        localStorage.setItem("nf.ws", JSON.stringify(fallback));
        localStorage.setItem("nf.lastWorkspace", fallback.slug);
      }
    } catch {
      const fallback = { name: "Personal", slug: "personal" };
      setWs(fallback);
    }
    setNotes(loadNotes());
  }, [resolvedSlug]);

  const createNote = () => {
    router.push(`/notebook/${newNoteId()}`);
  };

  const deleteNote = (id: string) => {
    localStorage.removeItem(`nf.note.${id}`);
    setNotes((prev: NoteEntry[]) => prev.filter((n: NoteEntry) => n.id !== id));
  };

  return (
    <main className="mx-auto max-w-5xl px-6 py-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Workspace: <strong>{ws?.name}</strong>
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={createNote}
            className="rounded-xl px-4 py-2 text-sm font-medium text-white hover:opacity-90
                       bg-[linear-gradient(90deg,var(--brand-600),var(--brand-700))]"
          >
            + New note
          </button>
          <button
            onClick={() => { localStorage.removeItem("nf.auth"); location.href = "/"; }}
            className="rounded-xl border px-4 py-2 text-sm bg-[var(--surface)] border-[var(--border)]"
          >
            Sign out
          </button>
        </div>
      </div>

      <section className="mt-8">
        {notes.length === 0 ? (
          <div className="rounded-2xl border border-dashed p-10 text-center border-[var(--border)]">
            <p className="text-sm text-[var(--muted)]">No notes yet.</p>
            <button
              onClick={createNote}
              className="mt-3 rounded-xl px-4 py-2 text-sm text-white hover:opacity-90
                         bg-[linear-gradient(90deg,var(--brand-600),var(--brand-700))]"
            >
              Create your first note
            </button>
          </div>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {notes.map((note: NoteEntry) => (
              <li
                key={note.id}
                className="group relative rounded-2xl border p-4 transition hover:shadow-md
                           bg-[var(--surface)] border-[var(--border)]"
              >
                <a href={`/notebook/${note.id}`} className="block">
                  <p className="truncate font-medium text-[var(--fg)]">{note.title}</p>
                  <p className="mt-1 text-xs text-[var(--muted)]">
                    {note.updatedAt ? new Date(note.updatedAt).toLocaleString() : "—"}
                  </p>
                </a>
                <button
                  onClick={() => deleteNote(note.id)}
                  aria-label="Delete note"
                  className="absolute right-3 top-3 hidden rounded-lg px-2 py-1 text-xs
                             text-[var(--muted)] hover:text-red-500 group-hover:block
                             bg-[var(--surface)]"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
