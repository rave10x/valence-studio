"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PageTransition } from "@/components/ui/page-transition";

gsap.registerPlugin(ScrollTrigger);

export default function Template({ children }: { children: ReactNode }) {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  return <PageTransition offset={10}>{children}</PageTransition>;
}
