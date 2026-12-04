/* ------------------------------------------------------------------
   EDIT HERE. Everything the portfolio shows about me lives in this file.
   Values wrapped in [SQUARE BRACKETS] are placeholders to replace.
------------------------------------------------------------------- */
export const CONFIG = {
  name: "Muhammad Firas bin Ayob",
  short: "Firas",
  role: "Software Engineering Undergraduate · Full-Stack / Mobile Developer",
  location: "Labis, Johor / Melaka, Malaysia",
  programme: "B.Sc. Computer Science (Software Engineering), FTMK, UTeM",
  email: "firasayob37@gmail.com",
  github: "https://github.com/firas-ayob",
  linkedin: "https://www.linkedin.com/in/firas-ayob-510a29374",
  phone: "0177138066",
};
export const isPlaceholder = (v) => /^\[.*\]$/.test(String(v).trim());

export const PAGES = [
  { id: "home", label: "Home", group: "Overview", icon: "Home", blurb: "Introduction, availability and featured work" },
  { id: "work", label: "Work", group: "Work", icon: "Layers", blurb: "Eight projects, each with a case study you can open" },
  { id: "sandbox", label: "Sandbox", group: "Work", icon: "MousePointerClick", blurb: "Interactive simulators and a media storyboard" },
  { id: "journey", label: "Journey", group: "Profile", icon: "GraduationCap", blurb: "Education timeline and relevant coursework" },
  { id: "about", label: "About", group: "Profile", icon: "User", blurb: "Working style, evidence and skills" },
  { id: "contact", label: "Contact", group: "Contact", icon: "Mail", blurb: "Reach me or send an internship inquiry" },
];

export const CATS = [
  { id: "all", label: "All" },
  { id: "web", label: "Full-Stack Web" },
  { id: "mobile", label: "Mobile (Android)" },
  { id: "security", label: "Security & Systems" },
  { id: "ops", label: "Operations & Media" },
  { id: "desktop", label: "Desktop (Java)" },
];

export const SKILL_GROUPS = [
  { id: "web", label: "Web & backend", skills: ["php", "laravel", "sql", "apache", "web"] },
  { id: "mobile", label: "Mobile", skills: ["kotlin"] },
  { id: "sys", label: "Systems & security", skills: ["linux", "hardening"] },
  { id: "lang", label: "Languages", skills: ["python", "cpp", "java"] },
  { id: "tool", label: "Tooling", skills: ["git"] },
];
export const SKILLS = {
  php: "PHP 8.4",
  laravel: "Laravel",
  sql: "SQL / MariaDB",
  apache: "Apache",
  web: "HTML / CSS / JS",
  kotlin: "Kotlin (Android)",
  linux: "Linux (Kali / Ubuntu)",
  hardening: "Hardening: UFW, OpenSSH, OpenSSL / TLS",
  python: "Python",
  cpp: "C++",
  java: "Java",
  git: "Git",
};

