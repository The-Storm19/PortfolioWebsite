/* =========================================================================
   GRAPHIC DESIGN — CONTENT LIST
   =========================================================================
   This file controls everything that shows up on the Graphic Design page.
   You do not need to touch any other file to add, remove, or edit a project.

   Everything goes inside the square brackets [ ] at the bottom of this
   file, in the order you want it to appear. Put the image files in this
   same "Graphic Design" folder, next to this config.js file.


   A SINGLE PHOTO
   --------------
   Copy one whole block, from the opening "{" to the closing "},", and fill
   in the five fields:

        file   the exact image file name, including its extension
               (e.g. "poster-series.jpg"). Capitalization must match exactly.

        name   the project title shown under the image

        date   the date and/or client name shown under the title
               (e.g. "Client Name — 2025")

        short  one or two sentences shown on the page

        long   the fuller description shown when someone clicks "Project Details"


   A GROUP OF PHOTOS
   -----------------
   A group is a set of photos that belong to one project. On the page it
   gets its own titled section, visibly separate from everything else.
   When someone clicks "Project Details" on any photo in a group, they land on a
   page showing the group's description and ALL of the photos in the group.

   Copy a whole group block, from its "{" to its closing "},":

     {
       group: "Project title",
       date: "2025",
       long: "The description of the whole project.",
       photos: [
         { file: "one.jpg", name: "First photo", short: "A sentence." },
         { file: "two.jpg", name: "Second photo", short: "A sentence." }
       ]
     },

        group  the title shown above the group
        date   shown under the title (optional)
        long   ONE description for the whole project, shown on the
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

window.GRAPHIC_DESIGN_ITEMS = [

 {
    file: "HardCider_Mockup@0.25x.jpg",
    name: "Hard Cider Packaging",
    date: "2026",
    long: "Product label design for a brewer that made small-batch, handcrafted wine and hard cider. The customer wanted an illustrated character inspired by a Mari Lwyd and shillelagh walking stick. One hand is holding a stick that looks like a clove, and the other hand is holding a stick of cinnamon. The customer wanted a vintage, elegant feel for the design.",
    crop: "50% 80%",
    zoom: 1.5
  },
 {
    file: "Lambein-Sweatshirt@0.25x.jpg",
    name: "Hall Brawl Contest Winner",
    date: "2026",
    long: "The sweatshirt design was inspired by the unique building architecture of Lambein residence hall, while taking a minimalist approach to create wearable college attire. The design won the Hall Brawl Contest and was produced into sweatshirts sold on the campus. In the end, this design won but was changed to add a bible verse. Therefore, the font is not the same as had originally been envisioned.",
    crop: "center center",
    zoom: 1.25
  },
  {
    file: "ProductReplacement@0.25x.jpg",
    name: "Vine and Branches Logo",
    date: "2026",
    long: "",
    single: true,
    photos: [
    {
      file: "ProductReplacement.jpg",
      name: "Vine and Branches Logo",
      long: "This logo was redesigned for a church young adult group. The client requested that it include the letters V and B. The sideways oval represents a crown, while the cross replaced the “and” symbol, both representing Christian faith. Multiple iterations were created to achieve a final, successful product.",
      zoom: 1.25,
      spotlight: true
    },  
    {
      file: "V+B_ProgressPage/V+B_Process01.jpg",
      progress: true,
      short: "The client requested a branded logo that they could use online and in print publications that would identify, and be recognizable, to people searching for a group of college and career Christians with which they may want to participate. Several of the deliverables were of an oval shape, use of the Letters “V&B” rather than the full name of Vine and Branches, and to reflect the Christian Atmosphere. The client wanted a simple, modern, clean look.The initial ideas for the logo for this client were to just use the letters V&B and possibly a cross. As the project progressed and upon looking at the style of the home church for this group I felt that a slightly softer look may be a better fit. It was then discussed to use images of a leafing vine, or possibly lantern."
    },
    {
      file: "V+B_ProgressPage/V+B_Process02.jpg",
      progress: true,
      short: "While the use of a lantern would help the group identify with the specific church the group affiliates with, it ultimately caused the logo to be too busy. The use of the lamp was dropped in favor of a small cross between the V and B, which also stood in for the & in Vine and Branches.\n\tThe initial design of the logo only included the vine and the V&B letters. It was, however, determined that people seeing the logo with no connection to the group would not be able to identify and seek to connect with the group. For this reason, the decision to add a small full name of the group and its tagline would be a more desirable choice.\n\tThe shape of the logo and the opening of the vine at the bottom of the logo made it a workable solution to add that information, as it completed the visual flow of the oval."
    },
  ],
     wrapUp: {
      text: "The final logo for the client did a better job of capturing the essence of the group with the inclusion of the design element of the vine and leaves, along with providing a visual connection to the name of the group."
     }
    },
  {
    group: "Children's Book Covers",
    date: "2025",
    long: "During my internship with Masthof Press, this was a collaboration with the authors of the book to design the layout and cover.",
    photos: [
      {
        file: "Book1_Mockup0.5x.jpg",
        name: "Children's Book Cover Design",
        zoom: 1.5
      },
      {
        file: "Book2_Mockup0.25x.jpg",
        name: "Children's Book Cover Design",
        zoom: 1.5
      }
    ]
  },
{
       group: "Maple Syrup",
       date: "2026",
       long: "Maple syrup labels that reflect the natural, rustic feel of the company while making it easy to recognize. Along with a tab for the top to show that they are fresh and to indicate the grade of the syrup. Together, the designs create a cohesive and minimalistic look that highlights the maple syrup and its presentation.",
       photos: [
         { file: "SchreierAnaliese_Photoshop@0.5x.jpg", name: "Full Bottle" },
         { file: "SchreierAnaliese_MiniFront.jpeg", name: "Sampler Bottle" }
       ]
     },
  {
    file: "SchreierBusinessCard_Mockup@0.25x.jpg",
    name: "Small Business Branding",
    date: "2025",
    long: "Designed a Logo and branding package for an LLC contracting business based on the customer's initial needs and feedback."
  },
  {
    file: "Free_Keychain_Mockup_3@0.25x.jpg",
    name: "Event Competition Logo Design",
    date: "2025",
    long: "This design was selected as a runner-up in a logo competition for the Schuylkill River Sojourn for the summer of 2025. The famous Peacock Bridge located on the river and a kayak paddle were chosen as symbols to represent and commemorate the event."
  },
  {
    file: "Free_Toiletry_Bag_Mockup@0.25x.jpg",
    name: "Screen Printing Shirt Design",
    date: "2026",
    long: "Used blocks of pure color to depict a deer in a field of flowers."
  },
  {
    group: "Senegal Village Illustrations",
    date: "2025",
    long: "This flyer was influenced by time abroad in Africa and pulls inspiration from traditional African art style, which is especially noticeable in the pattern of her dresses. These illustrations are meant to show the joy and simplicity of life that a Senegalese woman experiences daily.",
    photos: [
      {
        file: "African_Flyer_Mockup@0.5x.jpg",
        name: "Narrative-Driven Imagery for Flyer",
      },
      {
        file: "Final02.jpg",
        name: "African Woman with Mortar and Pestle",
      },
      {
        file: "Series_2.jpg",
        name: "African Woman Carrying Water",
      }
    ]
  }
];
