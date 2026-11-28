import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2, Copy, Check } from "lucide-react";
import { api } from "../lib/api";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("afatwahyudi@gmail.com");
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
    <section
      id="contact-form"
      className="w-full py-24 sm:py-32 px-6 sm:px-8"
      style={{
        backgroundColor: "var(--field-1)",
        color: "var(--field-1-ink)",
        fontFamily: "var(--font-body)",
      }}
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Statement & Display Email */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="lg:col-span-6 space-y-8 min-w-0"
        >
          <h2
            className="font-normal tracking-[-0.03em] leading-[0.98]"
            style={{
              fontSize: "var(--step-head)",
              color: "#0d2a1c",
            }}
          >
            Diskusikan Proyek & Kolaborasi
          </h2>

          <p
            className="leading-[1.5] max-w-lg"
            style={{ fontSize: "var(--step-body)", color: "#0d2a1c" }}
          >
            Terbuka untuk pengembangan aplikasi web, perancangan arsitektur backend, serta digitalisasi sistem informasi.
          </p>

          <div className="space-y-3 pt-2">
            <a
              href="mailto:afatwahyudi@gmail.com"
              className="block font-normal tracking-[-0.025em] leading-[1.05] break-all hover:opacity-70 transition-opacity underline underline-offset-8"
              style={{
                fontSize: "var(--step-lead)",
                color: "#0d2a1c",
              }}
            >
              afatwahyudi@gmail.com
            </a>

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 text-[15px] font-medium cursor-pointer hover:opacity-75 transition-opacity pt-2"
              style={{ color: "#0d2a1c" }}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Alamat email tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Salin alamat email</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Right Column: Clean High-Contrast Form */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
          className="lg:col-span-6 min-w-0"
        >
          {success ? (
            <div
              className="p-8 space-y-4"
              style={{
                backgroundColor: "#0d2a1c",
                color: "#f7f7f7",
              }}
            >
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 shrink-0" style={{ color: "#f6e016" }} />
                <h3 className="text-2xl font-normal">Pesan Terkirim</h3>
              </div>
              <p className="text-[16px] leading-relaxed opacity-90">
                Terima kasih telah menghubungi. Pesan Anda sudah tercatat dan akan segera saya balas.
              </p>
              <button
                type="button"
                onClick={() => setSuccess(false)}
                className="px-5 py-2.5 rounded-[4px] text-[15px] font-medium cursor-pointer"
                style={{
                  backgroundColor: "#f6e016",
                  color: "#0d2a1c",
                }}
              >
                Kirim Pesan Lainnya
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div
                  className="p-4 text-[15px]"
                  style={{
                    backgroundColor: "#991b1b",
                    color: "#f7f7f7",
                  }}
                >
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="block space-y-2">
                  <span className="block text-[14px] font-medium" style={{ color: "#0d2a1c" }}>
                    Nama Lengkap
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nama Anda"
                    className="w-full px-4 py-3 rounded-[4px] text-[16px] border outline-none"
                    style={{
                      backgroundColor: "#f7f7f7",
                      borderColor: "rgba(13, 42, 28, 0.25)",
                      color: "#0d2a1c",
                    }}
                  />
                </label>

                <label className="block space-y-2">
                  <span className="block text-[14px] font-medium" style={{ color: "#0d2a1c" }}>
                    Email
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@domain.com"
                    className="w-full px-4 py-3 rounded-[4px] text-[16px] border outline-none"
                    style={{
                      backgroundColor: "#f7f7f7",
                      borderColor: "rgba(13, 42, 28, 0.25)",
                      color: "#0d2a1c",
                    }}
                  />
                </label>
              </div>

              <label className="block space-y-2">
                <span className="block text-[14px] font-medium" style={{ color: "#0d2a1c" }}>
                  Subjek
                </span>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Topik diskusi atau proyek"
                  className="w-full px-4 py-3 rounded-[4px] text-[16px] border outline-none"
                  style={{
                    backgroundColor: "#f7f7f7",
                    borderColor: "rgba(13, 42, 28, 0.25)",
                    color: "#0d2a1c",
                  }}
                />
              </label>

              <label className="block space-y-2">
                <span className="block text-[14px] font-medium" style={{ color: "#0d2a1c" }}>
                  Pesan
                </span>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ceritakan kebutuhan atau pertanyaan Anda..."
                  className="w-full px-4 py-3 rounded-[4px] text-[16px] border outline-none resize-y"
                  style={{
                    backgroundColor: "#f7f7f7",
                    borderColor: "rgba(13, 42, 28, 0.25)",
                    color: "#0d2a1c",
                  }}
                />
              </label>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[4px] text-[16px] font-medium cursor-pointer hover:opacity-90 active:scale-[0.99] transition-[opacity,transform] disabled:opacity-60"
                style={{
                  backgroundColor: "#0d2a1c",
                  color: "#f7f7f7",
                }}
              >
                <Send className="w-4 h-4" />
                <span>{loading ? "Mengirim..." : "Kirim Pesan"}</span>
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
