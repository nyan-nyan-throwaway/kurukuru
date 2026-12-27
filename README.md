# Kurukuru CD for iPhone

A little pastel Discman for your phone. It plays music you import into the app, and works offline once installed.

## 1. Put it online (one time, about 5 minutes, free)

You need any computer with a web browser. Your Arch machine is fine, and no Mac is needed.

1. Sign in at **github.com** (or make a free account).
2. Click **+** (top right) → **New repository**. Name it `kurukuru`, set it to **Public**, and click **Create repository**.
3. On the new page, click **uploading an existing file**. Drag in **everything inside this folder**: `index.html`, `style.css`, `sw.js`, `manifest.webmanifest`, and the `js` and `icons` folders. Then click **Commit changes**.
4. Go to **Settings** → **Pages**. Under *Branch*, choose **main** and **/ (root)**, then click **Save**.
5. After a minute, the page shows your address, something like `https://yourname.github.io/kurukuru/`.

Only the app's code goes on GitHub. Your music never leaves your phone.

## 2. Put it on your Home Screen

1. Open that address in **Safari** on your iPhone (it must be Safari).
2. Tap **Share** → **Add to Home Screen** → **Add**.
3. From now on, open Kurukuru from its icon. It runs full-screen like an app and works with no internet.

## 3. Add music

- Tap the disc lid (or ⏏). The Files app opens, and you can pick songs, or a whole album as a **.zip**.
- A zipped album folder can carry its extras. These are picked up automatically:
  - `cover.jpg` for the front
  - `back.jpg` for the back of the case
  - `disc.jpg` for the disc print
  - `booklet01.jpg`, `booklet02.jpg`, … for the booklet pages
  - `.lrc` lyrics with the same name as each song
- Formats: MP3, M4A/AAC, ALAC, FLAC, WAV, AIFF. (Ogg/Opus only play on newer iOS versions.)
- Once imported, the songs live **inside the app**, so you can delete the copies in the Files app.
  - Removing the app's icon deletes its music too, so keep the originals backed up somewhere (your computer or cloud).
- In Settings, tap **Keep my music safe** so iOS doesn't clear the storage when the phone is very full.

## Streaming from Plex (optional)

If your music is on a Plex Media Server, Kurukuru can play it without storing it on the phone.

1. In Kurukuru, open **Settings** → **Connect to Plex**. A 4-letter code appears.
2. On any device, go to **plex.tv/link**, sign in, and type the code. Kurukuru finds your server and adds its albums to your shelf.
3. Albums stream while the computer running Plex is on. On an album page, **Keep on phone** saves that album so it plays offline. **Remove from phone** frees the space again, and the album still streams.
4. New music added in Plex shows up the next time Kurukuru opens (or tap **Sync now**).

At home on Wi-Fi, streaming from Plex is free. Away from home, Plex may require a Plex Pass or Remote Watch Pass for apps that aren't Plex's own. Plexamp stays free everywhere.

If Kurukuru says it can't reach the server while you're at home:
- check the computer is on and Plex is running
- check that **Settings → Network → Secure connections** in Plex is set to **Preferred**
- some routers block the secure addresses Plex uses at home; turning on **Remote Access** in Plex usually works around that

## The CD-R wallet

In the Library, **CD-Rs** shows your mixes in their own CD wallet (the first pocket burns a new one); **ALBUMS** shows everything else. New CD-Rs start as blank silver-white discs with a random fun ink: pink, orange, teal, sky blue, lime, purple or **rainbow** (every letter a different color). In the CD-R editor you can also pick a colored dye, up to four doodles (stars, hearts, notes, a cat…) and the case: black, clear, pink, blue, mint or lilac. Doodles and cases sync with the desktop app through Plex too.

## Albums with more than one disc

Disc 1 and disc 2 stay one album. Kurukuru reads the songs' disc numbers, or folders named like `CD1` / `Disc 2` inside an album's zip (Plex albums already know their discs). Each disc gets a heading in the track list and on the back of the case, the obi says **2CD**, and the display shows **CD2** while disc 2 is in. Moving on to the next disc swaps the discs. Put a `cd2.jpg` (or `disc2.jpg`) in the zip for disc 2's own print.

## Burned CD-Rs, obi strips, pictures and lyrics

- **CD-Rs:** in the Library's CD-Rs tab, tap the "+ burn a new one!" pocket, choose A blank CD-R, give the disc a title, dye and marker color, then pick songs from any album (Plex ones too). You can also burn from **•••** next to any song, or burn a whole album from the album's **•••** menu. On a CD-R's page, **•••** next to a song moves it up or down or takes it off. PREV/NEXT stay on the disc while it plays.
- **Obi strips:** on an album, **•••** → **Edit the obi strip**. Choose the design, colors, the top label and catalog number, or a photo/scan of a real obi.
- **Pictures:** **•••** → **Change pictures** sets your own front cover, back cover, disc print, and booklet pages (photos from your camera roll work).
- **Lyrics:** **•••** next to a song → **Add lyrics** takes an .lrc (timed) or .txt file.

## CD-Rs shared with the desktop app

