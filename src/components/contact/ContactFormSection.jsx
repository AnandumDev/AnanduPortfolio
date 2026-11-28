"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Mail,
  MessageCircle,
} from "lucide-react";
import { profile } from "@/data/profile";
import { services } from "@/data/services";
import { buildWhatsAppUrl } from "@/lib/utils";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";

const projectTypeOptions = [
  ...services.map((s) => s.title),
  "Other / Custom Requirement",
];

const budgetOptions = [
  "Prefer to discuss",
  "Under $500",
  "$500 – $1,500",
  "$1,500 – $3,500",
  "$3,500+",
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactFormSection() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") || "";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: projectTypeOptions.includes(initialService)
      ? initialService
      : "",
    budget: "",
    description: "",
    website: "", // honeypot
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({
    type: "idle", // idle | success | error
    message: "",
    whatsappHref: "",
  });

  const whatsappUrl = buildWhatsAppUrl(
    profile.contact.whatsappNumber,
    profile.contact.whatsappMessage
  );

  function validateForm(values) {
    const nextErrors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(values.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!values.projectType) {
      nextErrors.projectType = "Please choose a project type.";
    }
    if (values.description.trim().length < 20) {
      nextErrors.description =
        "Please describe your project (at least 20 characters).";
    }
    return nextErrors;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (formData.website) {
      return;
    }

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: "error",
        message: "Please review the highlighted fields before submitting.",
        whatsappHref: "",
      });
      return;
    }

    setErrors({});

    const formattedMessage = [
      "Hi Anandu, I'd like to discuss a new project.",
      "",
      `Name: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      `Project Type: ${formData.projectType}`,
      `Budget Range: ${formData.budget || "Prefer to discuss"}`,
      "",
      "Project Description:",
      formData.description.trim(),
    ].join("\n");

    const enquiryWhatsappUrl = buildWhatsAppUrl(
      profile.contact.whatsappNumber,
      formattedMessage
    );

    if (!enquiryWhatsappUrl) {
      setStatus({
        type: "error",
        message:
          "WhatsApp contact is unavailable right now. Please reach out via Email.",
        whatsappHref: "",
      });
      return;
    }

    window.open(enquiryWhatsappUrl, "_blank", "noopener,noreferrer");

    setStatus({
      type: "success",
      message:
        "Your enquiry is ready in WhatsApp. If the chat window didn't open automatically, use the button below.",
      whatsappHref: enquiryWhatsappUrl,
    });
    setFormData({
      name: "",
      email: "",
      projectType: "",
      budget: "",
      description: "",
      website: "",
    });
  }

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Contact Form */}
          <FadeIn className="lg:col-span-7">
            <div className="card-surface rounded-2xl p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-[#F5F5F5] sm:text-2xl">
                Project Enquiry Form
              </h2>
              <p className="mt-2 text-sm text-[#A1A1AA]">
                Share your project details below — enquiries are sent directly
                to my WhatsApp ({profile.contact.whatsappDisplay}).
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                {/* Honeypot field hidden from human users */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website}
                    onChange={handleChange}
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-medium uppercase tracking-wider text-[#D4D4D8]"
                    >
                      Your Name <span className="text-emerald-400">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      aria-invalid={Boolean(errors.name)}
                      className="mt-2 w-full rounded-xl border border-white/10 bg-[#101114] px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#71717A] transition-colors focus:border-emerald-500 focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-medium uppercase tracking-wider text-[#D4D4D8]"
                    >
                      Email Address <span className="text-emerald-400">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className="mt-2 w-full rounded-xl border border-white/10 bg-[#101114] px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#71717A] transition-colors focus:border-emerald-500 focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="projectType"
                      className="block text-xs font-medium uppercase tracking-wider text-[#D4D4D8]"
                    >
                      Project Type <span className="text-emerald-400">*</span>
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      required
                      value={formData.projectType}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.projectType)}
                      className="mt-2 w-full rounded-xl border border-white/10 bg-[#101114] px-4 py-3 text-sm text-[#F5F5F5] transition-colors focus:border-emerald-500 focus:outline-none"
                    >
                      <option value="">Select a project type</option>
                      {projectTypeOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.projectType && (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {errors.projectType}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="budget"
                      className="block text-xs font-medium uppercase tracking-wider text-[#D4D4D8]"
                    >
                      Budget Range <span className="text-[#71717A]">(Optional)</span>
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="mt-2 w-full rounded-xl border border-white/10 bg-[#101114] px-4 py-3 text-sm text-[#F5F5F5] transition-colors focus:border-emerald-500 focus:outline-none"
                    >
                      <option value="">Select budget range</option>
                      {budgetOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="description"
                    className="block text-xs font-medium uppercase tracking-wider text-[#D4D4D8]"
                  >
                    Project Description <span className="text-emerald-400">*</span>
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows={5}
                    required
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Tell me about your product, core features, target users, and ideal timeline..."
                    aria-invalid={Boolean(errors.description)}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#101114] px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#71717A] transition-colors focus:border-emerald-500 focus:outline-none"
                  />
                  {errors.description && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {errors.description}
                    </p>
                  )}
                </div>

                {status.type === "success" && (
                  <div
                    role="status"
                    className="space-y-3 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-sm text-emerald-300"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                      <p>{status.message}</p>
                    </div>
                    {status.whatsappHref && (
                      <a
                        href={status.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-semibold text-[#101114] transition-colors hover:bg-emerald-400"
                      >
                        <span>Open WhatsApp Chat</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                )}

                {status.type === "error" && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-xl border border-rose-500/35 bg-rose-500/10 p-4 text-sm text-rose-300"
                  >
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                    <p>{status.message}</p>
                  </div>
                )}

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-[#101114] transition-all hover:bg-emerald-400 sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send Enquiry on WhatsApp</span>
                </button>
              </form>
            </div>
          </FadeIn>

          {/* Direct Contact & Availability Sidebar */}
          <FadeIn delay={0.08} className="space-y-6 lg:col-span-5">
            <div className="card-surface rounded-2xl p-6 sm:p-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                {profile.availability.isAvailable
                  ? profile.availability.label
                  : "Currently Booked"}
              </div>

              <h2 className="mt-4 text-lg font-semibold text-[#F5F5F5]">
                Direct Contact Channels
              </h2>
              <p className="mt-1.5 text-sm text-[#A1A1AA]">
                {profile.availability.responseTime}
              </p>

              <div className="mt-6 space-y-3.5">
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="flex items-center gap-3.5 rounded-xl border border-white/[0.08] bg-[#101114] p-4 transition-colors hover:border-emerald-500/40"
                >
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wider text-[#71717A]">
                      Email
                    </p>
                    <p className="truncate text-sm font-medium text-[#F5F5F5]">
                      {profile.contact.email}
                    </p>
                  </div>
                </a>

                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 rounded-xl border border-white/[0.08] bg-[#101114] p-4 transition-colors hover:border-emerald-500/40"
                  >
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400">
                      <MessageCircle className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium uppercase tracking-wider text-[#71717A]">
                        WhatsApp
                      </p>
                      <p className="truncate text-sm font-medium text-[#F5F5F5]">
                        {profile.contact.whatsappDisplay}
                      </p>
                    </div>
                  </a>
                )}
              </div>
            </div>

            <div className="card-surface rounded-2xl p-6 sm:p-7">
              <h2 className="text-base font-semibold text-[#F5F5F5]">
                Developer Profiles
              </h2>
              <p className="mt-1.5 text-sm text-[#A1A1AA]">
                Review code repositories or connect professionally.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <a
                  href={profile.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#101114] px-4 py-3 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-emerald-500/40 hover:text-emerald-400"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#101114] px-4 py-3 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-emerald-500/40 hover:text-emerald-400"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
