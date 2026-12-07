# BookChamp mockup

Clickable mockup exported from the Claude Design canvas: 41 screens, one `.dc.html` file each.
`support.js` is a small local runtime that renders them in a normal browser.

## Run

From the repository root:

```bash
cd mockup
python3 -m http.server 8080
open "http://localhost:8080/#Main.dc.html"   # macOS; or paste the URL into a browser
```

Stop the server with `Ctrl+C`. If port 8080 is taken, use any free port (e.g. `python3 -m http.server 9000`) and change the URL to match.

- http://localhost:8080 shows every screen, grouped by section. Click a caption to open that screen on its own.
- http://localhost:8080/#Main.dc.html opens present mode: one phone frame starting on Home. Links and buttons work, so you can click through the flow.

A local server is required because the screens load each other with `fetch`. Opening the files directly with `file://` won't work.
