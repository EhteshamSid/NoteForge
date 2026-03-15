"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function NotebookPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  // simple local state
  const [title, setTitle] = useState("Untitled");
  const [content, setContent] = useState("");
  const [savedAt, setSavedAt] = useState<string>("");

  const KEY = `nf.note.${id}`; // localStorage key

  // load from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { title: string; content: string; updatedAt: number };
        setTitle(parsed.title || "Untitled");
        setContent(parsed.content || "");
        setSavedAt(new Date(parsed.updatedAt).toLocaleString());
      } else {
        // first-time seed
        const now = Date.now();
        localStorage.setItem(
          KEY,
          JSON.stringify({ title: "Untitled", content: "", updatedAt: now })
        );
        setSavedAt(new Date(now).toLocaleString());
      }
    } catch {
      // ignore
    }
  }, [KEY]);

  // debounce-autosave
  useEffect(() => {
    const t = setTimeout(() => {
      const payload = { title, content, updatedAt: Date.now() };
      localStorage.setItem(KEY, JSON.stringify(payload));
      setSavedAt(new Date(payload.updatedAt).toLocaleString());
    }, 400);
    return () => clearTimeout(t);
  }, [KEY, title, content]);

  return (
    <main className="mx-auto max-w-4xl px-6 py-8">
      <div className="mb-4 flex items-center gap-2">
        <input
          className="w-full rounded-xl border px-3 py-2 text-xl font-semibold
                     bg-[var(--surface)] border-[var(--border)] text-[var(--fg)]"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <a
          href="/dashboard"
          className="rounded-xl border px-3 py-2 text-sm hover:opacity-90
                     bg-[var(--surface)] border-[var(--border)] text-[var(--fg)]"
        >
          ← Dashboard
        </a>
      </div>

      <div className="mb-2 text-sm text-[var(--muted)]">
        ID: <code>{String(id)}</code> • Autosaving… Last saved: {savedAt || "—"}
      </div>

      <textarea
        className="min-h-[60vh] w-full resize-y rounded-2xl border p-4 leading-relaxed
                   bg-[var(--surface)] border-[var(--border)] text-[var(--fg)]"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Start typing…"
      />
    </main>
  );
}
