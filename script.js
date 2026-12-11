// ---------------------------------------------------------------------
// Mobile nav toggle
// ---------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.primary-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
});

// ---------------------------------------------------------------------
// Gallery rendering
//
// Turns a config array (see Photography/config.js or
// "Graphic Design/config.js") into gallery cards inside the given
// container element. An entry in that array is either:
//
//   - a single photo:  { file, name, date, short, long }
//   - a group:         { group, date, long, photos: [ { file, name, short }, ... ] }
//
// Optional fields (see the config.js files for details):
//   link: false        on a photo or group: hide its "Project Details" link
//   progress: true     on a photo in a group: leave it off the gallery page
//                      and show it only on the Project Details page
//   section: "Name"    on a photo or group: entries sharing a section name are
//                      gathered into one titled, visibly separate panel
// And, for a page that passes { hoverCaptions: true } to renderGalleryItems,
// each photo's `short` description appears when the photo is hovered.
//
// A group gets its own titled, visibly separate section, and all of its
// photos share the group's one "long" description.
//
// Every thumbnail is drawn in the same standard frame (set once, by
// --gallery-aspect in styles.css). Optional `crop` and `zoom` fields on
// a photo in config.js decide which part of the photo that frame shows.
//
// If an image fails to load (missing file, typo in the name, etc.) the
// card falls back to a plain tinted panel instead of a broken-image icon.
// ---------------------------------------------------------------------

var GALLERY_FALLBACK_PAIRS = [
  ['#3C4630', '#18190F'],
  ['#18190F', '#803500'],
  ['#803500', '#3C4630'],
  ['#1D2642', '#18190F']
];

// Builds the web address of an image from its folder and file name. Each
// part of the path is encoded separately, so characters such as # ? % & in
// a file name (e.g. "Book#1_Mockup.jpg") can't be mistaken for URL
// punctuation.
function imageUrl(folder, file) {
  return (folder + '/' + file).split('/').map(encodeURIComponent).join('/');
}

function isGalleryGroup(entry) {
  return !!entry && Array.isArray(entry.photos);
}

// Applies the optional per-photo crop settings from config.js:
//   crop  where to anchor the crop, e.g. "50% 20%" or "left top"
//   zoom  1 = no zoom, 2 = twice as close
function applyCrop(img, item) {
  if (item.crop) img.style.objectPosition = item.crop;

  var zoom = parseFloat(item.zoom);
  if (zoom > 1) {
    img.style.transformOrigin = item.crop || 'center';
    img.style.transform = 'scale(' + zoom + ')';
  }
}

// Every link from the gallery to a project page uses this label.
// (Hide any one of them with `link: false` in config.js.)
var PROJECT_LINK_LABEL = 'Project Details';

function buildProjectLink(folder, file) {
  var link = document.createElement('a');
  link.className = 'text-link gallery-more-link';
  link.href = 'work.html?folder=' + encodeURIComponent(folder) + '&file=' + encodeURIComponent(file);
  link.textContent = PROJECT_LINK_LABEL;
  return link;
}

