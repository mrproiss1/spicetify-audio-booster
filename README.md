# Spotify Audio Booster (Spicetify Extension)

Boost Spotify volume from **0% to 1000%** directly inside Spotify's player bar on **Windows 10/11**, **Linux (PipeWire / PulseAudio)**, and **macOS 14.2+**.

## Features
- **Replaces Spotify's volume bar** with a `0%`–`1000%` boost slider, mute toggle, and clickable percentage pill (or switch to a separate playbar button anytime).
- **Topbar Options Menu** next to Marketplace with Spotify's built-in `0%`–`100%` default volume slider, display mode toggle, and language selector.
- **18 Languages** with automatic detection from Spotify's language setting.
- **OS-Aware One-Click Download & Auto-Update Alerts:** Automatically downloads the right installer for your OS (`.msi` on Windows, `.deb` on Linux, `.pkg` on macOS) and notifies you when a newer version is available.

## Requirement: Native Companion App (Zero Virtual Cables)
Because Spotify Desktop plays DRM-protected audio through its native engine, JavaScript alone cannot amplify audio past 100%.

This extension communicates locally (`http://127.0.0.1:47891`) with the free, open-source companion app **ProcessAudioBooster** (`v1.2.0+`):
- **Companion App Downloads (Windows MSI/EXE, Linux DEB/TAR, macOS PKG/ZIP):** https://github.com/mrproiss1/ProcessAudioBooster/releases/latest
- **Companion App Source Code:** https://github.com/mrproiss1/ProcessAudioBooster
