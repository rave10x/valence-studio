"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Check, Cpu, Gauge, Layers, ShieldCheck, ShoppingBag } from "lucide-react";
import type { ServiceDetailData } from "@/data/services-detail";

export function ServiceInteractiveDemo({ mode }: { mode: ServiceDetailData["demoMode"] }) {
  const [cols, setCols] = useState<2 | 3 | 4>(3);
  const [cached, setCached] = useState(true);
  const [qty, setQty] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState("Obsidian");
  const [nodeActive, setNodeActive] = useState(1);
  const [curve, setCurve] = useState<"snappy" | "editorial">("editorial");
  const [optimized, setOptimized] = useState(true);
  const [slaMode, setSlaMode] = useState<"healthy" | "deploying">("healthy");

  return (
    <div className="rounded-3xl border border-white/12 bg-[#141614] p-6 sm:p-8">
      {mode === "grid-tokens" && (
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#C5F36B]">
              Interactive Grid Playground
            </span>
            <div className="flex gap-2">
              {([2, 3, 4] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCols(c)}
                  className={`cursor-pointer rounded-full px-3 py-1 font-mono text-xs transition-colors ${
                    cols === c
                      ? "bg-[#C5F36B] text-[#101110] font-semibold"
                      : "border border-white/12 bg-[#101110] text-[#999D97]"
                  }`}
                >
                  {c} Cols
                </button>
              ))}
            </div>
          </div>
          <div
            className="mt-6 grid gap-3"
            style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: cols * 2 }, (_, i) => (
              <motion.div
                layout
                key={i}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
                className={`h-20 rounded-xl border p-3 ${
                  i === 0
                    ? "border-[#C5F36B]/50 bg-[#C5F36B]/10"
                    : "border-white/10 bg-[#101110]"
                }`}
              >
                <span className="font-mono text-[10px] text-[#999D97]">
                  CELL 0{i + 1}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {mode === "ssr-pipeline" && (
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
            <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#C5F36B]">
              <Cpu className="size-4" />
              App Router Delivery Simulator
            </span>
            <button
              type="button"
              onClick={() => setCached((v) => !v)}
              className="cursor-pointer rounded-full border border-white/15 bg-[#101110] px-4 py-1.5 font-mono text-xs text-[#F5F5EF] hover:border-[#C5F36B]"
            >
              Mode: {cached ? "Edge SSR + Cache" : "Cold Client Fetch"}
            </button>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              { label: "TTFB", val: cached ? "38ms" : "410ms" },
              { label: "Hydration", val: cached ? "14ms" : "195ms" },
              { label: "LCP", val: cached ? "0.8s" : "2.9s" },
            ].map((m) => (
              <div key={m.label} className="rounded-2xl border border-white/10 bg-[#101110] p-4">
                <p className="font-mono text-[11px] text-[#999D97]">{m.label}</p>
                <p
                  className={`mt-2 font-display text-3xl font-bold ${
                    cached ? "text-[#C5F36B]" : "text-[#F5F5EF]/70"
                  }`}
                >
                  {m.val}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {mode === "commerce-bag" && (
        <div>
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#C5F36B]">
              <ShoppingBag className="size-4" />
              Live Merchandising Configurator
            </span>
            <span className="font-mono text-xs text-[#999D97]">Zero-Reload State</span>
          </div>
          <div className="mt-6 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div className="space-y-3">
              <p className="font-display text-xl font-bold text-[#F5F5EF]">
                Stoneware Vessel ({selectedVariant})
              </p>
              <div className="flex gap-2">
                {["Obsidian", "Travertine", "Moss"].map((variant) => (
                  <button
                    key={variant}
                    type="button"
                    onClick={() => setSelectedVariant(variant)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-xs ${
                      selectedVariant === variant
                        ? "bg-[#C5F36B] font-semibold text-[#101110]"
                        : "border border-white/15 bg-[#101110] text-[#999D97]"
                    }`}
                  >
                    {variant}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="inline-flex items-center rounded-full border border-white/15 bg-[#101110] p-1">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="size-8 cursor-pointer rounded-full text-sm text-[#F5F5EF] hover:bg-white/10"
                >
                  -
                </button>
                <span className="w-8 text-center font-mono text-sm text-[#F5F5EF]">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="size-8 cursor-pointer rounded-full text-sm text-[#F5F5EF] hover:bg-white/10"
                >
                  +
                </button>
              </div>
              <span className="font-display text-2xl font-bold text-[#C5F36B]">
                ${qty * 84}
              </span>
            </div>
          </div>
        </div>
      )}

      {mode === "telemetry-nodes" && (
        <div>
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#C5F36B]">
              <Layers className="size-4" />
              Application Layer Inspector
            </span>
            <span className="font-mono text-xs text-[#999D97]">Click node</span>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              { id: 0, name: "Edge Middleware", status: "Active · JWT Verified" },
              { id: 1, name: "Typed Server Actions", status: "Active · Zod Validated" },
              { id: 2, name: "Optimistic Client UI", status: "Active · 60 FPS Sync" },
            ].map((node) => (
              <button
                key={node.id}
                type="button"
                onClick={() => setNodeActive(node.id)}
                className={`cursor-pointer rounded-2xl border p-4 text-left transition-colors ${
                  nodeActive === node.id
                    ? "border-[#C5F36B] bg-[#C5F36B]/10"
                    : "border-white/10 bg-[#101110]"
                }`}
              >
                <p className="font-display text-base font-semibold text-[#F5F5EF]">
                  {node.name}
                </p>
                <p className="mt-1 font-mono text-[11px] text-[#C5F36B]">{node.status}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {mode === "motion-curve" && (
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#C5F36B]">
              Interactive Motion Feel Comparison
            </span>
            <div className="flex gap-2">
              {(["editorial", "snappy"] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCurve(c)}
                  className={`cursor-pointer rounded-full px-3.5 py-1 font-mono text-xs uppercase ${
                    curve === c
                      ? "bg-[#C5F36B] font-semibold text-[#101110]"
                      : "border border-white/15 bg-[#101110] text-[#999D97]"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-6 rounded-2xl border border-white/10 bg-[#101110] p-4">
            <motion.div
              key={curve}
              initial={{ x: 0 }}
              animate={{ x: 220 }}
              transition={
                curve === "editorial"
                  ? { duration: 0.9, ease: [0.22, 1, 0.36, 1] }
                  : { type: "spring", stiffness: 360, damping: 22 }
              }
              className="grid size-12 place-items-center rounded-xl bg-[#C5F36B] font-mono text-xs font-bold text-[#101110]"
            >
              UI
            </motion.div>
          </div>
        </div>
      )}

      {mode === "vitals-audit" && (
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
            <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#C5F36B]">
              <Gauge className="size-4" />
              Core Web Vitals Benchmark Toggle
            </span>
            <button
              type="button"
              onClick={() => setOptimized((v) => !v)}
              className="cursor-pointer rounded-full bg-[#C5F36B] px-4 py-1.5 font-mono text-xs font-semibold text-[#101110]"
            >
              {optimized ? "Optimized Build" : "Unoptimized Legacy"}
            </button>
          </div>
          <div className="mt-6 space-y-3">
            {[
              { name: "Performance", val: optimized ? 99 : 54 },
              { name: "SEO Technical", val: optimized ? 100 : 72 },
              { name: "Accessibility", val: optimized ? 98 : 68 },
            ].map((row) => (
              <div key={row.name} className="space-y-1.5">
                <div className="flex justify-between font-mono text-xs">
                  <span className="text-[#F5F5EF]">{row.name}</span>
                  <span className={optimized ? "text-[#C5F36B]" : "text-[#999D97]"}>
                    {row.val}/100
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    animate={{ width: `${row.val}%` }}
                    className={`h-full rounded-full ${
                      optimized ? "bg-[#C5F36B]" : "bg-white/30"
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {mode === "uptime-sla" && (
        <div>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
            <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#C5F36B]">
              <ShieldCheck className="size-4" />
              Maintenance Telemetry Preview
            </span>
            <button
              type="button"
              onClick={() =>
                setSlaMode((m) => (m === "healthy" ? "deploying" : "healthy"))
              }
              className="cursor-pointer rounded-full border border-white/15 bg-[#101110] px-4 py-1.5 font-mono text-xs text-[#F5F5EF]"
            >
              Simulate: {slaMode === "healthy" ? "Run Update Check" : "Complete Release"}
            </button>
          </div>
          <div className="mt-6 flex items-center justify-between rounded-2xl border border-white/10 bg-[#101110] p-5">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-[#C5F36B]/15 text-[#C5F36B]">
                <Check className="size-5" />
              </span>
              <div>
                <p className="font-display text-lg font-semibold text-[#F5F5EF]">
                  {slaMode === "healthy"
                    ? "All production checks passing"
                    : "Automated dependency & Playwright verification"}
                </p>
                <p className="font-mono text-xs text-[#999D97]">
                  Zero-downtime rollback ready
                </p>
              </div>
            </div>
            <span className="font-mono text-xs text-[#C5F36B]">99.9% SLA</span>
          </div>
        </div>
      )}
    </div>
  );
}