function buildGalleryCard(item, folder, index, options, showLink) {
  var card = document.createElement('article');
  card.className = 'gallery-card';
  if (options.type) card.setAttribute('data-type', options.type);

  // When the page asks for hover captions, the short description sits over
  // the photo and fades in on hover (or keyboard focus).
  var hoverOn = !!options.hoverCaptions && !!item.short;

  var frame = document.createElement('div');
  frame.className = 'gallery-frame';

  if (item.file) {
    var img = document.createElement('img');
    img.src = imageUrl(folder, item.file);
    img.alt = item.name || '';
    img.loading = 'lazy';
    applyCrop(img, item);
    img.addEventListener('load', function () {
      // Only a successfully loaded photo opens the lightbox — a
      // fallback panel has no full-resolution image to show.
      frame.classList.add('gallery-frame--clickable');
      frame.setAttribute('tabindex', '0');
      frame.setAttribute('role', 'button');
      frame.setAttribute('aria-label', 'View full image' + (item.name ? ': ' + item.name : ''));
    });
    img.addEventListener('error', function () {
      img.remove();
      var pair = GALLERY_FALLBACK_PAIRS[index % GALLERY_FALLBACK_PAIRS.length];
      frame.style.setProperty('--c1', pair[0]);
      frame.style.setProperty('--c2', pair[1]);
      frame.classList.add('gallery-frame--fallback');
    });
    frame.appendChild(img);

    frame.addEventListener('click', function () {
      if (frame.classList.contains('gallery-frame--clickable')) {
        openLightbox(img.src, img.alt);
      }
    });
    frame.addEventListener('keydown', function (e) {
      if ((e.key === 'Enter' || e.key === ' ') && frame.classList.contains('gallery-frame--clickable')) {
        e.preventDefault();
        openLightbox(img.src, img.alt);
      }
    });
  }

  if (hoverOn) {
    var hover = document.createElement('div');
    hover.className = 'gallery-hover';
    var hoverText = document.createElement('p');
    hoverText.textContent = item.short;
    hover.appendChild(hoverText);
    frame.appendChild(hover);
    frame.classList.add('gallery-frame--has-hover');
  }
  card.appendChild(frame);

  var body = document.createElement('div');
  body.className = 'gallery-body';

  if (item.name) {
    var heading = document.createElement('h3');
    heading.className = 'h-card';
    heading.textContent = item.name;
    body.appendChild(heading);
  }

  if (item.date) {
    var meta = document.createElement('p');
    meta.className = 'meta';
    meta.textContent = item.date;
    body.appendChild(meta);
  }

  if (item.short) {
    var short = document.createElement('p');
    // With hover captions on, this copy only shows on devices that can't
    // hover (phones/tablets); see .gallery-short-touch in styles.css.
    if (hoverOn) short.className = 'gallery-short-touch';
    short.textContent = item.short;
    body.appendChild(short);
  }

  if (showLink && item.file) {
    body.appendChild(buildProjectLink(folder, item.file));
  }

  card.appendChild(body);
  return card;
}

function isProgressPhoto(photo) {
  return !!photo && !!photo.progress;
}

// A group can opt in to being shown as a single photo (single: true in
// config.js). That only applies when it has exactly ONE photo that is not
// marked progress: true; returns that photo, or null.
function singleGroupPhoto(group) {
  if (!group || !group.single || !Array.isArray(group.photos)) return null;
  var regular = group.photos.filter(function (p) {
    return !!p && !!p.file && !isProgressPhoto(p);
  });
  return regular.length === 1 ? regular[0] : null;
}

// True when a group has anything to show on its Project Details page.
function groupHasDetails(group) {
  var hasProgress = group.photos.some(function (p) { return isProgressPhoto(p); });
  return !!(group.long || group.spotlight || hasProgress ||
    group.section1 || group.section2 || group.wrapUp);
}

function buildGalleryGroup(group, folder, startIndex, options) {
  var section = document.createElement('section');
  section.className = 'gallery-group';
  if (options.type) section.setAttribute('data-type', options.type);
  if (group.group) section.setAttribute('aria-label', group.group);

  // Progress photos (progress: true) never appear here; they only show on
  // the group's Project Details page.
  var visible = group.photos.filter(function (p) { return !isProgressPhoto(p); });

  // One "Project Details" link per group, below its photos, pointing at the
  // group's project page. (Any photo in the group opens the same page, so
  // the first one is used.)
  var firstFile = '';
  visible.concat(group.photos).some(function (p) {
    if (p && p.file) { firstFile = p.file; return true; }
    return false;
  });
  var hasMore = group.link !== false && !!firstFile && groupHasDetails(group);

  if (group.group || group.date) {
    var head = document.createElement('div');
    head.className = 'gallery-group-head';

    if (group.group) {
      var title = document.createElement('h2');
      title.className = 'gallery-group-title';
      title.textContent = group.group;
      head.appendChild(title);
    }

    if (group.date) {
      var meta = document.createElement('p');
      meta.className = 'meta';
      meta.textContent = group.date;
      head.appendChild(meta);
    }

    section.appendChild(head);
  }

  if (visible.length) {
    var grid = document.createElement('div');
    // A group with fewer than 3 photos has a single row, so its columns
    // match its photo count (1 or 2); otherwise the standard grid applies.
    grid.className = 'gallery-grid' +
      (visible.length < 3 ? ' gallery-grid--cols-' + visible.length : '');
    visible.forEach(function (photo, i) {
      // The group shows one link of its own, so the individual photo
      // cards don't get one.
      grid.appendChild(buildGalleryCard(photo, folder, startIndex + i, options, false));
    });
    section.appendChild(grid);
  }

  if (hasMore) {
    var foot = document.createElement('div');
    foot.className = 'gallery-group-foot';
    foot.appendChild(buildProjectLink(folder, firstFile));
    section.appendChild(foot);
  }

  return section;
}

