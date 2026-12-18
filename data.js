const siteData = {
  wallOfFame: [
    {
      id: "behind-the-bar",
      label: "(BEHIND THE BAR)",
      title: "after-hours pours & dirty martinis",
      image: "drinks/02-dirty-martini.jpg",
      pos: "center 46%",
      link: "drinks.html",
      linkLabel: "open /drinks ↗",
      note: "tending bar at kitty ko, knowhere & love ooru - ice-cold gin martinis, olive brine heavy, and late nights running the well between sets."
    },
    {
      id: "samurai-champloo",
      label: "(SAMURAI CHAMPLOO)",
      title: "jin & sunflowers",
      image: "𝙅𝙞𝙣.jpg",
      gif: "Samurai Champloo - Jin.gif",
      note: "discipline, calm posture under pressure, and nujabes lo-fi beats drifting behind bladework. timeless aesthetic."
    },
    {
      id: "turntable",
      label: "(HOUSE & VINYL)",
      title: "weekend dj sets & vinyl",
      image: "wall_turntable.png",
      cutout: true,
      note: "spinning live house sets at indiranagar social on weekends - reading a room with rhythm, tension, and analog warmth."
    },
    {
      id: "ipod-classic",
      label: "(IPOD CLASSIC)",
      title: "160gb brushed aluminum",
      image: "wall_ipod.png",
      cutout: true,
      ipod: true,
      note: "in heavy rotation - pick a track on the wheel or list below."
    },
    {
      id: "canon-ixus",
      label: "(CANON IXUS)",
      title: "pocket digicam & /taste",
      image: "wall_canon.png",
      cutout: true,
      link: "taste.html",
      linkLabel: "open /taste ↗",
      note: "flash photography, 2000s ccd grain, drawings, and visual studies captured before overthinking the frame."
    },
    {
      id: "oppenheimer",
      label: "(OPPENHEIMER)",
      title: "j. robert oppenheimer",
      image: "wall_oppenheimer.jpg",
      pos: "center 12%",
      note: "theoretical physics, bhagavad gita, and what happens when pure curiosity collides with history and consequence."
    },
    {
      id: "niels-bohr",
      label: "(NIELS BOHR)",
      title: "niels bohr",
      image: "wall_niels_bohr.jpg?v=33",
      mono: true,
      pos: "center 18%",
      note: "quantum leaps and complementarity - comfortable sitting inside paradoxes while rebuilding the architecture of the atom."
    },
    {
      id: "good-will-hunting",
      label: "(GOOD WILL HUNTING)",
      title: "good will hunting (1997)",
      image: "wall_gwh.jpg",
      cutout: true,
      note: "\"you'll have bad times, but it'll always wake you up to the good stuff you weren't paying attention to.\" a blueprint for heart over pure intellect."
    },
    {
      id: "autobiography-yogi",
      label: "(AUTOBIOGRAPHY OF A YOGI)",
      title: "autobiography of a yogi",
      image: "wall_yogi.png",
      cutout: true,
      note: "paramahansa yogananda's 1946 classic - from greta garbo's library to steve jobs's nightstand. stillness, consciousness, and looking past what can be measured."
    },
    {
      id: "june-cosmos",
      label: "(JUNE COSMOS · SOUNDCLOUD)",
      title: "june cosmos",
      image: "wall_soundcloud.jpg?v=34",
      link: "https://on.soundcloud.com/lOkV81C0pLdtVRIqhu",
      linkLabel: "listen on soundcloud ↗",
      note: "my soundcloud alter ego from bengaluru - house mixes, late-night rhythm selections, and sets recorded after hours."
    }
  ],

  drinks: [
    {
      id: "filthy-gin-martini",
      index: "01",
      category: "Glassware",
      title: "filthy gin martini",
      image: "drinks/02-dirty-martini.jpg",
      venue: "knowhere · bangalore",
      spec: "2.5oz london dry - 0.5oz olive brine - stir cold",
      note: "ice-cold gin, a whisper of dry vermouth, heavy olive brine, and two pitted olives resting on dark green bar tile."
    },
    {
      id: "shaker-in-motion",
      index: "02",
      category: "Backbar",
      title: "the tin in motion",
      image: "drinks/01-shaker-motion.jpg",
      venue: "kitty ko · rush hour",
      spec: "double-tin hard shake - weighted boston",
      note: "stainless tin blurred against rows of backlit bottles at peak ticket rail. the wrist locks once ice meets citrus and foam."
    },
    {
      id: "horns-and-well-dusk",
      index: "03",
      category: "Nightshift",
      title: "horns & well at dusk",
      image: "drinks/09-rooftop-speakers.jpg",
      venue: "kitty ko · rooftop",
      spec: "stainless horn stacks - sunset shift",
      note: "where the sound system and the cocktail station share the same rooftop breeze right before the booth fills up."
    },
    {
      id: "double-coupes",
      index: "04",
      category: "Glassware",
      title: "double coupes, extra brine",
      image: "drinks/03-coupe-martinis.jpg",
      venue: "love ooru · last call",
      spec: "etched crystal coupes - twin olive picks",
      note: "deep chill on etched glassware, zero stray ice chips, poured side by side as the floor turns darker."
    },
    {
      id: "cocktail-over-vinyl",
      index: "05",
      category: "Glassware",
      title: "45 rpm berry sour",
      image: "drinks/10-cocktail-vinyl.jpg",
      venue: "koramangala · after hours",
      spec: "berry citrus - fine strained over wax",
      note: "shaken hard, double strained into a footed coupe, and balanced over direct-drive vinyl between transitions."
    },
    {
      id: "bar-rules-doctrine",
      index: "06",
      category: "Backbar",
      title: "house doctrine",
      image: "drinks/04-bar-rules.jpg",
      venue: "the well · backbar",
      spec: "rule #1 - rule #2 - blanco & 43",
      note: "hung behind blanco tequila, licor 43, and highball racks. rule one settles half the room before the second round drops."
    },
    {
      id: "candlelit-wine-flight",
      index: "07",
      category: "Glassware",
      title: "candlelit cellar flight",
      image: "drinks/07-wine-glasses.jpg",
      venue: "table service · blr",
      spec: "four stems - low intervention reds & whites",
      note: "long candlelight shadows cast through thin crystal stems when the tempo drops and bottles stay on stone."
    },
    {
      id: "brass-lamp-martinis",
      index: "08",
      category: "Nightshift",
      title: "brass lamp & cold stems",
      image: "drinks/08-lamp-table.jpg",
      venue: "late seating · room",
      spec: "2700k shade - olives & frost on the rim",
      note: "a pleated brass table lamp cutting through a dark room over cold martinis and small bowls of brined olives."
    },
    {
      id: "vanilia-and-raspberri",
      index: "09",
      category: "Backbar",
      title: "vanilia & raspberri",
      image: "drinks/05-absolut-flavors.jpg",
      venue: "rail staples · nightshift",
      spec: "espresso & tart berry house pours",
      note: "flash-lit close up on the two infusions anchoring every late-night espresso martini and sour run."
    },
    {
      id: "after-midnight-kisses",
      index: "10",
      category: "Nightshift",
      title: "after midnight signatures",
      image: "drinks/06-absolut-kisses.jpg",
      venue: "house party · koramangala",
      spec: "counter closing log - 02:30 am",
      note: "what is left on the marble slab once a house set wraps and nobody is checking the clock anymore."
    },
    {
      id: "stained-glass-backbar",
      index: "11",
      category: "Backbar",
      title: "stained glass & sake shelves",
      image: "drinks/11-stained-glass-bar.jpg",
      venue: "listening bar · after dusk",
      spec: "tiffany shades - sake wall & pink lamp",
      note: "low stained-glass pendants hanging over aged brick, rows of sake bottles, and a lone pink bar lamp cutting through the dark."
    },
    {
      id: "cheers-over-digicam",
      index: "12",
      category: "Nightshift",
      title: "last round, 35mm flash",
      image: "drinks/12-cheers-olympus.jpg",
      venue: "koramangala · after hours",
      spec: "dehydrated lime - starfruit - olympus flash",
      note: "three glasses locked overhead under harsh point-and-shoot flash while the floor keeps moving underneath."
    },
    {
      id: "amber-cube-service",
      index: "13",
      category: "Glassware",
      title: "amber cube & cut crystal",
      image: "drinks/13-amber-cube-table.jpg",
      venue: "table service · nightshift",
      spec: "grapefruit collins - daisy coupe - old fashioned",
      note: "an amber onyx table lamp pouring warm gold across cut rocks glassware, a highball collins, and a daisy-garnished coupe."
    }
  ],

  experience: [
    {
      role: "gtm engineer / growth ops",
      org: "ZINTLR · FULL-TIME · SEP 2026 - PRESENT · BLR",
      summary: "full-stack operator in the founder's office bridging marketing, sales, and engineering - building the technical gtm infrastructure, automated enrichment pipelines, and internal tools that scale revenue.",
      bullets: [
        "engineered end-to-end lead-gen automations and enrichment pipelines to surface high-intent signals and eliminate dead outreach.",
        "designed outbound cold email sequences and managed technical sending domains to protect deliverability.",
        "partnered directly with founders to architect internal productivity tooling supporting team scale.",
        "produced motion videos and visual assets feeding top-of-funnel campaigns while iterating on lead scoring."
      ]
    },
    {
      role: "bartender",
      org: "KNOWHERE BAR AND KITCHEN · PART-TIME · FEB 2024 - PRESENT · BLR",
      summary: "started in 5th semester alongside quantum mechanics to fund college; still tending high-volume bars on weekends at kitty ko, knowhere, and love ooru while running private house parties across koramangala.",
      bullets: [
        "built a personal roster of private clients, independently managing and executing house parties in koramangala.",
        "operated high-volume service at top bengaluru venues including kitty ko (kitty su), knowhere bar, and love ooru.",
        "balanced a full-time tech career with fast-paced weekend hospitality - sharpening human psychology and composure under pressure."
      ]
    },
    {
      role: "disk jockey",
      org: "INDIRANAGAR SOCIAL · FREELANCE · JUN 2026 - PRESENT · BLR",
      summary: "spinning live house music sets at indiranagar social on weekends - reading rooms through rhythm and atmosphere outside the screen."
    },
    {
      role: "founder's office - product & growth",
      org: "TURIA.IN · FULL-TIME · JAN 2026 - SEP 2026 · BLR",
      summary: "drove zero-to-one product development and india-wide gtm for a b2b saas project management platform for chartered accountants, acting as the bridge between customers, engineering, and sales.",
      bullets: [
        "spearheaded rapid prototyping and mvp execution with engineering, translating complex ca workflows into intuitive features.",
        "capitalized on organic adoption by legal professionals to expand the product's icp beyond cas into a high-value legal segment.",
        "led customer discovery loops, product demos, and end-to-end distribution & onboarding across india."
      ]
    },
    {
      role: "bartender & operations (experience manager)",
      org: "NAKED AND FAMOUS · PART-TIME · MAR 2026 - APR 2026 · BLR",
      summary: "short-term operational engagement at a high-volume koramangala bar - managing peak-hour service, inventory, stock, and venue experience setups."
    },
    {
      role: "growth - operations",
      org: "DHIWAY · APPRENTICESHIP · SEP 2025 - JAN 2026 · BLR",
      summary: "led growth strategy and day-to-day operations at a blockchain data infrastructure startup while upskilling intensively in rust to hold credible technical conversations with developer prospects.",
      bullets: [
        "built and managed outbound pipelines targeting enterprise and developer buyers using apollo and linkedin sales navigator.",
        "streamlined internal operational processes across growth, engineering, and product teams.",
        "mapped the competitive landscape to sharpen positioning and technical outreach messaging."
      ]
    },
    {
      role: "growth manager (ai accountant team)",
      org: "KARBON BUSINESS · FULL-TIME · APR 2025 - SEP 2025 · BLR",
      summary: "earned full-time promotion within 6 months and drove growth for karbon's ai accountant platform - growing the active user base by 20% over six months.",
      bullets: [
        "directed cross-functional product and engineering collaboration to improve onboarding flow and core features.",
        "executed targeted outbound reactivation campaigns and managed enterprise client onboarding in hubspot.",
        "ran a/b tests on marketing messaging and product demos to lift conversion rates."
      ]
    },
    {
      role: "gtm intern",
      org: "KARBON BUSINESS · INTERNSHIP · SEP 2024 - APR 2025 · BLR",
      summary: "executed outbound gtm campaigns for the ai accountant tool, ran client onboarding and parked accounts, and fed customer pain points straight back into dashboard ui improvements."
    },
    {
      role: "co-founder & chief operating officer",
      org: "BUNDLEBUILD_ · SELF-EMPLOYED · MAY 2023 - SEP 2025 · REMOTE",
      summary: "co-founded and ran operations for a web design and development agency helping businesses ship brand-aligned, high-utility websites."
    },
    {
      role: "sales development intern",
      org: "USEROLOGY · FULL-TIME · AUG 2023 - FEB 2024 · BLR",
      summary: "ran outbound prospecting and domain research to map product capabilities to customer pain points - lifting demo-to-close rates by 30% across 50+ active prospects.",
      bullets: [
        "codified top-performing outreach patterns into a repeatable team-wide lead-generation playbook.",
        "managed full crm hygiene and handoffs with senior aes while surfacing underserved verticals to expand tam."
      ]
    },
    {
      role: "lead generation specialist",
      org: "LEADBUILDERZ · FULL-TIME · JUN 2023 - AUG 2023 · ATLANTA (HYBRID)",
      summary: "built target account research, multi-channel outbound workflows, lead scoring, and pipeline tracking inside hireeazy's lead-gen subsidiary."
    },
    {
      role: "recruiting specialist & us it recruiter",
      org: "HIREEAZY · FULL-TIME · FEB 2022 - JUN 2023 · DALLAS-FORT WORTH",
      summary: "ran full-cycle us it recruitment (night shift alongside college) - reaching 30+ candidates daily, managing 50+ active pipelines across w2, c2c, and 1099 engagements, and advising on h1b/opt compliance."
    },
    {
      role: "door-to-door salesperson",
      org: "PROBRANDING365 · PART-TIME · NOV 2021 - FEB 2022 · BLR",
      summary: "started in 1st semester alongside physics & cs to fund college - running 50+ daily door-to-door pitches in bengaluru for high-growth clients including zepto, milkbasket, and deeprooted co."
    }
  ],

  projects: [
    {
      title: "bundlebuild_",
      link: "https://bundlebuild.vercel.app/",
      image: "bundlebuild_thumb.png",
      category: "(RESUME ENGINE)",
      badge: "JAVASCRIPT",
      year: "2025",
      description: "A resume builder engineered to help candidates cut friction and land interviews faster."
    },
    {
      title: "linked-out",
      link: "https://linkedin-callout.vercel.app/",
      image: "linkedout_thumb.png",
      category: "(SOCIAL SATIRE)",
      badge: "TYPESCRIPT",
      year: "2025",
      description: "They thought LinkedIn was Tinder. This is your response - a sharp callout micro-app."
    },
    {
      title: "watari",
      link: "https://watari.vercel.app/",
      image: "watari_thumb.png",
      category: "(MEDITATIVE SIM)",
      badge: "HTML5 & JS",
      year: "2025",
      description: "A meditative web simulation where you guide a flock of birds across an endless ocean landscape."
    },
    {
      title: "ai-native-news-reporting",
      link: "https://ai-native-news-reporting.vercel.app/",
      image: "ainews_thumb.png",
      category: "(NEWS AGGREGATOR)",
      badge: "TYPESCRIPT",
      year: "2025",
      description: "Collects fast-moving tech news across the internet and synthesizes it into a single clean stream."
    }
  ],

  articles: [
    {
      title: "the burden of infinite choice",
      date: "2025-09-28",
      link: "article-1.html",
      excerpt: "Freedom is the cruelest gift - on Kierkegaard's dizziness, choosing a constraint, and training commitment like a muscle."
    },
    {
      title: "suffering as curriculum",
      date: "2025-11-14",
      link: "article-2.html",
      excerpt: "Pain does not automatically build character, it reveals it - on turning hard years into grounded data."
    }
  ],

  poetry: [
    {
      title: "on waiting",
      date: "October 10, 2025",
      lines: [
        "we call it patience when it belongs to someone else.",
        "in ourselves it is just fear wearing a quieter coat.",
        "",
        "we wait for the storm to pass,",
        "we wait for the light to shift,",
        "we wait for someone to tell us",
        "it is finally time to begin.",
        "",
        "but the calendar keeps tearing itself apart",
        "one page at a time,",
        "and we are still here,",
        "hands in our pockets,",
        "waiting."
      ]
    },
    {
      title: "inventory",
      date: "August 4, 2025",
      lines: [
        "count what you have left after each subtraction.",
        "the remainder is the real number. start there.",
        "",
        "not the version of you before the loss,",
        "not the version you planned to become.",
        "the one standing here now,",
        "a little less, and still standing.",
        "",
        "take stock.",
        "even the broken things cast a shadow.",
        "even the empty rooms still have walls."
      ]
    }
  ],

  taste: [
    {
      id: "taste-watercolor-anemones",
      index: "01",
      category: "Drawings",
      title: "violet & indigo blossoms",
      image: "taste/01-watercolor-anemones.jpg",
      medium: "watercolor wash on paper",
      date: "2025",
      note: "three layered florals bleeding muted plum, midnight indigo, and pale cream along wet paper edges."
    },
    {
      id: "taste-celestial-sketch",
      index: "02",
      category: "Drawings",
      title: "solar crown study",
      image: "taste/02-celestial-sketch.jpg",
      medium: "graphite on cream sketchbook",
      date: "2025",
      note: "fine pencil linework around a sun-and-star headpiece, trailing beads, and quiet side-profile shading."
    }
  ],

  log: [
    { id: "some-assembly-required", text: "some assembly required", links: [{ label: "github repo", url: "https://github.com/hackclub/some-assembly-required" }] },
    { id: "josdc-verilog", text: "josdc verilog code, documentation", links: [] },
    { id: "pplx-at-work", text: "pplx at work", links: [{ label: "doc", url: "https://r2cdn.perplexity.ai/pdf/pplx-at-work.pdf" }] },
    { id: "micro-slides-notebooklm", text: "micro slides and", links: [{ label: "notebooklm", url: "https://notebooklm.google.com/notebook/410809a0-6f5d-41a6-90f8-435d9ab3650e" }] },
    { id: "lc3-vm", text: "write your own", links: [{ label: "virtual machine", url: "https://www.jmeiners.com/lc3-vm/" }] },
    { id: "mit-computation-structures", text: "mit course,", links: [{ label: "computation structures", url: "https://computationstructures.org/" }] },
    { id: "arm-docs", text: "read arm", links: [{ label: "documentations", url: "https://developer.arm.com/documentation/107829/0201/What-is-assembly-language-" }] },
    { id: "circuitverse", text: "circuitverse revise all", links: [{ label: "digital topics", url: "https://learn.circuitverse.org/" }] },
    { id: "gfg-digital", text: "geeks", links: [{ label: "digital electronics", url: "https://www.geeksforgeeks.org/digital-logic/digital-electronics-logic-design-tutorials/" }] },
    { id: "hdlbits", text: "solve all", links: [{ label: "hdlbits", url: "https://hdlbits.01xz.net/wiki/Problem_sets" }], suffix: " verilog practices" },
    { id: "fl-sheets-project", text: "work on the fl sheets project", links: [] },
    { id: "algorithmica-hpc", text: "Algorithms for", links: [{ label: "Modern Hardware", url: "https://en.algorithmica.org/hpc/" }] },
    { id: "learn-c", text: "learn more c,", links: [{ label: "this site", url: "https://www.learn-c.org/" }] },
    { id: "fpga-101", text: "tutorial: digital to", links: [{ label: "fpga 101, 1hour", url: "https://www.youtube.com/watch?v=FcFbFTbngrw" }] },
    { id: "ost2-x86", text: "architecture 1001,", links: [{ label: "x86 assembly", url: "https://p.ost2.fyi/courses/course-v1:OpenSecurityTraining2+Arch1001_x86-64_Asm+2021_v1/about" }] }
  ],

  // Favorite Bookshelf (edit/add your favorite books here anytime)
  books: [
    {
      title: "Meditations",
      author: "Marcus Aurelius",
      shortAuthor: "AURELIUS",
      category: "Philosophy",
      bg: "#ECEAE4",
      fg: "#141414",
      band: "#B23A2E",
      hh: 0.94,
      year: "c. 170 AD",
      note: "premeditatio malorum and staying unshockable when everything outside is loud."
    },
    {
      title: "Letters from a Stoic",
      author: "Seneca",
      shortAuthor: "SENECA",
      category: "Philosophy",
      bg: "#161B26",
      fg: "#F2EFE9",
      band: "#E2A4CF",
      hh: 0.89,
      year: "c. 65 AD",
      note: "short, sharp letters on time, discipline, and not living someone else's script."
    },
    {
      title: "Introduction to Quantum Mechanics",
      author: "David J. Griffiths",
      shortAuthor: "GRIFFITHS",
      category: "Physics",
      bg: "#13293D",
      fg: "#F4F2ED",
      band: "#73DACA",
      hh: 0.98,
      year: "2018",
      note: "from the hardest 6th-semester nights - learning to sit with non-intuitive math until it clicks."
    },
    {
      title: "Computer Systems: A Programmer's Perspective",
      author: "Bryant & O'Hallaron",
      shortAuthor: "BRYANT",
      category: "Systems",
      bg: "#26334D",
      fg: "#F5F5F0",
      band: "#A5C938",
      hh: 0.96,
      year: "2015",
      note: "seeing assembly, memory, and hardware as one unified machine instead of magic."
    },
    {
      title: "The C Programming Language",
      author: "Kernighan & Ritchie",
      shortAuthor: "K & R",
      category: "Systems",
      bg: "#F4F2ED",
      fg: "#141618",
      band: "#2B5B84",
      hh: 0.86,
      year: "1988",
      note: "thin, dense, zero fluff - still the gold standard for close-to-the-metal clarity."
    },
    {
      title: "The Rust Programming Language",
      author: "Klabnik & Nichols",
      shortAuthor: "KLABNIK",
      category: "Systems",
      bg: "#B3202A",
      fg: "#F4F2ED",
      band: "#141618",
      hh: 0.93,
      year: "2023",
      note: "ownership, lifetimes, and building software that forces you to think cleanly upfront."
    },
    {
      title: "The Creative Act",
      author: "Rick Rubin",
      shortAuthor: "RUBIN",
      category: "Craft",
      bg: "#18181B",
      fg: "#ECEAE4",
      band: "#E0AF68",
      hh: 0.91,
      year: "2023",
      note: "treating life, sound, and building as one continuous canvas."
    },
    {
      title: "Zero to One",
      author: "Peter Thiel",
      shortAuthor: "THIEL",
      category: "Craft",
      bg: "#1D4191",
      fg: "#FFFFFF",
      band: "#7DCFFF",
      hh: 0.88,
      year: "2014",
      note: "contrarian questions, non-conformity, and why building something new beats copying the herd."
    },
    {
      title: "The Feynman Lectures on Physics",
      author: "Richard P. Feynman",
      shortAuthor: "FEYNMAN",
      category: "Physics",
      bg: "#4E5A36",
      fg: "#F4F2ED",
      band: "#E8C547",
      hh: 0.97,
      year: "1964",
      note: "pure curiosity and first-principles intuition - looking at the sky and refusing hand-waving."
    },
    {
      title: "Operating Systems: Three Easy Pieces",
      author: "Remzi & Andrea Arpaci-Dusseau",
      shortAuthor: "ARPACI",
      category: "Systems",
      bg: "#232136",
      fg: "#EAE6DF",
      band: "#F7768E",
      hh: 0.95,
      year: "2018",
      note: "virtualization, concurrency, and persistence explained cleanly without hiding the hard parts."
    },
    {
      title: "Autobiography of a Yogi",
      author: "Paramahansa Yogananda",
      shortAuthor: "YOGANANDA",
      category: "Philosophy",
      bg: "#A4845B",
      fg: "#1D160E",
      band: "#5D4428",
      hh: 0.94,
      year: "1946",
      cover: "wall_yogi_cover.jpg",
      note: "a classic on stillness, breath, and inner architecture - greta garbo's yoga shelf meets steve jobs's lifelong reading list."
    },
    {
      title: "Steve Jobs",
      author: "Walter Isaacson",
      shortAuthor: "ISAACSON",
      category: "Biography",
      bg: "#141416",
      fg: "#F5F5F7",
      band: "#A2AAAD",
      hh: 0.96,
      year: "2011",
      cover: "wall_steve_jobs.jpg",
      coverMono: true,
      note: "where liberal arts meet silicon - obsession with simplicity, reality distortion fields, and building tools for the mind."
    }
  ],

  ipodTracks: [
    {
      title: "Walking On A Dream",
      artist: "Empire Of The Sun",
      album: "Walking On A Dream · 2008",
      duration: "03:18",
      src: "ipod/Empire Of The Sun - Walking On A Dream.mp3",
      palette: ["#19294d", "#5186d9"]
    },
    {
      title: "Cannock Chase",
      artist: "Labi Siffre",
      album: "Crying Laughing Loving Lying · 1972",
      duration: "04:07",
      src: "ipod/Cannock Chase.mp3",
      palette: ["#2a3228", "#6f8054"]
    },
    {
      title: "Wake Up",
      artist: "Kowloon",
      album: "Come Over · 2020",
      duration: "03:59",
      src: "ipod/Wake Up.mp3",
      palette: ["#1e2736", "#587299"]
    },
    {
      title: "Dreams (2004 Remaster)",
      artist: "Fleetwood Mac",
      album: "Rumours · 1977",
      duration: "04:18",
      src: "ipod/Fleetwood Mac - Dreams (2004 Remaster).mp3",
      palette: ["#27222b", "#6e657a"]
    },
    {
      title: "Nubian Queen",
      artist: "Michael Angelo",
      album: "70s Private Press",
      duration: "03:02",
      src: "ipod/Michael Angelo - Nubian Queen.mp3",
      palette: ["#38241b", "#8a5a3c"]
    },
    {
      title: "Miffed It",
      artist: "Way Dynamic",
      album: "Massive Shoe · 2025",
      duration: "04:06",
      src: "ipod/Miffed It.mp3",
      palette: ["#242b38", "#576e8c"]
    },
    {
      title: "Rinsed (feat. TYSON)",
      artist: "Dean Blunt",
      album: "World Music · 2023",
      duration: "01:47",
      src: "ipod/Rinsed.m4a",
      palette: ["#161b26", "#425a8f"]
    },
    {
      title: "Galice (Instrumental)",
      artist: "Dean Blunt",
      album: "Black Metal Archive",
      duration: "03:24",
      src: "ipod/Dean Blunt - Galice (Instrumental).mp3",
      palette: ["#1e2433", "#3b4c73"]
    },
    {
      title: "50 Cent",
      artist: "Dean Blunt",
      album: "The Redeemer Era",
      duration: "02:36",
      src: "ipod/Dean Blunt - 50 Cent.mp3",
      palette: ["#251b29", "#5c365f"]
    },
    {
      title: "Can't Hold Us (feat. Ray Dalton)",
      artist: "Macklemore & Ryan Lewis",
      album: "The Heist",
      duration: "05:56",
      src: "ipod/Macklemore & Ryan Lewis - Can't Hold Us.mp3",
      palette: ["#1a2b3c", "#35638f"]
    },
    {
      title: "Jackie Brown",
      artist: "Brent Faiyaz",
      album: "Wasteland",
      duration: "02:49",
      src: "ipod/Jackie Brown.mp3",
      palette: ["#2b1f1c", "#7a4434"]
    },
    {
      title: "Fashion Killa",
      artist: "A$AP Rocky",
      album: "LONG.LIVE.A$AP",
      duration: "04:00",
      src: "ipod/ASAP Rocky - Fashion Killa.mp3",
      palette: ["#191b24", "#464d6e"]
    },
    {
      title: "Passion (Slowed)",
      artist: "PinkPantheress",
      album: "to hell with it",
      duration: "02:46",
      src: "ipod/PinkPantheress - Passion (Slowed).mp3",
      palette: ["#331e2c", "#8f4972"]
    },
    {
      title: "The Times They Are a-Changin'",
      artist: "Bob Dylan",
      album: "1964 Mono",
      duration: "02:57",
      src: "ipod/Bob Dylan - The Times They Are a-Changin.mp3",
      palette: ["#2c261d", "#756343"]
    }
  ]
};

