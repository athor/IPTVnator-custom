<img width="3453" height="1685" alt="sample" src="https://github.com/user-attachments/assets/25e67a81-6961-433b-a988-32635f8479da" />
# IPTVnator Custom

## What's different from the official version?

- **Switch players above the video.** Choose Video.js, HTML5, ArtPlayer or Embedded MPV without opening Settings or leaving the current channel and category. Your choice is saved. Embedded MPV appears only on supported runtimes.
- **See the actual playback resolution.** The displayed dimensions come from the decoder, rather than the channel's name. Windows native-view MPV also reports its decoded resolution.
- **Open stream information.** A button above the video shows the available resolution, codecs, frame rate, bitrate, audio channels, container and buffer information, depending on what the player reports.
- **Keep original M3U category names and order.** Category names retain their capitalization and follow the playlist's order.
- **Read full category names.** Long labels wrap, and channel counts appear in rounded badges.
- **Wider category and channel columns.** Resizable M3U group panes provide more room for names and logos. Channel logos remain visible in the grouped list.
- **Search across all playlist.** Let you test all results across all playlist on the result page without switching you to playlists so you can really test all channels results

## Custom changes based on IPTVnator 0.26.0

- Xtream Live TV lists 4K, 8K, FR, UK and US categories first, after All. Each group retains the selected sort order.
- Live TV opens the saved catalog when available. Use Sync in the sidebar for a manual reload.
- Global name search groups results by playlist. Play live results and manage favorites inside the search view.
- Long channel names wrap to two lines. Update notices move to the left when embedded MPV is open.

## Previous Windows release (0.25.0.2)

