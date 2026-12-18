import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/validation";
import { siteConfig } from "@/config/site";

const windowMs = 15 * 60 * 1000;
const maxRequests = 5;
const hits = new Map<string, { count: number; resetAt: number }>();

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";
    const now = Date.now();
    const current = hits.get(ip);

    if (current && current.resetAt > now && current.count >= maxRequests) {
      return NextResponse.json(
        { error: "Too many submissions. Please try again later." },
        { status: 429 },
      );
    }

    if (!current || current.resetAt <= now) {
      hits.set(ip, { count: 1, resetAt: now + windowMs });
    } else {
      current.count += 1;
    }

    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please check the information and try again." },
        { status: 400 },
      );
    }

    const { name, phone, category, description, website } = parsed.data;
    if (website) {
      return NextResponse.json({ error: "Submission not accepted." }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const contactEmail = process.env.CONTACT_EMAIL || siteConfig.email;
    const fromEmail = process.env.FROM_EMAIL;

    if (!apiKey || !contactEmail || !fromEmail) {
      return NextResponse.json(
        { error: "Email delivery is not configured." },
        { status: 503 },
      );
    }

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: contactEmail,
      subject: "New Website Enquiry — Money Plus Associates",
      text: [
        "New customer enquiry",
        "",
        `Name: ${name}`,
        `Phone Number: ${phone}`,
        `Loan Requirement: ${category || "Not specified"}`,
        "",
        "Description:",
        description || "Not provided",
        "",
        `Received At: ${new Date().toISOString()}`,
      ].join("\n"),
    });

    if (error) {
      return NextResponse.json(
        { error: "Email delivery could not be completed." },
        { status: 502 },
      );
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Invalid or unprocessable submission." },
      { status: 400 },
    );
  }
}
