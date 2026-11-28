import { useEffect, useState, lazy, Suspense } from "react";
import { api } from "../../lib/api";
import Navbar from "../../components/Navbar";
import Hero from "../../components/Hero";
import About from "../../components/About";
import { ArrowUpRight } from "lucide-react";

const Experience = lazy(() => import("../../components/Experience"));
const Projects = lazy(() => import("../../components/Projects"));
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

const DEFAULT_SECTIONS: Record<string, Section> = {
  hero: {
    id: "default-hero",
    key: "hero",
    title: "Muh Asgar Fatwahyudi",
    subtitle:
      "Web Developer & Pranata Komputer di BPVP Kendari. Membangun arsitektur backend andal & antarmuka web responsif.",
    data: {
      avatarUrl:
        "https://relxttjsqsvhesreewha.supabase.co/storage/v1/object/public/portfolio-assets/projects/1789713386781-953399969.webp",
      statusBadge: "Magang Hub BPVP Kendari • Prakom",
      ctaPrimaryLink: "#projects",
      ctaPrimaryText: "Lihat Proyek & Karya",
      ctaSecondaryLink: "#contact-form",
      ctaSecondaryText: "Hubungi Saya",
    },
    is_active: true,
  },
  about: {
    id: "default-about",
    key: "about",
    title: "Profil & Fokus",
    subtitle:
      "Dedikasi rekayasa perangkat lunak dan manajemen data sistem informasi.",
    data: {
      bio: "Muh Asgar Fatwahyudi adalah lulusan Sistem Informasi yang berfokus pada Web Development, Arsitektur Sistem, dan Pengelolaan Database. Saat ini menjalani Magang Hub sebagai Pranata Komputer (Prakom) di BPVP Kendari, merancang aplikasi web, dashboard monitoring, serta integrasi API guna mendukung digitalisasi proses kerja.\n\nBerpengalaman dalam PHP, Laravel, TypeScript, React, Next.js, Node.js, Express, PostgreSQL, MySQL, dan Tailwind CSS dengan ketelitian pada arsitektur sistem dan kemudahan pengguna.",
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
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = (emailStr: string) => {
    navigator.clipboard.writeText(emailStr);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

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

  const heroSec = sections["hero"];
  const aboutSec = sections["about"];
  const socialsSec = sections["socials"];

  return (
    <div
      className="min-h-[100svh] overflow-x-clip transition-colors duration-300"
      style={{
        backgroundColor: "var(--bg)",
        color: "var(--ink)",
      }}
    >
      <Navbar />

      <main>
        {heroSec?.is_active && (
          <Hero
            title={heroSec.title}
            subtitle={heroSec.subtitle}
            data={heroSec.data}
          />
        )}

        {aboutSec?.is_active && (
          <About
            title={aboutSec.title}
            subtitle={aboutSec.subtitle}
            avatarUrl={heroSec?.data?.avatarUrl}
            data={aboutSec.data}
          />
        )}

        <Suspense fallback={null}>
          <Projects />
        </Suspense>

        <Suspense fallback={null}>
          <Experience />
        </Suspense>

        <Suspense fallback={null}>
          <ContactForm />
        </Suspense>
      </main>

      {/* Footer: Columns above, monumental wordmark below */}
      <footer
        className="w-full px-6 sm:px-8 pt-14 pb-6 flex flex-col justify-between min-h-[75svh]"
        style={{
          backgroundColor: "#0d2a1c",
          color: "#f7f7f7",
          fontFamily: "var(--font-body)",
        }}
      >
        {/* Top Row: 4 Clean Columns */}
        <div
          className="w-full grid grid-cols-2 md:grid-cols-12 gap-8 leading-relaxed"
          style={{ fontSize: "var(--step-small)" }}
        >
          <div className="col-span-2 md:col-span-4 space-y-1.5">
            <div className="font-medium text-[#f7f7f7]">Muh Asgar Fatwahyudi</div>
            <div className="text-[#a3b3aa]">
              Web Developer & Pranata Komputer
            </div>
            <div className="text-[#a3b3aa]">BPVP Kendari, Sulawesi Tenggara</div>
          </div>

          <div className="col-span-1 md:col-span-3 space-y-1.5">
            <div className="font-medium text-[#f7f7f7]">Navigasi</div>
            <ul className="space-y-1 text-[#a3b3aa]">
              <li>
                <a href="#about" className="hover:text-[#f7f7f7] transition-colors">
                  Tentang & Profil
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-[#f7f7f7] transition-colors">
                  Proyek Terpilih
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-[#f7f7f7] transition-colors">
                  Pengalaman Kerja
                </a>
              </li>
              <li>
                <a href="#contact-form" className="hover:text-[#f7f7f7] transition-colors">
                  Kontak
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-3 space-y-1.5">
            <div className="font-medium text-[#f7f7f7]">Jejaring</div>
            <ul className="space-y-1 text-[#a3b3aa]">
              {socialsSec?.data?.github && (
                <li>
                  <a
                    href={socialsSec.data.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#f7f7f7] transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
              )}
              {socialsSec?.data?.linkedin && (
                <li>
                  <a
                    href={socialsSec.data.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#f7f7f7] transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-2 space-y-1.5">
            <div className="font-medium text-[#f7f7f7]">Kontak</div>
            {socialsSec?.data?.email && (
              <button
                type="button"
                onClick={() => handleCopyEmail(socialsSec.data.email as string)}
                className="text-left text-[#a3b3aa] hover:text-[#f7f7f7] transition-colors cursor-pointer break-all"
              >
                {copiedEmail
                  ? "Tersalin: afatwahyudi@gmail.com"
                  : (socialsSec.data.email as string)}
              </button>
            )}
          </div>
        </div>

        {/* Bottom Row: Monumental Wordmark + Legal */}
        <div className="w-full pt-20 sm:pt-28 space-y-4">
          <div
            className="w-full font-normal uppercase select-none whitespace-nowrap"
            style={{
              fontSize: "clamp(3.25rem, 14.5vw, 13.75rem)",
              lineHeight: 0.85,
              letterSpacing: "-0.045em",
              color: "#f7f7f7",
            }}
          >
            MUH ASGAR
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[14px] text-[#a3b3aa]">
            <div>
              © {new Date().getFullYear()} Muh Asgar Fatwahyudi. Hak Cipta Dilindungi.
            </div>
            <div>
              Foto atmosferik: Orlova Maria, Paul Jarvis, James Forbes & Sebastian Unrau (Unsplash).
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
