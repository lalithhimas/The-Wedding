/* ============================================================
   EDIT THIS FILE TO CUSTOMISE YOUR INVITE
   Every word, date and photo on the page comes from here.
   Text is either one "string" (same in both languages) or
   { en: "English", te: "తెలుగు" }.
   Keep the quotes and commas as they are.

   NOTE: the Telugu text is a draft. Please have it checked by
   a native speaker in the family before sharing the link.
   ============================================================ */

window.WEDDING = {
  // ---- The couple ----
  groom: { en: "Lalith Sagar", te: "లలిత్ సాగర్" },
  bride: { en: "Himabindu", te: "హిమబిందు" },
  hashtag: "#Himalithed",

  // Shown on the cover and the back cover
  coverPhoto: "images/album/cover.jpg",
  coverPhotoAlt: "Himabindu standing on the white temple steps, her saree in the wind, Lalith sitting below",
  // photoFocus: which part of a photo stays in view when a wide screen crops it ("50% 0%" top, "50% 100%" bottom).
  coverPhotoFocus: "50% 70%",
  dateShort: "21 · 2 · 27",
  coverLine: {
    en: "Reception 20 Feb · Muhurtham 21 Feb · PPR Convention, Madanapalle",
    te: "రిసెప్షన్ 20 ఫిబ్ర · ముహూర్తం 21 ఫిబ్ర · పి.పి.ఆర్. కన్వెన్షన్, మదనపల్లె"
  },
  title: { en: "Wedding invitation", te: "శుభ వివాహ ఆహ్వానం" },
  families: {
    en: "The Devagudi and Kadiri families invite you",
    te: "దేవగుడి, కదిరి కుటుంబాలు మిమ్మల్ని ఆహ్వానిస్తున్నాయి"
  },

  // ---- The invitation page ----
  invitation: {
    photo: "images/album/invite.jpg",
    photoAlt: "Lalith and Himabindu sitting together at an old green wooden doorway",
    photoFocus: "50% 27%",
    // Small polaroids from the same shoot that drop in beside the words as you scroll (optional).
    polaroids: [
      ["images/album/market-2.jpg", "Beside a marigold garland stall"],
      ["images/album/market-3.jpg", "Walking through the morning market"],
      ["images/album/market-5.jpg", "Holding hands on the street"],
      ["images/album/market-7.jpg", "Walking past a long temple wall with red and white stripes"]
    ],
    // Read top to bottom. "{groom}" and "{bride}" become the names in large type; "\n" starts a new line.
    lines: {
      en: [
        "Son of\nSmt. Rupa Sree Devagudi\n&\nShri Vidya Sagar Devagudi",
        "request the pleasure of your company at the wedding of their son",
        "{groom}",
        "with",
        "{bride}",
        "Daughter of\nSmt. Vasantha Kadiri\n&\nShri Sreenivasulu Kadiri"
      ],
      te: [
        "శ్రీమతి రూప శ్రీ దేవగుడి\n&\nశ్రీ విద్యా సాగర్ దేవగుడి\nదంపతుల కుమారుడు",
        "{groom}",
        "కు,",
        "శ్రీమతి వసంత కదిరి\n&\nశ్రీ శ్రీనివాసులు కదిరి\nగార్ల కుమార్తె",
        "{bride}",
        "తో వివాహం నిశ్చయించబడినది."
      ]
    },
    closing: {
      en: "Please join us with your family and bless the couple.",
      te: "ఈ శుభ కార్యానికి మీరు సకుటుంబ సమేతంగా విచ్చేసి, వధూవరులను ఆశీర్వదించవలసిందిగా కోరుచున్నాము."
    }
  },

  // ---- The date page (the coffee-bean photo) ----
  datePage: {
    photo: "images/album/date.jpg",
    photoAlt: "Two coffee cups on a wooden table with the date 21.2.27 spelled out in coffee beans",
    photoFocus: "50% 72%",
    polaroids: [
      ["images/album/cafe-p1.jpg", "Lalith and Himabindu at the café"],
      ["images/album/cafe-p2.jpg", "Lalith and Himabindu at the café"],
      ["images/album/cafe-p3.jpg", "Lalith and Himabindu at the café"],
      ["images/album/cafe-p4.jpg", "Lalith and Himabindu at the café"]
    ],
    heading: { en: "Save the date", te: "తేదీ గుర్తుంచుకోండి" },
    long: { en: "Sunday, 21 February 2027", te: "ఆదివారం, 21 ఫిబ్రవరి 2027" }
  },
  // The countdown counts down to this moment (the Muhurtham). India = +05:30
  countdownTo: "2027-02-21T03:00:00+05:30",

  // ---- Events ----
  // Each event with a "start" gets its own page, in date order.
  // Leave "start" as "" to keep an event hidden until it's fixed.
  events: [
    {
      name: { en: "Reception", te: "రిసెప్షన్" },
      start: "2027-02-20T17:00:00+05:30",
      end: "2027-02-20T21:00:00+05:30",
      day: { en: "Saturday, 20 February 2027", te: "శనివారం, 20 ఫిబ్రవరి 2027" },
      time: { en: "5 pm – 9 pm", te: "సాయంత్రం 5 – రాత్రి 9" },
      photo: "images/album/lake-1.jpg",
      photoAlt: "The couple dancing by the lake, he in a black suit and she in a black gown",
      photoFocus: "50% 75%",
      // Small polaroids from the same shoot that drop in beside the words as you scroll (optional, any event).
      polaroids: [
        ["images/album/lake-3.jpg", "Close together by the water"],
        ["images/album/lake-2.jpg", "Holding each other by the lake, in black and white"],
        ["images/album/lake-4.jpg", "Standing side by side by the lake, in black and white"],
        ["images/album/lake-5.jpg", "Close together by the water, her eyes closed"]
      ]
    },
    {
      name: { en: "Muhurtham", te: "ముహూర్తం" },
      start: "2027-02-21T03:00:00+05:30",
      end: "2027-02-21T04:00:00+05:30",
      day: { en: "Sunday, 21 February 2027", te: "ఆదివారం, 21 ఫిబ్రవరి 2027" },
      time: { en: "3 am – 4 am", te: "తెల్లవారుజాము 3 – 4" },
      photo: "images/album/muhurtham.jpg",
      photoAlt: "Lalith sitting on the white temple steps, reaching for Himabindu's feet as she stands beside him",
      photoFocus: "50% 60%",
      polaroids: [
        ["images/album/temple-p1.jpg", "Lalith and Himabindu at the white temple"],
        ["images/album/temple-p2.jpg", "Lalith and Himabindu at the white temple"],
        ["images/album/temple-p3.jpg", "Lalith and Himabindu at the white temple"],
        ["images/album/temple-p4.jpg", "Lalith and Himabindu at the white temple"]
      ],
      // On phones the polaroids line up at the foot of the photo; "upper" gathers them in its upper left instead.
      polaroidsAt: "upper"
    },
    { name: { en: "Mehendi", te: "మెహందీ" }, start: "", end: "", day: "", time: "", photo: "images/album/market-1.jpg", photoAlt: "" },
    { name: { en: "Haldi", te: "హల్దీ" }, start: "", end: "", day: "", time: "", photo: "images/album/market-3.jpg", photoAlt: "" },
    { name: { en: "Sangeet", te: "సంగీత్" }, start: "", end: "", day: "", time: "", photo: "images/album/temple-1.jpg", photoAlt: "" }
  ],

  // ---- Venue ----
  venue: {
    name: { en: "PPR Convention", te: "పి.పి.ఆర్. కన్వెన్షన్" },
    address: { en: "Madanapalle, Andhra Pradesh", te: "మదనపల్లె, ఆంధ్రప్రదేశ్" },
    // Paste a Google Maps share link here; if empty, the name and address are searched
    mapLink: "",
    photo: "images/album/venue.jpg",
    photoAlt: "Lalith and Himabindu holding each other in front of the white temple",
    photoFocus: "50% 14%",
    polaroids: [
      ["images/album/venue-p1.jpg", "Lalith and Himabindu at the white temple"],
      ["images/album/venue-p2.jpg", "Lalith and Himabindu at the café"],
      ["images/album/venue-p3.jpg", "Lalith and Himabindu at the café"],
      ["images/album/venue-p4.jpg", "Lalith and Himabindu at the white temple"]
    ]
  },

  // ---- Good to know (hidden while empty) ----
  // e.g. { title: { en: "Stay", te: "బస" }, text: { en: "...", te: "..." } }
  goodToKnow: [],

  // ---- RSVP on WhatsApp (hidden while empty) ----
  // Country code + number, digits only, e.g. "919xxxxxxxxx"
  rsvp: {
    whatsapp: "",
    message: "Hi! We'd love to attend the wedding of Lalith & Himabindu. Count us in!"
  },

  // ---- Pre-wedding: the rest of the shoot, as loose prints in a sideways reel ----
  prints: [
    ["images/album/market-1.jpg", "At a green doorway, she sits and he stands beside her"],
    ["images/album/market-4.jpg", "Two moments at the market and by a striped temple wall"],
    ["images/album/market-6.jpg", "Holding hands, in black and white"],
    ["images/album/temple-8.jpg", "Walking down the temple steps hand in hand"],
    ["images/album/temple-9.jpg", "Holding hands in front of the white marble temple"],
    ["images/album/temple-3.jpg", "Standing apart on the wide temple steps"],
    ["images/album/temple-5.jpg", "Sitting together on the steps"],
    ["images/album/reception.jpg", "Sitting together on the temple steps, she in a red silk saree"],
    ["images/album/temple-6.jpg", "She smiles down at him, in black and white"],
    ["images/album/temple-7.jpg", "Smiling together, in black and white"],
    ["images/album/pre-01.jpg", "Lalith and Himabindu, from their pre-wedding shoot"],
    ["images/album/pre-02.jpg", "Lalith and Himabindu, from their pre-wedding shoot"],
    ["images/album/pre-03.jpg", "Lalith and Himabindu, from their pre-wedding shoot"],
    ["images/album/pre-04.jpg", "Lalith and Himabindu, from their pre-wedding shoot"],
    ["images/album/pre-05.jpg", "Lalith and Himabindu, from their pre-wedding shoot"],
    ["images/album/pre-06.jpg", "Lalith and Himabindu, from their pre-wedding shoot"],
    ["images/album/pre-07.jpg", "Lalith and Himabindu, from their pre-wedding shoot"],
    ["images/album/pre-08.jpg", "Lalith and Himabindu, from their pre-wedding shoot"],
    ["images/album/pre-09.jpg", "Lalith and Himabindu, from their pre-wedding shoot"],
    ["images/album/pre-10.jpg", "Lalith and Himabindu, from their pre-wedding shoot"],
    ["images/album/pre-11.jpg", "Lalith and Himabindu, from their pre-wedding shoot"],
    ["images/album/pre-12.jpg", "Lalith and Himabindu, from their pre-wedding shoot"],
    ["images/album/pre-13.jpg", "Lalith and Himabindu, from their pre-wedding shoot"],
    ["images/album/pre-14.jpg", "Lalith and Himabindu, from their pre-wedding shoot"]
  ],

  // ---- The back cover ----
  closing: {
    photo: "images/album/back.jpg",
    photoAlt: "Lalith and Himabindu lying in the grass, holding hands and laughing",
    blessing: { en: "With love and blessings", te: "ప్రేమతో, ఆశీస్సులతో" }
  }
};
