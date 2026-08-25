# Feature 3: PNG export

## Summary

Added high-resolution PNG export for the current certificate. The browser sends
controlled form values to `POST /api/export/png`; the server validates the
request, renders the shared certificate markup with Puppeteer, and returns a
landscape PNG download.

## Scope delivered

- Added full `puppeteer` as a production dependency.
- Configured the repository-local `.cache/puppeteer` browser cache.
- Added a shared escaped certificate markup renderer used by the preview and
  export route.
- Added a singleton Puppeteer browser with a two-render queue and per-request
  page cleanup.
- Added safe `400` validation and generic `500` render failure responses.
- Added the `Export PNG` control with loading, disabled, download, and error
  states.
- Kept export transient, with no persistence, history, PDF, or brand settings.

## Verification

- `npm run lint` passed.
- `npm run build` passed and registered `ƒ /api/export/png`.
- Invalid request returned `400` with a safe JSON error.
- Realistic request returned `200 image/png` with the expected attachment header.
- Normal, empty, and long values returned non-empty `1640 x 1160` PNG files.
- The live page included the `Export PNG` control.
- Playwright click automation was unavailable because its browser binary was not
  installed; no browser runner was added mid-feature.

## How to try it

Run `npm run dev -- --hostname 0.0.0.0`, open `http://localhost:3000`, edit the
certificate fields, and select `Export PNG`. A `certificate.png` download should
start without leaving the page. Empty fields should export using the template
fallback values.
