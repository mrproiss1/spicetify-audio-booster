# Spotify Audio Booster (Spicetify Extension)

Control Spotify volume from **0% to 1000%** directly inside Spotify's player bar.

## Requirement: Windows Companion App
Because Spotify Desktop plays DRM-protected audio through its native audio engine rather than a standard browser `<audio>` element, JavaScript alone cannot amplify audio past 100%.

This Spicetify extension provides an in-Spotify slider and toggle that talks locally (`http://127.0.0.1:47891`) to the free, open-source Windows companion app **ProcessAudioBooster** (`v1.1.0+`):
- **Companion App Download (MSI / EXE Installer):** https://github.com/mrproiss1/ProcessAudioBooster/releases/latest
- **Companion App Source Code:** https://github.com/mrproiss1/ProcessAudioBooster

## Setup
1. Install **ProcessAudioBooster** (`v1.1.0` or newer) on Windows 10/11 using the `.msi` or `.exe` installer from the link above. It runs silently in the system tray (~115 KB, no virtual audio cables, no drivers, no admin rights).
2. Install **Spotify Audio Booster** from Spicetify Marketplace.
3. Click the speaker icon in Spotify's bottom playback bar to adjust your boost (`0%`–`1000%`) or toggle bypass in real time.
