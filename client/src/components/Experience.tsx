import { useEffect, useState } from "react";
import { motion } from "framer-motion";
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
        if (isMounted && Array.isArray(res.data?.data) && res.data.data.length > 0) {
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

  if (experiences.length === 0) return null;

  const formatDate = (dateStr?: string | null) => {
    if (!dateStr) return "Sekarang";
    const date = new Date(dateStr);
    return date.toLocaleDateString("id-ID", {
      month: "short",
      year: "numeric",
    });
  };

  return (
    <section
      id="experience"
      className="py-24 sm:py-32 px-6 sm:px-8 w-full"
      style={{
        fontFamily: "var(--font-body)",
        color: "var(--ink)",
      }}
    >
      {/* Full-width two-line heading */}
      <motion.h2
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="font-normal tracking-[-0.03em] leading-[0.98] max-w-3xl mb-16 sm:mb-24"
        style={{
          fontSize: "var(--step-head)",
          color: "var(--ink)",
        }}
      >
        Pengalaman Kerja & Kontribusi Institusi
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-start">
        {/* Left Columns (1–4): Atmospheric Portrait Image */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="md:col-span-4 space-y-4"
        >
          <img
            src="https://picsum.photos/id/877/800/1000"
            alt="Pepohonan tinggi dalam cahaya kabut pagi yang tenang"
            width={800}
            height={1000}
            className="w-full max-w-[260px] md:max-w-full aspect-[4/5] object-cover"
          />
          <p style={{ fontSize: "var(--step-small)", color: "var(--muted)" }}>
            Rekayasa perangkat lunak, tata kelola data, dan sistem informasi.
          </p>
        </motion.div>

        {/* Right Columns (5–12): Spacious Architectural Table */}
        <div className="md:col-span-8 space-y-10 min-w-0">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: idx * 0.06,
                ease: "easeOut",
              }}
              className="p-6 sm:p-8 space-y-3"
              style={{
                backgroundColor: "var(--surface)",
              }}
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <h3
                  className="font-medium tracking-[-0.02em]"
                  style={{ fontSize: "var(--step-lead)", color: "var(--ink)" }}
                >
                  {exp.role} — {exp.company}
                </h3>
                <span
                  className="shrink-0"
                  style={{ fontSize: "var(--step-small)", color: "var(--muted)" }}
                >
                  {formatDate(exp.start_date)} — {formatDate(exp.end_date)}
                </span>
              </div>

              {exp.location && (
                <div style={{ fontSize: "var(--step-small)", color: "var(--muted)" }}>
                  {exp.location}
                </div>
              )}

              <p
                className="leading-[1.6] pt-1"
                style={{ fontSize: "var(--step-body)", color: "var(--ink)" }}
              >
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
