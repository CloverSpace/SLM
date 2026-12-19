# SLM 1.0

A no-build, single-page chat workspace for local language models. Choose an installed model in the composer, manage downloads in the **Models** tab, or start a **Temporary chat** that stays out of saved history. The app sends requests only when you submit a message, manage a model, or run a connection check, using the local endpoint configured in Settings. No API key is included and no paid request is sent during setup.

## Run locally

Open `index.html` in a recent browser, or serve this folder with Python:

```sh
python3 -m http.server 8080
```

Then visit `http://localhost:8080`. Tailwind CSS, IBM Plex Mono, Inter, and PDF.js are loaded from CDNs. Without a network connection the interface still opens; PDF text extraction shows an inline message when PDF.js is unavailable.

## Connect Ollama

1. Install and start [Ollama](https://ollama.com/), then pull the model or models you want to use:

   ```sh
   ollama pull lfm3
   ```

   SLM uses **LFM 3** (`lfm3`) by default. The Models page can install and select other catalog models.

2. Select a model in the composer. Open Settings from the **config** button at the bottom of the sidebar (or the gear on mobile), choose **Ollama (/api/chat)**, and use **Test connection** to check `/api/tags` and confirm the selected model tag is present.

The **Models** tab searches model names, companies, and tags, lists locally installed models at the top, installs through Ollama's streaming `/api/pull` endpoint, and removes through `/api/delete`. Model downloads stay in Ollama's local model store. Prism Bonsai entries pin the exact GGUF filename so the similarly named `Q2_0` and `PQ2_0` files cannot be confused. If the browser blocks requests, allow the app's origin through Ollama's `OLLAMA_ORIGINS` setting as described below.

Temporary chats are kept only in the current page's memory. Their messages, drafts, and attachments are not written to chat history or included in exports. Leaving or refreshing the page clears that temporary conversation.

3. If the browser blocks requests because the app and Ollama have different origins, allow the app origin with Ollama's `OLLAMA_ORIGINS` setting. For a local-only development session, a broad origin setting is:

   ```sh
   OLLAMA_ORIGINS="*" ollama serve
   ```

   On PowerShell, set the variable before starting Ollama:

   ```powershell
   $env:OLLAMA_ORIGINS="*"
   ollama serve
   ```

   Prefer a specific origin such as `http://localhost:8080` where your Ollama version accepts it. `file://` origins can be reported as `null`; using the local static server is more reliable.

SLM also supports local OpenAI-compatible servers such as llama.cpp, vLLM, LiteLLM, or Ollama's `/v1` compatibility endpoint. Select **OpenAI-compatible (/v1)** in Settings, enter the endpoint base URL (for example `http://localhost:11434/v1`), and set an optional key if your server requires one. The selected model's **API Model Tag** is sent with OpenAI-compatible requests.

## Shortcuts

- `Enter`: send the message
- `Shift + Enter`: add a newline
- `Ctrl/Cmd + K` or `Ctrl/Cmd + Shift + O`: start a new chat
- `/`: focus chat search when not typing in a field
- `Ctrl/Cmd + V`: paste an image from the clipboard
- `Esc`: close the attachment menu or mobile sidebar

## Configuration and local data

All operational settings are grouped at the top of `app.js` in `CONFIG`. Adjust attachment count and size caps, PDF page and text limits, total context budget, request timeout, persistence cap, starter prompts, and model system prompts there. The Settings dialog edits the backend URL/tag, protocol, generation settings, and optional key persistence.

Saved chats, pin state, modes, settings, and a text draft are stored in browser `localStorage` under the `slm_1_0_` prefix. Temporary chats do not use that storage. API keys are omitted unless **Remember key in localStorage** is enabled. If storage fills up, saved image previews are dropped first while text and attachment metadata remain. Use **Export all chats (JSON)** to save a local archive or **Clear local data** to remove browser data.

PDF files are parsed in the browser with PDF.js. Image attachments are sent as base64 image parts to the selected local protocol. The Markdown renderer escapes raw HTML; HTML code blocks open in a sandboxed side preview with scripts disabled. Drag the preview's left edge (or focus it and use the arrow keys, Home/End) to resize it, and use the expand button in its header to fill the workspace (Escape exits).

The inline Hugeicons are from the free Stroke Rounded set and are embedded locally as SVG paths, so the controls do not need an icon CDN.

### Hugeicons license

The inline SVG paths are from Hugeicons' free Stroke Rounded set.

```text
MIT License

Copyright (c) 2025 Hugeicons

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
