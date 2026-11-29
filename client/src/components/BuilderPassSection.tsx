import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { RotateCw, GitBranch, Award, Layers } from "lucide-react";

interface BuilderPassSectionProps {
  avatarUrl?: string;
  githubUrl?: string;
}

const DEFAULT_AVATAR =
  "https://relxttjsqsvhesreewha.supabase.co/storage/v1/object/public/portfolio-assets/projects/1789713386781-953399969.webp";

interface RadialBar {
  week: string;
  count: number;
  angle: number;
  length: number;
}

export default function BuilderPassSection({
  avatarUrl,
  githubUrl = "https://github.com/Asgarnet11",
}: BuilderPassSectionProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [flipped, setFlipped] = useState(false);
  const [imgSrc, setImgSrc] = useState(avatarUrl || DEFAULT_AVATAR);
  const [hoveredBar, setHoveredBar] = useState<RadialBar | null>(null);
  const [publicRepos, setPublicRepos] = useState<number>(24);

  useEffect(() => {
    let mounted = true;
    fetch("https://api.github.com/users/Asgarnet11")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (mounted && data && typeof data.public_repos === "number") {
          setPublicRepos(data.public_repos);
        }
      })
      .catch(() => {
        // Keep fallback count when offline
      });
    return () => {
      mounted = false;
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 16, y: px * 16 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  // Deterministic 52-week radial contribution bars
  const bars: RadialBar[] = useMemo(() => {
    const total = 52;
    const result: RadialBar[] = [];
    const baseDate = new Date(2026, 0, 4);
    for (let i = 0; i < total; i++) {
      const wave = Math.abs(Math.sin(i * 0.45) * 14 + Math.cos(i * 0.9) * 8);
      const count = Math.max(2, Math.round(wave + ((i * 7) % 11)));
      const d = new Date(baseDate);
      d.setDate(baseDate.getDate() + i * 7);
      const label = d.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
      result.push({
        week: label,
        count,
        angle: (i / total) * 360,
        length: 22 + Math.min(48, count * 1.5),
      });
    }
    return result;
  }, []);

  const totalContributions = useMemo(
    () => bars.reduce((acc, b) => acc + b.count, 0),
    [bars],
  );

  return (
    <div
      className="pt-8 border-t"
      style={{ borderColor: "var(--border-color)" }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Interactive 3D Lanyard Builder Pass */}
        <div className="lg:col-span-5 flex flex-col items-center">
          {/* Virtual Lanyard Strap */}
          <div className="flex flex-col items-center select-none pointer-events-none">
            <div
              className="w-4 h-8 rounded-b-sm"
              style={{
                background:
                  "linear-gradient(180deg, rgba(79,161,255,0.12), rgba(79,161,255,0.45))",
              }}
            />
            <div
              className="w-8 h-3 rounded-full border -mt-1"
              style={{
                backgroundColor: "var(--bg-surface-elevated)",
                borderColor: "rgba(79, 161, 255, 0.45)",
              }}
            />
          </div>

          {/* 3D Tilt + Flip Container */}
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
            className="w-full max-w-[300px] cursor-pointer select-none -mt-1"
            style={{ perspective: "1100px" }}
          >
            <motion.div
              animate={{
                rotateX: tilt.x,
                rotateY: flipped ? 180 + tilt.y : tilt.y,
              }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
              className="relative w-full h-[400px]"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* FRONT FACE */}
              <div
                className="glare-hover absolute inset-0 rounded-2xl border p-5 flex flex-col justify-between"
                style={{
                  backfaceVisibility: "hidden",
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "rgba(79, 161, 255, 0.35)",
                  boxShadow: "0 24px 60px -15px rgba(79, 161, 255, 0.25)",
                }}
              >
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span style={{ color: "var(--color-brand)" }}>
                    BUILDER PASS
                  </span>
                  <span style={{ color: "var(--color-muted)" }}>NO. 001</span>
                </div>

                <div
                  className="mx-auto w-28 h-28 rounded-2xl overflow-hidden border"
                  style={{
                    borderColor: "rgba(79, 161, 255, 0.35)",
                    background:
                      "radial-gradient(circle at 50% 35%, rgba(79, 161, 255, 0.22), rgba(20, 21, 22, 0.95) 80%)",
                  }}
                >
                  <img
                    src={imgSrc}
                    onError={() =>
                      setImgSrc("https://picsum.photos/id/229/300/300")
                    }
                    alt="Muh Asgar Fatwahyudi"
                    width={200}
                    height={200}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="text-center space-y-1">
                  <div
                    className="text-lg font-extrabold tracking-tight"
                    style={{ color: "var(--color-ink)" }}
                  >
                    Muh Asgar Fatwahyudi
                  </div>
                  <div
                    className="text-xs font-medium"
                    style={{ color: "var(--color-brand)" }}
                  >
                    Full-Stack & Prakom BPVP Kendari
                  </div>
                </div>

                <div className="flex flex-wrap justify-center gap-1.5">
                  {["BPVP Kendari", "a2sultra.com", "Sistem Informasi"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded text-[10px] font-mono border"
                        style={{
                          backgroundColor: "var(--badge-bg)",
                          borderColor: "var(--badge-border)",
                          color: "var(--badge-text)",
                        }}
                      >
                        {tag}
                      </span>
                    ),
                  )}
                </div>

                <div
                  className="pt-2 border-t flex items-center justify-between text-[11px] font-mono"
                  style={{
                    borderColor: "var(--border-subtle)",
                    color: "var(--color-muted)",
                  }}
                >
                  <span>Tap to flip</span>
                  <RotateCw className="w-3.5 h-3.5" style={{ color: "var(--color-brand)" }} />
                </div>
              </div>

              {/* BACK FACE */}
              <div
                className="glare-hover absolute inset-0 rounded-2xl border p-5 flex flex-col justify-between"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                  backgroundColor: "var(--bg-surface-elevated)",
                  borderColor: "rgba(79, 161, 255, 0.45)",
                  boxShadow: "0 24px 60px -15px rgba(79, 161, 255, 0.25)",
                }}
              >
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span style={{ color: "var(--color-brand)" }}>
                    TECH CREDENTIALS
                  </span>
                  <span style={{ color: "var(--color-muted)" }}>2026</span>
                </div>

                <div className="space-y-3">
                  <div>
                    <div
                      className="text-[11px] font-mono uppercase"
                      style={{ color: "var(--color-muted)" }}
                    >
                      Core Stack
                    </div>
                    <div
                      className="text-xs font-semibold mt-1 leading-relaxed"
                      style={{ color: "var(--color-ink)" }}
                    >
                      PHP / Laravel • TypeScript • React • Node.js • PostgreSQL • Python / Streamlit
                    </div>
                  </div>

                  <div>
                    <div
                      className="text-[11px] font-mono uppercase"
                      style={{ color: "var(--color-muted)" }}
                    >
                      Current Focus
                    </div>
                    <div
                      className="text-xs mt-1 leading-relaxed"
                      style={{ color: "var(--color-ink)" }}
                    >
                      Sistem MCS, PRODIK, Dashboard Monitoring BPVP Kendari & Solusi Web a2sultra.com
                    </div>
                  </div>
                </div>

                <div
                  className="p-3 rounded-xl border text-center space-y-1"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: "var(--border-color)",
                  }}
                >
                  <div
                    className="text-[11px] font-mono"
                    style={{ color: "var(--color-brand)" }}
                  >
                    afatwahyudi@gmail.com
                  </div>
                  <div
                    className="text-[10px] font-mono"
                    style={{ color: "var(--color-muted)" }}
                  >
                    Kendari, Sulawesi Tenggara
                  </div>
                </div>

                <div
                  className="pt-2 border-t flex items-center justify-between text-[11px] font-mono"
                  style={{
                    borderColor: "var(--border-subtle)",
                    color: "var(--color-muted)",
                  }}
                >
                  <span>Tap to flip back</span>
                  <RotateCw className="w-3.5 h-3.5" style={{ color: "var(--color-brand)" }} />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Right: Radial GitHub Contributions Visualizer */}
        <div className="lg:col-span-7 flex flex-col items-center space-y-6">
          <div className="text-center space-y-1">
            <div
              className="text-xs font-mono uppercase tracking-wider"
              style={{ color: "var(--color-brand)" }}
            >
              A YEAR OF BUILDING
            </div>
            <h3
              className="text-2xl sm:text-3xl font-extrabold tracking-tight"
              style={{ color: "var(--color-ink)" }}
            >
              GitHub Activity & Builder Metrics
            </h3>
          </div>

          {/* Radial SVG Sunburst Chart */}
          <div className="relative w-[290px] h-[290px] sm:w-[330px] sm:h-[330px] flex items-center justify-center">
            <svg
              viewBox="-150 -150 300 300"
              className="w-full h-full overflow-visible"
            >
              <circle
                cx="0"
                cy="0"
                r="74"
                fill="none"
                stroke="rgba(79, 161, 255, 0.16)"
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
                  <line
                    key={idx}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={isHovered ? "#ffffff" : "#4fa1ff"}
                    strokeOpacity={isHovered ? 1 : 0.35 + (bar.count / 35) * 0.65}
                    strokeWidth={isHovered ? 4.5 : 3}
                    strokeLinecap="round"
                    className="cursor-pointer transition-all duration-150"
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
                    commits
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
                    {totalContributions}+
                  </div>
                  <div
                    className="text-[11px] leading-tight mt-1 max-w-[120px]"
                    style={{ color: "var(--color-muted)" }}
                  >
                    kontribusi kode dalam 12 bulan
                  </div>
                </>
              )}
            </div>
          </div>

          {/* 3 Summary Stats */}
          <div className="grid grid-cols-3 gap-4 w-full max-w-md text-center">
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="glare-hover p-3.5 rounded-2xl border hover:opacity-85 transition-opacity"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border-color)",
              }}
            >
              <div className="flex items-center justify-center gap-1.5">
                <GitBranch className="w-4 h-4" style={{ color: "var(--color-brand)" }} />
                <span className="text-xl font-extrabold" style={{ color: "var(--color-ink)" }}>
                  {publicRepos}
                </span>
              </div>
              <div className="text-[11px] mt-1" style={{ color: "var(--color-muted)" }}>
                public repos
              </div>
            </a>

            <div
              className="p-3.5 rounded-2xl border"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border-color)",
              }}
            >
              <div className="flex items-center justify-center gap-1.5">
                <Layers className="w-4 h-4" style={{ color: "var(--color-brand)" }} />
                <span className="text-xl font-extrabold" style={{ color: "var(--color-ink)" }}>
                  4+
                </span>
              </div>
              <div className="text-[11px] mt-1" style={{ color: "var(--color-muted)" }}>
                sistem BPVP
              </div>
            </div>

            <div
              className="p-3.5 rounded-2xl border"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border-color)",
              }}
            >
              <div className="flex items-center justify-center gap-1.5">
                <Award className="w-4 h-4" style={{ color: "var(--color-brand)" }} />
                <span className="text-xl font-extrabold" style={{ color: "var(--color-ink)" }}>
                  2026
                </span>
              </div>
              <div className="text-[11px] mt-1" style={{ color: "var(--color-muted)" }}>
                Prakom aktif
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