// ─── Writing: Markdown renderer, GitHub Issue sync, article reader ───
const WRITING_REPO = 'Himanshucosmos/portfolio';
const WRITING_OWNER = 'himanshucosmos';
const WRITING_CACHE_KEY = 'hc_writing_cache_v1';
const WRITING_TTL_MS = 10 * 60 * 1000;

const writingStore = {
  staticPayload: null,
  liveIssues: null,
  cacheRead: null,
  refreshStarted: false,
  refreshPending: null
};

function escapeHtml(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function extractExcerptFromMarkdown(raw) {
  let body = String(raw || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  let excerpt = '';
  const commentMatch = body.match(/^\s*<!--\s*excerpt:\s*([\s\S]*?)-->\s*/i);
  if (commentMatch) {
    excerpt = commentMatch[1].trim();
    body = body.slice(commentMatch[0].length);
  } else {
    const lineMatch = body.match(/^\s*excerpt:\s*(.+)\n?/i);
    if (lineMatch) {
      excerpt = lineMatch[1].trim();
      body = body.slice(lineMatch[0].length);
    }
  }
  return { excerpt, body };
}

function plainTextFromMarkdown(md) {
  return String(md || '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function buildExcerpt(body, explicit) {
  if (explicit) return plainTextFromMarkdown(explicit);
  const text = plainTextFromMarkdown(body);
  if (text.length <= 180) return text;
  return text.slice(0, 180).replace(/\s+\S*$/, '') + '...';
}

function safeHref(raw) {
  const s = String(raw || '').trim();
  if (!s || /^[\x00-\x1f]/.test(s)) return '#';
  if (/^(javascript|data|vbscript):/i.test(s)) return '#';
  if (/^https?:\/\//i.test(s) || /^mailto:/i.test(s) || s.startsWith('#')) return s;
  if (/^[A-Za-z0-9._/-]+(?:\?[A-Za-z0-9._=&%-]+)?(?:#[A-Za-z0-9._-]*)?$/.test(s)) return s;
  return '#';
}

function renderInlineMarkdown(escaped) {
  const parts = String(escaped || '').split(/(`[^`]+`)/g);
  return parts.map(part => {
    if (/^`[^`]+`$/.test(part)) return `<code>${part.slice(1, -1)}</code>`;
    let text = part.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (m, label, url) => {
      const clean = url.trim();
      const isHttp = /^https?:\/\//i.test(clean);
      const isRelative = /^[A-Za-z0-9._-]+\.html(?:#[A-Za-z0-9._-]*)?$/i.test(clean);
      if (!isHttp && !isRelative) return label;
      const attrs = isHttp ? ' target="_blank" rel="noopener noreferrer"' : '';
      return `<a href="${clean}"${attrs}>${label}</a>`;
    });
    text = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    text = text.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
    return text;
  }).join('');
}

window.renderMarkdown = function (markdown) {
  const source = String(markdown || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const lines = source.split('\n');
  const html = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    if (/^###\s+/.test(trimmed)) {
      html.push(`<h3>${renderInlineMarkdown(escapeHtml(trimmed.replace(/^###\s+/, '')))}</h3>`);
      i += 1;
      continue;
    }

    if (/^##\s+/.test(trimmed)) {
      html.push(`<h2>${renderInlineMarkdown(escapeHtml(trimmed.replace(/^##\s+/, '')))}</h2>`);
      i += 1;
      continue;
    }

    if (/^(?:---|\*\*\*)$/.test(trimmed)) {
      html.push('<hr />');
      i += 1;
      continue;
    }

    if (/^>\s?/.test(trimmed)) {
      const quoteLines = [];
      while (i < lines.length && /^>\s?/.test(lines[i].trim())) {
        quoteLines.push(renderInlineMarkdown(escapeHtml(lines[i].trim().replace(/^>\s?/, ''))));
        i += 1;
      }
      html.push(`<blockquote>${quoteLines.join('<br />')}</blockquote>`);
      continue;
    }

    if (/^[-*+]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        items.push(`<li>${renderInlineMarkdown(escapeHtml(lines[i].trim().replace(/^[-*+]\s+/, '')))}</li>`);
        i += 1;
      }
      html.push(`<ul>${items.join('')}</ul>`);
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(`<li>${renderInlineMarkdown(escapeHtml(lines[i].trim().replace(/^\d+\.\s+/, '')))}</li>`);
        i += 1;
      }
      html.push(`<ol>${items.join('')}</ol>`);
      continue;
    }

    const paragraph = [];
    while (i < lines.length) {
      const next = lines[i].trim();
      if (!next) break;
      if (/^(?:#{1,3}\s+|>\s?|[-*+]\s+|\d+\.\s+|(?:---|\*\*\*)$)/.test(next)) break;
      paragraph.push(next);
      i += 1;
    }
    if (paragraph.length) {
      html.push(`<p>${renderInlineMarkdown(escapeHtml(paragraph.join(' ')))}</p>`);
    }
  }

  return html.join('\n');
};

function slugifyText(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'untitled';
}

function formatDateISO(raw) {
  const d = new Date(raw);
  if (isNaN(d.getTime())) return '';
  return d.toISOString().slice(0, 10);
}

function formatDateLong(raw) {
  const d = new Date(raw);
  if (isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}

function issueLabelNames(issue) {
  const labels = Array.isArray(issue && issue.labels) ? issue.labels : [];
  return labels
    .map(label => (typeof label === 'string' ? label : (label && label.name) || ''))
    .map(name => name.toLowerCase());
}

// Strict security filter: only open, non-PR issues created by the site owner.
function isTrustedIssue(issue) {
  if (!issue || typeof issue !== 'object') return false;
  if (issue.pull_request) return false;
  if (issue.state !== 'open') return false;
  const login = (issue.user && issue.user.login) || issue.author || '';
  return typeof login === 'string' && login.toLowerCase() === WRITING_OWNER;
}

function normalizeArticleItem(raw) {
  const rawBody = raw.body != null ? String(raw.body) : (raw.markdown != null ? String(raw.markdown) : '');
  const parts = extractExcerptFromMarkdown(rawBody);
  const number = Number(raw.number) || 0;
  const title = String(raw.title || 'untitled').trim();
  const date = raw.date ? formatDateISO(raw.date) : formatDateISO(raw.created_at);
  return {
    number,
    title,
    date,
    dateISO: date,
    slug: raw.slug || (slugifyText(title) + (number ? '-' + number : '')),
    excerpt: raw.excerpt ? plainTextFromMarkdown(raw.excerpt) : buildExcerpt(parts.body, parts.excerpt),
    body: parts.body
  };
}

function normalizePoetryItem(raw) {
  let lines = [];
  if (Array.isArray(raw.lines)) {
    lines = raw.lines.map(line => String(line));
  } else {
    const rawLines = String(raw.body != null ? raw.body : (raw.markdown || ''))
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      .split('\n');
    while (rawLines.length && !rawLines[0].trim()) rawLines.shift();
    while (rawLines.length && !rawLines[rawLines.length - 1].trim()) rawLines.pop();
    lines = rawLines;
  }
  const number = Number(raw.number) || 0;
  const title = String(raw.title || 'untitled').trim();
  const dateISO = raw.dateISO || (raw.date ? formatDateISO(raw.date) : formatDateISO(raw.created_at));
  return {
    number,
    title,
    date: raw.date && !/^\d{4}-\d{2}-\d{2}$/.test(String(raw.date)) ? String(raw.date) : formatDateLong(raw.created_at || raw.date || dateISO),
    dateISO,
    slug: raw.slug || (slugifyText(title) + (number ? '-' + number : '')),
    lines
  };
}

function extractImageUrlsFromIssue(raw) {
  const text = String(raw || '');
  const urls = [];
  const seen = new Set();
  const addUrl = (u) => {
    const clean = String(u || '').trim().replace(/^<|>$/g, '');
    if (!/^https:\/\//i.test(clean)) return;
    if (seen.has(clean)) return;
    seen.add(clean);
    urls.push(clean);
  };
  for (const m of text.matchAll(/!\[[^\]]*\]\((https:\/\/[^)\s]+)\)/gi)) addUrl(m[1]);
  for (const m of text.matchAll(/<img[^>]+src=["'](https:\/\/[^"'\s]+)["'][^>]*>/gi)) addUrl(m[1]);
  return urls;
}

function extractMediaMetaFromIssue(raw) {
  const stripped = String(raw || '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/<img[^>]*>/gi, '')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .trim();
  const lines = stripped.split('\n').map(l => l.trim()).filter(Boolean);
  let medium = '';
  const notes = [];
  lines.forEach((line) => {
    if (/^(medium|spec|venue)\s*:/i.test(line)) {
      medium = line.replace(/^(medium|spec|venue)\s*:\s*/i, '').trim();
    } else {
      notes.push(plainTextFromMarkdown(line));
    }
  });
  return { medium, note: notes.join(' ') };
}

function normalizeTasteItems(raw, fallbackKind) {
  if (raw && raw.image && /^https:\/\//i.test(String(raw.image))) {
    const cat = raw.category || (fallbackKind === 'drawing' ? 'Drawings' : 'Visual Taste');
    const date = raw.dateISO || (raw.date ? formatDateISO(raw.date) : formatDateISO(raw.created_at));
    return [{
      id: raw.id || `taste-issue-${raw.number || 'x'}`,
      number: Number(raw.number) || 0,
      category: cat,
      title: String(raw.title || 'untitled').trim(),
      image: String(raw.image).trim(),
      medium: String(raw.medium || (cat === 'Drawings' ? 'sketchbook / hand-drawn' : 'curated reference')),
      date: date || String(raw.date || '-'),
      dateISO: date,
      note: String(raw.note || '')
    }];
  }
  const labels = issueLabelNames(raw);
  const images = extractImageUrlsFromIssue(raw.body || raw.markdown || '');
  if (!images.length) return [];
  const meta = extractMediaMetaFromIssue(raw.body || raw.markdown || '');
  const title = String(raw.title || 'untitled').trim();
  const category = labels.includes('drawing') ? 'Drawings' : 'Visual Taste';
  const date = raw.date ? formatDateISO(raw.date) : formatDateISO(raw.created_at);
  return images.map((img, i) => ({
    id: `taste-issue-${raw.number}-${i + 1}`,
    number: Number(raw.number) || 0,
    category,
    title: images.length > 1 ? `${title} (${i + 1})` : title,
    image: img,
    medium: meta.medium || (category === 'Drawings' ? 'sketchbook / hand-drawn' : 'curated reference'),
    date: date || '-',
    dateISO: date,
    note: meta.note || ''
  }));
}

function normalizeDrinkItems(raw) {
  if (raw && raw.image && /^https:\/\//i.test(String(raw.image))) {
    const date = raw.dateISO || (raw.created_at ? formatDateISO(raw.created_at) : '');
    return [{
      id: raw.id || `drink-issue-${raw.number || 'x'}`,
      number: Number(raw.number) || 0,
      category: raw.category || 'Nightshift',
      title: String(raw.title || 'nightshift pour').trim(),
      image: String(raw.image).trim(),
      venue: String(raw.venue || 'bengaluru · nightshift'),
      spec: String(raw.spec || 'house pour'),
      dateISO: date,
      note: String(raw.note || '')
    }];
  }
  const labels = issueLabelNames(raw);
  const images = extractImageUrlsFromIssue(raw.body || raw.markdown || '');
  if (!images.length) return [];
  const meta = extractMediaMetaFromIssue(raw.body || raw.markdown || '');
  const title = String(raw.title || 'nightshift pour').trim();
  const category = labels.includes('glassware')
    ? 'Glassware'
    : labels.includes('backbar')
      ? 'Backbar'
      : 'Nightshift';
  const date = raw.created_at ? formatDateISO(raw.created_at) : '';
  return images.map((img, i) => ({
    id: `drink-issue-${raw.number}-${i + 1}`,
    number: Number(raw.number) || 0,
    category,
    title: images.length > 1 ? `${title} (${i + 1})` : title,
    image: img,
    venue: 'bengaluru · nightshift',
    spec: meta.medium || 'house pour',
    dateISO: date,
    note: meta.note || ''
  }));
}

function normalizeLogEntry(raw) {
  if (raw && Array.isArray(raw.links) && raw.text != null && !raw.body) {
    return {
      id: raw.id || `log-issue-${raw.number || 'x'}`,
      number: Number(raw.number) || 0,
      text: String(raw.text || '').trim(),
      note: String(raw.note || ''),
      links: raw.links.filter(l => l && /^https?:\/\//i.test(String(l.url || ''))),
      suffix: String(raw.suffix || ''),
      date: raw.date || '',
      dateISO: raw.dateISO || raw.date || ''
    };
  }
  const title = String(raw.title || '').trim();
  const body = String(raw.body || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const links = [];
  const seenUrls = new Set();

  let remaining = body.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/gi, (m, label, url) => {
    const clean = url.trim();
    if (!seenUrls.has(clean)) {
      seenUrls.add(clean);
      links.push({ label: label.trim() || clean.replace(/^https?:\/\//i, ''), url: clean });
    }
    return '';
  });

  remaining = remaining.replace(/https?:\/\/[^\s)>\]"']+/gi, (url) => {
    const clean = url.replace(/[.,;!?]+$/, '').trim();
    if (/^https?:\/\//i.test(clean) && !seenUrls.has(clean)) {
      seenUrls.add(clean);
      const shortHost = clean.replace(/^https?:\/\/(www\.)?/i, '').split('/')[0];
      links.push({ label: shortHost || 'link', url: clean });
    }
    return '';
  });

  const note = plainTextFromMarkdown(remaining);
  const date = raw.date ? formatDateISO(raw.date) : formatDateISO(raw.created_at);
  return {
    id: `log-issue-${raw.number}`,
    number: Number(raw.number) || 0,
    text: title || note || 'untitled entry',
    note: title && note ? note : '',
    links,
    suffix: '',
    date,
    dateISO: date
  };
}

function getSyncedIssueLists() {
  const buckets = {
    articles: new Map(),
    poetry: new Map(),
    taste: new Map(),
    log: new Map(),
    logRemoved: new Set(),
    drinks: new Map()
  };

  const addRaw = (raw, fallbackKind) => {
    if (!isTrustedIssue(raw)) return;
    const labels = issueLabelNames(raw);
    const isArticle = labels.includes('article');
    const isPoem = labels.includes('poem');
    const isDrawing = labels.includes('drawing');
    const isTaste = labels.includes('taste');
    const isLog = labels.includes('log');
    const isLogRemove = labels.includes('log-remove') || labels.includes('log-delete');
    const isDrink = labels.includes('drink');
    const number = Number(raw.number) || 0;

    if (isArticle || (!labels.length && fallbackKind === 'article')) {
      const item = normalizeArticleItem(raw);
      const key = number || 'slug:' + item.slug;
      if (!buckets.articles.has(key)) buckets.articles.set(key, item);
    }
    if (isPoem || (!labels.length && fallbackKind === 'poem')) {
      const item = normalizePoetryItem(raw);
      const key = number || 'slug:' + item.slug;
      if (!buckets.poetry.has(key)) buckets.poetry.set(key, item);
    }
    if (isDrawing || isTaste || (!labels.length && fallbackKind === 'taste')) {
      normalizeTasteItems(raw, fallbackKind).forEach((item) => {
        if (!buckets.taste.has(item.id)) buckets.taste.set(item.id, item);
      });
    }
    if (isLog || (!labels.length && fallbackKind === 'log')) {
      const item = normalizeLogEntry(raw);
      if (!buckets.log.has(item.id)) buckets.log.set(item.id, item);
    }
    if (isLogRemove) {
      String(raw.body || '').replace(/\r\n/g, '\n').split('\n').forEach((line) => {
        const clean = line.replace(/^[-*]\s+/, '').trim().toLowerCase();
        if (clean) buckets.logRemoved.add(clean);
      });
    }
    if (isDrink || (!labels.length && fallbackKind === 'drink')) {
      normalizeDrinkItems(raw).forEach((item) => {
        if (!buckets.drinks.has(item.id)) buckets.drinks.set(item.id, item);
      });
    }
  };

  const readCache = () => {
    try {
      const raw = localStorage.getItem(WRITING_CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || !parsed.fetchedAt) return null;
      return parsed;
    } catch (e) {
      return null;
    }
  };

  if (!writingStore.cacheRead) writingStore.cacheRead = readCache();
  if (writingStore.cacheRead && Array.isArray(writingStore.cacheRead.live)) {
    writingStore.cacheRead.live.forEach(issue => addRaw(issue));
  }
  if (writingStore.staticPayload) {
    (writingStore.staticPayload.articles || []).forEach(item => addRaw(item, 'article'));
    (writingStore.staticPayload.poetry || []).forEach(item => addRaw(item, 'poem'));
    (writingStore.staticPayload.taste || []).forEach(item => addRaw(item, 'taste'));
    (writingStore.staticPayload.log || []).forEach(item => addRaw(item, 'log'));
    (writingStore.staticPayload.logRemoved || []).forEach(term => {
      const clean = String(term || '').trim().toLowerCase();
      if (clean) buckets.logRemoved.add(clean);
    });
    (writingStore.staticPayload.drinks || []).forEach(item => addRaw(item, 'drink'));
  }
  if (Array.isArray(writingStore.liveIssues)) {
    writingStore.liveIssues.forEach(issue => addRaw(issue));
  }

  const sortByDate = (a, b) => {
    const dateCmp = String(b.dateISO || '').localeCompare(String(a.dateISO || ''));
    if (dateCmp !== 0) return dateCmp;
    return (b.number || 0) - (a.number || 0);
  };

  return {
    articles: Array.from(buckets.articles.values()).sort(sortByDate),
    poetry: Array.from(buckets.poetry.values()).sort(sortByDate),
    taste: Array.from(buckets.taste.values()).sort(sortByDate),
    log: Array.from(buckets.log.values()).sort(sortByDate),
    logRemoved: Array.from(buckets.logRemoved),
    drinks: Array.from(buckets.drinks.values()).sort(sortByDate)
  };
}

function renderArticlesList() {
  const articlesList = document.getElementById('articles-container');
  if (!articlesList) return;

  const synced = getSyncedIssueLists().articles;
  const merged = [];
  const seenTitles = new Set();

  synced.forEach(a => {
    const key = String(a.title || '').trim().toLowerCase();
    if (!key || seenTitles.has(key)) return;
    seenTitles.add(key);
    merged.push({
      title: a.title,
      date: a.date,
      link: `article.html?issue=${a.number}`,
      excerpt: a.excerpt,
      dateISO: a.dateISO,
      order: a.number || 0
    });
  });

  (siteData.articles || []).forEach(a => {
    const key = String(a.title || '').trim().toLowerCase();
    if (!key || seenTitles.has(key)) return;
    seenTitles.add(key);
    merged.push({
      title: a.title,
      date: a.date,
      link: a.link,
      excerpt: a.excerpt,
      dateISO: formatDateISO(a.date),
      order: 0
    });
  });

  merged.sort((a, b) => String(b.dateISO || '').localeCompare(String(a.dateISO || '')) || (b.order - a.order));

  articlesList.innerHTML = merged.map(a => `
      <div class="post-entry">
        <a href="${escapeHtml(a.link)}" class="post-title">${escapeHtml(a.title)}</a>
        <div class="post-date">${escapeHtml(a.date)}</div>
        ${a.excerpt ? `<p class="project-box-desc" style="margin-top:10px;">${escapeHtml(a.excerpt)}</p>` : ''}
      </div>
    `).join('');
}

function renderPoetryList() {
  const poetryList = document.getElementById('poetry-container');
  if (!poetryList) return;

  const synced = getSyncedIssueLists().poetry;
  const poems = [];
  const seenTitles = new Set();

  synced.forEach(p => {
    const key = String(p.title || '').trim().toLowerCase();
    if (!key || seenTitles.has(key)) return;
    seenTitles.add(key);
    poems.push({
      id: `poem-issue-${p.number}`,
      title: p.title,
      date: p.date,
      lines: p.lines
    });
  });

  (siteData.poetry || []).forEach(p => {
    const key = String(p.title || '').trim().toLowerCase();
    if (!key || seenTitles.has(key)) return;
    seenTitles.add(key);
    poems.push({
      id: `poem-${p.title.replace(/\s+/g, '-')}`,
      title: p.title,
      date: p.date,
      lines: p.lines
    });
  });

  const archiveLinks = poems.map(p =>
    `<a href="#${escapeHtml(p.id)}" class="post-title">${escapeHtml(p.title)}</a>`
  ).join('\n');

  const poemHtml = poems.map((p, index) => {
    const body = (p.lines || []).map(line =>
      line === '' ? '<br>' : `<span>${escapeHtml(line)}</span>`
    ).join('\n');
    const divider = index < poems.length - 1 ? '<hr class="poem-divider" />' : '';
    return `
        <div class="poem-entry" id="${escapeHtml(p.id)}">
          <h2 class="poem-title">[ ${escapeHtml(p.title)} ]</h2>
          <div class="poem-date">${escapeHtml(p.date)}</div>
          <div class="poem-body">${body}</div>
        </div>
        ${divider}`;
  }).join('');

  poetryList.innerHTML = `
      <div class="poetry-archive">
        <h3 class="archive-heading">Poetry Archive</h3>
        <div class="archive-links">${archiveLinks}</div>
      </div>
      <div class="poems-list">${poemHtml}</div>
    `;

  poetryList.querySelectorAll('.archive-links a').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href').substring(1);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth' });
        window.history.pushState(null, null, `#${targetId}`);
      }
    });
  });
}

function renderLogList() {
  const logContainer = document.getElementById('log-container');
  if (!logContainer) return;

  const synced = getSyncedIssueLists();
  const removedTerms = synced.logRemoved || [];
  const combined = [...(synced.log || []), ...(siteData.log || [])];

  const isHidden = (entry) => {
    if (!removedTerms.length) return false;
    const linkLabels = (entry.links || []).map(l => `${l.label} ${l.url}`).join(' ');
    const hay = `${entry.id || ''} ${entry.text || ''} ${entry.note || ''} ${linkLabels}`.toLowerCase();
    return removedTerms.some(term => hay.includes(term));
  };

  const visible = combined.filter(entry => !isHidden(entry));
  if (!visible.length) {
    logContainer.innerHTML = '<li>nothing active in the queue right now.</li>';
    return;
  }

  logContainer.innerHTML = visible.map((entry) => {
    const linksHtml = (entry.links || [])
      .map(l => `<a href="${escapeHtml(safeHref(l.url))}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)}</a>`)
      .join(' · ');
    const textPart = entry.text ? escapeHtml(entry.text) : '';
    const linkPart = linksHtml ? (textPart ? ` ${linksHtml}` : linksHtml) : '';
    const notePart = entry.note ? ` <span class="log-entry-note">- ${escapeHtml(entry.note)}</span>` : '';
    const suffixPart = entry.suffix ? escapeHtml(entry.suffix) : '';
    return `<li>${textPart}${linkPart}${suffixPart}${notePart}</li>`;
  }).join('');
}

function renderWritingLists() {
  renderArticlesList();
  renderPoetryList();
  renderLogList();
  if (typeof window._refreshTasteGallery === 'function') window._refreshTasteGallery();
  if (typeof window._refreshDrinksGallery === 'function') window._refreshDrinksGallery();
}

async function fetchWritingJson(url, options) {
  const res = await fetch(url, Object.assign({ cache: 'no-store' }, options || {}));
  if (!res.ok) throw new Error('HTTP ' + res.status);
  return res.json();
}

async function fetchLiveWritingIssues() {
  const collected = [];
  const syncLabels = ['article', 'poem', 'drawing', 'taste', 'log', 'log-remove', 'drink'];
  for (const label of syncLabels) {
    const url = `https://api.github.com/repos/${WRITING_REPO}/issues?state=open&labels=${encodeURIComponent(label)}&creator=Himanshucosmos&per_page=50`;
    try {
      const list = await fetchWritingJson(url, { headers: { Accept: 'application/vnd.github+json' } });
      if (Array.isArray(list)) collected.push(...list);
    } catch (e) {}
  }
  const seen = new Set();
  const trusted = [];
  collected.forEach(issue => {
    if (!issue || seen.has(issue.number)) return;
    if (!isTrustedIssue(issue)) return;
    seen.add(issue.number);
    trusted.push(issue);
  });
  return trusted;
}

function writeWritingCache(liveIssues) {
  const payload = { fetchedAt: Date.now(), live: liveIssues };
  writingStore.cacheRead = payload;
  try {
    localStorage.setItem(WRITING_CACHE_KEY, JSON.stringify(payload));
  } catch (e) {}
}

function refreshWritingData() {
  if (writingStore.refreshPending) return writingStore.refreshPending;
  writingStore.refreshPending = (async () => {
    try {
      const staticPayload = await fetchWritingJson('./writing.json');
      if (staticPayload && typeof staticPayload === 'object') {
        writingStore.staticPayload = staticPayload;
        renderWritingLists();
      }
    } catch (e) {}

    const cache = writingStore.cacheRead;
    const cacheIsFresh = cache && cache.fetchedAt && (Date.now() - cache.fetchedAt) < WRITING_TTL_MS;

    if (cacheIsFresh) {
      if (Array.isArray(cache.live)) {
        writingStore.liveIssues = cache.live;
        renderWritingLists();
      }
      return;
    }

    try {
      const issues = await fetchLiveWritingIssues();
      writingStore.liveIssues = issues;
      writeWritingCache(issues);
      renderWritingLists();
    } catch (e) {}
  })();
  writingStore.refreshPending.finally(() => {
    writingStore.refreshPending = null;
  });
  return writingStore.refreshPending;
}

function readingTimeMinutes(markdown) {
  const words = plainTextFromMarkdown(markdown).split(/\s+/).filter(Boolean).length;
  if (!words) return 1;
  return Math.max(1, Math.round(words / 200));
}

async function fetchSingleWritingIssue(number, signal) {
  const url = `https://api.github.com/repos/${WRITING_REPO}/issues/${encodeURIComponent(number)}`;
  const res = await fetch(url, {
    cache: 'no-store',
    signal,
    headers: { Accept: 'application/vnd.github+json' }
  });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const issue = await res.json();
  if (!isTrustedIssue(issue)) throw new Error('untrusted issue');
  if (!issueLabelNames(issue).includes('article')) throw new Error('not an article');
  return issue;
}

function showArticleFallback(titleEl, metaEl, bodyEl) {
  document.title = 'article not found - Himanshu Sharma';
  titleEl.textContent = 'article not found';
  metaEl.textContent = 'This article is missing or not published.';
  bodyEl.innerHTML = '<p>This article does not exist, or it is not published yet. <a href="articles.html">← back to articles</a></p>';
}

async function initArticleReader(signal) {
  const titleEl = document.querySelector('.article-title');
  const metaEl = document.querySelector('.article-meta');
  const bodyEl = document.querySelector('.article-body');
  if (!titleEl || !metaEl || !bodyEl) return;

  const params = new URLSearchParams(window.location.search);
  const issueParam = params.get('issue');
  const slugParam = params.get('slug');
  const synced = getSyncedIssueLists().articles;

  const renderArticle = (item) => {
    if (!titleEl.isConnected) return;
    document.title = `${item.title} - Himanshu Sharma`;
    titleEl.textContent = item.title;
    const metaParts = [item.date || '', 'By Himanshu Sharma'];
    if (item.number) metaParts.push(`Github Issue #${item.number}`);
    metaParts.push(`${readingTimeMinutes(item.body)} min read`);
    metaEl.textContent = metaParts.filter(Boolean).join(' · ');
    bodyEl.innerHTML = window.renderMarkdown(item.body || '');
    const desc = document.querySelector('meta[name="description"]');
    if (desc && item.excerpt) desc.setAttribute('content', item.excerpt);
  };

  let matched = null;
  let issueNumber = 0;

  if (issueParam && /^\d+$/.test(issueParam.trim())) {
    issueNumber = Number(issueParam.trim());
    matched = synced.find(a => a.number === issueNumber) || null;
  } else if (slugParam) {
    const slug = slugParam.trim().toLowerCase();
    matched = synced.find(a => a.slug.toLowerCase() === slug || String(a.number) === slug || `issue-${a.number}` === slug) || null;
    if (!matched && /^\d+$/.test(slug)) {
      issueNumber = Number(slug);
      matched = synced.find(a => a.number === issueNumber) || null;
    }
    if (matched && matched.number) issueNumber = matched.number;
  }

  if (!issueParam && !slugParam) {
    showArticleFallback(titleEl, metaEl, bodyEl);
    return;
  }

  if (!matched && slugParam) {
    await refreshWritingData();
    if (signal && signal.aborted) return;
    const slug = slugParam.trim().toLowerCase();
    const refreshed = getSyncedIssueLists().articles;
    matched = refreshed.find(a => a.slug.toLowerCase() === slug || String(a.number) === slug || `issue-${a.number}` === slug) || null;
    if (matched && matched.number) issueNumber = matched.number;
  }

  if (matched) renderArticle(matched);

  if (issueNumber) {
    try {
      const issue = await fetchSingleWritingIssue(issueNumber, signal);
      if (signal && signal.aborted) return;
      renderArticle(normalizeArticleItem(issue));
    } catch (e) {
      if (signal && signal.aborted) return;
      if (!matched) showArticleFallback(titleEl, metaEl, bodyEl);
    }
  } else if (!matched) {
    showArticleFallback(titleEl, metaEl, bodyEl);
  }
}

function safeSrc(filename) {
  const s = String(filename || '').trim();
  if (!s || /^(javascript|data|vbscript):/i.test(s)) return '';
  if (/^https:\/\//i.test(s)) return s;
  const [path, query] = s.split('?');
  const encoded = path.split('/').map(seg => encodeURIComponent(seg)).join('/');
  return encoded + (query ? '?' + query : '');
}

// Shared Web Audio graph for the iPod player. Analysis is optional and never blocks native audio.
const ipodAudioGraph = {
  ctx: null,
  analyser: null,
  source: null,
  data: null,
  tried: false
};

function attachIpodAudioGraph(audio) {
  const g = ipodAudioGraph;
  if (g.source || !g.ctx) return;
  try {
    const source = g.ctx.createMediaElementSource(audio);
    const analyser = g.ctx.createAnalyser();
    analyser.fftSize = 64;
    analyser.smoothingTimeConstant = 0.72;
    source.connect(analyser);
    analyser.connect(g.ctx.destination);
    g.source = source;
    g.analyser = analyser;
    g.data = new Uint8Array(analyser.frequencyBinCount);
  } catch (err) {
    g.analyser = null;
    g.source = null;
    g.data = null;
  }
}

function ensureIpodAudioGraph(audio) {
  const g = ipodAudioGraph;
  if (g.source) {
    if (g.ctx && g.ctx.state === 'suspended') {
      try {
        const resumed = g.ctx.resume();
        if (resumed && typeof resumed.catch === 'function') resumed.catch(() => {});
      } catch (err) {}
    }
    return;
  }
  if (g.tried && !g.ctx) return;
  if (!g.ctx) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) {
      g.tried = true;
      return;
    }
    try {
      g.ctx = new AudioCtor();
    } catch (err) {
      g.ctx = null;
      g.tried = true;
      return;
    }
  }
  g.tried = true;
  if (g.ctx.state === 'running') {
    attachIpodAudioGraph(audio);
    return;
  }
  try {
    const resumed = g.ctx.resume();
    if (resumed && typeof resumed.then === 'function') {
      resumed.then(() => {
        if (g.ctx && g.ctx.state === 'running') attachIpodAudioGraph(audio);
      }).catch(() => {});
    } else if (g.ctx.state === 'running') {
      attachIpodAudioGraph(audio);
    }
  } catch (err) {}
}

