import { useEffect, useState, lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { api } from "../lib/api";
import type { ProjectDetail } from "./ProjectModal";

const ProjectModal = lazy(() => import("./ProjectModal"));

const DEFAULT_PROJECTS: ProjectDetail[] = [
  {
    id: "default-1",
    title: "Sistem Informasi & Dashboard Monitoring",
    summary:
      "Aplikasi web terintegrasi untuk pemantauan data operasional, pelaporan berkala, dan otomasi alur kerja administrasi di lingkungan institusi.",
    tech_stack: ["Laravel", "PostgreSQL", "React", "TypeScript"],
    cover_image: "https://picsum.photos/id/243/900/560",
  },
  {
    id: "default-2",
    title: "Portofolio & CMS Personal",
    summary:
      "Platform portofolio dinamis dengan backend Express, otentikasi JWT, penyimpanan media Supabase, serta customizer tema langsung dari panel admin.",
    tech_stack: ["React", "Express", "Supabase", "Tailwind CSS"],
    cover_image: "https://picsum.photos/id/704/900/560",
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
        if (
          isMounted &&
          Array.isArray(res.data?.data) &&
          res.data.data.length > 0
        ) {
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

  return (
    <section className="py-4 space-y-8">
      <div className="space-y-2">
        <div
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider"
          style={{ color: "var(--color-brand)" }}
        >
          <FolderGit2 className="w-4 h-4" />
          <span>SELECTED WORKS</span>
        </div>
        <h2
          className="text-3xl sm:text-4xl font-extrabold tracking-tight"
          style={{ color: "var(--color-ink)" }}
        >
          Proyek & Studi Kasus
        </h2>
        <p
          className="text-sm sm:text-base max-w-2xl"
          style={{ color: "var(--color-muted)" }}
        >
          Kumpulan aplikasi web, sistem informasi, dan arsitektur backend yang telah saya bangun.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((proj, idx) => (
          <motion.article
            key={proj.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.06 }}
            className="glare-hover rounded-2xl border overflow-hidden flex flex-col justify-between group"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border-color)",
            }}
          >
            {proj.cover_image && (
              <button
                type="button"
                onClick={() => setSelectedProject(proj)}
                className="relative w-full h-48 overflow-hidden cursor-pointer block text-left"
                style={{ backgroundColor: "var(--bg-surface-elevated)" }}
              >
                <img
                  src={proj.cover_image}
                  alt={proj.title}
                  width={900}
                  height={560}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>
            )}

            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-2.5">
                <h3
                  onClick={() => setSelectedProject(proj)}
                  className="text-xl font-bold cursor-pointer hover:opacity-80 transition-opacity"
                  style={{ color: "var(--color-ink)" }}
                >
                  {proj.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--color-muted)" }}
                >
                  {proj.summary}
                </p>
              </div>

              <div className="space-y-4 pt-2">
                {proj.tech_stack && proj.tech_stack.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tech_stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono"
                        style={{
                          backgroundColor: "var(--badge-bg)",
                          color: "var(--badge-text)",
                          border: "1px solid var(--badge-border)",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(proj)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold cursor-pointer hover:underline"
                    style={{ color: "var(--color-brand)" }}
                  >
                    <span>Detail Studi Kasus</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  {proj.live_url && (
                    <a
                      href={proj.live_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs hover:underline"
                      style={{ color: "var(--color-ink)" }}
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {proj.repo_url && (
                    <a
                      href={proj.repo_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs hover:underline"
                      style={{ color: "var(--color-muted)" }}
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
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
