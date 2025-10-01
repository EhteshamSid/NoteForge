import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* soft brand blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute left-1/2 -top-24 h-72 w-72 -translate-x-1/2 rounded-full blur-3xl animate-blob"
          style={{ background: "var(--brand-50)" }}
        />
        <div
          className="absolute left-[10%] top-[30%] h-64 w-64 rounded-full blur-3xl animate-blob animation-delay-2000"
          style={{ background: "var(--brand-50)" }}
        />
        <div
          className="absolute right-[12%] top-[55%] h-64 w-64 rounded-full blur-3xl animate-blob animation-delay-4000"
          style={{ background: "var(--brand-50)" }}
        />
      </div>

      {/* nav */}
      <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--surface)_85%,transparent)] backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          {/* left: logo */}
          <div className="flex items-center gap-2">
            <span
              className="grid h-9 w-9 place-items-center rounded-2xl text-white font-semibold"
              style={{ background: "linear-gradient(135deg, var(--brand-600), var(--brand-700))" }}
            >
              N
            </span>
            <span className="text-lg font-semibold tracking-tight">Noteforge</span>
          </div>

          {/* center: nav */}
          <nav className="hidden gap-6 text-sm md:flex" style={{ color: "var(--muted)" }}>
            <a href="#features" className="hover:opacity-90">Features</a>
            <a href="#faq" className="hover:opacity-90">FAQ</a>
            <a href="https://github.com/EhteshamSid/NoteForge" target="_blank" className="hover:opacity-90">GitHub</a>
          </nav>

          {/* right: toggle + CTA */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href="/register"
              className="inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:opacity-90
                        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-600)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
              style={{ background: "linear-gradient(90deg, var(--brand-600), var(--brand-700))" }}
            >
              Get started
            </a>
          </div>
        </div>
      </header>


      {/* hero */}
      <section className="mx-auto max-w-5xl px-6 pb-10 pt-16 text-center md:pt-24">
        <div
          className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs backdrop-blur"
          style={{
            background:
              "color-mix(in srgb, var(--surface) 85%, transparent)",
            borderColor: "var(--border)",
            color: "var(--muted)",
          }}
        >
          <span>Open-source</span>
          <span className="mx-1">•</span>
          <span>Real-time notebooks</span>
        </div>

        <h1 className="font-extrabold tracking-tight">
          <span className="block text-4xl md:text-6xl lg:text-7xl leading-[1.12] xl:whitespace-nowrap">
            Google Docs-style collaboration.
          </span>
          <span className="block text-4xl md:text-6xl lg:text-7xl leading-[1.12] mt-1 lg:mt-2">
            GitHub-grade control.
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-[70ch] text-lg" style={{ color: "var(--muted)" }}>
          Edit together in real time with comments, savepoints, and branching. One owner stays in control; everyone moves faster.
        </p>


        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="/register"
            className="inline-flex items-center justify-center rounded-2xl px-5 py-3 text-white shadow-sm transition active:scale-[0.99]
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-600)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
            style={{ background: "linear-gradient(90deg, var(--brand-600), var(--brand-700))" }}
          >
            Create your workspace
          </a>
          <a
          href="/login"
          className="inline-flex items-center justify-center rounded-2xl border px-5 py-3 transition hover:opacity-90 active:scale-[0.99]
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-600)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
          style={{ borderColor: "var(--border)", color: "var(--fg)", background: "var(--surface)" }}
        >
          I already have an account
        </a>
        </div>

        <p className="mt-3 text-sm" style={{ color: "var(--muted)" }}>
          Free during beta • No credit card required
        </p>
      </section>

      {/* features */}
      <section id="features" className="mx-auto max-w-6xl px-6 pb-16">
        <div className="grid gap-6 md:grid-cols-3">
          {FEATURES.map((f) => (
            <Feature key={f.title} title={f.title} desc={f.desc} />
          ))}
        </div>
      </section>

      {/* faq */}
      <section id="faq" className="mx-auto max-w-3xl px-6 pb-12">
        <h3 className="mb-4 text-xl font-semibold">FAQ</h3>
        <div className="space-y-3 text-sm" style={{ color: "var(--muted)" }}>
          {FAQS.map((f) => (
            <Faq key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </section>

      {/* footer */}
      <footer
        className="border-t"
        style={{ background: "var(--surface)", borderColor: "var(--border)" }}
      >
        <div
          className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-6 text-sm md:flex-row"
          style={{ color: "var(--muted)" }}
        >
          <div>© {new Date().getFullYear()} Noteforge</div>
          <div className="flex items-center gap-5">
            <a
              href="https://github.com/EhteshamSid/NoteForge"
              target="_blank"
              className="hover:opacity-90"
            >
              GitHub
            </a>
            <a href="#" className="hover:opacity-90">
              Privacy
            </a>
            <a href="#" className="hover:opacity-90">
              Terms
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}

/* ---------- helpers & data ---------- */

function Feature({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-2xl border p-6 shadow-[0_1px_0_rgba(0,0,0,0.02),0_12px_28px_-18px_rgba(0,0,0,0.25)] 
                bg-[var(--surface)] border-[var(--border)]">
      {/* icon + title */}
      <div className="mb-2 inline-flex items-center gap-2">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-white" style={{ background: "var(--brand-600)" }}>
          ★
        </span>
        <h4 className="font-semibold text-[var(--fg)]">Real-time collaboration</h4>
      </div>
      <p className="text-sm" style={{ color: "var(--muted)" }}>Live cursors, inline comments, and instant updates on every cell.</p>
    </div>
  );
}

function Faq({ q, a }: { q: string; a: string }) {
  return (
    <div
      className="rounded-xl border p-4"
      style={{ background: "var(--surface)", borderColor: "var(--border)" }}
    >
      <p className="font-medium">{q}</p>
      <p className="mt-1" style={{ color: "var(--muted)" }}>
        {a}
      </p>
    </div>
  );
}

const FEATURES = [
  {
    title: "Real-time collaboration",
    desc: "Live cursors, inline comments, and instant updates on every cell.",
  },
  {
    title: "Version control",
    desc: "Create savepoints, branch a notebook, and merge back safely.",
  },
  {
    title: "Role-based access",
    desc: "Owner, Editor, Commenter, Viewer — clear permissions by design.",
  },
];

const FAQS = [
  {
    q: "Is this like Google Docs or GitHub?",
    a: "Both. Live editing like Docs, with savepoints/branching and access control like GitHub.",
  },
  {
    q: "Is it open-source?",
    a: "Yes. MIT-licensed on GitHub — contributions welcome.",
  },
  {
    q: "Will it be free?",
    a: "Free during beta. Optional Pro/Team later.",
  },
];
