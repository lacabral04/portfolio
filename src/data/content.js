// All of the site's words live here. Edit this file to update the portfolio;
// the layout code in src/sections reads from it.

export const profile = {
  name: "Lawrence Anthony Cabral",
  initials: "LC",
  intro:
    "IT student at STI College Tagaytay who builds real-time apps, digs into data with Python, and is learning the cloud on AWS.",
  roles: [
    { label: "Data", color: "bg-sky-soft" },
    { label: "Software", color: "bg-sun-soft" },
    { label: "Cloud", color: "bg-mint-soft" },
  ],
  status: "Currently: looking for an OJT",
  graduation: "Graduating July 2027",
  email: "la542005@gmail.com",
  linkedin: "https://www.linkedin.com/in/lawrence-anthony-cabral-752103298/",
  github: "https://github.com/lacabral04",
  githubLabel: "github.com/lacabral04",
  resume: "/Lawrence-Anthony-Cabral-Resume.pdf",
  photo: "/photo.jpg",
  photoAlt: "Lawrence Anthony Cabral standing at a railing with green mountains and the sea behind him",
};

export const nex = {
  title: "NEX: real-time bus tracking for TEN TEN",
  aside: "my capstone, and what I'm proudest of",
  badges: ["Lead Developer", "Team of 4", "Aug – Dec 2026"],
  summary:
    "A mobile app for commuters and conductors, plus a web dashboard for bus operators. Conductors' phones share their GPS location with Firebase, which streams each route's buses to everyone in real time.",
  highlights: [
    "Designed the UI and built the front end and Firebase integration of both the app and the dashboard",
    "Live bus positions filtered by route, plus my own ETA feature: when a commuter is detected on the bus's path, NEX estimates when the bus will reach them",
    "\"Notify me\" alerts when the bus is about 1.5 km away, without ever sending the commuter's live location",
    "Operator tools for conductor accounts, buses, and a map-based route maker",
    "Field-tested on the Alfonso–PITX route and in simulated runs",
  ],
  tech: [
    { label: "React Native", color: "bg-sun-soft" },
    { label: "Expo", color: "bg-sun-soft" },
    { label: "React", color: "bg-sun-soft" },
    { label: "Vite", color: "bg-sun-soft" },
    { label: "Tailwind CSS", color: "bg-sun-soft" },
    { label: "Firebase", color: "bg-mint-soft" },
    { label: "Google Maps API", color: "bg-mint-soft" },
    { label: "Vercel", color: "bg-mint-soft" },
  ],
  appVideo: { src: "/media/nex-app-demo.mp4", poster: "/media/nex-app-poster.jpg" },
  operatorVideo: { src: "/media/nex-operator-demo.mp4", poster: "/media/nex-operator-poster.jpg" },
  shots: [
    { src: "/shots/app-notify.jpg", alt: "NEX app dialog: Notify me when Bus 402 is near", caption: "notify me when it's near", tall: true },
    { src: "/shots/app-routes.jpg", alt: "NEX app route list with operating hours", caption: "pick your route", tall: true },
    { src: "/shots/app-reports.jpg", alt: "NEX app Reports and Support screen for lost items and feedback", caption: "lost items + feedback", tall: true },
    { src: "/shots/operator-trip-reports.jpg", alt: "NEX operator dashboard showing 152 completed trips", caption: "trip reports for operators", tall: false },
  ],
};

export const lessons = [
  {
    tag: "LESSON 01 · INSURANCE COSTS",
    title: "Clean the data first",
    body: "Cleaned 2,772 records: missing values hid as \"?\" instead of blanks, so I filled in ages and smoker status and fixed the data types.",
    note: "found: smoking drove costs the most (r = 0.79)",
    rotate: -1.5,
  },
  {
    tag: "LESSON 02 · CAR PRICES",
    title: "A great training score can lie",
    body: "A 5th-degree model scored 0.56 on training data but −29.9 on new cars. That's overfitting. Ridge regression with feature scaling brought the test score to 0.79.",
    note: "now I always check the test score",
    rotate: 1,
  },
  {
    tag: "LESSON 03 · LAPTOP PRICES",
    title: "Compare models, don't guess",
    body: "Tried linear, multiple, polynomial, and Ridge regression on 238 laptops, and picked between them with train/test splits and cross-validation.",
    note: "let the numbers choose",
    rotate: -0.5,
  },
];

export const learningProgress = { done: 7, total: 12, name: "IBM Data Science Professional Certificate" };

export const skills = [
  {
    group: "Data",
    icon: "chart",
    color: "bg-sky-soft",
    items: ["Python", "pandas", "NumPy", "scikit-learn", "Matplotlib", "seaborn", "Jupyter", "SQL"],
  },
  {
    group: "Software",
    icon: "code",
    color: "bg-sun-soft",
    items: ["JavaScript", "React Native", "React", "Vite", "Tailwind CSS", "Java", "C#", "Git", "Figma"],
  },
  {
    group: "Cloud",
    icon: "cloud",
    color: "bg-mint-soft",
    items: ["AWS S3", "EC2", "Lambda", "VPC", "Firebase", "Firestore", "Vercel"],
    note: "AWS = hands-on coursework labs",
  },
];

export const certificates = [
  {
    issuer: "IBM · COURSERA · IN PROGRESS",
    title: "Data Science Professional Certificate",
    border: "border-mint",
    ink: "text-mint-ink",
    progress: { done: 7, total: 12 },
    rotate: -2,
  },
  {
    issuer: "CISCO NETWORKING ACADEMY · MAR 2026",
    title: "Data Analytics Essentials",
    border: "border-sky",
    ink: "text-sky-ink",
    rotate: 1.5,
  },
  {
    issuer: "META · COURSERA · JUL 2025",
    title: "Version Control",
    border: "border-[#e9a93a]",
    ink: "text-honey-ink",
    rotate: -1,
  },
];
