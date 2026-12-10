/* =========================================================================
   PHOTOGRAPHY — CONTENT LIST
   =========================================================================
   This file controls everything that shows up on the Photography page.
   You do not need to touch any other file to add, remove, or edit a photo.

   Everything goes inside the square brackets [ ] at the bottom of this
   file, in the order you want it to appear. Put the image files in this
   same "Photography" folder, next to this config.js file.


   A SINGLE PHOTO
   --------------
   Copy one whole block, from the opening "{" to the closing "},", and fill
   in the five fields:

        file   the exact image file name, including its extension
               (e.g. "harbor.jpg"). Capitalization must match exactly.

        name   the title shown under the photo

        date   the date and/or place shown under the title
               (e.g. "Portland, ME — 2024")

        short  one or two sentences shown on the page

        long   the fuller description shown when someone clicks "Project Details"


   A GROUP OF PHOTOS
   -----------------
   A group is a set of photos that belong to one project or series. On the
   page it gets its own titled section, visibly separate from everything
   else. When someone clicks "Project Details" on any photo in a group, they land
   on a page showing the group's description and ALL of the photos in the
   group.

   Copy a whole group block, from its "{" to its closing "},":

     {
       group: "Series title",
       date: "2024",
       long: "The description of the whole series.",
       photos: [
         { file: "one.jpg", name: "First photo", short: "A sentence." },
         { file: "two.jpg", name: "Second photo", short: "A sentence." }
       ]
     },

        group  the title shown above the group
        date   shown under the title (optional)
        long   ONE description for the whole series, shown on the
               "Project Details" page (individual photos in a group don't
               have their own "long")
        photos the photos in the group. Each needs file, name, and short
               (and can have its own date if you like).
        spotlight  (optional) set to true to feature the group's first
               photo on the "Project Details" page: it is shown larger, with
               a bigger title, ahead of the other photos. Leave it out
               (or set it to false) for the standard layout. Example:

                 {
                   group: "Series title",
                   spotlight: true,
                   long: "...",
                   photos: [ ... ]
                 },

   A group shows a single "Project Details" link (below its photos) that
   opens its project page. Individual photos in a group have no link of
   their own.


   HIDING THE "PROJECT DETAILS" LINK (optional, photo or group)
   ------------------------------------------------------------
   Add  link: false,  to a single photo's block, or to a group's block (next
   to group / date / long), and its "Project Details" link is not shown.
   The project page itself still works; there is just no link to it. Leave
   the line out (or use link: true) and the link appears as usual.

     { file: "one.jpg", name: "...", short: "...", long: "...", link: false },


   PROGRESS PHOTOS (optional, photos inside a group)
   -------------------------------------------------
   Add  progress: true,  to a photo inside a group and it is left off this
   page. It only appears on the group's "Project Details" page, in a
   "Progress" list below the main photos, shown smaller than the regular
   photos with its text beside it.

   For a progress photo, "name" is the title of that step (optional) and
   "short" is the short description of that step.

     {
       file: "step-1.jpg",
       progress: true,
       name: "Rough sketch",
       short: "Thumbnail sketches to settle on the composition."
     },

   Progress photos are shown in the order they are listed. They are never
   the spotlight photo, and they don't count toward filling the group's
   rows on this page.


   SECTIONS (optional, photo or group)
   -----------------------------------
   Add  section: "Name",  to a single photo's block or a group's block to
   place it in a titled section. Entries that share a section name are
   gathered into one panel with that name as its heading, and each section
   is styled differently from the next. Sections appear in the order each
   name first shows up in this file; inside a section, entries keep the
   order they are listed in. Entries with no section are shown loose.

     { file: "one.jpg", name: "...", short: "...", section: "Studio Work" },


   HOVER DESCRIPTIONS (Photography page)
   -------------------------------------
   On the Photography page, each photo's "short" description appears over
   the photo when a visitor hovers over it. On phones and tablets (no
   hover) it is shown under the photo instead.

   To take a photo out of a group, move its { ... }, block out of the
   photos [ ] list and paste it among the other single photos.


   SINGLE-PHOTO GROUPS (optional, group)
   -------------------------------------
   Add  single: true,  to a group that has exactly ONE photo that is not
   marked progress: true. On this page the group is then drawn as an
   ordinary single photo: no group panel, no title bar. It uses that
   photo's name, short, crop and zoom (the name falls back to the group's
   title, and the date to the group's date). Its "Project Details" link
   still opens the group's project page, which shows the group's
   description and ALL of its photos, progress photos included.
   If the group has two or more regular photos, this line is ignored.

     {
       group: "Project title",
       single: true,
       long: "...",
       photos: [
         { file: "final.jpg", name: "Final", short: "..." },
         { file: "sketch.jpg", progress: true, name: "Sketch", short: "..." }
       ]
     },


   PROJECT DETAILS LAYOUT: SECTION 1, SECTION 2, WRAP UP (optional)
   ----------------------------------------------------------------
   The Project Details page follows the "Website: Process Page" guide:

     Title
     Lead image      the first photo that isn't progress: true
     Description     the entry's "long" text
     Section 1       text on the left, one image on the right
     Section 2       text on the left, one image on the right
     Wrap Up         a one-sentence conclusion, then image(s) of the end
                     product (usually different from the lead image)

   Section 1, Section 2 and Wrap Up are optional. Add any of these to a
   single photo's block or a group's block; a part you leave out is simply
   not shown.

     section1: {
       heading: "Brainstorming",              (optional)
       text: "Two or three sentences.",
       file: "sketch.jpg",                    (optional, same folder)
       caption: "Early thumbnails"            (optional)
     },
     section2: {
       heading: "A change of direction",
       text: "Two or three sentences.",
       file: "draft.jpg"
     },
     wrapUp: {
       text: "One sentence that brings us to the end product.",
       files: ["end-1.jpg", "end-2.jpg"]      (one or more)
     },

   wrapUp can also be just the sentence:  wrapUp: "One sentence.",

   Images named in section1, section2 or wrapUp don't need to be listed in
   a group's photos. To keep an image off this page's main gallery, just
   name it there and don't list it in photos. If it is listed, it is shown
   in its section on the Project Details page instead of twice.
   Progress photos that aren't used in a section still appear in the
   "Progress" list. The Wrap Up always comes last.
   Colors and fonts are not affected by any of this.


   CROPPING THUMBNAILS (optional, any photo)
   -----------------------------------------
   Every thumbnail on the page is drawn in the same standard frame, so
   photos of different shapes get trimmed to fit. By default the trim is
   centered. To choose what stays in view, add either or both of these to
   a photo's block (don't forget the comma after the line before it):

        crop: "50% 20%",   which part of the photo to keep. The first
                           number is left-to-right (0% keeps the left
                           edge, 100% keeps the right edge), the second
                           is top-to-bottom (0% keeps the top, 100% keeps
                           the bottom). "50% 50%" is the center. Words
                           work too: "left top", "center bottom".

        zoom: 1.5,         1 = no zoom. 1.5 = 50% closer, 2 = twice as
                           close, zooming in toward the crop point.

   Cropping only affects the thumbnails. The "Project Details" page always
   shows photos whole.

   (The shape of the standard frame itself is set in one place: the
   --gallery-aspect line at the top of styles.css.)


   Save this file and refresh the website in your browser to see changes.
   To remove something, delete its whole { ... }, block.
   ========================================================================= */

