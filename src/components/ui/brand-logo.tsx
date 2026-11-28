import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  compact?: boolean;
}

export function BrandLogo({ className, compact = false }: BrandLogoProps) {
  return (
    <span className={cn("group/logo inline-flex items-center gap-2.5 select-none", className)}>
      <span className="relative grid size-8 place-items-center overflow-hidden rounded-lg border border-white/15 bg-[#171917] transition-transform duration-300 group-hover/logo:scale-105 group-hover/logo:border-[#C5F36B]/70">
        <svg
          aria-hidden="true"
          className="size-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/logo:rotate-90"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path d="M4 5L12 19L20 5" stroke="#C5F36B" strokeWidth="2.4" strokeLinecap="square" />
          <circle cx="12" cy="7" r="1.75" fill="#F5F5EF" />
        </svg>
      </span>
      {!compact && (
        <span className="font-display text-[17px] font-semibold tracking-[0.14em] text-[#F5F5EF] transition-colors duration-300 group-hover/logo:text-[#C5F36B]">
          VALENCE
        </span>
      )}
    </span>
  );
}
