import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { RotateCw, GitBranch, Award, Layers } from "lucide-react";

export interface BuilderPassData {
  passNumber?: string;
  roleLabel?: string;
  orgLine?: string;
  githubUsername?: string;
  coreStack?: string;
  focusSummary?: string;
}

interface BuilderPassSectionProps {
  avatarUrl?: string;
  githubUrl?: string;
  passData?: BuilderPassData;
}

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

interface RadialBar {
  week: string;
  count: number;
  angle: number;
  length: number;
}

const DEFAULT_AVATAR =
  "https://relxttjsqsvhesreewha.supabase.co/storage/v1/object/public/portfolio-assets/projects/1789713386781-953399969.webp";

export default function BuilderPassSection({
  avatarUrl,
  githubUrl,
  passData,
}: BuilderPassSectionProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50, active: false });
  const [flipped, setFlipped] = useState(false);
  const [imgSrc, setImgSrc] = useState(avatarUrl || DEFAULT_AVATAR);
  const [hoveredBar, setHoveredBar] = useState<RadialBar | null>(null);

  const username = passData?.githubUsername?.trim() || "Asgarnet11";
  const resolvedGithubUrl = githubUrl || `https://github.com/${username}`;

  const [publicRepos, setPublicRepos] = useState<number | null>(null);
  const [weeklyData, setWeeklyData] = useState<
    Array<{ week: string; count: number }>
  >([]);
  const [totalContributions, setTotalContributions] = useState<number | null>(
    null,
  );

  useEffect(() => {
    if (avatarUrl) setImgSrc(avatarUrl);
  }, [avatarUrl]);

  useEffect(() => {
    let mounted = true;

    fetch(`https://api.github.com/users/${encodeURIComponent(username)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (mounted && data && typeof data.public_repos === "number") {
          setPublicRepos(data.public_repos);
        }
      })
      .catch(() => {});

    fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
    )
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!mounted || !data) return;
        const contribs: ContributionDay[] = Array.isArray(data.contributions)
          ? data.contributions
          : [];
        if (contribs.length === 0) return;

        // Group daily contributions into 52 weekly buckets
        const weeks: Array<{ week: string; count: number }> = [];
        for (let i = 0; i < contribs.length; i += 7) {
          const slice = contribs.slice(i, i + 7);
          const sum = slice.reduce((acc, d) => acc + (d.count || 0), 0);
          const startD = new Date(slice[0].date);
          const label = startD.toLocaleDateString("id-ID", {
            day: "numeric",
            month: "short",
            year: "numeric",
          });
          weeks.push({ week: label, count: sum });
        }
        const last52 = weeks.slice(-52);
        setWeeklyData(last52);
        const total =
          typeof data.total?.lastYear === "number"
            ? data.total.lastYear
            : contribs.reduce((acc, d) => acc + (d.count || 0), 0);
        setTotalContributions(total);
      })
      .catch(() => {});

    return () => {
      mounted = false;
    };
  }, [username]);

  const bars: RadialBar[] = useMemo(() => {
    const source =
      weeklyData.length > 0
        ? weeklyData
        : Array.from({ length: 52 }, (_, i) => ({
            week: `Minggu ${i + 1}`,
            count: 0,
          }));
    const maxCount = Math.max(1, ...source.map((w) => w.count));

    return source.map((w, i) => ({
      week: w.week,
      count: w.count,
      angle: (i / source.length) * 360,
      length: w.count === 0 ? 10 : 16 + Math.round((w.count / maxCount) * 52),
    }));
  }, [weeklyData]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / rect.width;
    const ry = (e.clientY - rect.top) / rect.height;
    setTilt({ x: -(ry - 0.5) * 18, y: (rx - 0.5) * 18 });
    setGlare({ x: rx * 100, y: ry * 100, active: true });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setGlare((g) => ({ ...g, active: false }));
  };

  return (
    <div
      className="pt-10 border-t"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Swinging Lanyard + 3D Specular Builder Pass */}
        <motion.div
          initial={{ opacity: 0, y: 20, rotate: -3 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 120, damping: 14 }}
          style={{ transformOrigin: "top center" }}
          className="lg:col-span-5 flex flex-col items-center"
        >
          {/* Lanyard Ribbon & Metallic Clasp */}
          <div className="flex flex-col items-center select-none pointer-events-none">
            <div
              className="w-5 h-10"
              style={{
                background:
                  "linear-gradient(180deg, rgba(79,161,255,0.05) 0%, rgba(79,161,255,0.35) 100%)",
                borderLeft: "1px solid rgba(255,255,255,0.08)",
                borderRight: "1px solid rgba(255,255,255,0.08)",
              }}
            />
            <div
              className="w-9 h-3.5 rounded-full border flex items-center justify-center -mt-1"
              style={{
                backgroundColor: "#1e2229",
                borderColor: "rgba(255,255,255,0.22)",
              }}
            >
              <span className="w-4 h-1 rounded-full bg-white/30" />
            </div>
          </div>

          {/* 3D Tilt + Click-to-Flip Card */}
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={() => setFlipped((f) => !f)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setFlipped((f) => !f);
              }
            }}
            aria-label="Builder Pass 3D, klik untuk membalik kartu"
            className="w-full max-w-[296px] cursor-pointer select-none -mt-0.5"
            style={{ perspective: "1200px" }}
          >
            <motion.div
              animate={{
                rotateX: tilt.x,
                rotateY: flipped ? 180 + tilt.y : tilt.y,
              }}
              transition={{ type: "spring", stiffness: 240, damping: 22 }}
              className="relative w-full h-[410px]"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* FRONT FACE */}
              <div
                className="absolute inset-0 rounded-2xl border overflow-hidden flex flex-col justify-between"
                style={{
                  backfaceVisibility: "hidden",
                  backgroundColor: "#111317",
                  borderColor: "rgba(255, 255, 255, 0.14)",
                  boxShadow: "0 30px 70px -15px rgba(0, 0, 0, 0.75)",
                }}
              >
                {/* Live Mouse-Tracking Specular Reflection */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
                  style={{
                    opacity: glare.active ? 1 : 0,
                    background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.16), transparent 55%)`,
                  }}
                />

                {/* Top Header Strip */}
                <div className="px-5 pt-5 pb-3 flex items-center justify-between text-[10px] font-mono tracking-widest">
                  <span style={{ color: "var(--color-brand)" }}>
                    BUILDER PASS
                  </span>
                  <span className="text-white/50">
                    {passData?.passNumber || "NO. 001"}
                  </span>
                </div>

                {/* Full-Width Portrait Frame */}
                <div className="relative mx-5 h-44 rounded-xl overflow-hidden bg-[#181b20]">
                  <img
                    src={imgSrc}
                    onError={() =>
                      setImgSrc("https://picsum.photos/id/229/400/400")
                    }
                    alt="Muh Asgar Fatwahyudi"
                    width={320}
                    height={320}
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-14 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(17,19,23,0.9), transparent)",
                    }}
                  />
                </div>

                {/* Identity & Single-Line Affiliation */}
                <div className="px-5 pt-3 space-y-1">
                  <div className="text-lg font-extrabold tracking-tight text-white">
                    Muh Asgar Fatwahyudi
                  </div>
                  <div
                    className="text-xs font-medium"
                    style={{ color: "var(--color-brand)" }}
                  >
                    {passData?.roleLabel || "Web Developer & Pranata Komputer"}
                  </div>
                  <div className="text-[11px] font-mono text-white/50 pt-1">
                    {passData?.orgLine || "BPVP Kendari • a2sultra.com"}
                  </div>
                </div>

                {/* Bottom Footer */}
                <div className="px-5 py-3.5 mt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-white/45">
                  <span>@{username}</span>
                  <span className="inline-flex items-center gap-1.5 text-white/70">
                    <span>Tap to flip</span>
                    <RotateCw className="w-3 h-3" style={{ color: "var(--color-brand)" }} />
                  </span>
                </div>
              </div>

              {/* BACK FACE */}
              <div
                className="absolute inset-0 rounded-2xl border p-5 flex flex-col justify-between"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                  backgroundColor: "#14171c",
                  borderColor: "rgba(79, 161, 255, 0.35)",
                  boxShadow: "0 30px 70px -15px rgba(0, 0, 0, 0.75)",
                }}
              >
                <div className="flex items-center justify-between text-[10px] font-mono tracking-widest">
                  <span style={{ color: "var(--color-brand)" }}>
                    CREDENTIALS
                  </span>
                  <span className="text-white/50">2026</span>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-white/45">
                      Core Stack
                    </div>
                    <p className="text-xs font-medium leading-relaxed text-white/90">
                      {passData?.coreStack ||
                        "PHP / Laravel, TypeScript, React, Node.js, PostgreSQL, Python / Streamlit"}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-white/45">
                      Current Focus
                    </div>
                    <p className="text-xs leading-relaxed text-white/75">
                      {passData?.focusSummary ||
                        "Sistem Informasi MCS & PRODIK, Dashboard Monitoring BPVP Kendari, serta Solusi Digital a2sultra.com."}
                    </p>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 text-center space-y-0.5">
                  <div
                    className="text-[11px] font-mono"
                    style={{ color: "var(--color-brand)" }}
                  >
                    afatwahyudi@gmail.com
                  </div>
                  <div className="text-[10px] font-mono text-white/45">
                    Kendari, Sulawesi Tenggara
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-white/45">
                  <span>Tap to flip back</span>
                  <RotateCw className="w-3 h-3" style={{ color: "var(--color-brand)" }} />
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Right: Real GitHub Contributions Radial Visualizer */}
        <div className="lg:col-span-7 flex flex-col items-center space-y-6">
          <div className="text-center space-y-1">
            <div
              className="text-[11px] font-mono uppercase tracking-[0.2em]"
              style={{ color: "var(--color-brand)" }}
            >
              A YEAR OF BUILDING
            </div>
            <h3
              className="text-2xl sm:text-3xl font-extrabold tracking-tight"
              style={{ color: "var(--color-ink)" }}
            >
              GitHub Activity
            </h3>
          </div>

          {/* Radial SVG Sunburst */}
          <div className="relative w-[290px] h-[290px] sm:w-[330px] sm:h-[330px] flex items-center justify-center">
            <svg
              viewBox="-155 -155 310 310"
              className="w-full h-full overflow-visible"
            >
              <circle
                cx="0"
                cy="0"
                r="74"
                fill="none"
                stroke="rgba(255, 255, 255, 0.08)"
                strokeWidth="1"
              />
              {bars.map((bar, idx) => {
                const rad = ((bar.angle - 90) * Math.PI) / 180;
                const innerR = 78;
                const outerR = innerR + bar.length;
                const x1 = Math.cos(rad) * innerR;
                const y1 = Math.sin(rad) * innerR;
                const x2 = Math.cos(rad) * outerR;
                const y2 = Math.sin(rad) * outerR;
                const isHovered = hoveredBar?.week === bar.week;

                return (
                  <motion.line
                    key={idx}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.01,
                      ease: "easeOut",
                    }}
                    stroke={isHovered ? "#ffffff" : "#4fa1ff"}
                    strokeOpacity={
                      isHovered ? 1 : bar.count === 0 ? 0.18 : 0.4 + Math.min(0.6, bar.count / 25)
                    }
                    strokeWidth={isHovered ? 4.5 : 3}
                    strokeLinecap="round"
                    className="cursor-pointer transition-colors duration-150"
                    onMouseEnter={() => setHoveredBar(bar)}
                    onMouseLeave={() => setHoveredBar(null)}
                  />
                );
              })}
            </svg>

            {/* Center Metric Display */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-6">
              {hoveredBar ? (
                <>
                  <div
                    className="text-2xl font-extrabold"
                    style={{ color: "var(--color-brand)" }}
                  >
                    {hoveredBar.count}
                  </div>
                  <div
                    className="text-[11px] font-mono mt-0.5"
                    style={{ color: "var(--color-ink)" }}
                  >
                    contributions
                  </div>
                  <div
                    className="text-[10px] font-mono mt-1"
                    style={{ color: "var(--color-muted)" }}
                  >
                    {hoveredBar.week}
                  </div>
                </>
              ) : (
                <>
                  <div
                    className="text-3xl sm:text-4xl font-extrabold tracking-tight"
                    style={{ color: "var(--color-ink)" }}
                  >
                    {totalContributions !== null
                      ? totalContributions.toLocaleString("id-ID")
                      : "—"}
                  </div>
                  <div
                    className="text-[11px] leading-tight mt-1 max-w-[130px]"
                    style={{ color: "var(--color-muted)" }}
                  >
                    GitHub contributions in the last 12 months
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Minimal Stat Strip (Clean, no bloated cards) */}
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 pt-2 text-center">
            <a
              href={resolvedGithubUrl}
              target="_blank"
              rel="noreferrer"
              className="group hover:opacity-80 transition-opacity"
            >
              <div className="text-2xl font-extrabold flex items-center justify-center gap-1.5" style={{ color: "var(--color-ink)" }}>
                <GitBranch className="w-4 h-4" style={{ color: "var(--color-brand)" }} />
                <span>{publicRepos !== null ? publicRepos : "—"}</span>
              </div>
              <div className="text-[11px] mt-0.5" style={{ color: "var(--color-muted)" }}>
                public repositories
              </div>
            </a>

            <div>
              <div className="text-2xl font-extrabold flex items-center justify-center gap-1.5" style={{ color: "var(--color-ink)" }}>
                <Layers className="w-4 h-4" style={{ color: "var(--color-brand)" }} />
                <span>BPVP</span>
              </div>
              <div className="text-[11px] mt-0.5" style={{ color: "var(--color-muted)" }}>
                Pranata Komputer
              </div>
            </div>

            <a
              href="https://a2sultra.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity"
            >
              <div className="text-2xl font-extrabold flex items-center justify-center gap-1.5" style={{ color: "var(--color-ink)" }}>
                <Award className="w-4 h-4" style={{ color: "var(--color-brand)" }} />
                <span>A2Sultra</span>
              </div>
              <div className="text-[11px] mt-0.5" style={{ color: "var(--color-muted)" }}>
                business partner
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
