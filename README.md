<h1 align="center">QuantAnalytics</h1>

<p align="center">
  <strong>Privacy-first web and product analytics for the Quantrinity ecosystem</strong><br />
  Hosted at <a href="https://analytics.quantrinity.in">analytics.quantrinity.in</a> · Forked from <a href="https://github.com/umami-software/umami">umami-software/umami</a> (MIT)
</p>

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="MIT License" /></a>
  <a href="./REPO_MANIFEST.json"><img src="https://img.shields.io/badge/port-3029-0ea5e9.svg" alt="Port 3029" /></a>
  <a href="https://analytics.quantrinity.in"><img src="https://img.shields.io/badge/domain-analytics.quantrinity.in-10b981.svg" alt="Domain" /></a>
</p>

---

## Overview

**QuantAnalytics** is Quantrinity's standalone, cookie-free web and product analytics platform (ADR-029). It is built on the MIT-licensed [`umami-software/umami`](https://github.com/umami-software/umami) codebase with Quantrinity branding, QuantID OIDC configuration, and privacy-hardened defaults while preserving full compatibility with standard tracking endpoints (`/api/send`, `/api/batch`, `/api/record`, `/script.js`, `/recorder.js`).

## Key Defaults & Privacy Hardening

- **Default Web Port:** `3029` (see `REPO_MANIFEST.json` and `.env.quantrinity.example`)
- **Primary Domain:** `https://analytics.quantrinity.in`
- **Identity Provider:** `QUANTID_ISSUER=https://id.quantmail.in/oidc`
- **No Phone-Home Telemetry:** Upstream telemetry pixels and build pings are disabled by default (`DISABLE_TELEMETRY=1`, `DISABLE_UPDATES=1`).
- **DNT / GPC Enforcement:** Server-side ingestion on `/api/send` honors `DNT: 1` and `Sec-GPC: 1` headers when `RESPECT_DNT=1`.
- **Compatible Tracking Surface:** Existing tracker scripts (`script.js`), headers (`x-umami-cache`, `x-umami-share-token`), and `/api/send` payloads remain compatible.

## Getting Started

### Requirements

- Node.js 22+ (`>=20.19`)
- `pnpm` (`12.3.4`)
- PostgreSQL 12.14+ (and optional ClickHouse / Redis)

### Local Setup

```bash
cp .env.quantrinity.example .env
pnpm install
pnpm run build
PORT=3029 pnpm run start:env
```

The service listens on `http://localhost:3029` when `PORT=3029` is set.

## Configuration

See [`.env.quantrinity.example`](./.env.quantrinity.example) for required and recommended environment variables:

| Variable | Default / Example | Purpose |
| --- | --- | --- |
| `PORT` | `3029` | QuantAnalytics HTTP port |
| `QUANTID_ISSUER` | `https://id.quantmail.in/oidc` | QuantID OIDC issuer |
| `RESPECT_DNT` | `1` | Skip event persistence when `DNT: 1` or `Sec-GPC: 1` is sent |
| `DISABLE_TELEMETRY` | `1` | Disable upstream installation telemetry |
| `DISABLE_UPDATES` | `1` | Disable upstream update check requests |

## License & Attribution

QuantAnalytics is licensed under the **MIT License** ([`LICENSE`](./LICENSE)).
Upstream attribution and license notices are preserved in [`NOTICES.txt`](./NOTICES.txt).
