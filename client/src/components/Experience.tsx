import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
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

const DEFAULT_EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-default-1",
    role: "Pranata Komputer (Magang Hub)",
    company: "BPVP Kendari",
    location: "Kendari, Sulawesi Tenggara",
    start_date: "2025-10-01",
    end_date: null,
    description:
      "Berpartisipasi dalam perancangan dan pemeliharaan aplikasi web, dashboard monitoring, serta integrasi API untuk mendukung digitalisasi proses kerja.",
  },
];

export default function Experience() {
  const [experiences, setExperiences] =
    useState<ExperienceItem[]>(DEFAULT_EXPERIENCES);

  useEffect(() => {
    let isMounted = true;
    const fetchExperiences = async () => {
      try {
        const res = await api.get("/experiences/public");
        if (
          isMounted &&
          Array.isArray(res.data?.data) &&
          res.data.data.length > 0
        ) {
          setExperiences(res.data.data);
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
          Rekam jejak profesional dalam rekayasa perangkat lunak, pengelolaan database, dan sistem informasi.
        </p>
      </div>

      <div className="space-y-4">
        {experiences.map((exp, idx) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.06 }}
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
        ))}
      </div>
    </section>
  );
}
