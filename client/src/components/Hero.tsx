import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, Terminal } from "lucide-react";

interface HeroProps {
  title?: string;
  subtitle?: string;
  data?: {
    statusBadge?: string;
    avatarUrl?: string;
    ctaPrimaryText?: string;
    ctaPrimaryLink?: string;
    ctaSecondaryText?: string;
    ctaSecondaryLink?: string;
  };
  socials?: {
    github?: string;
    linkedin?: string;
    email?: string;
  };
  onNavigate?: (index: number) => void;
}

const ROLES = [
  "Full-Stack Web Developer",
  "Backend & API Architect",
  "Pranata Komputer (Prakom)",
  "Database & System Engineer",
];

const DEFAULT_AVATAR =
  "https://relxttjsqsvhesreewha.supabase.co/storage/v1/object/public/portfolio-assets/projects/1789713386781-953399969.webp";

export default function Hero({
  title,
  subtitle,
  data,
  socials,
  onNavigate,
}: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [imgSrc, setImgSrc] = useState(data?.avatarUrl || DEFAULT_AVATAR);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="py-6 sm:py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Identity, Rotating Role & Actions */}
        <div className="lg:col-span-7 space-y-6">
          <div
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border text-xs font-medium"
            style={{
              backgroundColor: "var(--badge-bg)",
              borderColor: "var(--badge-border)",
              color: "var(--badge-text)",
            }}
          >
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: "var(--color-brand)" }}
            />
            <span>{data?.statusBadge || "Magang Hub BPVP Kendari • Prakom"}</span>
          </div>

          <div className="space-y-3">
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08]"
              style={{ color: "var(--color-ink)" }}
            >
              {title || "Muh Asgar Fatwahyudi"}
            </h1>

            <div className="h-8 sm:h-9 flex items-center overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="text-lg sm:text-2xl font-bold tracking-tight"
                  style={{ color: "var(--color-brand)" }}
                >
                  {ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <p
            className="text-base sm:text-lg leading-relaxed max-w-xl"
            style={{ color: "var(--color-muted)" }}
          >
            {subtitle ||
              "Lulusan Sistem Informasi yang berfokus pada rekayasa aplikasi web, arsitektur backend, tata kelola database, dan antarmuka responsif untuk kebutuhan institusi dan bisnis."}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={() => onNavigate?.(3)}
              className="glare-hover inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold cursor-pointer transition-transform active:scale-95"
              style={{
                backgroundColor: "var(--color-brand)",
                color: "var(--on-accent)",
              }}
            >
              <span>{data?.ctaPrimaryText || "Lihat Proyek"}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate?.(4)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border cursor-pointer transition-colors hover:opacity-85"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border-color)",
                color: "var(--color-ink)",
              }}
            >
              <Mail className="w-4 h-4" />
              <span>{data?.ctaSecondaryText || "Hubungi Saya"}</span>
            </button>
          </div>

          {/* Quick Social Links */}
          <div
            className="flex flex-wrap items-center gap-5 pt-3 text-xs font-mono"
            style={{ color: "var(--color-muted)" }}
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" style={{ color: "var(--color-brand)" }} />
              Kendari, Indonesia
            </span>
            {socials?.github && (
              <a
                href={socials.github}
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
                style={{ color: "var(--color-ink)" }}
              >
                GitHub ↗
              </a>
            )}
            {socials?.linkedin && (
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:underline"
                style={{ color: "var(--color-ink)" }}
              >
                LinkedIn ↗
              </a>
            )}
          </div>
        </div>

        {/* Right Column: Glare Portrait Card */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[340px]">
            <div
              className="glare-hover rounded-2xl p-3 border"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "rgba(79, 161, 255, 0.25)",
                boxShadow: "0 24px 60px -15px rgba(79, 161, 255, 0.2)",
              }}
            >
              <div className="relative overflow-hidden rounded-xl aspect-[4/5]">
                <img
                  src={imgSrc}
                  onError={() =>
                    setImgSrc("https://picsum.photos/id/229/600/750")
                  }
                  alt="Muh Asgar Fatwahyudi"
                  width={600}
                  height={750}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="pt-3 px-1 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Terminal
                    className="w-4 h-4"
                    style={{ color: "var(--color-brand)" }}
                  />
                  <span className="font-semibold" style={{ color: "var(--color-ink)" }}>
                    Laravel • React • TS
                  </span>
                </div>
                <span className="font-mono" style={{ color: "var(--color-brand)" }}>
                  v2.0
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
