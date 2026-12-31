# DEBIL-TUBE auf iPhone

## Variante A – Unsigned IPA sideloaden (kostenlos)

Die Release-IPA `DEBIL-TUBE-0.7.14-unsigned.ipa` ist **nicht signiert** und muss
lokal mit deiner Apple-ID signiert werden. Geeignete Tools:

| Tool | Plattform | Hinweis |
|------|-----------|---------|
| **AltStore** / **SideStore** | macOS/Windows/Linux | 7-Tage-Refresh, kostenloses Apple-ID-Konto |
| **Sideloadly** | macOS/Windows | einmalige Signierung |
| **TrollStore** | iOS 14–17 (nur ARM64e) | permanente Signierung ohne Refresh |

Schritte mit AltStore:

1. IPA herunterladen.
2. AltStore öffnen → **+** → IPA auswählen.
3. Apple-ID angeben, Signierung abwarten.
4. Bundle-ID bleibt `de.debil.tube`.

## Variante B – TestFlight (signiert)

Für TestFlight muss die App mit einem **Apple Developer Team** signiert werden.
`app.config.ts` referenziert bereits `appleTeamId: NXW8RMPV8L` – setze für eigene
Builds deine eigene Team-ID ein.

```bash
bun expo prebuild -p ios --clean
cd ios && pod install
bundle exec fastlane ios beta
```

Erforderliche Secrets (GitHub Actions):

- `APPLE_ID` – Apple-ID
- `APPLE_APP_SPECIFIC_PASSWORD` – App-spezifisches Passwort
- `APPLE_TEAM_ID` – 10-stellige Team-ID
- `CSC_LINK` / `CSC_KEY_PASSWORD` – signiertes `.p12`
- `ASC_KEY_ID` / `ASC_ISSUER_ID` / `ASC_KEY_CONTENT` – App Store Connect API Key

## Variante C – Eigenbau aus dem Quellcode

```bash
git clone https://github.com/roman181/DEBIL-TUBE.git -b debil-tube
cd DEBIL-TUBE
bun install
bun expo prebuild -p ios --clean
cd ios && pod install
xcodebuild -workspace DEBIL-TUBE.xcworkspace \
  -scheme DEBIL-TUBE -configuration Release \
  -sdk iphoneos archive CODE_SIGNING_ALLOWED=NO
```

## Bekannte Einschränkungen der unsigned IPA

- Kein Push (Background-Task-Feature `expo-notifications` bleibt funktionslos).
- Kein iCloud/App-Group-Sharing – der Share-Extension-Eintrag in
  `app.config.ts` ist bewusst deaktiviert (siehe Kommentar `group.jp.nonbili.noutube`).
- Mikrofon-Berechtigung (Voice-Search) wird erst beim ersten Start abgefragt.

## Support

Issues bitte auf GitHub mit Label `[ios]`.
