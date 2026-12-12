# DEBIL-Tube – Style 1: Cyberpunk Neon

## Design
- Dark palette: near-black plum surfaces with neon magenta/pink accents.
- Light palette: soft white/pink surfaces with deep magenta accents.
- Header, toolbar pills and icon controls use the Cyberpunk Neon accent system.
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
Source changes were reviewed. A full Expo/Gradle build and device runtime test were not run because project dependencies are not installed in this workspace.
