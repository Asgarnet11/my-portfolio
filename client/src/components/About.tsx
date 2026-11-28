import { useState } from "react";
import { motion } from "framer-motion";
import { Code2 } from "lucide-react";

interface AboutProps {
  title?: string;
  subtitle?: string;
  data?: {
    bio?: string;
    skills?: string[];
  };
}

interface ToolItem {
  id: string;
  name: string;
  category: "Backend & API" | "Frontend & UI" | "Database & Tools";
  role: string;
  color: string;
}

const TOOLS: ToolItem[] = [
  { id: "php", name: "PHP", category: "Backend & API", role: "Server-Side Web Scripting", color: "#777BB4" },
  { id: "laravel", name: "Laravel", category: "Backend & API", role: "Enterprise Web & REST API", color: "#FF2D20" },
  { id: "nodejs", name: "Node.js", category: "Backend & API", role: "Async Runtime & Services", color: "#5FA04E" },
  { id: "express", name: "Express.js", category: "Backend & API", role: "Minimalist REST API Server", color: "#FFFFFF" },
  { id: "python", name: "Python & Streamlit", category: "Backend & API", role: "Data Processing & Dashboard", color: "#3776AB" },
  { id: "typescript", name: "TypeScript", category: "Frontend & UI", role: "Type-Safe Architecture", color: "#3178C6" },
  { id: "react", name: "React", category: "Frontend & UI", role: "Interactive Component UI", color: "#61DAFB" },
  { id: "nextjs", name: "Next.js", category: "Frontend & UI", role: "Full-Stack React Framework", color: "#FFFFFF" },
  { id: "tailwind", name: "Tailwind CSS", category: "Frontend & UI", role: "Utility-First Design System", color: "#38BDF8" },
  { id: "postgresql", name: "PostgreSQL", category: "Database & Tools", role: "Relational Data Modeling", color: "#4169E1" },
  { id: "mysql", name: "MySQL", category: "Database & Tools", role: "Query & Schema Optimization", color: "#4479A1" },
  { id: "supabase", name: "Supabase", category: "Database & Tools", role: "Managed Postgres & Storage", color: "#3ECF8E" },
  { id: "git", name: "Git & GitHub", category: "Database & Tools", role: "Version Control & CI/CD", color: "#F05032" },
];

const CATEGORIES = ["Semua", "Backend & API", "Frontend & UI", "Database & Tools"] as const;

function ToolBrandIcon({ id, color }: { id: string; color: string }) {
  switch (id) {
    case "php":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill={color}>
          <ellipse cx="12" cy="12" rx="11" ry="6.5" fill="none" stroke={color} strokeWidth="1.6" />
          <path d="M5.5 14.5l1-5h2.2c1.1 0 1.7.6 1.5 1.6-.2 1.1-1 1.7-2.1 1.7H7l-.3 1.7H5.5zm1.7-2.7h.8c.5 0 .8-.2.9-.7.1-.4-.1-.6-.6-.6h-.8l-.3 1.3zm3.6 2.7l1-5h1.2l-.3 1.4h1c1 0 1.4.5 1.2 1.5l-.4 2.1h-1.2l.4-1.9c.1-.4 0-.6-.4-.6h-.8l-.5 2.5h-1.2zm4.8 0l1-5h2.2c1.1 0 1.7.6 1.5 1.6-.2 1.1-1 1.7-2.1 1.7h-1.1l-.3 1.7h-1.2zm1.7-2.7h.8c.5 0 .8-.2.9-.7.1-.4-.1-.6-.6-.6h-.8l-.3 1.3z" />
        </svg>
      );
    case "laravel":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke={color} strokeWidth="1.6" strokeLinejoin="round">
          <path d="M3 7l4-2.2L11 7v5.5l4-2.2L19 12.5V18l-4 2.2-4-2.2v-5.5l-4 2.2L3 12.5V7z" />
          <path d="M3 7l4 2.2L11 7M7 9.2v5.5M15 10.3l4 2.2M15 14.7v5.5" />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke={color} strokeWidth="1.7" strokeLinejoin="round">
          <path d="M12 2.5l8.5 4.9v9.2L12 21.5l-8.5-4.9V7.4L12 2.5z" />
          <path d="M9.5 14.5c0 .8.9 1.5 2.5 1.5s2.5-.6 2.5-1.5c0-1-.9-1.3-2.5-1.6-1.6-.3-2.5-.7-2.5-1.6 0-.9.9-1.5 2.5-1.5s2.4.6 2.4 1.4" strokeLinecap="round" />
        </svg>
      );
    case "express":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 15c0-3 1.8-5 4.2-5 2.3 0 3.8 1.6 3.8 4H4.2c.2 1.8 1.6 2.8 3.6 2.8 1.3 0 2.4-.4 3.2-1.1" />
          <path d="M14.5 10l5.5 7M20 10l-5.5 7" />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3c-3 0-4.5 1.2-4.5 3.3V8h4.5v1H6.2C4.3 9 3 10.2 3 12.5S4.3 16 6.2 16H8v-2.2c0-1.6 1.3-2.8 3-2.8h4c1.5 0 2.5-1 2.5-2.5V6.3C17.5 4.2 15.8 3 12 3z" />
          <path d="M12 21c3 0 4.5-1.2 4.5-3.3V16H12v-1h5.8c1.9 0 3.2-1.2 3.2-3.5S19.7 8 17.8 8H16v2.2c0 1.6-1.3 2.8-3 2.8H9c-1.5 0-2.5 1-2.5 2.5v2.2C6.5 19.8 8.2 21 12 21z" />
          <circle cx="9.8" cy="5.8" r="0.7" fill={color} />
          <circle cx="14.2" cy="18.2" r="0.7" fill={color} />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill={color} />
          <path d="M6.5 11.5h5M9 11.5v7M17.8 12.6c-.5-.6-1.2-.9-2-.9-1.1 0-1.9.6-1.9 1.5 0 1 .9 1.3 2 1.7 1.2.4 2.1.8 2.1 2 0 1.2-1 2-2.5 2-1.1 0-2-.4-2.6-1.1" stroke="#FFFFFF" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke={color} strokeWidth="1.5">
          <circle cx="12" cy="12" r="2" fill={color} />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M8.5 16V8l8.5 10.5M15.5 8v4.5" />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill={color}>
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.52 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.16 14.48 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.52 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.16 9.48 12 7 12z" />
        </svg>
      );
    case "postgresql":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6.5 10.5C6.5 6.8 9 4.5 12 4.5s5.5 2.3 5.5 6c0 2.7-1 4.5-2 5.7-.5.6-.7 1.4-.5 2.3.2.8-.4 1.5-1.2 1.5-.9 0-1.4-.6-1.5-1.5v-3" />
          <path d="M17.5 8.5c2 0 3 1.2 3 3.2 0 1.8-1 3-2.5 3.3M6.5 8.5c-2 0-3 1.2-3 3.2 0 1.8 1 3 2.5 3.3" />
          <circle cx="10.2" cy="9.5" r="0.7" fill={color} />
          <circle cx="13.8" cy="9.5" r="0.7" fill={color} />
        </svg>
      );
    case "mysql":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <ellipse cx="12" cy="6.5" rx="7" ry="2.8" />
          <path d="M5 6.5v11c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-11" />
          <path d="M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8" />
        </svg>
      );
    case "supabase":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill={color}>
          <path d="M13.5 21.2c-.5.6-1.5.3-1.5-.5v-7.2h7.6c1 0 1.5 1.1.9 1.9l-7 5.8zM10.5 2.8c.5-.6 1.5-.3 1.5.5v7.2H4.4c-1 0-1.5-1.1-.9-1.9l7-5.8z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="6" cy="6" r="2.2" />
          <circle cx="18" cy="8" r="2.2" />
          <circle cx="6" cy="18" r="2.2" />
          <path d="M6 8.2v7.6M8.2 6h4.6a3 3 0 0 1 3 3v0" />
        </svg>
      );
  }
}