// A titled, visibly separate panel that holds every entry sharing one
// `section` name in config.js (e.g. "Documentary", "Studio Work").
function buildGallerySection(name, options, position) {
  var section = document.createElement('section');
  section.className = 'gallery-category' + (position % 2 === 1 ? ' gallery-category--alt' : '');
  if (options.type) section.setAttribute('data-type', options.type);
  section.setAttribute('aria-label', name);

  var head = document.createElement('div');
  head.className = 'gallery-category-head';
  var title = document.createElement('h2');
  title.className = 'gallery-category-title';
  title.textContent = name;
  head.appendChild(title);
  section.appendChild(head);

  var grid = document.createElement('div');
  grid.className = 'gallery-grid';
  section.appendChild(grid);

  return { element: section, grid: grid };
}

function renderGalleryItems(items, folder, container, options) {
  if (!container || !items || !items.length) return;
  options = options || {};

  var frag = document.createDocumentFragment();
  var index = 0;

  function addEntry(entry, parent) {
    var solo = singleGroupPhoto(entry);
    if (solo) {
      // A group marked single: true with exactly one regular photo is drawn
      // as an ordinary single photo card. Its name falls back to the group's
      // title and its date to the group's date. The Project Details link
      // still opens the whole group (every photo, progress photos too).
      var item = {};
      Object.keys(solo).forEach(function (key) { item[key] = solo[key]; });
      if (!item.name) item.name = entry.group;
      if (!item.date) item.date = entry.date;
      var soloLink = entry.link !== false && groupHasDetails(entry);
      parent.appendChild(buildGalleryCard(item, folder, index, options, soloLink));
      index += 1;
    } else if (isGalleryGroup(entry)) {
      parent.appendChild(buildGalleryGroup(entry, folder, index, options));
      index += entry.photos.length;
    } else {
      var showLink = !!entry.long && entry.link !== false;
      parent.appendChild(buildGalleryCard(entry, folder, index, options, showLink));
      index += 1;
    }
  }

  var hasSections = items.some(function (e) { return !!(e && e.section); });

  if (!hasSections) {
    items.forEach(function (entry) { addEntry(entry, frag); });
    container.appendChild(frag);
    return;
  }

  // Gather entries by section name, in the order each name first appears.
  // Entries with no section stay loose, where they first appear.
  var buckets = [];
  items.forEach(function (entry) {
    var name = (entry && entry.section) || '';
    var bucket = null;
    buckets.forEach(function (b) { if (b.name === name) bucket = b; });
    if (!bucket) {
      bucket = { name: name, entries: [] };
      buckets.push(bucket);
    }
    bucket.entries.push(entry);
  });

  var sectionCount = 0;
  buckets.forEach(function (bucket) {
    if (!bucket.name) {
      bucket.entries.forEach(function (entry) { addEntry(entry, frag); });
      return;
    }
    var built = buildGallerySection(bucket.name, options, sectionCount);
    sectionCount += 1;
    bucket.entries.forEach(function (entry) { addEntry(entry, built.grid); });
    frag.appendChild(built.element);
  });

  container.appendChild(frag);
}

// ---------------------------------------------------------------------
// Lightbox
//
// Clicking (or pressing Enter/Space on) a gallery photo opens it at
// full resolution, uncropped, over a dark overlay. One overlay element
// is created and reused for every card on the page.
// ---------------------------------------------------------------------

var lightboxEl = null;
var lightboxImgEl = null;
var lightboxReturnFocusTo = null;

function ensureLightbox() {
  if (lightboxEl) return lightboxEl;

  lightboxEl = document.createElement('div');
  lightboxEl.className = 'lightbox-overlay';
  lightboxEl.setAttribute('role', 'dialog');
  lightboxEl.setAttribute('aria-modal', 'true');
  lightboxEl.setAttribute('aria-label', 'Full-size image');
  lightboxEl.hidden = true;

  var closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'lightbox-close';
  closeBtn.setAttribute('aria-label', 'Close full-size image');
  closeBtn.innerHTML = '&times;';
  closeBtn.addEventListener('click', closeLightbox);

  lightboxImgEl = document.createElement('img');
  lightboxImgEl.className = 'lightbox-image';

  lightboxEl.appendChild(closeBtn);
  lightboxEl.appendChild(lightboxImgEl);

  // Click on the dark backdrop (not the image or button) closes it.
  lightboxEl.addEventListener('click', function (e) {
    if (e.target === lightboxEl) closeLightbox();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lightboxEl && !lightboxEl.hidden) closeLightbox();
  });

  document.body.appendChild(lightboxEl);
  return lightboxEl;
}

