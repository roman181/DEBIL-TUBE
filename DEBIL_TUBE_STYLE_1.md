# DEBIL-Tube — Style 1: Indigo Midnight

## Design
- Dark palette: midnight surfaces (`#090B12`) with indigo accents (`#6366F1`) and restrained blue highlights.
- Light palette: soft cool surfaces (`#F4F6FA`) with deep indigo accents.
- Header, toolbar pills, icon controls and extension surfaces use the shared indigo accent system.
- Existing navigation, player, downloads, history, feeds, settings and playback logic remain unchanged.

## Theme behavior
The app already supports three appearance modes in Settings → Appearance → Theme:
- System: follows Android system appearance automatically (automatic switching).
- Dark: forces dark appearance.
- Light: forces light appearance.

The selected theme remains persisted in app settings. On Android, the default is System.

## Android notes
The native app keeps its existing Android package ID, permissions, deep links and native modules. This update changes presentation only; it does not replace YouTube playback or download implementations.

## Validation
Native and extension source were reviewed for stale pink, magenta and fuchsia toolbar accents. Targeted validation should include lint, formatting, and relevant unit tests; use the Bun workspace scripts for final verification.
