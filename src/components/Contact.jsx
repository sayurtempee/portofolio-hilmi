import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";
import { contacts } from "../data/portfolioData";
import {
  updatePointerPosition,
  useScrollReveal,
} from "../hooks/useScrollReveal";
import { SectionHeading } from "./SectionHeading";
import { InstagramIcon, TikTokIcon } from "./SocialIcons";

function getGmailComposeUrl({ to, subject, body }) {
  const url = new URL("https://mail.google.com/mail/");
  url.searchParams.set("view", "cm");
  url.searchParams.set("fs", "1");
  url.searchParams.set("to", to);
  if (subject) url.searchParams.set("su", subject);
  if (body) url.searchParams.set("body", body);
  return url.toString();
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState("");
  const { ref, isVisible } = useScrollReveal();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contacts.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback jika clipboard API tidak tersedia
      const textarea = document.createElement("textarea");
      textarea.value = contacts.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formStatus) setFormStatus("");
  };

  const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL?.trim();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setFormStatus("");

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();
    const subject =
      formData.subject.trim() ||
      `Halo Hilmi — Pesan dari ${trimmedName || "Pengunjung Portofolio"}`;

    const payload = {
      name: trimmedName,
      from: trimmedEmail || trimmedName || "Pengunjung Portofolio",
      email: trimmedEmail,
      subject,
      text: trimmedMessage,
      source: "my-porto-contact-form",
      sentAt: new Date().toISOString(),
    };

    const bodyLines = [
      `Nama: ${trimmedName}`,
      trimmedEmail ? `Email balasan: ${trimmedEmail}` : null,
      "",
      trimmedMessage,
    ].filter((line) => line !== null);

    if (!webhookUrl) {
      const gmailUrl = getGmailComposeUrl({
        to: contacts.email,
        subject,
        body: bodyLines.join("\n"),
      });

      window.open(gmailUrl, "_blank", "noopener,noreferrer");
      setFormStatus(
        "Webhook belum diatur; membuka Gmail versi web di tab baru.",
      );
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setFormData({ name: "", email: "", subject: "", message: "" });
      setFormStatus("Pesan berhasil dikirim.");
    } catch {
      setFormStatus(
        "Gagal mengirim ke webhook. Pastikan workflow n8n aktif dan CORS/URL sudah benar.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputStyle = {
    backgroundColor: "var(--bg)",
    borderColor: "var(--border-strong)",
    color: "var(--text)",
  };

  return (
    <section
      id="contact"
      className="border-t py-16 sm:py-20"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Contact Us"
          title="Mari terhubung & berkolaborasi"
          description={contacts.note}
        />

        <div
          ref={ref}
          className={`reveal mt-10 grid gap-6 lg:grid-cols-12 ${
            isVisible ? "is-visible" : ""
          }`}
        >
          {/* Kanal langsung: Email, TikTok, Instagram */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {/* Kartu Email dengan tombol salin */}
            <div
              onPointerMove={updatePointerPosition}
              className="group cursor-border-glow spotlight-surface surface-card rounded-2xl p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className="icon-badge-interactive flex h-10 w-10 items-center justify-center rounded-xl border"
                    style={{
                      backgroundColor: "var(--accent-soft)",
                      borderColor: "var(--accent-border)",
                      color: "var(--accent)",
                    }}
                  >
                    <Mail className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <div>
                    <p
                      className="text-xs font-medium"
                      style={{ color: "var(--text-soft)" }}
                    >
                      Email
                    </p>
                    <a
                      href={getGmailComposeUrl({ to: contacts.email })}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-semibold hover:underline"
                      style={{ color: "var(--text)" }}
                    >
                      {contacts.email}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`contact-copy-button inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium active:scale-95 ${
                    copied ? "is-copied" : ""
                  }`}
                  style={{
                    backgroundColor: copied
                      ? "var(--accent)"
                      : "var(--bg-subtle)",
                    borderColor: copied ? "var(--accent)" : "var(--border)",
                    color: copied ? "var(--accent-contrast)" : "var(--text)",
                  }}
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Tersalin!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Salin Email
                    </>
                  )}
                </button>

                <a
                  href={getGmailComposeUrl({ to: contacts.email })}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors hover:opacity-80"
                  style={{
                    borderColor: "var(--border)",
                    color: "var(--text-muted)",
                  }}
                >
                  Kirim Email
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Kartu TikTok */}
            <a
              href={contacts.tiktokUrl}
              target="_blank"
              rel="noreferrer"
              onPointerMove={updatePointerPosition}
              className="group cursor-border-glow spotlight-surface surface-card surface-card-interactive flex items-center justify-between gap-4 rounded-2xl p-5"
            >
              <div className="flex items-center gap-3.5">
                <div
                  className="icon-badge-interactive flex h-10 w-10 items-center justify-center rounded-xl border"
                  style={{
                    backgroundColor: "var(--bg-subtle)",
                    borderColor: "var(--border)",
                    color: "var(--text)",
                  }}
                >
                  <TikTokIcon className="h-5 w-5" />
                </div>
                <div>
                  <p
                    className="text-xs font-medium"
                    style={{ color: "var(--text-soft)" }}
                  >
                    TikTok
                  </p>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: "var(--text)" }}
                  >
                    {contacts.tiktokHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                style={{ color: "var(--text-soft)" }}
              />
            </a>

            {/* Kartu Instagram */}
            <a
              href={contacts.instagramUrl}
              target="_blank"
              rel="noreferrer"
              onPointerMove={updatePointerPosition}
              className="group cursor-border-glow spotlight-surface surface-card surface-card-interactive flex items-center justify-between gap-4 rounded-2xl p-5"
            >
              <div className="flex items-center gap-3.5">
                <div
                  className="icon-badge-interactive flex h-10 w-10 items-center justify-center rounded-xl border"
                  style={{
                    backgroundColor: "var(--bg-subtle)",
                    borderColor: "var(--border)",
                    color: "var(--text)",
                  }}
                >
                  <InstagramIcon className="h-5 w-5" />
                </div>
                <div>
                  <p
                    className="text-xs font-medium"
                    style={{ color: "var(--text-soft)" }}
                  >
                    Instagram
                  </p>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: "var(--text)" }}
                  >
                    {contacts.instagramHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                style={{ color: "var(--text-soft)" }}
              />
            </a>
          </div>

          {/* Form kontak yang mengirim payload ke webhook n8n (dengan fallback Gmail web) */}
          <form
            onSubmit={handleSubmit}
            onPointerMove={updatePointerPosition}
            className="cursor-border-glow spotlight-surface surface-card flex flex-col justify-between rounded-2xl p-6 lg:col-span-7"
          >
            <div>
              <h3
                className="text-base font-semibold"
                style={{ color: "var(--text)" }}
              >
                Kirim pesan singkat
              </h3>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label
                  className="block text-xs font-medium"
                  style={{ color: "var(--text-muted)" }}
                >
                  Nama
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Nama Anda"
                    className="contact-field mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-base outline-none focus:ring-2 sm:text-sm"
                    style={{
                      ...inputStyle,
                      "--tw-ring-color": "var(--accent-soft)",
                    }}
                  />
                </label>

                <label
                  className="block text-xs font-medium"
                  style={{ color: "var(--text-muted)" }}
                >
                  Email (opsional)
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="nama@email.com"
                    className="contact-field mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-base outline-none focus:ring-2 sm:text-sm"
                    style={{
                      ...inputStyle,
                      "--tw-ring-color": "var(--accent-soft)",
                    }}
                  />
                </label>
              </div>

              <label
                className="mt-4 block text-xs font-medium"
                style={{ color: "var(--text-muted)" }}
              >
                Subjek
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Diskusi proyek / kolaborasi"
                  className="contact-field mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-base outline-none focus:ring-2 sm:text-sm"
                  style={{
                    ...inputStyle,
                    "--tw-ring-color": "var(--accent-soft)",
                  }}
                />
              </label>

              <label
                className="mt-4 block text-xs font-medium"
                style={{ color: "var(--text-muted)" }}
              >
                Pesan
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Ceritakan singkat kebutuhan atau topik yang ingin didiskusikan..."
                  className="contact-field mt-1.5 w-full resize-none rounded-xl border px-3.5 py-2.5 text-base outline-none focus:ring-2 sm:text-sm"
                  style={{
                    ...inputStyle,
                    "--tw-ring-color": "var(--accent-soft)",
                  }}
                />
              </label>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="contact-submit inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium hover:-translate-y-0.5 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-contrast)",
                  boxShadow: "var(--shadow-soft)",
                }}
              >
                <Send className="h-4 w-4" strokeWidth={1.75} />
                {isSubmitting ? "Mengirim..." : "Kirim Pesan"}
              </button>

              {formStatus && (
                <p
                  role="status"
                  className="contact-feedback text-xs font-medium"
                  style={{ color: "var(--accent)" }}
                >
                  {formStatus}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
