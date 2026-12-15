# Tourism of Kazakhstan — Architecture & GitHub Pages Deployment Plan

## 1. Static Frontend Architecture (GitHub Pages Ready)
- **Stack**: React 19, TypeScript, Vite 8, Tailwind CSS v4, Motion, Recharts, jsPDF.
- **Routing**: `HashRouter` from `react-router-dom` ensures deep links (`/#/`, `/#/stars`, `/#/brands`, `/#/capacity`, `/#/awards`, `/#/eco`, `/#/halal`, `/#/destinations`, `/#/economy`) resolve reliably on static hosting without server-side URL rewrite rules. A `public/404.html` redirect guard is included as fallback.
- **Asset Resolution**: All photography and media assets are imported statically via `src/assets/media.ts` so Vite fingerprints and resolves them cleanly under both root (`/`) and repository subpaths (`/<repo-name>/`).
- **Base Path**: `vite.config.ts` resolves `base` dynamically via `VITE_BASE_PATH` during GitHub Actions (`/${{ github.event.repository.name }}/`) or defaults to relative `./` for portable static builds.
- **Security**: Zero API keys, tokens, or secrets exist in client-side code or `.env` files committed to the repository.

## 2. Planned Backend-Dependent Extensions (Separated Layer)
Because GitHub Pages serves static assets only, dynamic server-side capabilities are intentionally decoupled from the frontend bundle and planned as an external API gateway (`/api/v1/*`) deployed separately (e.g., Cloud Run / Node.js Express):

| Capability | Static Frontend Behavior (Current) | Planned Backend Service |
| :--- | :--- | :--- |
| Statistical Data Feeds | Verified snapshot datasets (`2020–2026 9M`) from BNS, Halyk Finance, CMWP, MICHELIN Guide, and World Travel Awards. | Scheduled ETL worker syncing Bureau of National Statistics (stat.gov.kz) APIs into PostgreSQL. |
| Custom Report Generation | Client-side CSV, Excel-compatible `.xls`, and formatted PDF export via `jsPDF`. | Server-side signed multi-sheet `.xlsx` and institutional bilingual PDF dossiers. |
| User Accounts &Saved Views | Local UI preferences (`language`, active filters) stored in memory / `localStorage`. | OAuth 2.0 / session authentication with persisted analyst workspaces. |
| AI Concierge / Natural Language Query | Not included in static frontend to protect API keys. | Server-side `/api/query` proxy calling Gemini API with `GEMINI_API_KEY` stored in server secrets. |
