# Isai Nilai — Open Listening Room

A premium, frontend-only music player built for the CodeAlpha Frontend
Development internship (Task 4). It pairs ten real, locally stored recordings with
a photo-led listening-room design, using plain HTML, CSS, vanilla JavaScript and
the HTML5 Audio API.

The visual direction is a deep black listening room with dark-brown sections,
premium gold accents and selective light-blue, soft-pink and pastel-yellow
typography highlights, strong editorial typography and restrained motion. The
hero uses a balanced two-column layout: song information and controls on the
left, and a prominent local photograph of a woman listening through headphones
on the right. Below it, a four-image study shows people listening at home, in the
city, on a dance floor and out in the world. The design is deliberately its own
thing rather than a copy of Spotify, Apple Music or another streaming interface.

## Design and experience

- Balanced two-column desktop hero with song information on the left and the
  girl photograph prominently on the right; on smaller screens the layout stacks
  cleanly
- Deep black palette with dark-brown panels and premium gold accents
  (`#D6AD58`, light gold `#F2D99A`); selective light-blue (`#A9DDF5`),
  soft-pink (`#F5B9D0`) and pastel-yellow (`#F8E38B`) typography highlights
  keep the interface lively without losing readability
- Human listening photography as the dominant visual language, not decoration
  around a generic player
- Custom cover artwork for all ten tracks, each labelled
  **Custom Artwork · Created for this Player**
- Playlist and player artwork use square containers with `object-fit: contain`
  so every cover displays completely with no unintended cropping
- Clearly visible progress and volume sliders with larger tracks/thumbs,
  current time, total duration, drag/click seeking and volume percentage
- Playlist thumbnails, numbered rows and clear hover, focus and active-track
  states
- Fixed bottom player that stays aligned with the content on desktop, tablet and
  mobile
- Responsive layouts with no horizontal scrolling at 375, 390, 430, 700, 834,
  960, 1180 and 1440 px
- No external fonts, image URLs, APIs or remote media requests

## Features

- Real play and pause
- Previous and next track
- Song title, artist and duration display
- Working progress bar with current time and total duration
- Click/drag seeking, plus keyboard seeking with Arrow keys
- Volume control with percentage readout and keyboard adjustment
- Ten-track default playlist with direct track selection
- Autoplay next track, on by default and toggleable
- Play-all shortcut
- Active-track highlighting and playback status
- Hero Play/Pause, Previous and Next controls
- Local artwork, local audio and local photography
- Keyboard-accessible native controls with visible focus states
- Accessible track names that include the visible number, title, artist and
  duration
- Responsive layout for phone, tablet and desktop widths

## Technologies

- HTML5
- CSS3 (custom properties, grid, responsive media queries, gradients)
- Vanilla JavaScript (no framework)
- HTML5 Audio API
- Static hosting only — no backend, database, authentication or build step

## Run locally

Because the app uses the HTML5 Audio API, serve the folder over HTTP rather than
opening `index.html` directly.

The most reliable option is a static server that supports HTTP Range requests:

```powershell
cd C:\MusicPlayer
npx --yes serve -l 8080
```

Then open <http://localhost:8080/>.

You can also use VS Code Live Server, GitHub Pages, or another static host that
supports Range requests.

> **Note about `python -m http.server`:** Python 3.12's built-in server does not
> implement Range requests. The tracks still play, but Chromium can misreport
> the duration of Ogg files and seeking may be unreliable. For accurate Ogg
> duration and seeking, use a Range-capable static server such as `npx serve`,
> Live Server or GitHub Pages.

No installation, package manager or build command is required for the app
itself. `npx serve` is only a local preview server.

## Controls

| Control | Action |
| --- | --- |
| Play / Pause | Starts or pauses the current track |
| Previous | Loads and plays the previous track |
| Next | Loads and plays the next track |
| Play all | Restarts the playlist from track 1 |
| Track row | Loads and plays that track |
| Progress bar | Shows progress and seeks within the track |
| Volume slider | Sets audio volume from 0% to 100% |
| Autoplay next | Enables or disables automatic next-track playback |

The hero panel also has real Play/Pause, Previous and Next buttons. Track title,
artist, source and licence links, playlist highlight, artwork and duration update
with the current track.

## Default playlist