export const PROJECTS = [
  {
    id: "socratic",
    code: "P-01",
    icon: "Terminal",
    title: "Socratic Code Mentor",
    kicker: "Workshop 2 · Track 1",
    cat: "web",
    summary: "A pedagogical AI code reviewer and concept explainer that guides students with questions instead of handing over answers.",
    problem:
      "A student who pastes a bug into a general-purpose chatbot usually gets the fix straight back, and the learning stops there. This tool reviews the code and answers with guiding questions, so the student has to reason their way to the fix. It also records integrity telemetry about how help is requested and used.",
    stack: ["PHP 8.4", "Laravel", "Laragon", "GCC/G++ sandbox", "Google Gemini API"],
    skills: ["php", "laravel", "cpp", "web"],
    contribution: [
      "Laravel application on PHP 8.4, served locally through Laragon.",
      "Local GCC/G++ execution sandbox that compiles and runs student code.",
      "Socratic prompting through the Google Gemini API, so the mentor asks instead of answers.",
      "Integrity telemetry that records how help is requested and used.",
    ],
    demo: { page: "sandbox", tab: "mentor", label: "Try the mentor simulator" },
    diagram: [
      { nodes: [{ t: "Student", s: "Browser: code editor and chat" }] },
      { edge: "submits code and a question", nodes: [{ t: "Laravel app", s: "PHP 8.4 on Laragon" }] },
      { edge: "compile and run  /  review prompt", nodes: [{ t: "Execution sandbox", s: "Local GCC / G++" }, { t: "Gemini API", s: "Socratic system prompt" }] },
      { edge: "records each request", nodes: [{ t: "Integrity telemetry", s: "How help is requested and used" }] },
    ],
  },
  {
    id: "securevault",
    code: "P-02",
    icon: "ShieldCheck",
    title: "SecureVault",
    kicker: "Network & System Security Project",
    cat: "security",
    summary: "A four-node hardened user information management system built across VMware Workstation Pro, Windows and Kali Linux.",
    problem:
      "A user information system holds exactly the data an attacker wants, so the application alone cannot be the defence. SecureVault spreads the system over four nodes and hardens each layer: the web server, the transport, the database and the host firewall.",
    stack: ["VMware Workstation Pro", "Windows / Kali Linux", "Apache 2.4.68", "PHP 8.4.22 (PDO)", "MariaDB 11.8.9", "OpenSSH", "OpenSSL", "UFW"],
    skills: ["php", "sql", "apache", "linux", "hardening"],
    contribution: [
      "Web server architecture for the web node.",
      "Apache and PHP hardening.",
      "HTTPS / TLS implementation with OpenSSL.",
      "Delivered as one role inside a four-node group build, with clear ownership of the web tier.",
    ],
    demo: null,
    diagram: [
      { nodes: [{ t: "Windows node", s: "Access from the host side" }, { t: "Kali Linux node", s: "Access and testing" }] },
      { edge: "HTTPS (TLS via OpenSSL)", nodes: [{ t: "Web server node", s: "Apache 2.4.68 · PHP 8.4.22 · UFW", mine: true }] },
      { edge: "PDO", nodes: [{ t: "Database node", s: "MariaDB 11.8.9" }] },
    ],
  },
  {
    id: "canteen",
    code: "P-03",
    icon: "Smartphone",
    title: "Student Canteen Spending Tracker",
    kicker: "Android · Kotlin + XML",
    cat: "mobile",
    summary: "A native Android app that tracks daily canteen spending against a RM30 student budget.",
    problem:
      "Small canteen purchases are easy to forget, and a student on a daily allowance only notices when the money is gone. The app keeps a running total against a RM30 budget and lets the student open any purchase for detail.",
    stack: ["Kotlin", "XML layouts", "ListView", "ArrayAdapter", "Explicit Intents"],
    skills: ["kotlin"],
    contribution: [
      "Three activities: MainActivity, AddPurchaseActivity and PurchaseDetailActivity.",
      "List of purchases with ListView and ArrayAdapter.",
      "Navigation between screens with explicit Intents.",
      "Running total measured against the RM30 budget.",
    ],
    demo: { page: "sandbox", tab: "canteen", label: "Use the live simulator" },
    diagram: [
      { nodes: [{ t: "MainActivity", s: "ListView + ArrayAdapter · RM30 budget summary" }] },
      { edge: "explicit Intent", nodes: [{ t: "AddPurchaseActivity", s: "Enter a purchase" }, { t: "PurchaseDetailActivity", s: "Inspect one purchase" }] },
    ],
  },
  {
    id: "notekeeper",
    code: "P-04",
    icon: "BookOpen",
    title: "NoteKeeper",
    kicker: "Android · Kotlin",
    cat: "mobile",
    summary: "A native Kotlin note-management app built on the RecyclerView and FloatingActionButton patterns.",
    problem:
      "A note app is the smallest honest test of list management on Android: show many items efficiently, add one quickly, and keep the screen predictable. NoteKeeper uses the standard RecyclerView plus FloatingActionButton pattern so the interface behaves the way Android users expect.",
    stack: ["Kotlin", "RecyclerView", "FloatingActionButton"],
    skills: ["kotlin"],
    contribution: [
      "Note list built on RecyclerView.",
      "Add-note action through a FloatingActionButton.",
      "Interface kept to Android conventions so it needs no explanation.",
    ],
    demo: null,
    diagram: [
      { nodes: [{ t: "Notes list", s: "RecyclerView + adapter" }] },
      { edge: "tap FloatingActionButton", nodes: [{ t: "Note entry", s: "Write a new note" }] },
    ],
  },
  {
    id: "cipher",
    code: "P-05",
    icon: "KeyRound",
    title: "Columnar Transposition Cipher",
    kicker: "Cryptography tool · Python",
    cat: "security",
    summary: "A Python implementation of classical columnar transposition encryption and decryption.",
    problem:
      "Columnar transposition hides a message by writing it into a grid and reading the columns in the order set by a keyword. The tool implements both directions, so a message can be encrypted and recovered with the same key. A live version of the same algorithm is below.",
    stack: ["Python"],
    skills: ["python"],
    contribution: [
      "Encryption: write the text row by row, read columns in keyword order.",
      "Decryption: rebuild the grid from the column order and read it back by rows.",
    ],
    demo: { page: "sandbox", tab: "cipher", label: "Try the cipher matrix" },
    diagram: [
      { nodes: [{ t: "Plaintext + keyword", s: "Keyword sets the column order" }] },
      { edge: "write row by row", nodes: [{ t: "Grid", s: "One column per keyword letter" }] },
      { edge: "read columns in key order", nodes: [{ t: "Ciphertext", s: "Decrypt reverses both steps" }] },
    ],
  },
  {
    id: "aureon",
    code: "P-06",
    icon: "CalendarDays",
    title: "Aureon Tuition Center",
    kicker: "Operations & scheduling",
    cat: "ops",
    summary: "Weekly class timetables, subject frequency matrices and digital workflows for a primary school tuition center.",
    problem:
      "A tuition center has to fit several subjects into the same week without overloading any day. Aureon's planning covers Math, BM, English, Sains and LINUS 3M, using a weekly timetable and a subject frequency matrix to keep the load balanced.",
    stack: ["Timetable design", "Subject frequency matrix", "Digital workflows"],
    skills: [],
    contribution: [
      "Weekly class timetables for the center.",
      "Subject frequency matrices for Math, BM, English, Sains and LINUS 3M.",
      "Digital workflows that replace manual scheduling.",
    ],
    demo:null,
    diagram: [
      { nodes: [{ t: "Subject frequency matrix", s: "Math · BM · English · Sains · LINUS 3M" }] },
      { edge: "balanced across the week", nodes: [{ t: "Weekly class timetable", s: "One grid for the whole center" }] },
      { edge: "run day to day", nodes: [{ t: "Digital workflow", s: "Scheduling without manual rework" }] },
    ],
  },
  {
    id: "media",
    code: "P-07",
    icon: "Film",
    title: "Commercial AI Media & Affiliate Production",
    kicker: "Shopee · TikTok Shop",
    cat: "ops",
    summary: "Short-form product video ads for Shopee and TikTok Shop, directed and generated with Kling AI and Google Flow.",
    problem:
      "Affiliate product videos need to be fast to make and clear in the first seconds. This work directs generative AI video tools to produce short-form ads, from the brief through to a clip ready for Shopee or TikTok Shop.",
    stack: ["Kling AI", "Google Flow", "Short-form video", "Shopee", "TikTok Shop"],
    skills: [],
    contribution: [
      "Directed the shots and generated the clips with Kling AI and Google Flow.",
      "Produced short-form product ads for Shopee and TikTok Shop.",
    ],
    demo: { page: "sandbox", tab: "story", label: "Open the storyboard" },
    diagram: [
      { nodes: [{ t: "Brief and script", s: "What the viewer should do next" }] },
      { edge: "direct the shots", nodes: [{ t: "Kling AI", s: "Generative video" }, { t: "Google Flow", s: "Generative video" }] },
      { edge: "assemble and publish", nodes: [{ t: "Shopee", s: "Affiliate ad" }, { t: "TikTok Shop", s: "Affiliate ad" }] },
    ],
  },
    {
    id: "fitprofile",
    code: "P-08",
    icon: "User",
    title: "FitProfile Gym System",
    kicker: "Object-Oriented Programming · Java",
    cat: "desktop",
    repo: "https://github.com/firas-ayob/FitProfile-Gym-Membership-Progress-Tracking-System",
    summary: "A Java Swing desktop app for managing gym members, visits, membership plans, points redemption and payments with PDF receipts.",
    problem:
      "A gym front desk needs to register members, record who visited, apply the right membership discount and take payment without paper records. FitProfile does this in one desktop app backed by a MySQL database. Members can redeem loyalty points as a discount at RM0.10 per point, and every payment produces a PDF receipt.",
    stack: ["Java", "Swing", "MySQL", "JDBC", "iText PDF", "MVC"],
    skills: ["java", "sql"],
    contribution: [
      "Structured the code as MVC across model, view, controller, database and util packages.",
      "Model classes (Member, MembershipPlan, PaymentSummary, VisitLog) with private fields and getters.",
      "Controllers that run parameterised SQL (PreparedStatement) for members, visits, points and payments.",
      "Soft delete: removing a member sets active = FALSE, so their history is kept.",
      "Points redemption at RM0.10 per point, with a SQL guard so points cannot go below zero.",
      "PDF receipt generation with iText showing base price, plan discount, points discount and the final amount paid.",
      "Login screen and a tabbed main window: Members, Redeem Points, Visit History.",
    ],
    demo: null,
    diagram: [
      { nodes: [{ t: "View (Swing)", s: "LoginGui · MainFrame: Members, Redeem Points, Visit History" }] },
      { edge: "user actions", nodes: [{ t: "Controllers", s: "Member · Membership · Point · Payment · Login" }] },
      { edge: "uses", nodes: [{ t: "Model", s: "Member · MembershipPlan · PaymentSummary · VisitLog" }, { t: "MySQL database", s: "fitprofile_gym via JDBC" }, { t: "ReceiptGenerator", s: "iText PDF receipt" }] },
    ],
  },
];