**Windows x64:** [Download the custom ZIP](https://github.com/athor/IPTVnator-custom/releases/download/v0.25.0-custom.2/IPTVnator-custom-0.25.0.2-win-x64.zip) (about 295 MiB).

![IPTVnator live channels with the inline player and program timeline](./apps/website/public/screenshots/screenshot-player.webp)

Personal playlists and accounts are not included.
An existing Windows user profile may be reused if you already have IPTVnator installed.

[Release notes and SHA-256 checksums](https://github.com/athor/IPTVnator-custom/releases/tag/v0.25.0-custom.2) · [All custom releases](https://github.com/athor/IPTVnator-custom/releases)

Get the latest stable desktop release from the
[download page](https://4gray.github.io/iptvnator/download/) or
[GitHub Releases](https://github.com/4gray/iptvnator/releases).

| macOS | Windows | Linux |
| --- | --- | --- |
| [Apple Silicon / Intel](https://4gray.github.io/iptvnator/download/macos/) | [Installer / portable](https://4gray.github.io/iptvnator/download/windows/) | [AppImage, deb, rpm and more](https://4gray.github.io/iptvnator/download/linux/) |

For package-manager commands, experimental Linux Embedded MPV support and
nightly builds, see [Installation](docs/installation.md).

## Features

- **Your sources together:** local or remote M3U/M3U8 playlists, Xtream Codes,
  and Stalker / Ministra portals.
- **Live TV:** channel groups, search and favorites, with a multi-channel
  programme guide for M3U and Xtream. XMLTV imports and catch-up run on desktop.
- **Movies and series:** posters, seasons, watch history and resume positions;
  optional TMDB metadata with your own API key.
- **Playback options:** built-in web players, external MPV/VLC/IINA and
  experimental Embedded MPV on desktop.
- **Watch later:** desktop downloads for movies and episodes, plus
  continue-watching and favorites across sources.
- **Make it yours:** light and dark themes, 21 language options, keyboard
  shortcuts and a command palette (`Ctrl/Cmd+K`).
- **Use your screen:** desktop apps, a self-hosted PWA and a phone remote for
  the desktop player.

[Full feature list and platform limits](docs/features.md) ·
[Keyboard shortcuts](docs/keyboard-shortcuts.md) ·
[All screenshots](docs/screenshots.md)

## Self-hosted PWA

Run the browser app and its backend together with Docker:

```bash
docker compose -f docker/docker-compose.yml up --build -d
```

Open <http://localhost:4333>. No separate backend container is needed. You can
also [run a server from the desktop app](docker/README.md#run-the-server-from-the-desktop-app).
Connected clients can share sources. Favorites, Recently Viewed and supported
watch progress each have their own synchronization opt-in. A household can add
profiles, so each person keeps their own favorites, history and progress; a kids
profile keeps the parental lock on.

The PWA does not include M3U XMLTV, Embedded MPV, managed external-player
launching, the download manager or Electron remote-control features.
See [Docker setup and client connections](docker/README.md) for configuration,
reverse proxies, playback troubleshooting and platform limits.

## Smart TV

### LG webOS and Samsung Tizen

LG webOS and Samsung Tizen share a dedicated, experimental TV client for M3U,
Xtream Codes and Stalker / Ministra sources. It connects to your sources without
a separate server; Stalker portals on Samsung TVs, phone setup and the shared
source library use a compatible IPTVnator web backend. Build and install the
package for your TV in Developer Mode.

- [LG webOS installation](apps/tv/README.md#installation)
- [Samsung Tizen installation and signing](apps/tv/tizen/README.md)

Add sources from your phone by scanning a QR code, or connect the TV to your
self-hosted IPTVnator source library. Favorites, history and resume positions
currently stay on the TV.

See the [TV README](apps/tv/README.md) for compatibility, phone setup, source
synchronization and screenshots.

### Fire TV / Android TV shell (experimental)

The Android shell bundles the same PWA used in the browser with an embedded
backend. It's designed primarily for Fire TV Stick and Android TV devices with a
D-pad remote. You can try it on tablets. Compact phone screens still need layout
work.

The `Build TV shell APK` workflow can publish a GitHub release, marked as a
pre-release by default. For APK builds, installation and remote controls, see
the [Android shell guide](./tv-shell/README.md).

### Enigma2 receivers

Dreaminator is a standalone IPTV plugin and browser-based playlist manager for
Enigma2 receivers. Organize channels in a browser and watch with the receiver's
remote. Tested on the Dreambox DM520 and Vu+ Uno 4K SE.

[Dreaminator on GitHub](https://github.com/4gray/dreaminator) ·
[Dreaminator on the IPTVnator blog](https://4gray.github.io/iptvnator/blog/dreaminator-enigma2/)

## Help and development

- [User guides](https://4gray.github.io/iptvnator/guides/) — sources, EPG,
  playback, downloads and updates.
- [Troubleshooting](docs/troubleshooting.md) — macOS and Linux startup fixes.
- [Build and develop](docs/development/README.md) — Node/pnpm setup, local
  Electron/PWA runs and diagnostics.
- [Developer and agent documentation](docs/maintenance/agent-context-map.md) —
  subsystem contracts; [AGENTS.md](AGENTS.md) and the
  [agent workflow](docs/development/agent-workflow.md) cover contribution rules.
- [Report a bug](https://github.com/4gray/iptvnator/issues) or join
  [Telegram](https://t.me/iptvnator) / [Bluesky](https://bsky.app/profile/iptvnator.bsky.social).

## Support the project

Support development through [GitHub Sponsors](https://github.com/sponsors/4gray),
[Ko-fi](https://ko-fi.com/4gray), or a star on GitHub.

## Contributors

[![GitHub commit contributors](https://img.shields.io/github/contributors/4gray/iptvnator)](https://github.com/4gray/iptvnator/graphs/contributors)

<details>
<summary>Show contributors</summary>

[![Contributor avatars](https://contrib.rocks/image?repo=4gray/iptvnator)](https://github.com/4gray/iptvnator/graphs/contributors)

</details>

## License and trademark

The source code is [MIT licensed](LICENSE.md). The IPTVnator name and logo are
unregistered trademarks of the project owner and are not covered by that
license. Forks and redistributions, including app-store submissions, must use
a different name and their own icon. See [TRADEMARK.md](TRADEMARK.md).
