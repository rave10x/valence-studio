"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Loader2, Sparkles } from "lucide-react";
import { SERVICES } from "@/data/services";

const multiStepSchema = z.object({
  businessName: z.string().min(2, "Please enter your business or brand name."),
  websiteUrl: z.string().optional(),
  businessGoal: z.string().min(5, "Please describe your primary project goal."),
  services: z.array(z.string()).min(1, "Select at least one service you need."),
  budget: z.string().min(1, "Please select an estimated budget tier."),
  timeline: z.string().min(1, "Please choose a target timeline."),
  name: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Please enter a valid work email."),
  message: z.string().min(10, "Please share a short project overview (10+ chars)."),
});

type MultiStepValues = z.infer<typeof multiStepSchema>;

const STEPS = [
  { num: "01", label: "About your business", fields: ["businessName", "businessGoal"] as const },
  { num: "02", label: "What do you need?", fields: ["services"] as const },
  { num: "03", label: "Project budget", fields: ["budget"] as const },
  { num: "04", label: "Project timeline", fields: ["timeline"] as const },
  { num: "05", label: "Contact details", fields: ["name", "email", "message"] as const },
];

const BUDGETS = [
  "STARTER ($4,500 est.)",
  "GROWTH ($11,500 est.)",
  "CUSTOM ($24,000+ est.)",
  "Monthly Retainer Partner",
];

const TIMELINES = [
  "2 to 3 weeks (Sprint)",
  "4 to 6 weeks (Standard)",
  "2 to 3 months (Full Platform)",
  "Flexible / Exploring",
];

