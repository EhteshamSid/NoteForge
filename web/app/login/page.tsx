"use client";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

export default function Login() {
  const sp = useSearchParams();
  const router = useRouter();
  const next = useMemo(() => sp.get("next") || "/dashboard", [sp]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // if already "signed in", skip the button and go straight to next
    if (typeof window !== "undefined" && localStorage.getItem("nf.auth") === "1") {
      router.replace(next);
    }
  }, [next, router]);

  if (!mounted) return null;

  return (
    <main className="min-h-screen grid place-items-center bg-[var(--bg)] text-[var(--fg)]">
      <div className="w-full max-w-md rounded-2xl border p-6 bg-[var(--surface)] border-[var(--border)]">
        <h1 className="text-2xl font-semibold mb-2">Sign in</h1>
        <p className="text-sm mb-4 text-[var(--muted)]">Continue with your Google account.</p>

        <button
          onClick={() => {
            // MOCK: mark as signed in; later this triggers real Google OAuth
            localStorage.setItem("nf.auth", "1");
            router.replace(next);
          }}
          className="w-full rounded-xl px-4 py-2 text-white bg-[linear-gradient(90deg,var(--brand-600),var(--brand-700))]"
        >
          Continue with Google
        </button>

        <p className="mt-3 text-xs text-[var(--muted)]">
          By continuing you agree to our Terms and Privacy Policy.
        </p>
      </div>
    </main>
  );
}
