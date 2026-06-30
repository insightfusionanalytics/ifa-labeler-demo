# IFA Labeler (prototype)

Interactive prototype of the IFA video-labeling surface. The entire app lives in
[`index.html`](index.html) — it is self-contained, has no build step, and sends
nothing to a server. Load any video URL to try it.

## What it does

- Load a clip by URL into an in-browser video player.
- Mark **in** / **out** frames at the current playhead into the active segment row.
- Annotate each contiguous segment with an action verb + object and a per-hand
  action (left / right) from the controlled IFA vocabulary.
- Export the rows plus interaction telemetry as JSON matching the engine schema.

> Mark-in/out captures the current playhead frame as a UX demo only — in this
> prototype it does not prove a frame was actually watched. Frame provenance is
> enforced server-side in production.

## Run it

The app is a single static file, so any static server works.

### With Node (no dependencies)

```bash
npm start          # serves on http://localhost:8000
# or pick a port:
node server.js 3000
```

### With Python (no install)

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000> in a browser.

### Or just open the file

Opening `index.html` directly in a browser works too, though serving over HTTP
better matches how the tool is loaded in production (and avoids any
`file://` cross-origin quirks when loading remote video URLs).
