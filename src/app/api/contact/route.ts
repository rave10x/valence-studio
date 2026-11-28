import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email address"),
  company: z.string().optional(),
  service: z.string().min(1, "Please select a service"),
  budget: z.string().min(1, "Please select an estimated tier"),
  message: z.string().min(12, "Please share at least a brief overview (12+ chars)"),
});

/**
 * Contact enquiry endpoint (Demo Mode ready for Resend / Postmark / SendGrid).
 * Validates incoming payloads with Zod and returns structured confirmation.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Validation failed",
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    // Integration hook: connect RESEND_API_KEY or SMTP transport here in production.
    return NextResponse.json({
      ok: true,
      mode: "demo",
      referenceId: `VLC-${Date.now().toString(36).toUpperCase()}`,
      receivedAt: new Date().toISOString(),
      data: {
        name: parsed.data.name,
        service: parsed.data.service,
        budget: parsed.data.budget,
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload" },
      { status: 400 }
    );
  }
}
