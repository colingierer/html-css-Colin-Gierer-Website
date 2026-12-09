// The only file that holds project card content.
// To add a project, add one object to the PORTFOLIO array below.
// Required: id, title, summary, link, tools.
// Optional: howMadeLink (leave "" to hide the button), image, imageAlt (leave "" for no image).
// Card images live in images/. Artifacts live in artifacts/. How-made notes live in how-made/.
const PORTFOLIO = [
  {
    id: "agvalue-tracker",
    title: "AgValue Tracker: Grain Bid Alerts with Approval",
    summary: "Python tracker that pulls six daily USDA cash grain bids (corn and soybeans across six Midwest regions) for a corn and soybean farm and emails a one-page summary. A bid escalates only if it rises 2% or more AND reaches my target sell price; then Claude drafts a sell memo that is sent only after I approve it by email reply. All 4 test cases passed, including ignoring an approval sent from the wrong address.",
    link: "https://github.com/colingierer/agvalue-tracker",
    howMadeLink: "",
    tools: "Claude Code, Claude API, Python, USDA MyMarketNews API, GitHub Actions, AgentMail",
    image: "agvalue.png",
    imageAlt: "Dec. 8 Value Summary email: 6 changed, 0 escalated, with the PDF summary attached"
  },
  {
    id: "agalert-tracker",
    title: "AgAlert Tracker: Daily Security Update Summary",
    summary: "Python tracker that checks Microsoft, Apple, and Google's official update pages for Windows 11, iOS, and Chrome, labels each update New or Previously reported, and emails a one-page PDF to an agricultural IT team. I checked 15 fields against the vendor pages and 12 matched; all 3 misses were severity ratings the tracker assigned that the vendors never published.",
    link: "https://github.com/colingierer/agalert-tracker",
    howMadeLink: "",
    tools: "Claude Code, Python, GitHub Actions, AgentMail, JSON",
    image: "agalert.png",
    imageAlt: "Dec. 8 Alert Summary email: 4 new updates, 2 critical, with the PDF summary attached"
  },
  {
    id: "oral-exam-faculty-portal",
    title: "AI Oral Exam System",
    summary: "Team project (CIS 484) where I was scrum master and built the faculty side with Claude Code. Professors upload course material, a local Llama 3 model writes oral-exam questions from it, and faculty edit, approve, and publish each exam. Includes role-based login with hashed passwords, and the whole system runs offline on the team's Ubuntu server.",
    link: "https://github.com/SidKumaran975/CIS484_26Fap_Team7",
    howMadeLink: "",
    tools: "Claude Code, Python, FastAPI, Llama 3 (Ollama), SQLite, HTML/CSS/JavaScript",
    image: "oral-exam.png",
    imageAlt: "AI Oral Exam landing page with student and faculty login"
  },
  {
    id: "neurep-app",
    title: "NeuRep Workout App",
    summary: "React Native mobile app for logging workouts, setting goals, and reviewing training history. Its AI Trainer tab calls the Claude API for workout coaching and can estimate calories from a photo of a meal. Built with Claude Code.",
    link: "https://github.com/colingierer/NeuRep-APP",
    howMadeLink: "",
    tools: "Claude Code, Claude API, React Native, Expo, JavaScript",
    image: "neurep.png",
    imageAlt: "NeuRep app home screen with workout categories"
  },
  {
    id: "portfolio-site",
    title: "This Portfolio Site",
    summary: "Hand-coded portfolio in plain HTML, CSS, and JavaScript. Project cards are built by script from a single data file, the layout stacks to one column on phones, and the site is hosted on Netlify with a custom domain.",
    link: "https://github.com/colingierer/html-css-Colin-Gierer-Website",
    howMadeLink: "",
    tools: "HTML, CSS, JavaScript, Claude Code, GitHub, Netlify",
    image: "website.png",
    imageAlt: "Home section of colingierer.net"
  },
  {
    id: "database-project",
    title: "Clinic Patient Database",
    summary: "Python command-line app backed by SQLite for a sample health clinic. Four linked tables (guardians, patients, appointments, visit summaries) support adding and searching patients, scheduling appointments, recording visit summaries, and generating reports.",
    link: "https://github.com/colingierer/Python-Database-Project",
    howMadeLink: "",
    tools: "Python, SQLite, SQL",
    image: "database.png",
    imageAlt: "Python code that creates the patient guardians table"
  },
  {
    id: "pc-build",
    title: "Custom PC Build",
    summary: "Built my own desktop PC from parts and have upgraded components over the years.",
    link: "artifacts/pc-build.jpg",
    howMadeLink: "",
    tools: "Hardware assembly, troubleshooting",
    image: "pc-build.jpg",
    imageAlt: "Inside of my PC build with red case fans"
  }
];
