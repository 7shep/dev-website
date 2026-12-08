import ProjectCollage from "./ProjectCollage";

export type Project = {
  category: string;
  title: string;
  image: string;
  alt: string;
  url?: string;
  github?: string;
  description: string;
  problem: string;
  role: string;
  stack: string[];
  cover: "flow" | "grid" | "contour" | "code";
  /** "contain" shows a logo whole instead of cropping it to fill the frame. */
  imageFit?: "cover" | "contain";
  /** A demo video shown in the project note in place of the image. */
  video?: { src: string; poster: string; label: string };
};

const projects: Project[] = [
  {
    category: "Queen's Web Development Club",
    cover: "grid",
    title: "QWeb.dev",
    image: "./assets/qweb-logo.webp",
    imageFit: "contain",
    alt: "QWeb logo: a blue-to-green Q beside <web>",
    url: "https://qweb.dev",
    github: "https://github.com/queens-web-development-club/qweb-main-2026",
    description:
      "Official website for Queen's Web Development Club, a student-run organization that teaches web development and hosts hackathons.",
    problem:
      "The club needed a full overhaul of its website to make it modern, responsive, and better at showcasing its events, projects, and resources for students interested in web development.",
    role: "Revamped the entire site alongside one other club member. I owned the backend architecture and database design, and built the front end with React and Tailwind CSS.",
    stack: ["TypeScript", "React 19", "Tailwind CSS", "Vite", "Supabase"],
  },
  {
    category: "Voice-Driven Generative UI · Open-Source Fork",
    cover: "flow",
    title: "Brain",
    image: "./assets/brain-ask-view.jpg",
    alt: "Brain's Ask view: a readiness ring, countdowns and weak topics built for the question 'How ready am I for my stats final?'",
    video: {
      src: "./assets/brain-generative-ui.mp4",
      poster: "./assets/brain-generative-ui-poster.jpg",
      label: "Demo: asking Brain a question, the dashboard it builds, and switching between its three layouts",
    },
    github: "https://github.com/7shep/newbrain",
    description:
      "I gave my fork of Brain, a local Markdown notes app, a UI that builds itself from my voice. I ask a question out loud (or type it), and Brain lays out a dashboard for that exact question from my own notes, with no page designed in advance.",
    problem:
      "An answer about my notes shouldn't be a wall of text. Each spoken or typed question gets its own view: progress rings and bars computed from real numbers in my notes (6 of 8 midterm questions redone is 75%), live countdowns to exams that turn amber inside 48 hours, reminders I can add to today's tasks in one click, and links to the exact notes behind the answer.",
    role:
      "Brain started as Zac Finkelstein's open-source project (github.com/zacfink/brain); the note format, the local app and its AI chat are his work. I added the voice-driven generative UI on top: a mic button that connects my voice-controls listener and sends what I say to every open Brain tab; the generated Ask view with its stat cards, rings, bars, countdowns, related notes, reminders and mood tint; and three layouts switchable in Settings (a bento grid, a full-width spread, and a hub). One skill file shapes every view, spoken or typed, so changing how it builds dashboards means editing one Markdown file. The model can only read my notes, and the server re-checks everything it returns before anything is drawn.",
    stack: ["Python", "JavaScript", "HTML / CSS", "Markdown"],
  },
  {
    category: "Agent Tooling · Open Source",
    cover: "code",
    title: "MCP-Linter",
    image: "./assets/mcp-lint-success.png",
    imageFit: "contain",
    alt: "Bar chart: fixing what mcp-lint flags took agent task success from 53% to 98% across 15 held-out tasks",
    url: "https://pypi.org/project/mcp-linter/",
    github: "https://github.com/7shep/mcp-linter",
    description:
      "Open-source Python CLI that lints MCP servers against Anthropic's tool-design principles: vague descriptions, oversized responses, opaque IDs, unhelpful errors and overlapping tools. Each server gets a token-weighted score, and a fixing proxy repairs problems without forking the server.",
    problem:
      "Tools built like developer APIs can flood an agent's context or fail without saying how to fix the call. Across 18 official and third-party servers, it found Microsoft's markitdown-mcp returning ~87,000 tokens for a single file, over three times Claude Code's cap. Behind the fixing proxy, agent success on 15 held-out tasks rose from 53% to 98%.",
    role: "Sole developer. Built the static and probe rules, scoring, fixing proxy and eval harness, then extended it toward MCP security: hidden-text detection, a tool lockfile against rug pulls, and install-pinning checks.",
    stack: ["Python", "MCP SDK", "Anthropic API", "GitHub Actions", "PyPI"],
  },
  {
    category: "AI Design Tool",
    cover: "flow",
    title: "Universal: AI Art Director",
    image: "./assets/universal.png",
    alt: "Universal AI art director interface",
    url: "https://style.alexshepherd.dev",
    github: "https://github.com/7shep/universal",
    description:
      "Open-source AI art director for React interfaces built with coding agents. Universal turns project discovery into an approved creative brief, a concrete art direction, and a versioned design plan before reviewing the finished implementation.",
    problem:
      "Coding agents can produce functional interfaces while repeatedly falling back to generic layouts, arbitrary gradients, and weak visual hierarchy. Universal adds design direction and critique to the workflow so creative intent survives implementation.",
    role: "Main developer, this project is open-source and actively maintained.",
    stack: ["TypeScript", "React 19", "Node.js", "MCP SDK", "Vite", "pnpm"],
  },
  {
    category: "MLB Machine Learning",
    cover: "contour",
    title: "Prospect Predictor",
    image: "./assets/baseball.jpg",
    alt: "baseball prospect analytics dashboard",
    url: "https://prospectpredictor.alexshepherd.dev",
    description:
      "XGBoost regression model that predicts future MLB WAR for minor league prospects by aggregating Statcast pitch-level data and age-adjusted minor league stats into an interactive comparison dashboard.",
    problem:
      "Prospect evaluation relies on subjective scouting grades and siloed statistics that ignore age-adjusted performance curves. This tool replaces gut feel with an objective, data-driven model trained on historical player trajectories.",
    role: "Sole developer.",
    stack: [
      "Python",
      "XGBoost",
      "scikit-learn",
      "pandas",
      "FastAPI",
      "React 19",
      "Tailwind CSS",
      "Vite",
      "Render",
    ],
  },
];

export default function Projects() {
  return <ProjectCollage projects={projects} />;
}