| # | Track | Artist | Duration | Local file | Licence |
|---:|---|---|---:|---|---|
| 1 | No Cadillac | Loyalty Freak Music | 2:51 | `assets/audio/01-no-cadillac.ogg` | CC0 1.0 |
| 2 | Softly | Loyalty Freak Music | 4:22 | `assets/audio/02-softly.ogg` | CC0 1.0 |
| 3 | Everyone | Loyalty Freak Music | 4:49 | `assets/audio/03-everyone.ogg` | CC0 1.0 |
| 4 | Coexistenz | Loyalty Freak Music | 2:36 | `assets/audio/04-coexistenz.ogg` | CC0 1.0 |
| 5 | Merfolk Music Box | Komiku | 1:03 | `assets/audio/05-merfolk-music-box.ogg` | CC0 1.0 |
| 6 | Promenade Tranquillo | Skidmore College Orchestra | 0:43 | `assets/audio/06-promenade-tranquillo.ogg` | CC0 1.0 |
| 7 | Bydlo (Sempre moderato pesante) | Skidmore College Orchestra | 2:21 | `assets/audio/07-bydlo.ogg` | CC0 1.0 |
| 8 | Hungarian Dance | Victor Herbert Orchestra | 2:00 | `assets/audio/08-hungarian-dance.ogg` | CC0 1.0 |
| 9 | Minute Waltz (Op. 64 No. 1) | Frédéric Chopin | 1:47 | `assets/audio/09-waltz-minute.ogg` | CC0 1.0 |
| 10 | Nocturne in E-flat major (Op. 9 No. 2) | Frédéric Chopin | 4:37 | `assets/audio/10-nocturne-op9-no2.ogg` | CC0 1.0 |

All ten files are real Ogg Vorbis recordings stored in `assets/audio/`. Nothing
is streamed from a remote page, proxied or generated by a fake audio source. The
audio files, titles, artists, durations and paths were preserved during the
visual redesign.

## Music licences and credits

Every track is released under **Creative Commons CC0 1.0 Universal (Public
Domain Dedication)**. CC0 permits copying, modification, distribution and
commercial use, so the audio files may be redistributed with this repository on
GitHub. Attribution is not legally required but is provided voluntarily.

Full title, artist, source-page URL, direct file URL, duration and licence
details are in [`MUSIC_CREDITS.md`](MUSIC_CREDITS.md).

## Photography and image licences

The five photographs in `assets/images/` are stored locally and loaded directly by
the page. All five are **CC0 1.0 Universal (Public Domain Dedication)** and were
verified on their Wikimedia Commons file pages. No external image URLs are used
at runtime.

| Local file | Subject | Creator | Source | Licence |
|---|---|---|---|---|
| `hero-headphones.jpg` | Woman listening through headphones | Bruce Mars | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Girl_in_headphones.jpg) | CC0 1.0 |
| `man-red-headphones.jpg` | Young man in red headphones | Andre Hunter | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Man_with_red_headphones_(Unsplash).jpg) | CC0 1.0 |
| `city-headphones.jpg` | Man listening on a Stockholm street | Yingchou Han | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Stockholm_man_with_headphones_(Unsplash).jpg) | CC0 1.0 |
| `friends-dancing.jpg` | Friends at a silent disco | Gérald Garitan | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Silent_disco_1555578.jpg) | CC0 1.0 |
| `travel-listening.jpg` | Headphone walking tour | Malcolmxl5 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Silent_disco_walking_tour_Fossgate_York_Sep24.jpg) | CC0 1.0 |

The five photographs total **1,107,375 bytes** (about 1.06 MiB). Full creator,
original-source, SHA-256 and rights notes are recorded in
[`MUSIC_CREDITS.md`](MUSIC_CREDITS.md).

CC0 covers copyright in the photographs. It does not automatically grant model
releases or waive personality or privacy rights. The images are used as
descriptive editorial imagery and do not imply endorsement by the people shown.

## Artwork

The ten square covers in `assets/artwork/track-01.svg` to `track-10.svg` are
custom editorial artwork created for this player. They do not reproduce official
album artwork, commercial cover art, film posters or celebrity photographs.

Each cover carries the exact label:

> Custom Artwork · Created for this Player

The Isai Nilai logo, favicon and wordmark were also created for this project.

## Project structure