export default function About({ subtitle }: AboutProps) {
  const [activeTab, setActiveTab] = useState<(typeof CATEGORIES)[number]>("Semua");

  const filtered =
    activeTab === "Semua"
      ? TOOLS
      : TOOLS.filter((t) => t.category === activeTab);

  return (
    <section className="py-4 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <div
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider"
            style={{ color: "var(--color-brand)" }}
          >
            <Code2 className="w-4 h-4" />
            <span>TECH STACK & CAPABILITIES</span>
          </div>
          <h2
            className="text-3xl sm:text-4xl font-extrabold tracking-tight"
            style={{ color: "var(--color-ink)" }}
          >
            Tools & Tech Stack
          </h2>
          <p
            className="text-sm sm:text-base max-w-2xl"
            style={{ color: "var(--color-muted)" }}
          >
            {subtitle && !subtitle.toLowerCase().includes("care and intentionality")
              ? subtitle
              : "Teknologi utama yang saya gunakan untuk membangun sistem backend yang solid, pengolahan data, dan antarmuka modern."}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap gap-1.5 p-1.5 rounded-xl border self-start"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-color)",
          }}
        >
          {CATEGORIES.map((cat) => {
            const active = activeTab === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveTab(cat)}
                className="relative px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
                style={{
                  color: active ? "var(--on-accent)" : "var(--color-muted)",
                }}
              >
                {active && (
                  <motion.div
                    layoutId="tools-filter-pill"
                    className="absolute inset-0 rounded-lg"
                    style={{ backgroundColor: "var(--color-brand)" }}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Glare-Hover Tech Grid with Authentic Brand SVG Icons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: idx * 0.03 }}
            className="glare-hover p-5 rounded-2xl border flex items-start gap-4 transition-colors"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border-color)",
            }}
          >
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border"
              style={{
                backgroundColor: "var(--bg-surface-elevated)",
                borderColor: "var(--border-color)",
                color: "var(--color-ink)",
              }}
            >
              <ToolBrandIcon id={item.id} color={item.color} />
            </div>
            <div className="min-w-0">
              <h3
                className="text-base font-bold"
                style={{ color: "var(--color-ink)" }}
              >
                {item.name}
              </h3>
              <p
                className="text-xs mt-1"
                style={{ color: "var(--color-muted)" }}
              >
                {item.role}
              </p>
              <span
                className="inline-block mt-2.5 text-[11px] font-mono px-2 py-0.5 rounded"
                style={{
                  backgroundColor: "var(--badge-bg)",
                  color: "var(--badge-text)",
                }}
              >
                {item.category}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