export const COURSES = [
  {
    id: "hci",
    title: "Human-Computer Interaction",
    text: "Interface design, interaction styles and usability evaluation. This portfolio began as the course assignment.",
    related: [],
  },
  {
    id: "mobile",
    title: "Mobile Application Development",
    text: "Native Android with Kotlin and XML: activities, intents, list components and the FloatingActionButton pattern.",
    related: ["canteen", "notekeeper"],
  },
  {
    id: "oop",
    title: "Object-Oriented Programming",
    text: "Classes, encapsulation and separating a program into model, view and controller layers, applied in a full Java application.",
    related: ["fitprofile"],
  },
  {
    id: "netsec",
    title: "Information Technology Security",
    text: "Hardening servers, securing transport with TLS, firewalls and running a multi-node system safely.",
    related: ["securevault", "cipher"],
  },
  {
    id: "ds",
    title: "Data Structures",
    text: "Arrays, grids and traversal order. The cipher's grid-and-column logic is a small worked example.",
    related: ["cipher"],
  },
];

export const EDU = [
  {
    id: "utem",
    real: true,
    status: "Current",
    inst: "Universiti Teknikal Malaysia Melaka (UTeM)",
    program: "Bachelor of Computer Science (Software Engineering) with Honours",
    unit: "Fakulti Teknologi Maklumat dan Komunikasi (FTMK)",
    points: [
      "CurrentCGPA : 3.92",
      "Coursework: Human-Computer Interaction, Mobile Application Development, Network Security, Data Structures.",
      "Workshop 2, Track 1: Socratic Code Mentor.",
      "Network & System Security Project: SecureVault, a four-node group build.",
    ],
    projects: ["socratic", "securevault", "canteen", "notekeeper", "cipher", "fitprofile"],
  },
  {
    id: "prev",
    real: false,
    status: "Previous",
    inst: "[Kolej Matrikulasi Melaka (KMM)]",
    program: "[Physical Science & 2023/2024]",
    points: ["CGPA : 3.92",
      "Built foundational Object-Oriented Programming skills in Java using BlueJ IDE.",
      "Appointed Peer Mentor for Mathematics (SM015) under the college Mentor-Mentee Program, coaching fellow students in calculus, algebra, and exam problem-solving.",],
    projects: [],
  },
  {
    id: "sec",
    real: false,
    status: "Secondary",
    inst: "[SMK Agama Segamat (SMKAS)]",
    program: "Science Stream & SPM 2022",
    points: ["SPM result : 5A, 5B, 1C ",
      "Served as a Mathematics Peer Mentor for fellow students.",
      "Leadership: Secretary of the Resource Centre Prefects (Setiausaha Pengawas Pusat Sumber).",
      "Co-curricular & Sports: Represented the school in Chess (Catur) and competed in Police Cadet marching drill (Kawad Kaki Kadet Polis).",],
    projects: [],
  },
];

