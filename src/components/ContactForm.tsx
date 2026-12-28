"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Send, Loader2 } from "lucide-react";

export function ContactForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    course: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "contact", ...form }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        setLoading(false);
        return;
      }
      router.push(`/thank-you?wa=${encodeURIComponent(data.whatsappUrl)}`);
    } catch {
      setError("Network error. Please try again or reach us on WhatsApp.");
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-[var(--bg-alabaster)] border border-[var(--border-hairline)] p-6 sm:p-8 space-y-5 shadow-sm"
    >
      <h2 className="font-display font-bold text-2xl text-[var(--bg-lapis)]">
        Send Us a Message
      </h2>

      {error && (
        <div
          role="alert"
          className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-[var(--ink-primary)]">Full Name *</span>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your name"
            className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-hairline)] bg-white text-sm"
          />
        </label>
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-[var(--ink-primary)]">Email Address *</span>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@example.com"
            className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-hairline)] bg-white text-sm"
          />
        </label>
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-[var(--ink-primary)]">Phone / WhatsApp</span>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+1 / +44 / +92..."
            className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-hairline)] bg-white text-sm"
          />
        </label>
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-[var(--ink-primary)]">Country</span>
          <input
            type="text"
            value={form.country}
            onChange={(e) => setForm({ ...form, country: e.target.value })}
            placeholder="Country & timezone"
            className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-hairline)] bg-white text-sm"
          />
        </label>
      </div>

      <label className="block space-y-1.5">
        <span className="text-sm font-semibold text-[var(--ink-primary)]">Subject</span>
        <input
          type="text"
          value={form.course}
          onChange={(e) => setForm({ ...form, course: e.target.value })}
          placeholder="Course inquiry, schedules, or fees"
          className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-hairline)] bg-white text-sm"
        />
      </label>

      <label className="block space-y-1.5">
        <span className="text-sm font-semibold text-[var(--ink-primary)]">Message *</span>
        <textarea
          required
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="How can we help you?"
          className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-hairline)] bg-white text-sm"
        />
      </label>

      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[var(--bg-emerald)] text-white font-semibold text-sm hover:bg-[#0d3b2f] disabled:opacity-60 transition-colors"
      >
        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
        <span>{loading ? "Sending..." : "Send Message"}</span>
      </button>
    </form>
  );
}
