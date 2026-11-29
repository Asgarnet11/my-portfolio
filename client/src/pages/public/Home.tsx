import { useEffect, useState, useRef, lazy, Suspense } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { api } from "../../lib/api";
import Navbar from "../../components/Navbar";
import Hero from "../../components/Hero";
import About from "../../components/About";
import type { BuilderPassData } from "../../components/BuilderPassSection";

const Experience = lazy(() => import("../../components/Experience"));
const Projects = lazy(() => import("../../components/Projects"));
const Moments = lazy(() => import("../../components/Moments"));
const ContactForm = lazy(() => import("../../components/ContactForm"));

interface SectionData {
  statusBadge?: string;
  avatarUrl?: string;
  ctaPrimaryText?: string;
  ctaPrimaryLink?: string;
  ctaSecondaryText?: string;
  ctaSecondaryLink?: string;
  bio?: string;
  skills?: string[];
  github?: string;
  linkedin?: string;
  email?: string;
  [key: string]: unknown;
}

interface Section {
  id: string;
  key: string;
  title: string;
  subtitle: string;
  data: SectionData;
  is_active: boolean;
}

const SECTION_NAMES = [
  "ABOUT",
  "TOOLS",
  "EXPERIENCE",
  "PROJECTS",
  "MOMENTS",
  "CONTACT",
];

const DEFAULT_SECTIONS: Record<string, Section> = {
  hero: {
    id: "default-hero",
    key: "hero",
    title: "Muh Asgar Fatwahyudi",
    subtitle:
      "Web Developer & Pranata Komputer (Prakom) di BPVP Kendari. Berfokus pada arsitektur backend, database, REST API, dan antarmuka web modern.",
    data: {
      avatarUrl:
        "https://relxttjsqsvhesreewha.supabase.co/storage/v1/object/public/portfolio-assets/projects/1789713386781-953399969.webp",
      statusBadge: "Magang Hub BPVP Kendari • Prakom",
      ctaPrimaryLink: "#projects",
      ctaPrimaryText: "Lihat Proyek",
      ctaSecondaryLink: "#contact-form",
      ctaSecondaryText: "Hubungi Saya",
    },
    is_active: true,
  },
  about: {
    id: "default-about",
    key: "about",
    title: "Tools & Tech Stack",
    subtitle:
      "Teknologi yang saya gunakan untuk merancang sistem backend andal dan antarmuka modern.",
    data: {
      bio: "Lulusan Sistem Informasi yang berfokus pada Web Development, Arsitektur Sistem, dan Pengelolaan Database.",
      skills: [
        "TypeScript",
        "React",
        "PHP",
        "Laravel",
        "PostgreSQL",
        "MySQL",
        "Node.js",
        "Tailwind CSS",
        "REST API",
        "Git",
      ],
    },
    is_active: true,
  },
  socials: {
    id: "default-socials",
    key: "socials",
    title: "Connect",
    subtitle: "Find me on the web",
    data: {
      email: "afatwahyudi@gmail.com",
      github: "https://github.com/Asgarnet11",
      linkedin: "https://www.linkedin.com/in/muh-asgar-fatwahyudi/",
    },
    is_active: true,
  },
};

export default function Home() {
  const [sections, setSections] =
    useState<Record<string, Section>>(DEFAULT_SECTIONS);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const transitionTimerRef = useRef<number | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const navigateTo = (index: number) => {
    if (index === activeIndex || isTransitioning || index < 0 || index > 5) {
      return;
    }
    setDirection(index > activeIndex ? 1 : -1);
    setIsTransitioning(true);

    window.setTimeout(() => {
      setActiveIndex(index);
    }, 320);

    if (transitionTimerRef.current) {
      window.clearTimeout(transitionTimerRef.current);
    }
    transitionTimerRef.current = window.setTimeout(() => {
      setIsTransitioning(false);
    }, 820);
  };

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    let isMounted = true;
    const loadContent = async () => {
      try {
        const res = await api.get("/sections/public");
        const mapping: Record<string, Section> = {};
        res.data.data.forEach((item: Section) => {
          mapping[item.key] = item;
        });
        if (isMounted) setSections(mapping);
      } catch (err) {
        console.error("Gagal memuat konten publik:", err);
      }
    };
    loadContent();
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight") navigateTo(activeIndex + 1);
      if (e.key === "ArrowLeft") navigateTo(activeIndex - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const heroSec = sections["hero"];
  const aboutSec = sections["about"];
  const socialsSec = sections["socials"];
  const builderPassSec = sections["builder_pass"];

  return (
    <div
      className="relative w-full h-[100svh] overflow-hidden transition-colors duration-300"
      style={{
        backgroundColor: "var(--bg)",
        color: "var(--ink)",
      }}
    >
      {/* Ambient Dot-Grid + Electric Blue Radial Glow */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-dot-grid opacity-70 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_85%)]" />
        <div
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full blur-[120px] opacity-20"
          style={{ backgroundColor: "var(--color-brand)" }}
        />
      </div>

      <Navbar activeSection={activeIndex} onNavigate={navigateTo} />

      {/* Reference-Style Section Transition Curtain */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            key={`curtain-${activeIndex}`}
            initial={{ y: "100%" }}
            animate={{ y: ["100%", "0%", "0%", "-100%"] }}
            transition={{
              duration: 0.82,
              times: [0, 0.35, 0.62, 1],
              ease: [0.76, 0, 0.24, 1],
            }}
            className="fixed inset-0 z-[900] flex items-center justify-center pointer-events-none select-none overflow-hidden"
            style={{
              backgroundColor: "var(--color-brand)",
              color: "#09131f",
            }}
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="text-5xl sm:text-7xl md:text-8xl tracking-wider uppercase text-center px-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {SECTION_NAMES[activeIndex]}
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Stage Container */}
      <main className="relative z-10 w-full h-full">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            ref={scrollContainerRef}
            key={activeIndex}
            custom={direction}
            initial={{ opacity: 0, y: direction * 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: direction * -40 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full overflow-y-auto custom-scrollbar pt-20 pb-28 px-4 sm:px-8 scroll-smooth"
          >
            <div className="max-w-6xl mx-auto min-h-full flex flex-col justify-center">
              {activeIndex === 0 && (
                <Hero
                  title={heroSec?.title}
                  subtitle={heroSec?.subtitle}
                  data={heroSec?.data}
                  socials={socialsSec?.data}
                  builderPass={sections["builder_pass"]?.data as BuilderPassData}
                  onNavigate={navigateTo}
                />
              )}

              {activeIndex === 1 && (
                <About
                  title={aboutSec?.title}
                  subtitle={aboutSec?.subtitle}
                  data={aboutSec?.data}
                />
              )}

              {activeIndex === 2 && (
                <Suspense fallback={null}>
                  <Experience />
                </Suspense>
              )}

              {activeIndex === 3 && (
                <Suspense fallback={null}>
                  <Projects />
                </Suspense>
              )}

              {activeIndex === 4 && (
                <Suspense fallback={null}>
                  <Moments scrollContainerRef={scrollContainerRef} />
                </Suspense>
              )}

              {activeIndex === 5 && (
                <Suspense fallback={null}>
                  <ContactForm socials={socialsSec?.data} />
                </Suspense>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
