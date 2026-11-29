import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { api } from "../lib/api";

export interface MomentItem {
  id: string;
  title: string;
  year: string;
  imageUrl: string;
  depth: "front" | "mid" | "back";
}

interface MomentsProps {
  scrollContainerRef?: React.RefObject<HTMLDivElement | null>;
}

const DEFAULT_MOMENTS: MomentItem[] = [
  {
    id: "m1",
    title: "Pranata Komputer — BPVP Kendari",
    year: "2026",
    imageUrl:
      "https://relxttjsqsvhesreewha.supabase.co/storage/v1/object/public/portfolio-assets/projects/1789713386781-953399969.webp",
    depth: "front",
  },
  {
    id: "m2",
    title: "Sistem Manajemen Calon Siswa (MCS)",
    year: "2026",
    imageUrl:
      "https://relxttjsqsvhesreewha.supabase.co/storage/v1/object/public/portfolio-assets/projects/1789713386781-953399969.webp",
    depth: "mid",
  },
  {
    id: "m3",
    title: "Dashboard Monitoring Pelatihan",
    year: "2026",
    imageUrl:
      "https://relxttjsqsvhesreewha.supabase.co/storage/v1/object/public/portfolio-assets/projects/1789713386781-953399969.webp",
    depth: "back",
  },
];

// Positioned across vertical & depth lanes just like the reference video
const LANE_LAYOUTS = [
  { top: "14%", startX: 65, endX: -120, size: "w-[220px] sm:w-[290px]" },
  { top: "54%", startX: 95, endX: -145, size: "w-[260px] sm:w-[340px]" },
  { top: "20%", startX: 130, endX: -110, size: "w-[170px] sm:w-[210px]" },
  { top: "58%", startX: 165, endX: -130, size: "w-[200px] sm:w-[250px]" },
  { top: "16%", startX: 205, endX: -120, size: "w-[240px] sm:w-[310px]" },
  { top: "52%", startX: 240, endX: -140, size: "w-[180px] sm:w-[220px]" },
];

function FloatingMomentPhoto({
  item,
  layout,
  scrollYProgress,
}: {
  item: MomentItem;
  layout: (typeof LANE_LAYOUTS)[number];
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    [`${layout.startX}vw`, `${layout.endX}vw`],
  );

  const depthStyle =
    item.depth === "front"
      ? "z-20 opacity-100"
      : item.depth === "mid"
        ? "z-10 opacity-85"
        : "z-0 opacity-55";

  return (
    <motion.figure
      style={{ x, top: layout.top }}
      className={`absolute left-0 ${layout.size} ${depthStyle} pointer-events-auto group`}
    >
      <div className="overflow-hidden rounded-lg">
        <img
          src={item.imageUrl}
          alt={item.title}
          loading="lazy"
          className="w-full aspect-[4/3] object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <figcaption className="mt-2 flex items-baseline justify-between gap-3 text-[11px] font-mono">
        <span className="truncate" style={{ color: "var(--color-muted)" }}>
          {item.title}
        </span>
        <span className="shrink-0" style={{ color: "var(--color-brand)" }}>
          {item.year}
        </span>
      </figcaption>
    </motion.figure>
  );
}

export default function Moments({ scrollContainerRef }: MomentsProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [moments, setMoments] = useState<MomentItem[]>(DEFAULT_MOMENTS);
  const [headline, setHeadline] = useState("Di balik layar, di atas karya.");

  useEffect(() => {
    let mounted = true;
    Promise.allSettled([
      api.get("/sections/public"),
      api.get("/projects/public"),
    ]).then(([secRes, projRes]) => {
      if (!mounted) return;
      if (secRes.status === "fulfilled") {
        const sec = (secRes.value.data?.data || []).find(
          (s: {
            key: string;
            title?: string;
            data?: { items?: MomentItem[] };
          }) => s.key === "moments",
        );
        if (sec?.title) setHeadline(sec.title);
        if (sec?.data?.items && Array.isArray(sec.data.items) && sec.data.items.length > 0) {
          setMoments(sec.data.items);
          return;
        }
      }
      // Fallback: use real project cover images from /projects/public if moments hasn't been customized yet
      if (projRes.status === "fulfilled") {
        const projs: Array<{ id: string; title: string; cover_image?: string }> =
          projRes.value.data?.data || [];
        const withCovers = projs.filter((p) => p.cover_image);
        if (withCovers.length > 0) {
          const depths: Array<"front" | "mid" | "back"> = ["front", "mid", "back"];
          setMoments(
            withCovers.map((p, i) => ({
              id: p.id,
              title: p.title,
              year: "2026",
              imageUrl: p.cover_image!,
              depth: depths[i % depths.length],
            })),
          );
        }
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    container: scrollContainerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      ref={stageRef}
      className="relative w-full h-[220svh] -mt-20 -mb-28"
    >
      {/* Sticky Viewport Stage */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center justify-center">
        {/* Centered Anchor Typography */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pointer-events-none select-none space-y-3">
          <div
            className="text-[11px] font-mono uppercase tracking-[0.25em]"
            style={{ color: "var(--color-brand)" }}
          >
            MOMENTS
          </div>
          <h2
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.02]"
            style={{ color: "var(--color-ink)" }}
          >
            {headline}
          </h2>
          <p
            className="text-xs font-mono pt-2"
            style={{ color: "var(--color-muted)" }}
          >
            Gulir ke bawah untuk menyusuri momen ↓
          </p>
        </div>

        {/* Floating Borderless Parallax Photos */}
        <div className="absolute inset-0 pointer-events-none">
          {moments.map((item, idx) => (
            <FloatingMomentPhoto
              key={item.id}
              item={item}
              layout={LANE_LAYOUTS[idx % LANE_LAYOUTS.length]}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
