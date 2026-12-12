# Roadmap

Rank builds a fictional nation's military ranks and draws their insignia, at rank.eurth.org. It is door 11 of Eurth's 2026 advent calendar and opens on 20 December 2026 at 00:00 Europe/Brussels.

Three parts: what comes next, what each release added (newest first), and what's not planned.

## Where to pick up

**28 November 2026.** Version 0.2.2 is built against @eurth/style 1.11.0 and its handbook: everything the suite asks of a tool is in place, and the shared tests' "Adopted" checks pass. Check (types, pages and components), build, tests, the accessibility check and the smoke test all pass locally, and CI is green with Lighthouse. Nothing is deployed, and nothing will be until the launch workflow runs on 19 December. The three open questions are settled (see 0.2.1 and "Not planned"), and Rank's fields are in @eurth/profile's schema (eurth-org/eurth-profile#5, merged on 28 November, for its next release). The next step is the first item under "Next".

**2 December 2026.** Version 0.2.3, on @eurth/style 1.15.1, gives the suite's About window Rank's own words (see the release below). Nothing else moved: the next step is still the first item under "Next".

Worth knowing before you start:

- @eurth/style and its handbook change often, and the nightly run moves the lock file. Before anything else: `git pull`, `npm ci`, then read `node_modules/@eurth/style/roadmap.md` and `HANDBOOK.md` for duties added since 1.11.0.
- Astro needs Node 22.23 or later. On Stijn's machine the default Node is older; `export PATH=/opt/homebrew/opt/node@26/bin:$PATH` first.
- `npm test` reads `dist/`, so run `npm run build` before it.

## Next

- **The launch holds its own door (5 December 2026).** GitHub starts scheduled runs hours late, so `launch.yml` is now scheduled every half hour from noon on 18 December to noon on 20 December, and the suite's doorkeeper (`@eurth/style` 1.16.0) lets the first run that arrives hold the door and open it at 00:00 on the minute. Nothing to do by hand on the night. Still to do once: a rehearsal, `gh workflow run launch.yml -f rehearsal=+4`, which walks the whole path with a pretend door and deploys nothing.
### Before the door opens

1. **Try it by hand on a phone and with a screen reader.** The automated checks pass; nobody has used it yet.
2. **Launch**: the workflow starts at 22:30 UTC on 19 December. If it hasn't started by 22:45 UTC, start it by hand. After the door, delete `launch.yml`.

### After launch

- A picture comparing the branches side by side by NATO code (the wikitext has this table already).
- More devices: crossed swords and batons, anchors, wings, an eagle; and diagonal sleeve stripes.
- A lighter way to keep the insignia in view while editing the ladder on a wide screen.
- Rank on headgear and on the chest, for forces that wear it there.

## Releases

### 0.2.3, 2 December 2026 (built, not yet live)

- **About, in Rank's own words.** @eurth/style 1.15.0 gives every page an About window (the About pill, the "?" button on the name's line and the ? key). This release takes the package from 1.13.0 to 1.15.1, so the window arrives here. Left alone, Rank's search description would stand in for what it does; `about` in `eurth.config.mjs` says it instead, in two paragraphs: what you set and what Rank draws, then how to begin and what it checks.
- **No shortcuts to list.** Rank listens for no keys of its own, so it has no `keys`, and About shows only the suite's two.

### 0.2.2, 28 November 2026 (built, not yet live)

- **The profile section is small, as the profile asks.** The whole design lives in the section's `link`; the section no longer carries a second copy of it. Only a force too big for a link keeps its design in the section, since the file is then the only place it is kept. A section is read back from its design if it has one, else from its link, else from its names.
- **In @eurth/profile's schema** (eurth-org/eurth-profile#5, merged the same day): each rank's `code`, `grade` and `abbr`, so the schema describes what Rank writes for Wiki and Card to read. The types arrive with the package's next release, on the nightly run.

### 0.2.1, 28 November 2026 (built, not yet live)

Stijn left three open questions to judgement. What was decided, and why:

- **The devices stay our own drawings**, as the brief asks. A pip, a star, a crown and a wreath are plain shapes that must take any metal, gain an outline on pale cloth and shrink to fit a stack, and a drawing in code does all three; a picture from elsewhere would also put a licence and a credit inside every insignia a visitor uploads to their wiki. The one drawing that fell short was the crown, so it is redrawn: five points with a ball on each and a band set with three stones.
- **The wiki export stays plain wikitables.** They need no template, so they work on IIWiki and on any other MediaWiki as they are. IIWiki could not be checked for rank templates of its own (it turns automated visits away), and a table that leans on a template the wiki may not have is worse than one that leans on nothing.
- **The templates stay invented nations**, and each now says which real forces its pattern comes from, on its tile. A named real army would promise an accuracy our own drawings don't have; "the pattern of the British Army" tells a worldbuilder where to look for the real thing without claiming to be it.

