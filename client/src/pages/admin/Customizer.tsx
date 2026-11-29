import { useEffect, useState, useRef, useCallback } from "react";
import { api } from "../../lib/api";
import { compressImageToWebP } from "../../lib/imageCompressor";
import { Upload, X, User, FileText, Share2, Sliders, Check, RefreshCw, CreditCard, Camera, Plus, Trash2 } from "lucide-react";

interface MomentAdminItem {
  id: string;
  title: string;
  year: string;
  imageUrl: string;
  depth: "front" | "mid" | "back";
}

interface SectionData {
  statusBadge?: string;
  avatarUrl?: string;
  ctaPrimaryText?: string;
  ctaPrimaryLink?: string;
  ctaSecondaryText?: string;
  ctaSecondaryLink?: string;
  bio?: string;
  skills?: string[] | string;
  email?: string;
  github?: string;
  linkedin?: string;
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

const getSectionIcon = (key: string) => {
  switch (key) {
    case "hero":
      return <User className="w-3.5 h-3.5" />;
    case "about":
      return <FileText className="w-3.5 h-3.5" />;
    case "socials":
      return <Share2 className="w-3.5 h-3.5" />;
    default:
      return <Sliders className="w-3.5 h-3.5" />;
  }
};

function SkillsManagerInput({
  skills,
  onChange,
}: {
  skills: string[];
  onChange: (newSkills: string[]) => void;
}) {
  const [inputValue, setInputValue] = useState("");

  const handleAdd = (val: string) => {
    const trimmed = val.trim();
    if (!trimmed) return;
    if (skills.includes(trimmed)) {
      setInputValue("");
      return;
    }
    onChange([...skills, trimmed]);
    setInputValue("");
  };

  const handleRemove = (index: number) => {
    onChange(skills.filter((_, i) => i !== index));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      handleAdd(inputValue);
    } else if (e.key === "Backspace" && !inputValue && skills.length > 0) {
      handleRemove(skills.length - 1);
    }
  };

  const suggestions = [
    "TypeScript",
    "React",
    "Node.js",
    "Express.js",
    "PostgreSQL",
    "Supabase",
    "TailwindCSS",
    "PHP",
    "Laravel",
    "MySQL",
    "Docker",
    "Next.js",
  ].filter((s) => !skills.includes(s));