When Plex is connected (here and in the desktop app's Settings), every CD-R is also a Plex playlist, so both apps show the same CD-Rs. Changes on either side, or in Plexamp, arrive within a few minutes (or right away when you open the app). Throwing a CD-R away on one side throws it away on the other. Songs that aren't in Plex stay on the device that has them.

## Obi designs, booklets and pictures from the desktop app

With Plex connected on both, Kurukuru on the phone also shows the obi designs and pictures you set up in the desktop app, and the booklet scans, back covers and disc pictures sitting in your album folders. This needs a Photos library in Plex over your Music folder (one-time; the desktop app's README has the steps). Anything you change on the phone itself takes priority over what comes from the PC.

## Backup

Settings → **Save a backup** puts your CD-Rs, obi designs, added pictures, lyrics and settings into one small file. Save it to Files or iCloud Drive. **Restore** brings it back, even on a new phone: anything for albums you haven't imported yet appears as soon as you import them (or sync Plex). Imported songs can be included too, but that makes a big file; keeping your original music files is usually the better backup.

## Updating

Upload changed files to the same GitHub repository. The app picks up the new version the next time it opens with internet (sometimes it takes two launches).

## Things only a real iPhone can confirm

I tested everything in a phone-sized Chrome. A few things are Safari-specific, so tell me if any of these misbehave:
- lock-screen and Control Center controls and artwork
- playing on to the next song with the screen locked
- button click sounds (iOS mutes web sounds when the ring/silent switch is on silent, though music keeps playing)

## New in version 1.8

- **Sound effects** for the case, flipping, booklet pages, scrubbing, writing on a CD-R,
  burning, and the end of a disc. Turn them down in Settings → Sound effects.
- **End of disc:** a CD-R stops after its last song and waits at song 1. Between albums,
  the player winds down for a second before carrying on.
- **Resume:** the app opens on the song, the spot and the CD-R you left off at.
- **STATS** (the third tab in the Library): listening time, top albums, songs and CD-Rs,
  and what you played lately. The albums shelf also gets a "recently played" row.
- **Karaoke:** tap the display while a song with lyrics plays.
- **Burn me a mix:** tap the "+ burn a new one!" pocket → Burn me a mix. Pick a starting point and a length.
- **Stickers:** an album's ••• button → Stickers. Stickers you put on in the desktop app
  show up here too, through Plex (unless you change them on the phone).
- **Player shells:** Settings → Player shell.
- **Near-gapless playback:** the next song on the same disc is lined up before the current
  one ends. There's no crossfade on iPhone, because Safari doesn't let web apps change the
  volume. The desktop app has crossfade.

## New in version 2.0

- **Already burned?** When you burn a song or album, CD-Rs that already have it get a ✓
  (for an album, it says how many of its songs are already on each CD-R).
- **Steadier on iPhone:** the visualizer measures songs using much less memory, one at a
  time and only while the app is open. Very big files and tracks over 12 minutes get the
  simpler loudness meter. Version 1.9 also finds your Plex server when you're away from home.

## New in version 2.1

- **Sorting:** the ▾ button next to the search box sorts albums (title, artist, year,
  recently added, recently played, most played) and CD-Rs (newest, oldest, title,
  recently played, most played, longest). Each shelf remembers its own choice.
- **Easier CD-R editing:**
  - On a CD-R, drag ≡ to move a song.
  - In "Burn to a CD-R…", a CD-R with a ✓ already has the song: tap it to take the song off
    again (UNDO brings it back).
  - EDIT SONGS shows every song with the ones on the CD-R ticked: tick to add, untick to
    take off, then SAVE. ON THIS CD-R shows just the disc's songs.
  - A song's ••• menu offers "+ Add to" the CD-R you last burned to (or ✓ if it's on it).
- **Photos on CD-Rs:** a CD-R's ••• → Add a photo (or Edit the disc → PHOTO). It's printed
  "at home": a little faded, cut out by hand, held on with washi tape, with the title written
  on it. It shows in the case and on the wallet sleeve, and syncs with the desktop app through
  Plex (it also becomes the playlist's cover in Plexamp). Photos are in backups too.
- **RANDOM** (2.4): next to the sort button. It spins along the shelf and opens whatever it lands
  on: an album, or a CD-R on the CD-Rs shelf. It picks from what the shelf is showing (so search
  first to narrow it down), skips what's playing, and won't land on the same one twice in a row.
- **Display mode** (2.5): turn the phone sideways on Now Playing for the album's case with its disc spinning beside it, a big clock, the
  disc, the song, the current lyric line, a progress bar and the visualizer, in the album's
  colors. The screen stays on while it shows. Tap for ⏮ ⏯ ⏭ and CLOSE (which keeps it away
  until you turn the phone upright again). Turn it off in Settings → "Display mode when you
  turn the phone sideways". If an older home-screen icon won't turn sideways, remove it and
  add it to the Home Screen again.

## New in version 2.7

- **RANDOMIZE CD-R:** on a CD-R's page, shuffles its saved song order for good (it asks first).
- **Last.fm scrobbling:** Settings → LAST.FM.
  1. Make a free API account at [last.fm/api/account/create](https://www.last.fm/api/account/create):
     any application name, and leave the callback URL empty. You get an **API key** and a
     **shared secret**.
  2. Paste both into Settings → LAST.FM and tap **CONNECT TO LAST.FM**.
  3. Tap **OPEN LAST.FM**, choose **Yes, allow access**, then come back and tap **DONE**.

  Each song shows as "now playing" on your profile while it plays, and scrobbles once you've
  heard half of it (or 4 minutes); songs of 30 seconds or less don't count. Offline plays wait
  and send when you're back (Last.fm only takes plays from the last two weeks). Use the same
  key and secret in the desktop app. Turn it off any time with "Scrobble what I play".
- **Now-playing widget for your website:** `nowplaying.html` (sent separately) shows what you're
  listening to on your Last.fm profile, or the last thing you played and how long ago. See the
  notes at the top of that file.

## New in version 2.8

- Recently played albums are all the same size (a long album title used to stretch its case).
- Settings → LAST.FM now says exactly what was last sent to Last.fm ("“Song” showed as now
  playing at 8:01 PM ✓"), or what went wrong, so you can tell whether scrobbling is working.
- The website widget is smaller by default (290 × 84), with a one-line `?size=tiny` (240 × 40)
  and the old `?size=big`. See the notes at the top of `nowplaying.html`.