function openLightbox(src, alt) {
  var el = ensureLightbox();
  lightboxImgEl.src = src;
  lightboxImgEl.alt = alt || '';
  el.hidden = false;
  document.body.classList.add('lightbox-open');
  lightboxReturnFocusTo = document.activeElement;
  el.querySelector('.lightbox-close').focus();
}

function closeLightbox() {
  if (!lightboxEl || lightboxEl.hidden) return;
  lightboxEl.hidden = true;
  lightboxImgEl.src = '';
  document.body.classList.remove('lightbox-open');
  if (lightboxReturnFocusTo && typeof lightboxReturnFocusTo.focus === 'function') {
    lightboxReturnFocusTo.focus();
  }
}

// ---------------------------------------------------------------------
// Home hero collage
//
// Scrolls the photos listed in photos/config.js past, behind the static
// logo on the home page, as a collage of horizontal strips. Every photo
// is shown whole (never cropped) at its own proportions.
//
// The layout adapts to the screen: wide screens get fewer, taller strips
// and phones get more, shorter ones, so photos stay a comfortable size
// and a good number of them are visible side by side. It re-plans itself
// when the window is resized or the phone is rotated.
//
// Each photo is preloaded first (its proportions are needed for the
// layout), so a missing or misspelled file is quietly skipped.
// ---------------------------------------------------------------------

// How fast the collage drifts, in pixels per second. Lower = slower.
// (Strips move at slightly different speeds around this value.)
var heroSpeed = 30;

// Space between photos, in pixels.
var heroGap = 6;

// Chooses how many strips fit best: aim for strips about 22% as tall as
// the screen is wide, kept between 180px and 300px.
function pickHeroRows(width, height, photoCount) {
  var target = Math.min(300, Math.max(180, width * 0.22));
  var rows = Math.round(height / target);
  return Math.max(1, Math.min(rows, 5, photoCount));
}

// Plans each strip: which photos it holds (every photo, starting from a
// different one in each strip so neighbours differ), repeated until the
// strip is comfortably wider than the screen, plus its speed and direction.
function planHeroRows(photos, rows, width, height) {
  var rowH = (height - (rows - 1) * heroGap) / rows;
  var plan = [];

  for (var r = 0; r < rows; r++) {
    var start = Math.round(r * photos.length / rows);
    var seq = [];
    var span = 0;
    var i = 0;

    do {
      var p = photos[(start + i) % photos.length];
      seq.push(p);
      span += rowH * p.ratio + heroGap;
      i += 1;
    } while (i % photos.length !== 0 || span * 0.8 < width);

    var speed = heroSpeed * (1 + 0.12 * (r % 3)) * (width < 600 ? 0.8 : 1);
    var dur = span / speed;

    plan.push({
      rowHeight: rowH,
      photos: seq,
      duration: dur,
      delay: -dur * ((r * 0.37) % 1),
      reverse: r % 2 === 1
    });
  }

  return plan;
}

function renderHeroCollage(slideshow, collage, photos) {
  var width = slideshow.clientWidth;
  var height = slideshow.clientHeight;
  var rows = pickHeroRows(width, height, photos.length);
  var plan = planHeroRows(photos, rows, width, height);

  collage.textContent = '';
  collage.style.setProperty('--hero-gap', heroGap + 'px');

  plan.forEach(function (row) {
    var rowEl = document.createElement('div');
    rowEl.className = 'hero-row' + (row.reverse ? ' hero-row--reverse' : '');
    // Explicit pixel sizes (rather than percentages) so every mobile
    // browser lays the strips out the same way.
    rowEl.style.height = row.rowHeight + 'px';

    var track = document.createElement('div');
    track.className = 'hero-track';
    track.style.animationDuration = row.duration.toFixed(2) + 's';
    track.style.animationDelay = row.delay.toFixed(2) + 's';

    // Two identical copies side by side, so the loop is seamless.
    for (var copy = 0; copy < 2; copy++) {
      row.photos.forEach(function (photo) {
        var img = document.createElement('img');
        img.src = photo.src;
        img.alt = '';
        img.draggable = false;
        img.style.height = row.rowHeight + 'px';
        img.style.width = (row.rowHeight * photo.ratio) + 'px';
        track.appendChild(img);
      });
    }

    rowEl.appendChild(track);
    collage.appendChild(rowEl);
  });

  return { rows: rows, width: width, height: height };
}