```text
C:\MusicPlayer
├── index.html
├── style.css
├── script.js
├── README.md
├── MUSIC_CREDITS.md
└── assets
    ├── audio
    │   ├── 01-no-cadillac.ogg
    │   ├── 02-softly.ogg
    │   ├── 03-everyone.ogg
    │   ├── 04-coexistenz.ogg
    │   ├── 05-merfolk-music-box.ogg
    │   ├── 06-promenade-tranquillo.ogg
    │   ├── 07-bydlo.ogg
    │   ├── 08-hungarian-dance.ogg
    │   ├── 09-waltz-minute.ogg
    │   └── 10-nocturne-op9-no2.ogg
    ├── artwork
    │   ├── favicon.svg
    │   ├── logo.svg
    │   ├── no-audio.svg
    │   ├── track-01.svg … track-10.svg
    │   └── wordmark.svg
    └── images
        ├── hero-headphones.jpg
        ├── man-red-headphones.jpg
        ├── city-headphones.jpg
        ├── friends-dancing.jpg
        └── travel-listening.jpg
```

## Verification

Tested in Chromium against the running app on 3 December 2026.

| Check | Result |
| --- | --- |
| All ten audio files load from local paths | Pass |
| All ten tracks start playing from track selection | Pass |
| Play and pause from the fixed player and hero | Pass |
| Previous and next, including hero controls | Pass |
| Title, artist and duration update | Pass |
| Duration is read from the real audio metadata | Pass (with a Range-capable server) |
| Progress bar advances with playback | Pass |
| Seeking to 50% moves playback to mid-track | Pass (`1:25` of `2:51`) |
| Volume changes 0–100% and reaches the audio element | Pass (35%, 0%, 80%) |
| Autoplay-on advances to the next track at the end | Pass |
| Autoplay-off stops at the end and shows Finished | Pass |
| Play all restarts the playlist at track 1 | Pass |
| Playlist active state, artwork and playback status update | Pass |
| All ten artworks display complete and square | Pass, `object-fit: contain` |
| Progress and volume sliders visible and usable by mouse, touch and keyboard | Pass, including 390 px touch emulation |
| Single shared audio element prevents overlapping playback | Pass, one `<audio>` element |
| Missing audio shows “Audio unavailable” and recovers on reselection | Pass |
| Accessible track names include visible row text | Pass |
| Five photographs and ten track artworks render | Pass, 17 images loaded |
| Responsive widths 375, 390, 430, 700, 834, 960, 1180 and 1440 px | Pass, no horizontal overflow |
| Content clears the fixed player at maximum scroll | Pass at every audited width |
| Browser console warnings or errors | None after a clean reload |
| Local asset requests | No 404/5xx responses; audio returned 200/206 |
| Lighthouse accessibility / best practices / SEO | 100 / 100 / 100, no findings |

The ten-track playlist was also tested end to end with the actual `ended` event:
with autoplay enabled, the next track loaded and played; with autoplay disabled,
playback stopped at the end of the current track. All ten local files remain
byte-identical to the sources cited in `MUSIC_CREDITS.md`.

## Known limitations

- Ogg seeking and duration reporting depend on the local server supporting HTTP
  Range requests. GitHub Pages, `npx serve` and Live Server do; Python 3.12's
  `http.server` does not.
- The project deliberately has no upload, account, database, search, genre or
  artist-profile system. It is a single curated playlist player, as required by
  the task.
- Cover art is custom artwork made for this player, not official album art.
- Lighthouse was run for accessibility, best practices and SEO; it is not a
  performance benchmark.

## Git and GitHub publishing

This folder is already a Git repository on the `master` branch. Nothing has been
committed, pushed or published from this session. The working tree contains the
finished redesign alongside staged files from earlier work, and the five
photographs in `assets/images/` are currently untracked.

After reviewing and approving the final verification report, stage everything and
publish with:

```powershell
cd C:\MusicPlayer
git add -A
git commit -m "Build photo-led listening room with ten local CC0 tracks"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Before pushing, check that the repository does not contain secrets, private
files or unlicensed media:

```powershell
git status
git ls-files
```

Then enable GitHub Pages in the repository settings:

1. Open **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select the `main` branch and the `/ (root)` folder.
4. Save and open the published URL.

All asset paths are relative, so the app works from the repository root on GitHub
Pages without a build step or custom base path. No push, merge, deployment or
publication has been performed from this session.
