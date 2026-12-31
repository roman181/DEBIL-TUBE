<p align="center">
  <img src="docs/images/banner.png" alt="DEBIL-TUBE – PLATIN ABO" width="100%">
</p>

<h1 align="center">DEBIL-TUBE – PLATIN ABO</h1>

<p align="center">
  <b>YouTube &amp; YouTube Music in einer App.</b><br>
  Premium Chrome Design, keine Werbung, kein Login nötig.
</p>

<p align="center">
  <a href="https://github.com/roman181/DEBIL-TUBE/releases/tag/debil-tube-v0.7.14"><img alt="Release" src="https://img.shields.io/badge/Release-0.7.14-DC2626?style=for-the-badge"></a>
  <a href="https://github.com/roman181/DEBIL-TUBE/tree/debil-tube"><img alt="Branch" src="https://img.shields.io/badge/Branch-debil--tube-17181C?style=for-the-badge"></a>
  <img alt="Android" src="https://img.shields.io/badge/Android-APK-3DDC84?style=for-the-badge&logo=android&logoColor=white">
  <img alt="Android TV" src="https://img.shields.io/badge/Android%20TV-Leanback-3DDC84?style=for-the-badge&logo=androidtv&logoColor=white">
  <img alt="iPhone" src="https://img.shields.io/badge/iPhone-IPA%20Sideload-000000?style=for-the-badge&logo=apple&logoColor=white">
  <a href="LICENSE"><img alt="License" src="https://img.shields.io/badge/License-AGPL--3.0-52525B?style=for-the-badge"></a>
</p>

---

## ⬇️ Download

<p align="center">
  <img src="docs/images/download.png" alt="DEBIL-TUBE Download – Android, Android TV, iPhone" width="100%">
</p>

| Plattform | Datei | Installation |
|---|---|---|
| 📱 **Android Handy** | [`DEBIL-TUBE-0.7.14-arm64.apk`](https://github.com/roman181/DEBIL-TUBE/releases/download/debil-tube-v0.7.14/DEBIL-TUBE-0.7.14-arm64.apk) | APK öffnen und installieren |
| 📺 **Android TV** | APK `armeabi-v7a` im [Release](https://github.com/roman181/DEBIL-TUBE/releases/tag/debil-tube-v0.7.14) | Per USB/Dateimanager installieren, erscheint im TV-Launcher |
| 🍎 **iPhone** | `DEBIL-TUBE-0.7.14-unsigned.ipa` im [Release](https://github.com/roman181/DEBIL-TUBE/releases/tag/debil-tube-v0.7.14) | Sideload mit eigener Apple-ID – [Anleitung](docs/ios.md) |

> **Paketname:** `de.debil.tube` · **Version:** `0.7.14` · **Design:** Premium Chrome

---

## ✨ Platin Funktionen

<p align="center">
  <img src="docs/images/features.png" alt="DEBIL-TUBE Platin Funktionen" width="100%">
</p>

- 🚫 **Keine Werbung** – mit SponsorBlock-Unterstützung
- 🎵 **YouTube + YouTube Music** in einer App
- 🔇 **Hintergrundwiedergabe**, Picture-in-Picture und Sleep-Timer
- 📚 **Bibliothek und Verlauf ohne Login** – alles lokal auf dem Gerät
- ⬇️ **Downloads** für Offline-Wiedergabe
- 📡 **RSS-Kanäle** – Abos verfolgen ohne Konto
- 🙈 **Ablenkungen ausblenden** – Shorts, Kommentare und mehr abschaltbar
- 🚷 **Kanal- und Keyword-Blockliste**
- 💬 **Live-Chat** und Original-Audiospur
- 🌍 **Kommentarübersetzung** direkt auf dem Gerät
- 🎨 **Eigenes CSS und Userscripts**

---

## 🎨 Premium Chrome Design

<p align="center">
  <img src="docs/images/design.png" alt="DEBIL-TUBE PLATIN ABO – Premium Chrome Design" width="100%">
</p>

| Farbe | Code | Verwendung |
|---|---|---|
| ⬛ Anthrazit | `#08090B` | Hintergrund |
| ◼️ Karte | `#17181C` | Karten & Flächen |
| ⬜ Chrome | `#A1A1AA` | Silber-Schrift & Ränder |
| 🟥 Platin Rot | `#DC2626` | Play- & Fortschritts-Akzente |

<p align="center">
  <img src="assets/images/icon.png" alt="DEBIL-TUBE PLATIN ABO Icon" width="200">
</p>

Eigenes **PLATIN ABO** Icon auf App, Splash, Startseite, Benachrichtigung und Profil.

---

## 📱 Installation

### Android

1. APK aus dem [Release](https://github.com/roman181/DEBIL-TUBE/releases/tag/debil-tube-v0.7.14) herunterladen.
2. Datei öffnen, Installation aus unbekannter Quelle erlauben.
3. DEBIL-TUBE starten – kein Login nötig.

### Android TV

1. TV-APK (`armeabi-v7a`) herunterladen und auf den TV kopieren (USB/Dateimanager).
2. Installieren – DEBIL-TUBE erscheint mit Banner im TV-Launcher (Leanback).

### iPhone

Die IPA ist **unsigned** und wird mit deiner eigenen Apple-ID signiert
(SideStore/AltStore/Sideloadly, kostenlos, 7-Tage-Refresh).
Schritt-für-Schritt-Anleitung: **[docs/ios.md](docs/ios.md)**

---

## 🛠️ Aus dem Quellcode bauen

```bash
git clone https://github.com/roman181/DEBIL-TUBE.git -b debil-tube
cd DEBIL-TUBE
bun install
bun bundle:es

# Android APK
bun expo prebuild -p android --clean --no-install
cd android && ./gradlew assembleFullRelease

# iPhone IPA (unsigned)
bun expo prebuild -p ios --clean --no-install
cd ios && pod install
```

Automatische Builds laufen über GitHub Actions:
[Build DEBIL-TUBE APK](.github/workflows/debil-tube-apk.yml) ·
[Build DEBIL-TUBE IPA](.github/workflows/debil-tube-ipa.yml)

---

## ℹ️ Über DEBIL-TUBE

DEBIL-TUBE ist ein Fork von [NouTube](https://github.com/nonbili/NouTube)
mit eigenem Namen, PLATIN-ABO-Icon und Premium-Chrome-Design.
Technisch umhüllt die App `m.youtube.com` und `music.youtube.com` in einer
WebView, blockiert Werbung und steuert Hintergrundwiedergabe nativ.

- Nicht mit YouTube oder Google verbunden.
- Quellcode bleibt unter derselben Lizenz öffentlich verfügbar.

## 📄 Lizenz

[AGPL-3.0](LICENSE) – wie das Originalprojekt NouTube.
