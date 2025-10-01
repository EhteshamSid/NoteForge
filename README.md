# Noteforge 🛠️📓
**Real-time collaborative notebooks** with Docs-style co-editing and GitHub-style version control.

> Status: **In progress** — landing + theming done; auth, DB, and realtime next.

---

## ✨ What it is
- **Real-time collaborative notebooks** with multi-user co-editing, live cursors, comments, and presence.
- **Git-style versioning** for docs: savepoints/snapshots, branches, merge review, restore with full history.
- **Secure sharing & governance**: RBAC (Owner/Editor/Commenter/Viewer), read-only links, audit logs.

---

## 🧰 Tech Stack (top 8)
- **Next.js (App Router)** · **TypeScript** · **Tailwind CSS v4**
- **NextAuth.js** (Google OAuth) *(planned)*
- **Prisma ORM** + **PostgreSQL** *(planned)*
- **WebSockets + Yjs (CRDT)** *(planned)*
- **Vercel** (hosting) / **GitHub Actions** (CI/CD) *(planned)*

---

## 🚀 Quick start (frontend only)
> Requires **Node 18+** and **pnpm** (`npm i -g pnpm`).

```bash
git clone https://github.com/EhteshamSid/NoteForge.git
cd NoteForge/web
pnpm install
pnpm dev
# open http://localhost:3000
