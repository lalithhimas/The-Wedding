/* The album: renders every page from config.js, then one scroll loop drives it.
   The first six pages are one pinned "film": each print rises over the last, settles,
   and its words write themselves onto the photo. Then the reel of prints, then the back cover. */
(() => {
  "use strict";

  const W = window.WEDDING;
  const album = document.getElementById("album");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- Language ----------
  const LANG_KEY = "himalithed-lang";
  let lang = "en";
  try { lang = localStorage.getItem(LANG_KEY) === "te" ? "te" : "en"; } catch { /* storage blocked: default to English */ }

  /** A config value is either one string or { en, te }. */
  const t = (v) => (v == null ? "" : typeof v === "string" ? v : v[lang] || v.en || "");

  const UI = {
    save: { en: "Save the dates", te: "తేదీలు సేవ్ చేయండి" },
    saveBoth: { en: "Save both dates", te: "రెండు తేదీలు సేవ్ చేయండి" },
    saved: { en: "Calendar file downloaded. Open it to add the dates.", te: "క్యాలెండర్ ఫైల్ డౌన్‌లోడ్ అయింది. తెరిచి తేదీలు జోడించండి." },
    google: { en: "Google Calendar", te: "గూగుల్ క్యాలెండర్" },
    scroll: { en: "Scroll to open the album", te: "ఆల్బమ్ తెరవడానికి క్రిందికి జరపండి" },
    directions: { en: "Open directions", te: "దారి చూడండి" },
    days: { en: "days", te: "రోజులు" },
    hours: { en: "hours", te: "గంటలు" },
    minutes: { en: "minutes", te: "నిమిషాలు" },
    married: { en: "Married on 21 February 2027", te: "21 ఫిబ్రవరి 2027న వివాహం జరిగింది" },
    before: { en: "Pre-Wedding", te: "ప్రీ-వెడ్డింగ్" },
    music: { en: "Music", te: "సంగీతం" },
    rsvp: { en: "RSVP on WhatsApp", te: "వాట్సాప్‌లో తెలియజేయండి" },
    venue: { en: "Venue", te: "వేదిక" }
  };

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tx = (v) => esc(t(v));

  const ICON = {
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.4"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 19.5 5.3 16A8 8 0 1 1 8 18.7Z"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>'
  };

  // ---------- Dates and calendar ----------
  const events = W.events.filter((e) => e.start).sort((a, b) => Date.parse(a.start) - Date.parse(b.start));
  const coupleEn = `${W.groom.en} & ${W.bride.en}`;
  const venueEn = `${W.venue.name.en}, ${W.venue.address.en}`;
  const mapUrl = W.venue.mapLink || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venueEn)}`;
  const rsvpUrl = W.rsvp.whatsapp ? `https://wa.me/${encodeURIComponent(W.rsvp.whatsapp)}?text=${encodeURIComponent(W.rsvp.message)}` : "";

  const utc = (iso) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const icsText = (s) => String(s).replace(/[\\,;]/g, (c) => "\\" + c).replace(/\n/g, "\\n");

  function buildIcs() {
    const stamp = utc(new Date().toISOString());
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Himalithed//Wedding invitation//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH"];
    for (const e of events) {
      lines.push(
        "BEGIN:VEVENT",
        `UID:${utc(e.start)}-${e.name.en.toLowerCase().replace(/\W+/g, "-")}@himalithed`,
        `DTSTAMP:${stamp}`,
        `DTSTART:${utc(e.start)}`,
        `DTEND:${utc(e.end || e.start)}`,
        `SUMMARY:${icsText(`${t(e.name)} · ${coupleEn}`)}`,
        `LOCATION:${icsText(venueEn)}`,
        `URL:${location.href.split("#")[0]}`,
        "END:VEVENT"
      );
    }
    lines.push("END:VCALENDAR");
    return lines.join("\r\n") + "\r\n";
  }

  // shortcut: a Blob download; some Android browsers save the file instead of opening Calendar,
  // which is why the Muhurtham page also offers per-event Google Calendar links.
  function saveDates(note) {
    const url = URL.createObjectURL(new Blob([buildIcs()], { type: "text/calendar;charset=utf-8" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: "Lalith-Himabindu-wedding.ics" });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    if (note) note.textContent = t(UI.saved);
  }

  const googleUrl = (e) =>
    "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    `&text=${encodeURIComponent(`${t(e.name)} · ${coupleEn}`)}` +
    `&dates=${utc(e.start)}/${utc(e.end || e.start)}` +
    `&location=${encodeURIComponent(venueEn)}`;

  const saveButton = (label) => `<button type="button" class="btn btn--foil" data-save>${ICON.calendar}${tx(label)}</button>`;
  const saveNote = '<p class="save-note" role="status"></p>';
  const googleLinks = () =>
    `<p class="links">${events.map((e) => `<a href="${esc(googleUrl(e))}" target="_blank" rel="noopener">${tx(UI.google)}: ${tx(e.name)}</a>`).join("")}</p>`;
  const rsvpButton = () => (rsvpUrl ? `<div><a class="btn btn--line" href="${esc(rsvpUrl)}" target="_blank" rel="noopener">${ICON.chat}${tx(UI.rsvp)}</a></div>` : "");

  // ---------- Pages ----------
  // Every page is a photo with its words set on it: a top block and an optional bottom block.
  // Each child of a block is one line that writes itself in.
  function filmPages() {
    const inv = W.invitation;
    // The title leads the name in small type on the same line: "Chi. Devagudi Lalith Sagar".
  // Small drawn emblems above a page's heading, picked by name in config.js (an event's "emblem").
  // Venkateswara, crowned, between his chakram (left) and shankham (right), is the blessing that heads
  // a Telugu wedding card. Drawn here, not pictures; the gold and blue gradients live in index.html.
  // Decorative: screen readers skip them.
  const EMBLEMS = {
    venkateswara: { html: `<p class="emblem" aria-hidden="true"><svg viewBox="0 0 200 146" focusable="false">
    <g class="emblem__gold">
      <path d="M36.0 70.0 L41.3 76.2 L49.0 73.5 L50.5 81.5 L58.5 83.0 L55.8 90.7 L62.0 96.0 L55.8 101.3 L58.5 109.0 L50.5 110.5 L49.0 118.5 L41.3 115.8 L36.0 122.0 L30.7 115.8 L23.0 118.5 L21.5 110.5 L13.5 109.0 L16.2 101.3 L10.0 96.0 L16.2 90.7 L13.5 83.0 L21.5 81.5 L23.0 73.5 L30.7 76.2Z" />
      <circle cx="36" cy="96" r="16.5" />
      <path d="M164 74C176 74 182 86 181 98C180 108 172 116 166 122L164 126L162 122C156 116 148 108 147 98C146 86 152 74 164 74Z" />
      <path d="M152.5 81l0.5-9 5.5 5.5zM160 76l4-9 4 9zM169.5 77.5l5.5-5.5 0.5 9z" />
      <ellipse cx="71" cy="80" rx="6" ry="9" transform="rotate(-25 71 80)" /><ellipse cx="129" cy="80" rx="6" ry="9" transform="rotate(25 129 80)" />
      <path d="M100 1L103.5 9H96.5Z" /><path d="M92 18C92 11 96 8 100 8C104 8 108 11 108 18Z" />
      <path d="M74 72C75 52 86 32 92 18H108C114 32 125 52 126 72Z" />
      <rect x="69" y="69" width="62" height="9" rx="3.5" />
      <circle cx="75.5" cy="105" r="5.5" /><circle cx="124.5" cy="105" r="5.5" />
      <path d="M81 116Q100 132 119 116L124 124Q100 143 76 124Z" />
    </g>
    <g class="emblem__edge">
      <circle cx="36" cy="96" r="11" /><path d="M41.5 96.0L51.0 96.0 M39.9 99.9L46.6 106.6 M36.0 101.5L36.0 111.0 M32.1 99.9L25.4 106.6 M30.5 96.0L21.0 96.0 M32.1 92.1L25.4 85.4 M36.0 90.5L36.0 81.0 M39.9 92.1L46.6 85.4" />
      <path d="M163 96a2 2 0 0 1 4 0a4 4 0 0 1-8 0a6 6 0 0 1 12 0a8 8 0 0 1-16 0a10 10 0 0 1 20 0" />
      <path d="M90 30H110M85 43H115M80 57H120" />
    </g>
    <circle class="emblem__hub" cx="36" cy="96" r="4.5" />
    <g class="emblem__jewel"><circle cx="100" cy="73.5" r="2.6" /><circle cx="100" cy="51" r="2.6" /><circle cx="100" cy="37.5" r="2.2" /><circle cx="75.5" cy="105" r="2.2" /><circle cx="124.5" cy="105" r="2.2" /><circle cx="100" cy="131" r="3.2" /></g>
    <g class="emblem__emerald"><circle cx="84" cy="73.5" r="2" /><circle cx="116" cy="73.5" r="2" /><circle cx="89" cy="51" r="1.8" /><circle cx="111" cy="51" r="1.8" /></g>
    <path class="emblem__face" d="M79 79C79 77 121 77 121 79V101C121 115 112 123 100 123C88 123 79 115 79 101Z" />
    <path class="emblem__namam" d="M88 79h7v20q0 5 5 5q5 0 5-5V79h7v21q0 12-12 12q-12 0-12-12z" />
    <rect class="emblem__srichurnam" x="98.3" y="80" width="3.4" height="21" rx="1.7" />
    <path class="emblem__lips" d="M94.5 116Q100 119.5 105.5 116Q100 117.6 94.5 116Z" />
  </svg></p>` },
    // A reception table under a wedding arch: heart at the top, curtains drawn back, a covered dish
    // between two glasses. Gold line art. "beside": it sits small after the heading's words, not above them.
    reception: { beside: true, html: `<span class="emblem emblem--beside" aria-hidden="true"><svg viewBox="0 0 100 120" focusable="false">
    <g class="emblem__lineart">
      <path d="M12 116V46C12 22 30 9 50 9C70 9 88 22 88 46V116M22 116V48C22 30 34 19 50 19C66 19 78 30 78 48V116M7 76H27M73 76H93" />
      <path d="M44 20C38 36 31 48 22 56M47 24C45 42 37 54 22 64M56 20C62 36 69 48 78 56M53 24C55 42 63 54 78 64" />
      <path d="M50 24C38 16 39 4 45.5 4C48.5 4 50 6.5 50 8C50 6.5 51.5 4 54.5 4C61 4 62 16 50 24Z" />
      <path d="M38 81Q38 68 50 68Q62 68 62 81M50 68V65" /><circle cx="50" cy="63" r="2" />
      <path d="M29 62H38Q38 73 33.5 73Q29 73 29 62ZM33.5 73V82M62 62H71Q71 73 66.5 73Q62 73 62 62ZM66.5 73V82" />
      <path d="M27 83H73M30 83V96Q35 102 40 97Q45 102 50 97Q55 102 60 97Q65 102 70 96V83M50 100V112M40 113H60" />
    </g>
  </svg></span>` }
  };

    const emblemAbove = (e) => (EMBLEMS[e.emblem] && !EMBLEMS[e.emblem].beside ? EMBLEMS[e.emblem].html : "");
    const emblemBeside = (e) => (EMBLEMS[e.emblem]?.beside ? EMBLEMS[e.emblem].html : "");
    const invName = (title, name) => `<p class="name">${t(title) ? `<span class="name__title">${tx(title)} </span><wbr>` : ""}${tx(name)}</p>`;
    const invLines = (inv.lines[lang] || inv.lines.en)
      .map((l) => (l === "{groom}" ? invName(inv.groomTitle, W.groom) : l === "{bride}" ? invName(inv.brideTitle, W.bride) : l.includes("\n") ? `<p class="stack">${esc(l).replaceAll("\n", "<br>")}</p>` : `<p>${esc(l)}</p>`))
      .join("");
    const d = W.datePage;
    const unit = (key) => `<div class="unit"><span class="digits" data-unit="${key}"></span><span class="label">${tx(UI[key])}</span></div>`;
    const v = W.venue;
    const good = (W.goodToKnow || []).filter((g) => t(g.title));

    return [
      {
        cover: true, photo: W.coverPhoto, alt: W.coverPhotoAlt, focus: W.coverPhotoFocus, label: t(W.title),
        top: `${EMBLEMS.venkateswara.html}<p class="te-title" lang="te">${esc(W.title.te)}</p><p class="families">${tx(W.families)}</p>
              <h1 class="names display"><span class="nm">${tx(W.groom)}</span><span class="amp" aria-hidden="true">&amp;</span><span class="sr"> and </span><span class="nm">${tx(W.bride)}</span></h1>
              <p class="date display">${esc(W.dateShort)}</p><p class="where">${tx(W.coverLine).split(" · ").map((part) => `<span class="nobr">${part}</span>`).join("&nbsp;· ")}</p>`,
        // Only the action sits low: the couple stand in the lower half of the cover photo.
        bottom: `<div>${saveButton(UI.save)}</div>${saveNote}<p class="hint" aria-hidden="true">${tx(UI.scroll)} ${ICON.down}</p>`
      },
      {
        photo: inv.photo, alt: inv.photoAlt, focus: inv.photoFocus, polaroids: inv.polaroids, cls: "page--invite", label: t(W.title),
        top: invLines,
        bottom: `<p class="closing-line">${tx(inv.closing)}</p>`
      },
      {
        still: true, photo: d.photo, alt: d.photoAlt, focus: d.photoFocus, polaroids: d.polaroids, label: t(d.heading),
        top: `<h2 class="title display">${tx(d.heading)}</h2><p class="lead">${tx(d.long)}</p>`,
        bottom: `<div class="countdown" role="timer" aria-live="off">${unit("days")}${unit("hours")}${unit("minutes")}</div><p class="married" hidden>${tx(UI.married)}</p>`
      },
      ...events.map((e, i) => ({
        photo: e.photo, alt: e.photoAlt, focus: e.photoFocus, polaroids: e.polaroids, polaroidsAt: e.polaroidsAt, label: t(e.name),
        cls: e.akshintalu ? "page--akshintalu" : "",
        top: `${emblemAbove(e)}<h2 class="title display">${tx(e.name)}${emblemBeside(e)}</h2><p class="lead">${tx(e.day)}</p><p class="time display">${tx(e.time)}</p><p class="where">${tx(W.venue.name)}, ${tx(W.venue.address)}</p>`,
        bottom: i === events.length - 1 ? `<div id="save">${saveButton(UI.saveBoth)}</div>${googleLinks()}${saveNote}` : ""
      })),
      {
        photo: v.photo, alt: v.photoAlt, focus: v.photoFocus, polaroids: v.polaroids, label: t(UI.venue),
        top: `<h2 class="title display">${tx(v.name)}</h2><p class="lead">${tx(v.address)}</p>
              <div><a class="btn btn--line" href="${esc(mapUrl)}" target="_blank" rel="noopener">${ICON.pin}${tx(UI.directions)}</a></div>
              ${rsvpButton()}
              ${good.map((g) => `<p class="good"><strong>${tx(g.title)}</strong> ${tx(g.text)}</p>`).join("")}`,
        bottom: ""
      }
    ];
  }

  const words = (where, html) => (html.trim() ? `<div class="words words--${where}">${html}</div>` : "");
  // outlines.js (made by tools/outlines/build.py) traces the people in each slide photo; a photo without one gets no spark.
  const OUTLINES = window.OUTLINES || {};
  const sparkCanvas = (photo) => (OUTLINES[photo]?.lines.length ? `<canvas class="spark" data-photo="${esc(photo)}" aria-hidden="true"></canvas>` : "");
  // The frame's two lower corners carry a small muggu, drawn in index.html (#muggu); the upper ones hold the charm and buttons.
  const frameSvg = '<svg class="frame" aria-hidden="true"><rect class="outer"/><rect class="inner"/>' +
    '<g class="muggu"><use href="#muggu" width="30" height="30" data-corner="left"/><use href="#muggu" width="30" height="30" data-corner="right"/></g></svg>';

  // Wide-screen sides: the still date page stays put; the others alternate, words left then right.
  function sideClass(pages, i) {
    if (pages[i].still) return " page--still";
    const m = pages.slice(0, i).filter((p) => !p.still).length;
    return (m % 2 ? " page--right" : " page--left") + (pages[i].cover ? "" : " page--move");
  }

  function filmSection(pages) {
    return `
    <section class="stage film" data-stage="film" style="height:${filmHeight()}">
      <div class="stage__pin">
        <div class="sheet">
          ${pages.map((pg, i) => `
          <article class="page${pg.cover ? " page--cover" : ""}${pg.cls ? ` ${pg.cls}` : ""}${sideClass(pages, i)}" aria-label="${esc(pg.label)}" style="z-index:${i + 1}">
            <div class="page__blur" aria-hidden="true" style="background-image:url('${esc(pg.photo)}')"></div>
            <img class="print" src="${esc(pg.photo)}" alt="${esc(pg.alt)}"${pg.focus ? ` style="object-position:${esc(pg.focus)}"` : ""} ${i < 2 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" />
            ${sparkCanvas(pg.photo)}
            ${pg.polaroids?.length ? `<div class="polaroids${pg.polaroidsAt === "upper" ? " polaroids--upper" : ""}">${pg.polaroids.map(([src, alt], j) =>
              `<figure class="polaroid" style="--r:${[-7, 5, -3, 6][j % 4]}deg"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async" /></figure>`).join("")}</div>` : ""}
            ${words("top", pg.top)}${words("bottom", pg.bottom)}
            <span class="edge" aria-hidden="true"></span>
          </article>`).join("")}
          ${frameSvg}
        </div>
      </div>
    </section>`;
  }

  function reelSection() {
    const items = W.prints.map(([src, alt], n) =>
      `<figure class="mount" style="--tilt:${[-1.6, 1.2, -0.6, 1.8][n % 4]}deg"><img src="${esc(src)}" alt="${esc(alt)}" decoding="async" /></figure>`
    ).join("");
    return `
    <section class="stage reel" data-stage="reel" aria-label="${tx(UI.before)}">
      <div class="stage__pin">
        <div class="backdrop" aria-hidden="true" style="background-image:url('images/album/market-3.jpg')"></div>
        <div class="reel__head"><h2 class="display">${tx(UI.before)}</h2></div>
        <div class="reel__track">${items}</div>
      </div>
    </section>`;
  }

  // All the back cover's words sit low (on phones): the couple's faces are in the upper half of its photo.
  function backSection() {
    const c = W.closing;
    return `
    <footer class="stage back" data-stage="back" style="height:170svh">
      <div class="stage__pin">
        <div class="sheet">
          <article class="page">
            <div class="page__blur" aria-hidden="true" style="background-image:url('${esc(c.photo)}')"></div>
            <img class="print" src="${esc(c.photo)}" alt="${esc(c.photoAlt)}"${c.photoFocus ? ` style="object-position:${esc(c.photoFocus)}"` : ""} loading="lazy" decoding="async" />
            ${sparkCanvas(c.photo)}
            ${words("bottom", `<p class="blessing display">${tx(c.blessing)}</p><p class="names display"><span class="nm">${tx(W.groom)}</span><span class="amp" aria-hidden="true">&amp;</span><span class="sr"> and </span><span class="nm">${tx(W.bride)}</span></p><p class="date display">${esc(W.dateShort)}</p><p class="tag">${esc(W.hashtag)}</p><div>${saveButton(UI.save)}</div>${rsvpButton()}${saveNote}`)}
          </article>
          ${frameSvg}
        </div>
      </div>
    </footer>`;
  }

  let pageCount = 0;
  function render() {
    document.documentElement.lang = lang;
    document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    document.querySelector(".music").setAttribute("aria-label", t(UI.music));
    const pages = filmPages();
    pageCount = pages.length;
    album.innerHTML = filmSection(pages) + reelSection() + backSection();
    // Number every line so the scroll can write them in one after another.
    album.querySelectorAll(".words").forEach((w) => [...w.children].forEach((el, j) => { el.classList.add("line"); el.style.setProperty("--j", j); }));
    album.querySelectorAll("[data-save]").forEach((b) =>
      b.addEventListener("click", () => saveDates(b.closest(".words").querySelector(".save-note"))));
    // A keyboard visitor tabbing into a page that isn't showing yet is scrolled to it.
    album.querySelectorAll(".film .page").forEach((pg, i) => pg.addEventListener("focusin", () => goToPage(i)));
    tickCountdown(true);
  }

  // ---------- Countdown: fixed-place numerals, each change one cross-fade ----------
  function tickCountdown(first = false) {
    const box = album.querySelector(".countdown");
    if (!box) return;
    const ms = Date.parse(W.countdownTo) - Date.now();
    if (ms <= 0) {
      box.hidden = true;
      album.querySelector(".married").hidden = false;
      return;
    }
    const mins = Math.floor(ms / 60000);
    const values = { days: Math.floor(mins / 1440), hours: Math.floor((mins % 1440) / 60), minutes: mins % 60 };
    for (const [key, v] of Object.entries(values)) {
      const el = box.querySelector(`[data-unit="${key}"]`);
      const text = String(v).padStart(2, "0");
      if (el.children.length !== text.length) el.innerHTML = [...text].map(() => '<span class="digit"></span>').join("");
      [...text].forEach((ch, i) => {
        const d = el.children[i];
        if (d.textContent === ch) return;
        d.textContent = ch;
        if (!first) { d.classList.remove("tick"); void d.offsetWidth; d.classList.add("tick"); }
      });
    }
  }
  setInterval(tickCountdown, 20000);

  // ---------- The scroll engine: one loop, beats as windows ----------
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const range = (v, a, b) => clamp((v - a) / (b - a));
  const easeOut = (x) => 1 - (1 - x) ** 3;
  const smooth = (x) => x * x * (3 - 2 * x);

  // The film runs on u, from filmStart() to pageCount - FILM_TAIL; page i owns [i, i + 1). The tail leaves the last page
  // time to pull back and drop its polaroids before the reel scrolls in.
  const FILM_TAIL = 0.08;
  // Phones: the cover has nothing to play out (its words arrive on load, it has no polaroids), so the film starts
  // half a page in and the next page rises after a short scroll. Wide screens keep it for the cover's pull-back.
  const COVER_SKIP = 0.5;
  const filmStart = () => (wide.matches ? 0 : COVER_SKIP);
  const filmSpan = () => pageCount - FILM_TAIL - filmStart();
  const filmHeight = () => `${(filmSpan() * 160 + 100).toFixed(0)}svh`;
  //   i - 0.25 … i        page i rises over page i - 1, a gold edge leading it
  //   i - 0.25 … i + 0.75 its print settles from 1.14× to 1×
  //   i - 0.18 … i + 0.3  its lines write in while it rises, one after another (bottom block after the top)
  // Wide screens only, where a portrait print is cropped (not the still date page):
  //   landing              the print fills the screen and the words sit centred on it (the cover's sit left)
  //   i + 0.3 … i + 0.68  the print pulls back to the whole photo on one side, the words glide to the other;
  //                        they stay over the photo's blurred copy the whole time
  const FILM = { rise: 0.25, lineFrom: -0.18, lineLen: 0.14, lineStep: 0.026, zoomFrom: 0.3, zoomTo: 0.68 };
  // back    0.06–0.6 the closing words write in over the lake
  const BACK = { lineFrom: 0.06, lineLen: 0.2, lineStep: 0.045 };
  const lineIndex = (el) => Number(el.style.getPropertyValue("--j")) + (el.parentElement.classList.contains("words--bottom") ? 4 : 0);

  function writeLine(el, k) {
    el.style.opacity = String(k);
    el.style.transform = reduced ? "" : `translate3d(0, ${((1 - k) * 18).toFixed(1)}px, 0)`;
  }

  const RENDER = {
    film(stage, p) {
      const u = filmStart() + p * filmSpan();
      // The muggu corners belong to the cover: they fade as the second page rises over it.
      stage.querySelector(".muggu").style.opacity = String(1 - smooth(range(u, 1 - FILM.rise, 1)));
      stage.querySelectorAll(".page").forEach((pg, i) => {
        const rise = i === 0 ? 1 : smooth(range(u, i - FILM.rise, i));
        // A landed page's gold heading catches one sweep of light (style.css); it can play again on the way back.
        pg.classList.toggle("is-landed", !reduced && u >= i - 0.02 && u < i + 0.9);
        if (pg.classList.contains("page--akshintalu")) akshintalu = smooth(range(u, i - FILM.rise, i)) * (1 - smooth(range(u, i + 0.75, i + 1)));
        if (reduced) pg.style.opacity = String(rise);
        else pg.style.clipPath = rise >= 1 ? "none" : `inset(${((1 - rise) * 100).toFixed(2)}% 0 0 0)`;
        pg.style.visibility = rise <= 0 ? "hidden" : "";

        const edge = pg.querySelector(".edge");
        edge.style.top = `${((1 - rise) * 100).toFixed(2)}%`;
        edge.style.opacity = !reduced && rise > 0 && rise < 1 ? "1" : "0";

        if (!reduced) {
          const settle = easeOut(range(u, i - FILM.rise, i + 0.75));
          const from = i === 0 ? 1.06 : 1.14;
          let scale = from - (from - 1) * settle;
          let shift = "";
          const z = zoom.get(pg);
          if (z) {
            const k = smooth(range(u, i + FILM.zoomFrom, i + FILM.zoomTo));
            scale *= 1 + (z.s - 1) * k;
            // Slide the photo's own centre to the screen centre as it shrinks, whatever its photoFocus.
            shift = `translate(${(z.dx0 + (z.dx1 - z.cx) * k).toFixed(1)}px, ${(-z.cy * k).toFixed(1)}px) `;
            if (z.wx) {
              pg.style.setProperty("--k", k.toFixed(3));
              pg.querySelectorAll(".words").forEach((w) => { w.style.transform = `translate3d(${(z.wx * k).toFixed(1)}px, 0, 0)`; });
            }
          }
          pg.querySelector(".print").style.transform = `${shift}scale(${scale.toFixed(4)})`;
          // The spark runs its course while the page is on screen, from rising (or the film's start) to covered.
          const spark = pg.querySelector(".spark");
          if (spark) drawSpark(spark, range(u, i === 0 ? filmStart() : i - FILM.rise, i + 1), scale);
        }

        // Polaroids drop in one after another as the page pulls back (on phones too, where nothing else moves).
        pg.querySelectorAll(".polaroid").forEach((el, j) => {
          const a = i + FILM.zoomFrom + 0.14 + j * 0.07;
          const k = easeOut(range(u, a, a + 0.22));
          el.style.opacity = String(k);
          el.style.transform = reduced ? "" : `translate3d(0, ${((1 - k) * -28).toFixed(1)}px, 0) scale(${(1.08 - 0.08 * k).toFixed(3)})`;
        });

        // The cover's lines arrive by a timed entrance on load; every other page writes in with the scroll.
        if (i > 0) {
          pg.querySelectorAll(".line").forEach((el) => {
            const a = i + FILM.lineFrom + lineIndex(el) * FILM.lineStep;
            writeLine(el, easeOut(range(u, a, a + FILM.lineLen)));
          });
        }
      });
    },
    back(stage, p) {
      stage.querySelectorAll(".line").forEach((el) => {
        const a = BACK.lineFrom + lineIndex(el) * BACK.lineStep;
        writeLine(el, easeOut(range(p, a, a + BACK.lineLen)));
      });
      if (reduced) return;
      const scale = 1.1 - 0.1 * easeOut(range(p, 0, 0.8));
      stage.querySelector(".print").style.transform = `scale(${scale.toFixed(4)})`;
      stage.querySelector(".page").classList.toggle("is-landed", p > 0.4);
      // The page ends here, so its spark stops short of fading out and stays with the couple; arriving at the very
      // end lights their whole outline once.
      const spark = stage.querySelector(".spark");
      if (!spark) return;
      drawSpark(spark, p * 0.9, scale);
      if (p > 0.97) playFinale(spark);
      else if (p < 0.85) resetFinale(spark);
    },
    reel(stage, p) {
      const track = stage.querySelector(".reel__track");
      const travel = Math.max(0, track.scrollWidth - innerWidth);
      track.style.transform = `translate3d(${(-p * travel).toFixed(1)}px, 0, 0)`;
    }
  };

  // ---------- Gold sparks (phones): a spark with a fading tail runs along the couple's outline as the page scrolls ----------
  // Wide screens show the whole photo beside the words instead, and reduced motion keeps the photos still.
  const sparks = new WeakMap();
  // 0 → 1 while the Muhurtham page is on screen; the falling gold turns to akshintalu (turmeric rice) by this much.
  let akshintalu = 0;
  const SPARK = { tail: 0.4, maxTail: 420, steps: 56, glow: 12, fadeIn: 0.08, fadeOut: 0.92 };

  // A line's points in page pixels, with the distance along it to each point, so the spark moves at an even pace.
  function sparkTrack({ closed, points }, ox, oy, pw, ph) {
    const n = points.length / 2, m = n + (closed ? 1 : 0);
    const xs = new Float32Array(m), ys = new Float32Array(m), at = new Float32Array(m);
    for (let k = 0; k < m; k++) {
      const j = (k % n) * 2;
      xs[k] = ox + (points[j] / 1000) * pw;
      ys[k] = oy + (points[j + 1] / 1000) * ph;
      if (k) at[k] = at[k - 1] + Math.hypot(xs[k] - xs[k - 1], ys[k] - ys[k - 1]);
    }
    return { xs, ys, at, total: at[m - 1], closed };
  }

  function sparkPoint(line, d) {
    const { xs, ys, at, total, closed } = line;
    d = closed ? ((d % total) + total) % total : clamp(d, 0, total);
    let lo = 0, hi = at.length - 1;
    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (at[mid] <= d) lo = mid; else hi = mid; }
    const k = (d - at[lo]) / Math.max(1e-6, at[hi] - at[lo]);
    return [xs[lo] + (xs[hi] - xs[lo]) * k, ys[lo] + (ys[hi] - ys[lo]) * k];
  }

  function wordsTop(page) {
    const first = page.querySelector(".words--bottom")?.firstElementChild;
    return first ? first.getBoundingClientRect().top - page.getBoundingClientRect().top : Infinity;
  }

  function sizeSparks() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    album.querySelectorAll(".spark").forEach((canvas) => {
      sparks.delete(canvas);
      if (wide.matches || reduced) return;
      const page = canvas.parentElement, img = page.querySelector(".print");
      canvas.width = Math.round(page.clientWidth * dpr);
      canvas.height = Math.round(page.clientHeight * dpr);
      // Where the photo lands: object-fit: cover inside the print's box, placed by its object-position.
      const { ratio, lines } = OUTLINES[canvas.dataset.photo];
      const bw = img.offsetWidth, bh = img.offsetHeight;
      const [fx, fy] = getComputedStyle(img).objectPosition.split(" ").map((v) => (v.endsWith("%") ? parseFloat(v) / 100 : 0.5));
      const pw = Math.max(bw, bh * ratio), ph = pw / ratio;
      const ox = img.offsetLeft + (bw - pw) * fx, oy = img.offsetTop + (bh - ph) * fy;
      sparks.set(canvas, {
        ctx: canvas.getContext("2d"), dpr, blank: false, t: 0, scale: 1, boost: 0, finale: false,
        cx: img.offsetLeft + bw / 2, cy: img.offsetTop + bh / 2, // the print zooms about its centre
        hush: wordsTop(page), // the finale's outline fades out above the page's lower words
        lines: lines.map((l) => sparkTrack(l, ox, oy, pw, ph))
      });
    });
  }

  // t runs 0 → 1 over the page's time on screen; scale is the print's current zoom.
  function drawSpark(canvas, t, scale) {
    const s = sparks.get(canvas);
    if (!s) return;
    s.t = t; s.scale = scale;
    const fade = smooth(range(t, 0, SPARK.fadeIn)) * (1 - smooth(range(t, SPARK.fadeOut, 1)));
    if (fade <= 0 && s.blank) return;
    const { ctx } = s;
    ctx.setTransform(s.dpr, 0, 0, s.dpr, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    s.blank = fade <= 0;
    if (s.blank) return;
    const at = (line, d) => {
      const [x, y] = sparkPoint(line, d);
      return [s.cx + (x - s.cx) * scale, s.cy + (y - s.cy) * scale];
    };
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    for (const line of s.lines) {
      if (s.boost > 0) {
        // The finale: the whole outline in a soft gold haze with a fine bright line through it.
        ctx.beginPath();
        for (let k = 0; k < line.xs.length; k++) {
          const x = s.cx + (line.xs[k] - s.cx) * scale, y = s.cy + (line.ys[k] - s.cy) * scale;
          if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y);
        }
        const fadeAbove = (r, g, b, a) => {
          if (!Number.isFinite(s.hush)) return `rgba(${r}, ${g}, ${b}, ${a})`;
          const grad = ctx.createLinearGradient(0, s.hush - 90, 0, s.hush - 10);
          grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${a})`);
          grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
          return grad;
        };
        ctx.strokeStyle = fadeAbove(255, 190, 70, (0.22 * s.boost * fade).toFixed(3));
        ctx.lineWidth = 6;
        ctx.stroke();
        ctx.strokeStyle = fadeAbove(255, 224, 140, (0.75 * s.boost * fade).toFixed(3));
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
      const head = t * line.total, tail = Math.min(line.total * SPARK.tail, SPARK.maxTail);
      let prev = at(line, head - tail);
      for (let k = 1; k <= SPARK.steps; k++) {
        const f = k / SPARK.steps, next = at(line, head - tail * (1 - f));
        ctx.strokeStyle = `rgba(255, 214, 110, ${(fade * f * f).toFixed(3)})`;
        ctx.lineWidth = 0.5 + 2 * f;
        ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(next[0], next[1]); ctx.stroke();
        prev = next;
      }
      const [x, y] = prev, glow = ctx.createRadialGradient(x, y, 0, x, y, SPARK.glow);
      glow.addColorStop(0, `rgba(255, 250, 225, ${fade})`);
      glow.addColorStop(0.25, `rgba(255, 212, 96, ${(0.85 * fade).toFixed(3)})`);
      glow.addColorStop(1, "rgba(255, 190, 60, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(x, y, SPARK.glow, 0, Math.PI * 2); ctx.fill();
    }
  }

  // The back cover's finale: on arriving at the very end, the whole outline glows up and settles back to the spark.
  const FINALE_MS = 2600;
  function playFinale(canvas) {
    const s = sparks.get(canvas);
    if (!s || s.finale) return;
    s.finale = true;
    const start = performance.now();
    const step = (now) => {
      const k = (now - start) / FINALE_MS;
      s.boost = smooth(range(k, 0, 0.35)) * (1 - smooth(range(k, 0.6, 1)));
      drawSpark(canvas, s.t, s.scale);
      if (k < 1 && sparks.get(canvas) === s) requestAnimationFrame(step); // stops if a resize rebuilt the spark
    };
    requestAnimationFrame(step);
  }
  function resetFinale(canvas) {
    const s = sparks.get(canvas);
    if (s) s.finale = false;
  }

  // On wide screens each film print is laid out at its full size (cropped by its page, placed by its photoFocus),
  // so shrinking it uncovers the whole photo. zoom holds how far it shrinks, how far its centre is off screen-centre,
  // and how far it sits over to the open side.
  const wide = matchMedia("(min-aspect-ratio: 1/1)");
  const zoom = new WeakMap();
  function sizeZoom() {
    album.querySelectorAll(".film .page").forEach((pg) => {
      const img = pg.querySelector(".print");
      const box = img.style;
      if (!wide.matches || reduced || !img.naturalWidth || pg.classList.contains("page--still")) {
        zoom.delete(pg);
        img.classList.remove("print--sized");
        box.width = box.height = box.left = box.top = "";
        pg.style.removeProperty("--k");
        pg.querySelectorAll(".words").forEach((w) => { w.style.transform = ""; });
        return;
      }
      const W = pg.clientWidth, H = pg.clientHeight, iw = img.naturalWidth, ih = img.naturalHeight;
      const cover = Math.max(W / iw, H / ih), contain = Math.min(W / iw, H / ih);
      // Fill the screen on landing, unless that would stretch a small (phone-sized) photo past its own pixels;
      // then land at 1.5× the whole-photo size, which stays sharp enough.
      const start = Math.min(cover, Math.max(contain * 1.5, 1));
      const [fx, fy] = getComputedStyle(img).objectPosition.split(" ").map((v) => parseFloat(v) / 100);
      const w = iw * start, h = ih * start, left = -(w - W) * fx, top = -(h - H) * fy;
      img.classList.add("print--sized");
      Object.assign(box, { width: `${w}px`, height: `${h}px`, left: `${left}px`, top: `${top}px` });
      // The print ends centred in the open side (half a column away from the words); the words end at the edge.
      // The cover is there from the start (dx0); other pages travel there as they pull back (dx1, wx).
      const column = pg.querySelector(".words--top")?.offsetWidth ?? 0;
      const away = pg.classList.contains("page--right") ? -1 : 1;
      const cover0 = pg.classList.contains("page--cover");
      zoom.set(pg, {
        s: contain / start, cx: left + w / 2 - W / 2, cy: top + h / 2 - H / 2,
        dx0: cover0 ? away * column / 2 : 0,
        dx1: cover0 ? 0 : away * column / 2,
        wx: cover0 ? 0 : -away * (W / 2 - column / 2)
      });
    });
  }

  // The gold frame is drawn in real pixels so its two rules stay even on every screen.
  function sizeFrames() {
    album.querySelectorAll(".frame").forEach((svg) => {
      const { width: w, height: h } = svg.getBoundingClientRect();
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      // Each muggu sits just inside the inner line's lower corner, mirrored to face into the page.
      svg.querySelectorAll(".muggu use").forEach((use) => {
        const left = use.dataset.corner === "left";
        use.setAttribute("transform", `translate(${left ? 22 : w - 22} ${h - 22}) scale(${left ? 1 : -1} -1)`);
      });
      for (const [cls, inset] of [[".outer", 12], [".inner", 18]]) {
        const rect = svg.querySelector(cls);
        rect.setAttribute("x", inset);
        rect.setAttribute("y", inset);
        rect.setAttribute("width", Math.max(0, w - 2 * inset));
        rect.setAttribute("height", Math.max(0, h - 2 * inset));
        rect.setAttribute("pathLength", "1");
      }
    });
  }

  // The reel's stage is as long as its track is wide, so one screen of scroll moves one screen of prints.
  function sizeReel() {
    const stage = album.querySelector('[data-stage="reel"]');
    const track = stage.querySelector(".reel__track");
    stage.style.height = `${Math.max(0, track.scrollWidth - innerWidth) + innerHeight}px`;
  }

  let stages = [];
  const last = new WeakMap();
  // Phones: a page's row of polaroids sits just above its bottom words (a closing line, the save button), if any.
  function sizePolaroids() {
    album.querySelectorAll(".film .page .polaroids").forEach((row) => {
      const low = !row.classList.contains("polaroids--upper") && row.parentElement.querySelector(".words--bottom");
      if (low && !wide.matches) row.style.setProperty("--foot", `${low.offsetHeight + 8}px`);
      else row.style.removeProperty("--foot");
    });
  }

  function refresh() { album.querySelector(".film").style.height = filmHeight(); sizeReel(); sizeFrames(); sizeZoom(); sizePolaroids(); sizeSparks(); stages.forEach((s) => last.set(s, -1)); lenis?.resize(); }
  function bind() {
    stages = [...album.querySelectorAll("[data-stage]")];
    refresh();
    // Each print widens the reel as it loads (they load eagerly so the reel never jumps mid-scroll).
    album.querySelectorAll(".reel img, .film .print").forEach((img) => img.complete || img.addEventListener("load", refresh, { once: true }));
  }

  // done runs once the page is on screen; two frames later, so the scroll loop has drawn it visible.
  function goToPage(i, done) {
    const film = album.querySelector(".film");
    const top = film.getBoundingClientRect().top + scrollY;
    const y = top + clamp((i + 0.2 - filmStart()) / filmSpan()) * (film.offsetHeight - innerHeight);
    const settled = () => done && requestAnimationFrame(() => requestAnimationFrame(done));
    if (Math.abs(scrollY - y) < innerHeight * 0.2) return settled();
    if (lenis) lenis.scrollTo(y, { duration: 1.2, onComplete: settled });
    else { scrollTo(0, y); settled(); }
  }

  function frame() {
    const vh = innerHeight;
    // Read every rect first, then write.
    const reads = stages.map((s) => {
      const r = s.getBoundingClientRect();
      return { s, r, p: clamp(-r.top / Math.max(1, r.height - vh)) };
    });
    for (const { s, r, p } of reads) {
      if (r.bottom < -vh * 0.25 || r.top > vh * 1.25) {
        if (s.dataset.stage === "film") akshintalu = 0; // a jump straight past the film ends the shower too
        continue;
      }
      if (Math.abs(p - last.get(s)) < 0.00005) continue;
      last.set(s, p);
      RENDER[s.dataset.stage](s, p);
    }
  }

  // Gold foil flakes drift down over the whole page; scrolling stirs them faster.
  function glitter() {
    const canvas = document.createElement("canvas");
    canvas.className = "glitter";
    canvas.setAttribute("aria-hidden", "true");
    document.body.append(canvas);
    const ctx = canvas.getContext("2d");
    const GOLDS = ["#c9a24a", "#d9b65c", "#e8c46a", "#a8842f"];
    const TURMERIC = ["#e8b923", "#f0c53a", "#d9a21b", "#f4d35e"];
    let w = 0, h = 0, dpr = 1, lastY = scrollY, stir = 0, rice = 0;
    const flakes = [];
    const spawn = (y) => ({
      x: Math.random() * w, y,
      size: 3 + Math.random() * 4.5,
      fall: 16 + Math.random() * 24, // px a second while the page is still
      sway: Math.random() * Math.PI * 2, swaySpeed: 0.5 + Math.random() * 1.1,
      spin: Math.random() * Math.PI * 2, spinSpeed: 1.2 + Math.random() * 2.8,
      color: GOLDS[Math.floor(Math.random() * GOLDS.length)],
      // On the Muhurtham page each flake becomes a grain once the shower passes its pick, so they turn one by one.
      pick: Math.random(), grain: 4 + Math.random() * 2.5, turmeric: TURMERIC[Math.floor(Math.random() * TURMERIC.length)],
    });
    function resize() {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      const count = Math.round(clamp((w * h) / 22000, 18, 45));
      while (flakes.length < count) flakes.push(spawn(Math.random() * h));
      flakes.length = count;
    }
    resize();
    addEventListener("resize", resize);
    return (dt) => {
      const speed = Math.abs(scrollY - lastY) / dt; // px a second
      lastY = scrollY;
      stir += (Math.min(speed, 3000) - stir) * Math.min(1, dt * 5);
      const boost = 1 + Math.min(stir / 300, 5);
      rice += (akshintalu - rice) * Math.min(1, dt * 2.5);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const f of flakes) {
        const grain = f.pick < rice;
        f.y += f.fall * (grain ? 1.35 : 1) * boost * dt; // rice falls a little heavier than foil
        f.sway += f.swaySpeed * dt;
        f.spin += f.spinSpeed * boost * dt;
        if (f.y > h + 12) Object.assign(f, spawn(-12));
        // Turning foil: thin and dim edge-on, wide and bright face-on.
        const tilt = Math.sin(f.sway) * 0.6;
        if (grain) {
          const turn = f.spin * 0.35 + tilt;
          ctx.setTransform(dpr * Math.cos(turn), dpr * Math.sin(turn), -dpr * Math.sin(turn), dpr * Math.cos(turn),
            dpr * (f.x + Math.sin(f.sway) * 8), dpr * f.y);
          ctx.globalAlpha = 0.92;
          ctx.fillStyle = f.turmeric;
          ctx.beginPath(); ctx.ellipse(0, 0, f.grain / 2, 1.05, 0, 0, Math.PI * 2); ctx.fill();
          continue;
        }
        const face = Math.abs(Math.cos(f.spin));
        ctx.setTransform(dpr * Math.cos(tilt), dpr * Math.sin(tilt), -dpr * Math.sin(tilt), dpr * Math.cos(tilt),
          dpr * (f.x + Math.sin(f.sway) * 14), dpr * f.y);
        ctx.globalAlpha = 0.4 + 0.55 * face;
        ctx.fillStyle = face > 0.93 ? "#ffe7a3" : f.color; // the glint as a flake turns to face you
        ctx.fillRect(-f.size / 2, (-f.size * Math.max(face, 0.12)) / 2, f.size, f.size * Math.max(face, 0.12));
      }
    };
  }
  const drawGlitter = reduced ? null : glitter();

  const lenis = !reduced && window.Lenis ? new window.Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 0.9 }) : null;
  let lastTime = 0;
  const loop = (time) => {
    lenis?.raf(time);
    frame();
    // dt is capped so a tab coming back from the background does not jump every flake.
    if (lastTime) drawGlitter?.(Math.min(0.05, Math.max(0.001, (time - lastTime) / 1000)));
    lastTime = time;
    requestAnimationFrame(loop);
  };

  // The skip link goes to the Muhurtham page's save-the-dates button. That page stays hidden until it has risen,
  // and a hidden button can't take focus, so scroll to the page first and focus the button once it shows.
  document.addEventListener("click", (ev) => {
    if (!ev.target.closest('a[href="#save"]')) return;
    ev.preventDefault();
    const button = album.querySelector("#save [data-save]");
    if (!button) return;
    const page = button.closest(".page");
    goToPage([...album.querySelectorAll(".film .page")].indexOf(page), () => button.focus({ preventScroll: true }));
  });

  document.querySelectorAll(".lang button").forEach((b) =>
    b.addEventListener("click", () => {
      if (b.dataset.lang === lang) return;
      lang = b.dataset.lang;
      try { localStorage.setItem(LANG_KEY, lang); } catch { /* storage blocked: the switch still works for this visit */ }
      album.classList.add("no-entrance"); // the cover's entrance plays once, not on every switch
      render();
      bind();
    }));

  // ---------- Music ----------
  // On by default. Browsers refuse sound before the guest touches the page, so if the first try is refused
  // it starts on their first tap or key press instead. A guest who turns it off keeps it off, on later visits too.
  const MUSIC_KEY = "himalithed-music";
  const musicBtn = document.querySelector(".music");
  if (W.music) {
    const music = new Audio();
    music.src = W.music;
    music.loop = true;
    musicBtn.hidden = false;
    const giveUp = (err) => { console.warn("Music could not play:", W.music, err); musicBtn.hidden = true; musicBtn.setAttribute("aria-pressed", "false"); };
    const remember = (v) => { try { localStorage.setItem(MUSIC_KEY, v); } catch { /* storage blocked: the choice lasts this visit */ } };
    // A refusal to play without a tap is expected; anything else means the file itself is the problem.
    const tryPlay = () => music.play().catch((err) => { if (err.name !== "NotAllowedError") giveUp(err); });
    music.addEventListener("play", () => musicBtn.setAttribute("aria-pressed", "true"));
    music.addEventListener("pause", () => musicBtn.setAttribute("aria-pressed", "false"));
    music.addEventListener("error", () => giveUp(music.error));

    const GESTURES = ["pointerdown", "keydown", "touchend"];
    const stopWaiting = () => GESTURES.forEach((ev) => removeEventListener(ev, onFirstGesture, true));
    function onFirstGesture(ev) {
      if (ev.target.closest?.(".music")) return; // the button's own click decides
      stopWaiting();
      if (music.paused) tryPlay();
    }

    musicBtn.addEventListener("click", () => {
      stopWaiting();
      if (music.paused) { remember("on"); music.play().catch(giveUp); }
      else { remember("off"); music.pause(); }
    });

    let off = false;
    try { off = localStorage.getItem(MUSIC_KEY) === "off"; } catch { /* storage blocked: default on */ }
    if (!off) {
      GESTURES.forEach((ev) => addEventListener(ev, onFirstGesture, { capture: true, passive: true }));
      music.play().then(stopWaiting, (err) => { if (err.name !== "NotAllowedError") { stopWaiting(); giveUp(err); } });
    }

    // Quiet in a background tab; back on return only if it was playing.
    let resume = false;
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) { resume = !music.paused; music.pause(); }
      else if (resume) tryPlay();
    });
  }

  let resizeTimer = 0;
  wide.addEventListener("change", refresh);
  addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(refresh, 120); });

  render();
  bind();
  requestAnimationFrame(loop);
})();