  return (
    <div className="space-y-2">
      {/* Active Skills Badges */}
      <div
        className="flex flex-wrap gap-2 p-3 rounded-xl border min-h-[48px] items-center"
        style={{
          background: "var(--bg-surface-elevated)",
          borderColor: "var(--border-color)",
        }}
      >
        {skills.map((skill, idx) => (
          <span
            key={skill}
            className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono rounded-full border shadow-xs"
            style={{
              background: "var(--badge-bg)",
              borderColor: "var(--badge-border)",
              color: "var(--color-accent)",
            }}
          >
            <span>{skill}</span>
            <button
              type="button"
              onClick={() => handleRemove(idx)}
              className="hover:opacity-75 font-bold ml-0.5 cursor-pointer leading-none"
              title={`Hapus ${skill}`}
            >
              ×
            </button>
          </span>
        ))}
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={() => handleAdd(inputValue)}
          placeholder={skills.length === 0 ? "Ketik skill lalu tekan Enter..." : "+ Tambah skill..."}
          className="flex-1 min-w-[140px] text-xs bg-transparent outline-none py-1"
          style={{ color: "var(--color-ink)" }}
        />
      </div>

      {/* Suggested Quick Add Chips */}
      {suggestions.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-[10px] font-mono" style={{ color: "var(--color-muted)" }}>
            Saran cepat:
          </span>
          {suggestions.slice(0, 6).map((sugg) => (
            <button
              key={sugg}
              type="button"
              onClick={() => handleAdd(sugg)}
              className="text-[10px] font-mono px-2 py-0.5 rounded-md border transition-colors cursor-pointer"
              style={{
                background: "var(--bg-surface-elevated)",
                borderColor: "var(--border-color)",
                color: "var(--color-muted)",
              }}
            >
              + {sugg}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Customizer() {
  const [sections, setSections] = useState<Section[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const fetchSections = useCallback(async () => {
    try {
      const res = await api.get("/sections/admin");
      setSections(res.data.data || []);
    } catch (err) {
      console.error("Gagal memuat sections:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    const load = async () => {
      try {
        const res = await api.get("/sections/admin");
        if (isMounted) setSections(res.data.data || []);
      } catch (err) {
        console.error("Gagal memuat sections:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    load();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleFieldChange = (
    key: string,
    field: "title" | "subtitle",
    val: string,
  ) => {
    setSections((prev) =>
      prev.map((s) => (s.key === key ? { ...s, [field]: val } : s)),
    );
  };

  const handleDataChange = (
    key: string,
    field: string,
    val: unknown,
  ) => {
    setSections((prev) =>
      prev.map((s) => {
        if (s.key === key) {
          return {
            ...s,
            data: {
              ...s.data,
              [field]: val,
            },
          };
        }
        return s;
      }),
    );
  };

  const handleAvatarUpload = async (key: string, file: File) => {
    setUploadingKey(key);
    try {
      const optimizedFile = await compressImageToWebP(file, 800, 0.82);
      const formData = new FormData();
      formData.append("file", optimizedFile);

      const res = await api.post("/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      handleDataChange(key, "avatarUrl", res.data.url);
      setToast("Foto berhasil diunggah dan dioptimasi ke WebP!");
      setTimeout(() => setToast(null), 3000);
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { error?: string } } };
      alert(axiosErr.response?.data?.error || "Gagal mengunggah foto");
    } finally {
      setUploadingKey(null);
    }
  };

  const handleUpdate = async (key: string, payload: Section) => {
    setSavingKey(key);
    try {
      await api.put(`/sections/admin/${key}`, payload);
      setToast(`Section "${key.toUpperCase()}" berhasil diperbarui!`);
      setTimeout(() => setToast(null), 3000);
      fetchSections();
    } catch {
      alert("Gagal memperbarui section.");
    } finally {
      setSavingKey(null);
    }
  };

  const inputClasses =
    "w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border focus:outline-none transition-all";
  const inputStyle = {
    backgroundColor: "var(--bg-surface-elevated)",
    borderColor: "var(--border-color)",
    color: "var(--color-ink)",
  };

  if (loading && sections.length === 0) {
    return (
      <div className="p-8 text-xs flex items-center justify-center">
        <div
          className="border rounded-2xl px-6 py-4 shadow-md flex items-center gap-2.5"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-color)",
          }}
        >
          <div
            className="w-2.5 h-2.5 rounded-full animate-ping"
            style={{ background: "var(--color-accent)" }}
          />
          <span>Memuat editor customizer...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border rounded-2xl p-5 sm:p-6 shadow-sm"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-color)",
        }}
      >
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold tracking-tight" style={{ color: "var(--color-ink)" }}>
            Site Customizer
          </h1>
          <p className="text-xs mt-1" style={{ color: "var(--color-muted)" }}>
            Atur headline, avatar, tombol CTA, dan konten landing page secara real-time.
          </p>
        </div>

        <button
          onClick={() => fetchSections()}
          className="flex items-center gap-1.5 px-4 py-2 text-xs rounded-xl border transition-all cursor-pointer shrink-0 font-medium"
          style={{
            backgroundColor: "var(--bg-surface-elevated)",
            borderColor: "var(--border-color)",
            color: "var(--color-ink)",
          }}
          title="Segarkan konten"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Toast Alert */}
      {toast && (
        <div
          className="p-4 rounded-xl border text-xs shadow-md flex items-center gap-2.5"
          style={{
            backgroundColor: "var(--bg-surface-elevated)",
            borderColor: "var(--color-accent)",
            color: "var(--color-ink)",
          }}
        >
          <Check className="w-4 h-4" style={{ color: "var(--color-accent)" }} />
          <span className="font-medium">{toast}</span>
        </div>
      )}

      {/* Section Cards */}
      <div className="space-y-6">
        {sections.map((section) => (
          <div
            key={section.key}
            className="p-5 sm:p-7 border rounded-2xl space-y-6 shadow-sm"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-color)",
            }}
          >
            <div
              className="flex flex-wrap justify-between items-center gap-3 border-b pb-4"
              style={{ borderColor: "var(--border-color)" }}
            >
              <span
                className="inline-flex items-center gap-2 text-xs uppercase px-3 py-1 rounded-full font-mono font-medium border"
                style={{
                  background: "var(--badge-bg)",
                  borderColor: "var(--badge-border)",
                  color: "var(--color-accent)",
                }}
              >
                {getSectionIcon(section.key)}
                <span>{section.key} SECTION</span>
              </span>
              <label className="flex items-center gap-2 text-xs font-mono cursor-pointer" style={{ color: "var(--color-muted)" }}>
                <input
                  type="checkbox"
                  checked={section.is_active}
                  onChange={(e) => {
                    const updated = {
                      ...section,
                      is_active: e.target.checked,
                    };
                    setSections((prev) =>
                      prev.map((s) => (s.key === section.key ? updated : s)),
                    );
                  }}
                  className="w-4 h-4 rounded"
                />
                <span>Aktif di Beranda Publik</span>
              </label>
            </div>

            {/* Title & Subtitle */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-mono" style={{ color: "var(--color-muted)" }}>
                  Judul / Headline
                </label>
                <input
                  type="text"
                  value={section.title || ""}
                  onChange={(e) =>
                    handleFieldChange(section.key, "title", e.target.value)
                  }
                  className={inputClasses}
                  style={inputStyle}
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-mono" style={{ color: "var(--color-muted)" }}>
                  Sub-judul / Deskripsi Singkat
                </label>
                <input
                  type="text"
                  value={section.subtitle || ""}
                  onChange={(e) =>
                    handleFieldChange(section.key, "subtitle", e.target.value)
                  }
                  className={inputClasses}
                  style={inputStyle}
                />
              </div>
            </div>

            {/* Dynamic Fields Berdasarkan Key */}
            <div className="border-t pt-5 space-y-5" style={{ borderColor: "var(--border-color)" }}>
              {/* 1. HERO SECTION */}
              {section.key === "hero" && (
                <div className="space-y-5">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono" style={{ color: "var(--color-muted)" }}>
                      Status Badge (Ketersediaan Kerja)
                    </label>
                    <input
                      type="text"
                      placeholder="Available for new opportunities"
                      value={section.data?.statusBadge || ""}
                      onChange={(e) =>
                        handleDataChange(
                          section.key,
                          "statusBadge",
                          e.target.value,
                        )
                      }
                      className={inputClasses}
                      style={inputStyle}
                    />
                  </div>

                  {/* Foto Profil / Avatar */}
                  <div className="space-y-2">
                    <label className="block text-xs font-mono" style={{ color: "var(--color-muted)" }}>
                      Foto Profil / Avatar
                    </label>
                    <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                      <input
                        type="file"
                        ref={fileInputRef}
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleAvatarUpload(section.key, file);
                        }}
                        className="hidden"
                        id={`avatar-upload-${section.key}`}
                      />
                      <label
                        htmlFor={`avatar-upload-${section.key}`}
                        className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs cursor-pointer transition-transform font-medium shrink-0 ${
                          uploadingKey === section.key
                            ? "opacity-50 pointer-events-none"
                            : ""
                        }`}
                        style={{
                          background: "var(--badge-bg)",
                          borderColor: "var(--badge-border)",
                          color: "var(--color-accent)",
                        }}
                      >
                        <Upload className="w-3.5 h-3.5" />
                        {uploadingKey === section.key
                          ? "Mengunggah..."
                          : "Upload Foto Baru"}
                      </label>

                      <span className="text-xs" style={{ color: "var(--color-muted)" }}>
                        atau URL:
                      </span>

                      <input
                        type="text"
                        placeholder="https://... / URL gambar avatar"
                        value={section.data?.avatarUrl || ""}
                        onChange={(e) =>
                          handleDataChange(
                            section.key,
                            "avatarUrl",
                            e.target.value,
                          )
                        }
                        className={`flex-1 ${inputClasses}`}
                        style={inputStyle}
                      />

                      {section.data?.avatarUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            handleDataChange(section.key, "avatarUrl", "")
                          }
                          className="p-2.5 rounded-xl border cursor-pointer hover:opacity-75 transition-opacity shrink-0"
                          style={{
                            background: "var(--bg-surface-elevated)",
                            borderColor: "var(--border-color)",
                            color: "var(--error-text)",
                          }}
                          title="Hapus foto"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    {section.data?.avatarUrl && (
                      <div
                        className="w-20 h-20 rounded-xl border overflow-hidden mt-2 shadow-sm"
                        style={{ borderColor: "var(--border-color)" }}
                      >
                        <img
                          src={section.data.avatarUrl}
                          alt="Avatar Preview"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-mono" style={{ color: "var(--color-muted)" }}>
                        Teks Tombol Utama (CTA 1)
                      </label>
                      <input
                        type="text"
                        value={section.data?.ctaPrimaryText || ""}
                        onChange={(e) =>
                          handleDataChange(
                            section.key,
                            "ctaPrimaryText",
                            e.target.value,
                          )
                        }
                        className={inputClasses}
                        style={inputStyle}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs font-mono" style={{ color: "var(--color-muted)" }}>
                        Tautan Tombol Utama (Link 1)
                      </label>
                      <input
                        type="text"
                        value={section.data?.ctaPrimaryLink || ""}
                        onChange={(e) =>
                          handleDataChange(
                            section.key,
                            "ctaPrimaryLink",
                            e.target.value,
                          )
                        }
                        className={inputClasses}
                        style={inputStyle}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs font-mono" style={{ color: "var(--color-muted)" }}>
                        Teks Tombol Kedua (CTA 2)
                      </label>
                      <input
                        type="text"
                        value={section.data?.ctaSecondaryText || ""}
                        onChange={(e) =>
                          handleDataChange(
                            section.key,
                            "ctaSecondaryText",
                            e.target.value,
                          )
                        }
                        className={inputClasses}
                        style={inputStyle}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs font-mono" style={{ color: "var(--color-muted)" }}>
                        Tautan Tombol Kedua (Link 2)
                      </label>
                      <input
                        type="text"
                        value={section.data?.ctaSecondaryLink || ""}
                        onChange={(e) =>
                          handleDataChange(
                            section.key,
                            "ctaSecondaryLink",
                            e.target.value,
                          )
                        }
                        className={inputClasses}
                        style={inputStyle}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* 2. ABOUT SECTION */}
              {section.key === "about" && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono" style={{ color: "var(--color-muted)" }}>
                      Biografi Lengkap / Narasi Profil
                    </label>
                    <textarea
                      rows={5}
                      value={section.data?.bio || ""}
                      onChange={(e) =>
                        handleDataChange(section.key, "bio", e.target.value)
                      }
                      className={inputClasses}
                      style={inputStyle}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono" style={{ color: "var(--color-muted)" }}>
                      Tech Stack / Skills
                    </label>
                    <SkillsManagerInput
                      skills={
                        Array.isArray(section.data?.skills)
                          ? section.data.skills
                          : typeof section.data?.skills === "string" && section.data.skills
                          ? (section.data.skills as string)
                              .split(",")
                              .map((s) => s.trim())
                              .filter(Boolean)
                          : []
                      }
                      onChange={(newSkills) =>
                        handleDataChange(section.key, "skills", newSkills)
                      }
                    />
                  </div>
                </div>
              )}

              {/* 3. SOCIALS SECTION */}
              {section.key === "socials" && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono" style={{ color: "var(--color-muted)" }}>
                      Email Kontak
                    </label>
                    <input
                      type="email"
                      placeholder="email@example.com"
                      value={section.data?.email || ""}
                      onChange={(e) =>
                        handleDataChange(section.key, "email", e.target.value)
                      }
                      className={inputClasses}
                      style={inputStyle}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono" style={{ color: "var(--color-muted)" }}>
                      URL GitHub
                    </label>
                    <input
                      type="url"
                      placeholder="https://github.com/username"
                      value={section.data?.github || ""}
                      onChange={(e) =>
                        handleDataChange(
                          section.key,
                          "github",
                          e.target.value,
                        )
                      }
                      className={inputClasses}
                      style={inputStyle}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono" style={{ color: "var(--color-muted)" }}>
                      URL LinkedIn
                    </label>
                    <input
                      type="url"
                      placeholder="https://linkedin.com/in/username"
                      value={section.data?.linkedin || ""}
                      onChange={(e) =>
                        handleDataChange(
                          section.key,
                          "linkedin",
                          e.target.value,
                        )
                      }
                      className={inputClasses}
                      style={inputStyle}
                    />
                  </div>
                </div>
              )}

              {/* 4. FALLBACK SECTION */}
              {!["hero", "about", "socials"].includes(section.key) && (
                <div className="space-y-1.5">
                  <label className="block text-xs font-mono" style={{ color: "var(--color-muted)" }}>
                    Konten Tambahan (JSON Data)
                  </label>
                  <textarea
                    rows={4}
                    defaultValue={JSON.stringify(section.data, null, 2)}
                    onBlur={(e) => {
                      try {
                        const parsed = JSON.parse(e.target.value);
                        setSections((prev) =>
                          prev.map((s) =>
                            s.key === section.key
                              ? { ...s, data: parsed }
                              : s,
                          ),
                        );
                      } catch {
                        alert("Format JSON tidak valid");
                      }
                    }}
                    className={`${inputClasses} font-mono`}
                    style={inputStyle}
                  />
                </div>
              )}
            </div>

            {/* Action Button */}
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => handleUpdate(section.key, section)}
                disabled={savingKey === section.key}
                className="px-5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer transition-all disabled:opacity-50 shadow-md"
                style={{
                  background: "var(--color-primary)",
                  color: "var(--on-accent)",
                }}
              >
                {savingKey === section.key
                  ? "Menyimpan..."
                  : "Simpan Perubahan"}
              </button>
            </div>
          </div>
        ))}

        {sections.length === 0 && (
          <div
            className="p-8 text-center rounded-2xl border text-xs"
            style={{
              background: "var(--bg-surface)",
              borderColor: "var(--border-color)",
              color: "var(--color-muted)",
            }}
          >
            Tidak ada data section ditemukan. Pastikan seeder database sudah dijalankan.
          </div>
        )}

        {/* Builder Pass & GitHub Customizer */}
        <BuilderPassAdminCard
          initialData={
            sections.find((s) => s.key === "builder_pass")?.data || {}
          }
          onSaved={(msg) => {
            setToast(msg);
            setTimeout(() => setToast(null), 3000);
          }}
        />

        {/* Moments Gallery Manager */}
        <MomentsAdminCard
          initialSection={sections.find((s) => s.key === "moments")}
          onSaved={(msg) => {
            setToast(msg);
            setTimeout(() => setToast(null), 3000);
          }}
        />
      </div>
    </div>
  );
}

function BuilderPassAdminCard({
  initialData,
  onSaved,
}: {
  initialData: SectionData;
  onSaved: (msg: string) => void;
}) {
  const [passNumber, setPassNumber] = useState(
    String(initialData.passNumber || "NO. 001"),
  );
  const [roleLabel, setRoleLabel] = useState(
    String(initialData.roleLabel || "Web Developer & Pranata Komputer"),
  );
  const [orgLine, setOrgLine] = useState(
    String(initialData.orgLine || "BPVP Kendari • a2sultra.com"),
  );
  const [githubUsername, setGithubUsername] = useState(
    String(initialData.githubUsername || "Asgarnet11"),
  );
  const [coreStack, setCoreStack] = useState(
    String(
      initialData.coreStack ||
        "PHP / Laravel, TypeScript, React, Node.js, PostgreSQL, Python / Streamlit",
    ),
  );
  const [focusSummary, setFocusSummary] = useState(
    String(
      initialData.focusSummary ||
        "Sistem Informasi MCS & PRODIK, Dashboard Monitoring BPVP Kendari, serta Solusi Digital a2sultra.com.",
    ),
  );
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await api.put("/sections/admin/builder_pass", {
        title: "Builder Pass & GitHub",
        subtitle: "Konfigurasi kartu 3D Builder Pass & username GitHub",
        data: {
          passNumber,
          roleLabel,
          orgLine,
          githubUsername,
          coreStack,
          focusSummary,
        },
        display_order: 98,
        is_active: true,
      });
      onSaved("Pengaturan Builder Pass & GitHub berhasil disimpan!");
    } catch {
      alert("Gagal menyimpan Builder Pass.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="p-6 sm:p-8 rounded-2xl border space-y-5"
      style={{
        backgroundColor: "var(--bg-surface)",
        borderColor: "var(--border-color)",
      }}
    >
      <div className="flex items-center gap-2.5">
        <CreditCard className="w-4 h-4" style={{ color: "var(--color-accent)" }} />
        <div>
          <h2 className="text-sm sm:text-base font-bold">
            Builder Pass 3D &amp; GitHub Activity
          </h2>
          <p className="text-xs" style={{ color: "var(--color-muted)" }}>
            Kustomisasi teks pada kartu ID 3D serta username GitHub untuk grafik kontribusi asli
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs font-mono block" style={{ color: "var(--color-muted)" }}>
            Nomor Kartu (Pass Number)
          </label>
          <input
            type="text"
            value={passNumber}
            onChange={(e) => setPassNumber(e.target.value)}
            className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border outline-none"
            style={{
              backgroundColor: "var(--bg-surface-elevated)",
              borderColor: "var(--border-color)",
              color: "var(--color-ink)",
            }}
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-mono block" style={{ color: "var(--color-muted)" }}>
            Username GitHub (untuk Grafik Asli)
          </label>
          <input
            type="text"
            value={githubUsername}
            onChange={(e) => setGithubUsername(e.target.value)}
            className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border outline-none"
            style={{
              backgroundColor: "var(--bg-surface-elevated)",
              borderColor: "var(--border-color)",
              color: "var(--color-ink)",
            }}
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-mono block" style={{ color: "var(--color-muted)" }}>
            Label Peran (Front)
          </label>
          <input
            type="text"
            value={roleLabel}
            onChange={(e) => setRoleLabel(e.target.value)}
            className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border outline-none"
            style={{
              backgroundColor: "var(--bg-surface-elevated)",
              borderColor: "var(--border-color)",
              color: "var(--color-ink)",
            }}
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-mono block" style={{ color: "var(--color-muted)" }}>
            Baris Institusi / Afiliasi (Front)
          </label>
          <input
            type="text"
            value={orgLine}
            onChange={(e) => setOrgLine(e.target.value)}
            className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border outline-none"
            style={{
              backgroundColor: "var(--bg-surface-elevated)",
              borderColor: "var(--border-color)",
              color: "var(--color-ink)",
            }}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-mono block" style={{ color: "var(--color-muted)" }}>
          Core Stack (Sisi Belakang Kartu)
        </label>
        <input
          type="text"
          value={coreStack}
          onChange={(e) => setCoreStack(e.target.value)}
          className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border outline-none"
          style={{
            backgroundColor: "var(--bg-surface-elevated)",
            borderColor: "var(--border-color)",
            color: "var(--color-ink)",
          }}
        />
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-mono block" style={{ color: "var(--color-muted)" }}>
          Fokus Saat Ini (Sisi Belakang Kartu)
        </label>
        <textarea
          rows={2}
          value={focusSummary}
          onChange={(e) => setFocusSummary(e.target.value)}
          className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border outline-none"
          style={{
            backgroundColor: "var(--bg-surface-elevated)",
            borderColor: "var(--border-color)",
            color: "var(--color-ink)",
          }}
        />
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="px-5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer disabled:opacity-50"
          style={{
            backgroundColor: "var(--color-primary)",
            color: "var(--on-accent)",
          }}
        >
          {saving ? "Menyimpan..." : "Simpan Builder Pass"}
        </button>
      </div>
    </div>
  );
}

function MomentsAdminCard({
  initialSection,
  onSaved,
}: {
  initialSection?: Section;
  onSaved: (msg: string) => void;
}) {
  const [headline, setHeadline] = useState(
    initialSection?.title || "Di balik layar, di atas karya.",
  );
  const [items, setItems] = useState<MomentAdminItem[]>(
    Array.isArray(initialSection?.data?.items)
      ? (initialSection?.data?.items as MomentAdminItem[])
      : [],
  );
  const [title, setTitle] = useState("");
  const [year, setYear] = useState("2026");
  const [imageUrl, setImageUrl] = useState("");
  const [depth, setDepth] = useState<"front" | "mid" | "back">("front");
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const compressed = await compressImageToWebP(file);
      const fd = new FormData();
      fd.append("image", compressed);
      const res = await api.post("/upload/image", fd);
      setImageUrl(res.data.url);
    } catch {
      alert("Gagal mengunggah foto momen.");
    } finally {
      setUploading(false);
    }
  };

  const persistMoments = async (
    nextHeadline: string,
    nextItems: MomentAdminItem[],
    msg: string,
  ) => {
    setSaving(true);
    try {
      await api.put("/sections/admin/moments", {
        title: nextHeadline,
        subtitle: "Galeri momen & dokumentasi",
        data: { items: nextItems },
        display_order: 97,
        is_active: true,
      });
      setItems(nextItems);
      onSaved(msg);
    } catch {
      alert("Gagal menyimpan galeri Moments.");
    } finally {
      setSaving(false);
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !imageUrl.trim()) return;
    const next: MomentAdminItem[] = [
      ...items,
      {
        id: `m-${Date.now()}`,
        title: title.trim(),
        year: year.trim() || "2026",
        imageUrl: imageUrl.trim(),
        depth,
      },
    ];
    await persistMoments(headline, next, "Momen baru ditambahkan!");
    setTitle("");
    setImageUrl("");
  };

  return (
    <div
      className="p-6 sm:p-8 rounded-2xl border space-y-5"
      style={{
        backgroundColor: "var(--bg-surface)",
        borderColor: "var(--border-color)",
      }}
    >
      <div className="flex items-center gap-2.5">
        <Camera className="w-4 h-4" style={{ color: "var(--color-accent)" }} />
        <div>
          <h2 className="text-sm sm:text-base font-bold">
            Moments Gallery (Parallax Showcase)
          </h2>
          <p className="text-xs" style={{ color: "var(--color-muted)" }}>
            Unggah foto dokumentasi asli (BPVP Kendari, tim, seminar, dll) untuk galeri parallax Moments
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 items-end">
        <div className="flex-1 w-full space-y-1.5">
          <label className="text-xs font-mono block" style={{ color: "var(--color-muted)" }}>
            Headline Tengah Moments
          </label>
          <input
            type="text"
            value={headline}
            onChange={(e) => setHeadline(e.target.value)}
            className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border outline-none"
            style={{
              backgroundColor: "var(--bg-surface-elevated)",
              borderColor: "var(--border-color)",
              color: "var(--color-ink)",
            }}
          />
        </div>
        <button
          type="button"
          onClick={() => persistMoments(headline, items, "Headline Moments disimpan!")}
          disabled={saving}
          className="px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer shrink-0"
          style={{
            backgroundColor: "var(--color-primary)",
            color: "var(--on-accent)",
          }}
        >
          Simpan Headline
        </button>
      </div>

      <form onSubmit={handleAdd} className="p-4 rounded-xl border space-y-3" style={{ borderColor: "var(--border-color)", backgroundColor: "var(--bg-surface-elevated)" }}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="text"
            required
            placeholder="Judul momen (misal: Tim BPVP Kendari)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="px-3 py-2 text-xs rounded-xl border outline-none"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-color)",
              color: "var(--color-ink)",
            }}
          />
          <input
            type="text"
            placeholder="Tahun (2026)"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="px-3 py-2 text-xs rounded-xl border outline-none"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-color)",
              color: "var(--color-ink)",
            }}
          />
          <select
            value={depth}
            onChange={(e) => setDepth(e.target.value as "front" | "mid" | "back")}
            className="px-3 py-2 text-xs rounded-xl border outline-none"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-color)",
              color: "var(--color-ink)",
            }}
          >
            <option value="front">Layer Depan (Besar)</option>
            <option value="mid">Layer Tengah (Sedang)</option>
            <option value="back">Layer Belakang (Kecil)</option>
          </select>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 items-center">
          <input
            type="url"
            required
            placeholder="URL gambar atau unggah file di sebelah kanan"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="flex-1 w-full px-3 py-2 text-xs rounded-xl border outline-none"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-color)",
              color: "var(--color-ink)",
            }}
          />
          <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border cursor-pointer shrink-0" style={{ borderColor: "var(--border-color)", color: "var(--color-accent)" }}>
            <Upload className="w-3.5 h-3.5" />
            <span>{uploading ? "Mengunggah..." : "Unggah Foto"}</span>
            <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
          </label>
          <button
            type="submit"
            disabled={saving || uploading}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer shrink-0"
            style={{
              backgroundColor: "var(--color-primary)",
              color: "var(--on-accent)",
            }}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Tambah</span>
          </button>
        </div>
      </form>

      {items.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {items.map((m) => (
            <div
              key={m.id}
              className="p-3 rounded-xl border flex items-center justify-between gap-3"
              style={{
                backgroundColor: "var(--bg-surface-elevated)",
                borderColor: "var(--border-color)",
              }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={m.imageUrl}
                  alt={m.title}
                  className="w-14 h-10 object-cover rounded-lg shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-xs font-bold truncate">{m.title}</div>
                  <div className="text-[11px] font-mono" style={{ color: "var(--color-muted)" }}>
                    {m.year} • {m.depth}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  persistMoments(
                    headline,
                    items.filter((x) => x.id !== m.id),
                    "Momen dihapus.",
                  )
                }
                className="p-2 rounded-lg cursor-pointer hover:opacity-80"
                style={{ color: "var(--error-text)" }}
                aria-label="Hapus momen"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
