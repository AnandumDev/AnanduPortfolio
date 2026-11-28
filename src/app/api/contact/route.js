import { NextResponse } from "next/server";
import { profile } from "@/data/profile";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitize(value) {
  return String(value || "").trim();
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  // Basic honeypot check against automated spam submissions
  if (body?.website) {
    return NextResponse.json(
      { ok: false, message: "Request rejected." },
      { status: 400 }
    );
  }

  const name = sanitize(body?.name);
  const email = sanitize(body?.email);
  const projectType = sanitize(body?.projectType);
  const budget = sanitize(body?.budget) || "Not specified";
  const description = sanitize(body?.description);

  const errors = {};
  if (name.length < 2 || name.length > 100) {
    errors.name = "Please enter your name (2–100 characters).";
  }
  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    errors.email = "Please enter a valid email address.";
  }
  if (!projectType || projectType.length > 120) {
    errors.projectType = "Please select a project type.";
  }
  if (description.length < 20 || description.length > 3000) {
    errors.description =
      "Please share at least 20 characters describing your project.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please fix the highlighted fields and try again.",
        errors,
      },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || profile.contact.email;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  // Never fake a submission when no email transport secret is configured
  if (!resendApiKey) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        message:
          "Email delivery is not configured on the server yet (missing RESEND_API_KEY). Please reach out directly via Email or WhatsApp.",
      },
      { status: 503 }
    );
  }

  try {
    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `New Portfolio Enquiry: ${projectType} — ${name}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Project Type: ${projectType}`,
          `Budget Range: ${budget}`,
          "",
          "Project Description:",
          description,
        ].join("\n"),
      }),
    });

    if (!emailResponse.ok) {
      const errorPayload = await emailResponse.text();
      console.error("Resend API error:", emailResponse.status, errorPayload);
      return NextResponse.json(
        {
          ok: false,
          message:
            "Unable to deliver your message right now. Please try Email or WhatsApp directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          "Thank you! Your project enquiry has been sent successfully. I'll get back to you soon.",
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("Contact API unexpected error:", err);
    return NextResponse.json(
      {
        ok: false,
        message:
          "A network error occurred while sending your message. Please reach out via Email or WhatsApp.",
      },
      { status: 500 }
    );
  }
}
