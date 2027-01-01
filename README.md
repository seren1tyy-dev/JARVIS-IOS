# J.A.R.V.I.S. for iOS

A free, privacy-conscious personal assistant starter project for iPhone, built around Apple Shortcuts and the apps already available on iOS.

> **Reality check:** iOS does not allow a third-party shortcut or web page to control every app or run an always-listening background agent. JARVIS uses user-triggered actions, supported URL schemes, Shortcuts, and explicit permissions. ChatGPT voice is opened for conversation; starting its microphone session automatically is not guaranteed.

## What is included

- A dark blue command dashboard that can be added to the Home Screen.
- A practical setup guide for Apple Shortcuts on iOS 26.
- Safe, user-confirmed workflows for Spotify, Calendar, Reminders, Notes, weather and web search.
- A privacy and permissions guide.
- A roadmap for expanding the assistant without paid API keys.

## Quick start

1. Open `app/index.html` in Safari (or enable GitHub Pages for this repository).
2. Add the page to the Home Screen using Safari's Share menu → Add to Home Screen.
3. Follow [the iOS Shortcuts setup guide](docs/SHORTCUTS.md).
4. Create a shortcut named **JARVIS** and add it to Siri / the Home Screen.
5. Review [privacy and limitations](docs/PRIVACY.md).

## Project structure

```
app/             Home-screen dashboard (HTML/CSS/JS)
docs/            Setup, workflows, privacy and troubleshooting
shortcuts/       Shortcut recipes and action-by-action blueprints
.github/         Issue templates and CI
```

## Free-by-design

The project does not require an OpenAI API key, paid backend, server, or subscription. The ChatGPT app can be used separately for voice conversations, subject to the free plan's limits. Optional external services may have their own terms and limits.

## Security

Never put API keys, passwords, session cookies, or private tokens in this repository or in client-side JavaScript. JARVIS should ask before sending messages, deleting data, making purchases, or changing important settings.

## License

MIT. See [LICENSE](LICENSE).
