import { NextResponse } from "next/server";
import { z } from "zod";

const simpleContactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email address"),
  company: z.string().optional(),
  service: z.string().min(1, "Please select a service"),
  budget: z.string().min(1, "Please select an estimated tier"),
  message: z.string().min(12, "Please share at least a brief overview (12+ chars)"),
});

const multiStepSchema = z.object({
  businessName: z.string().min(2, "Please enter your business or brand name"),
  websiteUrl: z.string().optional(),
  businessGoal: z.string().min(5, "Please describe your primary goal"),
  services: z.array(z.string()).min(1, "Select at least one capability"),
  budget: z.string().min(1, "Select an estimated budget range"),
  timeline: z.string().min(1, "Select a target timeline"),
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid work email"),
  message: z.string().min(10, "Please include a short project summary"),
});

/**
 * Contact & Multi-Step Enquiry API Endpoint.
 * Ready for Resend / Postmark / SMTP transport integration via process.env.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const isMultiStep = Array.isArray(body?.services);
    const parsed = isMultiStep
      ? multiStepSchema.safeParse(body)
      : simpleContactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please review the highlighted fields before submitting.",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    // Production integration point: dispatch transactional email here before returning 200.
    return NextResponse.json({
      ok: true,
      mode: "demo",
      referenceId: `VLC-${Date.now().toString(36).toUpperCase()}`,
      receivedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }
}
