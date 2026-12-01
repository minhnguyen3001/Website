// Single source for personal content. Every fact here is from the resume or a public repo
// (see docs/CONTENT_AUDIT.md). To swap the resume, replace the PDF at `resume` in /public.

export const profile = {
  name: "Minh Nguyen",
  fullName: "Hoang Minh Nguyen",
  role: "Computer Science student at DePaul University",
  headline: "Building intelligent systems.",
  subhead:
    "I study computer science and data science at DePaul University, do undergraduate research in data and visualization, and build software that models how real systems behave, from health outcomes to whole cities.",
  interests: ["AI and machine learning", "simulation and intelligent systems", "robotics", "data science"],
  email: "MNGUYE93@depaul.edu",
  github: "https://github.com/minhnguyen3001",
  githubHandle: "minhnguyen3001",
  linkedin: "https://www.linkedin.com/in/-minh-h-nguyen-/",
  resume: "/Minh_Nguyen_Resume.pdf",
  location: "Chicago, IL",
};

export const about = [
  "I'm a computer science student at DePaul University with a minor in data science, graduating in June 2027. Much of my work so far has been research: three years in DePaul's Visual Informatics and Data Analytics (VIDA) group, and most of 2025 as one of five undergraduates in the Motorola Solutions Foundation Scholars Program.",
  "That work pulled me toward two things. The first is data that doesn't arrive clean: sparse clinical notes, unbalanced samples, statistics that look decisive until you check the sample size. The second is systems with many moving parts, like an authentication layer shared by several services, or a city simulation where thousands of agents route through real streets.",
  "I care about the unglamorous parts of engineering: tests, clear data models, and writing down what a result does not show. Next, I want to work where machine learning meets systems that act in the world: simulation, autonomy and robotics.",
];

export type Role = {
  title: string;
  org: string;
  place: string;
  start: string;
  end: string;
  points: string[];
  tools: string[];
};

export const experience: Role[] = [
  {
    title: "Audit Intern",
    org: "BDO",
    place: "Ho Chi Minh City, Vietnam",
    start: "Jul 2026",
    end: "Sept 2026",
    points: [
      "Performed audit testing by cross-checking physical and digital records, reviewing vouchers and journal entries, recalculating account balances and supporting bank reconciliations.",
      "Analyzed financial statement accounts and audit schedules, including FAR/PAR, balance sheet and income statement accounts, inventory records, finance costs, overhead and tax charges.",
      "Documented Risk of Material Misstatement (RMM), consolidated inventory stock-count sheets, and assisted senior auditors in client meetings, including IT audit work.",
    ],
    tools: ["Excel", "Microsoft Office"],
  },
  {
    title: "Research Assistant, Motorola Solutions Foundation Scholars Program",
    org: "DePaul University",
    place: "Chicago, IL",
    start: "Jan 2025",
    end: "Nov 2025",
    points: [
      "Selected as one of five undergraduate researchers in a program run by the DePaul Center for Data Science and the Motorola Solutions Foundation.",
      "Studied whether Community Health Worker notes improve 30-day emergency department readmission prediction; presented a poster at CAURS 2025.",
    ],
    tools: ["Python", "pandas", "Jupyter", "LLMs"],
  },
  {
    title: "Class Grader",
    org: "DePaul University",
    place: "Chicago, IL",
    start: "Sept 2024",
    end: "Present",
    points: [
      "Grade and give detailed feedback on data analysis assignments in R and SAS, working closely with the course instructor.",
      "Evaluate work on multiple regression, correlation, model building and validation, ANOVA, logistic regression and regularized regression.",
    ],
    tools: ["R", "SAS"],
  },
  {
    title: "Research Group Member, VIDA Lab",
    org: "DePaul University",
    place: "Chicago, IL",
    start: "Sept 2023",
    end: "Sept 2026",
    points: [
      "Designed and implemented a JWT authentication and authorization server in Django and Django REST Framework: token issuance, validation, expiry and protected API access across platform components.",
      "Built and validated login, token-refresh and unauthorized-access flows, stored credentials securely in SQLite, and integrated JWT middleware into a trame-based machine learning visualization platform.",
      "Engineered token-based access control and session isolation for concurrent users, secure inter-service communication, and private modules behind authenticated proxies.",
    ],
    tools: ["Python", "Django", "Django REST Framework", "JWT", "SQLite", "trame", "VTK"],
  },
];