### 0.2.0, 28 November 2026 (built, not yet live)

Brought in line with the handbook of @eurth/style 1.11.0, which had gained duties for every tool since 0.1.0.

- **A mark of its own**: a shoulder board in eurth-blue carrying the yurt, with a gold button and two gold bars. In front of the name on every page, as the favicon and home-screen icon, and on the sharing image.
- **Random**: a whole force out of the hat. Each service takes its ladder from one of the templates, picked separately, with cloth, metal and piping rolled too. It asks once before it replaces work. Start again and Remove branch now look risky and say what goes.
- **Sections**: the builder is four numbered cards (the nation and its branches; cloth and metal; the ladder; the insignia), then the ladder chart, "Save & share" and "Export", each under a heading with an icon.
- **Save & share**: Copy link, Share, Copy picture, Copy description and Copy Markdown, with the profile's Load and Save in the same row.
- **Export**: the ladders as Markdown (new, for the forum), wikitext, CSV and JSON (new), to read, copy or download; the zip of every insignia sits with it.
- **Download as**: a picture's SVG, PNG and WebP sit beside the picture. A WebP that a browser hands back as a PNG is named for what it is.
- **Illustrated pages**: the guide, the glossary and the templates open with the suite's page head. The guide has a contents column, eight figures that each open in the builder, and a closing panel. 22 glossary terms carry a picture of a rank that shows them. Each template is a tile with a poster of its insignia.
- **Drawings**: devices are a quarter larger on their cloth, and the wreath is redrawn as laurel with pointed leaves.
- **The ladder's rows** follow the width of their card, so names are no longer squeezed beside the insignia on a middling screen.
- **With thanks**: two lines of Rank's own in the footer.
- `npm run check` now checks the Svelte components too, and `npm run smoke` runs the suite's smoke test.

### 0.1.0, 15 November 2026 (built, not yet live)

- **Branches**: an army, a navy and an air force to begin with, each with a full ladder; add marines, a gendarmerie, a space force, a coast guard or a branch of your own, up to twelve. Each has its cloth (twelve colours, plus your flag's), its metal (gold, silver or dark thread) and optional piping.
- **The ladder**: up to thirty ranks a branch, highest first, with names and abbreviations typed straight in, a NATO code (OR-1 to OR-9, OF-1 to OF-10, or none) as a reference column, and a grade (officers, non-commissioned officers, enlisted) that follows the code unless set by hand.
- **Insignia**: a shoulder board, a sleeve or a collar patch, carrying up to six elements: pips, stars, crowns, wreaths, bars, chevrons (point up or down), rockers, sleeve rings (plain, wide, or with a curl) and the nation's emblem. All drawn by us. Elements stack by rule and shrink to fit; metal gets an outline on cloth it would vanish into.
- **The ladder chart**: every rank of a branch side by side, grouped by grade, with code, name and abbreviation.
- **Save and load**: the whole force in the link (`?d=1.…`); the profile file's `rank` section, which keeps keys it doesn't know; a section with only names still gives a ladder. The profile's arms or flag becomes the emblem, and its flag colours are offered as cloth.
- **Exports**: SVG, PNG and WebP of one insignia or the ladder chart (the chart in the handbook's six sizes); a wikitext table per branch and a comparison by code; a zip of every insignia under the file names the wiki table uses; CSV; Copy link, Copy picture, Copy description and the Share dialog.
- **Checks**: a gentle note for two ranks with one name, two with the same insignia, codes out of order, a rank with no name, a branch with no ranks.
- **Templates**: five invented nations in the Commonwealth, American, Continental and Eastern patterns, plus a coast guard and a gendarmerie. Every template ladder exports to a complete wikitext table, and a test says so.
- **Guide and glossary**: how rank systems are built, how insignia show seniority, army and navy traditions compared, with sources; 46 terms.
- **Delight**: a new device snaps on with a glint (and a click once sound is on); a rank called "Supreme Emu Commander" swaps its stars for emus.
- **Undo**, for everything.

## Not planned

- **Real nations' insignia, copied, or templates named for real armies.** Rank is for fiction. The templates follow real patterns so a ladder feels right, and say which forces each pattern comes from, but the drawings are our own and the nations are invented.
- **Devices taken from picture libraries.** Rank's devices are plain shapes drawn in code, so they take any metal and any cloth and carry no licence into a visitor's wiki. (Figurative art is another matter: the nation's own arms come from its profile.)
- **Wiki templates in the export.** The wikitext is plain tables, which work on any wiki. If IIWiki turns out to have rank templates worth filling, that would be a second format beside this one, not a replacement.
- **Medals, ribbons, badges and uniforms.** Rank draws rank insignia only. They would each be a tool of their own.
- **Orders of battle and unit charts.** Who commands what is a different question from who outranks whom.
- **Accounts, or forces kept on a server.** A design lives in its link or its profile file; nothing is stored.
