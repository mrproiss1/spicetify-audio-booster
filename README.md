# Spotify Audio Booster (Spicetify Extension)

Boost Spotify volume from **0% to 1000%** directly inside Spotify's player bar.

## Features
- **Replaces Spotify's volume bar** with a `0%`–`1000%` boost slider, mute toggle, and clickable percentage pill (or switch to a separate playbar button anytime).
- **Topbar Options Menu** next to Marketplace with Spotify's built-in `0%`–`100%` default volume slider, display mode toggle, and language selector.
- **18 Languages** with automatic detection from Spotify's language setting (English, Spanish, French, German, Portuguese, Russian, Arabic, Turkish, Italian, Polish, Dutch, Japanese, Korean, Chinese, Hindi, Indonesian, Ukrainian, Vietnamese).
- **Direct MSI Download & Auto-Update Alerts:** If the companion app is missing or outdated, download the latest installer in one click.

## Requirement: Windows Companion App
Because Spotify Desktop plays DRM-protected audio through its native audio engine rather than a standard browser `<audio>` element, JavaScript alone cannot amplify audio past 100%.

This extension communicates locally (`http://127.0.0.1:47891`) with the free, open-source Windows 10/11 companion app **ProcessAudioBooster** (`v1.1.1+`):
- **Companion App Download (MSI / EXE Installer):** https://github.com/mrproiss1/ProcessAudioBooster/releases/latest
- **Companion App Source Code:** https://github.com/mrproiss1/ProcessAudioBooster

## Setup
1. Install **Spotify Audio Booster** from Spicetify Marketplace.
2. Click the speaker icon and click **Download MSI** (or grab the `.msi` / `.exe` installer from the release link above), then run it from your Downloads folder.
3. Enjoy `0%`–`1000%` Spotify-only boosting with no virtual audio cables, no drivers, and no admin rights required.
