import Link from "next/link";
import { Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

interface LogoProps {
  className?: string;
  compact?: boolean;
  href?: string;
}

export function Logo({ className, compact = false, href = "/" }: LogoProps) {
  return (
    <Link
      href={href}
      aria-label={`${siteConfig.name} ${siteConfig.suffix} — на главную`}
      className={cn("group inline-flex items-center gap-3", className)}
    >
      <span className="relative grid size-10 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-primary via-[#0066FF] to-accent shadow-glow-sm transition-shadow duration-500 group-hover:shadow-glow">
        <span className="absolute inset-0 bg-[linear-gradient(120deg,transparent_20%,rgba(255,255,255,0.35)_50%,transparent_80%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <Zap className="relative size-5 fill-white text-white" strokeWidth={2.5} />
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[1.05rem] font-extrabold tracking-[0.02em] text-white">
            PLAYZONE
            <span className="ml-1.5 align-super text-[0.55rem] font-bold tracking-wider text-accent">
              SPb
            </span>
          </span>
          <span className="mt-1 text-[0.55rem] font-medium uppercase tracking-[0.32em] text-muted">
            Gaming store
          </span>
        </span>
      )}
    </Link>
  );
}
