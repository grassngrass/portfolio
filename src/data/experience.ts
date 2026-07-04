export interface LogEntry {
  /** short channel name shown on the left of the timing diagram */
  channel: string;
  /** "YYYY-MM" — when the signal goes HIGH */
  start: string;
  /** "YYYY-MM" (last month, inclusive) or "present" for ongoing roles */
  end: string;
  dates: string;
  title: string;
  org: string;
  line: string;
  tags: string[];
}

export const logEntries: LogEntry[] = [
  {
    channel: "VTELEBYTE",
    start: "2026-05",
    end: "2026-06",
    dates: "MAY 2026 — JUN 2026",
    title: "Software Developer Intern",
    org: "VTELEBYTE, AURANGABAD",
    line: "Built an NL-to-SQL copilot that lets warehouse staff query live inventory in plain English, and a BERT-based system that reads and routes support tickets on its own. Shipped production React/Next.js frontends around both.",
    tags: ["PYTHON", "LLM · RAG", "BERT", "FASTAPI", "NEXT.JS"],
  },
  {
    channel: "IEEE CS",
    start: "2026-04",
    end: "present",
    dates: "APR 2026 — PRESENT",
    title: "General Secretary",
    org: "IEEE COMPUTER SOCIETY, VIT CHENNAI",
    line: "Workshops, hackathons and mentoring for a 200+ member community.",
    tags: ["COMMUNITY", "MENTORING"],
  },
  {
    channel: "SYNQRON",
    start: "2026-01",
    end: "present",
    dates: "JAN 2026 — PRESENT",
    title: "Founding Team Member",
    org: "SYNQRON LABS, CHENNAI",
    line: "Zero-to-one product engineering, plus the unglamorous rest of it — partnerships, growth, and figuring out what to build before building it.",
    tags: ["PRODUCT", "SYSTEMS", "ZERO-TO-ONE"],
  },
  {
    channel: "TECHNOVIT",
    start: "2025-09",
    end: "2025-09",
    dates: "SEP 2025",
    title: "Volunteer",
    org: "TECHNOVIT — TECHNICAL FEST, VIT CHENNAI",
    line: "Three days, 500+ events, 20,000+ attendees — I helped keep venues running and crowds flowing, with a hand in merch planning and social creatives on the side.",
    tags: ["EVENT OPS", "MARKETING", "PARTNERSHIPS"],
  },
  {
    channel: "CRFTHQ",
    start: "2025-07",
    end: "2025-12",
    dates: "JUL 2025 — DEC 2025",
    title: "Business Growth Associate",
    org: "CRFTHQ, INDIA",
    line: "Outreach and partnerships for a ₹92.6Cr+ founder fellowship: 500+ mentors, 25+ campuses, and the operational work of helping founders validate ideas and plan their go-to-market.",
    tags: ["OUTREACH", "PARTNERSHIPS", "OPERATIONS"],
  },
  {
    channel: "VIT B.TECH",
    start: "2024-07",
    end: "2028-07",
    dates: "JUL 2024 — JUL 2028",
    title: "B.Tech, Electronics & Computer Engineering",
    org: "VIT CHENNAI",
    line: "CGPA 8.5/10, and counting.",
    tags: ["ECM", "CGPA 8.5"],
  },
];