window.getIpodAudioEnergy = function () {
  const ctrl = window._ipodCtrl;
  const tracks = (siteData && siteData.ipodTracks) || [];
  const track = ctrl ? tracks[ctrl.index] : null;
  const title = track ? track.title : '';
  const artist = track ? track.artist : '';
  const active = Boolean(ctrl && ctrl.playing && ctrl.audio && !ctrl.audio.paused);
  let bass = 0;
  let treble = 0;
  const g = ipodAudioGraph;
  if (active && g.analyser && g.data && g.ctx && g.ctx.state === 'running') {
    try {
      g.analyser.getByteFrequencyData(g.data);
      const n = g.data.length;
      let bassSum = 0;
      let bassCount = 0;
      for (let i = 1; i < Math.min(4, n); i++) {
        bassSum += g.data[i];
        bassCount++;
      }
      let trebleSum = 0;
      let trebleCount = 0;
      for (let i = Math.floor(n * 0.35); i < n; i++) {
        trebleSum += g.data[i];
        trebleCount++;
      }
      bass = bassCount ? bassSum / (bassCount * 255) : 0;
      treble = trebleCount ? trebleSum / (trebleCount * 255) : 0;
      bass = Math.max(0, Math.min(1, bass));
      treble = Math.max(0, Math.min(1, treble));
    } catch (err) {
      bass = 0;
      treble = 0;
    }
  }
  return { active, bass, treble, title, artist };
};