window.PHOTOGRAPHY_ITEMS = [
  {
    file: "IMG_0229.jpg-1.jpg",
    section: "Documentary",
    link: false,
    name: "The Train in the Window",
    date: "2023",
    short: "Framing the beautiful breaking dawn of the old world with a decaying window.",
    long: "Add the longer description here — this is what shows up when someone clicks \"Read more.\""
  },
  {
    file: "IMG_0673.jpg",
    section: "Studio Work",
    link: false,
    name: "Floating Mushroom",
    date: "2023",
    short: "Studio project that worked with capturing the beauty of nature in a studio environment.",
    long: "Add the longer description here — this is what shows up when someone clicks \"Read more.\"",
    crop: "50% 40%"
  },
  {
    file: "IMG_0084.jpg",
    section: "Documentary",
    link: false,
    name: "Bucket in the Dark",
    date: "2023",
    short: "In a class project to photograph the beauty in a rundown building sat a bucket in the sun.",
    long: "Add the longer description here — this is what shows up when someone clicks \"Read more.\""
  },
  {
    group: "Macro Milkweed",
    section: "Studio Work",
    link: false,
    date: "2023",
    long: "The description of the whole series goes here — this is what shows up on the \"Read more\" page for every photo in this group.",
    photos: [
      {
        file: "IMG_1079.jpg",
        name: "Macro Milkweed",
        short: "Studio project that worked with capturing the beauty of nature in a studio environment."
      },
      {
        file: "IMG_1085.jpg",
        name: "Macro Milkweed",
        short: "Studio project that worked with capturing the beauty of nature in a studio environment."
      }
    ]
  },
  {
    file: "glass.1.final.schreier.Analiese.JPG",
    section: "Studio Work",
    link: false,
    name: "Glass study",
    date: "2026",
    short: "A studio lighting final that focused on line quality.",
    long: "Add the longer description here — this is what shows up when someone clicks \"Read more.\"",
    crop: "50% 40%"
  },
  {
    file: "IMG_7737.jpg",
    section: "Studio Work",
    link: false,
    name: "Glasss with Flower",
    date: "2026",
    short: "A studio lighting final that combined glass and shadow to depict the delicate balance.",
    long: "Add the longer description here — this is what shows up when someone clicks \"Read more.\"",
    crop: "center bottom"
  },
  {
    group: "Senegal",
    section: "Documentary",
    link: false,
    date: "2022",
    long: "The description of the whole series goes here — this is what shows up on the \"Read more\" page for every photo in this group.",
    photos: [
      {
        file: "IMG_5156-1-3.jpg",
        name: "Returning with Lunch",
        short: "A girl returning to her family with their lunch in Senegal.",
        crop: "center top"
      },
      {
        file: "IMG_5361-1-3.jpg",
        name: "Sitting in the Waiting",
        short: "A young boy that was waiting for his turn to see the doctor in rural Senegal.",
        crop: "50% 40%"
      },
      {
        file: "IMG_5724-1-3.jpg",
        name: "The Wanderer",
        short: "A Samba (oldest boy that leads cattle) guiding his donkeys to water."
      },
      {
        file: "IMG_5740-1-2.jpg",
        name: "Dance in the Sand",
        short: "Senegalese boy teaching foreigners how to dance.",
        crop: "center top"
      }
    ]
  }
];
