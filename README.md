<p align="center">
  <img src="docs/images/banner.png" alt="DEBIL-TUBE – PLATIN ABO" width="100%">
</p>

<h1 align="center">▶ DEBIL-TUBE – PLATIN ABO</h1>

<p align="center">
  <b>Dein Video. Deine Musik. Keine Werbung.</b><br>
  YouTube &amp; YouTube Music in einer App – im Premium Chrome Design.
</p>

<p align="center">
  <a href="https://github.com/roman181/DEBIL-TUBE/releases/tag/debil-tube-v0.7.14"><img alt="Download" src="https://img.shields.io/badge/⬇_DOWNLOAD-0.7.14-DC2626?style=for-the-badge"></a>
  <img alt="Android" src="https://img.shields.io/badge/Android-Handy_%2B_TV-3DDC84?style=for-the-badge&logo=android&logoColor=white">
  <img alt="iPhone" src="https://img.shields.io/badge/iPhone-IPA-000000?style=for-the-badge&logo=apple&logoColor=white">
  <a href="LICENSE"><img alt="AGPL-3.0" src="https://img.shields.io/badge/Lizenz-AGPL--3.0-52525B?style=for-the-badge"></a>
</p>

---

## 📱 Das Interface

<table>
  <tr>
    <td align="center"><img src="docs/images/interface-start.png" alt="DEBIL-TUBE Start" width="100%"><br><b>🏠 Start</b><br>Für dich – ohne Werbung</td>
    <td align="center"><img src="docs/images/interface-player.png" alt="DEBIL-TUBE Player" width="100%"><br><b>▶ Player</b><br>Hintergrund &amp; PiP</td>
    <td align="center"><img src="docs/images/interface-musik.png" alt="DEBIL-TUBE Musik" width="100%"><br><b>♪ Musik</b><br>YouTube Music inklusive</td>
    <td align="center"><img src="docs/images/interface-bibliothek.png" alt="DEBIL-TUBE Bibliothek" width="100%"><br><b>▤ Bibliothek</b><br>Downloads &amp; Verlauf lokal</td>
  </tr>
</table>

> Werbebilder des DEBIL-TUBE Interface im Premium Chrome Design.

---

## ⬇️ Jetzt herunterladen

<p align="center">
  <img src="docs/images/download.png" alt="DEBIL-TUBE Download" width="100%">
</p>

| Gerät | Download | So geht's |
|---|---|---|
| 📱 **Android Handy** | [**APK arm64**](https://github.com/roman181/DEBIL-TUBE/releases/download/debil-tube-v0.7.14/DEBIL-TUBE-0.7.14-arm64.apk) | APK öffnen → installieren → fertig |
| 📺 **Android TV** | [TV-APK im Release](https://github.com/roman181/DEBIL-TUBE/releases/tag/debil-tube-v0.7.14) | Auf TV kopieren → installieren → im Launcher starten |
| 🍎 **iPhone** | [IPA im Release](https://github.com/roman181/DEBIL-TUBE/releases/tag/debil-tube-v0.7.14) | Sideload mit Apple-ID → [Schritt für Schritt](docs/ios.md) |

**Version:** `0.7.14` · **Paket:** `de.debil.tube` · **Kein Login nötig**

---

## ✨ Platin Funktionen

<p align="center">
  <img src="docs/images/features.png" alt="DEBIL-TUBE Platin Funktionen" width="100%">
</p>

|  | Funktion |  | Funktion |
|---|---|---|---|
| 🚫 | **Keine Werbung** + SponsorBlock | 🔇 | **Hintergrundwiedergabe** + PiP |
| 🎵 | **YouTube Music** in derselben App | 😴 | **Sleep-Timer** |
| 📚 | **Bibliothek ohne Login** | ⬇️ | **Downloads** offline |
| 📡 | **RSS-Kanäle** ohne Konto | 🙈 | **Shorts/Kommentare** ausblenden |
| 🚷 | **Blocklisten** Kanal &amp; Keyword | 💬 | **Live-Chat** + Original-Audio |
| 🌍 | **Kommentarübersetzung** on-device | 🎨 | **Eigenes CSS** &amp; Userscripts |

---

## 🎨 Premium Chrome

<p align="center">
  <img src="docs/images/design.png" alt="DEBIL-TUBE Premium Chrome Design" width="100%">
</p>

| Farbe | Code | Verwendung |
|---|---|---|
| ⬛ Anthrazit | `#08090B` | Hintergrund |
| ◼️ Karte | `#17181C` | Karten &amp; Flächen |
| ⬜ Chrome | `#A1A1AA` | Silber-Schrift &amp; Ränder |
| 🟥 Platin Rot | `#DC2626` | Play- &amp; Fortschritts-Akzente |

<p align="center">
  <img src="assets/images/icon.png" alt="DEBIL-TUBE PLATIN ABO Icon" width="180">
</p>

Eigenes **PLATIN ABO** Icon auf App, Splash, Startseite, Benachrichtigung und Profil.

---

## 🚀 Installation in 1 Minute

### 📱 Android
1. [APK herunterladen](https://github.com/roman181/DEBIL-TUBE/releases/download/debil-tube-v0.7.14/DEBIL-TUBE-0.7.14-arm64.apk)
2. Datei öffnen, Installation erlauben
3. Starten – kein Login, keine Werbung

### 📺 Android TV
1. TV-APK aus dem [Release](https://github.com/roman181/DEBIL-TUBE/releases/tag/debil-tube-v0.7.14) auf den TV kopieren
2. Installieren, DEBIL-TUBE erscheint im TV-Launcher

### 🍎 iPhone
Unsigned IPA per SideStore/AltStore/Sideloadly mit eigener Apple-ID
installieren (kostenlos, 7-Tage-Refresh): **[Anleitung öffnen](docs/ios.md)**

---

## 🛠️ Selbst bauen

```bash
git clone https://github.com/roman181/DEBIL-TUBE.git -b debil-tube
cd DEBIL-TUBE
bun install && bun bundle:es

# Android
bun expo prebuild -p android --clean --no-install
cd android && ./gradlew assembleFullRelease

# iPhone (unsigned IPA)
bun expo prebuild -p ios --clean --no-install
cd ios && pod install
```

Automatische Builds: [APK-Workflow](.github/workflows/debil-tube-apk.yml) ·
[IPA-Workflow](.github/workflows/debil-tube-ipa.yml)

---

## ℹ️ Über das Projekt

DEBIL-TUBE ist ein Fork von [NouTube](https://github.com/nonbili/NouTube)
mit eigenem Namen, PLATIN-ABO-Icon und Premium-Chrome-Design.
Die App umhüllt `m.youtube.com` und `music.youtube.com` in einer WebView,
blockiert Werbung und steuert Hintergrundwiedergabe nativ.
Nicht mit YouTube oder Google verbunden.

## 📄 Lizenz

[AGPL-3.0](LICENSE) – Quellcode bleibt öffentlich verfügbar.

<p align="center"><b>▶ DEBIL-TUBE – PLATIN ABO</b><br>Dein Video. Deine Musik. Keine Werbung.</p>
