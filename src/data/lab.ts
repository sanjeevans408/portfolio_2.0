import { projects, type Project } from "./projects";
import { skillCategories } from "./skills";

export const CARD_ACCENTS = ["#65f5e2", "#ab9bff", "#ff7f9f", "#ffcc66", "#73d5ff", "#f0a3ff"];

export const categories = {
  fullstack: "Full stack",
  ai: "AI",
  realtime: "Real-time",
  ml: "Analytics",
  tools: "Tools",
};

export type Study = {
  problem: string;
  steps: [string, string][];
  brief: string;
  options: [string, string][];
};

export const studies: Record<string, Study> = {
  assetflow: {
    problem: "Teams need to keep asset records in sync while restricting who can view and change them.",
    steps: [
      ["React + Vite", "The dashboard presents asset data and sends changes to the API."],
      ["FastAPI", "Asynchronous endpoints authenticate JWTs and enforce role-based access."],
      ["SQLAlchemy", "The data layer maps asset records to database operations."],
      ["WebSocket", "Notifications bring changes back to connected clients."],
    ],
    brief:
      "An inventory team needs restricted access and live change alerts. Which architecture covers both?",
    options: [
      [
        "FastAPI with RBAC and WebSockets",
        "The API checks user permissions, then WebSockets deliver live notifications to connected clients.",
      ],
      [
        "React route guards and polling",
        "Route guards affect the interface. The server still needs to enforce permissions.",
      ],
      [
        "JWTs with a nightly export",
        "Tokens can establish identity, but nightly exports cannot deliver live changes.",
      ],
    ],
  },
  "nemo-ai-chatbot": {
    problem: "People should be able to read an AI response as it arrives, even on a small screen.",
    steps: [
      ["JavaScript", "The mobile-first chat UI submits a message and displays incoming text."],
      ["Flask", "The Python backend handles the conversation and sends the model request."],
      ["NVIDIA NIM", "The language model generates a response."],
      ["SSE", "Server-sent events deliver incremental text back to the chat."],
    ],
    brief:
      "A mobile chatbot sends one prompt at a time. How can the browser show the answer as the model generates it?",
    options: [
      [
        "Flask with an SSE stream",
        "Server-sent events carry partial output over one open response so text can appear immediately.",
      ],
      ["A single JSON response after generation", "The browser has to wait for the entire answer."],
      [
        "An hourly background task",
        "Scheduled tasks are useful for batch work, but cannot stream the current reply.",
      ],
    ],
  },
  "pingback-realtime-chat": {
    problem: "Groups need instant two-way messaging with saved history and live delivery indicators.",
    steps: [
      ["Browser", "JavaScript sends messages and updates the group conversation."],
      ["Flask-SocketIO", "Socket events carry live messages between the server and connected users."],
      ["MongoDB Atlas", "Chat records persist beyond a single connection."],
    ],
    brief: "A group chat needs instant two-way updates and persistent messages. Which stack fits?",
    options: [
      [
        "Flask-SocketIO and MongoDB Atlas",
        "Socket events carry messages both ways. MongoDB stores them across sessions.",
      ],
      [
        "SSE and session storage only",
        "SSE carries server updates in one direction. Session storage does not provide shared history.",
      ],
      [
        "A WebSocket with in-memory state only",
        "Messages arrive instantly, but the server loses its history on restart.",
      ],
    ],
  },
  "ipl-win-predictor": {
    problem:
      "An educational sports analytics dashboard needs to make historical cricket data and simulation results understandable.",
    steps: [
      ["Pandas + NumPy", "Prepare historical match records for analysis in Python."],
      ["ML ensemble", "XGBoost and Random Forest form the ensemble."],
      ["Simulation", "Monte Carlo simulation explores more than 10,000 scenarios per match."],
      ["Dashboard", "The interactive HTML view presents the educational analysis."],
    ],
    brief:
      "A class wants to explore a historical dataset in Python. Which pair supports tabular cleaning and numerical operations?",
    options: [
      [
        "Pandas and NumPy",
        "Pandas works with named columns and rows. NumPy provides efficient numerical arrays.",
      ],
      ["React and Vite", "These build a browser interface, but do not clean Python datasets."],
      ["JWT and SQLAlchemy", "Authentication and persistence do not cover numerical analysis."],
    ],
  },
  "web-scraper-extract01": {
    problem:
      "A visitor needs to extract web data and move it into a spreadsheet without installing a desktop tool.",
    steps: [
      ["Browser UI", "The HTML and JavaScript interface collects a URL."],
      ["ScraperAPI", "The API retrieves data for the browser-based tool."],
      ["CSV export", "The interface turns results into a downloadable table."],
    ],
    brief:
      "A research team needs a browser-based extraction tool and a spreadsheet-friendly download. What should you choose?",
    options: [
      [
        "ScraperAPI and CSV export",
        "The API retrieves content, and CSV preserves rows and columns in a portable file.",
      ],
      ["Screenshots and PDF export", "Images preserve appearance, but lose editable rows and columns."],
      [
        "A static table with local storage",
        "Local storage retains data but does not fetch or export new records.",
      ],
    ],
  },
  "gym-management-system": {
    problem: "A gym needs membership management, an admin dashboard and integrated payments in one app.",
    steps: [
      ["React", "Responsive views support members and administrators."],
      ["Node.js", "The server handles membership and authorization logic."],
      ["MongoDB", "The database stores membership records."],
      ["Stripe", "The payment integration processes membership payments."],
    ],
    brief: "A gym needs persistent memberships, admin access and online payments. Which combination fits?",
    options: [
      [
        "Node.js, MongoDB and Stripe",
        "The backend controls access, the database stores memberships and Stripe handles payments.",
      ],
      ["React and browser storage", "Local browser state cannot serve as a shared membership database."],
      [
        "A hosted checkout link alone",
        "Checkout can collect payment but does not provide the admin or membership system.",
      ],
    ],
  },
};

