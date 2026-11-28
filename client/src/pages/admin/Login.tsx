import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  Shield,
  ArrowRight,
  Lock,
  Mail,
  ArrowLeft,
  Eye,
  EyeOff,
} from "lucide-react";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      navigate("/admin/customizer");
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { error?: string } } };
      setError(
        axiosErr.response?.data?.error ||
          "Login gagal, periksa kembali email dan password Anda.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-[100svh] flex flex-col items-center justify-center p-4 relative overflow-hidden"
      style={{
        backgroundColor: "var(--bg-primary)",
        color: "var(--color-ink)",
        fontFamily: "var(--font-heading)",
      }}
    >
      {/* Dot-grid + Ambient Blue Glow */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-dot-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_85%)]" />
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[320px] rounded-full blur-[120px] opacity-20"
          style={{ backgroundColor: "var(--color-brand)" }}
        />
      </div>

      <div className="w-full max-w-md space-y-6 relative z-10">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium hover:opacity-80 transition-opacity"
            style={{ color: "var(--color-muted)" }}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke Portofolio</span>
          </Link>

          <span
            className="text-xs font-bold tracking-wider"
            style={{ color: "var(--color-ink)" }}
          >
            ASGAR<span style={{ color: "var(--color-brand)" }}>.DEV</span>
          </span>
        </div>

        {/* Login Card */}
        <div
          className="glare-hover p-7 sm:p-9 rounded-2xl border space-y-6"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "rgba(79, 161, 255, 0.22)",
            boxShadow: "var(--box-shadow)",
          }}
        >
          <div className="space-y-2 text-center">
            <div
              className="w-12 h-12 rounded-2xl mx-auto flex items-center justify-center border"
              style={{
                backgroundColor: "var(--badge-bg)",
                borderColor: "var(--badge-border)",
                color: "var(--color-brand)",
              }}
            >
              <Shield className="w-6 h-6" />
            </div>
            <h1
              className="text-xl font-extrabold tracking-tight pt-1"
              style={{ color: "var(--color-ink)" }}
            >
              Admin Control Panel
            </h1>
            <p className="text-xs sm:text-sm" style={{ color: "var(--color-muted)" }}>
              Masuk untuk mengelola proyek, pengalaman kerja, dan pesan masuk
            </p>
          </div>

          {error && (
            <div
              className="p-3.5 rounded-xl text-xs border font-medium"
              style={{
                backgroundColor: "var(--error-bg)",
                borderColor: "rgba(248, 113, 113, 0.35)",
                color: "var(--error-text)",
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="admin-email"
                className="block text-xs font-semibold"
                style={{ color: "var(--color-muted)" }}
              >
                Email Administrator
              </label>
              <div className="relative">
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="afatwahyudi@gmail.com"
                  className="w-full pl-10 pr-4 py-3 text-sm rounded-xl border focus:outline-none focus:border-[var(--color-brand)] transition-colors"
                  style={{
                    backgroundColor: "var(--bg-surface-elevated)",
                    borderColor: "var(--border-color)",
                    color: "var(--color-ink)",
                  }}
                />
                <Mail
                  className="w-4 h-4 absolute left-3.5 top-3.5"
                  style={{ color: "var(--color-muted)" }}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold"
                style={{ color: "var(--color-muted)" }}
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-3 text-sm rounded-xl border focus:outline-none focus:border-[var(--color-brand)] transition-colors"
                  style={{
                    backgroundColor: "var(--bg-surface-elevated)",
                    borderColor: "var(--border-color)",
                    color: "var(--color-ink)",
                  }}
                />
                <Lock
                  className="w-4 h-4 absolute left-3.5 top-3.5"
                  style={{ color: "var(--color-muted)" }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
                  className="absolute right-3 top-3 p-0.5 cursor-pointer hover:opacity-80"
                  style={{ color: "var(--color-muted)" }}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="glare-hover w-full py-3 px-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 cursor-pointer transition-transform active:scale-[0.99] disabled:opacity-50"
              style={{
                backgroundColor: "var(--color-brand)",
                color: "var(--on-accent)",
              }}
            >
              {loading ? (
                <span>Memverifikasi...</span>
              ) : (
                <>
                  <span>Masuk ke Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
