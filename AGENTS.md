# AGENTS.md

## Cursor Cloud specific instructions

### What this repo is
- Single, self-contained static web app: the only source file is `index.html` ("Gemini Studio | AI Image Generator", UI in Brazilian Portuguese).
- No package manager, no build system, no backend, no dependencies to install. There is nothing to compile.

### Run (development)
- Serve the directory statically and open the page, e.g. from the repo root: `python3 -m http.server 8000` then open `http://localhost:8000/index.html`.
- Opening `index.html` as a `file://` also mostly works, but serve over HTTP to match browser behavior.

### Lint / test / build
- None exist. There are no linters, automated tests, or build steps configured in this repo. Do not expect `npm`/`make`/etc.

### Core functionality gotchas (non-obvious)
- Image generation calls Google's Generative Language REST API (Imagen 4.0) directly from the browser: `POST https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict`. It requires outbound internet AND a valid Gemini API key with Imagen enabled.
- The API key is entered in-app via the settings gear icon and stored in `localStorage` under `user_gemini_api_key` (see `getEffectiveKey()`). There is no server-side key; without a key, generation shows an alert and opens the settings modal.
- To demo the generation → gallery → history pipeline without a live/paid key, you can temporarily mock `window.fetch` for the `generativelanguage.googleapis.com` endpoint to return a `{ predictions: [{ bytesBase64Encoded }] }` payload. Do this in a throwaway copy (e.g. `demo_mock.html`), never by editing `index.html`, and delete it afterwards.
- The Firebase config + auth-token script and the `html-to-image`/screenshot `postMessage` code at the top of `index.html` are Google Gemini "Canvas" host boilerplate. The app's own logic does not use Firebase; do not treat it as a required service.
- Generated images and recent history persist in `localStorage` (`gemini_image_history`, capped at 6 items).
