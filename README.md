# J.A.R.V.I.S. — Personal AI for iPhone

JARVIS is an installable iPhone web app with a futuristic interface, Gemini-powered assistant, voice input, local memory, image analysis and an autonomous task panel.

## Install

1. Enable GitHub Pages for the repository using the `main` branch and `/(root)`.
2. Open https://seren1tyy-dev.github.io/JARVIS-IOS/app/ in Safari.
3. Choose **Share → Add to Home Screen**.

See [the full installation guide](docs/INSTALL.md).

## Features

- **Gemini assistant:** natural-language conversations and bounded tool calls.
- **Voice:** browser speech recognition where supported, with an iOS Shortcuts fallback.
- **Voice response:** French speech synthesis where supported.
- **Vision:** select or capture an image and ask Gemini to describe or analyze it.
- **Autonomous missions:** ask JARVIS to plan a multi-step request and use its available tools.
- **Task list:** create and complete local tasks; tasks persist in this browser.
- **Due notifications:** notifications for overdue tasks while the app is running and only after permission is granted. Background delivery is not guaranteed.
- **Local memory:** save, inspect, export and delete user-provided notes.
- **Link inspection:** local URL heuristics flag a few suspicious URL patterns; this is not a reputation service or malware scan.
- **Smart Home shortcut:** opens the iOS Shortcuts app so a user-configured Home scene shortcut can be run.
- **Offline shell:** app assets are cached after a successful first load.

## Configure Gemini

Open **⚙ Settings**, paste a Gemini API key created in Google AI Studio and tap **CONNECTER**. The key is stored in this browser's local storage and sent directly to Google's Gemini API from the device.

**Security note:** a key embedded in a client-side web app is accessible to the browser and anyone with access to the device/browser profile. Do not use this deployment for a public multi-user service or store sensitive information in prompts. A production deployment should proxy API calls through a secured backend.

## iOS limitations

JARVIS is a web app, not a native iOS system agent. iOS does not allow it to control every app, access all device data, or run unrestricted background tasks. App URL schemes may vary. Voice recognition and notifications depend on iOS/browser support. Web push notifications on iPhone generally require an installed Home Screen web app and explicit permission. Due notifications are checked while the page is open; they are not guaranteed when the app is closed.

HomeKit is not directly integrated. The Home tile opens Shortcuts; create and authorize a shortcut that runs a Home scene yourself.

## Privacy

Memory and tasks are stored locally in browser storage. Image analysis and Gemini prompts are sent to Google's API. Do not send passwords, banking details, health information or other secrets. See [the privacy guide](docs/PRIVACY.md).

## Project structure

- `app/` — web app
- `docs/` — installation, privacy and iOS Shortcuts guides
- `shortcuts/` — shortcut blueprints
- `.github/workflows/` — CI validation

MIT License.