function startHeroCollage(slideshow, photos) {
  if (!photos.length) return;

  var collage = document.createElement('div');
  collage.className = 'hero-collage';
  collage.setAttribute('aria-hidden', 'true');
  slideshow.insertBefore(collage, slideshow.firstChild);

  var state = renderHeroCollage(slideshow, collage, photos);

  // Re-plan on resize / rotation. Small height-only changes (e.g. a phone's
  // address bar sliding away) are ignored so the collage doesn't restart.
  var timer = null;
  window.addEventListener('resize', function () {
    clearTimeout(timer);
    timer = setTimeout(function () {
      var width = slideshow.clientWidth;
      var height = slideshow.clientHeight;
      var rows = pickHeroRows(width, height, photos.length);
      var heightShift = Math.abs(height - state.height) / state.height;
      if (rows !== state.rows || width !== state.width || heightShift > 0.15) {
        state = renderHeroCollage(slideshow, collage, photos);
      }
    }, 200);
  });
}

document.addEventListener('DOMContentLoaded', function () {
  var slideshow = document.querySelector('.hero-slideshow');
  if (!slideshow) return;

  var files = (window.HERO_PHOTOS || []).slice(0, 10);
  if (!files.length) return;

  var results = new Array(files.length);
  var remaining = files.length;

  files.forEach(function (file, i) {
    var probe = new Image();
    probe.onload = function () {
      if (probe.naturalWidth && probe.naturalHeight) {
        results[i] = {
          src: probe.src,
          ratio: probe.naturalWidth / probe.naturalHeight
        };
      }
      settle();
    };
    probe.onerror = function () { settle(); };
    probe.src = imageUrl('photos', file);
  });

  function settle() {
    remaining -= 1;
    if (remaining === 0) {
      startHeroCollage(slideshow, results.filter(Boolean));
    }
  }
});

