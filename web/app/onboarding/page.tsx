"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Onboarding() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);

  // guard: if not "signed in", bounce to login
  useEffect(() => {
    if (localStorage.getItem("nf.auth") !== "1") router.replace("/login?next=/onboarding");
  }, [router]);

  return (
    <main className="min-h-screen grid place-items-center bg-[var(--bg)] text-[var(--fg)]">
      <div className="w-full max-w-md rounded-2xl border p-6 bg-[var(--surface)] border-[var(--border)]">
        <h1 className="text-2xl font-semibold mb-2">Create your workspace</h1>
        <input
          className="w-full rounded-xl border px-3 py-2 bg-[var(--surface)] border-[var(--border)]"
          placeholder="Workspace name (e.g., Team Phoenix)"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button
          disabled={!name.trim() || busy}
          onClick={() => {
            setBusy(true);
            const slug = name.trim().toLowerCase().replace(/[^a-z0-9\- ]/g, "").replace(/\s+/g, "-").slice(0, 48) || "workspace";
            localStorage.setItem("nf.ws", JSON.stringify({ name: name.trim(), slug }));
            localStorage.setItem("nf.lastWorkspace", slug);
            router.replace(`/dashboard?ws=${slug}`);
          }}
          className="mt-3 w-full rounded-xl px-4 py-2 text-white bg-[linear-gradient(90deg,var(--brand-600),var(--brand-700))] disabled:opacity-60"
        >
          Continue
        </button>
      </div>
    </main>
  );
}
