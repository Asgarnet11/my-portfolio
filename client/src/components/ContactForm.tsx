import React, { useState } from "react";
import { Send, CheckCircle2, Copy, Check, Mail, ArrowUpRight } from "lucide-react";
import { api } from "../lib/api";

interface ContactFormProps {
  socials?: {
    github?: string;
    linkedin?: string;
    email?: string;
  };
}

export default function ContactForm({ socials }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const emailAddress = socials?.email || "afatwahyudi@gmail.com";

  const copyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await api.post("/contact/send", { name, email, subject, message });
      setSuccess(true);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { error?: string } } };
      setError(axiosErr.response?.data?.error || "Gagal mengirim pesan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Direct Channels */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <div
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider"
              style={{ color: "var(--color-brand)" }}
            >
              <Mail className="w-4 h-4" />
              <span>GET IN TOUCH</span>
            </div>
            <h2
              className="text-3xl sm:text-4xl font-extrabold tracking-tight"
              style={{ color: "var(--color-ink)" }}
            >
              Mari Berkolaborasi
            </h2>
            <p
              className="text-sm sm:text-base leading-relaxed"
              style={{ color: "var(--color-muted)" }}
            >
              Tertarik mendiskusikan proyek web, pengembangan backend, atau peluang kerja sama? Kirimkan pesan langsung di sini.
            </p>
          </div>

          <div
            className="glare-hover p-5 rounded-2xl border space-y-3"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border-color)",
            }}
          >
            <div
              className="text-xs font-mono uppercase"
              style={{ color: "var(--color-muted)" }}
            >
              Direct Email
            </div>
            <div className="flex items-center justify-between gap-2">
              <a
                href={`mailto:${emailAddress}`}
                className="text-sm sm:text-base font-bold truncate hover:underline"
                style={{ color: "var(--color-ink)" }}
              >
                {emailAddress}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer shrink-0"
                style={{
                  backgroundColor: "var(--badge-bg)",
                  color: "var(--badge-text)",
                  border: "1px solid var(--badge-border)",
                }}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Salin</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {socials?.github && (
              <a
                href={socials.github}
                target="_blank"
                rel="noreferrer"
                className="glare-hover p-4 rounded-xl border flex items-center justify-between text-sm font-semibold hover:opacity-85"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border-color)",
                  color: "var(--color-ink)",
                }}
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-4 h-4" style={{ color: "var(--color-brand)" }} />
              </a>
            )}
            {socials?.linkedin && (
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="glare-hover p-4 rounded-xl border flex items-center justify-between text-sm font-semibold hover:opacity-85"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border-color)",
                  color: "var(--color-ink)",
                }}
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-4 h-4" style={{ color: "var(--color-brand)" }} />
              </a>
            )}
          </div>

          <a
            href="https://a2sultra.com"
            target="_blank"
            rel="noopener noreferrer"
            className="glare-hover p-4 rounded-2xl border flex items-center justify-between gap-3 hover:opacity-90 transition-opacity"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "rgba(79, 161, 255, 0.25)",
              color: "var(--color-ink)",
            }}
          >
            <div>
              <div className="text-[11px] font-mono uppercase" style={{ color: "var(--color-brand)" }}>
                Business Partner
              </div>
              <div className="text-sm font-bold mt-0.5">
                a2sultra.com — Website Bisnis & Solusi Digital
              </div>
            </div>
            <ArrowUpRight className="w-4 h-4 shrink-0" style={{ color: "var(--color-brand)" }} />
          </a>
        </div>

        {/* Right: Form Card */}
        <div
          className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--border-color)",
          }}
        >
          {success ? (
            <div className="py-8 text-center space-y-4">
              <CheckCircle2
                className="w-12 h-12 mx-auto"
                style={{ color: "var(--color-brand)" }}
              />
              <h3 className="text-xl font-bold" style={{ color: "var(--color-ink)" }}>
                Pesan Berhasil Terkirim
              </h3>
              <p className="text-sm max-w-md mx-auto" style={{ color: "var(--color-muted)" }}>
                Terima kasih telah menghubungi. Pesan Anda sudah tersimpan dan akan segera saya balas.
              </p>
              <button
                type="button"
                onClick={() => setSuccess(false)}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
                style={{
                  backgroundColor: "var(--color-brand)",
                  color: "var(--on-accent)",
                }}
              >
                Kirim Pesan Lainnya
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div
                  className="p-3.5 rounded-xl text-xs font-medium"
                  style={{
                    backgroundColor: "var(--error-bg)",
                    color: "var(--error-text)",
                  }}
                >
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold" style={{ color: "var(--color-muted)" }}>
                    Nama Lengkap
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nama Anda"
                    className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none focus:border-[var(--color-brand)]"
                    style={{
                      backgroundColor: "var(--bg-surface-elevated)",
                      borderColor: "var(--border-color)",
                      color: "var(--color-ink)",
                    }}
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold" style={{ color: "var(--color-muted)" }}>
                    Email
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@domain.com"
                    className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none focus:border-[var(--color-brand)]"
                    style={{
                      backgroundColor: "var(--bg-surface-elevated)",
                      borderColor: "var(--border-color)",
                      color: "var(--color-ink)",
                    }}
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold" style={{ color: "var(--color-muted)" }}>
                  Subjek
                </span>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Topik diskusi atau proyek"
                  className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none focus:border-[var(--color-brand)]"
                  style={{
                    backgroundColor: "var(--bg-surface-elevated)",
                    borderColor: "var(--border-color)",
                    color: "var(--color-ink)",
                  }}
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold" style={{ color: "var(--color-muted)" }}>
                  Pesan
                </span>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ceritakan kebutuhan atau pertanyaan Anda..."
                  className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none resize-y focus:border-[var(--color-brand)]"
                  style={{
                    backgroundColor: "var(--bg-surface-elevated)",
                    borderColor: "var(--border-color)",
                    color: "var(--color-ink)",
                  }}
                />
              </label>

              <button
                type="submit"
                disabled={loading}
                className="glare-hover w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold cursor-pointer transition-transform active:scale-95 disabled:opacity-60"
                style={{
                  backgroundColor: "var(--color-brand)",
                  color: "var(--on-accent)",
                }}
              >
                <Send className="w-4 h-4" />
                <span>{loading ? "Mengirim..." : "Kirim Pesan"}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