function startHeroSlideshow(slideshow, files) {
  if (!files.length) return;

  files.forEach(function (file, i) {
    var slide = document.createElement('div');
    slide.className = 'hero-slide' + (i === 0 ? ' is-active' : '');
    slide.style.backgroundImage = 'url("' + imageUrl('photos', file) + '")';
    slideshow.insertBefore(slide, slideshow.firstChild);
  });

  if (files.length < 2) return;

  var slides = slideshow.querySelectorAll('.hero-slide');
  var current = 0;
  setInterval(function () {
    slides[current].classList.remove('is-active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('is-active');
  }, hangTime);
}

// ---------------------------------------------------------------------
// Work detail page (work.html)
//
// Reads ?folder= and &file= from the page's own address, finds the
// matching entry in Graphic Design/config.js or Photography/config.js,
// and renders it. This is what a gallery card's "Read more" link points to.
//
//   - A single photo shows the photo, title, date, and long description.
//   - A photo that belongs to a group shows the group's title, date, and
//     long description, followed by every photo in that group.
//
// Photos on this page are never cropped — they're shown whole, at their
// own proportions.
// ---------------------------------------------------------------------

// Finds the photo with the given file name, whether it's standing alone
// or inside a group. Returns { photo, group } (group is null when the
// photo stands alone), or null if there's no match.
function findWorkEntry(items, file) {
  for (var i = 0; i < items.length; i++) {
    var entry = items[i];
    if (isGalleryGroup(entry)) {
      for (var j = 0; j < entry.photos.length; j++) {
        if (entry.photos[j].file === file) return { photo: entry.photos[j], group: entry };
      }
    } else if (entry.file === file) {
      return { photo: entry, group: null };
    }
  }
  return null;
}

function buildWorkPhotoFrame(folder, item, lazy) {
  var frame = document.createElement('div');
  frame.className = 'gallery-frame gallery-frame--natural';

  var img = document.createElement('img');
  img.src = imageUrl(folder, item.file);
  img.alt = item.name || '';
  if (lazy) img.loading = 'lazy';
  img.addEventListener('error', function () {
    img.remove();
    frame.classList.add('gallery-frame--fallback');
    frame.style.setProperty('--c1', GALLERY_FALLBACK_PAIRS[0][0]);
    frame.style.setProperty('--c2', GALLERY_FALLBACK_PAIRS[0][1]);
  });
  frame.appendChild(img);

  return frame;
}

// ---------------------------------------------------------------------
// Project Details page layout (follows the "Website: Process Page" guide)
//
//   Title (and date)
//   Lead image           the first regular photo, shown whole and large
//   Description          the entry's `long` text
//   Section 1            text on the left, one image on the right
//   Section 2            text on the left, one image on the right
//   (any other photos, then the Progress list, if there are any)
//   Wrap Up              one sentence, then image(s) of the end product
//
// Section 1, Section 2 and Wrap Up come from optional fields in config.js
// (section1, section2, wrapUp). A part that isn't filled in is simply left
// out. They work on single photos and on groups.
// ---------------------------------------------------------------------

// The file names a Wrap Up lists (wrapUp may be a plain sentence, or an
// object with `text` and `files` / `file`).
function wrapUpFiles(wrapUp) {
  if (!wrapUp || typeof wrapUp === 'string') return [];
  if (Array.isArray(wrapUp.files)) return wrapUp.files.filter(Boolean);
  return wrapUp.file ? [wrapUp.file] : [];
}

// Every file used by Section 1, Section 2 or the Wrap Up, so the same photo
// isn't shown a second time further down the page.
function workClaimedFiles(entry) {
  var claimed = {};
  [entry.section1, entry.section2].forEach(function (s) {
    if (s && s.file) claimed[s.file] = true;
  });
  wrapUpFiles(entry.wrapUp).forEach(function (f) { claimed[f] = true; });
  return claimed;
}

function buildWorkLead(folder, photo, title, spotlight, captioned) {
  var figure = document.createElement('figure');
  figure.className = 'work-lead';
  figure.appendChild(buildWorkPhotoFrame(folder, photo, false));
  if (!captioned) return figure;

  var caption = document.createElement('figcaption');
  caption.className = 'gallery-body';

  // The page title already names the project, so the photo's own name is
  // only repeated when it says something different.
  if (photo.name && photo.name !== title) {
    var name = document.createElement(spotlight ? 'h2' : 'h3');
    name.className = spotlight ? 'h-section' : 'h-card';
    name.textContent = photo.name;
    caption.appendChild(name);
  }

  if (photo.date) {
    var meta = document.createElement('p');
    meta.className = 'meta';
    meta.textContent = photo.date;
    caption.appendChild(meta);
  }

  if (photo.short) {
    var short = document.createElement('p');
    short.textContent = photo.short;
    caption.appendChild(short);
  }

  if (caption.childNodes.length) figure.appendChild(caption);
  return figure;
}

// Section 1 / Section 2: text on the left, one image on the right.
// data = { heading, text, file, caption } (every part optional)
function buildWorkSection(folder, data, label, title) {
  var section = document.createElement('section');
  section.className = 'work-section';
  section.setAttribute('aria-label', data.heading || label);

  var text = document.createElement('div');
  text.className = 'work-section-text';

  if (data.heading) {
    var heading = document.createElement('h2');
    heading.className = 'h-card work-section-heading';
    heading.textContent = data.heading;
    text.appendChild(heading);
  }

  if (data.text) {
    var p = document.createElement('p');
    p.textContent = data.text;
    text.appendChild(p);
  }

  section.appendChild(text);

  if (data.file) {
    var figure = document.createElement('figure');
    figure.className = 'work-section-figure';
    figure.appendChild(buildWorkPhotoFrame(folder, {
      file: data.file,
      name: data.alt || data.heading || title || ''
    }, true));

    if (data.caption) {
      var cap = document.createElement('figcaption');
      cap.className = 'caption';
      cap.textContent = data.caption;
      figure.appendChild(cap);
    }

    section.appendChild(figure);
  } else {
    section.classList.add('work-section--text-only');
  }

  return section;
}

// Wrap Up: a one-sentence conclusion, then image(s) of the end product.
// wrapUp = "One sentence."   or   { heading, text, files: [...] }
function buildWrapUp(folder, wrapUp, title) {
  var isText = typeof wrapUp === 'string';
  var text = isText ? wrapUp : (wrapUp.text || '');
  var files = wrapUpFiles(wrapUp);
  if (!text && !files.length) return null;

  var section = document.createElement('section');
  section.className = 'work-wrapup';
  section.setAttribute('aria-label', 'Wrap Up');

  var heading = document.createElement('h2');
  heading.className = 'h-card work-wrapup-title';
  heading.textContent = (!isText && wrapUp.heading) || 'Wrap Up';
  section.appendChild(heading);

  if (text) {
    var p = document.createElement('p');
    p.className = 'lede';
    p.textContent = text;
    section.appendChild(p);
  }

  if (files.length) {
    var grid = document.createElement('div');
    grid.className = 'work-wrapup-photos' + (files.length === 1 ? ' work-wrapup-photos--1' : '');
    files.forEach(function (file) {
      var figure = document.createElement('figure');
      figure.appendChild(buildWorkPhotoFrame(folder, { file: file, name: title || '' }, true));
      grid.appendChild(figure);
    });
    section.appendChild(grid);
  }

  return section;
}

// Builds the whole page from a plain description of it:
//   { title, date, description, regular: [photos], progress: [photos],
//     section1, section2, wrapUp, spotlight, leadCaption }
function renderWorkPage(container, folder, page) {
  container.classList.add('work-detail--stacked');
  if (page.title) document.title = page.title + ' \u2014 Analiese Schreier';

  var head = document.createElement('div');
  head.className = 'work-group-head';

  if (page.title) {
    var heading = document.createElement('h1');
    heading.className = 'h-section';
    heading.textContent = page.title;
    head.appendChild(heading);
  }

  if (page.date) {
    var meta = document.createElement('p');
    meta.className = 'meta';
    meta.textContent = page.date;
    head.appendChild(meta);
  }

  container.appendChild(head);

  // Lead image: the first regular photo.
  var lead = page.regular[0];
  if (lead) {
    container.appendChild(
      buildWorkLead(folder, lead, page.title, !!page.spotlight, !!page.leadCaption)
    );
  }

  if (page.description) {
    var intro = document.createElement('div');
    intro.className = 'work-intro';
    var desc = document.createElement('p');
    desc.className = 'lede';
    desc.textContent = page.description;
    intro.appendChild(desc);
    container.appendChild(intro);
  }

  // Section 1 and Section 2.
  [page.section1, page.section2].forEach(function (data, i) {
    if (data && (data.text || data.heading || data.file)) {
      container.appendChild(buildWorkSection(folder, data, 'Section ' + (i + 1), page.title));
    }
  });

  // Any further regular photos.
  var others = page.regular.slice(1);
  if (others.length) {
    var grid = document.createElement('div');
    grid.className = 'work-group-photos';

    others.forEach(function (photo) {
      var figure = document.createElement('figure');
      figure.className = 'work-group-item';
      figure.appendChild(buildWorkPhotoFrame(folder, photo, true));

      var caption = document.createElement('figcaption');
      caption.className = 'gallery-body';

      if (photo.name) {
        var name = document.createElement('h3');
        name.className = 'h-card';
        name.textContent = photo.name;
        caption.appendChild(name);
      }

      if (photo.date) {
        var photoMeta = document.createElement('p');
        photoMeta.className = 'meta';
        photoMeta.textContent = photo.date;
        caption.appendChild(photoMeta);
      }

      if (photo.short) {
        var short = document.createElement('p');
        short.textContent = photo.short;
        caption.appendChild(short);
      }

      figure.appendChild(caption);
      grid.appendChild(figure);
    });

    container.appendChild(grid);
  }

  // Progress photos not already used by a section.
  if (page.progress.length) {
    container.appendChild(buildProgressSection(folder, page.progress));
  }

  // Wrap Up comes last.
  if (page.wrapUp) {
    var wrap = buildWrapUp(folder, page.wrapUp, page.title);
    if (wrap) container.appendChild(wrap);
  }
}

function renderWorkPhoto(container, folder, item) {
  renderWorkPage(container, folder, {
    title: item.name,
    date: item.date,
    description: item.long || item.short,
    regular: [item],
    progress: [],
    section1: item.section1,
    section2: item.section2,
    wrapUp: item.wrapUp,
    leadCaption: false
  });
}

// The "Progress" list on a Project Details page: every photo in the group
// marked progress: true, each shown small with its description beside it.
// For a progress photo, `name` is the step's title (optional) and `short`
// is the short description of that step.
function buildProgressSection(folder, photos) {
  var section = document.createElement('section');
  section.className = 'work-progress';

  var heading = document.createElement('h2');
  heading.className = 'h-card work-progress-title';
  heading.textContent = 'Progress';
  section.appendChild(heading);

  photos.forEach(function (photo) {
    var step = document.createElement('figure');
    step.className = 'work-progress-step';
    step.appendChild(buildWorkPhotoFrame(folder, photo, true));

    var text = document.createElement('figcaption');
    text.className = 'work-progress-text';

    if (photo.name) {
      var name = document.createElement('h3');
      name.className = 'h-card';
      name.textContent = photo.name;
      text.appendChild(name);
    }

    if (photo.date) {
      var meta = document.createElement('p');
      meta.className = 'meta';
      meta.textContent = photo.date;
      text.appendChild(meta);
    }

    if (photo.short) {
      var short = document.createElement('p');
      short.textContent = photo.short;
      text.appendChild(short);
    }

    step.appendChild(text);
    section.appendChild(step);
  });

  return section;
}

function renderWorkGroup(container, folder, group) {
  container.classList.add('work-detail--group');

  // Photos named in Section 1, Section 2 or the Wrap Up are shown there, not
  // again below. Everything else: regular photos go in the main area, and
  // progress photos (progress: true) in their own "Progress" list.
  var claimed = workClaimedFiles(group);
  var regular = [];
  var progress = [];
  group.photos.forEach(function (photo) {
    if (!photo.file || claimed[photo.file]) return;
    (isProgressPhoto(photo) ? progress : regular).push(photo);
  });

  renderWorkPage(container, folder, {
    title: group.group,
    date: group.date,
    description: group.long,
    regular: regular,
    progress: progress,
    section1: group.section1,
    section2: group.section2,
    wrapUp: group.wrapUp,
    // spotlight: true makes the lead photo's own title larger
    spotlight: !!group.spotlight,
    leadCaption: true
  });
}

// Sends the "Back" link on the work page to where the visitor came from.
// If they arrived from another page of this site, the link goes back one
// step in their history (which also restores their scroll position).
// Otherwise (opened directly, or from outside the site) it falls back to
// the gallery page the project belongs to.
function setupWorkBackLink(folder) {
  var link = document.getElementById('work-back-link');
  if (!link) return;

  var fallbacks = {
    'Graphic Design': 'graphic-design.html',
    'Photography': 'photographic-design.html'
  };
  if (fallbacks[folder]) link.href = fallbacks[folder];

  var cameFromSite = false;
  try {
    var ref = document.referrer ? new URL(document.referrer) : null;
    cameFromSite = !!ref &&
      ref.origin === window.location.origin &&
      !/work\.html$/.test(ref.pathname);
  } catch (e) {}

  if (cameFromSite && window.history.length > 1) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      window.history.back();
    });
  }
}

