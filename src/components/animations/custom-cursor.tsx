"use client";

import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches || reduceMotion.matches) {
      return;
    }

    setEnabled(true);

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      }

      const target = (e.target as HTMLElement | null)?.closest("[data-cursor]");
      const nextLabel = target?.getAttribute("data-cursor") ?? null;
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[90] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200"
      >
        <span
          className={`block rounded-full bg-[#C5F36B] transition-all duration-150 ${
            label ? "size-1.5 opacity-0" : pressed ? "size-2.5" : "size-2"
          }`}
        />
      </div>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[89] -translate-x-1/2 -translate-y-1/2"
      >
        <div
          className={`flex items-center justify-center rounded-full border transition-all duration-200 ${
            label
              ? "h-9 px-3.5 border-[#C5F36B] bg-[#C5F36B] text-[#101110] shadow-[0_8px_24px_rgba(197,243,107,0.22)]"
              : pressed
              ? "size-7 border-[#C5F36B]/80 bg-[#C5F36B]/10"
              : "size-9 border-[#F5F5EF]/25 bg-transparent"
          }`}
        >
          {label && (
            <span className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase whitespace-nowrap">
              {label}
            </span>
          )}
        </div>
      </div>
    </>
  );
}
