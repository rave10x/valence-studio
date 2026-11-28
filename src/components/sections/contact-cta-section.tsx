"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Check, Copy, Loader2, Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { SERVICES } from "@/data/services";
import { ClickSpark } from "@/components/ui/click-spark";
import { DirectionalButton } from "@/components/ui/directional-button";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const contactFormSchema = z.object({
  name: z.string().min(2, "Please enter your name (at least 2 characters)."),
  email: z.string().email("Please enter a valid email address."),
  company: z.string().optional(),
  service: z.string().min(1, "Please choose a service focus."),
  budget: z.string().min(1, "Please choose an engagement tier."),
  message: z
    .string()
    .min(12, "Please describe your project goals (at least 12 characters)."),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export function ContactCtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const [copied, setCopied] = useState(false);
  const [pointer, setPointer] = useState({ x: 50, y: 50 });
  const [submitState, setSubmitState] = useState<
    | { status: "idle" }
    | { status: "submitting" }
    | { status: "success"; referenceId: string }
    | { status: "error"; message: string }
  >({ status: "idle" });

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      service: "Website Design",
      budget: "GROWTH (Fixed Project)",
      message: "",
    },
  });

  useEffect(() => {
    const onSelectService = (e: Event) => {
      const detail = (e as CustomEvent<{ service?: string; note?: string }>).detail;
      if (detail?.service) {
        setValue("service", detail.service, { shouldValidate: true });
      }
      if (detail?.note) {
        setValue("message", detail.note, { shouldValidate: true });
      }
      nameInputRef.current?.focus();
    };

    const onSelectTier = (e: Event) => {
      const detail = (e as CustomEvent<{ budget?: string }>).detail;
      if (detail?.budget) {
        setValue("budget", detail.budget, { shouldValidate: true });
      }
      nameInputRef.current?.focus();
    };

    window.addEventListener("valence:select-service", onSelectService);
    window.addEventListener("valence:select-tier", onSelectTier);
    return () => {
      window.removeEventListener("valence:select-service", onSelectService);
      window.removeEventListener("valence:select-tier", onSelectTier);
    };
  }, [setValue]);

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      gsap.fromTo(
        ".cta-reveal",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );

      gsap.to(".cta-bg-marquee", {
        xPercent: -25,
        duration: 18,
        repeat: -1,
        ease: "none",
      });
    },
    { scope: sectionRef }
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitState({ status: "submitting" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setSubmitState({
          status: "error",
          message: json.message ?? "Could not validate submission.",
        });
        return;
      }
      setSubmitState({
        status: "success",
        referenceId: json.referenceId,
      });
      reset();
    } catch {
      setSubmitState({
        status: "error",
        message: "Network issue while submitting. Please try again.",
      });
    }
  };

  const nameRegister = register("name");

  return (
    <section
      id="contact"
      ref={sectionRef}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setPointer({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
        });
      }}
      className="relative overflow-hidden border-t border-white/10 bg-[#121412] py-24 lg:py-32"
    >
      {/* Subtle interactive spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle 420px at ${pointer.x}% ${pointer.y}%, rgba(197, 243, 107, 0.08), transparent 70%)`,
        }}
      />

      {/* Animated subtle background typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-8 overflow-hidden opacity-[0.035] select-none"
      >
        <div className="cta-bg-marquee flex whitespace-nowrap font-display text-[9rem] font-bold tracking-tighter text-[#F5F5EF] sm:text-[13rem]">
          <span className="pr-16">VALENCE DIGITAL STUDIO</span>
          <span className="pr-16">VALENCE DIGITAL STUDIO</span>
        </div>
      </div>

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-16">
          <div className="cta-reveal">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C5F36B]">
              [07] Initiate a Build
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.5rem,5.2vw,4.75rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[#F5F5EF]">
              HAVE AN IDEA?
              <br />
              <span className="text-[#C5F36B]">LET&apos;S MAKE IT REAL.</span>
            </h2>
            <p className="mt-6 max-w-[50ch] text-base leading-relaxed text-[#999D97] sm:text-lg">
              Share your timeline, goals, or existing URL. You will hear directly from our lead designer and engineer within one business day.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ClickSpark>
                <DirectionalButton
                  variant="primary"
                  onClick={() => nameInputRef.current?.focus()}
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="size-4" />
                </DirectionalButton>
              </ClickSpark>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-full border border-white/15 bg-[#171917] px-5 text-sm font-medium text-[#F5F5EF] transition-all duration-200 hover:border-[#C5F36B] hover:text-[#C5F36B] active:scale-[0.97]"
              >
                {copied ? (
                  <>
                    <Check className="size-4 text-[#C5F36B]" />
                    <span className="text-[#C5F36B]">Copied {SITE_CONFIG.email}</span>
                  </>
                ) : (
                  <>
                    <Copy className="size-4 text-[#999D97]" />
                    <span>{SITE_CONFIG.email}</span>
                  </>
                )}
              </button>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/10 pt-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#999D97]">
                  Availability
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#F5F5EF]">
                  {SITE_CONFIG.availability}
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#999D97]">
                  Response Time
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#F5F5EF]">
                  {SITE_CONFIG.responseWindow}
                </p>
              </div>
            </div>
          </div>

          <div className="cta-reveal studio-panel rounded-2xl border border-white/12 p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <h3 className="font-display text-xl font-bold text-[#F5F5EF]">
                  Project Brief
                </h3>
                <p className="mt-0.5 text-xs text-[#999D97]">
                  Validated demo enquiry endpoint (/api/contact)
                </p>
              </div>
              <span className="rounded-full border border-[#C5F36B]/30 bg-[#C5F36B]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#C5F36B]">
                Demo Mode
              </span>
            </div>

            {submitState.status === "success" ? (
              <div className="rounded-2xl border border-[#C5F36B]/40 bg-[#C5F36B]/10 p-6">
                <div className="flex items-center gap-3 text-[#C5F36B]">
                  <Sparkles className="size-5" />
                  <h4 className="font-display text-xl font-bold text-[#F5F5EF]">
                    Demo Enquiry Recorded
                  </h4>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#F5F5EF]/85">
                  Your brief passed validation and was processed by the demo contact handler (Reference{" "}
                  <span className="font-mono text-[#C5F36B]">{submitState.referenceId}</span>). Connect an email provider in{" "}
                  <span className="font-mono">src/app/api/contact/route.ts</span> for live delivery.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitState({ status: "idle" })}
                  className="mt-5 inline-flex h-10 cursor-pointer items-center rounded-full bg-[#C5F36B] px-5 text-xs font-semibold text-[#101110]"
                >
                  Send Another Brief
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="contact-name" className="text-xs font-medium text-[#F5F5EF]">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Aarav Mehta"
                      {...nameRegister}
                      ref={(el) => {
                        nameRegister.ref(el);
                        nameInputRef.current = el;
                      }}
                      className="h-11 rounded-xl border border-white/15 bg-[#171917] px-4 text-sm text-[#F5F5EF] placeholder:text-[#999D97]/75 focus:border-[#C5F36B] focus:outline-none focus:ring-2 focus:ring-[#C5F36B]/30"
                    />
                    {errors.name && (
                      <p className="text-xs text-rose-400">{errors.name.message}</p>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="contact-email" className="text-xs font-medium text-[#F5F5EF]">
                      Work Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="you@company.com"
                      {...register("email")}
                      className="h-11 rounded-xl border border-white/15 bg-[#171917] px-4 text-sm text-[#F5F5EF] placeholder:text-[#999D97]/75 focus:border-[#C5F36B] focus:outline-none focus:ring-2 focus:ring-[#C5F36B]/30"
                    />
                    {errors.email && (
                      <p className="text-xs text-rose-400">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="contact-service" className="text-xs font-medium text-[#F5F5EF]">
                      Primary Service *
                    </label>
                    <select
                      id="contact-service"
                      {...register("service")}
                      className="h-11 rounded-xl border border-white/15 bg-[#171917] px-3.5 text-sm text-[#F5F5EF] focus:border-[#C5F36B] focus:outline-none focus:ring-2 focus:ring-[#C5F36B]/30"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.name}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="contact-budget" className="text-xs font-medium text-[#F5F5EF]">
                      Engagement Tier *
                    </label>
                    <select
                      id="contact-budget"
                      {...register("budget")}
                      className="h-11 rounded-xl border border-white/15 bg-[#171917] px-3.5 text-sm text-[#F5F5EF] focus:border-[#C5F36B] focus:outline-none focus:ring-2 focus:ring-[#C5F36B]/30"
                    >
                      <option value="STARTER (Fixed Project)">STARTER (Fixed Project)</option>
                      <option value="GROWTH (Fixed Project)">GROWTH (Fixed Project)</option>
                      <option value="CUSTOM (Fixed Project)">CUSTOM (Fixed Project)</option>
                      <option value="STARTER (Monthly Partner)">STARTER (Monthly Partner)</option>
                      <option value="GROWTH (Monthly Partner)">GROWTH (Monthly Partner)</option>
                      <option value="CUSTOM ENQUIRY (Fixed Project)">Custom Scope Enquiry</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-company" className="text-xs font-medium text-[#F5F5EF]">
                    Company or Brand (Optional)
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    placeholder="Studio / Product Name"
                    {...register("company")}
                    className="h-11 rounded-xl border border-white/15 bg-[#171917] px-4 text-sm text-[#F5F5EF] placeholder:text-[#999D97]/75 focus:border-[#C5F36B] focus:outline-none focus:ring-2 focus:ring-[#C5F36B]/30"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-message" className="text-xs font-medium text-[#F5F5EF]">
                    Project Overview *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    placeholder="Tell us what you are launching, target timeline, and what success looks like."
                    {...register("message")}
                    className="rounded-xl border border-white/15 bg-[#171917] p-4 text-sm text-[#F5F5EF] placeholder:text-[#999D97]/75 focus:border-[#C5F36B] focus:outline-none focus:ring-2 focus:ring-[#C5F36B]/30"
                  />
                  {errors.message && (
                    <p className="text-xs text-rose-400">{errors.message.message}</p>
                  )}
                </div>

                {submitState.status === "error" && (
                  <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-300">
                    {submitState.message}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitState.status === "submitting"}
                  className="inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#C5F36B] px-6 text-sm font-semibold text-[#101110] transition-colors hover:bg-[#F5F5EF] disabled:opacity-60"
                >
                  {submitState.status === "submitting" ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      <span>Sending Brief...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Project Brief</span>
                      <ArrowUpRight className="size-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