function renderWorkDetail() {
  var container = document.getElementById('work-detail');
  if (!container) return;

  var params = new URLSearchParams(window.location.search);
  var folder = params.get('folder') || '';
  var file = params.get('file') || '';

  setupWorkBackLink(folder);

  var sources = {
    'Graphic Design': window.GRAPHIC_DESIGN_ITEMS || [],
    'Photography': window.PHOTOGRAPHY_ITEMS || []
  };

  var found = findWorkEntry(sources[folder] || [], file);

  container.innerHTML = '';
  container.className = 'work-detail';

  if (!found) {
    var missing = document.createElement('p');
    missing.className = 'lede';
    missing.textContent = "We couldn't find that project — it may have been renamed or removed. Try refreshing the page - if the content still fails to load, please submit a notice in the 'Contact' page.";
    container.appendChild(missing);
    return;
  }

  if (found.group) {
    renderWorkGroup(container, folder, found.group);
  } else {
    renderWorkPhoto(container, folder, found.photo);
  }
}

// ---------------------------------------------------------------------
// Portfolio filter (only present on portfolio.html, after gallery cards
// have been rendered into the page)
// ---------------------------------------------------------------------
function setupGalleryFilter() {
  var filterBar = document.querySelector('.filter-bar');
  if (!filterBar) return;

  var buttons = filterBar.querySelectorAll('button');

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      btn.setAttribute('aria-pressed', 'true');
      var filter = btn.getAttribute('data-filter');
      var cards = document.querySelectorAll('[data-type]');

      cards.forEach(function (card) {
        var type = card.getAttribute('data-type');
        var show = filter === 'all' || filter === type;
        card.style.display = show ? '' : 'none';
      });
    });
  });
}
