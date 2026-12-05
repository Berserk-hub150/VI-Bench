# VI-Bench

**Measure. Compare. Prove it.** Seven local-first performance and evidence tools in one static web application. No accounts, proprietary game assets, backend or external uploads. Independent of Rockstar Games, Take-Two and PortWatch VI.

## Run

Python 3: `python -m http.server 8000`, then open `http://localhost:8000`. Or enable GitHub Pages from `main` / root. Web Crypto requires localhost or HTTPS. No npm dependencies.

| Module | What it does |
|---|---|
| VI-Bench | CSV frame time/FPS analysis, duration, 1% and 0.1% lows, percentiles and stutter counts |
| VI-Evidence | Hardware and software metadata, methodology, SHA-256 manifests |
| VI-CrashLens | Keyword-based log classification and optional log comparison |
| VI-VRAM | CSV memory analysis, peak, p95 and configured budget |
| VI-Regression | Baseline/candidate metrics and relative changes |
| VI-SafeCheck | File signature heuristics, entropy, suspicious extensions and hash |
| VI-VisualDiff | Same-resolution RGBA pixel comparison, MAE, RMSE and heatmap |

## Data and methodology

Use logs you own or may analyze. CSV columns are selected manually; units must be specified. FPS values are assumed to be per-frame instantaneous samples, not interval averages. Average FPS = 1000 / mean frame duration in milliseconds. 1% low and 0.1% low = reciprocal of mean slowest 1% and 0.1% frame durations (rounded up to at least one frame). Stutter = duration strictly above user-defined threshold; not a universal definition. Invalid/nonpositive frame times are dropped. Charts are sampled for display; calculations use all valid values. Comparison does not establish statistical significance. VRAM budget uses MiB. Evidence hashes identify bytes, not truthfulness. Crash indicators are not verified causes. SafeCheck is not antivirus and never executes samples. VisualDiff compares decoded pixels, not perceptual similarity. Files and reports can contain private information; review before sharing.

Synthetic sample CSVs in `examples/` are not real GTA VI measurements. File limits: CSV/log 16 MiB, general files 64 MiB each, evidence 128 MiB aggregate, images 16 megapixels. No leaked game content, unofficial binaries, access-control bypasses or game integration. No promise of acceptance into any third-party toolkit.

## Test

`node --test tests/*.test.mjs` (Node 20+). Browser integration should be verified separately.

MIT license.
