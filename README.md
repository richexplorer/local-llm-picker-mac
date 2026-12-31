# Local LLM Picker for Mac

A tiny, free, open-source (MIT) Mac app. Choose your Mac's unified memory (or a GPU's VRAM), a use case, a
context length and a quantization, and it lists the small open-weight models that fit, with a memory
estimate for each: **weights + KV cache + runtime**.

It's the desktop version of the **[Local LLM picker on shubhamnigam.com](https://www.shubhamnigam.com/tools/local-llm-picker)**,
with the same dataset and the same estimator. That page also has the full method, sources and FAQ.
Built by [Shubham Nigam](https://www.shubhamnigam.com).

- Works fully offline. The app blocks all network requests, so nothing you select leaves your Mac. Links open in your browser.
- 25 open-weight models from 0.9B to 36B parameters (Qwen3.5/3.6/3.8, Gemma 4, gpt-oss-20b, Ministral 3, Devstral Small 2,
  Granite 4.2, Olmo 3, LFM, Nemotron 3 Nano, Marlin-4B, SmolLM3). Every entry links to its Hugging Face model card
  and to the GGUF file its size came from, and carries a "last verified" date (currently 2026-12-30).

> **Unsigned build.** The app isn't signed or notarized with an Apple Developer ID. On first launch macOS
> Gatekeeper will block it: right-click the app → **Open**, or allow it in System Settings → Privacy & Security.
> If you'd rather not run unsigned software, use the [web version](https://www.shubhamnigam.com/tools/local-llm-picker)
> or build it yourself from source (below).

## How the estimate works

- **Weights:** the real GGUF file size (Q4_K_M, Q8_0 or BF16) on Hugging Face. If no file exists, parameters × bits
  per weight, using the figures measured in llama.cpp's [quantize README](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md).
- **KV cache:** from each model's `config.json`. Full-attention layers grow with context; sliding-window layers are capped at their window.
  Linear-attention, convolution and Mamba layers are not counted.
- **Budget:** on a Mac, RAM × the GPU share you set (macOS's default cap is roughly 70–75%). On a GPU, the full VRAM.
  CPU only: RAM minus 4 GB.

**Check before you rely on it:** your runtime's real memory use (llama.cpp, LM Studio, Ollama and MLX differ), your
context length, and whether the model is any good at your task.

## Run from source

Requires Node.js 20+ on macOS (Apple Silicon or Intel).

```sh
npm install          # downloads Electron (~100 MB)
npm start
```

## Build a .app

```sh
npm run package      # uses @electron/packager; output in dist/ (arm64 + x64, unsigned)
```

To sign and notarize, you need an Apple Developer ID. See Electron's
[code signing guide](https://www.electronjs.org/docs/latest/tutorial/code-signing).

## Tests (no Electron binary needed)

```sh
npm test             # loads the dataset and renderer with plain Node
```

## Keep in sync with the website

The estimator (`renderer/llm-picker.js`) and the dataset (`renderer/data.js`) are copied from the website repo:

```sh
node scripts/sync-from-site.mjs ../shubhamnigam-fe
```

## Project layout

```
main.cjs              Electron main process (sandboxed renderer served from app://, external links open in the browser)
renderer/index.html   UI (strict CSP, no remote content)
renderer/app.js       UI wiring + pure renderResults()
renderer/llm-picker.js  estimator (synced from the site)
renderer/data.js      dataset (synced from the site)
test/                 node:test checks
```

## License

MIT © Shubham Nigam. Model names belong to their owners. Each model has its own license, shown in the app.
