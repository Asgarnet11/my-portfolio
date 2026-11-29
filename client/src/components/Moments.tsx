import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Camera, ChevronLeft, ChevronRight } from "lucide-react";

interface MomentItem {
  id: string;
  title: string;
  caption: string;
  year: string;
  image: string;
  depth: "front" | "mid" | "back";
}

const MOMENTS: MomentItem[] = [
  {
    id: "m1",
    title: "Pranata Komputer — BPVP Kendari",
    caption: "Pengembangan sistem MCS, PRODIK & dashboard monitoring pelatihan.",
    year: "2026",
    image:
      "https://relxttjsqsvhesreewha.supabase.co/storage/v1/object/public/portfolio-assets/projects/1789713386781-953399969.webp",
    depth: "front",
  },
  {
    id: "m2",
    title: "Dashboard Monitoring Pelatihan",
    caption: "Visualisasi data kuota & progres pelatihan berbasis Streamlit.",
    year: "2026",
    image: "https://picsum.photos/id/180/720/520",
    depth: "mid",
  },
  {
    id: "m3",
    title: "Kolaborasi Bisnis a2sultra.com",
    caption: "Membangun solusi website & transformasi digital bersama tim.",
    year: "2026",
    image: "https://picsum.photos/id/1/720/520",
    depth: "front",
  },
  {
    id: "m4",
    title: "Arsitektur Backend & Database",
    caption: "Perancangan skema relasional PostgreSQL & RESTful API.",
    year: "2025",
    image: "https://picsum.photos/id/60/720/520",
    depth: "back",
  },
  {
    id: "m5",
    title: "Pengolahan & Validasi Data",
    caption: "Sinkronisasi dataset operasional & perbaikan sistem.",
    year: "2025",
    image: "https://picsum.photos/id/3/720/520",
    depth: "mid",
  },
];

export default function Moments() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const scrollTrack = (dir: number) => {
    const next = Math.max(0, Math.min(MOMENTS.length - 1, activeIdx + dir));
    setActiveIdx(next);
    if (trackRef.current) {
      const cardWidth = 340;
      trackRef.current.scrollTo({
        left: next * cardWidth,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-4 space-y-8 relative">
      {/* Header + Controls */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <div
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider"
            style={{ color: "var(--color-brand)" }}
          >
            <Camera className="w-4 h-4" />
            <span>MOMENTS</span>
          </div>
          <h2
            className="text-3xl sm:text-5xl font-extrabold tracking-tight"
            style={{ color: "var(--color-ink)" }}
          >
            Di balik layar &amp; perjalanan.
          </h2>
          <p
            className="text-sm sm:text-base max-w-2xl"
            style={{ color: "var(--color-muted)" }}
          >
            Dokumentasi proses rekayasa sistem, kolaborasi tim di BPVP Kendari, hingga pengembangan layanan digital.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => scrollTrack(-1)}
            disabled={activeIdx === 0}
            aria-label="Momen sebelumnya"
            className="p-2.5 rounded-full border cursor-pointer disabled:opacity-35 transition-opacity"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-color)",
              color: "var(--color-ink)",
            }}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollTrack(1)}
            disabled={activeIdx === MOMENTS.length - 1}
            aria-label="Momen berikutnya"
            className="p-2.5 rounded-full border cursor-pointer disabled:opacity-35 transition-opacity"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-color)",
              color: "var(--color-ink)",
            }}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Parallax Stage */}
      <div className="relative">
        {/* Giant Background Anchor Typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-[0.06]"
        >
          <span
            className="text-6xl sm:text-8xl lg:text-9xl font-extrabold tracking-tight whitespace-nowrap"
            style={{ color: "var(--color-ink)" }}
          >
            Off the screen, in the work.
          </span>
        </div>

        {/* Scrollable Parallax Track */}
        <div
          ref={trackRef}
          className="relative z-10 flex items-center gap-6 overflow-x-auto custom-scrollbar pb-6 pt-4 snap-x snap-mandatory"
        >
          {MOMENTS.map((item, idx) => {
            const scaleClass =
              item.depth === "front"
                ? "w-[290px] sm:w-[340px]"
                : item.depth === "mid"
                  ? "w-[250px] sm:w-[290px] sm:translate-y-4"
                  : "w-[220px] sm:w-[250px] sm:-translate-y-4 opacity-85 hover:opacity-100";

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, x: 40, scale: 0.94 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6, scale: 1.02 }}
                onClick={() => setActiveIdx(idx)}
                className={`snap-start shrink-0 glare-hover rounded-2xl border overflow-hidden cursor-pointer transition-opacity ${scaleClass}`}
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor:
                    activeIdx === idx
                      ? "rgba(79, 161, 255, 0.45)"
                      : "var(--border-color)",
                }}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#0c0d0f]">
                  <img
                    src={item.image}
                    alt={item.title}
                    width={720}
                    height={520}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className="text-sm font-bold truncate"
                      style={{ color: "var(--color-ink)" }}
                    >
                      {item.title}
                    </h3>
                    <span
                      className="text-[11px] font-mono shrink-0"
                      style={{ color: "var(--color-brand)" }}
                    >
                      {item.year}
                    </span>
                  </div>
                  <p
                    className="text-xs leading-relaxed line-clamp-2"
                    style={{ color: "var(--color-muted)" }}
                  >
                    {item.caption}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
