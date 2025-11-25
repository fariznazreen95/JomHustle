"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import ThemeToggle from "@/components/theme-toggle";

/* -------------------------------------------------
   Small helpers
--------------------------------------------------*/

type Mode = "light" | "dark";

function useReveal() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

type FeatureCardProps = {
  badge: string;
  title: string;
  summary: string;
  details: string;
  accent: "cyan" | "purple" | "green";
  mode: Mode;
};

function FeatureCard({
  badge,
  title,
  summary,
  details,
  accent,
  mode,
}: FeatureCardProps) {
  const [open, setOpen] = useState(false);

  const isDark = mode === "dark";

  const accentColor =
    accent === "cyan"
      ? isDark
        ? "text-[#22D3EE]"
        : "text-[#0EA5E9]"
      : accent === "purple"
      ? isDark
        ? "text-[#C4B5FD]"
        : "text-[#8B5CF6]"
      : // green
        isDark
        ? "text-[#4ADE80]"
        : "text-[#16A34A]";

  const cardBg = isDark ? "bg-[#020617]/80" : "bg-white/90";
  const cardBorder = isDark ? "border-[#1F2937]" : "border-[#E5E7EB]";
  const subtle = isDark ? "text-[#9CA3AF]" : "text-[#4B5563]";

  return (
    <div
      className={`group relative flex flex-col rounded-3xl border ${cardBorder} ${cardBg}
                  p-5 md:p-6 shadow-[0_18px_40px_rgba(15,23,42,0.20)]
                  overflow-hidden`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100
                   transition-opacity duration-500
                   bg-gradient-to-br from-[#22D3EE]/10 via-transparent to-[#A855F7]/15"
      />
      <div className="relative space-y-3">
        <p
          className={`text-[11px] font-semibold uppercase tracking-[0.22em] ${accentColor}`}
        >
          {badge}
        </p>
        <h3 className="text-sm md:text-base font-semibold">
          {title}
        </h3>
        <p className={`text-xs md:text-sm ${subtle}`}>{summary}</p>

        {/* Learn more toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium
                     text-[#22D3EE] hover:text-[#06B6D4] transition"
          aria-expanded={open}
        >
          {open ? "Close" : "Learn more"}
          <span className="text-[10px] translate-y-[1px]">
            {open ? "▲" : "▼"}
          </span>
        </button>

        <div
          className={`mt-2 overflow-hidden transition-all duration-400
                      ${open ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}`}
        >
          <p className={`text-[11px] leading-relaxed ${subtle}`}>{details}</p>
        </div>
      </div>
    </div>
  );
}

type ScrollSectionProps = {
  children: React.ReactNode;
  mode: Mode;
  className?: string;
};

function ScrollSection({ children, mode, className }: ScrollSectionProps) {
  const { ref, visible } = useReveal();
  const isDark = mode === "dark";

  const sectionBg = isDark ? "bg-[#020617]" : "bg-[#F9FAFB]";
  const divider = isDark ? "border-t border-[#020617]" : "border-t border-[#F3F4F6]";

  return (
    <section
      ref={ref}
      className={`${sectionBg} ${divider} min-h-[90vh] flex items-center justify-center px-4 py-16 md:py-24 ${className ?? ""}`}
    >
      <div
        className={`
          w-full max-w-6xl transition-all duration-700 ease-out
          ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
        `}
      >
        {children}
      </div>
    </section>
  );
}

/* -------------------------------------------------
   Main visual shell (shared light / dark)
--------------------------------------------------*/

function HomeShell({ mode }: { mode: Mode }) {
  const isDark = mode === "dark";

  const mainBg = isDark ? "bg-[#020617]" : "bg-[#F9FAFB]";
  const mainText = isDark ? "text-[#F9FAFB]" : "text-[#0F172A]";
  const glow =
    mode === "dark"
      ? "from-[#22D3EE]/18 via-[#0B1120]/60 to-[#A855F7]/20"
      : "from-[#22D3EE]/6 via-[#A855F7]/4 to-transparent";
  const navBorder = isDark ? "border-[#1E293B]" : "border-[#E5E7EB]";
  const navBg = isDark ? "bg-[#020617]/90" : "bg-white/85";
  const navText = isDark ? "text-[#9CA3AF]" : "text-[#4B5563]";
  const footerBorder = navBorder;
  const footerBg = navBg;

  return (
    <main
      className={`min-h-screen ${mainBg} ${mainText} flex flex-col relative overflow-hidden`}
    >
      {/* Ambient neon glow */}
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${glow} blur-3xl`}
      />

      {/* Top Nav */}
      <header
        className={`border-b ${navBorder} ${navBg} backdrop-blur-md relative z-20`}
      >
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span
              className="h-9 w-9 rounded-full 
              bg-gradient-to-tr from-[#22D3EE] via-[#38BDF8] to-[#A855F7]
              shadow-[0_0_16px_rgba(56,189,248,0.60)]"
            />
            <div className="flex flex-col leading-tight">
              <span className="font-semibold tracking-tight">
                Jom<span className="text-[#22D3EE]">Hustle</span>
              </span>
              <span className="text-[10px] font-medium tracking-[0.26em] uppercase text-[#A855F7]">
                Malaysia · Gig XP Network
              </span>
            </div>
          </div>

          {/* Nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm">
            {["Browse Gigs", "Become a Hustler", "How It Works"].map((item) => (
              <button
                key={item}
                className={`relative ${navText} hover:text-[#22D3EE] transition`}
              >
                {item}
              </button>
            ))}
          </nav>

          {/* Auth + Theme */}
          <div className="flex items-center gap-3">
            <button
              className={`text-sm ${navText} hover:text-[#22D3EE] transition`}
            >
              Log in
            </button>
            <button
              className={`text-sm rounded-full px-4 py-1.5 
                bg-[#22D3EE] hover:bg-[#06B6D4] ${
                  isDark ? "text-[#020617]" : "text-white"
                } font-medium transition
                shadow-[0_0_12px_rgba(34,211,238,0.6)]`}
            >
              Sign up
            </button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Scrollable sections */}
      <div className="flex-1 relative z-10">
        {/* HERO ---------------------------------------------------- */}
        <ScrollSection mode={mode} className="border-none">
          <div className="grid md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-10 items-center">
            {/* Left: main copy */}
            <div className="space-y-6">
              <p className="text-xs font-semibold text-[#A855F7] uppercase tracking-[0.25em]">
                LEVEL UP YOUR WORK · NOT JUST YOUR WALLET
              </p>

              <h1 className="text-3xl md:text-5xl font-semibold leading-tight">
                Turn your{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22D3EE] to-[#A855F7]">
                  skills
                </span>{" "}
                into XP,
                <br />
                and your hustle into{" "}
                <span className="underline decoration-[#22D3EE]/70">
                  real income.
                </span>
              </h1>

              <p
                className={`text-sm md:text-base max-w-xl ${
                  isDark ? "text-[#9CA3AF]" : "text-[#4B5563]"
                }`}
              >
                JomHustle is a Malaysia-first gig marketplace where every job
                grows your XP, unlocks tiers, and tells your story — with Rynna,
                an AI copilot that keeps chats, scope and timelines crystal
                clear.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3">
                <button
                  className={`rounded-full px-5 py-2 text-sm font-medium 
                    bg-[#22D3EE] hover:bg-[#06B6D4] ${
                      isDark ? "text-[#020617]" : "text-white"
                    } transition
                    shadow-[0_0_14px_rgba(34,211,238,0.7)]`}
                >
                  Find a Hustler
                </button>
                <button
                  className={`rounded-full px-5 py-2 text-sm font-medium 
                    border ${
                      isDark ? "border-[#1E293B] text-[#E5E7EB]" : "border-[#D1D5DB] text-[#4B5563]"
                    }
                    hover:border-[#A855F7] hover:text-[#A855F7] transition`}
                >
                  Start Hustling
                </button>
              </div>

              <p
                className={`text-xs mt-2 ${
                  isDark ? "text-[#6B7280]" : "text-[#6B7280]"
                }`}
              >
                Early beta · XP & tiers, Rynna AI copilot, and behavior shield
                rolling out in phases.
              </p>
            </div>

            {/* Right: Rynna snapshot card */}
            <div className="relative h-64 md:h-80">
              <div
                className={`absolute inset-0 rounded-3xl 
                  ${
                    isDark
                      ? "bg-[#020617]/85 border border-[#1F2937]"
                      : "bg-white/90 border border-[#E5E7EB]"
                  }
                  backdrop-blur-xl flex flex-col justify-between p-5
                  shadow-[0_18px_40px_rgba(15,23,42,0.7)]`}
              >
                <div>
                  <p className="text-xs font-medium text-[#A855F7] mb-1">
                    Live beta snapshot
                  </p>
                  <p className={`text-sm ${isDark ? "text-[#E5E7EB]" : "text-[#111827]"}`}>
                    Rynna is watching over current hustles…
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3 text-xs">
                  <div
                    className={`rounded-xl p-3 ${
                      isDark
                        ? "bg-[#020617] border border-[#1F2937]"
                        : "bg-[#F9FAFB] border border-[#E5E7EB]"
                    }`}
                  >
                    <p className={isDark ? "text-[#9CA3AF]" : "text-[#4B5563]"}>
                      Active gigs
                    </p>
                    <p className="text-lg font-semibold text-[#22D3EE]">128</p>
                  </div>
                  <div
                    className={`rounded-xl p-3 ${
                      isDark
                        ? "bg-[#020617] border border-[#1F2937]"
                        : "bg-[#F9FAFB] border border-[#E5E7EB]"
                    }`}
                  >
                    <p className={isDark ? "text-[#9CA3AF]" : "text-[#4B5563]"}>
                      Avg. rating
                    </p>
                    <p className="text-lg font-semibold text-[#22C55E]">4.9</p>
                  </div>
                  <div
                    className={`rounded-xl p-3 ${
                      isDark
                        ? "bg-[#020617] border border-[#1F2937]"
                        : "bg-[#F9FAFB] border border-[#E5E7EB]"
                    }`}
                  >
                    <p className={isDark ? "text-[#9CA3AF]" : "text-[#4B5563]"}>
                      XP earned
                    </p>
                    <p className="text-lg font-semibold text-[#A855F7]">86k</p>
                  </div>
                </div>

                <div className="text-[11px] text-[#6B7280]">
                  Rynna: “Behave, hustle clean, and level up. No drama, only
                  grind.”
                </div>
              </div>

              {/* Glow behind card */}
              <div
                className={`pointer-events-none absolute -inset-8 -z-10 
                  bg-gradient-to-br ${
                    isDark
                      ? "from-[#22D3EE]/35 via-[#0B1120]/80 to-[#A855F7]/35"
                      : "from-[#22D3EE]/25 via-[#38BDF8]/18 to-[#A855F7]/25"
                  } blur-3xl`}
              />
            </div>
          </div>
        </ScrollSection>

        {/* FEATURE STRIP ---------------------------------------------------- */}
        <ScrollSection mode={mode}>
          <div className="space-y-8">
            <div className="max-w-xl">
              <p className="text-xs font-semibold text-[#A855F7] uppercase tracking-[0.24em]">
                BUILT-IN SUPERPOWERS
              </p>
              <h2 className="mt-3 text-2xl md:text-3xl font-semibold">
                Everything you need to{" "}
                <span className="text-[#22D3EE]">work smarter</span>, not
                harder.
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-4 md:gap-6">
              <FeatureCard
                mode={mode}
                badge="XP & TIERS"
                title="Level up with every gig."
                summary="Earn XP, climb tiers, and let your profile speak louder than any CV."
                details="XP tracks completed gigs, on-time delivery and client feedback. Higher tiers unlock better visibility, badges and trust — so your next client knows they’re hiring someone proven."
                accent="cyan"
              />
              <FeatureCard
                mode={mode}
                badge="RYNNA AI COPILOT"
                title="An assistant that knows your hustle."
                summary="Ask Rynna to scope jobs, draft replies, or keep both sides on the same page."
                details="Rynna reads your gig, chats and milestones to suggest clearer scopes, detect red-flags, and keep reminders flowing — so fewer projects slip, and less energy is wasted on misunderstandings."
                accent="purple"
              />
              <FeatureCard
                mode={mode}
                badge="BEHAVIOR SHIELD"
                title="Cooldowns over chaos."
                summary="Warnings and cooldown bans make bad behavior expensive, not normal."
                details="From gentle nudges to temporary cooldowns, repeat abusers get slowed down. Good hustlers and respectful clients stay in the fast lane, backed by a transparent behavior history."
                accent="green"
              />
            </div>
          </div>
        </ScrollSection>

        {/* CLIENTS / HUSTLERS ------------------------------------------------ */}
        <ScrollSection mode={mode}>
          <div className="grid md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-10 items-start">
            {/* Left: dual columns */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Clients */}
              <div
                className={`rounded-3xl p-5 border ${
                  isDark ? "border-[#1E293B] bg-[#020617]/80" : "border-[#E5E7EB] bg-white"
                } shadow-[0_18px_35px_rgba(15,23,42,0.18)]`}
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#22D3EE]">
                  FOR CLIENTS
                </p>
                <h3 className="mt-2 text-sm md:text-base font-semibold">
                  Hire like a pro, even on your first gig.
                </h3>
                <ul
                  className={`mt-3 space-y-1.5 text-xs ${
                    isDark ? "text-[#9CA3AF]" : "text-[#4B5563]"
                  }`}
                >
                  <li>• Filter by XP, rating and completion streak.</li>
                  <li>• Rynna flags vague scopes before you post.</li>
                  <li>• Milestones, files and chat live in one thread.</li>
                </ul>
              </div>

              {/* Hustlers */}
              <div
                className={`rounded-3xl p-5 border ${
                  isDark ? "border-[#1E293B] bg-[#020617]/80" : "border-[#E5E7EB] bg-white"
                } shadow-[0_18px_35px_rgba(15,23,42,0.18)]`}
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A855F7]">
                  FOR HUSTLERS
                </p>
                <h3 className="mt-2 text-sm md:text-base font-semibold">
                  Turn side gigs into a real track record.
                </h3>
                <ul
                  className={`mt-3 space-y-1.5 text-xs ${
                    isDark ? "text-[#9CA3AF]" : "text-[#4B5563]"
                  }`}
                >
                  <li>• Stack XP and tiers with every finished job.</li>
                  <li>• Templates + Rynna = faster, clearer replies.</li>
                  <li>• A profile that shows more than “5 stars”.</li>
                </ul>
              </div>
            </div>

            {/* Right: simple 3-step flow */}
            <div
              className={`rounded-3xl p-6 border ${
                isDark ? "border-[#1E293B] bg-[#020617]/80" : "border-[#E5E7EB] bg-white"
              } shadow-[0_18px_35px_rgba(15,23,42,0.2)]`}
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#22D3EE]">
                SIMPLE 3-STEP FLOW
              </p>
              <h3 className="mt-2 text-sm md:text-base font-semibold">
                Post. Hustle. Level up.
              </h3>
              <ol
                className={`mt-4 space-y-3 text-xs ${
                  isDark ? "text-[#9CA3AF]" : "text-[#4B5563]"
                }`}
              >
                <li>
                  <span className="font-semibold text-[#22D3EE]">1 · Post or apply</span>{" "}
                  — Clients describe what they need. Hustlers create gigs or apply with
                  clear offers.
                </li>
                <li>
                  <span className="font-semibold text-[#A855F7]">2 · Deliver together</span>{" "}
                  — Built-in chat, files and milestones keep everything on record. Rynna
                  nudges both sides on deadlines.
                </li>
                <li>
                  <span className="font-semibold text-[#22C55E]">3 · Earn XP & repeat</span>{" "}
                  — Good behavior and completed work boost your XP and visibility, making
                  the next great match even easier.
                </li>
              </ol>
            </div>
          </div>
        </ScrollSection>

        {/* FUTURE / BETA STRIP ---------------------------------------------- */}
        <ScrollSection mode={mode}>
          <div className="grid md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-10 items-center">
            <div className="space-y-4">
              <p className="text-xs font-semibold text-[#A855F7] uppercase tracking-[0.25em]">
                LONG-TERM ECOSYSTEM
              </p>
              <h2 className="text-2xl md:text-3xl font-semibold">
                Built for Malaysian{" "}
                <span className="text-[#22D3EE]">creators, makers</span> and{" "}
                <span className="text-[#A855F7]">everyday hustlers</span>.
              </h2>
              <p
                className={`text-sm ${
                  isDark ? "text-[#9CA3AF]" : "text-[#4B5563]"
                } max-w-xl`}
              >
                JomHustle grows with you — from your first side gig to a full-time
                career, with future drops like loyalty quests, merch perks, and
                in-person collab events across Malaysia.
              </p>

              <div className="flex flex-wrap gap-2 text-[11px]">
                <span
                  className="rounded-full border border-[#22D3EE]/40 px-3 py-1 
                             text-[#22D3EE] bg-[#0F172A]/30"
                >
                  Local currency first (MYR)
                </span>
                <span
                  className="rounded-full border border-[#A855F7]/40 px-3 py-1 
                             text-[#C4B5FD] bg-[#020617]/40"
                >
                  XP trees & seasonal events
                </span>
                <span
                  className="rounded-full border border-[#22C55E]/40 px-3 py-1 
                             text-[#4ADE80] bg-[#052E16]/40"
                >
                  Behavior-driven protections
                </span>
              </div>
            </div>

            <div
              className={`rounded-3xl p-6 border ${
                isDark ? "border-[#1E293B] bg-[#020617]/80" : "border-[#E5E7EB] bg-white"
              } shadow-[0_18px_35px_rgba(15,23,42,0.20)] space-y-4`}
            >
              <p className="text-sm font-semibold">
                Early beta,{" "}
                <span className="text-[#22D3EE]">founder circle</span> only.
              </p>
              <p
                className={`text-xs ${
                  isDark ? "text-[#9CA3AF]" : "text-[#4B5563]"
                }`}
              >
                We’re onboarding the first wave of hustlers and clients to shape the
                XP economy, behavior rules and Rynna’s brain together.
              </p>
              <button
                className={`w-full rounded-full px-5 py-2 text-sm font-medium 
                  bg-gradient-to-r from-[#22D3EE] via-[#38BDF8] to-[#A855F7]
                  ${isDark ? "text-[#020617]" : "text-white"}
                  shadow-[0_0_22px_rgba(59,130,246,0.65)] hover:brightness-110 transition`}
              >
                Join the early beta waitlist
              </button>
              <p className="text-[11px] text-[#6B7280]">
                No spam. Rynna pings you when it’s your turn to jump in.
              </p>
            </div>
          </div>
        </ScrollSection>
      </div>

      {/* Footer */}
      <footer
        className={`border-t ${footerBorder} ${footerBg} backdrop-blur-md relative z-20`}
      >
        <div className="mx-auto max-w-6xl px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-xs text-[#6B7280]">
            © {new Date().getFullYear()} JomHustle. Built on Rayn Universal Stack v1.
          </p>
          <p className="text-[11px] text-[#6B7280]">
            Neon hybrid palette · {isDark ? "Dark mode edition" : "DevMonarch identity, marketplace ready."}
          </p>
        </div>
      </footer>
    </main>
  );
}

/* -------------------------------------------------
   Root page: theme-aware
--------------------------------------------------*/

export default function HomePage() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // make sure we only read theme on client
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const mode: Mode = theme === "dark" ? "dark" : "light";

  return <HomeShell mode={mode} />;
}
