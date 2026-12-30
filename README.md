# PNW Backcountry Avy & Powder Lab

A single-file Washington ski forecast and powder window finder (`index.html`) covering 8 Washington ski areas paired with 8 verified NRCS SNOTEL stations, using Imperial units (°F, in, ft, mph, mi) with light/dark mode support.

## Tracked Resorts & SNOTEL Stations

| Resort | Region | Paired NRCS SNOTEL |
| --- | --- | --- |
| Ski Bluewood | Blue Mountains · SE WA | Touchet (5,520 ft) |
| Crystal Mountain | West Slopes South · Cascades | Morse Lake (5,400 ft) |
| Mt. Baker Ski Area | West Slopes North · N. Cascades | Wells Creek (4,040 ft) |
| Stevens Pass | West Slopes Central · Cascades | Stevens Pass (3,940 ft) |
| The Summit at Snoqualmie | West Slopes Central · I-90 | Stampede Pass (3,850 ft) |
| Mission Ridge | East Slopes Central · Wenatchee | Blewett Pass (4,240 ft) |
| White Pass | West Slopes South · US 12 | White Pass East Side (4,440 ft) |
| Mt. Spokane | Selkirk Range · NE Washington | Quartz Peak (4,710 ft) |

## Features

- **Overview & Rankings** — 72-hour weighted snow-state scoring model with live weight sliders, resort ticker, combined hourly weather strip, and a side-by-side trip-day comparison planner.
- **72-Hr Forecast** — Hourly snowfall, temperature, wind, freezing level vs. resort vertical band, and 12-hour summary windows.
- **SNOTEL Trends** — 7-day and 72-hour snow depth, SWE, temperature, and wind charts alongside the Washington reference network table.
- **Elevation & Depth** — Interactive elevation slider (2,500–7,500 ft) modeling snowpack depth, lapse-rate temperature, and snow phase across all resorts.
- **Lapse & Freezing** — Dry vs. moist adiabatic lapse-rate calculator and rain-snow line risk matrix.
- **NWAC & WSDOT** — Elevation-band avalanche danger ratings and mountain pass cards with links to official reports.
- **Backtest Lab** — Calibrates scoring weights and the "Go" threshold against 8 PNW storm regimes with one-click weight auto-tuning.
- **Alerts** — Custom threshold rules (snowfall, wind, freezing level, avalanche danger) persisted in `localStorage`.

## Running Locally

Open `index.html` directly in a browser, or serve the directory over HTTP:

```bash
python3 -m http.server 8000
```

or

```bash
npx serve .
```

Then visit `http://localhost:8000` (or the port printed by `serve`).

## Data Sources & Attribution

- **Weather Forecasts:** [Open-Meteo](https://open-meteo.com/) (live 72-hour forecast fetch attempted on load and refresh, with Dec 29, 2026 snapshot fallback)
- **Avalanche Forecasts:** [Northwest Avalanche Center (NWAC)](https://nwac.us/forecasts/avalanche) via the [Avalanche.org](https://api.avalanche.org/) public map-layer API (with snapshot fallback)
- **Snowpack Baselines:** NRCS SNOTEL station metadata and baseline snapshots
- **Mountain Passes:** [WSDOT Mountain Pass Reports](https://wsdot.com/travel/real-time/mountainpasses/) (snapshot data with direct live links)

> **Safety Notice:** Backcountry travel carries avalanche risk. Snapshot and modeled values are for planning only — always verify official forecasts at [nwac.us](https://nwac.us/forecasts/avalanche) and current road conditions at [wsdot.com](https://wsdot.com/travel/real-time/mountainpasses/) before departing.
