import { ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";
import type { TelemetrySnapshot } from "../hooks/useRealtimeStatus";

interface FooterProps {
  telemetry: TelemetrySnapshot;
}

export function Footer({ telemetry }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mx-auto w-full max-w-[1920px] bg-white px-6 pt-12 pb-32 sm:px-12 lg:px-[69px] lg:pt-16 lg:pb-36">
      <div className="flex flex-col justify-between gap-6 border-t border-[#e5e5e5] pt-12 sm:flex-row sm:items-center">
        <p className="font-inter text-[28px] font-normal tracking-[-0.02em] text-black sm:text-[42px] lg:text-[56px]">
          {PERSONAL_INFO.footerTagline}
        </p>
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          className="flex h-20 w-20 shrink-0 cursor-pointer items-center justify-center rounded-full border border-black bg-white text-black transition-all duration-300 hover:bg-black hover:text-white sm:h-28 sm:w-28 lg:h-[142px] lg:w-[142px]"
        >
          <ArrowUpRight className="h-9 w-9 sm:h-12 sm:w-12 lg:h-16 lg:w-16" strokeWidth={1.5} />
        </button>
      </div>

      {/* Giant Signature Wordmark matching Figma 49:78 */}
      <div className="mt-6 overflow-hidden">
        <p className="font-inter select-none text-[clamp(64px,16vw,290px)] font-medium leading-[0.88] tracking-[-0.045em] text-black">
          {PERSONAL_INFO.footerWordmark}
        </p>
      </div>

      {/* Social Links & Real-Time Backend Telemetry Indicator */}
      <div className="mt-10 flex flex-col justify-between gap-4 border-t border-[#e5e5e5] pt-6 text-sm text-[#616161] sm:flex-row sm:items-center">
        <div className="font-plex-mono flex flex-wrap items-center gap-5">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-black"
          >
            GitHub
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-black"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="transition hover:text-black"
          >
            Email
          </a>
        </div>

        <div className="font-plex-mono flex items-center gap-2 text-xs">
          <span
            className={`h-2 w-2 rounded-full ${
              telemetry.state === "connected"
                ? "bg-emerald-500"
                : telemetry.state === "connecting"
                ? "bg-amber-400"
                : "bg-zinc-400"
            }`}
          />
          <span>
            {telemetry.state === "connected"
              ? `Live Telemetry Connected${
                  telemetry.activeConnections !== null
                    ? ` · ${telemetry.activeConnections} active`
                    : ""
                }`
              : telemetry.state === "connecting"
              ? "Connecting Telemetry..."
              : "Static Edge Mode (API Offline)"}
          </span>
        </div>
      </div>
    </footer>
  );
}
