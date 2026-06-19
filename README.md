# KidecoGuard — Dashboard (Frontend MVP)

AI-Based Predictive Maintenance & **Production-Aware Maintenance Scheduling** untuk alat berat tambang.

Prototype dashboard decision-support untuk hackathon. Stack: **Vite + React + TypeScript + Material UI (MUI) + ApexCharts**. Tema light & profesional.

> Prototype memakai dataset publik (NASA C-MAPSS, UCI AI4I) untuk validasi model AI dan **data sintetis** untuk simulasi konteks operasional. Tidak mengklaim memakai data asli Kideco.

## Menjalankan

```bash
npm install
npm run dev      # buka http://localhost:5173
npm run build    # build produksi
```

## Halaman

| Route | Halaman | Isi |
|---|---|---|
| `/` | **Fleet Overview** | Status semua unit, healthy/warning/critical, avg availability, predicted downtime |
| `/unit/:id` | **Detail Unit** | Grafik sensor, risk score (gauge), RUL, komponen penyebab, alasan prediksi |
| `/scheduler` | **Maintenance Scheduler** ⭐ | Rekomendasi slot, perbandingan slot_score, unit pengganti — pembeda utama |
| `/impact` | **Production Impact** | Loss breakdown vs planned, production loss avoided |

## Struktur

```
src/
  data/mockData.ts        # data sintetis (skenario DT-014) — ganti dengan API backend nanti
  components/             # Layout, StatCard, StatusChip
  pages/                  # 4 halaman dashboard
  theme.ts                # tema MUI light profesional
```

## Integrasi backend (nanti)

Ganti `src/data/mockData.ts` dengan pemanggilan endpoint:
`GET /api/equipment`, `GET /api/equipment/{id}`, `POST /api/predict`,
`GET /api/alerts`, `GET /api/production-plan`, `POST /api/schedule-maintenance`, `GET /api/recommendations`.
