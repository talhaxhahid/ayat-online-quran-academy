"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Send, Loader2, MessageCircle } from "lucide-react";
import { SITE } from "@/data/site";

const COURSE_OPTIONS = [
  "Basic Noorani Qaida",
  "Quran Reading with Tajweed",
  "Quran Memorization (Hifz ul Quran)",
  "Hifz Revision",
  "Quran Translation & Tafseer",
  "Advanced Tajweed & Ijazah",
  "Islamic Studies for Kids",
  "Islamic Studies for Adults",
  "Prayer (Salah) & Wuzu Course",
  "Masnoon Duas & Six Kalimas",
  "40 Ahadith & Seerat-un-Nabi",
  "Quranic Arabic & Grammar",
  "Urdu Speaking & Writing",
  "School Tutoring (Nursery–Grade 8)",
];

export function FreeTrialForm({ defaultCourse = "" }: { defaultCourse?: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    age: "",
    preferredTime: "",
    course: defaultCourse || COURSE_OPTIONS[0],
    tutorPreference: "No Preference",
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
        body: JSON.stringify({ type: "trial", ...form }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        setLoading(false);
        return;
      }
      router.push(`/thank-you?wa=${encodeURIComponent(data.whatsappUrl)}`);
    } catch {
      setError("Network error. You can also message us directly on WhatsApp.");
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-[var(--bg-alabaster)] border border-[var(--border-hairline)] p-6 sm:p-8 space-y-5 shadow-sm"
    >
      <div className="space-y-1">
        <h2 className="font-display font-bold text-2xl text-[var(--bg-lapis)]">
          Free Trial Registration Form
        </h2>
        <p className="text-sm text-[var(--ink-secondary)]">
          Fill out your details below. No credit card or obligation required.
        </p>
      </div>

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
            placeholder="e.g., Sarah Ahmed"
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
          <span className="text-sm font-semibold text-[var(--ink-primary)]">
            Phone / WhatsApp Number *
          </span>
          <input
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+44 7700 900077"
            className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-hairline)] bg-white text-sm"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-[var(--ink-primary)]">Country *</span>
          <input
            type="text"
            required
            value={form.country}
            onChange={(e) => setForm({ ...form, country: e.target.value })}
            placeholder="UK, USA, Canada, Australia..."
            className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-hairline)] bg-white text-sm"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-[var(--ink-primary)]">Student Age</span>
          <input
            type="text"
            value={form.age}
            onChange={(e) => setForm({ ...form, age: e.target.value })}
            placeholder="e.g., 8 years or Adult"
            className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-hairline)] bg-white text-sm"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-[var(--ink-primary)]">
            Preferred Class Time
          </span>
          <input
            type="text"
            value={form.preferredTime}
            onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
            placeholder="e.g., 5:00 PM UK time"
            className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-hairline)] bg-white text-sm"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-[var(--ink-primary)]">
            Course Interested In
          </span>
          <select
            value={form.course}
            onChange={(e) => setForm({ ...form, course: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-hairline)] bg-white text-sm"
          >
            {COURSE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-[var(--ink-primary)]">Tutor Preference</span>
          <select
            value={form.tutorPreference}
            onChange={(e) => setForm({ ...form, tutorPreference: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-hairline)] bg-white text-sm"
          >
            <option value="No Preference">No Preference</option>
            <option value="Male Tutor">Male Tutor</option>
            <option value="Female Tutor">Female Tutor</option>
          </select>
        </label>
      </div>

      <label className="block space-y-1.5">
        <span className="text-sm font-semibold text-[var(--ink-primary)]">
          Additional Notes (Optional)
        </span>
        <textarea
          rows={3}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us about your current reading level or goals..."
          className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--border-hairline)] bg-white text-sm"
        />
      </label>

      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[var(--bg-emerald)] text-white font-semibold text-sm hover:bg-[#0d3b2f] disabled:opacity-60 transition-colors"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          <span>{loading ? "Submitting..." : "Book My Free Trial"}</span>
        </button>

        <a
          href={SITE.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-[var(--bg-lapis)] text-[var(--bg-lapis)] font-semibold text-sm hover:bg-[var(--bg-lapis)] hover:text-white transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Book via WhatsApp</span>
        </a>
      </div>

      <p className="text-xs text-[var(--ink-secondary)]">
        By submitting, you agree to be contacted by our academy team regarding your free trial.
      </p>
    </form>
  );
}
