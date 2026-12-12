# DEBIL-Tube UI refresh

This update refreshes the native app shell and extension surfaces while preserving the existing YouTube WebView, playback bridge, settings, library, downloads, feeds, and navigation logic.

## Visual changes

- Replaced the dark app-shell surface with a deeper midnight palette (`#090B12`) and a cleaner light surface (`#F4F6FA`).
- Standardized indigo accents across native and extension headers, toolbar pills and icon controls.
- Updated native and extension controls to a raised, softly shadowed surface with subtle dividers and clear pressed states.
- Kept toolbar layouts responsive and retained existing header position, auto-hide, split-view, and picture-in-picture behavior.

## Android usability

- Toolbar icon controls retain a 44 x 44 dp touch target.
- Safe-area and system-bar spacing remain driven by the existing inset APIs.
- The update does not add background services, permissions, trackers, or network dependencies.

## Branding and compatibility

- Visible product copy uses “DEBIL-Tube.”
- Internal compatibility identifiers remain unchanged, including Expo slugs, native module names, `window.NouTube*` globals, `noutube:*` protocols, package/database IDs, and existing paths.

## Validation

Run `bun run lint` and the relevant targeted test suite after changes. The previous lint run completed with 0 errors and 69 existing warnings.
