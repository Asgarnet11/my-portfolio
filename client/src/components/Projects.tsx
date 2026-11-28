import { useEffect, useState, lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { api } from "../lib/api";
import type { ProjectDetail } from "./ProjectModal";

const ProjectModal = lazy(() => import("./ProjectModal"));

const FALLBACK_IMAGES = [
  "https://picsum.photos/id/243/1200/800",
  "https://picsum.photos/id/704/1200/800",
  "https://picsum.photos/id/423/1200/800",
];

const DEFAULT_PROJECTS: ProjectDetail[] = [
  {
    id: "default-1",
    title: "Sistem Informasi & Dashboard Monitoring",
    summary:
      "Aplikasi web terintegrasi untuk pemantauan data operasional, pelaporan berkala, dan otomasi alur kerja administrasi di lingkungan institusi.",
    tech_stack: ["Laravel", "PostgreSQL", "React", "TypeScript"],
    cover_image: "https://picsum.photos/id/243/1200/800",
  },
  {
    id: "default-2",
    title: "Portofolio & CMS Personal",
    summary:
      "Platform portofolio dinamis dengan backend Express, otentikasi JWT, penyimpanan media Supabase, serta customizer tema langsung dari panel admin.",
    tech_stack: ["React", "Express", "Supabase", "Tailwind CSS"],
    cover_image: "https://picsum.photos/id/704/1200/800",
  },
];

export default function Projects() {
  const [projects, setProjects] = useState<ProjectDetail[]>(DEFAULT_PROJECTS);
  const [selectedProject, setSelectedProject] = useState<ProjectDetail | null>(
    null,
  );

  useEffect(() => {
    let isMounted = true;
    const fetchProjects = async () => {
      try {
        const res = await api.get("/projects/public");
        if (isMounted && Array.isArray(res.data?.data) && res.data.data.length > 0) {
          setProjects(res.data.data);
        }
      } catch (err) {
        console.error("Gagal mengambil data proyek:", err);
      }
    };
    fetchProjects();
    return () => {
      isMounted = false;
    };
  }, []);

  if (projects.length === 0) return null;

  return (
    <section
      id="projects"
      className="py-24 sm:py-32 px-6 sm:px-8 w-full"
      style={{
        fontFamily: "var(--font-body)",
        color: "var(--ink)",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="mb-16 sm:mb-24 max-w-3xl space-y-4"
      >
        <h2
          className="font-normal tracking-[-0.03em] leading-[0.98]"
          style={{
            fontSize: "var(--step-head)",
            color: "var(--ink)",
          }}
        >
          Karya & Studi Kasus Pilihan
        </h2>
        <p
          className="leading-relaxed"
          style={{
            fontSize: "var(--step-body)",
            color: "var(--muted)",
          }}
        >
          Aplikasi web terintegrasi, arsitektur database, dan sistem informasi yang dibangun untuk kebutuhan nyata.
        </p>
      </motion.div>

      <div className="space-y-24 sm:space-y-32">
        {projects.map((proj, idx) => {
          const isReversed = idx % 2 === 1;
          const coverSrc =
            proj.cover_image ||
            FALLBACK_IMAGES[idx % FALLBACK_IMAGES.length];

          return (
            <motion.article
              key={proj.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center"
            >
              {/* Image Pane */}
              <div
                className={`md:col-span-7 ${
                  isReversed ? "md:order-2" : "md:order-1"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(proj)}
                  aria-label={`Buka detail proyek ${proj.title}`}
                  className="block w-full overflow-hidden cursor-pointer group text-left"
                  style={{ backgroundColor: "var(--surface)" }}
                >
                  <img
                    src={coverSrc}
                    alt={`Cuplikan antarmuka proyek ${proj.title}`}
                    decoding="async"
                    width={1200}
                    height={800}
                    className="w-full aspect-[4/3] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </button>
              </div>

              {/* Narrative & Metadata Pane */}
              <div
                className={`md:col-span-5 space-y-6 min-w-0 ${
                  isReversed ? "md:order-1" : "md:order-2"
                }`}
              >
                <h3
                  onClick={() => setSelectedProject(proj)}
                  className="font-medium tracking-[-0.02em] leading-[1.12] cursor-pointer hover:opacity-75 transition-opacity"
                  style={{
                    fontSize: "var(--step-lead)",
                    color: "var(--ink)",
                  }}
                >
                  {proj.title}
                </h3>

                <p
                  className="leading-[1.55]"
                  style={{
                    fontSize: "var(--step-body)",
                    color: "var(--muted)",
                  }}
                >
                  {proj.summary}
                </p>

                {proj.tech_stack && proj.tech_stack.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {proj.tech_stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1"
                        style={{
                          fontSize: "var(--step-small)",
                          backgroundColor: "var(--surface)",
                          color: "var(--ink)",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-5 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(proj)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[4px] font-medium cursor-pointer hover:opacity-90 transition-opacity"
                    style={{
                      fontSize: "var(--step-small)",
                      backgroundColor: "var(--accent)",
                      color: "var(--accent-ink)",
                    }}
                  >
                    <span>Buka Studi Kasus</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  {proj.live_url && (
                    <a
                      href={proj.live_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:opacity-75 transition-opacity"
                      style={{
                        fontSize: "var(--step-small)",
                        color: "var(--ink)",
                      }}
                    >
                      <span>Kunjungi Situs</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}

                  {proj.repo_url && (
                    <a
                      href={proj.repo_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 underline underline-offset-4 hover:opacity-75 transition-opacity"
                      style={{
                        fontSize: "var(--step-small)",
                        color: "var(--muted)",
                      }}
                    >
                      <span>Repositori</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {selectedProject && (
        <Suspense fallback={null}>
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        </Suspense>
      )}
    </section>
  );
}
