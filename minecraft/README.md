# Ritual Archive for Minecraft: reference site (draft)

A static, information-only site for the mod. No build step to view it, no external scripts, fonts or images. Not
published. Its look and structure follow the owner's Ritual Archive library.

## View it

Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8765 --directory C:\Users\mapad\dev\ritual-archive-mc-site
```

## Pages

`index.html`, `install.html` (download and install guide), `start.html` (short install, first session, keys, settings, commands), `rules.html` (Field Guide: levels and
chapters, CE, Black Flash, RCT, Simple Domain, Domains, clashes), `awakening.html`, `scores.html`, `classes.html`,
`feats.html`, `techniques.html` (search), `techniques/<id>.html` (one per technique), `domains.html`.

## Edit the source, never a page

Every `.html` page here, and every copy of it in the two published repos (`Ritual-Archive-mod/minecraft/` and
RA-MC-MOD), is generated. A hand edit to a page is lost the next time `tools/build.py` runs. Change the prose in
`tools/build.py` (or the mod's own text, for anything read from it) and rebuild. Two constants there are said on every
page: `BUILD`, the mod commit the site describes and serves (change it with every new jar), and `PLAYED`, how far the
owner has played the mod (only ever what the owner has said).

## Re-run it after the mod changes

Python 3, standard library only. Reads the mod repo; writes only in this folder. No Gradle.

```
python tools/extract.py [path to the mod repo]   # data/mod-data.json and data/extraction-report.json
python tools/build.py                            # every .html page and assets/search-index.js
python tools/check.py                            # links, anchors, counts against the registry
```

- `tools/javalite.py` is a small interpreter for the Java the book texts are written in. Each text is worked out at
  every level from its unlock to 20, with Java's arithmetic. Default server config is assumed. It can't fall back to a
  guess: anything unreadable becomes `[not read]` on the page and an entry under `gaps` in the report.
- The prose lives in `tools/build.py`. Its numbers come from the extracted data. Its statements about behaviour were
  written by reading the code, and they won't update by themselves when the behaviour changes.
- `tools/extract.py` also reads the Terraria mod's `docs/site/data/data.json`, for two things only: collection names by
  technique id (the Minecraft code has none) and the list of techniques it has that this mod doesn't.

## What's incomplete

- **Download:** the jar is a test build, copied by hand beside the pages. A new build needs copying again, and
  `DOWNLOAD_URL` in `tools/build.py` moves the link.
- **Book text, not play:** the extractor shows what the book prints, not what an art does in play. The owner has played
  the mod extensively and Domain clashes work (2026-11-12), but not every technique has been played. `PLAYED` says this.
- **Book text printed as the game prints it.** Any long float noise is rounded to one place (`float_noise` in the
  report), and `WORDING` in `tools/build.py` can override a line, though none need it now. The mod's text fixes
  (`36e76d9`) cleared the real dice words: the 12 left in `dice_wording` are all "die" as in dying.
- **Hand-kept in `tools/build.py`:** the reasons for the five excluded techniques, the chapter bands, recipe ingredient
  names (the build stops if one is missing), the operator command list, the Awakening step notes, and the install guide's steps and jar size.
- No dark theme: the original library hasn't got one either.
