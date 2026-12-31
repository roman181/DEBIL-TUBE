# DEBIL-TUBE auf iPhone

## Installation (Schritt für Schritt)

> Wichtig: Apple erlaubt keine direkte Installation wie bei Android.
> Die IPA ist **unsigned** und wird mit deiner eigenen Apple-ID signiert
> (Sideload). Kostenlos, aber die Signatur läuft nach **7 Tagen** ab und
> muss dann erneuert werden (Refresh). Kein Jailbreak nötig.

### 1. IPA herunterladen

- Release-Seite: https://github.com/roman181/DEBIL-TUBE/releases/tag/debil-tube-v0.7.14
- Datei: `DEBIL-TUBE-0.7.14-unsigned.ipa`
- Direkt auf dem iPhone oder auf dem PC herunterladen.

### 2. Entwicklermodus einschalten (einmalig)

1. iPhone: **Einstellungen → Datenschutz & Sicherheit → Entwicklermodus**
2. Einschalten, iPhone startet neu, danach mit **Aktivieren** bestätigen.

### 3. Installieren – eine Variante wählen

**A) SideStore (empfohlen, danach ohne PC)**

1. SideStore nach Anleitung von https://sidestore.io installieren
   (einmalig mit PC/Mac, danach läuft der Refresh auf dem iPhone).
2. SideStore öffnen, mit deiner Apple-ID anmelden.
3. **My Apps → +** → heruntergeladene IPA auswählen.
4. Signierung/Installation abwarten, DEBIL-TUBE erscheint auf dem Homescreen.

**B) AltStore (mit PC/Mac)**

1. AltServer auf PC/Mac installieren: https://altstore.io
2. iPhone per Kabel verbinden, AltStore auf dem iPhone installieren.
3. AltStore öffnen → **My Apps → +** → IPA auswählen.
4. Apple-ID eingeben, Installation abwarten.
5. Zum Erneuern nach 7 Tagen: iPhone und PC im selben WLAN, AltServer läuft.

**C) Sideloadly (Windows/Mac, Kabel)**

1. Sideloadly installieren: https://sideloadly.io
2. iPhone per Kabel verbinden, IPA in Sideloadly ziehen.
3. Apple-ID eingeben, **Start** klicken, Installation abwarten.

### 4. App vertrauen (falls nötig)

Wenn beim ersten Start „Nicht vertrauenswürdiger Entwickler“ erscheint:
**Einstellungen → Allgemein → VPN & Geräteverwaltung** → deine Apple-ID
auswählen → **Vertrauen**.

### 5. Nach 7 Tagen erneuern

- SideStore/AltStore öffnen → **Refresh All** (bei AltStore muss AltServer
  im selben WLAN laufen).
- Ohne Refresh startet die App nicht mehr, Daten bleiben aber erhalten.

### Fehlerbehebung

- **„App konnte nicht installiert werden“:** alte DEBIL-TUBE-Version löschen,
  iPhone neu starten, erneut installieren. Kostenlose Apple-ID: max. 3
  Sideload-Apps gleichzeitig.
- **Signierung schlägt fehl:** Apple-ID/Passwort prüfen, ggf. App-spezifisches
  Passwort unter https://appleid.apple.com erstellen.
- **Bundle-ID:** `de.debil.tube` – nicht ändern, sonst keine Updates.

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

<!-- IPA rebuild trigger 2026-12-31 -->
