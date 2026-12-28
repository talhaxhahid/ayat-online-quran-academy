import { NextResponse } from "next/server";
import { SITE } from "@/data/site";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { type, name, email, phone, country, course, tutorPreference, preferredTime, message } =
      body ?? {};

    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please enter your full name." },
        { status: 400 }
      );
    }

    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const summaryLines = [
      `Assalamu Alaikum! New ${type === "contact" ? "Contact Inquiry" : "Free Trial Request"}:`,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      phone ? `Phone/WhatsApp: ${String(phone).trim()}` : null,
      country ? `Country: ${String(country).trim()}` : null,
      course ? `Course: ${String(course).trim()}` : null,
      tutorPreference ? `Tutor Preference: ${String(tutorPreference).trim()}` : null,
      preferredTime ? `Preferred Time: ${String(preferredTime).trim()}` : null,
      message ? `Message: ${String(message).trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappUrl = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
      summaryLines
    )}`;

    return NextResponse.json({
      ok: true,
      whatsappUrl,
      receivedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }
}
