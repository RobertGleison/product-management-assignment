# product-management-assignment
## Running the BookChamp mockup locally

The clickable prototype lives in [`mockup/`](mockup/). It needs a local web server (opening the files directly won't work):

```bash
cd mockup
python3 -m http.server 8080
open "http://localhost:8080/#Main.dc.html"   # macOS; or paste the URL into a browser
```

- `http://localhost:8080/#Main.dc.html`: present mode, one phone frame you can click through, starting on Home.
- `http://localhost:8080`: every screen at once, grouped by section.

Stop the server with `Ctrl+C`. If port 8080 is taken, use any free port (e.g. `python3 -m http.server 9000`) and change the URL to match. Fonts load from Google Fonts, so an internet connection is needed for the intended typography.
