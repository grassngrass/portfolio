export interface Project {
  id: string;
  index: string;
  name: string;
  hook: string;
  narrative: string;
  specs: string;
  stack: string[];
  github: string;
  live?: string;
  badge?: string;
}

export const projects: Project[] = [
  {
    id: "yatralink",
    index: "01",
    name: "YatraLink",
    hook: "a digital safety net for travellers",
    narrative:
      "Being a tourist shouldn't mean being untraceable when something goes wrong. YatraLink issues tamper-proof digital IDs on a blockchain, watches geo-fenced zones across 30+ cities, and flags anomalies as they happen — built to keep an eye on 50,000 travellers at once without blinking. It took our team to the Smart India Hackathon 2025 finals.",
    specs: "30+ CITIES · 50K MONITORED · 99.9% DETECTION",
    stack: ["TypeScript", "Next.js", "Blockchain", "AI"],
    github: "https://github.com/grassngrass/yatra-link",
    badge: "SIH '25 FINALIST",
  },
  {
    id: "event-stream",
    index: "02",
    name: "Real-Time Event Streaming Backend",
    hook: "a pub/sub engine in pure Go",
    narrative:
      "I wanted to know what it actually takes to fan one message out to ten thousand listeners without falling over, so I built it from scratch. Worker pools handle the fan-out, a TTL ring buffer keeps hot messages cheap, token buckets keep noisy clients polite, and Prometheus watches everything. Zero external dependencies — every moving part is mine.",
    specs: "10K+ CONCURRENT SUBSCRIBERS · 0 DEPENDENCIES",
    stack: ["Go", "WebSockets", "Prometheus"],
    github: "https://github.com/grassngrass/real-time-event-stream",
  },
  {
    id: "warehouse-copilot",
    index: "03",
    name: "Warehouse Copilot",
    hook: "ask a warehouse questions in plain English",
    narrative:
      "'How much of item X is left in the Chennai unit?' shouldn't require a database admin. This copilot turns natural language into SQL through a RAG pipeline grounded in live inventory data, so answers come from what's actually on the shelves — and it gets the intent right 98% of the time. Built during my internship, dashboard included.",
    specs: "98% QUERY-INTENT ACCURACY",
    stack: ["Python", "LLM", "RAG", "FastAPI", "React"],
    github: "https://github.com/grassngrass",
  },
  {
    id: "bert-classifier",
    index: "04",
    name: "BERT Ticket Classifier",
    hook: "support tickets that route themselves",
    narrative:
      "A fine-tuned BERT model reads every incoming ticket, decides what it's about and how urgent it is, and sends it to the right queue — 99 times out of 100 it's right. FastAPI serves the model, PostgreSQL remembers everything, and a TypeScript frontend keeps humans in the loop.",
    specs: "99% CLASSIFICATION ACCURACY",
    stack: ["Python", "BERT", "FastAPI", "PostgreSQL", "TypeScript"],
    github: "https://github.com/grassngrass",
  },
  {
    id: "archflow",
    index: "05",
    name: "Archflow",
    hook: "a whiteboard everyone draws on at once",
    narrative:
      "Real-time collaboration is a deceptively hard problem. Archflow syncs strokes across users through a Go backend, persists every board in PostgreSQL, and ships through a Dockerised GitHub Actions pipeline. Built partly to draw, mostly to learn what 'real-time' really costs.",
    specs: "LIVE MULTI-USER SYNC · CI/CD PIPELINE",
    stack: ["Go", "React", "TypeScript", "PostgreSQL", "Docker"],
    github: "https://github.com/grassngrass",
  },
];