export const PRINCIPLES = [
  {
    id: "systems",
    icon: "Server",
    title: "Systems-first problem solver",
    text: "I like knowing what happens below the application: the web server config, the firewall, the certificate. A bug is often a layer away from where it shows up.",
    evidence: ["securevault", "socratic"],
    proof: "Hardened Apache and PHP and set up HTTPS/TLS on SecureVault, and built a local GCC/G++ sandbox under the Socratic Code Mentor.",
  },
  {
    id: "team",
    icon: "Network",
    title: "Collaborative team contributor",
    text: "In a multi-node project the system only works if each person owns a clear piece and the pieces meet cleanly. I take a role, document its edges and keep it stable for the others.",
    evidence: ["securevault"],
    proof: "Owned the web server tier in the four-node SecureVault group project.",
  },
  {
    id: "range",
    icon: "Compass",
    title: "Operational and creative versatility",
    text: "Software is only part of how a small organisation works. I have also planned timetables for a tuition center and directed AI video production for online shops.",
    evidence: ["aureon", "media"],
    proof: "Weekly timetables and subject matrices for Aureon Tuition Center, and short-form product ads for Shopee and TikTok Shop.",
  },
];

export const STORY = [
  { t: "Hook", icon: "Eye", note: "The first shot has one job: earn the next second.", gen: "Generate the opening clip and keep the strongest take." },
  { t: "Context", icon: "Compass", note: "Show the situation the viewer already recognises.", gen: "Direct a short scene that frames the problem." },
  { t: "Product reveal", icon: "Layers", note: "Bring the product into frame, clearly and early.", gen: "Generate a clean product shot with a readable subject." },
  { t: "Benefit", icon: "Check", note: "Show what changes for the viewer once they own it.", gen: "Cut to a scene that makes the benefit visible." },
  { t: "Call to action", icon: "ArrowUpRight", note: "Tell the viewer where to buy: Shopee or TikTok Shop.", gen: "Close on a clear on-screen prompt for the listing." },
];
