import { asset } from "@/lib/site";

// The project database. To add a project, append one object; the home page, /projects,
// the case-study route and the technical map all read from this list.

export const categories = [
  "AI & Machine Learning",
  "Robotics & Intelligent Systems",
  "Data Science",
  "Software Engineering",
  "Research",
] as const;
export type Category = (typeof categories)[number];

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  year: string;
  status: string;
  categories: Category[];
  featured: boolean;
  tech: string[];
  repo?: string;
  demo?: string;
  /** PDFs shown as buttons in the project window (sources and build script in /latex). */
  documents?: { label: string; href: string }[];
  /** Image (or poster frame) shown in the project window; `video` makes it a silent looping clip. */
  media?: { src: string; alt: string; caption: string; width: number; height: number; video?: string; href?: string };
  /** Card content, written for readers with no technical background. */
  /** Optional project logo (e.g. the app's own favicon); falls back to `icon`. */
  logo?: string;
  icon: "city" | "health" | "chart3d" | "agent" | "stocks" | "bike" | "plant";
  plain: string;
  flow?: string[];
  facts: { title: string; list?: string[]; table?: [label: string, value: string][] };
  tags: string[];
  /** Case-study content. Projects without it get a card but no detail page. */
  study?: {
    problem: string;
    approach: string[];
    architecture?: { flow: string[]; notes: string[] };
    contributions: string[];
    results: string[];
    caveats?: string[];
  };
};

const gh = (repo: string) => `https://github.com/minhnguyen3001/${repo}`;

