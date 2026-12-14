# 🎄 Snowfall Advent — Christmas Advent Calendar

A static, snow-themed Christmas advent calendar website. Thirty-one little
windows — one for each day of December — each hiding a picture. Open a window
each day, and the picture slowly grows out of the window to fill the screen.

Built with plain **HTML, CSS and JavaScript** — no frameworks, no build step.
Just open `index.html` on any static host (GitHub Pages, Netlify, Vercel,
your own server…) and it works.

---

## 📋 The instructions (as given)

> I have a folder named `pics` in this folder, and there are 31 pictures there.
>
> Start by converting each picture that's NOT a JPG or a PNG to a PNG file,
> and delete the original one. Then name each picture 1 to 31 and keep the
> extension.
>
> Then I want you to create a new website that will be hosted as a static page
> on a website and will be a Christmas advent calendar. That means that each
> picture represents one day in December.
>
> So be creative. Make a nice advent calendar that people will be able to see
> has a nice cute Christmas theme with Santa and reindeer and any other
> Christmas things. Keep it snow themed and have a little Santa with his
> reindeer that will fly by and pass in front but keep it small. Keep a
> local storage track of which windows have been open and when the user clicks
> on one make a nice animation of it opening the window slowly and then from
> that window the corresponding photo for that door will open and start super
> small in the window and slowly grow to show in a nice modal full height in
> the screen for the user to see. When they click on the picture it will
> slowly shrink back to the window and they can open the next one. They're not
> allowed to open any window that is newer than today's date. So if today is
> Dec 15th, you can open doors 1 through door 15 but not door 16 going
> forward. That will show you a little reindeer that should appear from the
> bottom slowly to tell you no no no... and then disappear slowly.
>
> I like that idea of the "open on Dec X" label. Yes.
>
> Yes keep them open after Dec 31st 2026.
>
> Be as creative as you can with the theme. Make any choice you want.

### What was done with the pictures

Every file in `pics/` was checked: **all 31 files are already JPEG or PNG**
(only the extension letter case differs, e.g. `26.JPG`, `29.PNG`). Per the
instruction to "ignore the upper or lower case", **no file was converted or
renamed** — the site references each file with its exact on-disk name.

---

## ✨ Features

- **31 windows** in a responsive grid (4–7 columns depending on screen size),
  each a little wooden-framed, snow-covered window with a ribbon day number.
- **One picture per day** — day *N* shows picture *N* from the `pics/` folder.
- **The window opens slowly** (the glass pane swings up on a hinge), then the
  photo **starts super small inside the window and slowly grows** to a modal
  at full screen height (92% of the viewport).
- **Click the picture** (or anywhere on the overlay) and it **slowly shrinks
  back into the window**, ready for the next day.
- **localStorage tracking** — the site remembers which windows have been
  opened and *when*. Opened windows show a green
  **"✔ Opened on Dec X"** label (using the date of the *first* time you
  opened them).
- **Date locking** — you may not open a window newer than today's date. If
  today is Dec 15, windows 1–15 open, but 16–31 do not.
  - Clicking a locked window makes a **little reindeer rise slowly from the
    bottom** of the screen with a speech bubble — *"No no no!"* — it shakes
    its head, tells you which day the window unlocks on, then **disappears
    slowly**.
  - **All windows stay open after Dec 31, 2026** (per the rules, once the
    year is past 2026, every window is unlocked forever).
- **Snow theme** — continuously falling snow (canvas particle system),
  twinkling stars, a moonlit night-sky gradient.
- **Little Santa & his reindeer** fly by now and then — a small team that
  flits across the screen in front of everything, in random directions, at
  random intervals.
- **Twinkling string lights** along the top of the page.
- **"Today" indicator** — today's window pulses invitingly, and a badge in
  the header tells you which windows are currently open.
- **Reset button** in the footer clears all saved progress (with a confirmation
  prompt) — handy for testing.
- **Respects `prefers-reduced-motion`** — heavy animations are disabled for
  users who ask for less motion.

---

## 🗂️ Project structure

```
xMasAdvent/
├── index.html        # the calendar page
├── css/
│   └── style.css     # all styling & animations
├── js/
│   └── main.js       # all logic (doors, photos, snow, Santa, storage)
├── pics/             # the 31 pictures (referenced in place, never moved)
│   ├── 1.jpg … 31.JPG
└── README.md         # you are here
```

### Picture map (day → file)

| Day | File | Day | File | Day | File | Day | File |
|----:|------|----:|------|----:|------|----:|------|
| 1 | `1.jpg` | 9 | `9.jpg` | 17 | `17.png` | 25 | `25.jpg` |
| 2 | `2.png` | 10 | `10.jpg` | 18 | `18.png` | 26 | `26.JPG` |
| 3 | `3.png` | 11 | `11.jpg` | 19 | `19.png` | 27 | `27.JPG` |
| 4 | `4.png` | 12 | `12.png` | 20 | `20.png` | 28 | `28.JPG` |
| 5 | `5.png` | 13 | `13.png` | 21 | `21.jpg` | 29 | `29.PNG` |
| 6 | `6.png` | 14 | `14.png` | 22 | `22.jpg` | 30 | `30.JPG` |
| 7 | `7.png` | 15 | `15.png` | 23 | `23.jpg` | 31 | `31.JPG` |
| 8 | `8.png` | 16 | `16.png` | 24 | `24.jpg` |   |   |

To swap a picture, replace the file in `pics/` — no code changes needed.

---

## 🔓 Unlock rules (in full)

A window *N* is **unlocked** when:

1. Today's date is **on or after December N** of the current year
   (e.g. on Dec 15, windows 1–15 are open; 16–31 are not), **or**
2. The current year is **after 2026** — after Dec 31, 2026, *all* windows
   stay open forever.

A window that has been opened stays marked as opened (with its "Opened on
Dec X" label) regardless of the date rules — the label reflects your
localStorage history.

---

## 💾 localStorage

State is stored under the key `snowfallAdvent.v1` as:

```json
{
  "13": {
    "opened": true,
    "firstOpened": "2025-12-13T09:41:00.000Z",
    "lastViewed": "2025-12-14T20:05:00.000Z"
  }
}
```

- `firstOpened` is used for the **"✔ Opened on Dec X"** label.
- Clearing your browser data (or pressing the footer **Reset** button) erases
  the history and re-locks everything the date rules allow.

---

## 🎨 Theme choices

- **Palette:** midnight-blue night sky, candy-red ribbons, pine green, warm
  gold, snowy white.
- **Fonts:** *Mountains of Christmas* (headings) + *Nunito* (body) via Google
  Fonts.
- **Mood:** a cute, cozy snow globe of a Christmas night — frosted windows,
  snow piled on the sills, twinkling lights, a moon in the sky, and a tiny
  Santa forever on the move.

---

## 🚀 Hosting

Anything that serves static files works:

- **GitHub Pages** — push this folder to a repo, enable Pages.
- **Netlify / Vercel** — drag & drop the folder.
- **Any web server** — upload `index.html`, `css/`, `js/`, `pics/`.

No server-side code, no build step, no dependencies to install.
