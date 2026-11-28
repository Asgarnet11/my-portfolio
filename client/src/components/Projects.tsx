import { useEffect, useState, lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, FolderGit2, Sparkles } from "lucide-react";
import { api } from "../lib/api";
import type { ProjectDetail } from "./ProjectModal";

const ProjectModal = lazy(() => import("./ProjectModal"));

const DEFAULT_PROJECTS: ProjectDetail[] = [
  {
    id: "default-1",
    title: "Dashboard Monitoring Pelatihan BPVP Kendari",
    summary:
      "Monitoring Program Pelatihan Vokasi merupakan dashboard berbasis web untuk memantau pelaksanaan program pelatihan, kuota peserta, jadwal, dan status penyelesaian secara terpusat.",
    tech_stack: ["Python", "Streamlit"],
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

  const [featured, ...others] = projects;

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

      {/* Featured Asymmetric Showcase */}
      {featured && (
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="glare-hover rounded-2xl border overflow-hidden grid grid-cols-1 lg:grid-cols-12 group"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "rgba(79, 161, 255, 0.25)",
          }}
        >
          {/* Left: Browser Mockup Frame */}
          {featured.cover_image && (
            <div
              className="lg:col-span-7 p-4 sm:p-5 flex flex-col justify-center"
              style={{ backgroundColor: "var(--bg-surface-elevated)" }}
            >
              <button
                type="button"
                onClick={() => setSelectedProject(featured)}
                className="w-full rounded-xl overflow-hidden border cursor-pointer text-left"
                style={{
                  borderColor: "var(--border-color)",
                  backgroundColor: "#0c0d0f",
                }}
              >
                <div
                  className="px-3 py-2 flex items-center gap-1.5 border-b"
                  style={{
                    borderColor: "var(--border-subtle)",
                    backgroundColor: "rgba(255, 255, 255, 0.03)",
                  }}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                  <span
                    className="ml-2 text-[10px] font-mono truncate"
                    style={{ color: "var(--color-muted)" }}
                  >
                    {featured.title}
                  </span>
                </div>
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={featured.cover_image}
                    alt={featured.title}
                    width={1000}
                    height={625}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
              </button>
            </div>
          )}

          {/* Right: Featured Narrative */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono border"
                style={{
                  backgroundColor: "var(--badge-bg)",
                  borderColor: "var(--badge-border)",
                  color: "var(--badge-text)",
                }}
              >
                <Sparkles className="w-3 h-3" />
                <span>Featured Project</span>
              </div>

              <h3
                onClick={() => setSelectedProject(featured)}
                className="text-2xl sm:text-3xl font-extrabold tracking-tight cursor-pointer hover:opacity-80 transition-opacity"
                style={{ color: "var(--color-ink)" }}
              >
                {featured.title}
              </h3>

              <p
                className="text-sm sm:text-base leading-relaxed"
                style={{ color: "var(--color-muted)" }}
              >
                {featured.summary}
              </p>
            </div>

            <div className="space-y-4">
              {featured.tech_stack && featured.tech_stack.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {featured.tech_stack.map((tech) => (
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
                  onClick={() => setSelectedProject(featured)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold cursor-pointer hover:opacity-90"
                  style={{
                    backgroundColor: "var(--color-brand)",
                    color: "var(--on-accent)",
                  }}
                >
                  <span>Detail Studi Kasus</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>

                {featured.live_url && (
                  <a
                    href={featured.live_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold hover:underline"
                    style={{ color: "var(--color-ink)" }}
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}

                {featured.repo_url && (
                  <a
                    href={featured.repo_url}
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
      )}

      {/* Asymmetric Staggered Grid for Remaining Projects */}
      {others.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {others.map((proj, idx) => (
            <motion.article
              key={proj.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: (idx + 1) * 0.06 }}
              className="glare-hover rounded-2xl border overflow-hidden flex flex-col justify-between group"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border-color)",
              }}
            >
              {proj.cover_image && (
                <div
                  className="p-3 pb-0"
                  style={{ backgroundColor: "var(--bg-surface-elevated)" }}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(proj)}
                    className="w-full rounded-t-xl overflow-hidden border border-b-0 cursor-pointer block text-left"
                    style={{
                      borderColor: "var(--border-color)",
                      backgroundColor: "#0c0d0f",
                    }}
                  >
                    <div
                      className="px-2.5 py-1.5 flex items-center gap-1 border-b"
                      style={{
                        borderColor: "var(--border-subtle)",
                        backgroundColor: "rgba(255, 255, 255, 0.03)",
                      }}
                    >
                      <span className="w-2 h-2 rounded-full bg-rose-500/70" />
                      <span className="w-2 h-2 rounded-full bg-amber-400/70" />
                      <span className="w-2 h-2 rounded-full bg-emerald-400/70" />
                    </div>
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={proj.cover_image}
                        alt={proj.title}
                        width={800}
                        height={500}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </button>
                </div>
              )}

              <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3
                    onClick={() => setSelectedProject(proj)}
                    className="text-lg font-bold cursor-pointer hover:opacity-80 transition-opacity leading-snug"
                    style={{ color: "var(--color-ink)" }}
                  >
                    {proj.title}
                  </h3>
                  <p
                    className="text-xs sm:text-sm leading-relaxed line-clamp-3"
                    style={{ color: "var(--color-muted)" }}
                  >
                    {proj.summary}
                  </p>
                </div>

                <div className="space-y-3.5 pt-2">
                  {proj.tech_stack && proj.tech_stack.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {proj.tech_stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-md text-[11px] font-mono"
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
                      className="inline-flex items-center gap-1 text-xs font-bold cursor-pointer hover:underline"
                      style={{ color: "var(--color-brand)" }}
                    >
                      <span>Detail</span>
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
                        <span>Demo</span>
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
      )}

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
