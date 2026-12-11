/* =========================================================
   ALL PORTFOLIO DATA LIVES HERE.
   Add a new game: copy one object in PROJECTS, change the fields,
   put main.png (+ demo.mp4, gallery images) in multimedia/<id>/.
   date: "YYYY-MM" (start month) decides the place on the timeline.
   confidential: true -> company project, shown without images/video.
   ========================================================= */

const PROFILE = {
  name: "Đồng Mạnh Cường",
  role: "Game Developer",
  engines: "Unity · C#",
  tagline:
    "I make games with Unity and C#, from core gameplay to game feel.",
  about: [
    "Game developer with 1+ year of hands-on experience in Unity and C#, including ~7 months of professional experience.",
    "I enjoy the whole loop of making a game: prototyping the core mechanic and tuning how it feels.",
  ],
  focus: ["Unity", "C#", "Gameplay"],
  photo: "multimedia/avatar.jpg", // Freepik illustration, credited in footer
  links: {
    email: "nq2019.dongmanhcuong020304@gmail.com",
    github: "https://github.com/giomuatunhien",
    linkedin: "https://linkedin.com/in/cuong23204",
    phone: "", // optional, hidden when empty
    cv: "", // e.g. "cv.pdf"
  },
  experience: [
    {
      role: "Game Developer",
      company: "MGIF",
      period: "May 2026 – Present",
      points: [
        "Developed 4 mobile games: 3 in Unity (2D casual / puzzle) and 1 in Godot 4 .NET (3D parkour).",
        "Main developer on every project, from setup and core gameplay to UI and level production.",
        "Built in-editor level design and level generation tools to speed up content production.",
        "Worked with artists and the tech lead through Git/GitLab; optimized builds for low-end Android devices.",
      ],
    },
  ],
  education: {
    school: "Ho Chi Minh City University of Technology (HCMUT)",
    sub: "VNU-HCM · Bachelor's Degree · Classification: Very Good",
    period: "2022 – 2026",
  },
  skills: {
    "Unity": ["Unity", "Addressables", "UniTask", "VContainer", "DOTween", "URP", "Spine"],
    Multiplayer: ["Photon Fusion", "Photon PUN", "State Synchronization"],
    Languages: ["C#", "C/C++", "Python"],
    "Other Engines": ["Godot 4 .NET", "SDL2", "cocos2d", "PyGame"],
    Tools: ["Git", "GitHub", "GitLab"],
  },
};

const PROJECTS = [
  {
    id: "keyboardescape",
    date: "2026-10",
    title: "Keyboard Runner: Speed Obby 3D",

    category: "MGIF",
    engine: "Godot",
    genre: "3D Parkour",
    platform: "Android",
    role: "Solo Developer",
    period: "Oct – Nov 2026 · 2 weeks",
    summary:
      "A 3D mobile parkour runner across giant mechanical keyboards: every key the character steps on presses down and clicks.",
    highlights: [
      "Built the whole game solo in Godot 4 (C#).",
      "Key-press keyboard tracks, joystick movement and AI bot runners.",
      "3 game modes plus skin shop, rebirth and daily rewards.",
      "Optimized for low-end Android at a stable 60 FPS.",
    ],
    tech: ["Godot 4", "C#", "Blender"],
    links: {},
    confidential: true,
    gallery: [],
  },
  {
    id: "perfectmakeover",
    date: "2026-07",
    title: "Glow Makeover: Cleaning ASMR",

    category: "MGIF",
    engine: "Unity",
    genre: "Casual ASMR",
    platform: "Android",
    role: "Main Developer",
    period: "Jul – Aug 2026 · ~4 weeks",
    summary: "A satisfying cleaning ASMR game: scrub, peel, spray and tidy up each scene with a set of tools.",
    highlights: [
      "Built the game from scratch to 30 polished levels.",
      "Cleaning mechanics: brush, peel, spray, drag-trash and place-item.",
      "In-editor level authoring tools and per-step camera control.",
      "Clean architecture with VContainer DI and Addressables.",
    ],
    tech: ["Unity", "C#", "VContainer", "Addressables", "Spine"],
    links: {},
    confidential: true,
    gallery: [],
  },
  {
    id: "mahjongslide",
    date: "2026-06",
    title: "Match Mahjong: Slide Puzzle",

    category: "MGIF",
    engine: "Unity",
    genre: "Puzzle",
    platform: "Android",
    role: "Solo Developer",
    period: "Jun – Jul 2026 · 2 weeks",
    summary: "A mahjong puzzle where players slide rows of tiles to line up and clear matching pairs.",
    highlights: [
      "Developed the game solo, from the first commit to the final build.",
      "Slide-and-match gameplay with hints, combos and reshuffle.",
      "Board generator per difficulty that guarantees solvable boards.",
      "Tutorial, statistics, themes and VFX polish.",
    ],
    tech: ["Unity", "C#", "UniTask", "DOTween"],
    links: {},
    confidential: true,
    gallery: [],
  },
  {
    id: "foodiesizzle",
    date: "2026-05",
    title: "Food Sizzle: Grill Match Game",

    category: "MGIF",
    engine: "Unity",
    genre: "Match & Sort",
    platform: "Android",
    role: "Main Developer",
    period: "May – Jun 2026 · 1 month",
    summary: "A casual match-and-sort game: arrange skewers on the grill to complete customer orders before time runs out.",
    highlights: [
      "Core gameplay: grills, skewers, conveyor, orders and timer.",
      "Boosters with Spine introduction animations.",
      "Level editor with auto board generation; designed 50 levels.",
      "Game UI and popups adapted to many screen sizes.",
    ],
    tech: ["Unity", "C#", "Spine", "Addressables"],
    links: {},
    confidential: true,
    gallery: [],
  },
  {
    id: "datn",
    date: "2025-09",
    title: "Online PvP Tower Defense (Graduation Thesis)",
    category: "Academic",
    engine: "Unity",
    genre: "PvP Tower Defense",
    platform: "PC",
    role: "Gameplay & Network · Team of 3",
    period: "Sep 2025 – May 2026",
    status: "Completed",
    summary:
      "Graduation thesis at school: an online 1v1 tower defense inspired by Plants vs. Zombies, where one player defends with plants and the other attacks with zombies. Also includes a PvE mode against an AI opponent.",
    highlights: [
      "Gameplay: grid, plant / zombie combat, zombie merging, buffs and weather.",
      "Networking: online PvP with Photon Fusion (migrated from PUN), syncing units, combat and match state between players.",
    ],
    tech: ["Unity", "C#", "Photon Fusion"],
    links: {},
    note: "Non-commercial university project, made only for coursework. Plants vs. Zombies characters and art belong to PopCap Games / Electronic Arts.",
    video: "demo.mp4",
    gallery: [],
  },
  {
    id: "pd",
    date: "2026-03",
    title: "Pixel Destruction",

    category: "Personal",
    engine: "Unity",
    genre: "Casual",
    platform: "PC",
    role: "Personal Project",
    period: "Mar – Apr 2026",
    status: "Demo",
    summary: "A casual time-killer game, and my first complete game made in Unity.",
    highlights: [],
    tech: ["Unity", "C#"],
    links: {
      source: "https://github.com/giomuatunhien/2026-PixelDestruction",
      demo: "https://drive.google.com/file/d/1qKmIa4OrvaKxaFc5B9DjxZPVHi3flXQo/view?usp=sharing",
    },
    video: "pd.mp4",
    gallery: [],
  },
];