export function MultiStepContactForm({
  initialBudget,
}: {
  initialBudget?: string;
}) {
  const [step, setStep] = useState(0);
  const [submitState, setSubmitState] = useState<
    | { status: "idle" }
    | { status: "submitting" }
    | { status: "success"; referenceId: string }
    | { status: "error"; message: string }
  >({ status: "idle" });

  const {
    register,
    trigger,
    watch,
    setValue,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<MultiStepValues>({
    resolver: zodResolver(multiStepSchema),
    defaultValues: {
      businessName: "",
      websiteUrl: "",
      businessGoal: "",
      services: ["Website Design"],
      budget: initialBudget || "GROWTH ($11,500 est.)",
      timeline: "4 to 6 weeks (Standard)",
      name: "",
      email: "",
      message: "",
    },
  });

  const selectedServices = watch("services");
  const selectedBudget = watch("budget");
  const selectedTimeline = watch("timeline");

  const toggleService = (name: string) => {
    const next = selectedServices.includes(name)
      ? selectedServices.filter((s) => s !== name)
      : [...selectedServices, name];
    setValue("services", next, { shouldValidate: true });
  };

  const handleNext = async () => {
    const currentFields = STEPS[step].fields;
    const valid = await trigger([...currentFields]);
    if (valid && step < STEPS.length - 1) {
      setStep((s) => s + 1);
    }
  };

  const onSubmit = async (values: MultiStepValues) => {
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
          message: json.message ?? "Submission failed. Please check your inputs.",
        });
        return;
      }
      setSubmitState({ status: "success", referenceId: json.referenceId });
      reset();
      setStep(0);
    } catch {
      setSubmitState({
        status: "error",
        message: "Unable to reach the contact endpoint. Please try again or email directly.",
      });
    }
  };

  if (submitState.status === "success") {
    return (
      <div className="rounded-3xl border border-[#C5F36B]/45 bg-[#151715] p-8 sm:p-10">
        <div className="flex items-center gap-3 text-[#C5F36B]">
          <Sparkles className="size-6" />
          <h2 className="font-display text-2xl font-bold text-[#F5F5EF]">
            Project Enquiry Received (Demo Endpoint)
          </h2>
        </div>
        <p className="mt-4 text-base leading-relaxed text-[#F5F5EF]/85">
          All 5 steps passed Zod validation and were logged by <span className="font-mono text-[#C5F36B]">/api/contact</span> (Ref:{" "}
          <span className="font-mono text-[#C5F36B]">{submitState.referenceId}</span>). Connect an email provider in production to deliver enquiries directly to your inbox.
        </p>
        <button
          type="button"
          onClick={() => setSubmitState({ status: "idle" })}
          className="mt-6 inline-flex h-11 cursor-pointer items-center rounded-full bg-[#C5F36B] px-6 text-sm font-semibold text-[#101110]"
        >
          Start Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-white/12 bg-[#141614] p-6 sm:p-8 lg:p-10">
      {/* Progress Header */}
      <div className="border-b border-white/10 pb-6">
        <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.16em]">
          <span className="text-[#C5F36B]">
            STEP {STEPS[step].num} / 0{STEPS.length}
          </span>
          <span className="text-[#999D97]">{STEPS[step].label}</span>
        </div>

        <div className="mt-4 grid grid-cols-5 gap-2">
          {STEPS.map((s, idx) => (
            <button
              key={s.num}
              type="button"
              onClick={() => idx <= step && setStep(idx)}
              aria-label={`Step ${s.num}: ${s.label}`}
              className={`h-1.5 rounded-full transition-colors ${
                idx <= step ? "bg-[#C5F36B]" : "bg-white/15"
              } ${idx <= step ? "cursor-pointer" : "cursor-default"}`}
            />
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -14 }}
            transition={{ duration: 0.25 }}
            className="min-h-[260px]"
          >
            {step === 0 && (
              <div className="space-y-5">
                <div className="flex flex-col gap-2">
                  <label htmlFor="ms-business" className="text-sm font-medium text-[#F5F5EF]">
                    Business or Brand Name *
                  </label>
                  <input
                    id="ms-business"
                    type="text"
                    placeholder="Acme Studio"
                    {...register("businessName")}
                    className="h-12 rounded-xl border border-white/15 bg-[#101110] px-4 text-sm text-[#F5F5EF] placeholder:text-[#999D97]/70 focus:border-[#C5F36B] focus:outline-none"
                  />
                  {errors.businessName && (
                    <p className="text-xs text-rose-400">{errors.businessName.message}</p>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="ms-url" className="text-sm font-medium text-[#F5F5EF]">
                    Existing Website URL (Optional)
                  </label>
                  <input
                    id="ms-url"
                    type="text"
                    placeholder="https://yourcompany.com"
                    {...register("websiteUrl")}
                    className="h-12 rounded-xl border border-white/15 bg-[#101110] px-4 text-sm text-[#F5F5EF] placeholder:text-[#999D97]/70 focus:border-[#C5F36B] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="ms-goal" className="text-sm font-medium text-[#F5F5EF]">
                    Primary Business Goal *
                  </label>
                  <input
                    id="ms-goal"
                    type="text"
                    placeholder="Redesign flagship site, launch e-commerce store, or build SaaS app"
                    {...register("businessGoal")}
                    className="h-12 rounded-xl border border-white/15 bg-[#101110] px-4 text-sm text-[#F5F5EF] placeholder:text-[#999D97]/70 focus:border-[#C5F36B] focus:outline-none"
                  />
                  {errors.businessGoal && (
                    <p className="text-xs text-rose-400">{errors.businessGoal.message}</p>
                  )}
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <p className="text-sm font-medium text-[#F5F5EF]">
                  Select all capabilities you need *
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {SERVICES.map((srv) => {
                    const checked = selectedServices.includes(srv.name);
                    return (
                      <button
                        key={srv.id}
                        type="button"
                        aria-pressed={checked}
                        onClick={() => toggleService(srv.name)}
                        className={`flex cursor-pointer items-center justify-between rounded-2xl border px-4 py-3.5 text-left text-sm transition-colors ${
                          checked
                            ? "border-[#C5F36B] bg-[#C5F36B]/10 text-[#F5F5EF]"
                            : "border-white/10 bg-[#101110] text-[#999D97] hover:border-white/25"
                        }`}
                      >
                        <span>{srv.name}</span>
                        {checked && <Check className="size-4 text-[#C5F36B]" />}
                      </button>
                    );
                  })}
                </div>
                {errors.services && (
                  <p className="mt-3 text-xs text-rose-400">{errors.services.message}</p>
                )}
              </div>
            )}

            {step === 2 && (
              <div>
                <p className="text-sm font-medium text-[#F5F5EF]">
                  Estimated Project Investment Range *
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {BUDGETS.map((b) => {
                    const active = selectedBudget === b;
                    return (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setValue("budget", b, { shouldValidate: true })}
                        className={`cursor-pointer rounded-2xl border p-5 text-left transition-colors ${
                          active
                            ? "border-[#C5F36B] bg-[#C5F36B]/10 text-[#F5F5EF]"
                            : "border-white/10 bg-[#101110] text-[#999D97] hover:border-white/25"
                        }`}
                      >
                        <p className="font-display text-lg font-semibold">{b}</p>
                      </button>
                    );
                  })}
                </div>
                {errors.budget && (
                  <p className="mt-3 text-xs text-rose-400">{errors.budget.message}</p>
                )}
              </div>
            )}

            {step === 3 && (
              <div>
                <p className="text-sm font-medium text-[#F5F5EF]">
                  Target Launch Timeline *
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {TIMELINES.map((t) => {
                    const active = selectedTimeline === t;
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setValue("timeline", t, { shouldValidate: true })}
                        className={`cursor-pointer rounded-2xl border p-5 text-left transition-colors ${
                          active
                            ? "border-[#C5F36B] bg-[#C5F36B]/10 text-[#F5F5EF]"
                            : "border-white/10 bg-[#101110] text-[#999D97] hover:border-white/25"
                        }`}
                      >
                        <p className="font-display text-lg font-semibold">{t}</p>
                      </button>
                    );
                  })}
                </div>
                {errors.timeline && (
                  <p className="mt-3 text-xs text-rose-400">{errors.timeline.message}</p>
                )}
              </div>
            )}

            {step === 4 && (
              <div className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="ms-name" className="text-sm font-medium text-[#F5F5EF]">
                      Full Name *
                    </label>
                    <input
                      id="ms-name"
                      type="text"
                      placeholder="Aarav Mehta"
                      {...register("name")}
                      className="h-12 rounded-xl border border-white/15 bg-[#101110] px-4 text-sm text-[#F5F5EF] placeholder:text-[#999D97]/70 focus:border-[#C5F36B] focus:outline-none"
                    />
                    {errors.name && (
                      <p className="text-xs text-rose-400">{errors.name.message}</p>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="ms-email" className="text-sm font-medium text-[#F5F5EF]">
                      Work Email *
                    </label>
                    <input
                      id="ms-email"
                      type="email"
                      placeholder="you@company.com"
                      {...register("email")}
                      className="h-12 rounded-xl border border-white/15 bg-[#101110] px-4 text-sm text-[#F5F5EF] placeholder:text-[#999D97]/70 focus:border-[#C5F36B] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="text-xs text-rose-400">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="ms-message" className="text-sm font-medium text-[#F5F5EF]">
                    Project Summary *
                  </label>
                  <textarea
                    id="ms-message"
                    rows={4}
                    placeholder="Key features, reference links, or anything else we should review ahead of our call."
                    {...register("message")}
                    className="rounded-xl border border-white/15 bg-[#101110] p-4 text-sm text-[#F5F5EF] placeholder:text-[#999D97]/70 focus:border-[#C5F36B] focus:outline-none"
                  />
                  {errors.message && (
                    <p className="text-xs text-rose-400">{errors.message.message}</p>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {submitState.status === "error" && (
          <p className="mt-4 rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-xs text-rose-300">
            {submitState.message}
          </p>
        )}

        <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-6">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-[#101110] px-5 text-sm font-medium text-[#F5F5EF] transition-colors hover:border-[#C5F36B] disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ArrowLeft className="size-4" />
            <span>Previous</span>
          </button>

          {step < STEPS.length - 1 ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[#C5F36B] px-6 text-sm font-semibold text-[#101110] transition-colors hover:bg-[#F5F5EF]"
            >
              <span>Next Step</span>
              <ArrowRight className="size-4" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={submitState.status === "submitting"}
              className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[#C5F36B] px-7 text-sm font-semibold text-[#101110] transition-colors hover:bg-[#F5F5EF] disabled:opacity-60"
            >
              {submitState.status === "submitting" ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <span>Submit Project Brief</span>
                  <Check className="size-4" />
                </>
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