export const modules = [
  ...skillCategories.slice(0, 3),
  {
    ...skillCategories[3],
    category: "AI & ML",
    skills: skillCategories[3].skills.filter((s) => !s.name.includes("Pandas")),
  },
  {
    category: "Data analytics",
    skills: [
      ...skillCategories[3].skills
        .filter((s) => s.name.includes("Pandas"))
        .flatMap((s) => s.name.split(" / ").map((name) => ({ name }))),
      ...skillCategories[4].skills.filter((s) => s.name === "Streamlit"),
    ],
  },
  {
    ...skillCategories[4],
    category: "DevOps & tools",
    skills: skillCategories[4].skills.filter((s) => s.name !== "Streamlit"),
  },
];

export const applications: Record<string, string> = {
  "React.js":
    "A component library for building interactive views, from asset tables to membership dashboards.",
  "JavaScript (ES6+)":
    "The browser language behind live chat events, streamed text and downloadable CSV files.",
  TypeScript: "Static types catch mismatches between API responses and UI components during development.",
  "Tailwind CSS":
    "Utility classes keep spacing, colors and responsive layouts consistent across components.",
  "HTML5 / CSS3": "Semantic markup and responsive styles structure accessible browser interfaces.",
  "Node.js": "A JavaScript server runtime for implementing application logic and integrating services.",
  Flask: "A Python web framework for connecting browser requests to model APIs and live chat services.",
  FastAPI: "A Python framework for typed, asynchronous REST endpoints and WebSocket connections.",
  "REST APIs": "HTTP endpoints let clients retrieve and update records through a defined interface.",
  "WebSockets / SSE":
    "WebSockets enable two-way live events. SSE streams incremental server updates to a browser.",
  Python: "A programming language for web services, automation, numerical analysis and machine learning.",
  "MongoDB Atlas": "A managed document database for persisting data such as group conversations.",
  MySQL: "A relational database for querying structured records with SQL.",
  PostgreSQL: "A relational database for transactional applications and complex SQL queries.",
  SQLAlchemy: "A Python toolkit that maps application objects to relational database queries.",
  LangChain: "A framework for connecting language models to data retrieval and multi-step workflows.",
  "NVIDIA NIM API": "A model inference interface that lets a backend request generated text.",
  "RAG Pipelines":
    "Retrieval-augmented generation supplies relevant documents to a model before it responds.",
  "Scikit-learn": "Python tools for training, preprocessing and evaluating machine learning models.",
  XGBoost: "A gradient boosting library used for models on structured datasets.",
  Pandas:
    "A Python library for cleaning tabular data, grouping records and exploring historical match datasets.",
  NumPy:
    "Numerical arrays and vectorized calculations support efficient data analysis and simulations in Python.",
  "Prompt Engineering":
    "Designing instructions and examples to guide the structure and scope of AI responses.",
  "Git / GitHub":
    "Version control and code hosting for reviewing changes and collaborating on repositories.",
  Docker: "Containers package an application with its dependencies for consistent environments.",
  "n8n Automation": "A workflow tool for connecting triggers, APIs and repetitive tasks.",
  Render: "An application hosting platform for deploying services such as a real-time chat backend.",
  Streamlit: "A Python framework for turning data analysis scripts into interactive dashboards.",
  "GitHub Pages": "Static hosting for browser-based interfaces and project demos.",
};

export function related(skill: string, list: Project[] = projects) {
  const matches: Record<string, number[]> = {
    "React.js": [1, 6],
    "JavaScript (ES6+)": [2, 3, 5],
    "HTML5 / CSS3": [3, 5],
    "REST APIs": [1],
    "WebSockets / SSE": [1, 2, 3],
    "GitHub Pages": [5],
    Render: [1, 2, 3, 6],
    "Git / GitHub": projects.filter((p) => p.github).map((p) => p.id),
  };
  return list.filter((p) => matches[skill]?.includes(p.id) || p.tech.includes(skill));
}
