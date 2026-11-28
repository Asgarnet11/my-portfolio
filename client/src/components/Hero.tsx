import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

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
}

const HERO_BACKGROUNDS = [
  {
    src: "https://picsum.photos/id/229/1600/900",
    alt: "Jalur pepohonan pinus dalam kabut pagi sebagai latar atmosferik portofolio",
  },
  {
    src: "https://picsum.photos/id/10/1600/900",
    alt: "Lanskap hutan hijau dan danau tenang di bawah cahaya lembut",
  },
  {
    src: "https://picsum.photos/id/190/1600/900",
    alt: "Lorong pepohonan tinggi dengan pencahayaan alami yang tenang",
  },
];

export default function Hero({ subtitle, data }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setActiveIndex((prev) => (prev + 1) % HERO_BACKGROUNDS.length);
      }
    }, 5500);

    return () => window.clearInterval(timer);
  }, []);

  const handleScrollTo = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const targetId = href.substring(1);
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section
      className="relative min-h-[100svh] w-full overflow-hidden flex flex-col justify-end"
      style={{
        backgroundColor: "#081810",
        color: "#f7f7f7",
        fontFamily: "var(--font-heading)",
      }}
    >
      {/* Atmospheric Slow Crossfade Photography */}
      {HERO_BACKGROUNDS.map((bg, idx) => (
        <img
          key={bg.src}
          src={bg.src}
          alt={bg.alt}
          width={1600}
          height={900}
          fetchPriority={idx === 0 ? "high" : "auto"}
          className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-[1600ms] ease-in-out"
          style={{
            opacity: idx === activeIndex ? 1 : 0,
          }}
        />
      ))}

      {/* Flat Neutral Dark Scrim for Text Legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundColor: "rgba(8, 24, 16, 0.48)",
        }}
      />

      {/* Bottom Edge Content: Monumental Title First, Supporting Line + CTA Directly Beneath */}
      <div className="relative z-10 w-full px-6 sm:px-8 pb-6 sm:pb-8 flex flex-col gap-5 sm:gap-6">
        <h1
          className="w-full font-normal uppercase select-none whitespace-nowrap"
          style={{
            fontSize: "clamp(3.25rem, 14.5vw, 13.75rem)",
            lineHeight: 0.85,
            letterSpacing: "-0.045em",
            color: "#f7f7f7",
          }}
        >
          MUH ASGAR
        </h1>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <p
            className="max-w-xl font-normal leading-[1.45]"
            style={{
              fontSize: "var(--step-body)",
              color: "#f7f7f7",
            }}
          >
            {subtitle ||
              "Web Developer & Pranata Komputer di BPVP Kendari. Membangun arsitektur backend andal & antarmuka web responsif."}
          </p>

          <a
            href={data?.ctaPrimaryLink || "#projects"}
            onClick={(e) =>
              handleScrollTo(e, data?.ctaPrimaryLink || "#projects")
            }
            className="inline-flex items-center gap-2 self-start sm:self-auto px-5 py-3 rounded-[4px] font-medium cursor-pointer shrink-0 hover:opacity-90 active:scale-[0.98] transition-[opacity,transform]"
            style={{
              fontSize: "var(--step-small)",
              backgroundColor: "var(--accent)",
              color: "var(--accent-ink)",
            }}
          >
            <span>{data?.ctaPrimaryText || "Lihat Proyek & Karya"}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
