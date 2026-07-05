# AI Workflow Library

Platform dokumentasi workflow & interaksi developer dengan AI — prompt, tools yang dipakai, output, dan catatan. Awalnya bernama **DevAI Workflow Log**, berkembang jadi **AI Workflow Library**.

> Status: dalam pengembangan aktif. Frontend berjalan dengan data statis/mocking; backend belum terhubung.

## Stack

- **Framework**: Next.js 16 (App Router)
- **Bahasa**: TypeScript
- **Styling**: Tailwind CSS v4 (token warna via `@theme`, dark mode manual lewat class `.dark`)
- **Icon**: [lucide-react](https://lucide.dev)
- **Animasi**: [motion](https://motion.dev) (dulunya Framer Motion)
- **Backend** *(belum terhubung)*: Python (Flask/Django) + PostgreSQL — dikerjakan terpisah

## Struktur Project

```
src/
├── app/
│   ├── (marketing)/       # Landing page (Hero, Card Dokumentasi)
│   │   └── page.tsx
│   ├── components/        # Navbar, LogCard, LatestDocs, ThemeToggle, dll.
│   ├── globals.css        # Design token (@theme) + dark mode
│   └── layout.tsx         # Root layout
├── data/
│   └── logs.json          # Data statis workflow (sementara, sebelum backend terhubung)
├── lib/
│   └── ai-meta.ts         # Mapping nama AI → icon & warna
└── types/
    └── workflow.ts        # Tipe data Workflow
```

## Menjalankan Project

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## Scope

### Landing Page
- [x] Navbar (logo, toggle tema)
- [x] Hero section (judul gradient, deskripsi, tombol Create Workflow, animasi entrance)
- [x] Card Dokumentasi (grid workflow terbaru, animasi scroll-reveal)
- [ ] Footer

### Dashboard (`/dashboard`)
- [ ] Grid/list semua workflow (tanpa filter kategori/difficulty)

### Halaman Detail (`/workflow/[id]`)
- [ ] Prompt block, output/hasil, metadata (AI + tools)

### Di luar scope (sengaja tidak dibuat)
Testimonials, Pricing, Stats, FAQ, CTA akhir terpisah, filter kategori/difficulty di Dashboard.

## Catatan

- Data pada `src/data/logs.json` masih statis dan akan diganti begitu backend (Python + PostgreSQL) selesai dan terhubung.
- Beberapa file dari iterasi desain PRD lama (`Sidebar.tsx`, versi lama `Footer.tsx`, dll.) sedang dibersihkan secara bertahap.