export const projects: Project[] = [
  {
    slug: "cuecordia",
    icon: "agent",
    logo: asset("/projects/cuecordia-logo.svg"),
    plain:
      "Tell a simulated home robot where to go by talking, pointing and looking. It combines all three, drives when it's sure, and asks you when your words and gestures disagree. Try it free in your browser.",
    facts: {
      title: "What it does",
      list: [
        "Understands what you say, where you point and where you look",
        "Drives when your cues agree, asks when they don't",
        "Navigates a simulated home with ROS 2 and Nav2",
      ],
    },
    tags: ["ROS 2", "Nav2", "Python", "MediaPipe", "Sensor fusion"],
    title: "Cuecordia",
    tagline: "A home robot that acts when your words, pointing and gaze agree",
    summary:
      "A simulated home robot that understands what you say, where you point and where you look. Each cue becomes a probability over the house's nine places, weighted by how reliably it was sensed. The robot then goes, asks a clarifying question or declines, and drives with ROS 2 Nav2 in Gazebo.",
    year: "2026",
    status: "Live demo, in active development",
    categories: ["Robotics & Intelligent Systems", "AI & Machine Learning", "Software Engineering"],
    featured: true,
    tech: ["Python", "ROS 2 Jazzy", "Nav2", "SLAM Toolbox", "Gazebo Harmonic", "NumPy", "MediaPipe", "JavaScript", "Web Speech API", "Docker", "pytest"],
    repo: gh("Cuecordia"),
    demo: "https://minhnguyen3001.github.io/Cuecordia/",
    media: {
      src: asset("/projects/cuecordia.jpg"),
      video: asset("/projects/cuecordia.webm"),
      width: 880,
      height: 562,
      alt: "Animated demo of Cuecordia: a floor plan where the robot heads to a table the user points at, then asks which table was meant",
      caption:
        "Recorded from the live demo: “go to the nearest table” leaves the robot unsure, pointing makes it go, and saying “west” while pointing east makes it ask which one.",
    },
    study: {
      problem:
        "A home robot told “go over there” has to combine words, gestures and gaze that are each noisy and sometimes contradict each other. Acting on a wrong guess is worse than asking. Cuecordia decides when to act and when to ask.",
      approach: [
        "Each cue becomes a probability for each of the nine places in the house. A place named in speech gets 90%; pointing and gaze score places by their angle from the pointing line (Gaussian, σ 15° and 30°).",
        "Fusion weights each cue by how reliably it was sensed (speech 1, pointing 1, gaze 0.5), then applies rules in order: stop words win, a words-versus-pointing conflict triggers a question, and the robot only goes when the best place is at least 70% likely and 30 points ahead of the next.",
        "All decision logic is a plain Python package with no ROS, so it tests in under a second. ROS 2 nodes wrap it, and the website runs a JavaScript port checked against the Python on 682 shared test cases.",
        "Navigation uses Nav2 with AMCL on a known map, or SLAM Toolbox mapping live, in a Gazebo Harmonic home with moving pedestrians, all inside one Docker image.",
      ],
      architecture: {
        flow: ["Speech, pointing, gaze", "Per-cue probabilities", "Confidence-weighted fusion", "Go / Ask / Won't act", "Nav2 drives the Gazebo robot"],
        notes: [
          "Every threshold lives in one config file shared by the Python library, the ROS nodes and the website.",
          "Each observation carries availability and confidence, so fusion always knows what is missing and how much to trust the rest.",
          "Navigation is scored on Gazebo's ground-truth pose, because in an early run Nav2 reported success 8.1 m from the goal.",
        ],
      },
      contributions: [
        "Sole author of the repository (all commits).",
        "Perception and fusion library, ROS 2 packages (robot description, world, navigation, perception), the interactive website and its JavaScript port, the Docker environment, tests and experiments.",
      ],
      results: [
        "Live interactive demo on GitHub Pages: type or speak an instruction, choose a hand gesture and gaze, or turn on your webcam (MediaPipe hand and face landmarks run in the browser).",
        "Nav2 tour of all nine places on the known map: 9 of 9 reached in two runs, 0 collisions. With live SLAM mapping: 9 of 9 and 7 of 9.",
        "SLAM map precision 0.989 against the ground-truth map after one tour.",
        "pytest suites for perception, fusion and navigation metrics, plus JavaScript parity tests over 682 shared cases; the site's deploy fails if the port drifts from the Python.",
      ],
      caveats: [
        "Simulation only: pedestrians are moving boxes, and gesture and gaze data are synthetic.",
        "Intent-recognition accuracy (does fusion beat single cues?) is the next study and is not measured yet. Navigation runs are few, one or two per condition.",
        "With pedestrians that don't step aside, the robot got boxed in and reached 1 of 9 places.",
      ],
    },
  },
  {
    slug: "ptah",
    icon: "city",
    logo: asset("/projects/ptah-logo.svg"),
    plain:
      "Pick almost any city on Earth, redesign its real streets in 3D, and watch thousands of simulated people change how they get around. Runs free in your browser.",
    facts: {
      title: "What you can do",
      list: [
        "Open 8 ready-made cities instantly, or search any place",
        "Redesign roads, buildings, zoning and transit",
        "Compare traffic, housing and access before and after",
      ],
    },
    tags: ["TypeScript", "React", "three.js", "Web Workers", "OpenStreetMap"],
    title: "Ptah",
    tagline: "A real-world city simulator that runs in the browser",
    summary:
      "Search almost any place on Earth, walk its real streets in 3D, redesign them, and watch thousands of simulated people drive, cycle, walk and ride transit through your plan.",
    year: "2026",
    status: "Live, in active development",
    categories: ["Robotics & Intelligent Systems", "Software Engineering"],
    featured: true,
    tech: ["TypeScript", "React", "three.js / WebGL2", "Web Workers", "Vite", "OpenStreetMap", "Playwright", "GitHub Actions"],
    repo: gh("Ptah"),
    demo: "https://minhnguyen3001.github.io/Ptah/",
    media: {
      src: asset("/projects/ptah.jpg"),
      video: asset("/projects/ptah.webm"),
      width: 960,
      height: 570,
      alt: "Animated aerial view of Chicago's Loop in Ptah, with streets coloured by simulated traffic",
      caption: "Chicago's Loop with the simulation running: the camera orbits, zooms down to street level, then pulls back out (clip sped up 1.6×). Streets are coloured by traffic, green flowing to red jammed. Recorded from the live demo.",
    },
    study: {
      problem:
        "Seeing how a change to a real neighbourhood would play out, such as a new road, a bus line or a rezoned block, usually takes specialist software, licensed data and a server. Ptah asks how far you can get with open data, a browser and no backend at all.",
      approach: [
        "Real geography comes from OpenStreetMap (via Overpass), OpenFreeMap vector tiles and AWS terrain tiles, cached in the browser and parsed off the main thread.",
        "The real city is immutable. A plan is a list of edits applied on top, so Original vs Proposed is one click, undo/redo is free, and a share link is just the compressed edit list.",
        "An agent simulation runs in a Web Worker: a directed road graph with A* routing, time-of-day trip demand, mode choice per region, car-following with signal stop lines and queue spill-back, generated bus routes with boarding, and trains on real rail.",
        "Rendering uses three.js. Buildings, roads and areas are merged into a few pickable meshes, agents are instanced, and an adaptive quality controller trades resolution and shadows for frame rate.",
      ],
      architecture: {
        flow: [
          "Open geodata (OSM, vector tiles, terrain)",
          "World model, immutable",
          "Edit list (your plan)",
          "Simulation in a Web Worker",
          "3D / 2D renderer and impact dashboard",
        ],
        notes: [
          "src/sim has no three.js or DOM imports, so the simulation can move to a worker or a server unchanged.",
          "Every building records where its height and use came from (measured, from floor count, estimated or edited).",
          "Deterministic seeded randomness keeps simulation tests reproducible.",
        ],
      },
      contributions: [
        "Sole author of the repository (all commits). Built with the assistance of Claude Code, as the project README states.",
        "Product scope, simulation model, rendering pipeline, data pipeline for eight pre-built featured cities, and the test and CI setup.",
      ],
      results: [
        "Live and free to use on GitHub Pages, with $0 hosting.",
        "About 10,000 lines of TypeScript across 44 modules in geo, sim, project, render and ui layers.",
        "Unit tests for geometry, vector tiles, walking network, share links and simulation; Playwright smoke, performance and mobile tests; CI builds and tests every push.",
        "Eight featured cities load instantly from pre-built packs: Chicago, Manhattan, Saigon, Amsterdam, Shibuya, San Francisco, Hong Kong and London.",
      ],
      caveats: [
        "Simulation results are illustrative, not forecasts. The population is synthetic and travel habits per country are assumptions.",
      ],
    },
  },
  {
    slug: "chw-readmission",
    media: {
      src: asset("/projects/caurs-2025-poster.jpg"),
      href: asset("/docs/caurs-2025-poster.pdf"),
      width: 2400,
      height: 2060,
      alt: "Research poster: Leveraging Community Health Worker notes to supplement tabular features and improve the classification of emergency department readmissions",
      caption: "Poster presented at the Chicago Area Undergraduate Research Symposium, 19 April 2025. Click to open the PDF.",
    },
    icon: "health",
    plain:
      "Community health workers note what patients need, like food or a ride. This research asked whether those notes can predict who returns to the ER within a month.",
    facts: {
      title: "What we found",
      table: [
        ["Patients studied", "2,177"],
        ["Had a needs note", "441"],
        ["Readmitted (food group)", "23%"],
        ["Presented at", "CAURS 2025"],
      ],
    },
    tags: ["Python", "pandas", "LLMs", "Statistics"],
    title: "Health-worker notes and ER readmissions",
    tagline: "Research on social needs and 30-day emergency department readmission",
    summary:
      "With the Sinai Urban Health Institute, I studied whether Community Health Worker resource notes about food and transportation needs carry signal for predicting 30-day readmission, and used an LLM to generate synthetic notes where real ones were sparse.",
    year: "2025",
    status: "Research, presented at CAURS 2025",
    categories: ["Research", "AI & Machine Learning", "Data Science"],
    featured: true,
    tech: ["Python", "pandas", "Jupyter", "Hugging Face Transformers", "Large language models", "Yule's Q"],
    repo: gh("SUHI_Synthetic"),
    documents: [
      { label: "Poster", href: asset("/docs/caurs-2025-poster.pdf") },
      { label: "Abstract", href: asset("/docs/caurs-2025-abstract.pdf") },
    ],
    study: {
      problem:
        "Thirty-day ED readmission is a key quality measure. Community Health Workers follow up with patients after discharge and write free-text notes, but those notes are sparse, inconsistently structured and unlabelled, so earlier predictive models left them out.",
      approach: [
        "Converted categorical resource fields (food and transportation, resourced or not) into per-patient binary indicators, grouped by patient record.",
        "Built frequency tables and readmission rates for each social-determinants category, focusing on food and transportation, the best-represented needs.",
        "Used Yule's Q to measure the strength and direction of association between a documented resource note and 30-day readmission.",
        "Prototyped LLM-generated synthetic resource notes from a small set of real examples, to test how stable the Yule's Q estimate is as sample size grows.",
      ],
      contributions: [
        "Analysis notebooks for resource-note counting, readmission rates and Yule's Q (Notes_Counter.ipynb).",
        "The synthetic-note generation prototype (SyntheticDataCreate.ipynb).",
        "Research abstract and poster for CAURS 2025.",
      ],
      results: [
        "Of 2,177 patients, 441 had at least one resource note from a CHW.",
        "Among patients with a food resource note, about 23% (21 of 91) were readmitted.",
        "Across categories, patients whose identified need was met tended to be readmitted less than those whose need was identified but not met.",
        "Presented at the Chicago Area Undergraduate Research Symposium, 19 April 2025.",
      ],
      caveats: [
        "The food subset produced a Yule's Q of −1.0 from a very small, imbalanced group (3 patients in one cell). It is a preliminary signal, not a stable effect size.",
        "Patient data is not included in the repository.",
      ],
    },
  },
  {
    slug: "neurobazaar",
    icon: "chart3d",
    plain:
      "A website where researchers explore big scientific datasets as live charts and 3D views. I built its sign-in and security, so many people can use it at once.",
    facts: {
      title: "What I built",
      list: [
        "Secure sign-in with tokens that expire on their own",
        "A private, separate session for every user",
        "Protection for services that talk to each other",
      ],
    },
    tags: ["Python", "Django", "JWT", "VTK", "trame"],
    title: "Neurobazaar",
    tagline: "A browser-based scientific visualization platform, and the security layer around it",
    summary:
      "VIDA Lab's platform for interactive, data-driven visualization: Django and MongoDB behind it, trame and VTK rendering in the browser. My main contribution was its JWT authentication and session isolation.",
    year: "2023–2026",
    status: "Under development",
    categories: ["Software Engineering", "Research"],
    featured: true,
    tech: ["Python", "Django", "Django REST Framework", "JWT", "SQLite", "MongoDB", "trame", "VTK", "Vue 3", "Dask"],
    repo: gh("Neurobazaar"),
    study: {
      problem:
        "Researchers need to explore large datasets visually in a browser, together, without one user's session or private modules leaking into another's.",
      approach: [
        "trame and VTK let visualization logic be written in Python and rendered in the browser through vtk.js, with Dask and boost-histogram for larger-than-memory data.",
        "Django manages users, datastores (local filesystem or MongoDB), datasets and workspaces.",
        "A separate JWT authentication and authorization server issues, validates and expires tokens; middleware protects the visualization services and private modules sit behind authenticated proxies.",
      ],
      architecture: {
        flow: ["Browser (Vue 3 + vtk.js)", "JWT auth server (DRF)", "Django app: users, datastores, workspaces", "trame / VTK visualization services"],
        notes: [
          "Token-based access control and per-user session isolation support concurrent users.",
          "The public repository includes a trame histogram app: upload a CSV, pick a column and re-bin it live with a VTK-rendered chart.",
        ],
      },
      contributions: [
        "Designed and implemented the JWT authentication and authorization server in Django REST Framework.",
        "Built and validated login, token refresh and unauthorized-access handling, with credentials stored securely in SQLite.",
        "Integrated JWT middleware into the trame-powered platform and engineered session isolation and secure inter-service communication.",
      ],
      results: ["Authentication workflows validated end to end and integrated into the platform."],
      caveats: [
        "The public repository is an early snapshot of the platform. The authentication server described here comes from the resume and is not part of that snapshot.",
      ],
    },
  },
  {
    slug: "mcp-testing-agent",
    icon: "agent",
    plain:
      "An AI assistant that writes software tests, runs them, finds what is still untested, and repeats until the gaps close.",
    flow: ["Write tests", "Run", "Measure coverage", "Repeat"],
    facts: {
      title: "How it works",
      list: [
        "Opens its own branches and pull requests for every change",
        "Tested against an AI chatbot app built in Java",
        "Final project for DePaul's Software Testing course",
      ],
    },
    tags: ["Python", "MCP", "Java", "Spring Boot", "JUnit"],
    title: "An AI agent that writes tests",
    tagline: "An AI agent that writes tests, reads coverage and closes the gaps",
    summary:
      "A Model Context Protocol server lets a coding agent generate tests, run them, parse JaCoCo coverage and iterate, while handling its own branches and pull requests. It is pointed at an LLM-enabled Spring Boot chatbot.",
    year: "2026",
    status: "Course project, SE 333, Spring 2026",
    categories: ["AI & Machine Learning", "Software Engineering"],
    featured: true,
    tech: ["Python", "FastMCP", "Model Context Protocol", "Java", "Spring Boot", "JUnit 5", "Mockito", "JaCoCo", "Docker"],
    repo: gh("Software_Testing_Automation_Tool"),
    documents: [{ label: "Presentation", href: asset("/docs/covagent-presentation.pdf") }],
    study: {
      problem:
        "Two open questions in one project: can an agent test conventional code well, and how do you test the parts of a system that are themselves driven by an LLM?",
      approach: [
        "A Python MCP server built with FastMCP, served over SSE and connected to VS Code's chat tooling, exposes test-generation and execution tools to the agent.",
        "The agent loops: generate tests, execute, parse the JaCoCo report, target uncovered lines and branches, regenerate.",
        "The GitHub MCP server automates a trunk-based workflow for every change: feature branch, commit, pull request, merge.",
        "The target is a Spring Boot chatbot extended from the course starter, with chat and summarization endpoints and an embedded H2 database, packaged with Docker.",
      ],
      architecture: {
        flow: ["Agent in VS Code chat", "MCP server (FastMCP, SSE)", "Maven + JUnit run", "JaCoCo coverage report", "Next round of tests"],
        notes: ["The GitHub MCP server handles branching, commits and pull requests for each change."],
      },
      contributions: [
        "Final project for DePaul SE 333, Spring 2026, delivered in three sprints: MCP server and agent, chatbot extension, final integration.",
        "API documentation, setup guide, troubleshooting notes and final presentation.",
      ],
      results: ["Delivered and presented as the course final project."],
      caveats: ["The public repository holds documentation and slides; the implementation is not in its public branches."],
    },
  },
  {
    slug: "sp500-analysis",
    icon: "stocks",
    plain:
      "Can you tell a company's industry from its financial numbers alone? I tested it on every S&P 500 company with machine learning.",
    facts: {
      title: "Results",
      table: [
        ["Companies", "502"],
        ["Guess the sector (11 choices)", "38%"],
        ["Pure chance, 11 choices", "9%"],
        ["Growth vs. defensive (2 choices)", "65%"],
      ],
    },
    tags: ["R", "Random forests", "K-means", "PCA"],
    title: "Guessing a company's industry from its numbers",
    tagline: "Can company financials alone tell you what sector a company is in?",
    summary:
      "An end-to-end R analysis of 502 S&P 500 companies: cleaning and winsorizing, K-means with PCA, and decision-tree and random-forest classifiers, ending with an honest look at why sector is hard to predict from financials.",
    year: "2026",
    status: "Complete",
    categories: ["Data Science", "AI & Machine Learning"],
    featured: true,
    tech: ["R", "R Markdown", "K-means", "PCA", "Random forests", "Decision trees", "caret", "pROC"],
    repo: gh("S-P500_Stocks_Analysis"),
    documents: [
      { label: "Report", href: asset("/docs/sp500-report.pdf") },
      { label: "Discussion", href: asset("/docs/sp500-discussion.pdf") },
    ],
    study: {
      problem:
        "Sector labels describe what a company does. Do its financial and firm-level numbers, such as market cap, EBITDA, revenue growth and head count, carry enough signal to recover that label?",
      approach: [
        "Imputed missing values (median, and sector-grouped median for EBITDA) and winsorized numeric features at the 1st and 99th percentiles.",
        "One-hot encoded exchange, country and top states; min-max normalized numeric features.",
        "Chose k = 8 by the elbow method for K-means and projected clusters with PCA against true sectors.",
        "Trained and 5-fold cross-validated a tuned decision tree and random forest on the 11-class problem, then collapsed sectors into Growth vs. Defensive for a binary model.",
      ],
      contributions: ["Sole author: analysis, R Markdown report and written discussion."],
      results: [
        "11-class sector: decision tree 32.99% test accuracy, random forest 38.14%; employee count and EBITDA were the strongest features.",
        "Binary Growth vs. Defensive: random forest 65% accuracy, precision 0.69, recall 0.75, F1 0.72, AUC 0.66.",
        "Clusters grouped companies by size more than by sector: one clear mega-cap tech cluster, and one 180-company cluster mixing industrials, healthcare and consumer firms.",
      ],
      caveats: ["Accuracy is modest by design of the question; the write-up treats that as the finding."],
    },
  },
  {
    slug: "seoul-bike-demand",
    icon: "bike",
    plain:
      "Predicts how many bikes people in Seoul will rent each hour, from the weather and the time of day.",
    facts: {
      title: "What it uses",
      list: ["Temperature, humidity and weather", "Hour of day and holidays", "Regression, adjusted for overlapping factors"],
    },
    tags: ["Regression", "Data analysis"],
    title: "Forecasting Seoul bike rentals",
    tagline: "Forecasting hourly rentals from weather and time",
    summary:
      "A regression model on the Seoul Bike Sharing Demand dataset, using temperature, humidity, weather, time of day and holidays, with multicollinearity adjustments to inform where and when to stage bikes.",
    year: "2024",
    status: "Complete",
    categories: ["Data Science"],
    featured: false,
    tech: ["Regression analysis", "Multicollinearity diagnostics"],
  },
  {
    slug: "automated-watering",
    icon: "plant",
    plain:
      "A small computer that waters plants by itself: sensors check the soil, and a pump runs only when the plants need water.",
    facts: {
      title: "Built from",
      list: ["Raspberry Pi running Python", "Soil-moisture sensors", "A water pump it switches on and off"],
    },
    tags: ["Raspberry Pi", "Python", "Sensors"],
    title: "Automated watering system",
    tagline: "A Raspberry Pi that waters plants when the soil says so",
    summary:
      "An IoT irrigation system built from a Raspberry Pi, soil-moisture sensors, a water pump and Python control scripts, designed to keep soil hydrated without overwatering.",
    year: "2024",
    status: "Complete",
    categories: ["Robotics & Intelligent Systems"],
    featured: false,
    tech: ["Raspberry Pi", "Python", "Soil-moisture sensors", "Pump control"],
  },
];

export const featured = projects.filter((p) => p.featured);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
