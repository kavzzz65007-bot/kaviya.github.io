# EcoLoop 🌱

**Smart Vehicle Emission Capture & Natural Conversion System**

EcoLoop is a concept web app for a device that captures vehicle exhaust (CO₂ and CO) at the source through a smart cartridge, converts it via a stationary microalgae unit into oxygen and biomass, and reports every reading — live — to a driver and fleet dashboard.

🔗 **Live pages:** `index.html` → `login.html` → `dashboard.html`

## Preview

| Page | Description |
|---|---|
| `index.html` | Public landing page — project overview, problem/solution, features, architecture, team, future scope |
| `login.html` | Sign-in page (demo auth — any email/password works) |
| `dashboard.html` | The EcoLoop app: live dashboard, AI analytics, vehicle monitoring, alerts, sustainability, reports, smart cartridge, mobile app, contact & support |

## Tech stack

- Plain **HTML / CSS / JavaScript** — no build step, no framework
- [Chart.js](https://www.chartjs.org/) (via CDN) for the analytics charts
- Google Fonts: `Chakra Petch` (display), `Inter` (body), `IBM Plex Mono` (data/mono)
- Session state stored in `localStorage` for the demo login flow

## File structure

```
ecoloop/
├── index.html       # Landing / marketing page
├── login.html        # Sign-in page
├── dashboard.html    # Main app (all dashboard sections)
├── style.css         # Shared design system & styles
├── app.js            # Login flow, session guard, live widgets, charts
├── logo.svg           # EcoLoop logo
└── README.md
```

## Running locally

No build tools required — just open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Features

- 📊 **Live Dashboard** — real-time CO₂, CO, exhaust temperature/pressure, cartridge status, carbon savings, eco score
- 🤖 **AI Analytics** — emission prediction, capture efficiency, eco driving score, fuel analysis, maintenance prediction, recommendations
- 🚗 **Vehicle Monitoring** — engine health, sensor connectivity, cartridge health with green/yellow/red status
- 🚨 **Alerts** — high emission/CO/temperature/pressure, cartridge full, sensor failure, device offline
- 🌱 **Sustainability** — CO₂ captured, oxygen produced, algal biomass, green score, trees equivalent, carbon credit estimate, UN SDGs (7, 9, 11, 12, 13)
- 📄 **Reports** — daily/weekly/monthly, carbon capture & vehicle performance, PDF/Excel export
- ⚙️ **Smart Cartridge** — health, remaining capacity, replacement reminders and history
- 📱 **Mobile App** — companion app feature summary
- 📞 **Contact & Support** — FAQ and feedback form

## Notes

This is a front-end demo/prototype. The dashboard uses simulated data (randomized within realistic ranges) rather than a live sensor feed or backend — swap the values in `app.js` for real API calls when connecting actual hardware.

## License

MIT
