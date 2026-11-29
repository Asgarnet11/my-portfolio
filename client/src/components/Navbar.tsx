import { useState, useEffect, lazy, Suspense } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import {
  Search,
  Moon,
  Sun,
  Home as HomeIcon,
  Wrench,
  Briefcase,
  FolderGit2,
  Camera,
  Mail,
} from "lucide-react";

const CommandPalette = lazy(() => import("./CommandPalette"));

export interface DockItem {
  id: string;
  label: string;
  index: number;
  icon: React.ComponentType<{ className?: string }>;
}

export const DOCK_ITEMS: DockItem[] = [
  { id: "about", label: "ABOUT", index: 0, icon: HomeIcon },
  { id: "tools", label: "TOOLS", index: 1, icon: Wrench },
  { id: "experience", label: "EXPERIENCE", index: 2, icon: Briefcase },
  { id: "projects", label: "PROJECTS", index: 3, icon: FolderGit2 },
  { id: "moments", label: "MOMENTS", index: 4, icon: Camera },
  { id: "contact", label: "CONTACT", index: 5, icon: Mail },
];

interface NavbarProps {
  activeSection?: number;
  onNavigate?: (index: number) => void;
}

export default function Navbar({
  activeSection = 0,
  onNavigate,
}: NavbarProps) {
  const { theme, setTheme } = useTheme();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [localTime, setLocalTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Intl.DateTimeFormat("id-ID", {
          timeZone: "Asia/Makassar",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setLocalTime(now);
      } catch {
        const d = new Date();
        setLocalTime(
          `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`,
        );
      }
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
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

  const isDark =
    theme !== "editorial" && theme !== "modern" && theme !== "light";

  return (
    <>
      {/* Top Minimal Status Header */}
      <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 py-4 pointer-events-none">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <button
            type="button"
            onClick={() => onNavigate?.(0)}
            className="pointer-events-auto flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border backdrop-blur-md cursor-pointer transition-colors"
            style={{
              backgroundColor: "var(--bg-nav)",
              borderColor: "var(--border-color)",
              color: "var(--color-ink)",
            }}
          >
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: "var(--color-brand)" }}
            />
            <span className="text-xs sm:text-sm font-bold tracking-wider">
              ASGAR<span style={{ color: "var(--color-brand)" }}>.DEV</span>
            </span>
            {localTime && (
              <span
                className="hidden sm:inline text-[11px] font-mono pl-2 border-l"
                style={{
                  color: "var(--color-muted)",
                  borderColor: "var(--border-color)",
                }}
              >
                WITA {localTime}
              </span>
            )}
          </button>

          <div className="pointer-events-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Buka Command Palette (Ctrl+K)"
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border backdrop-blur-md text-xs cursor-pointer transition-colors hover:opacity-85"
              style={{
                backgroundColor: "var(--bg-nav)",
                borderColor: "var(--border-color)",
                color: "var(--color-muted)",
              }}
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Search</span>
              <kbd
                className="text-[10px] font-mono px-1.5 py-0.5 rounded"
                style={{
                  backgroundColor: "var(--border-subtle)",
                  color: "var(--color-ink)",
                }}
              >
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setTheme(isDark ? "editorial" : "terminal")}
              aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              className="p-2 rounded-full border backdrop-blur-md cursor-pointer transition-colors hover:opacity-85"
              style={{
                backgroundColor: "var(--bg-nav)",
                borderColor: "var(--border-color)",
                color: "var(--color-ink)",
              }}
            >
              {isDark ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Bottom Floating Pill Dock */}
      <motion.nav
        aria-label="Section Dock Navigation"
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-sm sm:w-auto"
      >
        <div
          className="flex items-center justify-around sm:justify-center gap-1 sm:gap-2 px-3 py-2 rounded-full border backdrop-blur-xl"
          style={{
            backgroundColor: "var(--bg-nav)",
            borderColor: "var(--border-color)",
            boxShadow: "0 20px 50px -10px rgba(79, 161, 255, 0.16)",
          }}
        >
          {DOCK_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.index;

            return (
              <div
                key={item.id}
                className="relative flex-1 sm:flex-none flex justify-center"
              >
                <AnimatePresence>
                  {hoveredId === item.id && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.85 }}
                      animate={{ opacity: 1, y: -44, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.85 }}
                      transition={{ duration: 0.18 }}
                      className="hidden md:block absolute left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider whitespace-nowrap pointer-events-none z-50"
                      style={{
                        backgroundColor: "var(--color-brand)",
                        color: "var(--on-accent)",
                      }}
                    >
                      {item.label}
                      <div
                        className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rotate-45"
                        style={{ backgroundColor: "var(--color-brand)" }}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="button"
                  onClick={() => onNavigate?.(item.index)}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  aria-label={item.label}
                  className="relative p-2.5 sm:p-3 rounded-full cursor-pointer transition-colors duration-200"
                  style={{
                    color: isActive
                      ? "var(--color-brand)"
                      : "var(--color-muted)",
                  }}
                >
                  <Icon className="relative z-10 w-[18px] h-[18px] sm:w-5 sm:h-5" />
                  {isActive && (
                    <motion.div
                      layoutId="active-dock-pill"
                      className="absolute inset-0 rounded-full"
                      style={{
                        backgroundColor: "rgba(79, 161, 255, 0.14)",
                        border: "1px solid rgba(79, 161, 255, 0.3)",
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </motion.nav>

      {paletteOpen && (
        <Suspense fallback={null}>
          <CommandPalette
            isOpen={paletteOpen}
            onClose={() => setPaletteOpen(false)}
          />
        </Suspense>
      )}
    </>
  );
}
