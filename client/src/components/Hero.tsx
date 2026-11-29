import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  Code2,
  Database,
  Globe,
  Mail,
  MapPin,
  Terminal,
} from "lucide-react";
import BuilderPassSection, { type BuilderPassData } from "./BuilderPassSection";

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
  builderPass?: BuilderPassData;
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
  builderPass,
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
    <section className="py-4 sm:py-8 space-y-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Identity, Rotating Role & Actions */}
        <div className="lg:col-span-7 space-y-5">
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

          <div className="space-y-2.5">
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

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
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
            className="flex flex-wrap items-center gap-5 pt-2 text-xs font-mono"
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
            <a
              href="https://a2sultra.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
              style={{ color: "var(--color-brand)" }}
            >
              a2sultra.com ↗
            </a>
          </div>
        </div>

        {/* Right Column: Glare Portrait Card with Ambient Halo */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[360px]">
            <div
              className="glare-hover rounded-2xl p-3 border"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "rgba(79, 161, 255, 0.25)",
                boxShadow: "0 24px 60px -15px rgba(79, 161, 255, 0.22)",
              }}
            >
              <div
                className="relative overflow-hidden rounded-xl aspect-[4/4] flex items-end justify-center"
                style={{
                  background:
                    "radial-gradient(circle at 50% 35%, rgba(79, 161, 255, 0.22), rgba(20, 21, 22, 0.95) 75%)",
                }}
              >
                <img
                  src={imgSrc}
                  onError={() =>
                    setImgSrc("https://picsum.photos/id/229/600/600")
                  }
                  alt="Muh Asgar Fatwahyudi"
                  width={600}
                  height={600}
                  className="w-full h-full object-cover object-top"
                />
                <div
                  className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-mono backdrop-blur-md border"
                  style={{
                    backgroundColor: "rgba(20, 21, 22, 0.72)",
                    borderColor: "rgba(79, 161, 255, 0.3)",
                    color: "#8ec5ff",
                  }}
                >
                  Prakom • BPVP Kendari
                </div>
              </div>

              <div className="pt-3 px-1 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Terminal
                    className="w-4 h-4"
                    style={{ color: "var(--color-brand)" }}
                  />
                  <span className="font-semibold" style={{ color: "var(--color-ink)" }}>
                    Laravel • React • TypeScript
                  </span>
                </div>
                <span className="font-mono" style={{ color: "var(--color-brand)" }}>
                  2026
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Highlights Strip so Home feels rich & complete */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => onNavigate?.(2)}
          className="glare-hover p-4 rounded-2xl border text-left flex items-start gap-3.5 cursor-pointer transition-colors"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--border-color)",
          }}
        >
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
            style={{
              backgroundColor: "var(--badge-bg)",
              color: "var(--color-brand)",
            }}
          >
            <Building2 className="w-4 h-4" />
          </div>
          <div>
            <div className="text-sm font-bold" style={{ color: "var(--color-ink)" }}>
              BPVP Kendari
            </div>
            <div className="text-xs mt-0.5" style={{ color: "var(--color-muted)" }}>
              Pranata Komputer — Sistem MCS, PRODIK & Streamlit
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate?.(1)}
          className="glare-hover p-4 rounded-2xl border text-left flex items-start gap-3.5 cursor-pointer transition-colors"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--border-color)",
          }}
        >
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
            style={{
              backgroundColor: "var(--badge-bg)",
              color: "var(--color-brand)",
            }}
          >
            <Code2 className="w-4 h-4" />
          </div>
          <div>
            <div className="text-sm font-bold" style={{ color: "var(--color-ink)" }}>
              Full-Stack & API
            </div>
            <div className="text-xs mt-0.5" style={{ color: "var(--color-muted)" }}>
              PHP/Laravel, TypeScript, React, Node.js
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate?.(3)}
          className="glare-hover p-4 rounded-2xl border text-left flex items-start gap-3.5 cursor-pointer transition-colors"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--border-color)",
          }}
        >
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
            style={{
              backgroundColor: "var(--badge-bg)",
              color: "var(--color-brand)",
            }}
          >
            <Database className="w-4 h-4" />
          </div>
          <div>
            <div className="text-sm font-bold" style={{ color: "var(--color-ink)" }}>
              Data & Monitoring
            </div>
            <div className="text-xs mt-0.5" style={{ color: "var(--color-muted)" }}>
              PostgreSQL, MySQL, Dashboard & Validasi Data
            </div>
          </div>
        </button>

        <a
          href="https://a2sultra.com"
          target="_blank"
          rel="noopener noreferrer"
          className="glare-hover p-4 rounded-2xl border text-left flex items-start gap-3.5 transition-colors hover:opacity-90"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "rgba(79, 161, 255, 0.25)",
          }}
        >
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
            style={{
              backgroundColor: "var(--badge-bg)",
              color: "var(--color-brand)",
            }}
          >
            <Globe className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-bold flex items-center gap-1" style={{ color: "var(--color-ink)" }}>
              <span>a2sultra.com</span>
              <ArrowUpRight className="w-3.5 h-3.5" style={{ color: "var(--color-brand)" }} />
            </div>
            <div className="text-xs mt-0.5" style={{ color: "var(--color-muted)" }}>
              Website Bisnis & Kolaborasi Layanan Digital
            </div>
          </div>
        </a>
      </div>

      {/* Interactive 3D Builder Pass & Radial GitHub Contributions */}
      <BuilderPassSection
        avatarUrl={data?.avatarUrl}
        githubUrl={socials?.github}
        passData={builderPass}
      />
    </section>
  );
}
