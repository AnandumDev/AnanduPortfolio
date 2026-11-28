import Image from "next/image";
import { Camera, Sparkles } from "lucide-react";
import { profile } from "@/data/profile";

/**
 * Displays the user's real photograph seamlessly blended into the dark
 * background without a separating card border, or an editorial monogram slot
 * when public/images/profile/anandu.jpg is not yet present.
 */
export function ProfilePhoto({
  hasProfilePhoto = false,
  variant = "hero",
  className = "",
}) {
  const isHero = variant === "hero";

  if (hasProfilePhoto) {
    return (
      <div
        className={`relative mx-auto overflow-hidden ${
          isHero
            ? "aspect-[4/4.4] w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[360px]"
            : "aspect-[4/4.2] w-full max-w-[280px] sm:max-w-[310px]"
        } ${className}`}
      >
        {/* Soft emerald ambient glow behind portrait */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-6 rounded-full bg-emerald-500/10 blur-3xl"
        />

        {/* Portrait masked softly at outer edges so it blends into #101114 */}
        <div className="relative h-full w-full [mask-image:radial-gradient(ellipse_78%_84%_at_50%_46%,black_52%,transparent_100%)]">
          <Image
            src={profile.assets.profileImage}
            alt={profile.assets.profileImageAlt}
            fill
            priority={isHero}
            sizes={isHero ? "(max-width: 768px) 340px, 360px" : "(max-width: 768px) 280px, 310px"}
            className="object-cover object-top"
          />
        </div>

        {/* Seamless #101114 edge fades on all four sides */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#101114] via-[#101114]/65 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#101114]/80 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-[#101114] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-[#101114] to-transparent"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-[#191B20] shadow-2xl ${
        isHero
          ? "aspect-[4/4.6] w-full max-w-[430px]"
          : "aspect-square w-full max-w-[380px]"
      } ${className}`}
    >
      <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-b from-[#1A1D24] via-[#14161B] to-[#101114] p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-emerald-500/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -left-12 h-56 w-56 rounded-full bg-emerald-500/10 blur-3xl"
        />

        <div className="relative z-10 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
            <Sparkles className="h-3.5 w-3.5" />
            {profile.title}
          </span>
          <span className="font-mono text-xs text-[#71717A]">PORTRAIT</span>
        </div>

        <div className="relative z-10 my-auto flex flex-col items-center py-6 text-center">
          <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-emerald-500/30 bg-[#101114]/90 shadow-[0_0_50px_-10px_rgba(34,197,94,0.35)] sm:h-32 sm:w-32">
            <span className="text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl">
              A<span className="text-emerald-400">.</span>
            </span>
          </div>
          <p className="mt-5 text-sm font-medium text-[#F5F5F5]">
            {profile.fullName}
          </p>
          <p className="mt-1 text-xs text-[#A1A1AA]">
            {profile.currentCompany} · {profile.experienceBadge}
          </p>
        </div>

        <div className="relative z-10 rounded-xl border border-dashed border-white/15 bg-[#101114]/75 p-3.5 backdrop-blur-sm">
          <div className="flex items-start gap-2.5">
            <Camera className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            <div className="text-left">
              <p className="text-xs font-medium text-[#F5F5F5]">
                Profile Photo Slot Ready
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-[#A1A1AA]">
                public/images/profile/anandu.jpg
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
