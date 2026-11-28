import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, ChevronDown, Layers, MapPin } from "lucide-react";
import { api } from "../lib/api";

interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location?: string;
  start_date: string;
  end_date?: string | null;
  description: string;
}

interface BpvpProjectItem {
  title: string;
  tag: string;
  description: string;
  highlights: string[];
}

const BPVP_PROJECTS: BpvpProjectItem[] = [
  {
    title: "Sistem Manajemen Calon Siswa (MCS)",
    tag: "Aplikasi Web & Database",
    description:
      "Pengembangan dan penyempurnaan sistem pengelolaan data calon peserta pelatihan secara terpusat—mencakup alur pendaftaran, verifikasi dokumen, validasi data peserta, serta pelaporan rekapitulasi yang akurat.",
    highlights: ["Manajemen Data Peserta", "Validasi Berkas", "Optimasi Query"],
  },
  {
    title: "Sistem Manajemen Pelatihan (PRODIK)",
    tag: "Sistem Informasi Pelatihan",
    description:
      "Pemeliharaan dan pengembangan fitur pada sistem administrasi program pelatihan kerja, mulai dari penjadwalan kelas, manajemen data instruktur dan peserta, hingga perbaikan error sistem berdasarkan kebutuhan pengguna.",
    highlights: ["Administrasi Program", "Perbaikan Bug & Fitur", "Integrasi Alur Kerja"],
  },
  {
    title: "Dashboard Monitoring Pelatihan Berbasis Streamlit",
    tag: "Visualisasi & Monitoring",
    description:
      "Membangun dashboard interaktif menggunakan Streamlit untuk memantau capaian pelatihan, progres peserta, dan indikator operasional secara visual sehingga memudahkan pengambilan keputusan tim.",
    highlights: ["Streamlit Dashboard", "Visualisasi Data", "Monitoring Real-time"],
  },
  {
    title: "Pengolahan & Validasi Data Operasional (Excel & Sistem)",
    tag: "Data Engineering & Support",
    description:
      "Menangani pengolahan, pembersihan, dan validasi dataset Excel berskala operasional serta sinkronisasi ke dalam sistem informasi guna meminimalkan duplikasi dan kesalahan input.",
    highlights: ["Validasi Data Excel", "Rekapitulasi Digital", "Problem Solving"],
  },
];

const DEFAULT_EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-default-1",
    role: "Pranata Komputer",
    company: "BPVP Kendari",
    location: "Kendari | Sulawesi Tenggara",
    start_date: "2026-08-01",
    end_date: null,
    description:
      "Berperan dalam pengembangan, pemeliharaan, dan optimalisasi sistem informasi serta infrastruktur aplikasi digital untuk mendukung kebutuhan operasional BPVP Kendari.",
  },
];

