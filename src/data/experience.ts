export interface LogEntry {
  dates: string;
  title: string;
  org: string;
  line: string;
  tags: string[];
}

export const logEntries: LogEntry[] = [
  {
    dates: "MAY 2026 — JUN 2026",
    title: "Software Developer Intern",
    org: "VTELEBYTE, AURANGABAD",
    line: "Built an NL-to-SQL copilot that lets warehouse staff query live inventory in plain English, and a BERT-based system that reads and routes support tickets on its own. Shipped production React/Next.js frontends around both.",
    tags: ["PYTHON", "LLM · RAG", "BERT", "FASTAPI", "NEXT.JS"],
  },
  {
    dates: "APR 2026 — PRESENT",
    title: "General Secretary",
    org: "IEEE COMPUTER SOCIETY, VIT CHENNAI",
    line: "Workshops, hackathons and mentoring for a 200+ member community.",
    tags: ["COMMUNITY", "MENTORING"],
  },
  {
    dates: "JAN 2026 — PRESENT",
    title: "Founding Team Member",
    org: "SYNQRON LABS, CHENNAI",
    line: "Zero-to-one product engineering, plus the unglamorous rest of it — partnerships, growth, and figuring out what to build before building it.",
    tags: ["PRODUCT", "SYSTEMS", "ZERO-TO-ONE"],
  },
  {
    dates: "SEP 2025",
    title: "Volunteer",
    org: "TECHNOVIT — TECHNICAL FEST, VIT CHENNAI",
    line: "Three days, 500+ events, 20,000+ attendees — I helped keep venues running and crowds flowing, with a hand in merch planning and social creatives on the side.",
    tags: ["EVENT OPS", "MARKETING", "PARTNERSHIPS"],
  },
  {
    dates: "JUL 2025 — DEC 2025",
    title: "Business Growth Associate",
    org: "CRFTHQ, INDIA",
    line: "Outreach and partnerships for a ₹92.6Cr+ founder fellowship: 500+ mentors, 25+ campuses, and the operational work of helping founders validate ideas and plan their go-to-market.",
    tags: ["OUTREACH", "PARTNERSHIPS", "OPERATIONS"],
  },
  {
    dates: "JUL 2024 — JUL 2028",
    title: "B.Tech, Electronics & Computer Engineering",
    org: "VIT CHENNAI",
    line: "CGPA 8.5/10, and counting.",
    tags: ["ECM", "CGPA 8.5"],
  },
];
