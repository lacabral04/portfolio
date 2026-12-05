// All of the site's words live here. Edit this file to update the portfolio;
// the layout code in src/sections reads from it.

export const profile = {
  name: "Lawrence Anthony Cabral",
  shortName: "Lawrence Cabral",
  eyebrow: "BSIT student · STI College Tagaytay",
  title: "Software Developer & Data Analyst in Training",
  intro:
    "I build real-time apps with React and Firebase and analyze data with Python. Looking for an OJT in data analytics or software engineering.",
  email: "la542005@gmail.com",
  location: "Tagaytay, Cavite",
  linkedin: "https://www.linkedin.com/in/lawrence-anthony-cabral-752103298/",
  github: "https://github.com/lacabral04",
  resume: "/Lawrence-Anthony-Cabral-Resume.pdf",
  photo: "/photo.jpg",
  photoAlt: "Portrait of Lawrence Anthony Cabral in a navy suit and tie against a white background",
};

export const nex = {
  title: "NEX: Real-Time Public Bus Tracking",
  dates: "Aug 2026 – Present",
  badges: ["Lead Developer", "Team of 4", "Capstone with TEN TEN Bus Operator"],
  highlights: [
    "Built the React Native commuter and conductor app, the React operator dashboard, and the Firebase integration",
    "Custom ETA: estimates arrival once a commuter is detected on the bus's path, under 2 minutes off in field tests",
    "Map-based route maker for operators, set up for 50+ buses and 2 routes",
    "\"Notify me\" alerts when the bus is about 1.5 km away, without sending the commuter's live location",
    "Field-tested on the Alfonso–PITX route",
  ],
  tech: ["React Native", "Expo", "React", "Vite", "Tailwind CSS", "Firebase", "Google Maps API", "Vercel"],
  appVideo: { src: "/media/nex-app-demo.mp4", poster: "/media/nex-app-poster.jpg" },
  operatorVideo: { src: "/media/nex-operator-demo.mp4", poster: "/media/nex-operator-poster.jpg" },
};

export const dataProject = {
  title: "Price & Cost Prediction with Regression",
  label: "IBM course project · 2026",
  tech: ["Python", "pandas", "scikit-learn", "seaborn"],
  repo: "https://github.com/lacabral04/Data-Science-Course",
  results: [
    "Smoking was the strongest driver of insurance charges (r = 0.79)",
    "Raised test R² from 0.68 to 0.78 with polynomial features and Ridge regression",
    "Fixed an overfit car-price model: test R² −29.9 → 0.79 after tuning Ridge",
  ],
};

// Certificates: image in public/certs/ + a link to verify it.
export const ibmProgram = {
  title: "IBM Data Science Professional Certificate",
  issuer: "Coursera",
  progress: { done: 7, total: 12 },
  expected: "expected Jan 2027",
};

export const certificates = [
  { name: "Data Science Foundations", issuer: "IBM", date: "Oct 2026", image: "/certs/ibm-data-science-foundations.jpg", verifyUrl: "https://coursera.org/verify/O6CTF3VPB9RQ" },
  { name: "Essential Tools for Data Scientists", issuer: "IBM", date: "Oct 2026", image: "/certs/ibm-essential-tools.jpg", verifyUrl: "https://coursera.org/verify/5H0ZL62MERTW" },
  { name: "Data Science Methodology", issuer: "IBM", date: "Oct 2026", image: "/certs/ibm-data-science-methodology.jpg", verifyUrl: "https://coursera.org/verify/3IWEWYB2PCE4" },
  { name: "Python for Data Science & AI", issuer: "IBM", date: "Oct 2026", image: "/certs/ibm-python-data-science-ai.jpg", verifyUrl: "https://coursera.org/verify/14K4Z47UWWFD" },
  { name: "Databases and SQL for Data Science", issuer: "IBM", date: "Oct 2026", image: "/certs/ibm-databases-sql.jpg", verifyUrl: "https://coursera.org/verify/Z15XG1HMU9X9" },
  { name: "Python Project for Data Science", issuer: "IBM", date: "Nov 2026", image: "/certs/ibm-python-project.jpg", verifyUrl: "https://coursera.org/verify/N50IX4WTIYS4" },
  { name: "Data Analysis with Python", issuer: "IBM", date: "Nov 2026", image: "/certs/ibm-data-analysis-python.jpg", verifyUrl: "https://coursera.org/verify/CW7LEWV3FQ9L" },
  { name: "Data Analytics Essentials", issuer: "Cisco", date: "Mar 2026", image: "/certs/cisco-data-analytics-essentials.jpg", verifyUrl: "https://www.credly.com/badges/35bf2558-7567-4ffd-9381-1f1a8e47c55c" },
  { name: "Version Control", issuer: "Meta", date: "Jul 2025", image: "/certs/meta-version-control.jpg", verifyUrl: "https://coursera.org/verify/LO9PN4V5S992" },
];

export const experience = {
  title: "Freelance Technical Service",
  dates: "Apr 2026 – Present",
  text: "Sold 10+ laptops to 10+ customers; PC diagnostics, repair, custom builds, and SSD/RAM upgrades.",
};

export const education = {
  title: "BS Information Technology",
  school: "STI College Tagaytay · Expected Jul 2027",
  text: "Database Systems, Cloud Computing & Security, Software Development; hands-on AWS labs (S3, EC2, Lambda, VPC).",
};

export const skills = [
  { group: "Data", items: "Python, pandas, NumPy, scikit-learn, Matplotlib, seaborn, Jupyter, SQL, Excel, Tableau" },
  { group: "Software", items: "JavaScript, React Native, Expo, React, Vite, Tailwind CSS, HTML/CSS, Java, C#" },
  { group: "Cloud", items: "Firebase (Auth, Firestore, Realtime Database, Cloud Functions, Storage), Vercel, AWS S3, EC2, Lambda, VPC (labs)" },
  { group: "Tools", items: "Git, GitHub, Figma, Google Maps API" },
];
