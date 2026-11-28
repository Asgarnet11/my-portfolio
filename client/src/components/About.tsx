import { useState } from "react";
import { motion } from "framer-motion";
import { Code2, Database, Layers, Server } from "lucide-react";

interface AboutProps {
  title?: string;
  subtitle?: string;
  data?: {
    bio?: string;
    skills?: string[];
  };
}

interface ToolItem {
  name: string;
  category: "Backend & API" | "Frontend & UI" | "Database & Tools";
  role: string;
}

const TOOLS: ToolItem[] = [
  { name: "PHP & Laravel", category: "Backend & API", role: "Enterprise Web & REST API" },
  { name: "Node.js & Express", category: "Backend & API", role: "Scalable Backend Services" },
  { name: "RESTful API", category: "Backend & API", role: "System Integration & Auth" },
  { name: "TypeScript", category: "Frontend & UI", role: "Type-Safe Architecture" },
  { name: "React & Next.js", category: "Frontend & UI", role: "Interactive Modern UI" },
  { name: "Tailwind CSS", category: "Frontend & UI", role: "Responsive Design System" },
  { name: "PostgreSQL", category: "Database & Tools", role: "Relational Data Modeling" },
  { name: "MySQL", category: "Database & Tools", role: "Query Optimization" },
  { name: "Supabase & Git", category: "Database & Tools", role: "Cloud Storage & VCS" },
];

const CATEGORIES = ["Semua", "Backend & API", "Frontend & UI", "Database & Tools"] as const;

export default function About({ title, subtitle }: AboutProps) {
  const [activeTab, setActiveTab] = useState<(typeof CATEGORIES)[number]>("Semua");

  const filtered =
    activeTab === "Semua"
      ? TOOLS
      : TOOLS.filter((t) => t.category === activeTab);

  const getIcon = (cat: ToolItem["category"]) => {
    if (cat === "Backend & API") return Server;
    if (cat === "Frontend & UI") return Layers;
    return Database;
  };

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
            {title || "Tools & Tech Stack"}
          </h2>
          <p
            className="text-sm sm:text-base max-w-2xl"
            style={{ color: "var(--color-muted)" }}
          >
            {subtitle ||
              "Teknologi utama yang saya gunakan untuk membangun sistem backend yang solid dan antarmuka yang responsif."}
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

      {/* Glare-Hover Tech Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((item, idx) => {
          const Icon = getIcon(item.category);
          return (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.04 }}
              className="glare-hover p-5 rounded-2xl border flex items-start gap-4 transition-colors"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border-color)",
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: "var(--badge-bg)",
                  border: "1px solid var(--badge-border)",
                  color: "var(--color-brand)",
                }}
              >
                <Icon className="w-5 h-5" />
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
                    backgroundColor: "var(--border-subtle)",
                    color: "var(--color-brand)",
                  }}
                >
                  {item.category}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
