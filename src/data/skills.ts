export type SkillCategory =
  | "LANGUAGES"
  | "BACKEND"
  | "FRONTEND"
  | "AI·ML"
  | "DATA"
  | "TOOLS";

export interface Skill {
  name: string;
  cat: SkillCategory;
  /** small class label shown in the cell */
  label: string;
  /** project indexes (01–05) this skill was used in */
  usedIn: string[];
}

export const filterCategories: Array<"ALL" | SkillCategory> = [
  "ALL",
  "LANGUAGES",
  "BACKEND",
  "FRONTEND",
  "AI·ML",
  "DATA",
  "TOOLS",
];

export const skills: Skill[] = [
  // languages
  { name: "PYTHON", cat: "LANGUAGES", label: "LANG", usedIn: ["03", "04"] },
  { name: "GO", cat: "LANGUAGES", label: "LANG", usedIn: ["02", "05"] },
  { name: "JAVA", cat: "LANGUAGES", label: "LANG", usedIn: [] },
  { name: "C", cat: "LANGUAGES", label: "LANG", usedIn: [] },
  { name: "C++", cat: "LANGUAGES", label: "LANG", usedIn: [] },
  { name: "JAVASCRIPT", cat: "LANGUAGES", label: "LANG", usedIn: ["05"] },
  {
    name: "TYPESCRIPT",
    cat: "LANGUAGES",
    label: "LANG",
    usedIn: ["01", "04", "05"],
  },
  { name: "SQL", cat: "LANGUAGES", label: "LANG", usedIn: ["03"] },
  // backend
  { name: "FASTAPI", cat: "BACKEND", label: "FRAMEWORK", usedIn: ["03", "04"] },
  { name: "FLASK", cat: "BACKEND", label: "FRAMEWORK", usedIn: [] },
  { name: "NODE.JS", cat: "BACKEND", label: "RUNTIME", usedIn: [] },
  { name: "REST", cat: "BACKEND", label: "PROTOCOL", usedIn: ["03", "04"] },
  {
    name: "WEBSOCKETS",
    cat: "BACKEND",
    label: "PROTOCOL",
    usedIn: ["02", "05"],
  },
  { name: "PUB/SUB", cat: "BACKEND", label: "PATTERN", usedIn: ["02"] },
  // frontend
  { name: "REACT", cat: "FRONTEND", label: "FRAMEWORK", usedIn: ["03", "05"] },
  { name: "NEXT.JS", cat: "FRONTEND", label: "FRAMEWORK", usedIn: ["01"] },
  { name: "TAILWIND", cat: "FRONTEND", label: "FRAMEWORK", usedIn: [] },
  // ai/ml
  { name: "NLP", cat: "AI·ML", label: "ML", usedIn: ["03", "04"] },
  { name: "BERT", cat: "AI·ML", label: "ML", usedIn: ["04"] },
  { name: "TRANSFORMERS", cat: "AI·ML", label: "ML", usedIn: ["04"] },
  { name: "RAG", cat: "AI·ML", label: "ML", usedIn: ["03"] },
  { name: "LLM INTEGRATION", cat: "AI·ML", label: "ML", usedIn: ["03"] },
  { name: "OPENCV", cat: "AI·ML", label: "ML", usedIn: [] },
  { name: "SCIKIT-LEARN", cat: "AI·ML", label: "ML", usedIn: [] },
  { name: "PANDAS", cat: "AI·ML", label: "ML", usedIn: [] },
  // data
  { name: "POSTGRESQL", cat: "DATA", label: "DB", usedIn: ["04", "05"] },
  { name: "SQLITE", cat: "DATA", label: "DB", usedIn: [] },
  // tools
  { name: "GIT", cat: "TOOLS", label: "INFRA", usedIn: [] },
  { name: "DOCKER", cat: "TOOLS", label: "INFRA", usedIn: ["05"] },
  { name: "GITHUB ACTIONS", cat: "TOOLS", label: "INFRA", usedIn: ["05"] },
  { name: "CI/CD", cat: "TOOLS", label: "INFRA", usedIn: ["05"] },
  { name: "POSTMAN", cat: "TOOLS", label: "INFRA", usedIn: [] },
];
