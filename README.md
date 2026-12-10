# 📸 Analiese Schreier — Portfolio Website

**A guide for anyone who looks after this site.** You don't need to know how to code. If you can edit a text file and copy-paste, you can add photos, write captions, and organize the whole portfolio.

---

## 📑 What's in this guide

1. [The 60-second version](#quick)
2. [Previewing the site on your computer](#preview)
3. [Where everything lives](#where)
4. [Editing a config file (read this first!)](#editing)
5. [Adding a single photo](#single)
6. [Grouping photos into a project](#groups)
7. [The "Project Details" link](#link)
8. [Choosing what part of a photo shows (cropping)](#cropping)
9. [Spotlight: featuring one photo in a project](#spotlight)
10. [Progress photos: showing how a project came together](#progress)
11. [Sections: splitting a page into labeled areas](#sections)
12. [Hover descriptions (Photography page)](#hover)
13. [Click to enlarge](#enlarge)
14. [How photo sizes work](#sizes)
15. [The home page slideshow](#slideshow)
16. [Single-photo groups and the process-page layout](#processpage)
17. [Cheat sheet of every option](#cheatsheet)
18. [Something's wrong? Troubleshooting](#troubleshooting)

---

<a id="quick"></a>

## ⚡ The 60-second version

Every photo on the site is listed in a plain text file called **`config.js`**. To change what the site shows:

1. 🖼️ **Put the image file** in the right folder.
2. ✏️ **Open that folder's `config.js`** in a text editor and add (or change) a short entry for the photo.
3. 💾 **Save** the file.
4. 🔄 **Refresh the page** in your browser.

That's it. You never need to touch the web page files themselves.

---

<a id="preview"></a>

## 👀 Previewing the site on your computer

1. On the repository's main page, click the green **Code** button and choose **Download ZIP**.
2. When the download finishes, unzip the file into a folder you'll remember.
3. Open the unzipped folder and double-click **`index.html`**.
4. The site opens in your usual web browser. If it doesn't, right-click `index.html`, choose **Open with…**, and pick a browser.

> [!NOTE]
> The site may not display correctly in every browser. It has been seen not to load correctly in some versions of Brave and Firefox. Safari may work better.

> [!TIP]
> After you edit a `config.js` file, just **refresh the browser tab** to see your change. If nothing changes, try a "hard refresh": **Ctrl + Shift + R** (Windows/Linux) or **Cmd + Shift + R** (Mac).

---

<a id="where"></a>

## 🗺️ Where everything lives

| What you want to change | Where to do it |
|---|---|
| Photos on the **Graphic Design** page | the **`Graphic Design`** folder, using its `config.js` |
| Photos on the **Photography** page | the **`Photography`** folder, using its `config.js` |
| The **slideshow behind the name** on the home page | the **`photos`** folder, using its `config.js` |
| The **About** page text and headshot | `about.html` |
| Contact details | `contact.html` |
| Whether the Contact page says she's **taking projects** | `contact-config.js` (set `acceptingProjects` to `true` or `false`) |
| Colors, fonts, spacing | `styles.css` (advanced) |

**The golden rule:** an image file must sit **in the same folder as the `config.js` that lists it.**

```
📁 Graphic Design/
   ├── config.js          ← the list of Graphic Design work
   ├── logo-black.png     ← your images go right here
   └── poster.jpg
📁 Photography/
   ├── config.js          ← the list of Photography work
   └── harbor.jpg
📁 photos/
   ├── config.js          ← the list of home page slideshow photos
   └── wide-shot.jpg
```

> [!IMPORTANT]
> **A tip for whoever publishes the site:** this repository is set up to *ignore* `.jpg`, `.png` and `.pdf` files (see the `.gitignore` file), so images aren't uploaded along with the code by default. If a photo shows up on your computer but not on the live website, this is why. To include an image, add it by force, for example: `git add -f "Photography/harbor.jpg"`.

---

<a id="editing"></a>

## ✏️ Editing a config file (read this first!)

Open a `config.js` file in any text editor. (A plain-text editor such as Notepad, TextEdit in plain-text mode, or VS Code is best. **Avoid Word or Google Docs**, which add hidden formatting that breaks the file.)

At the top you'll find a long comment of instructions. Scroll down to the bottom, where you'll see a list that looks like this:

```js
window.PHOTOGRAPHY_ITEMS = [
  {
    file: "harbor.jpg",
    name: "Harbor at Dawn",
    date: "Portland, ME — 2024",
    short: "Early light over the fishing boats."
  },
  {
    file: "market.jpg",
    name: "Saturday Market",
    date: "2024",
    short: "Fresh flowers at the farmers market."
  }
];
```

Each photo is one **block**: everything from an opening `{` to a closing `},`. The order of the blocks is the order the photos appear on the page.

### The five rules that keep it working

| # | Rule | Looks like |
|---|---|---|
| 1 | Put your words **inside straight double quotes** | `name: "Harbor at Dawn",` |
| 2 | End **every line with a comma**, except the last line in a block | `date: "2024",` |
| 3 | Put a comma after each block's closing `}`, except the very last block in the list | `},` |
| 4 | The **file name must match exactly**, including capital letters and the ending (`.jpg`, `.JPG`, `.png`) | `file: "Harbor.JPG",` |
| 5 | If your text contains a **double quote**, put a backslash before it. Apostrophes are fine. | `short: "She said \"hello\" and it's fine."` |

> [!TIP]
> **Easiest way to add something:** copy an existing block (from `{` to `},`), paste it right below, and change the words. Copying a working block is safer than typing one from scratch.

---

<a id="single"></a>

## 📷 Adding a single photo

A single photo is the simplest kind of entry. Copy this and fill it in:

```js
{
  file: "harbor.jpg",
  name: "Harbor at Dawn",
  date: "Portland, ME — 2024",
  short: "Early light over the fishing boats.",
  long: "The longer story: where it was taken, why, how it was made."
},
```

| Field | What it is | Where it shows |
|---|---|---|
| `file` | The image's exact file name | The photo itself |
| `name` | The title | Under the photo |
| `date` | A date, place, or client name | Under the title |
| `short` | One or two sentences | Under the photo (or on hover, see [below](#hover)) |
| `long` | The full description | On the photo's **Project Details** page |

Here's how those pieces appear on a photo card:

```
┌─────────────────────────┐
│                         │
│         (photo)         │   ← file   (click it to enlarge)
│                         │
└─────────────────────────┘
 Harbor at Dawn               ← name
 Portland, ME — 2024          ← date
 Early light over the         ← short
 fishing boats.
 Project Details              ← a link that opens a page showing "long"
```

---

<a id="groups"></a>

## 🗂️ Grouping photos into a project

A **group** gathers several photos that belong together: a photo series, a branding project, a set of book covers. A group gets its own labeled box on the page, clearly separate from everything around it.

```js
{
  group: "Senegal Village",
  date: "2022",
  long: "One description for the whole series. This appears on the group's Project Details page.",
  photos: [
    {
      file: "girl-with-lunch.jpg",
      name: "Returning with Lunch",
      short: "A girl bringing her family's lunch home."
    },
    {
      file: "boy-waiting.jpg",
      name: "Waiting His Turn",
      short: "A boy waiting to see the doctor."
    }
  ]
},
```

| Field | What it is |
|---|---|
| `group` | The group's title, shown at the top of its box |
| `date` | Optional. Shown under the title |
| `long` | **One** description for the whole group. Individual photos in a group don't get their own `long` |
| `photos` | The list of photos. Each needs `file`, `name` and `short` |

> [!NOTE]
> A group shows **one** "Project Details" link, placed **below its photos**. The individual photos inside a group don't have links of their own.

**To take a photo out of a group**, cut its `{ ... },` block out of the `photos` list and paste it among the single photos.

---

<a id="link"></a>

## 🔗 The "Project Details" link

Photos and groups can link to their own page ("Project Details") that shows the photo(s) at full proportions along with the long description.

**When does the link appear?**

- **A single photo:** when it has a `long` description.
- **A group:** when it has a `long` description (or uses [spotlight](#spotlight) or [progress photos](#progress)).

**To hide a link,** add `link: false,` to the photo or group:

```js
{
  file: "harbor.jpg",
  name: "Harbor at Dawn",
  short: "Early light over the fishing boats.",
  long: "...",
  link: false          // ← no Project Details link for this one
},
```

The page itself still exists. There just isn't a link to it. Remove the line (or write `link: true`) to bring the link back.

> [!NOTE]
> Right now, **every item on the Photography page has `link: false`**, so that page shows no links. Delete that line from any entry to turn its link on. On the Graphic Design page, links are on.

> [!WARNING]
> If a group uses [progress photos](#progress), **don't** set `link: false` on it. Progress photos only appear on the Project Details page, so visitors would have no way to reach them.

---

<a id="cropping"></a>

## ✂️ Choosing what part of a photo shows (cropping)

On the gallery pages, every photo is shown in the **same frame shape** so the page looks tidy. Photos with a different shape get trimmed. By default the trim is centered, which sometimes cuts off a head or an important detail.

Fix it by adding **`crop`** (and optionally **`zoom`**) to that photo's block:

```js
{
  file: "portrait.jpg",
  name: "Portrait",
  short: "...",
  crop: "50% 20%",
  zoom: 1.5
},
```

**`crop`: which part to keep.** Two values: *left-to-right* then *top-to-bottom*.

| You write | The frame keeps… |
|---|---|
| `"50% 50%"` or `"center"` | the middle (this is the default) |
| `"50% 0%"` or `"center top"` | the top: great for portraits so heads aren't cut off |
| `"50% 100%"` or `"center bottom"` | the bottom |
| `"0% 50%"` or `"left center"` | the left side |
| `"100% 50%"` or `"right center"` | the right side |
| `"50% 40%"` | anything in between: try numbers until it looks right |

**`zoom`: how close to get.** `1` means no zoom (the default), `1.5` is 50% closer, and `2` is twice as close. It zooms in toward the point you chose with `crop`.

> [!NOTE]
> Cropping only changes the **small gallery pictures**. When someone clicks to enlarge a photo, or opens Project Details, they see the **whole photo, uncropped.**

---

<a id="spotlight"></a>

## ⭐ Spotlight: featuring one photo in a project

On a group's Project Details page, photos normally appear in two even columns. Turn on **spotlight** to make the **first photo** big, with a larger title, ahead of all the others, like a cover image.

```js
{
  group: "Hard Cider Packaging",
  spotlight: true,        // ← add this line
  long: "...",
  photos: [
    { file: "hero-shot.jpg", name: "The Final Label", short: "..." },   // ← this one is featured
    { file: "sketch.jpg",    name: "Early Sketch",    short: "..." }
  ]
},
```

The spotlight is always the **first** photo in the list that isn't a progress photo. To feature a different photo, move its block to the top of the list.

---

<a id="progress"></a>

## 🪜 Progress photos: showing how a project came together

Want to show the sketches and rough drafts behind a finished design? Mark a photo in a group as a **progress photo**:

```js
{
  group: "Vine and Branches Logo",
  long: "A logo redesign for a young adults group...",
  photos: [
    { file: "final-logo.jpg", name: "Final Logo", short: "The finished mark." },

    {
      file: "sketch-1.jpg",
      progress: true,                       // ← makes it a progress photo
      name: "Rough Sketch",                 // ← the step's title (optional)
      short: "Pencil ideas to explore the V and B letterforms."   // ← what happened in this step
    },
    {
      file: "sketch-2.jpg",
      progress: true,
      name: "Digital Draft",
      short: "Cleaning up the best idea and testing the crown shape."
    }
  ]
},
```

**What a progress photo does:**

- ❌ **Does not appear** on the Graphic Design (or Photography) gallery page.
- ✅ **Appears on the group's Project Details page**, in a **"Progress"** list below the main photos.
- 📏 Is shown **smaller** than the regular photos, with its **description in the space beside it**.
- 🔢 Shows in the order you list them.

For a progress photo, `name` is the **title of that step** (optional) and `short` is the **description of that step**.

---

<a id="sections"></a>

## 🧩 Sections: splitting a page into labeled areas

Sections divide a whole page into big labeled areas. The Photography page uses them to separate **Documentary** from **Studio Work**. Each section gets a large heading and its own colored frame, and the two frames look clearly different from each other.

Add **`section`** to any single photo or group:

```js
{
  file: "bucket.jpg",
  name: "Bucket in the Dark",
  short: "...",
  section: "Documentary"
},
{
  group: "Macro Milkweed",
  long: "...",
  section: "Studio Work",
  photos: [ ... ]
},
```

**How it works:**

- Everything that shares the **same section name** is gathered into one panel, **even if the entries aren't next to each other** in the file.
- Sections appear in the order each name **first shows up** in the file.
- Within a section, photos keep the order you listed them.
- Entries with **no** `section` aren't put in a panel; they appear loose on the page.
- Colors alternate: the 1st section is terracotta-framed, the 2nd is navy-framed, the 3rd goes back to terracotta, and so on.

> [!WARNING]
> **Spelling and capital letters must match exactly.** `"Studio Work"` and `"Studio work"` are treated as two *different* sections, and you'd end up with an extra panel. If a stray section appears, check the spelling.

Sections work on **either** page. To use them on Graphic Design, add `section: "..."` to entries in that folder's `config.js`.

---

<a id="hover"></a>

## 💬 Hover descriptions (Photography page)

On the **Photography page**, a photo's **`short`** description fades in over the picture when a visitor **hovers over it** with a mouse (or tabs to it with the keyboard). Under the photo, only the title and date stay visible, which keeps the page clean.

- 📱 **On phones and tablets** (which can't hover), the short description is shown **under the photo** instead, so nobody misses it.
- 🎨 The **Graphic Design page** doesn't use hover descriptions. Its short descriptions always show under the photo.

You don't need to do anything extra. Just write a good `short` for each photo.

---

<a id="enlarge"></a>

## 🔍 Click to enlarge

On the gallery pages, **clicking a photo** opens it **full size and uncropped** over a dark background.

- To close it: click the **×** in the corner, click the **dark area** around the photo, or press **Esc**.
- Keyboard users can tab to a photo and press **Enter** or **Space** to open it.
- If an image fails to load (for example, a typo in the file name), the card shows a plain colored panel instead of a broken-image icon, and clicking does nothing. That colored panel is your clue that something is misspelled.

---

<a id="sizes"></a>

## 📐 How photo sizes work

You don't have to size anything, as the site does it for you:

- Inside a **group**, photos sit in rows of **3** on a computer, **2** on a tablet, and **1** on a phone.
- **Every photo in a group is the same size.** If the last row has fewer photos, they stay the same size and line up on the left. They don't stretch.
- A group with only **2 photos** is a single row, so each photo takes **half** the width. A group with **1 photo** fills the whole width.
- **Progress photos** aren't counted, since they don't appear on the gallery page.

| Photos in the group | On a computer |
|---|---|
| 1 | one photo, full width |
| 2 | two photos, half width each |
| 3 | one row of three |
| 4 | a row of three, then one photo (same size) on the left |
| 5 | a row of three, then two photos (same size) on the left |

> [!TIP]
> Want to change the shape of every thumbnail (square, tall, wide)? That's one setting: `--gallery-aspect` near the top of `styles.css`. It's currently `4 / 3`. Use `1 / 1` for square or `4 / 5` for tall. Use `crop` (above) to choose which part of each photo shows.

---

<a id="slideshow"></a>

## 🏠 The home page slideshow

The photos that slowly fade in and out **behind the name** on the home page are listed in **`photos/config.js`**. They aren't portfolio entries, so there's no title or description to fill in. You just list file names:

```js
window.HERO_PHOTOS = [
  "wide-shot-1.jpg",
  "wide-shot-2.jpg",
  "poster-mockup.png"
];
```

1. Put the image in the **`photos`** folder.
2. Add its file name to the list.
3. Save and refresh.

**Good to know:**

- 🖼️ **Wide, high-resolution photos** work best, since they fill the full width of the screen.
- 🔢 **Up to 10** photos are used. Any beyond that are ignored.
- 🔀 To **reorder** the slideshow, reorder the lines. To **remove** a photo, delete its line.
- 🙈 If a listed file can't be found, it's quietly skipped. The slideshow uses whatever does load.
- ⏱️ **How long each photo stays on screen** is set by `hangTime` near the middle of `script.js` (in thousandths of a second: `5000` = 5 seconds).

---

<a id="processpage"></a>

## 🧱 Single-photo groups and the process-page layout

### Showing a one-photo group as a single photo

Add `single: true,` to a group that has **exactly one** photo that isn't marked `progress: true`. On the gallery page it then appears as an ordinary single photo (no group panel or title bar), using that photo's `name`, `short`, `crop` and `zoom`. If the photo has no `name`, the group's `group` title is used; if it has no `date`, the group's `date` is used.

Its **Project Details** link still opens the group's project page, which shows the group's description and **all** of the photos, progress photos included. If the group has two or more regular photos, `single` is ignored.

```js
{
  group: "Vine and Branches Logo",
  single: true,
  long: "A logo redesign for a young adult group...",
  photos: [
    { file: "final-logo.jpg", name: "Final Logo", short: "The finished mark." },
    { file: "sketch-1.jpg", progress: true, name: "Rough Sketch", short: "Pencil ideas." }
  ]
},
```

### The Project Details page layout

The Project Details page follows the *Website: Process Page* guide:

```
 Title (and date)
 ┌───────────────────────────────┐
 │   LEAD IMAGE (final product)  │   ← the first photo that isn't progress: true
 └───────────────────────────────┘
 Description                         ← the entry's long text
 ─────────────────────────────────
 Section 1 text ............  ┌──────────┐
 ...........................  │  image   │
                              └──────────┘
 ─────────────────────────────────
 Section 2 text ............  ┌──────────┐
 ...........................  │  image   │
                              └──────────┘
 ─────────────────────────────────
 Wrap Up
 One sentence conclusion.
 ┌───────────────────────────────┐
 │   IMAGE(S) OF THE END PRODUCT │
 └───────────────────────────────┘
```

Section 1, Section 2 and Wrap Up are all **optional**. Add any of them to a single photo's block or a group's block, and leave out whatever you don't need:

```js
section1: {
  heading: "Brainstorming",                 // optional
  text: "Two or three sentences about where things started.",
  file: "sketch.jpg",                       // optional, same folder
  caption: "Early thumbnails"               // optional
},
section2: {
  heading: "A change of direction",
  text: "Two or three sentences about the decision that changed the project.",
  file: "draft.jpg"
},
wrapUp: {
  text: "One sentence that brings us to the end product.",
  files: ["end-1.jpg", "end-2.jpg"]         // one or more
},
```

`wrapUp` can also be just the sentence: `wrapUp: "One sentence.",`

- Images named in `section1`, `section2` or `wrapUp` don't need to be listed in a group's `photos`. To keep an image **off the gallery page**, name it there and don't list it in `photos`. If it *is* listed, it is shown in its section instead of twice.
- Progress photos that aren't used in a section still appear in the **Progress** list, and the **Wrap Up** always comes last.
- With `spotlight: true`, the lead photo's own title is shown larger.
- Colors, fonts and frames are unchanged.

---

<a id="cheatsheet"></a>

## 🧾 Cheat sheet of every option

Add these inside a photo's (or group's) block. Don't forget the comma at the end of the line before and after.

### For a single photo

| Option | Example | What it does |
|---|---|---|
| `file` | `file: "harbor.jpg",` | **Required.** The image's exact file name |
| `name` | `name: "Harbor",` | Title shown under the photo |
| `date` | `date: "2024",` | Date, place, or client shown under the title |
| `short` | `short: "...",` | Short description (under the photo, or on hover on the Photography page) |
| `long` | `long: "...",` | Full description for the Project Details page. Needed for the link to show |
| `link` | `link: false,` | Hides the Project Details link |
| `section` | `section: "Studio Work",` | Places it in a labeled section |
| `crop` | `crop: "50% 20%",` | Which part of the photo the thumbnail keeps |
| `zoom` | `zoom: 1.5,` | Zooms the thumbnail in (1 = none) |
| `section1`, `section2` | `section1: { text: "...", file: "a.jpg" },` | Section 1 / Section 2 on the Project Details page (see [above](#processpage)) |
| `wrapUp` | `wrapUp: { text: "...", files: ["end.jpg"] },` | Wrap Up on the Project Details page |

### For a group

| Option | Example | What it does |
|---|---|---|
| `group` | `group: "Book Covers",` | The group's title |
| `date` | `date: "2025",` | Shown under the title |
| `long` | `long: "...",` | One description for the whole group |
| `photos` | `photos: [ ... ]` | The list of photos in the group |
| `spotlight` | `spotlight: true,` | Features the first photo big on the Project Details page |
| `link` | `link: false,` | Hides the group's Project Details link |
| `section` | `section: "Documentary",` | Places the group in a labeled section |
| `single` | `single: true,` | A group with exactly one regular photo is shown as a single photo on the gallery page |
| `section1`, `section2` | `section1: { text: "...", file: "a.jpg" },` | Section 1 / Section 2 on the Project Details page |
| `wrapUp` | `wrapUp: { text: "...", files: ["end.jpg"] },` | Wrap Up on the Project Details page |

### For a photo *inside* a group

| Option | Example | What it does |
|---|---|---|
| `file`, `name`, `short` | | The same as a single photo. Each is needed |
| `date` | `date: "2025",` | Optional date for this one photo |
| `crop`, `zoom` | | Same as a single photo |
| `progress` | `progress: true,` | Hides it from the gallery. Shows it small, with a description beside it, on the Project Details page |

---

<a id="troubleshooting"></a>

## 🛟 Something's wrong? Troubleshooting

### A photo doesn't show up (I just see a colored box)
That colored box means the site couldn't find the image. Check:
- ✅ The image is in the **same folder** as the `config.js` that lists it.
- ✅ The `file:` name matches **exactly**, including **capital letters** and the ending. `Harbor.jpg`, `harbor.jpg` and `harbor.JPG` are three different names on the live website.
- ✅ There are no typos or accidental spaces in the name.
- ✅ If it works on your computer but **not on the live site**, the image may not have been uploaded. See the [tip about images and git](#where).

### The whole page is blank, or a whole section vanished
Almost always a **missing comma, quote, or bracket** in the `config.js` file you edited last. Go through the [five rules](#the-five-rules-that-keep-it-working). The most common slip is forgetting a comma after a `}` or after a line you added. Undo your last change and add it back more carefully.

### I saved my change but the page looks the same
Refresh the page. If it still looks the same, do a hard refresh (**Ctrl + Shift + R** or **Cmd + Shift + R**). Also make sure you saved the file and edited the one in the folder you're previewing.

### There's no "Project Details" link
- The photo or group needs a **`long`** description.
- Check it doesn't have **`link: false`**. (Every Photography item currently does, on purpose.)

### A progress photo is missing from the gallery
That's how progress photos work: they only appear on the Project Details page. See [Progress photos](#progress).

### An extra section appeared
A section name is spelled differently from the others, for example `"Studio work"` versus `"Studio Work"`. Make them match exactly.

### A photo's head or subject is cut off in the gallery
Use [`crop`](#cropping), for example `crop: "center top"` for portraits.

### A caption has a double quote in it and things broke
Put a backslash in front of it (`\"`), or use single quotes or apostrophes inside your sentence instead. See rule 5.

---

<p align="center">
  Made with care for <strong>analiese-schreier.com</strong> ✨
</p>
