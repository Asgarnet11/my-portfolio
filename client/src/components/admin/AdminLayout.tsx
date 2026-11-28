import React, { useState, useEffect } from "react";
import { NavLink, useNavigate, useLocation, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import { api } from "../../lib/api";
import {
  Sliders,
  FolderKanban,
  Briefcase,
  Mail,
  LogOut,
  Globe,
  Menu,
  X,
  ShieldCheck,
  Sun,
  Moon,
  ArrowUpRight,
} from "lucide-react";

const PAGE_TITLES: Record<string, { title: string; subtitle: string }> = {
  "/admin/customizer": {
    title: "Site Customizer",
    subtitle: "Atur teks utama, profil, dan tautan jejaring portofolio",
  },
  "/admin/projects": {
    title: "Projects Manager",
    subtitle: "Tambah, ubah, dan kelola studi kasus proyek pilihan",
  },
  "/admin/experience": {
    title: "Experience Manager",
    subtitle: "Kelola riwayat pengalaman kerja & kontribusi institusi",
  },
  "/admin/messages": {
    title: "Inbox Messages",
    subtitle: "Baca dan kelola pesan masuk dari formulir kontak",
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState<number>(0);

  const isDark =
    theme !== "editorial" && theme !== "modern" && theme !== "light";

  useEffect(() => {
    const fetchUnread = async () => {
      try {
        const res = await api.get("/contact/admin");
        const messages: Array<{ is_read: boolean }> = res.data?.data || [];
        setUnreadCount(messages.filter((m) => !m.is_read).length);
      } catch {
        // silent fail on count check
      }
    };
    fetchUnread();
  }, [location.pathname]);

  const handleLogout = async () => {
    await logout();
    navigate("/admin/login");
  };

  const navItems = [
    { label: "Site Customizer", to: "/admin/customizer", icon: Sliders },
    { label: "Projects", to: "/admin/projects", icon: FolderKanban },
    { label: "Experience", to: "/admin/experience", icon: Briefcase },
    {
      label: "Inbox Messages",
      to: "/admin/messages",
      icon: Mail,
      badge: unreadCount > 0 ? unreadCount : undefined,
    },
  ];

  const currentPage = PAGE_TITLES[location.pathname] || {
    title: "Admin Dashboard",
    subtitle: "Panel kontrol portofolio",
  };

  return (
    <div
      className="min-h-[100svh] flex"
      style={{
        backgroundColor: "var(--bg-primary)",
        color: "var(--color-ink)",
        fontFamily: "var(--font-heading)",
      }}
    >
      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-xs"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        className={`fixed md:sticky top-0 left-0 h-[100svh] w-68 shrink-0 border-r z-50 transform transition-transform duration-200 ease-out flex flex-col ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-color)",
        }}
      >
        {/* Brand Header */}
        <div
          className="h-16 flex items-center justify-between px-5 border-b shrink-0"
          style={{ borderColor: "var(--border-color)" }}
        >
          <div className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center font-extrabold text-xs border"
              style={{
                backgroundColor: "var(--badge-bg)",
                borderColor: "var(--badge-border)",
                color: "var(--color-brand)",
              }}
            >
              AF
            </div>
            <div className="leading-tight">
              <span className="text-xs font-bold block tracking-wider">
                ASGAR<span style={{ color: "var(--color-brand)" }}>.DEV</span>
              </span>
              <span
                className="text-[10px] font-mono"
                style={{ color: "var(--color-muted)" }}
              >
                ADMIN CONSOLE
              </span>
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden p-1.5 rounded-lg hover:opacity-70 cursor-pointer"
            aria-label="Tutup menu"
            style={{ color: "var(--color-muted)" }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* User Card */}
        <div className="p-3.5 border-b" style={{ borderColor: "var(--border-color)" }}>
          <div
            className="p-3 rounded-xl border flex items-center gap-3"
            style={{
              backgroundColor: "var(--bg-surface-elevated)",
              borderColor: "var(--border-color)",
            }}
          >
            <div
              className="p-2 rounded-lg border shrink-0"
              style={{
                backgroundColor: "var(--badge-bg)",
                borderColor: "var(--badge-border)",
                color: "var(--color-brand)",
              }}
            >
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div
                className="text-xs font-bold truncate"
                style={{ color: "var(--color-ink)" }}
              >
                {user?.name || "Administrator"}
              </div>
              <div
                className="text-[11px] font-mono truncate"
                style={{ color: "var(--color-muted)" }}
              >
                {user?.email || "afatwahyudi@gmail.com"}
              </div>
            </div>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 px-3 py-4 flex flex-col gap-1.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-2.5 text-xs rounded-xl transition-all ${
                    isActive ? "font-bold" : "font-medium hover:opacity-90"
                  }`
                }
                style={({ isActive }) => ({
                  backgroundColor: isActive
                    ? "var(--badge-bg)"
                    : "transparent",
                  color: isActive ? "var(--color-brand)" : "var(--color-muted)",
                  border: isActive
                    ? "1px solid var(--badge-border)"
                    : "1px solid transparent",
                })}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && (
                  <span
                    className="px-2 py-0.5 text-[10px] font-mono rounded-full font-bold"
                    style={{
                      backgroundColor: "var(--color-brand)",
                      color: "var(--on-accent)",
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div
          className="p-3.5 border-t flex flex-col gap-2 shrink-0"
          style={{ borderColor: "var(--border-color)" }}
        >
          <Link
            to="/"
            target="_blank"
            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-colors border hover:opacity-85"
            style={{
              backgroundColor: "var(--bg-surface-elevated)",
              borderColor: "var(--border-color)",
              color: "var(--color-ink)",
            }}
          >
            <span className="flex items-center gap-2">
              <Globe className="w-3.5 h-3.5" style={{ color: "var(--color-brand)" }} />
              <span>Kunjungi Situs Publik</span>
            </span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-medium transition-colors border cursor-pointer hover:opacity-85"
            style={{
              backgroundColor: "var(--error-bg)",
              borderColor: "rgba(248, 113, 113, 0.25)",
              color: "var(--error-text)",
            }}
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Keluar (Logout)</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar (Desktop & Mobile) */}
        <header
          className="h-16 border-b flex items-center justify-between px-4 sm:px-6 lg:px-8 sticky top-0 z-30 backdrop-blur-md"
          style={{
            backgroundColor: "var(--bg-nav)",
            borderColor: "var(--border-color)",
          }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-xl border cursor-pointer md:hidden"
              style={{
                borderColor: "var(--border-color)",
                color: "var(--color-ink)",
              }}
              aria-label="Buka menu navigasi"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <h1
                className="text-sm sm:text-base font-bold truncate"
                style={{ color: "var(--color-ink)" }}
              >
                {currentPage.title}
              </h1>
              <p
                className="hidden sm:block text-xs truncate"
                style={{ color: "var(--color-muted)" }}
              >
                {currentPage.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setTheme(isDark ? "editorial" : "terminal")}
              aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              className="p-2 rounded-xl border cursor-pointer hover:opacity-85 transition-opacity"
              style={{
                backgroundColor: "var(--bg-surface)",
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

            <Link
              to="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl border hover:opacity-85 transition-opacity"
              style={{
                backgroundColor: "var(--color-brand)",
                borderColor: "var(--color-brand)",
                color: "var(--on-accent)",
              }}
            >
              <span>Lihat Web</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
