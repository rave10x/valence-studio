"use client";

import { motion } from "motion/react";
import { useState } from "react";

const DEVICES = {
  phone: { cols: 1, height: 400, label: "Phone", radius: 34, width: 230 },
  tablet: { cols: 2, height: 400, label: "Tablet", radius: 24, width: 380 },
  desktop: { cols: 3, height: 360, label: "Desktop", radius: 16, width: 620 },
} as const;

type Device = keyof typeof DEVICES;

export default function DeviceSwitcher({
  images = [],
  heading = "Responsive, engineered at every breakpoint",
  eyebrow = "Device Switcher",
}: {
  images?: string[];
  heading?: string;
  eyebrow?: string;
}) {
  const [device, setDevice] = useState<Device>("desktop");
  const spec = DEVICES[device];
  const cards = device === "phone" ? 2 : device === "tablet" ? 4 : 6;

  return (
    <section className="border-t border-white/10 bg-[#121412] px-4 py-20 text-[#F5F5EF] sm:px-6 lg:px-10">
      <div className="mx-auto max-w-3xl text-center">
        <p className="font-mono text-xs tracking-[0.18em] text-[#C5F36B] uppercase">
          {eyebrow}
        </p>
        <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.06] font-bold tracking-[-0.03em]">
          {heading}
        </h2>
        <div
          className="mt-6 inline-flex rounded-full border border-white/15 bg-[#101110] p-1"
          role="tablist"
        >
          {(Object.keys(DEVICES) as Device[]).map((id) => (
            <button
              aria-selected={device === id}
              className={`relative cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                device === id ? "text-[#101110]" : "text-[#999D97] hover:text-[#F5F5EF]"
              }`}
              key={id}
              onClick={() => setDevice(id)}
              role="tab"
              type="button"
            >
              {device === id && (
                <motion.span
                  className="absolute inset-0 rounded-full bg-[#C5F36B]"
                  layoutId="valence-device-pill"
                  transition={{ damping: 30, stiffness: 400, type: "spring" }}
                />
              )}
              <span className="relative">{DEVICES[id].label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-10 flex h-[27rem] items-center justify-center">
        <motion.div
          animate={{ borderRadius: spec.radius, height: spec.height, width: spec.width }}
          className="max-w-full overflow-hidden border-[5px] border-white/15 bg-[#101110] text-[#F5F5EF] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.85)]"
          initial={false}
          transition={{ damping: 24, stiffness: 180, type: "spring" }}
        >
          <div className="flex items-center justify-between border-b border-white/10 bg-[#151715] px-4 py-2.5">
            <span className="font-display text-xs font-semibold tracking-[0.12em] text-[#C5F36B]">
              VALENCE
            </span>
            {device === "desktop" ? (
              <div className="flex gap-4 font-mono text-[11px] text-[#999D97]">
                <span>Services</span>
                <span>Work</span>
                <span>Process</span>
                <span className="text-[#F5F5EF]">Contact</span>
              </div>
            ) : (
              <span className="font-mono text-[10px] text-[#999D97] uppercase">
                {spec.label}
              </span>
            )}
          </div>
          <div className="p-4">
            <h3 className="font-display text-lg leading-tight font-semibold tracking-tight">
              Fluid grid architecture
            </h3>
            <p className="mt-1 text-xs text-[#999D97]">
              Zero overflow from 360px mobile to 1440px desktop.
            </p>
            <div
              className="mt-4 grid gap-3"
              style={{ gridTemplateColumns: `repeat(${spec.cols}, minmax(0, 1fr))` }}
            >
              {Array.from({ length: cards }, (_, index) => (
                <motion.div
                  className="aspect-[4/3] overflow-hidden rounded-lg border border-white/10 bg-[#171917]"
                  key={index}
                  layout
                  transition={{ damping: 26, stiffness: 220, type: "spring" }}
                >
                  {images[index % Math.max(images.length, 1)] ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      alt=""
                      className="size-full object-cover"
                      draggable={false}
                      loading="lazy"
                      src={images[index % images.length]}
                    />
                  ) : (
                    <div className="size-full bg-[#1a1d1a]" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