export default function Experience() {
  const [experiences, setExperiences] =
    useState<ExperienceItem[]>(DEFAULT_EXPERIENCES);
  const [bpvpProjects, setBpvpProjects] =
    useState<BpvpProjectItem[]>(BPVP_PROJECTS);
  const [expandedProject, setExpandedProject] = useState<number | null>(0);

  useEffect(() => {
    let isMounted = true;
    const fetchExperiences = async () => {
      try {
        const [expRes, secRes] = await Promise.allSettled([
          api.get("/experiences/public"),
          api.get("/sections/public"),
        ]);
        if (
          isMounted &&
          expRes.status === "fulfilled" &&
          Array.isArray(expRes.value.data?.data) &&
          expRes.value.data.data.length > 0
        ) {
          setExperiences(expRes.value.data.data);
        }
        if (isMounted && secRes.status === "fulfilled") {
          const bpvpSec = (secRes.value.data?.data || []).find(
            (s: { key: string; data?: { items?: BpvpProjectItem[] } }) =>
              s.key === "bpvp_projects",
          );
          if (bpvpSec?.data?.items && Array.isArray(bpvpSec.data.items)) {
            setBpvpProjects(bpvpSec.data.items);
          }
        }
      } catch (err) {
        console.error("Gagal mengambil data experience:", err);
      }
    };
    fetchExperiences();
    return () => {
      isMounted = false;
    };
  }, []);

  const formatDate = (dateStr?: string | null) => {
    if (!dateStr) return "Sekarang";
    const date = new Date(dateStr);
    return date.toLocaleDateString("id-ID", {
      month: "short",
      year: "numeric",
    });
  };

  return (
    <section className="py-4 space-y-8">
      <div className="space-y-2">
        <div
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider"
          style={{ color: "var(--color-brand)" }}
        >
          <Briefcase className="w-4 h-4" />
          <span>CAREER & JOURNEY</span>
        </div>
        <h2
          className="text-3xl sm:text-4xl font-extrabold tracking-tight"
          style={{ color: "var(--color-ink)" }}
        >
          Pengalaman & Kontribusi
        </h2>
        <p
          className="text-sm sm:text-base max-w-2xl"
          style={{ color: "var(--color-muted)" }}
        >
          Rekam jejak profesional dalam rekayasa perangkat lunak, pengelolaan database, dan sistem informasi. Gulir ke bawah untuk melihat detail proyek di BPVP Kendari.
        </p>
      </div>

      <div className="space-y-8">
        {experiences.map((exp, idx) => {
          const isBpvp = exp.company.toLowerCase().includes("bpvp");
          return (
            <div key={exp.id} className="space-y-6">
              {/* Main Experience Card */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="glare-hover p-6 rounded-2xl border space-y-3"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border-color)",
                }}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3
                      className="text-lg sm:text-xl font-bold"
                      style={{ color: "var(--color-ink)" }}
                    >
                      {exp.role}
                    </h3>
                    <div
                      className="text-sm font-semibold"
                      style={{ color: "var(--color-brand)" }}
                    >
                      {exp.company}
                    </div>
                  </div>

                  <div
                    className="flex flex-wrap items-center gap-3 text-xs font-mono"
                    style={{ color: "var(--color-muted)" }}
                  >
                    <span
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border"
                      style={{
                        backgroundColor: "var(--badge-bg)",
                        borderColor: "var(--badge-border)",
                        color: "var(--badge-text)",
                      }}
                    >
                      <Calendar className="w-3 h-3" />
                      {formatDate(exp.start_date)} — {formatDate(exp.end_date)}
                    </span>
                    {exp.location && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {exp.location}
                      </span>
                    )}
                  </div>
                </div>

                <p
                  className="text-sm sm:text-base leading-relaxed"
                  style={{ color: "var(--color-muted)" }}
                >
                  {exp.description}
                </p>
              </motion.div>

              {/* Vertical Flow of BPVP Kendari Projects */}
              {isBpvp && (
                <div
                  className="ml-4 sm:ml-8 pl-6 sm:pl-8 space-y-5 border-l-2"
                  style={{ borderColor: "rgba(79, 161, 255, 0.3)" }}
                >
                  <div
                    className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider"
                    style={{ color: "var(--color-brand)" }}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Proyek & Sistem yang Dikerjakan di BPVP Kendari</span>
                  </div>

                  {bpvpProjects.map((proj, pIdx) => {
                    const isOpen = expandedProject === pIdx;
                    return (
                      <motion.div
                        key={proj.title}
                        initial={{ opacity: 0, y: 22 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{
                          duration: 0.45,
                          delay: pIdx * 0.08,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="relative"
                      >
                        {/* Timeline Node Dot */}
                        <span
                          className="absolute -left-[31px] sm:-left-[39px] top-5 w-3 h-3 rounded-full border-2"
                          style={{
                            backgroundColor: isOpen
                              ? "var(--color-brand)"
                              : "var(--bg)",
                            borderColor: "var(--color-brand)",
                          }}
                        />

                        <div
                          className="glare-hover rounded-2xl border overflow-hidden transition-colors"
                          style={{
                            backgroundColor: "var(--surface)",
                            borderColor: isOpen
                              ? "rgba(79, 161, 255, 0.4)"
                              : "var(--border-color)",
                          }}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedProject(isOpen ? null : pIdx)
                            }
                            className="w-full p-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                          >
                            <div className="space-y-1 min-w-0">
                              <span
                                className="inline-block text-[11px] font-mono"
                                style={{ color: "var(--color-brand)" }}
                              >
                                {proj.tag}
                              </span>
                              <h4
                                className="text-base sm:text-lg font-bold"
                                style={{ color: "var(--color-ink)" }}
                              >
                                {proj.title}
                              </h4>
                            </div>
                            <ChevronDown
                              className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                                isOpen ? "rotate-180" : ""
                              }`}
                              style={{ color: "var(--color-brand)" }}
                            />
                          </button>

                          {isOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              transition={{ duration: 0.3, ease: "easeOut" }}
                              className="px-5 pb-5 space-y-4 border-t pt-4"
                              style={{ borderColor: "var(--border-subtle)" }}
                            >
                              <p
                                className="text-sm sm:text-base leading-relaxed"
                                style={{ color: "var(--color-muted)" }}
                              >
                                {proj.description}
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {proj.highlights.map((tag) => (
                                  <span
                                    key={tag}
                                    className="px-2.5 py-1 rounded-md text-[11px] font-mono"
                                    style={{
                                      backgroundColor: "var(--badge-bg)",
                                      color: "var(--badge-text)",
                                      border: "1px solid var(--badge-border)",
                                    }}
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
