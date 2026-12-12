# NouTube UI refresh

This update refreshes the native app shell while preserving the existing YouTube WebView, playback bridge, settings, library, downloads, feeds, and navigation logic.

## Visual changes

- Replaced the dark app-shell surface with a deeper midnight palette (`#090B12`) and a cleaner light surface (`#F4F6FA`).
- Updated the native toolbar to a raised, softly shadowed surface with a subtle divider.
- Restyled toolbar icon controls as rounded, touch-friendly surfaces with clear pressed states.
- Kept the toolbar layout responsive and retained existing header position, auto-hide, split-view, and picture-in-picture behavior.

## Android usability

- Toolbar icon controls retain a 44 x 44 dp touch target.
- Safe-area and system-bar spacing remain driven by the existing inset APIs.
- The update does not add background services, permissions, trackers, or network dependencies.

## Validation note

The source archive does not include installed JavaScript dependencies, and this environment does not have Bun installed. A full Expo/Android build and lint run therefore could not be completed here.
