"use client";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

export default function Dashboard() {
  const sp = useSearchParams();
  const router = useRouter();
  const wsQP = sp.get("ws");
  const [ws, setWs] = useState<{ name: string; slug: string } | null>(null);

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
        // fallback if onboarding hasn't run yet
        const fallback = { name: "Personal", slug: "personal" };
        setWs(fallback);
        localStorage.setItem("nf.ws", JSON.stringify(fallback));
        localStorage.setItem("nf.lastWorkspace", fallback.slug);
      }
    } catch {
      const fallback = { name: "Personal", slug: "personal" };
      setWs(fallback);
    }
  }, [resolvedSlug]);

  return (
    <main className="mx-auto max-w-5xl px-6 py-8">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <p className="mt-2 text-[var(--muted)]">
        Workspace: <strong>{ws?.name}</strong> ({ws?.slug})
      </p>

      <div className="mt-6 flex gap-2">
        <a
          href="/notebook/demo"
          className="rounded-xl px-4 py-2 text-white bg-[linear-gradient(90deg,var(--brand-600),var(--brand-700))]"
        >
          Open demo notebook
        </a>
        <button
          onClick={() => { localStorage.removeItem("nf.auth"); location.href = "/"; }}
          className="rounded-xl border px-4 py-2 bg-[var(--surface)] border-[var(--border)]"
        >
          Sign out
        </button>
      </div>
    </main>
  );
}
