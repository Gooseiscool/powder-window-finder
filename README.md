# PNW Backcountry Avy & Powder Lab

A full-stack Washington ski forecast and powder window finder powered by a zero-dependency Node.js backend that aggregates live weather, avalanche danger, mountain pass conditions, and SNOTEL telemetry — plus **Base / Mid-Mountain / Summit snow-type classification**.

## Tracked Resorts, NWAC Zones, SNOTEL & Passes

| Resort | Elev Band (ft) | NWAC Zone | NRCS SNOTEL | Road / Pass Feed |
| --- | --- | --- | --- | --- |
| Ski Bluewood | 4,545–5,670 | Blue Mountains (Non-NWAC) | Touchet (`824:WA:SNTL`) | North Touchet Rd (local) |
| Crystal Mountain | 4,400–7,012 | West Slopes South | Morse Lake (`642:WA:SNTL`) | Crystal to Greenwater SR 410 (+ Chinook closure) |
| Mt. Baker Ski Area | 3,500–5,089 | West Slopes North | Wells Creek (`909:WA:SNTL`) | Mt. Baker Hwy SR 542 |
| Stevens Pass | 4,061–5,845 | Stevens Pass | Stevens Pass (`791:WA:SNTL`) | Stevens Pass US 2 |
| The Summit at Snoqualmie | 2,610–5,420 | Snoqualmie Pass | Stampede Pass (`788:WA:SNTL`) | Snoqualmie Pass I-90 |
| Mission Ridge | 4,570–6,820 | East Slopes Central | Blewett Pass (`352:WA:SNTL`) | Blewett Pass US 97 |
| White Pass | 4,500–6,500 | West Slopes South | White Pass E.S. (`863:WA:SNTL`) | White Pass US 12 |
| Mt. Spokane | 3,818–5,889 | Northeast WA (Non-NWAC) | Quartz Peak (`707:WA:SNTL`) | Mt. Spokane Park Dr (local) |

## Features

- **Base / Mid-Mountain / Summit Snow-Type Classifier** — Fetches elevation-specific hourly and 7-day forecasts for all 24 resort elevation points (base, mid, summit) and classifies expected snow conditions (*Blower Powder*, *Dry Powder*, *Cascade Concrete*, *Wind-Affected Powder*, *Wind-Scoured / Slab*, *Wet / Slushy*, *Rain-on-Snow*, *Dust on Crust*, *Refrozen Crust*, *Soft / Spring Snow*, *Cold Chalk / Packed*, *Packed Powder / Firm*) alongside estimated snow-to-liquid ratio (SLR).
- **72-Hour Snow Evolution Timeline & Conditions Sheet** (`snowTimeline72h`) — Simulates 12 consecutive 6-hour blocks across Summit, Mid-Mountain, and Base with snowpack surface memory (cumulative fresh-snow buffer, melt-freeze crusts, *Preserved Powder*, and wind-packing). Displays an Apple Weather–style atmospheric frosted-glass UI with a horizontal 72-hour hourly strip (with predicted snow condition per hour), bento widgets (Powder Score bar, Wind dial, Feels Like, Freezing Level, NWAC danger), 7-day forecast rows with proportional temperature range bars, and an interactive **72-Hr Forecast Conditions sheet** with circular day pills, aligned snow-condition prediction strip, smooth chart (`Actual`, `Feels Like`, `Snowfall`, `Wind`, `Freezing Lvl`), hover snow-condition tooltips, and `6-Hr Snow Evolution` / `12-Hr Summary` toggle.
- **Live Backend Caching Proxy** (`src/server.js`) — In-memory TTL caching with in-flight deduplication and graceful stale/snapshot fallbacks:
  - Open-Meteo (10 min TTL)
  - NWAC / Avalanche.org (15 min TTL)
  - WSDOT Mountain Pass Reports (5 min TTL)
  - NRCS AWDB SNOTEL daily + hourly telemetry (30 min TTL)
- **8 Interactive Views** — Overview & Rankings, 72-Hr Forecast deep dive (Apple Weather Conditions sheet + 6-hr evolution & 12-hr summary), live SNOTEL Trends, Elevation & Depth estimator, Lapse & Freezing modeler, NWAC & WSDOT Passes (treeline danger + active avalanche problems + road restrictions), Backtest Lab with weight auto-tuner, and `localStorage`-backed Alert Rules.
- **Dark / Light Alpine Sky Modes** (defaults to dark frosted glass) and Imperial units (°F, in, ft, mph, mi).

## Architecture

- `src/server.js` — Node.js `http` server serving `public/`, `/health`, and `/api/dashboard`
- `src/aggregator.js` — Combines cached feeds, snow-type classifications, and fallback snapshots
- `src/snowClassifier.js` — Elevation-band snow-type classifier and freezing-level unit normalizer
- `src/feeds/` — `openMeteo.js`, `nwac.js`, `wsdot.js`, `snotel.js`
- `public/` — `index.html`, `styles.css`, `app.js`
- `tests/` — Unit and HTTP integration tests using `node:test`

## Running Locally

Requires Node.js 20+ (no `npm install` needed — zero external runtime dependencies):

```bash
npm start
```

Open `http://localhost:3000`. Run the test suite with:

```bash
npm test
```

## API Endpoints

- `GET /health` — Server status, uptime, last sync timestamp, and cache warmth
- `GET /api/dashboard` — Full aggregated payload for all 8 resorts (`?refresh=1` triggers a forced refresh with a 30-second cooldown)

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `PORT` | No | Listening port (defaults to `3000`; set automatically by Railway) |
| `WSDOT_ACCESS_CODE` | No | Optional free Traveler API access code from [wsdot.wa.gov/traffic/api/](https://wsdot.wa.gov/traffic/api/). When set, adds live pass temperatures from the WSDOT REST API; when unset, the server uses WSDOT's public GIS FeatureServer feed. |

## Data Sources & Attribution

- **Weather Forecasts:** [Open-Meteo](https://open-meteo.com/) (multi-elevation hourly & 7-day forecast; freezing level unit-normalized cleanly)
- **Avalanche Forecasts:** [Northwest Avalanche Center (NWAC)](https://nwac.us/forecasts/avalanche) via [Avalanche.org](https://api.avalanche.org/) (`map-layer/NWAC` + per-zone detail forecasts)
- **Snowpack Telemetry:** [NRCS AWDB REST API](https://wcc.sc.egov.usda.gov/awdbRestApi/) (SNOTEL daily & hourly depth, SWE, median, observed temp)
- **Mountain Passes:** [WSDOT Travel Information GIS FeatureServer](https://data.wsdot.wa.gov/arcgis/rest/services/TravelInformation/TravelInfoMtPassReports/FeatureServer/0) (or WSDOT REST API when `WSDOT_ACCESS_CODE` is configured)

> **Safety Notice:** Backcountry travel carries avalanche risk. This app is for trip planning only — always verify official forecasts at [nwac.us](https://nwac.us/forecasts/avalanche) and current road conditions at [wsdot.com](https://wsdot.com/travel/real-time/mountainpasses/) before departing.
