import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SplitFlap } from "@/components/ui/split-flap";
import { DirectionalButton } from "@/components/ui/directional-button";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[85dvh] items-center justify-center overflow-hidden bg-[#101110] px-4 pt-24 pb-20">
      <div aria-hidden="true" className="studio-grid-bg pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-3xl text-center">
        <div className="flex justify-center">
          <SplitFlap value="404 ROUTE" />
        </div>

        <h1 className="mt-8 font-display text-[clamp(2.3rem,5vw,4.3rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[#F5F5EF]">
          THIS PAGE TOOK A{" "}
          <span className="text-[#C5F36B]">DIFFERENT ROUTE.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-[48ch] text-base leading-relaxed text-[#999D97]">
          The URL you followed does not exist or has moved. Return home or jump straight into our studio work.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link href="/">
            <DirectionalButton variant="primary">
              <ArrowLeft className="size-4" />
              <span>Return Home</span>
            </DirectionalButton>
          </Link>
          <Link href="/work">
            <DirectionalButton variant="outline">
              <span>Explore Work</span>
              <ArrowUpRight className="size-4" />
            </DirectionalButton>
          </Link>
        </div>
      </div>
    </div>
  );
}