// Persistent singleton iPod audio controller (survives PJAX navigation across tabs)
function getIpodController() {
  if (window._ipodCtrl) return window._ipodCtrl;

  let audio = document.getElementById('ipodAudio');
  if (!audio) {
    audio = document.createElement('audio');
    audio.id = 'ipodAudio';
    audio.preload = 'metadata';
    document.body.appendChild(audio);
  }

  const state = {
    audio,
    index: 0,
    playing: false,
    menuMode: false,
    onSync: null,

    load(idx) {
      const tracks = siteData.ipodTracks || [];
      if (!tracks.length) return;
      this.index = (idx + tracks.length) % tracks.length;
      const targetSrc = safeSrc(tracks[this.index].src);
      if (audio.getAttribute('data-track-src') !== targetSrc) {
        audio.src = targetSrc;
        audio.setAttribute('data-track-src', targetSrc);
        audio.load();
      }
    },

    play(idx) {
      if (typeof idx === 'number') {
        this.load(idx);
      } else if (!audio.getAttribute('data-track-src')) {
        this.load(this.index);
      }
      this.playing = true;
      ensureIpodAudioGraph(audio);
      audio.play().catch(() => {
        this.playing = false;
        this.notify();
      });
      this.notify();
    },

    pause() {
      this.playing = false;
      audio.pause();
      this.notify();
    },

    toggle(idx) {
      if (typeof idx === 'number' && idx !== this.index) {
        this.play(idx);
      } else if (this.playing) {
        this.pause();
      } else {
        this.play();
      }
    },

    step(delta) {
      const tracks = siteData.ipodTracks || [];
      if (!tracks.length) return;
      this.play((this.index + delta + tracks.length) % tracks.length);
    },

    notify() {
      if (typeof window.setMusicVisualState === 'function') {
        window.setMusicVisualState(this.playing);
      }
      if (typeof this.onSync === 'function') {
        this.onSync();
      }
      syncGridIpodLcd();
    }
  };

  audio.addEventListener('timeupdate', () => state.notify());
  audio.addEventListener('loadedmetadata', () => state.notify());
  audio.addEventListener('ended', () => state.step(1));

  window.pauseIpodAudio = () => {
    if (state.playing) state.pause();
  };
  window.toggleIpodAudio = () => state.toggle();
  window.stepIpodAudio = (delta) => state.step(delta);

  window._ipodCtrl = state;
  return state;
}

function fmtAudioTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(Math.floor(sec % 60)).padStart(2, '0');
  return `${m}:${s}`;
}

function syncGridIpodLcd() {
  const lcd = document.getElementById('gridIpodLcd');
  const ctrl = window._ipodCtrl;
  const tracks = siteData.ipodTracks || [];
  if (!lcd || !ctrl || !tracks.length) return;
  const track = tracks[ctrl.index];
  lcd.classList.toggle('is-playing', ctrl.playing);
  const stateEl = lcd.querySelector('.lcd-state');
  const titleEl = lcd.querySelector('.wall-ipod-lcd-title');
  if (stateEl) {
    stateEl.textContent = ctrl.playing ? '▶ PLAYING' : `${tracks.length} SONGS`;
  }
  if (titleEl) {
    titleEl.textContent = ctrl.playing ? track.title : 'click to spin';
  }
}

window.initPageData = () => {
  if (window._booksAbort) {
    window._booksAbort.abort();
    window._booksAbort = null;
  }
  window._booksAbort = new AbortController();
  const pageSignal = window._booksAbort.signal;
  if (window.syncScrollLock) window.syncScrollLock();
  // Modals are moved to body so animated or blurred ancestors cannot trap position: fixed.
  document.querySelectorAll('body > .qs-sheet-backdrop, body > .drink-lightbox-backdrop, body > .wall-backdrop, body > #wall-popover').forEach(el => el.remove());

  // 1. Render Wall of Fame (Home)
  const wallGrid = document.getElementById('wall-grid');
  const popover = document.getElementById('wall-popover');
  if (wallGrid && popover && siteData.wallOfFame) {
    wallGrid.innerHTML = siteData.wallOfFame.map(item => {
      const imgClasses = [];
      if (item.mono) imgClasses.push('wall-mono');
      if (item.disc) imgClasses.push('wall-disc');
      const classAttr = imgClasses.length ? ` class="${imgClasses.join(' ')}"` : '';
      const mediaCls = item.cutout ? 'wall-media wall-media--cutout' : 'wall-media';
      const posStyle = item.pos ? ` style="object-position: ${item.pos};"` : '';
      let mediaHtml = '';
      if (item.ipod) {
        const count = (siteData.ipodTracks || []).length;
        mediaHtml = `
          <div class="wall-ipod-stage">
            <img${classAttr}${posStyle} src="${safeSrc(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" />
            <div class="wall-ipod-lcd" id="gridIpodLcd" aria-hidden="true">
              <div class="wall-ipod-lcd-top">
                <span class="lcd-state">${count} SONGS</span>
                <span class="lcd-eq"><span></span><span></span><span></span></span>
              </div>
              <div class="wall-ipod-lcd-title">click to spin</div>
            </div>
          </div>`;
      } else if (item.image) {
        mediaHtml = `<img${classAttr}${posStyle} src="${safeSrc(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" />${
          item.gif ? `<img class="wall-gif" src="${safeSrc(item.gif)}" alt="${escapeHtml(item.title)} motion" loading="lazy" />` : ''
        }`;
      } else {
        mediaHtml = `<div class="wall-glyph">${item.glyph}</div>`;
      }
      return `
        <button type="button" class="wall-card" data-wall-id="${item.id}" aria-label="${item.title}">
          <div class="${mediaCls}">${mediaHtml}</div>
          <span class="wall-label">${item.label}</span>
        </button>`;
    }).join('');

    const ipodCtrl = getIpodController();
    syncGridIpodLcd();

    const wallSection = wallGrid.closest('.wall-section') || wallGrid.parentElement;
    const popThumb = popover.querySelector('.wall-popover-thumb');
    const popLabel = popover.querySelector('.wall-popover-label');
    const popTitle = popover.querySelector('.wall-popover-title');
    const popNote = popover.querySelector('.wall-popover-note');
    const popLink = popover.querySelector('.wall-popover-link');
    const popClose = popover.querySelector('.wall-popover-close');
    const cards = Array.from(wallGrid.querySelectorAll('.wall-card'));
    let activeCardBtn = null;

    if (window._wallAbort) {
      window._wallAbort.abort();
    }
    window._wallAbort = new AbortController();
    const { signal } = window._wallAbort;
    const popoverHome = popover.parentElement;
    const ensureWallBackdrop = () => {
      let backdrop = document.getElementById('wallBackdrop');
      if (!backdrop) {
        backdrop = document.createElement('div');
        backdrop.id = 'wallBackdrop';
        backdrop.className = 'wall-backdrop';
        backdrop.setAttribute('aria-hidden', 'true');
        document.body.appendChild(backdrop);
        backdrop.addEventListener('click', (e) => {
          const badge = document.getElementById('ipodMiniBadge');
          if (badge && badge.classList.contains('is-visible')) {
            const r = badge.getBoundingClientRect();
            const hitBadge = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
            if (hitBadge) {
              closePopover();
              if (typeof window.toggleIpodAudio === 'function') window.toggleIpodAudio();
              return;
            }
          }
          if (popover.classList.contains('open')) closePopover();
        });
      }
      return backdrop;
    };

    signal.addEventListener('abort', () => {
      popover.classList.remove('open', 'wall-popover--ipod', 'wall-popover--above');
      popover.style.left = '';
      popover.style.top = '';
      popover.style.removeProperty('--caret-x');
      const bd = document.getElementById('wallBackdrop');
      if (bd) bd.classList.remove('open');
      if (popoverHome && popover.parentElement !== popoverHome) popoverHome.appendChild(popover);
      if (window.syncScrollLock) window.syncScrollLock();
    });

    const positionPopover = (btn) => {
      if (!btn || !wallSection || !popover.classList.contains('open')) return;
      if (window.innerWidth <= 720) {
        popover.style.left = '';
        popover.style.top = '';
        popover.style.removeProperty('--caret-x');
        popover.classList.remove('wall-popover--above');
        if (popover.parentElement !== document.body) document.body.appendChild(popover);
        ensureWallBackdrop().classList.add('open');
        if (window.syncScrollLock) window.syncScrollLock();
        return;
      }
      if (popover.parentElement !== popoverHome && popoverHome) popoverHome.appendChild(popover);
      ensureWallBackdrop().classList.remove('open');
      const secRect = wallSection.getBoundingClientRect();
      const btnRect = btn.getBoundingClientRect();
      const popRect = popover.getBoundingClientRect();
      const cardCenterX = (btnRect.left - secRect.left) + btnRect.width / 2;
      const rawLeft = cardCenterX - popRect.width / 2;
      const maxLeft = Math.max(0, secRect.width - popRect.width);
      const left = Math.max(0, Math.min(maxLeft, rawLeft));
      const caretX = Math.max(22, Math.min(popRect.width - 22, cardCenterX - left));

      const belowTop = (btnRect.bottom - secRect.top) + 12;
      const aboveTop = (btnRect.top - secRect.top) - popRect.height - 14;
      const flipUp = (belowTop + popRect.height > secRect.height + 16) && aboveTop >= -24;

      popover.classList.toggle('wall-popover--above', flipUp);
      popover.style.left = `${Math.round(left)}px`;
      popover.style.top = `${Math.round(flipUp ? aboveTop : belowTop)}px`;
      popover.style.setProperty('--caret-x', `${Math.round(caretX)}px`);
    };

    const closePopover = () => {
      activeCardBtn = null;
      ipodCtrl.onSync = null;
      popover.classList.remove('open', 'wall-popover--ipod', 'wall-popover--above');
      popOverCleanUp();
    };

    function popOverCleanUp() {
      popThumb.classList.remove('wall-popover-thumb--ipod', 'wall-popover-thumb--cutout');
      const oldList = popover.querySelector('.ipod-pop-list');
      if (oldList) oldList.remove();
      cards.forEach(el => el.classList.remove('active'));
      popover.style.left = '';
      popover.style.top = '';
      popover.style.removeProperty('--caret-x');
      const bd = document.getElementById('wallBackdrop');
      if (bd) bd.classList.remove('open');
      if (popoverHome && popover.parentElement !== popoverHome) popoverHome.appendChild(popover);
      if (window.syncScrollLock) window.syncScrollLock();
    }

    const renderIpodPopover = () => {
      const tracks = siteData.ipodTracks || [];
      if (!tracks.length) return;
      const t = tracks[ipodCtrl.index];
      const dur = Number.isFinite(ipodCtrl.audio.duration) ? ipodCtrl.audio.duration : 0;
      const cur = Number.isFinite(ipodCtrl.audio.currentTime) ? ipodCtrl.audio.currentTime : 0;
      const pct = dur > 0 ? Math.min(100, Math.max(0, (cur / dur) * 100)) : 0;
      const [c1, c2] = t.palette || ['#1e2433', '#3b76ff'];

      popThumb.classList.remove('wall-popover-thumb--cutout');
      popThumb.classList.add('wall-popover-thumb--ipod');

      if (!popThumb.querySelector('.ipod-mini-device')) {
        popThumb.innerHTML = `
          <div class="ipod-mini-device">
            <div class="ipod-mini-screen">
              <div class="ipod-mini-topbar">
                <span class="ipod-mini-header">Now Playing</span>
                <span class="ipod-mini-status">
                  <span class="ipod-mini-playbadge">❚❚</span>
                  <span class="ipod-mini-batt" aria-hidden="true"><i></i></span>
                </span>
              </div>
              <div class="ipod-mini-np">
                <div class="ipod-mini-row">
                  <div class="ipod-mini-art">♫</div>
                  <div class="ipod-mini-meta">
                    <div class="ipod-mini-title"></div>
                    <div class="ipod-mini-artist"></div>
                    <div class="ipod-mini-count"></div>
                  </div>
                </div>
                <div class="ipod-mini-scrub-wrap">
                  <div class="ipod-mini-bar" title="Click to seek"><div class="ipod-mini-fill"></div></div>
                  <div class="ipod-mini-times"><span class="t-cur">00:00</span><span class="t-dur">00:00</span></div>
                </div>
              </div>
              <div class="ipod-mini-menu" hidden></div>
            </div>
            <div class="ipod-mini-wheel">
              <button type="button" class="ipod-wheel-btn ipod-wheel-menu" aria-label="Toggle iPod menu">MENU</button>
              <button type="button" class="ipod-wheel-btn ipod-wheel-prev" aria-label="Previous track">⏮</button>
              <button type="button" class="ipod-wheel-btn ipod-wheel-next" aria-label="Next track">⏭</button>
              <button type="button" class="ipod-wheel-btn ipod-wheel-play" aria-label="Play or pause">▶❚❚</button>
              <button type="button" class="ipod-wheel-center" aria-label="Play or pause track"></button>
            </div>
          </div>`;

        popThumb.querySelector('.ipod-wheel-menu').addEventListener('click', (e) => {
          e.stopPropagation();
          ipodCtrl.menuMode = !ipodCtrl.menuMode;
          ipodCtrl.notify();
        });
        popThumb.querySelector('.ipod-wheel-prev').addEventListener('click', (e) => {
          e.stopPropagation();
          ipodCtrl.step(-1);
        });
        popThumb.querySelector('.ipod-wheel-next').addEventListener('click', (e) => {
          e.stopPropagation();
          ipodCtrl.step(1);
        });
        const onPlayClick = (e) => {
          e.stopPropagation();
          if (ipodCtrl.menuMode) {
            ipodCtrl.menuMode = false;
            ipodCtrl.play();
          } else {
            ipodCtrl.toggle();
          }
        };
        popThumb.querySelector('.ipod-wheel-play').addEventListener('click', onPlayClick);
        popThumb.querySelector('.ipod-wheel-center').addEventListener('click', onPlayClick);

        popThumb.querySelector('.ipod-mini-bar').addEventListener('click', (e) => {
          e.stopPropagation();
          const d = ipodCtrl.audio.duration;
          if (!Number.isFinite(d) || d <= 0) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
          ipodCtrl.audio.currentTime = ratio * d;
          if (!ipodCtrl.playing) ipodCtrl.play();
          else ipodCtrl.notify();
        });
      }

      // Sync LCD DOM values
      const headerEl = popThumb.querySelector('.ipod-mini-header');
      const badgeEl = popThumb.querySelector('.ipod-mini-playbadge');
      const npEl = popThumb.querySelector('.ipod-mini-np');
      const menuEl = popThumb.querySelector('.ipod-mini-menu');
      const artEl = popThumb.querySelector('.ipod-mini-art');
      const titleEl = popThumb.querySelector('.ipod-mini-title');
      const artistEl = popThumb.querySelector('.ipod-mini-artist');
      const countEl = popThumb.querySelector('.ipod-mini-count');
      const fillEl = popThumb.querySelector('.ipod-mini-fill');
      const curEl = popThumb.querySelector('.t-cur');
      const durEl = popThumb.querySelector('.t-dur');

      if (headerEl) headerEl.textContent = ipodCtrl.menuMode ? `iPod · ${tracks.length} Songs` : 'Now Playing';
      if (badgeEl) badgeEl.textContent = ipodCtrl.playing ? '▶' : '❚❚';
      if (npEl) npEl.hidden = ipodCtrl.menuMode;
      if (menuEl) {
        menuEl.hidden = !ipodCtrl.menuMode;
        if (ipodCtrl.menuMode) {
          menuEl.innerHTML = tracks.map((tr, i) => `
            <button type="button" class="ipod-lcd-menuitem ${i === ipodCtrl.index ? 'active' : ''}" data-lcd-idx="${i}">
              <span class="truncate">${tr.title}</span><span>›</span>
            </button>`).join('');
          menuEl.querySelectorAll('[data-lcd-idx]').forEach(b => {
            b.onclick = (e) => {
              e.stopPropagation();
              ipodCtrl.menuMode = false;
              ipodCtrl.play(Number(b.getAttribute('data-lcd-idx')));
            };
          });
        }
      }
      if (artEl) artEl.style.background = `linear-gradient(135deg, ${c1}, ${c2})`;
      if (titleEl) titleEl.textContent = t.title;
      if (artistEl) artistEl.textContent = t.artist;
      if (countEl) countEl.textContent = `${ipodCtrl.index + 1} of ${tracks.length}`;
      if (fillEl) fillEl.style.width = `${pct.toFixed(1)}%`;
      if (curEl) curEl.textContent = fmtAudioTime(cur);
      if (durEl) durEl.textContent = dur > 0 ? fmtAudioTime(dur) : t.duration;

      // Sync tracklist rows on right side of popover
      const bodyEl = popover.querySelector('.wall-popover-body');
      let listEl = popover.querySelector('.ipod-pop-list');
      if (bodyEl && !listEl) {
        listEl = document.createElement('div');
        listEl.className = 'ipod-pop-list';
        bodyEl.appendChild(listEl);
      }
      if (listEl) {
        listEl.innerHTML = tracks.map((tr, i) => {
          const isCurr = i === ipodCtrl.index;
          const isAct = isCurr && ipodCtrl.playing;
          return `
            <button type="button" class="ipod-pop-row ${isCurr ? 'active' : ''} ${isAct ? 'playing' : ''}" data-ipod-idx="${i}">
              <span class="ipod-row-num">${isAct ? '▶' : String(i + 1).padStart(2, '0')}</span>
              <span class="ipod-row-text">
                <span class="ipod-row-title">${tr.title}</span>
                <span class="ipod-row-artist">${tr.artist}</span>
              </span>
              <span class="ipod-row-dur">${tr.duration}</span>
            </button>`;
        }).join('');
        listEl.querySelectorAll('[data-ipod-idx]').forEach(rowBtn => {
          rowBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            ipodCtrl.menuMode = false;
            ipodCtrl.toggle(Number(rowBtn.getAttribute('data-ipod-idx')));
          });
        });
      }
    };

    const openCard = (btn) => {
      const id = btn.getAttribute('data-wall-id');
      const idx = siteData.wallOfFame.findIndex(w => w.id === id);
      const item = siteData.wallOfFame[idx];
      if (!item) return;

      cards.forEach(el => el.classList.remove('active'));
      btn.classList.add('active');
      activeCardBtn = btn;

      const oldList = popover.querySelector('.ipod-pop-list');
      if (oldList && !item.ipod) oldList.remove();
      popover.classList.toggle('wall-popover--ipod', Boolean(item.ipod));
      popThumb.classList.remove('wall-popover-thumb--ipod', 'wall-popover-thumb--cutout');

      const numStr = `${String(idx + 1).padStart(2, '0')}/${String(siteData.wallOfFame.length).padStart(2, '0')}`;
      popLabel.textContent = `${numStr} · ${item.label}`;
      popTitle.textContent = item.title;
      popNote.textContent = item.note;
      if (popLink) {
        if (item.link) {
          const isExternal = /^https?:\/\//i.test(item.link);
          popLink.href = item.link;
          popLink.textContent = item.linkLabel || 'open link ↗';
          if (isExternal) {
            popLink.target = '_blank';
            popLink.rel = 'noopener noreferrer';
          } else {
            popLink.removeAttribute('target');
            popLink.removeAttribute('rel');
          }
          popLink.hidden = false;
        } else {
          popLink.hidden = true;
          popLink.removeAttribute('href');
          popLink.removeAttribute('target');
        }
      }

      if (item.ipod) {
        ipodCtrl.onSync = renderIpodPopover;
        renderIpodPopover();
      } else {
        ipodCtrl.onSync = null;
        if (item.gif || item.image) {
          const classes = [];
          if (!item.gif && item.mono) classes.push('wall-mono');
          if (!item.gif && item.cutout) classes.push('wall-cutout-thumb');
          const clsAttr = classes.length ? ` class="${classes.join(' ')}"` : '';
          const posStyle = !item.gif && item.pos ? ` style="object-position: ${item.pos};"` : '';
          popThumb.classList.toggle('wall-popover-thumb--cutout', Boolean(!item.gif && item.cutout));
          popThumb.innerHTML = `<img${clsAttr}${posStyle} src="${safeSrc(item.gif || item.image)}" alt="${escapeHtml(item.title)}" />`;
        } else {
          popThumb.innerHTML = `<div class="wall-glyph">${escapeHtml(item.glyph)}</div>`;
        }
      }

      popover.classList.add('open');
      if (window.innerWidth <= 720) {
        popover.scrollTop = 0;
        ensureWallBackdrop().classList.add('open');
      }
      positionPopover(btn);
      requestAnimationFrame(() => positionPopover(btn));
    };

    cards.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const alreadyOpen = btn === activeCardBtn && popover.classList.contains('open');
        if (alreadyOpen) {
          closePopover();
        } else {
          openCard(btn);
        }
      });
    });

    popover.querySelectorAll('[data-wall-step]').forEach(stepBtn => {
      stepBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!activeCardBtn || !cards.length) return;
        const delta = Number(stepBtn.getAttribute('data-wall-step'));
        const currIdx = cards.indexOf(activeCardBtn);
        const nextIdx = (currIdx + delta + cards.length) % cards.length;
        openCard(cards[nextIdx]);
      });
    });

    if (popClose) {
      popClose.onclick = (e) => {
        e.stopPropagation();
        closePopover();
      };
    }

    document.addEventListener('click', (e) => {
      if (!popover.classList.contains('open')) return;
      if (!popover.contains(e.target) && !wallGrid.contains(e.target)) {
        closePopover();
      }
    }, { signal });

    document.addEventListener('keydown', (e) => {
      if (!popover.classList.contains('open')) return;
      if (e.key === 'Escape') {
        closePopover();
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const cmdk = document.getElementById('cmdkOverlay');
        if (cmdk && cmdk.classList.contains('open')) return;
        const delta = e.key === 'ArrowRight' ? 1 : -1;
        const currIdx = cards.indexOf(activeCardBtn);
        if (currIdx >= 0) {
          const nextIdx = (currIdx + delta + cards.length) % cards.length;
          openCard(cards[nextIdx]);
        }
      }
    }, { signal });

    window.addEventListener('resize', () => {
      if (activeCardBtn && popover.classList.contains('open')) {
        positionPopover(activeCardBtn);
      }
    }, { signal });
  }

  // 2. Render Experience Rows
  const expList = document.getElementById('experience-container');
  if (expList && siteData.experience) {
    expList.innerHTML = siteData.experience.map((item, idx) => {
      const num = String(idx + 1).padStart(2, '0');
      const hasBullets = Array.isArray(item.bullets) && item.bullets.length > 0;
      const bulletsHtml = hasBullets
        ? `<div class="exp-details-wrap">
            <button type="button" class="exp-details-btn" aria-expanded="false">+ highlights (${item.bullets.length})</button>
            <ul class="exp-bullets">${item.bullets.map(b => `<li>${b}</li>`).join('')}</ul>
          </div>`
        : '';
      return `
        <article class="exp-row">
          <div>
            <h2 class="exp-role">${item.role}</h2>
            <span class="exp-org">(${item.org})</span>
          </div>
          <div>
            <p class="exp-summary">${item.summary}</p>
            ${bulletsHtml}
          </div>
          <div class="mono-index exp-index">(${num})</div>
        </article>`;
    }).join('');

    expList.querySelectorAll('.exp-details-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const list = btn.nextElementSibling;
        if (!list) return;
        const open = list.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(open));
        const count = list.children.length;
        btn.textContent = open ? '− hide highlights' : `+ highlights (${count})`;
      });
    });
  }

  // 3. Render Projects Grid (Simple Folder Cards + Micro-Grid Hover)
  const projectsList = document.getElementById('projects-container');
  if (projectsList && siteData.projects) {
    projectsList.innerHTML = siteData.projects.map((p, idx) => {
      const num = String(idx + 1).padStart(2, '0');
      return `
        <article class="project-card">
          <svg class="folder-icon" viewBox="0 0 80 62" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M4 10C4 6.68629 6.68629 4 10 4H26.5C28.4 4 30.2 4.9 31.3 6.4L34.5 10.8H70C73.3137 10.8 76 13.4863 76 16.8V52C76 55.3137 73.3137 58 70 58H10C6.68629 58 4 55.3137 4 52V10Z" fill="var(--folder-back)"/>
            <rect x="4" y="16" width="72" height="42" rx="6" fill="var(--folder-front)"/>
            <line x1="4" y1="16.5" x2="76" y2="16.5" stroke="rgba(255,255,255,0.22)" stroke-width="1"/>
          </svg>
          <div class="project-card-head">
            <a href="${p.link}" target="_blank" rel="noopener noreferrer" class="project-card-link">${p.title}↗</a>
            <span class="mono-index">(${num})</span>
          </div>
          <div class="project-box">
            <div class="micro-label" style="margin-bottom: 12px;">${p.category}</div>
            <p class="project-box-desc">${p.description}</p>
          </div>
          <div class="project-card-badge">
            <span class="micro-label">${p.badge} · ${p.year}</span>
          </div>
        </article>`;
    }).join('');
  }

  // 4. Render Articles and Poetry (seed + cached synced first, then quiet refresh)
  renderWritingLists();
  refreshWritingData();

  // 5. Article reader (article.html?issue=<number> or ?slug=<id>)
  initArticleReader(pageSignal);

  // 6. Full-story toggle on Space page
  const storyBtn = document.getElementById('storyToggleBtn');
  const storyDrawer = document.getElementById('storyDrawer');
  if (storyBtn && storyDrawer) {
    storyBtn.onclick = () => {
      const open = storyDrawer.classList.toggle('open');
      storyBtn.textContent = open ? 'collapse full story ↑' : 'read the full 18 → now story ↓';
    };
  }

  // 7. Render 3D Bookshelf (/books - hft.md style)
  const stage = document.getElementById('qs-stage');
  const track = document.getElementById('qs-track');
  const tabsWrap = document.getElementById('qs-tabs');
  const mapWrap = document.getElementById('qs-map');
  const capCat = document.getElementById('qs-cap-cat');
  const capTitle = document.getElementById('qs-cap-title');
  const capHint = document.getElementById('qs-cap-hint');
  const prevBtn = document.getElementById('qs-prev');
  const nextBtn = document.getElementById('qs-next');
  const sheetBackdrop = document.getElementById('qs-sheet-backdrop');
  if (sheetBackdrop && sheetBackdrop.parentElement !== document.body) {
    document.body.appendChild(sheetBackdrop);
  }

  if (stage && track && siteData.books) {
    const categories = ['All', ...new Set(siteData.books.map(b => b.category))];
    let activeCat = 'All';
    let filtered = [...siteData.books];
    let activeIndex = 0;
    let justSwiped = false;
    const { signal } = window._booksAbort;

    function openSheet(book) {
      if (!sheetBackdrop) return;
      const sheetCat = document.getElementById('qs-sheet-cat');
      const sheetTitle = document.getElementById('qs-sheet-title');
      const sheetAuthor = document.getElementById('qs-sheet-author');
      const sheetNote = document.getElementById('qs-sheet-note');
      const sheetMeta = document.getElementById('qs-sheet-meta');
      const sheetCover = document.getElementById('qs-sheet-cover');

      sheetBackdrop.style.setProperty('--book-bg', book.bg);
      sheetBackdrop.style.setProperty('--book-band', book.band);

      if (sheetCat) sheetCat.textContent = `(${book.category.toUpperCase()})`;
      if (sheetTitle) sheetTitle.textContent = book.title;
      if (sheetAuthor) sheetAuthor.textContent = `by ${book.author}`;
      if (sheetNote) sheetNote.textContent = book.note;
      if (sheetMeta) {
        sheetMeta.innerHTML = `
          <div><span>Category</span>${book.category}</div>
          <div><span>Year</span>${book.year || '-'}</div>
        `;
      }
      if (sheetCover) {
        sheetCover.style.setProperty('--book-bg', book.bg);
        sheetCover.style.setProperty('--book-fg', book.fg);
        sheetCover.style.setProperty('--book-band', book.band);
        sheetCover.innerHTML = book.cover
          ? `<img class="qs-cover-img${book.coverMono ? ' qs-cover-mono' : ''}" src="${book.cover}" alt="${book.title}" />`
          : `<div class="qs-plain">
              <span class="qs-pk">${book.category}</span>
              <div class="qs-pt">${book.title}</div>
              <div class="qs-pa">${book.author}</div>
            </div>`;
      }
      sheetBackdrop.classList.add('open');
      if (window.syncScrollLock) window.syncScrollLock();
    }

    function closeSheet() {
      if (sheetBackdrop) sheetBackdrop.classList.remove('open');
      if (window.syncScrollLock) window.syncScrollLock();
    }

    function layoutBooks() {
      const width = window.innerWidth;
      const mobile = width <= 720;
      const compact = width <= 420;
      const centerGap = compact ? 112 : mobile ? 106 : 140;
      const stepGap = compact ? 42 : mobile ? 40 : 50;
      const cards = track.querySelectorAll('.book3d');

      cards.forEach((el, i) => {
        const offset = i - activeIndex;
        const abs = Math.abs(offset);
        el.classList.toggle('is-open', offset === 0);

        if (offset === 0) {
          el.style.transform = 'translateX(0px) translateZ(72px) rotateY(-80deg)';
          el.style.opacity = '1';
          el.style.zIndex = '40';
          el.style.pointerEvents = 'auto';
        } else {
          const sign = offset < 0 ? -1 : 1;
          const x = sign * (centerGap + (abs - 1) * stepGap);
          const z = -abs * 14;
          const ry = sign < 0 ? 14 : -14;
          el.style.transform = `translateX(${x}px) translateZ(${z}px) rotateY(${ry}deg)`;
          el.style.opacity = abs > 7 ? '0' : '1';
          el.style.zIndex = String(30 - abs);
          el.style.pointerEvents = abs > 7 ? 'none' : 'auto';
        }
      });

      const current = filtered[activeIndex];
      if (current) {
        if (capCat) capCat.textContent = `${current.category.toUpperCase()} · ${String(activeIndex + 1).padStart(2, '0')} / ${String(filtered.length).padStart(2, '0')}`;
        if (capTitle) capTitle.textContent = current.title;
        if (capHint) capHint.textContent = `${current.author} - click front cover to read notes`;
      }

      if (mapWrap) {
        mapWrap.querySelectorAll('.qs-pill').forEach((pill) => {
          pill.classList.toggle('active', current && pill.dataset.title === current.title);
        });
      }
    }

    function buildTrack() {
      filtered = activeCat === 'All'
        ? [...siteData.books]
        : siteData.books.filter(b => b.category === activeCat);
      activeIndex = Math.min(activeIndex, Math.max(0, filtered.length - 1));

      track.innerHTML = filtered.map((b, i) => {
        const num = String(i + 1).padStart(2, '0');
        const coverInner = b.cover
          ? `<img class="qs-cover-img${b.coverMono ? ' qs-cover-mono' : ''}" src="${b.cover}" alt="${b.title}" loading="lazy" />`
          : `<div class="qs-plain">
              <span class="qs-pk">${b.category}</span>
              <div class="qs-pt">${b.title}</div>
              <div class="qs-pa">${b.author}</div>
            </div>`;
        return `
          <div class="book3d" data-idx="${i}" style="--book-bg:${b.bg}; --book-fg:${b.fg}; --book-band:${b.band}; --hh:${b.hh || 0.92};" tabindex="0" role="button" aria-label="${b.title} by ${b.author}">
            <div class="qs-face qs-sp">
              <i class="qs-band">${num}</i>
              <span class="qs-st">${b.title}</span>
              <span class="qs-au">${b.shortAuthor || b.author}</span>
            </div>
            <div class="qs-face qs-front">${coverInner}</div>
            <div class="qs-face qs-back"></div>
            <div class="qs-face qs-pages"></div>
            <div class="qs-face qs-top"></div>
          </div>`;
      }).join('');

      track.querySelectorAll('.book3d').forEach((el) => {
        const activate = () => {
          if (justSwiped) return;
          const idx = Number(el.dataset.idx);
          if (idx === activeIndex) {
            openSheet(filtered[idx]);
          } else {
            activeIndex = idx;
            layoutBooks();
          }
        };
        el.addEventListener('click', activate);
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            activate();
          }
        });
      });

      if (capTitle) {
        capTitle.style.cursor = 'pointer';
        capTitle.onclick = () => {
          if (filtered[activeIndex]) openSheet(filtered[activeIndex]);
        };
      }

      layoutBooks();
    }

    function step(delta) {
      if (!filtered.length) return;
      activeIndex = (activeIndex + delta + filtered.length) % filtered.length;
      layoutBooks();
    }

    if (tabsWrap) {
      tabsWrap.innerHTML = categories.map(cat =>
        `<button type="button" class="qs-tab ${cat === activeCat ? 'active' : ''}" data-cat="${cat}">${cat}</button>`
      ).join('');

      tabsWrap.querySelectorAll('.qs-tab').forEach(btn => {
        btn.addEventListener('click', () => {
          activeCat = btn.dataset.cat;
          activeIndex = 0;
          tabsWrap.querySelectorAll('.qs-tab').forEach(t => t.classList.remove('active'));
          btn.classList.add('active');
          buildTrack();
        });
      });
    }

    if (mapWrap) {
      const grouped = categories.filter(c => c !== 'All').map((cat, idx) => {
        const items = siteData.books.filter(b => b.category === cat);
        const num = String(idx + 1).padStart(2, '0');
        return `
          <div class="qs-map-row">
            <span class="mono-index">${num}</span>
            <div class="qs-map-cat">${cat}</div>
            <div class="qs-pills">
              ${items.map(b => `<button type="button" class="qs-pill" data-title="${b.title}" data-author="${b.author}" data-cat="${b.category}">${b.title}</button>`).join('')}
            </div>
          </div>`;
      }).join('');

      mapWrap.innerHTML = `
        <div class="qs-map-head">
          <h2 class="section-heading" style="font-size: clamp(1.9rem, 3.6vw, 2.8rem); margin-bottom: 0;">reading <em>map</em></h2>
          <div class="qs-map-tools">
            <label class="qs-search">
              <span class="qs-search-icon" aria-hidden="true">⌕</span>
              <input type="search" id="qs-search" class="qs-search-input" placeholder="filter title or author" aria-label="Filter books by title or author" autocomplete="off" />
            </label>
            <span class="mono-index qs-map-count">${siteData.books.length} books</span>
          </div>
        </div>
        ${grouped}
      `;

      const searchInput = document.getElementById('qs-search');
      if (searchInput) {
        searchInput.addEventListener('input', () => {
          const q = searchInput.value.trim().toLowerCase();
          let visibleCount = 0;
          mapWrap.querySelectorAll('.qs-map-row').forEach(row => {
            let rowVisible = 0;
            row.querySelectorAll('.qs-pill').forEach(pill => {
              const title = (pill.dataset.title || '').toLowerCase();
              const author = (pill.dataset.author || '').toLowerCase();
              const match = !q || title.includes(q) || author.includes(q);
              pill.style.display = match ? '' : 'none';
              if (match) rowVisible += 1;
            });
            row.style.display = rowVisible ? '' : 'none';
            visibleCount += rowVisible;
          });
          const countEl = mapWrap.querySelector('.qs-map-count');
          if (countEl) {
            countEl.textContent = q
              ? `${visibleCount} / ${siteData.books.length} books`
              : `${siteData.books.length} books`;
          }
        });
      }

      mapWrap.querySelectorAll('.qs-pill').forEach(pill => {
        pill.addEventListener('click', () => {
          const targetTitle = pill.dataset.title;
          let targetIdx = filtered.findIndex(b => b.title === targetTitle);
          if (targetIdx === -1) {
            activeCat = 'All';
            if (tabsWrap) {
              tabsWrap.querySelectorAll('.qs-tab').forEach(t => t.classList.toggle('active', t.dataset.cat === 'All'));
            }
            buildTrack();
            targetIdx = filtered.findIndex(b => b.title === targetTitle);
          }
          if (targetIdx !== -1) {
            activeIndex = targetIdx;
            layoutBooks();
            stage.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        });
      });
    }

    if (prevBtn) prevBtn.onclick = () => step(-1);
    if (nextBtn) nextBtn.onclick = () => step(1);

    // Swipe / drag support on stage
    let startX = null;
    let swipeResetTimer = null;
    stage.addEventListener('pointerdown', (e) => { startX = e.clientX; }, { signal });
    stage.addEventListener('pointerup', (e) => {
      if (startX === null) return;
      const dx = e.clientX - startX;
      startX = null;
      if (Math.abs(dx) > 36) {
        justSwiped = true;
        step(dx < 0 ? 1 : -1);
        if (swipeResetTimer) clearTimeout(swipeResetTimer);
        swipeResetTimer = setTimeout(() => { justSwiped = false; }, 240);
      }
    }, { signal });
    stage.addEventListener('pointercancel', () => { startX = null; }, { signal });

    // Horizontal wheel / trackpad support, throttled to one step per 180ms
    let lastWheelStep = 0;
    stage.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 16) return;
      const now = Date.now();
      if (now - lastWheelStep < 180) return;
      lastWheelStep = now;
      step(e.deltaX > 0 ? 1 : -1);
    }, { signal, passive: true });

    // Keyboard arrow support when on Books page
    const onBookKeys = (e) => {
      if (!document.body.contains(stage)) {
        window.removeEventListener('keydown', onBookKeys);
        return;
      }
      const cmdkOpen = document.getElementById('cmdkBackdrop')?.classList.contains('open');
      if (cmdkOpen) return;
      const target = e.target;
      const tag = (target && target.tagName) || '';
      const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (target && target.isContentEditable);
      if (typing && e.key !== 'Escape') return;
      if (e.key === 'Escape') closeSheet();
      else if (!sheetBackdrop?.classList.contains('open')) {
        if (e.key === 'ArrowLeft') step(-1);
        else if (e.key === 'ArrowRight') step(1);
      }
    };
    window.addEventListener('keydown', onBookKeys, { signal });
    window.addEventListener('resize', layoutBooks, { signal });

    if (sheetBackdrop) {
      const closeBtn = document.getElementById('qs-sheet-close');
      if (closeBtn) closeBtn.onclick = closeSheet;
      sheetBackdrop.onclick = (e) => {
        if (e.target === sheetBackdrop) closeSheet();
      };
    }

    buildTrack();
  }

  // ── 9 & 10. Shared Darkroom Proof-Sheet Gallery (/drinks & /taste) ──
  window._refreshDrinksGallery = null;
  window._refreshTasteGallery = null;

  function mountMediaGallery(cfg) {
    const grid = document.getElementById(cfg.gridId);
    const tabsWrap = document.getElementById(cfg.tabsId);
    const countEl = document.getElementById(cfg.countId);
    const lightbox = document.getElementById(cfg.lightboxId);

    document.querySelectorAll(`#${cfg.lightboxId}`).forEach((node) => {
      if (node !== lightbox) node.remove();
    });
    if (lightbox && lightbox.parentElement !== document.body) {
      document.body.appendChild(lightbox);
    }

    if (!grid) return null;

    let activeCat = 'All';
    let allItems = [];
    let filtered = [];
    let lightboxIdx = -1;

    const lbImg = document.getElementById(cfg.lbImgId);
    const lbIndex = document.getElementById(cfg.lbIndexId);
    const lbTitle = document.getElementById(cfg.lbTitleId);
    const lbMetaA = document.getElementById(cfg.lbMetaAId);
    const lbMetaB = document.getElementById(cfg.lbMetaBId);
    const lbNote = document.getElementById(cfg.lbNoteId);
    const lbStamp = document.getElementById(cfg.lbStampId);
    const lbCounter = document.getElementById(cfg.lbCounterId);
    const lbClose = document.getElementById(cfg.lbCloseId);
    const lbPrev = document.getElementById(cfg.lbPrevId);
    const lbNext = document.getElementById(cfg.lbNextId);

    const buildItems = () => {
      const merged = cfg.getItems().map((item, idx) => ({
        ...item,
        index: String(idx + 1).padStart(2, '0')
      }));
      allItems = merged;
    };

    const closeLightbox = () => {
      if (!lightbox) return;
      lightbox.classList.remove('open');
      lightboxIdx = -1;
      if (window.syncScrollLock) window.syncScrollLock();
    };

    const renderLightboxItem = (idx) => {
      if (!lightbox || !filtered.length) return;
      const safeIdx = ((idx % filtered.length) + filtered.length) % filtered.length;
      lightboxIdx = safeIdx;
      const item = filtered[safeIdx];
      if (lbImg) {
        lbImg.src = safeSrc(item.image);
        lbImg.alt = item.title || '';
      }
      if (lbIndex) lbIndex.textContent = `${item.index} / ${String(allItems.length).padStart(2, '0')} · ${String(item.category || '').toUpperCase()}`;
      if (lbTitle) lbTitle.textContent = item.title || '';
      if (lbMetaA) lbMetaA.textContent = cfg.getMetaA(item);
      if (lbMetaB) lbMetaB.textContent = cfg.getMetaB(item);
      if (lbNote) lbNote.textContent = item.note || '';
      if (lbStamp) lbStamp.textContent = cfg.getStamp(item);
      if (lbCounter) {
        lbCounter.textContent = `${String(safeIdx + 1).padStart(2, '0')} / ${String(filtered.length).padStart(2, '0')}`;
        lbCounter.classList.remove('is-tick');
        void lbCounter.offsetWidth;
        lbCounter.classList.add('is-tick');
      }
      lightbox.classList.add('open');
      if (window.syncScrollLock) window.syncScrollLock();
    };

    const renderGrid = () => {
      buildItems();
      filtered = activeCat === 'All'
        ? allItems.slice()
        : allItems.filter((item) => item.category === activeCat);

      if (countEl) {
        countEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'frame' : 'frames'}`;
      }

      if (!filtered.length) {
        grid.innerHTML = `<div class="taste-empty-card">${cfg.emptyMessage(activeCat)}</div>`;
      } else {
        grid.innerHTML = filtered.map((d, i) => `
          <button type="button" class="drink-card" data-gallery-idx="${i}" data-cursor="${cfg.cursorTag}" aria-label="Inspect ${escapeHtml(d.title)}">
            <div class="drink-frame">
              <img src="${escapeHtml(safeSrc(d.image))}" alt="${escapeHtml(d.title)}" loading="lazy" />
              <span class="drink-frame-badge">${escapeHtml(d.index)}</span>
            </div>
            <div class="drink-caption">
              <div class="drink-caption-top">
                <span class="drink-cat">${escapeHtml(String(d.category || '').toLowerCase())}</span>
                <span class="drink-venue">${escapeHtml(cfg.getCardMetaTop(d))}</span>
              </div>
              <h2 class="drink-title">${escapeHtml(d.title)}</h2>
              <p class="drink-spec">${escapeHtml(cfg.getCardSpec(d))}</p>
            </div>
          </button>
        `).join('');

        grid.querySelectorAll('.drink-card').forEach((card) => {
          card.addEventListener('click', () => {
            renderLightboxItem(Number(card.getAttribute('data-gallery-idx')));
          });
        });
      }

      if (tabsWrap) {
        tabsWrap.innerHTML = cfg.categories.map((cat) => {
          const count = cat === 'All'
            ? allItems.length
            : allItems.filter((item) => item.category === cat).length;
          return `<button type="button" class="qs-tab ${cat === activeCat ? 'active' : ''}" data-gallery-cat="${cat}" role="tab" aria-selected="${cat === activeCat}">${cat} <span class="drink-tab-count">${count}</span></button>`;
        }).join('');

        tabsWrap.querySelectorAll('.qs-tab').forEach((tab) => {
          tab.addEventListener('click', () => {
            activeCat = tab.getAttribute('data-gallery-cat');
            renderGrid();
          });
        });
      }
    };

    if (lbClose) lbClose.onclick = closeLightbox;
    if (lbPrev) lbPrev.onclick = () => lightboxIdx !== -1 && renderLightboxItem(lightboxIdx - 1);
    if (lbNext) lbNext.onclick = () => lightboxIdx !== -1 && renderLightboxItem(lightboxIdx + 1);
    if (lightbox) {
      lightbox.onclick = (e) => {
        if (e.target === lightbox) closeLightbox();
      };
    }

    const onKeys = (e) => {
      if (!document.body.contains(grid)) {
        window.removeEventListener('keydown', onKeys);
        return;
      }
      if (!lightbox || !lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') renderLightboxItem(lightboxIdx - 1);
      else if (e.key === 'ArrowRight') renderLightboxItem(lightboxIdx + 1);
    };
    window.addEventListener('keydown', onKeys, { signal: pageSignal });

    renderGrid();
    return renderGrid;
  }

  window._refreshDrinksGallery = mountMediaGallery({
    gridId: 'drinks-grid',
    tabsId: 'drinks-tabs',
    countId: 'drinks-count',
    lightboxId: 'drinks-lightbox',
    lbImgId: 'drinks-lb-img',
    lbIndexId: 'drinks-lb-index',
    lbTitleId: 'drinks-lb-title',
    lbMetaAId: 'drinks-lb-venue',
    lbMetaBId: 'drinks-lb-spec',
    lbNoteId: 'drinks-lb-note',
    lbStampId: 'drinks-lb-stamp',
    lbCounterId: 'drinks-lb-counter',
    lbCloseId: 'drinks-lb-close',
    lbPrevId: 'drinks-lb-prev',
    lbNextId: 'drinks-lb-next',
    cursorTag: 'pour',
    categories: ['All', 'Glassware', 'Backbar', 'Nightshift'],
    getItems: () => [...(getSyncedIssueLists().drinks || []), ...(siteData.drinks || [])],
    getMetaA: (d) => d.venue || '-',
    getMetaB: (d) => d.spec || '-',
    getCardMetaTop: (d) => d.venue || '',
    getCardSpec: (d) => d.spec || '',
    getStamp: (d) => {
      const hay = `${d.venue || ''} ${d.spec || ''}`.toLowerCase();
      if (/closing log|after hours|house party|sunset shift|after dusk|nightshift/.test(hay)) return 'SHIFT LOG';
      if (/coupe|martini|glass|crystal|stem|collins|olive|rocks/.test(hay)) return 'GLASS';
      return 'VESSEL';
    },
    emptyMessage: () => 'no frames in this filter yet.'
  });

  window._refreshTasteGallery = mountMediaGallery({
    gridId: 'taste-grid',
    tabsId: 'taste-tabs',
    countId: 'taste-count',
    lightboxId: 'taste-lightbox',
    lbImgId: 'taste-lb-img',
    lbIndexId: 'taste-lb-index',
    lbTitleId: 'taste-lb-title',
    lbMetaAId: 'taste-lb-medium',
    lbMetaBId: 'taste-lb-date',
    lbNoteId: 'taste-lb-note',
    lbStampId: 'taste-lb-stamp',
    lbCounterId: 'taste-lb-counter',
    lbCloseId: 'taste-lb-close',
    lbPrevId: 'taste-lb-prev',
    lbNextId: 'taste-lb-next',
    cursorTag: 'inspect',
    categories: ['All', 'Drawings', 'Visual Taste'],
    getItems: () => [...(getSyncedIssueLists().taste || []), ...(siteData.taste || [])],
    getMetaA: (d) => d.medium || '-',
    getMetaB: (d) => d.date || '-',
    getCardMetaTop: (d) => d.date || '',
    getCardSpec: (d) => d.medium || '',
    getStamp: (d) => (d.category === 'Drawings' ? 'ORIGINAL SKETCH' : 'STUDY'),
    emptyMessage: (cat) => cat === 'Drawings'
      ? 'no drawings uploaded yet - open a GitHub Issue on Himanshucosmos/portfolio labeled <code>drawing</code> with a photo from your phone to publish straight here.'
      : 'no frames in this collection yet.'
  });
};

document.addEventListener('DOMContentLoaded', window.initPageData);
