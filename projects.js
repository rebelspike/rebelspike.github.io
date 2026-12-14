window.PROJECTS = [
  {
    "id": "gw",
    "title": "GW Course Planner",
    "category": "Personal",
    "status": "Current",
    "context": "Independent app · macOS",
    "description": "A native Mac app for finding GW courses and building a weekly schedule, with calendar export and Plan Ahead integration work.",
    "tags": [
      "macOS",
      "Course planning",
      "Calendar export"
    ],
    "done": "Built and distributed a Mac app with course search, manual classes, conflict prompts, credit totals, and .ics calendar export. Public releases include v2.0.0.",
    "next": "Continue university coordination for the GWeb Plan Ahead workflow. Windows repositories exist, but the accessible Windows repos are empty; a working Windows release is not confirmed.",
    "url": "https://github.com/rebelspike/GW-Course-Planner-Releases/releases",
    "symbol": "GW /",
    "art": "",
    "evidence": "Public release repository reviewed December 13, 2026. App features also reflect our development history.",
    "role": "Independent project",
    "linkLabel": "View Mac releases"
  },
  {
    "id": "cipher",
    "title": "CipherDrop",
    "category": "College",
    "status": "Unknown",
    "context": "Computer Security · Fall 2026",
    "description": "A browser-based encrypted file vault with controlled sharing, passkey login, and a tamper-evident activity log.",
    "tags": [
      "React & TypeScript",
      "Python / FastAPI",
      "Cryptography"
    ],
    "done": "The repository documents browser-side AES-256-GCM encryption, encrypted filenames, recipient-specific sharing, secure links, session controls, and an HMAC-linked audit log. Includes regression tests and local setup instructions.",
    "next": "Final course submission status is unconfirmed. Real-browser passkey checks and an independent production security audit remain outside the documented automated coverage. This is a localhost course project.",
    "url": "https://github.com/rebelspike/CipherDrop",
    "symbol": "{ ↓ }",
    "art": "darkart",
    "evidence": "Current public README reviewed December 13, 2026. Features are documented, not independently re-tested during this portfolio review.",
    "role": "Course project",
    "linkLabel": "View repository"
  },
  {
    "id": "peach",
    "title": "Peach Supra: xv6 Containers",
    "category": "College",
    "status": "Unknown",
    "context": "CSCI 3411 · Operating Systems",
    "description": "An xv6 team project exploring process containers and shared memory inside an operating-system kernel.",
    "tags": [
      "C",
      "xv6 / RISC-V",
      "Shared memory"
    ],
    "done": "My focus: Module 1 (Container Manager) and Module 2 (Shared Memory). Development runs reported passes for container restrictions, process limits, shared-page inheritance, and shared-memory lifecycle tests.",
    "next": "Overall project completion and final submission are unconfirmed. The course repository is not accessible through the current GitHub connection, so its latest state has not been verified.",
    "url": "",
    "symbol": "kernel{}",
    "art": "blue",
    "evidence": "Based on our project development history; repository access was unavailable during the December 13 review.",
    "role": "Team project · Modules 1 & 2",
    "linkLabel": "View repository"
  },
  {
    "id": "regs",
    "title": "REGS & Student Portal — Phase 2",
    "category": "College",
    "status": "Completed",
    "context": "CS 2541W · Database project · Phase 2",
    "description": "A complete team-built university portal connecting admissions, course registration, advising, and graduation workflows.",
    "tags": [
      "Python / Flask",
      "MySQL",
      "Database integration"
    ],
    "done": "Integrated the APPS, REGS, and ADS systems into one application. Features include prerequisite and schedule checks, advising holds, grading, graduation review, Google sign-in, downloadable PDF transcripts, and light/dark mode. My contributions included merging most routes, helping merge the shared schema, bug testing and fixes, and some HTML pages.",
    "next": "Course project complete. Add selected screenshots or a short project walkthrough to the portfolio.",
    "url": "https://github.com/rebelspike/db-project",
    "symbol": "REGS /",
    "art": "sand",
    "evidence": "Completion confirmed by Kamran. Phase 2 README, final team report, integrated routes, and repository structure reviewed December 13, 2026. Contributions are attributed using the report.",
    "role": "Team project · Route integration, schema & testing",
    "linkLabel": "View Phase 2 repository"
  },
  {
    "id": "shopping-cart",
    "title": "Shopping Cart Web Store",
    "category": "College",
    "status": "Completed",
    "context": "Database coursework · Individual project",
    "description": "A database-backed storefront with product browsing, account sign-up, a session-based cart, checkout, and order history.",
    "tags": [
      "Python / Flask",
      "SQLite",
      "HTML / CSS / JavaScript"
    ],
    "done": "Built product search and category pages, login and sign-up, cart quantity editing and removal, inventory checks, and checkout that records orders and reduces stock. Order history supports sorting by date and searching past purchases. The assignment checklist marks all grading levels complete.",
    "next": "Coursework implementation complete. Add storefront and checkout screenshots for a quick visual tour.",
    "url": "https://github.com/rebelspike/shopping-cart",
    "symbol": "cart[ ]",
    "art": "rose",
    "evidence": "Public README completion checklist, Flask routes, checkout implementation, order-history queries, and templates reviewed December 13, 2026. The application was not re-run during this portfolio update.",
    "role": "Individual database project",
    "linkLabel": "View shopping-cart repository"
  },
  {
    "id": "mini-shell",
    "title": "Mini-Shell (msh)",
    "category": "College",
    "status": "Unknown",
    "context": "CSCI 2410 · Systems Programming",
    "description": "A Unix-style shell in C that runs commands, connects programs through pipes, and manages foreground and background jobs.",
    "tags": [
      "C",
      "Unix processes",
      "Pipes & signals"
    ],
    "done": "Implemented command execution with fork/exec, multi-command pipelines, foreground/background tracking, jobs/fg/bg built-ins, signal handling, and output/error file redirection. The repository also includes parser code and course tests.",
    "next": "Add a short terminal demo and confirm final assignment completion and test results. Source was reviewed for the portfolio; the shell was not re-tested in this update.",
    "url": "https://github.com/rebelspike/mini-shell",
    "symbol": ">_ msh",
    "art": "blue",
    "evidence": "Reviewed the public assignment README, source listing, and msh_execute.c on December 13, 2026. Course-provided framework and tests are credited as coursework.",
    "role": "Student implementation · Systems Programming",
    "linkLabel": "View Mini-Shell"
  },
  {
    "id": "vex",
    "title": "VEX Spin Up Robotics",
    "category": "Personal",
    "status": "Unknown",
    "context": "Pre-college · Generals Robotics 37458A",
    "description": "Competition robot code combining driver controls with autonomous routines for the 2023 VEX Spin Up challenge.",
    "tags": [
      "Python",
      "VEX V5",
      "Robotics"
    ],
    "done": "The repository includes separate controller code, an autonomous routine, and final competition code. The reviewed competition file configures the drivetrain, intake, shooter, roller, and expansion motors.",
    "next": "Add a robot photo or demonstration and confirm the final hardware-test outcome. The presence of competition code does not confirm competition results.",
    "url": "https://github.com/rebelspike/VEX-2023---Spin-up",
    "symbol": "VEX /",
    "art": "rose",
    "evidence": "Public README and competition code reviewed December 13, 2026.",
    "role": "Robotics team project · pre-college",
    "linkLabel": "View robot code"
  },
  {
    "id": "car",
    "title": "Autonomous 2WD Smart Car",
    "category": "Personal",
    "status": "Unresolved",
    "context": "Independent robotics project",
    "description": "An Arduino robot that measures obstacles, scans its surroundings, and chooses a direction to drive.",
    "tags": [
      "Arduino / C++",
      "Ultrasonic sensor",
      "Motor control"
    ],
    "done": "Published code controls two drive motors, a servo-mounted sensor, distance scans, braking, and turning decisions.",
    "next": "Revisit the scan-array indexing and add hardware-test evidence before calling the robot complete. The current code includes an out-of-range array read.",
    "url": "https://github.com/rebelspike/Autonomous-Smart-Car-2WD",
    "symbol": "scan( )",
    "art": "",
    "evidence": "Public README and autocar.ino reviewed December 13, 2026; hardware was not tested.",
    "role": "Independent project",
    "linkLabel": "View Arduino code"
  },
  {
    "id": "clock",
    "title": "M5Stack RGB Clock",
    "category": "Personal",
    "status": "Unknown",
    "context": "Independent embedded project",
    "description": "A small connected clock for the M5Stack Core2 that displays the time with RGB lighting.",
    "tags": [
      "Arduino",
      "M5Stack Core2",
      "Embedded systems"
    ],
    "done": "Published an Arduino sketch with setup guidance for the M5Stack Core2 and AWS Core2 hardware.",
    "next": "Confirm the current hardware setup and add a demo. Completion and current device compatibility have not been independently verified.",
    "url": "https://github.com/rebelspike/Time-with-RGB-for-M5Stack-Core2",
    "symbol": "12:34",
    "art": "sand",
    "evidence": "Public README and repository file listing reviewed December 13, 2026.",
    "role": "Independent project",
    "linkLabel": "View repository"
  },
  {
    "id": "multi",
    "title": "Multi-University Planner",
    "category": "Personal",
    "status": "Unresolved",
    "context": "Future direction · Planning",
    "description": "A proposed expansion of the course planner to support multiple universities in one app.",
    "tags": [
      "App architecture",
      "Planning",
      "Course data"
    ],
    "done": "Outlined a five-university starting point, a remembered school selection, and settings for switching schools.",
    "next": "Choose the initial schools and validate their data sources. No implementation or release has been confirmed.",
    "url": "",
    "symbol": "uni.*",
    "art": "rose",
    "evidence": "Planning discussion; no implementation repository was identified in the accessible GitHub list.",
    "role": "Proposed independent project",
    "linkLabel": "View repository"
  },
  {
    "id": "wifi",
    "title": "Wi-Fi Security Research",
    "category": "Personal",
    "status": "Completed",
    "context": "Pre-college · IB research",
    "description": "A 15-page research paper exploring Wi-Fi security and wireless-network protection.",
    "tags": [
      "Cybersecurity",
      "Wi-Fi",
      "Research"
    ],
    "done": "Wrote the 15-page IB research paper. This earlier research project is separate from college coursework.",
    "next": "Add an abstract or a shareable copy of the paper. No public document link is available yet.",
    "url": "",
    "symbol": "(( • ))",
    "art": "blue",
    "evidence": "Completion reflects the research history shared for the original portfolio; the paper was not re-reviewed in this GitHub audit.",
    "role": "Independent academic research · pre-college"
  }
];
