import type { Project } from "@/types";

export const projects: Project[] = [
    {
        id: "spotify-medallion",
        title: "Spotify Medallion Pipeline",
        tagline: "Lakehouse pipeline behind a Spotify Wrapped-style dashboard",
        description:
            "A team-of-two data engineering project that moves music-listening data through Landing, Bronze, Silver and Gold layers on Databricks and Delta Lake, ending in Power BI. It runs on synthetic listeners, pseudonymized real exports and live API pulls.",
        stack: ["Python", "PySpark", "Databricks", "Delta Lake", "Power BI"],
        highlights: [
            "565k+ rows in the listening fact table, modeled as a star schema",
            "Idempotent runs: unchanged files are skipped by SHA-256 hash",
            "Bad records are quarantined, with an audit log for every pipeline run",
        ],
        repoUrl: "https://github.com/azan-wasty/spotify-medallion-pipeline",
        featured: true,
        image: "/projects/spotify.png",
    },
    {
        id: "sentence-roles",
        title: "Medical Sentence-Role Classifier",
        tagline: "Biomedical transformers vs. classical ML on PubMed 20k RCT",
        description:
            "A team research project that labels each sentence of a clinical trial abstract as background, objective, methods, results or conclusions, and compares TF-IDF models with fine-tuned biomedical transformers.",
        stack: ["Python", "PyTorch", "Hugging Face", "scikit-learn", "XGBoost"],
        highlights: [
            "PubMedBERT with position conditioning: 91.4% test accuracy, 0.87 macro F1",
            "Adding sentence position lifted logistic regression from 0.76 to 0.83 macro F1",
            "Includes error analysis and a bias and fairness audit",
        ],
        repoUrl: "https://github.com/azan-wasty/Sentence-Role-Classification-in-Medical-Abstracts-Bio_ClinicalBERT-vs.-Classical-ML",
        featured: true,
    },
    {
        id: "lyrify",
        title: "Lyrify",
        tagline: "Live word-by-word lyrics on your Windows desktop",
        description:
            "A free, open-source Windows app that shows synced lyrics behind your desktop icons for whatever is playing in Spotify, Apple Music, YouTube Music, Tidal or the browser.",
        stack: ["Python", "pywebview", "WinRT", "JavaScript"],
        highlights: [
            "Word-by-word timing, estimated where real timing is unavailable",
            "Five display modes and 17 lyric styles, plus custom themes",
            "Works offline for songs already played",
        ],
        repoUrl: "https://github.com/azan-wasty/Lyrify",
        liveUrl: "https://lyrify-nine.vercel.app",
        featured: true,
        image: "/projects/lyrify.png",
    },
   {
    id: "loghorizon",
    title: "LogHorizon",
    tagline: "Full-stack cross-media content discovery platform (Void Codex UI)",
    description:
        "A cross-media content management and discovery platform for Anime, Manga, Movies, and TV, built around a personalized recommendation engine and a premium dark-mode design system called the Void Codex. Automates metadata ingestion via AniList (anime/manga) and TMDB (movies/TV), layered with a full community system — events, friends, reviews, and an activity feed.",
    stack: ["React", "Vite", "Express", "Prisma", "PostgreSQL", "Supabase", "Three.js", "Tailwind CSS", "React Router", "TanStack Query"],
    highlights: [
        "Multi-signal recommendation engine: weighted Genre/Mood/Theme tag scoring, freshness and rating bonuses, category diversity, and library-aware boosting",
        "Automated AniList + TMDB metadata ingestion pipeline for Anime, Manga, Movies, and TV",
        "Community layer: friends, reviews, activity feed with reactions/comments, Discord-integrated event hosting with admin approval",
        "Per-title community curation: users submit Discord server and subreddit recommendations for each piece of content",
        "Parent/child content relationships for sequels, prequels, and adaptations",
        "Unified admin panel for role management (User/Admin) and content curation",
        "15 named achievements (First Blood, Otaku, Binge Watcher, Elite, etc.) with a retractable, responsive sidebar",
        "Three.js/WebGL/OGL animated backgrounds (Hyperspeed, GridScan, Radar)",
    ],
    repoUrl: "https://github.com/azan-wasty/LogHorizon",
    featured: true,
    image: "/projects/image.png",
},
    {
    id: "medbay",
    title: "MedBAY",
    tagline: "Verified B2B medical equipment marketplace on an Odoo 17 backend",
    description:
        "A B2B marketplace for sourcing medical equipment, pairing a custom Odoo 17 (Community Edition) addon — medical_marketplace — as the backend ERP with a Next.js 14 storefront, fully orchestrated via Docker Compose. Verified buyers browse a supplier catalog, submit RFQs, track orders end-to-end, leave reviews, and request returns, while admins verify organizations, quote RFQs, and manage carriers.",
    stack: ["Next.js 14", "TypeScript", "Odoo 17", "Python", "PostgreSQL", "Docker Compose", "Tailwind CSS", "Radix UI"],
    highlights: [
        "Custom Odoo addon (medical_marketplace) exposing catalog, RFQ, order, and returns logic via JSON endpoints",
        "Full RFQ flow: cart → submit → admin quotes → buyer approves → confirmed order",
        "Buyer-facing order stepper across 6 stages, with carrier assignment and shipment/invoice tracking",
        "Admin console spanning company verification, return approvals, and order/carrier management",
        "Enterprise-grade B2B storefront redesign — teal/azure/ink token system, animated EKG 'pulse line' motif, WCAG-conscious and motion-safe",
    ],
    repoUrl: "https://github.com/azan-wasty/MedBAY",
    featured: true,
    image: "/projects/medbay.png",
},
    {
        id: "nightcityco",
        title: "Cyberpunk themed Portfolio",
        tagline: "Cyberpunk Edgerunners-inspired personal portfolio",
        description:
            "A personal portfolio site built as an internship task, styled after Cyberpunk Edgerunners with a hazard-yellow/red/cyan palette over a void-black base. Data-driven content, a 3D rotating project carousel, and a canvas-based ambient background give it a distinct, game-like feel over a templated design.",
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
        highlights: [
            "RotatableWheel: a 3D cylinder carousel for Projects with CSS glitch-cut transitions",
            "CyberGrid: canvas-based ambient background with 140 floating, repositioning rectangles",
            "NeonButton with a clip-path slice glitch hover animation, supporting both Link and onClick modes",
            "Self-hosted Cyberpunk.ttf headings + Blender Pro body/display via next/font/local, fully data-driven from src/lib/data/",
        ],
        repoUrl: "https://github.com/azan-wasty/Cyberpunk-portofolio-web",
        featured: true,
        image: "/projects/cyberpunk-web.png",
    },
    {
        id: "fumble",
        title: "Fumble",
        tagline: "Full-stack sports league & tournament management platform",
        description:
            "A web platform for running sports leagues end-to-end: tournament scheduling and match organization, squad and player-transfer management, and real-time player statistics, with role-based access for Admins, Organizers, Captains, and Players.",
        stack: ["React", "Vite", "Node.js", "Express", "SQL Server", "JWT"],
        highlights: [
            "Role-based access control across Admin/Organizer/Captain/Player roles",
            "Full tournament lifecycle: scheduling, match organization, live score updates",
            "Real-time player stats (goals, assists, yellow/red cards, ratings) and an admin dashboard",
        ],
        repoUrl: "https://github.com/azan-wasty/Fumble",
        featured: false,
        image: "/projects/fumble.png",
    },
    {
        id: "parkinsons-ml",
        title: "Parkinson's Detection Pipeline",
        tagline: "Acoustic-feature ML pipeline for early screening",
        description:
            "An end-to-end pipeline (WAV recording → Praat/librosa acoustic feature extraction → ML prediction → Streamlit UI) trained on the UCI Parkinson's dataset, using voice biomarkers to screen for early indicators. Tuned for recall given the medical screening context.",
        stack: ["Python", "scikit-learn", "Streamlit", "librosa", "Praat"],
        highlights: [
            "Random Forest + Logistic Regression with GridSearchCV tuning (~91% ROC-AUC)",
            "22 acoustic biomarkers extracted automatically via Praat + librosa",
            "Streamlit app with voice-upload and manual-entry modes plus downloadable CSV reports",
        ],
        repoUrl: "https://github.com/azan-wasty/Parkinsons-Diagnosis-at-Initial-Stages-using-Vocal-Data",
        featured: true,
        image: "/projects/learning_curve_Logistic_Regression.png",

    },
    {
        id: "pacman-cpp",
        title: "Pac-Man",
        tagline: "C++ / SFML arcade clone with a real OOP architecture",
        description:
            "A from-scratch Pac-Man clone built to demonstrate solid object-oriented design: abstract base classes, runtime polymorphism, and a proper finite state machine, not just a rendering loop.",
        stack: ["C++", "SFML"],
        highlights: [
            "8 distinct ghost AI types (Teleporter, Rage, Ambusher, Phantom, Time Stop, Ring, and more)",
            "Power-pellet super mode, life system, and persistent high scores",
            "Custom level format driven by a character-map maze layout",
        ],
        featured: false,
        repoUrl: "https://github.com/azan-wasty/PacmanGame",
        image: "/projects/pacman.png",
    },
];
