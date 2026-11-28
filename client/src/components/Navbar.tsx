import { useState, useEffect, lazy, Suspense } from "react";
import { useTheme } from "../context/ThemeContext";
import { Search, Moon, Sun, Menu, X } from "lucide-react";

const CommandPalette = lazy(() => import("./CommandPalette"));

const LINKS = [
  { label: "Tentang", href: "#about" },
  { label: "Karya", href: "#projects" },
  { label: "Pengalaman", href: "#experience" },
  { label: "Kontak", href: "#contact-form" },
];

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.72);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      setMenuOpen(false);
      const targetId = href.substring(1);
      if (!targetId) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const isTerminal =
    theme !== "editorial" && theme !== "modern" && theme !== "light";

  const textColor = scrolled ? "var(--ink)" : "#f7f7f7";

  return (
    <div style={{ fontFamily: "var(--font-body)" }}>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-colors duration-300"
        style={{
          backgroundColor: scrolled ? "var(--bg)" : "transparent",
          color: textColor,
        }}
      >
        <div className="w-full px-6 sm:px-8 py-4 sm:py-5 flex items-center justify-between gap-4">
          {/* Left Wordmark */}
          <a
            href="#"
            onClick={(e) => handleNavClick(e, "#")}
            aria-label="Beranda Portofolio Muh Asgar Fatwahyudi"
            className="text-lg font-medium tracking-[-0.02em] shrink-0"
            style={{ color: textColor }}
          >
            Muh Asgar
          </a>

          {/* Right Navigation Links & Controls */}
          <div className="flex items-center gap-6">
            <nav
              aria-label="Navigasi Utama"
              className="hidden md:flex items-center gap-6"
            >
              {LINKS.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  onClick={(e) => handleNavClick(e, href)}
                  className="text-[15px] font-normal hover:opacity-70 transition-opacity"
                  style={{ color: textColor }}
                >
                  {label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                aria-label="Buka Command Palette"
                title="Pencarian Cepat (Ctrl+K)"
                className="inline-flex items-center gap-1.5 text-[14px] px-2.5 py-1.5 rounded cursor-pointer hover:opacity-75 transition-opacity"
                style={{
                  color: textColor,
                }}
              >
                <Search className="w-4 h-4" />
                <span className="hidden sm:inline">Cari</span>
              </button>

              <button
                type="button"
                onClick={() => setTheme(isTerminal ? "editorial" : "terminal")}
                aria-label={
                  isTerminal ? "Ganti ke tema terang" : "Ganti ke tema gelap"
                }
                title={isTerminal ? "Tema Terang" : "Tema Gelap"}
                className="inline-flex items-center gap-1.5 text-[14px] px-2.5 py-1.5 rounded cursor-pointer hover:opacity-75 transition-opacity"
                style={{
                  color: textColor,
                }}
              >
                {isTerminal ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
                <span className="hidden sm:inline">
                  {isTerminal ? "Terang" : "Gelap"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
                className="md:hidden inline-flex items-center gap-1 text-[15px] py-1 cursor-pointer"
                style={{ color: textColor }}
              >
                {menuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
                <span>Menu</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {menuOpen && (
          <nav
            aria-label="Navigasi Seluler"
            className="md:hidden px-6 pb-6 pt-2 flex flex-col gap-3"
            style={{
              backgroundColor: "var(--bg)",
              color: "var(--ink)",
            }}
          >
            {LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={(e) => handleNavClick(e, href)}
                className="text-lg py-2"
                style={{ color: "var(--ink)" }}
              >
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {paletteOpen && (
        <Suspense fallback={null}>
          <CommandPalette
            isOpen={paletteOpen}
            onClose={() => setPaletteOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
