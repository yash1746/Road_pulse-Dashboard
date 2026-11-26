# RoadPulse Command Portal

A production‑grade, dark‑themed municipal road & highway authority dashboard built with **React (Vite) + TypeScript**, **Tailwind CSS**, **Lucide icons**, and a **Leaflet** map.

## What’s inside
- **Header** with logo, title, badge, user profile, refresh / logout buttons.
- **Tab bar** (Master Board | GIS Repair Heatmap | Contractors & Crews).
- **KPI cards** showing verified potholes, critical hazards, unassigned, in‑repair, and fixed counts.
- **Search toolbar** with fuzzy search, status & severity filters, and CSV export button.
- **Pothole Master Board** – a fully interactive table (checkboxes, status & contractor dropdowns, priority badges, actions).
- **GIS Repair Heatmap** – Leaflet map centered on Delhi, custom coloured CircleMarkers, popup with quick‑status button, floating filter pills.
- **Contractors Grid** – cards showing contractor details, active jobs, and assigned hazards.
- **Mock data** (8 hazards, 3 contractors) for immediate visual feedback.

## Getting started (local setup)
1. Open a terminal in the project folder:
   ```bash
   cd "C:\Users\YASH SHARMA\Desktop\Projects\sadak sense web dashboard"
   ```
2. Install dependencies (requires internet access):
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open the URL shown in the console (usually `http://localhost:5173`).

The UI should load with mock data and all interactions (status changes, contractor assignment, map filtering, CSV export placeholder) updating the KPI counters in real time.

## Next steps (your integration)
- **Supabase**: create tables for `hazards` and `contractors`, expose REST/Realtime APIs, and replace the local mock data (`src/data.ts`) with fetch calls.
- **API routing**: implement CRUD endpoints (GET, POST, PATCH) via a serverless function or Next.js API routes, then wire them into the React state using `fetch`/`axios` or a data‑fetching library (React Query, SWR, etc.).
- **Authentication**: add session handling for the officer profile, guard the API, and show the logged‑in user in the header.
- **CSV Export**: replace the placeholder button with real `file-saver` logic that serialises the currently filtered rows.
- **Deploy**: Vite build (`npm run build`) can be deployed to any static host (Netlify, Vercel, Cloudflare Pages) and the Supabase backend can be linked via environment variables.

Feel free to let me know when you’re ready to add the Supabase layer or need further UI refinements!   
