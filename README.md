# Oncolen

Website of Oncolen, the parent company of [Cytogent](https://cytogent.com) and [Cervixel](https://cervixel.com).

Next.js (App Router), React, TypeScript, Tailwind CSS 4.

## Develop

```bash
npm install
```

```bash
npm run dev
```

Also: `npm run build`, `npm run lint`.

## Layout

| Path | Contents |
| --- | --- |
| `src/app/` | Routes: home, about, contact, `companies/[slug]`, sitemap, robots |
| `src/components/` | `layout/`, `sections/`, `ui/` |
| `src/content/companies.ts` | Company data. Add a company here. |
| `src/lib/site.ts` | Site name, URL, description, navigation |
| `public/` | `brand/` (logos: full, mark, small mark), `images/` |
| `docs/` | Project notes |
