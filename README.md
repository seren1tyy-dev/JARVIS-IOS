# J.A.R.V.I.S. — Personal AI for iPhone

A free, installable web-app dashboard designed for iPhone, with a futuristic dark-blue interface, local memory, voice features where supported, and quick actions.

## Install
See [the installation guide](docs/INSTALL.md). Once GitHub Pages is enabled, open:
https://seren1tyy-dev.github.io/JARVIS-IOS/app/

In Safari, choose **Share → Add to Home Screen**.

## Current features
- Responsive standalone-style dashboard and app manifest.
- Text command console with basic local commands.
- Browser speech recognition and speech synthesis where supported.
- Local browser memory for user-provided notes.
- Quick links to Spotify, Calendar, Reminders, Notes, weather and search.
- Offline app-shell cache after first successful load.

## Honest limitations
This is a web app, not a native iOS app and not a system-level agent. It cannot control every iPhone feature, run an always-listening background assistant, or guarantee that every app URL scheme works. Voice recognition depends on browser support. The advanced AI button opens ChatGPT separately; it does not embed ChatGPT or sync its conversations with JARVIS.

No paid API key or backend is required for the current prototype. ChatGPT use remains subject to the user's plan and limits.

## Privacy
The JARVIS memory is stored in browser local storage on the device. Clearing website data may erase it. Do not store passwords, API keys, or highly sensitive information. See [PRIVACY.md](docs/PRIVACY.md).

## Native actions
For deeper iPhone integration, follow [the Shortcuts guide](docs/SHORTCUTS.md). iOS requires user approval and does not allow a web page to silently install shortcuts or gain unrestricted access.

## Project structure
- `app/` — web app
- `docs/` — install, shortcuts and privacy documentation
- `shortcuts/` — shortcut blueprints
- `.github/workflows/` — basic CI validation

MIT License.
