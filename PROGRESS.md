# ThemeDeck handoff — 2026-12-27

Read `AGENTS.md` for project conventions, remote access, and release instructions.

## Unreleased changes (version kept at 4.2.1)

- Fixed playlists restarting on the last-played song after playback ended. The remembered song is now dropped when playback stops or moves to another playlist; interrupted ambient music with a resume snapshot keeps it. Sleep acts as a pause: game and Store playlists keep their song and position, as ambient music already did. Music paused before sleep stays paused after wake, and a finished playlist starts over. Added `tests/playlist-restart.mjs`. Needs Deck testing.
- Preferences moved from localStorage to `preferences.json` in the settings folder (existing values are migrated, then removed from the browser). Auto playback starts after they load. Older builds won't see them after a downgrade.
- QAM: removed Global/ambient and Store-only track sections; new "Global/Ambient & Store Music" group; master volume moved to the top; Update YouTube support button styled like the others.
- Removed the build timestamp under the plugin's title header; the panel body still shows it with the Build ID.
- Quick Access panel: raw `<button>`s replaced with `ControllerButton` so a controller can reach them; Error log & diagnostics moved to the bottom. Needs Deck testing.
- Leaving a game's ThemeDeck music page stops its song previews (assigned song Play and YouTube), including ones still loading. The Global and Store music pages now do the same. Build and a temporary simulation pass; needs Deck testing.
- Context menu entry renamed to **Choose Music...**; launch finish fallback is 6 s; start skip sliders step by 0.25 s.
- B closes an open YouTube search (loading or showing results) and focuses **Playlist settings**.
- Game playlists with 2+ songs have a **Looping** menu (all / last song / off), stored as `loop_last`.
- Start skip is per song (slider under each assigned song; `set_song_start_offset`). Repeats restart at the song's skip point. Older `tracks.json` files migrate on load (`per_song_start` marker; original copied to `tracks.json.before-per-song`).
- Each assigned song also has its own Play/Stop button and volume slider (`set_song_volume`, `per_song_volume` marker). New songs start with the first song's volume.
- Music chooser: native left/right controller navigation (search row, YouTube result grid, song rows, local files, song storage); focus scrolling clears the Steam header/footer; Playlist settings / Browse local files / Song storage sit under the Assigned songs subtext. JS tests and build run; needs Deck testing.
- Songs stream from a token-protected server on 127.0.0.1 (`get_audio_stream_url`), falling back to the full base64 load if the UI cannot play the URL. Tested in desktop Chromium with Local Network Access checks off (with them on, Chromium 159 blocked it from a simulated steamloopback.host); needs Deck testing.
- Song and master volume go 0-200% (stored 0-2). Master now multiplies each song volume (was: override below 100%), capped at 200% combined. Above 100% routes through a Web Audio GainNode. Gain verified in desktop Chromium; needs Deck testing.
- Start skip limit raised from 30 s to 60 s (frontend `MAX_START_SKIP`, backend `clamp_seconds`).
- Build, JS tests and Python tests run; only the preexisting `tests/assignment-dates.py` failure remains. Not tested on a Deck.

## Released and verified

- [v4.2.1](https://github.com/BrenticusMaximus/ThemeDeck/releases/tag/v4.2.1) is the latest stable release. `main` and tag `v4.2.1` were pushed at `2032e13`. Install asset and local repo-root archive: `ThemeDeck-v4.2.1.zip`. Previous v4.2.0 added assigned-song ZIP backups.
- [Issue #47](https://github.com/BrenticusMaximus/ThemeDeck/issues/47) was closed as completed with on-device verification. Library Start was missing the action even though ThemeDeck’s wrapped class was present: the instance renderer was rebound and became read-only. Steam’s `additionalActions` slot worked but put the action too high. The shipped fix in `src/index.tsx` uses `BuildManageSubmenu` for placement and keeps the older-client fallback.
- On the owner’s Deck, verified **Choose ThemeDeck music...** directly below **Manage** and above **Properties...** in Home Start, Library Start, and game-page gear menus. During testing the Library action opened the correct game’s music settings. Deck Shelves could still insert its own actions before Properties.
- Release build and ZIP integrity passed. All JS tests and all Python scripts except the preexisting `tests/assignment-dates.py` failure passed. That script expected `plugin._tracks['2']['assigned_at'] == 200`.

## Device and working state

- Ask the owner for the Deck’s current LAN address. SSH password authentication worked. The test used an SSH control connection for repeated SSH/SCP commands and a loopback tunnel on local port 18047 for CEF.
- The installed manifest reported **4.1.0** before testing. Only the updated menu function was deployed in the installed `dist/index.js`, preserving the rest of that build. The full v4.2.1 release ZIP was published, not installed on the Deck. Original frontend backup for this test: `/var/tmp/themedeck-pre-47.js` on Deck. Older backups: `/home/deck/homebrew/ThemeDeck-backup-4.0.1-hover` and installed `dist/index.js.pre-hoverfix`.
- `README.md` is a detailed user guide organized by task, with the original screenshot, installation and upgrade steps, settings, storage, backups, and troubleshooting. It links to GitHub Releases for downloads and dated updates. `AGENTS.md` and `PROGRESS.md` are maintained on `main` starting after release commit `2032e13`.

## Outstanding

- No remaining work requested for #47. If testing a full install or upgrade later, use the release ZIP and verify the installed manifest separately from frontend behavior.
- Investigate the assignment-date test independently. A previous handoff also noted missing hover detection in Deck Shelves `ds-card` rows; this was not retested in the #47 session. Do not confuse shelf-row hover detection with the verified context-menu integration.

## QAM panel opens at the top

- Removed the on-open focus call that selected the Master volume slider; added `holdPanelAtTop` so the panel opens scrolled to the top. Version unchanged.
- Verified: frontend builds; all `tests/*.mjs` pass except `app-menu-class.mjs`, which already failed before this change. Python tests not run (backend unchanged). Not yet tested on a Deck.
