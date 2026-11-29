export const projects = [
    {
      id: "project-one",
      title: "Whisper",
      description:
        "An anonymous message board to write what you feel and leave it for someone to find out.",
      image: "/images/projects/whisper.png",
      overview:
        "Whisper is a quiet place to say things you might not say out loud. Visitors write a short message (up to 500 characters) and post it anonymously. Everyone can browse the board of messages, newest first.\nThe project was built to be simple on purpose. There's no sign-up, no profile, no tracking, and nothing to configure. The design is calm and typographic, with a dark and light theme and a floating dock for moving around.",
      highlights: [
        "Write and post a message anonymously",
        "Browse the message board, newest first, with 'Show older messages' pagination",
        "Floating bottom dock to switch between Write and Board",
        "Fully responsive, and the dock hides while typing on mobile so it never covers the keyboard",
        "Respects 'reduced motion' accessibility settings",
      ],
      tech: ["React", "Node.js", "PostgreSQL", "Vercel"],
      liveUrl: "https://whisper-2026.vercel.app",
      repoUrl: "https://github.com/Liezel-bot/Whisper",
    },
    {
      id: "project-two",
      title: "Bakery Management System",
      description:
        "A centralized web and mobile bakery management platform designed to streamline inventory, sales, product requests, production reporting, and daily operations. Integrated with XGBoost for sales and demand forecasting and DeepSeek AI for generating insights and recommendations.",
      image: "/images/projects/natecks.jpg",
      overview:
        "Developed a multi-role Bakery Management System to improve how bakery operations are managed across different users and branches. The system provides centralized inventory monitoring, sales tracking, product request management, and reporting through web and mobile applications. It also incorporates a hybrid forecasting and decision support feature that uses XGBoost to predict future product demand and DeepSeek through OpenRouter API to generate understandable AI-powered explanations and recommendations.",
      highlights: [
        "Multi-role inventory and operations management with centralized product, stock movement, and request tracking.",
        "Web and mobile applications with role-based access for administrators, bakers, and other bakery personnel.",
        "Sales tracking, production reporting, inventory monitoring, and operational reports.",
        "XGBoost-based sales and demand forecasting using historical sales records.",
        "DeepSeek AI integration through OpenRouter API for forecast explanations and production recommendations."
      ],
      tech: ["Python", "MySQL", "Docker", "React", "Node.js", "JavaScript", "Expo Go"],
    },
    {
      id: "project-three",
      title: "Diary",
      description:
        "A personal blog / online diary where I write an entry for each day and attach photos and songs to it. Built with Astro (server-rendered), SQLite, and local file storage, in a magazine-style two-column layout.",
      image: "/images/projects/diary.png",
      overview:
        "A simple and private digital diary where you can write, and revisit your thoughts, memories, and daily experiences. Capture each moment in a personal space designed to make journaling easy, meaningful, and accessible anytime.",
      highlights: [
        "A public site that lists diary entries, newest first, with a cover image, title, date, excerpt, and a 'Read more' button.",
        "Write entries with a date, title, optional category, and body text.",
        "Responsive layout that collapses to one column on mobile.",
        "No external database server, since everything lives in one SQLite file."
    ],
      tech: ["Astro", "TypeScript", "SQLite", "CSS", "Node.js"],
    },
    {
      id: "project-four",
      title: "Basketball Scoreboard Controller",
      description:
        "A real-time scoreboard controller that lets an operator manage score, fouls, game timer, and shot clock from any device, with every change syncing instantly to the display.",
      image: "/images/projects/scoreboard.jpg", 
      overview:
        "The goal was a controller that a scorekeeper could run from a phone, tablet, or laptop during a live game, without lag or accidental scrolling. I built it as a single-page web app backed by Firebase Realtime Database, so the controller and the scoreboard display stay in sync across devices. The interface is fully responsive and locked to the viewport, with large touch-friendly buttons. Game time, shot clock presets, and the foul limit are configurable from a settings panel, and the controller can run in fullscreen or landscape mode for courtside use.",
      highlights: [
        "Real-time sync of scores, fouls, timers, and period across devices using Firebase Realtime Database",
        "Start/pause toggles for the game timer and shot clock, with a live connection indicator",
        "Settings panel for game time, shot clock presets, and the foul limit, with a flashing 'P' shown when a team reaches the penalty",
        "Responsive, no-scroll layout for mobile, tablet, and desktop, with fullscreen and landscape modes",
      ],
      tech: ["HTML", "CSS", "JavaScript", "Firebase"],
    },
  ];