export type ResearchItem = {
  title: string;
  program: string;
  institution: string;
  dates: string;
  question: string;
  methods: string[];
  outcome: string;
  collaborators?: string;
  slug?: string;
};

export const research: ResearchItem[] = [
  {
    title: "Community Health Worker notes and emergency department readmission",
    program: "Motorola Solutions Foundation Scholars Program, with the Sinai Urban Health Institute",
    institution: "DePaul Center for Data Science",
    dates: "Jan 2025 – Nov 2025",
    question:
      "Can the free-text resource notes Community Health Workers write after discharge, about needs like food and transportation, add signal to models of 30-day ED readmission?",
    methods: [
      "Converted categorical resource fields into per-patient indicators and computed readmission rates by need category.",
      "Measured association between documented resource interventions and readmission with Yule's Q.",
      "Used a large language model to generate synthetic resource notes, to study how estimates behave as the sample grows.",
    ],
    outcome:
      "Poster presented at the Chicago Area Undergraduate Research Symposium, 19 April 2025. Of 2,177 patients, 441 had a resource note; early results point to lower readmission when an identified need was met, with the small-sample caveats stated in the work.",
    collaborators:
      "With Ankita Mishra, Navika Maglani, Charmi Patel, Daniela Raicu, Kelly McCabe, Jacob Furst and Roselyne Tchoua.",
    slug: "chw-readmission",
  },
  {
    title: "Secure access for a multi-user visualization platform",
    program: "Visual Informatics and Data Analytics (VIDA) Lab",
    institution: "DePaul University",
    dates: "Sept 2023 – Sept 2026",
    question:
      "How do you let many researchers share one browser-based machine learning visualization platform while keeping their sessions and private modules isolated?",
    methods: [
      "A JWT authentication and authorization server in Django REST Framework.",
      "Token-based access control, session isolation and authenticated proxy layers in front of trame/VTK visualization services.",
    ],
    outcome: "Authentication workflows (login, refresh, unauthorized access) built, validated and integrated into the platform.",
    slug: "neurobazaar",
  },
];

export const education = {
  school: "DePaul University",
  place: "Chicago, IL",
  degree: "Bachelor of Science in Computer Science",
  minor: "Minor in Data Science",
  graduation: "Expected June 2027",
  honors: ["Dean's List"],
  coursework: [
    "Data Structures",
    "Algorithms",
    "Database Systems",
    "Object-Oriented Programming",
    "Distributed Systems",
    "Software Testing",
    "Discrete Math",
    "Computer Systems",
    "Data Analysis and Regression",
  ],
  activities: [
    { name: "Upsilon Pi Epsilon", note: "Computing honor society" },
    { name: "VIDA Lab", note: "Visual Informatics and Data Analytics research group" },
    { name: "Computer Science Society", note: "Student organization" },
  ],
};

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "TypeScript", "Java", "SQL", "R", "Scala", "C", "Assembly"] },
  {
    group: "AI and machine learning",
    items: ["scikit-learn", "Large language models", "BERT", "Random forests", "K-means and PCA", "Model Context Protocol"],
  },
  {
    group: "Data science and statistics",
    items: ["pandas", "NumPy", "Regression modelling", "ANOVA", "SAS", "Jupyter"],
  },
  { group: "Visualization", items: ["Matplotlib", "Plotly", "VTK", "trame", "three.js / WebGL"] },
  {
    group: "Software engineering",
    items: ["Django", "Django REST Framework", "JWT auth", "React", "Vite", "Web Workers", "Playwright"],
  },
  { group: "Data stores", items: ["SQLite", "MongoDB", "SQL databases"] },
  { group: "Tools and platforms", items: ["Git and GitHub", "GitHub Actions", "Linux", "UTM", "Raspberry Pi", "Excel"] },
];
