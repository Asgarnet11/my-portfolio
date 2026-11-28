import { useState } from "react";
import { motion } from "framer-motion";

interface AboutProps {
  title?: string;
  subtitle?: string;
  avatarUrl?: string;
  data?: {
    bio?: string;
    skills?: string[];
  };
}

const STACK_GROUPS: Record<string, string[]> = {
  Semua: [
    "PHP",
    "Laravel",
    "TypeScript",
    "Node.js",
    "Express",
    "React",
    "Next.js",
    "Tailwind CSS",
    "PostgreSQL",
    "MySQL",
    "REST API",
    "Git",
  ],
  "Backend & Sistem": ["PHP", "Laravel", "Node.js", "Express", "REST API"],
  "Frontend & UI": ["TypeScript", "React", "Next.js", "Tailwind CSS"],
  "Database & Alat": ["PostgreSQL", "MySQL", "Git"],
};

const DEFAULT_AVATAR =
  "https://relxttjsqsvhesreewha.supabase.co/storage/v1/object/public/portfolio-assets/projects/1789713386781-953399969.webp";

export default function About({ title, avatarUrl, data }: AboutProps) {
  const [activeCategory, setActiveCategory] = useState<string>("Semua");
  const [imgSrc, setImgSrc] = useState<string>(avatarUrl || DEFAULT_AVATAR);

  const bioText =
    data?.bio ||
    "Muh Asgar Fatwahyudi adalah Web Developer & Pranata Komputer di BPVP Kendari yang berfokus pada arsitektur backend, database, dan antarmuka web modern.\n\nBerpengalaman merancang aplikasi web, dashboard monitoring, serta integrasi API menggunakan PHP, Laravel, TypeScript, React, Node.js, PostgreSQL, dan MySQL dengan perhatian penuh pada keandalan sistem.";

  const paragraphs = bioText
    .split("\n\n")
    .map((p) => p.trim())
    .filter(Boolean);

  const leadParagraph =
    paragraphs[0] && paragraphs[0].length > 190
      ? "Muh Asgar Fatwahyudi adalah Web Developer & Pranata Komputer di BPVP Kendari yang berfokus pada rekayasa sistem informasi, database, dan antarmuka web modern."
      : paragraphs[0];

  const restParagraphs =
    paragraphs.length > 1
      ? paragraphs.slice(1)
      : [
          "Berpengalaman merancang aplikasi web, dashboard monitoring, serta integrasi API menggunakan PHP, Laravel, TypeScript, React, Node.js, PostgreSQL, dan MySQL.",
        ];

  const displaySkills =
    activeCategory === "Semua" && data?.skills && data.skills.length > 0
      ? data.skills
      : STACK_GROUPS[activeCategory] || STACK_GROUPS.Semua;

  return (
    <section
      id="about"
      className="py-24 sm:py-32 px-6 sm:px-8 w-full"
      style={{
        fontFamily: "var(--font-body)",
        color: "var(--ink)",
      }}
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
        {/* Columns 1–3: Section Heading & Three Short Facts */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="md:col-span-3 space-y-8"
        >
          <h2
            className="font-normal tracking-[-0.03em] leading-[1.05]"
            style={{
              fontSize: "var(--step-head)",
              color: "var(--ink)",
            }}
          >
            {title || "Profil & Fokus"}
          </h2>

          <div
            className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-1 gap-4 leading-snug"
            style={{ fontSize: "var(--step-small)" }}
          >
            <div>
              <div style={{ color: "var(--muted)" }}>Lokasi</div>
              <div className="font-medium mt-0.5">Kendari, Indonesia</div>
            </div>
            <div>
              <div style={{ color: "var(--muted)" }}>Peran</div>
              <div className="font-medium mt-0.5">Prakom BPVP Kendari</div>
            </div>
            <div>
              <div style={{ color: "var(--muted)" }}>Kontak</div>
              <a
                href="mailto:afatwahyudi@gmail.com"
                className="font-medium mt-0.5 block underline underline-offset-4 hover:opacity-75 break-words"
              >
                afatwahyudi@gmail.com
              </a>
            </div>
          </div>
        </motion.div>

        {/* Columns 4–12: Portrait as Drop Cap & Statement Biography */}
        <div className="md:col-span-9 space-y-10 min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            className="space-y-6"
          >
            <p
              className="font-normal leading-[1.28] tracking-[-0.015em]"
              style={{
                fontSize: "var(--step-lead)",
                color: "var(--ink)",
              }}
            >
              <img
                src={imgSrc}
                onError={() =>
                  setImgSrc("https://picsum.photos/id/229/400/400")
                }
                alt="Potret Muh Asgar Fatwahyudi"
                width={240}
                height={240}
                className="float-left object-cover mr-4 mb-2"
                style={{
                  width: "3.6em",
                  height: "3.6em",
                  borderRadius: "0px",
                }}
              />
              {leadParagraph}
            </p>

            {restParagraphs.map((para, idx) => (
              <p
                key={idx}
                className="font-normal leading-[1.55] max-w-[60ch]"
                style={{
                  fontSize: "var(--step-body)",
                  color: "var(--muted)",
                }}
              >
                {para}
              </p>
            ))}
          </motion.div>

          {/* Interactive Tech Stack Explorer */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.14, ease: "easeOut" }}
            className="pt-2 space-y-5"
          >
            <div className="flex flex-wrap items-center gap-2">
              {Object.keys(STACK_GROUPS).map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className="px-4 py-2 rounded-[4px] font-medium cursor-pointer transition-colors"
                    style={{
                      fontSize: "var(--step-small)",
                      backgroundColor: isActive
                        ? "var(--accent)"
                        : "var(--surface)",
                      color: isActive ? "var(--accent-ink)" : "var(--ink)",
                    }}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-2.5">
              {displaySkills.map((skill) => (
                <span
                  key={skill}
                  className="px-3.5 py-1.5 font-normal"
                  style={{
                    fontSize: "var(--step-small)",
                    backgroundColor: "var(--surface)",
                    color: "var(--ink)",
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
