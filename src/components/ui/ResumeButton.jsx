"use client";

import { useState } from "react";
import Link from "next/link";
import { Download, FileText } from "lucide-react";
import { profile } from "@/data/profile";

export function ResumeButton({ hasResume = false, className = "" }) {
  const [showNotice, setShowNotice] = useState(false);

  if (hasResume) {
    return (
      <a
        href={profile.assets.resumePath}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#191B20] px-5 py-3 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-emerald-500/45 hover:text-emerald-400 ${className}`}
      >
        <Download className="h-4 w-4 text-emerald-400" />
        <span>Resume</span>
      </a>
    );
  }

  return (
    <div className="relative inline-flex flex-col items-start">
      <button
        type="button"
        onClick={() => setShowNotice((prev) => !prev)}
        className={`inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#191B20] px-5 py-3 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-emerald-500/45 hover:text-emerald-400 ${className}`}
      >
        <FileText className="h-4 w-4 text-emerald-400" />
        <span>Resume</span>
      </button>

      {showNotice && (
        <div
          role="status"
          className="mt-2 w-72 rounded-xl border border-white/10 bg-[#191B20] p-3 text-xs text-[#A1A1AA] shadow-xl sm:absolute sm:left-0 sm:top-full sm:z-20"
        >
          <p className="font-medium text-[#F5F5F5]">Resume PDF not uploaded yet</p>
          <p className="mt-1 leading-relaxed">
            Place your resume at{" "}
            <code className="rounded bg-black/40 px-1 py-0.5 font-mono text-[11px] text-emerald-400">
              public/resume.pdf
            </code>{" "}
            or{" "}
            <Link
              href="/contact"
              className="text-emerald-400 underline underline-offset-2 hover:text-emerald-300"
            >
              request it via Contact
            </Link>
            .
          </p>
        </div>
      )}
    </div>
  );
}
