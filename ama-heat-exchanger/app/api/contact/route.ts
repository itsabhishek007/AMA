import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  product?: string;
  message: string;
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function sanitize(str: string): string {
  return str.replace(/<[^>]*>/g, "").trim();
}

export async function POST(req: NextRequest) {
  try {
    const body: ContactPayload = await req.json();

    const name = sanitize(body.name ?? "");
    const email = sanitize(body.email ?? "");
    const phone = sanitize(body.phone ?? "");
    const company = sanitize(body.company ?? "");
    const product = sanitize(body.product ?? "");
    const message = sanitize(body.message ?? "");

    // Validation
    if (!name || name.length < 2) {
      return NextResponse.json({ error: "Please provide a valid name." }, { status: 400 });
    }
    if (!email || !validateEmail(email)) {
      return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 });
    }
    if (!message || message.length < 10) {
      return NextResponse.json(
        { error: "Please describe your requirements (at least 10 characters)." },
        { status: 400 }
      );
    }

    // In production, integrate with email service (Nodemailer, Resend, SendGrid, etc.)
    // For now, log the inquiry and return success
    const inquiry = {
      id: `INQ-${Date.now()}`,
      timestamp: new Date().toISOString(),
      name,
      email,
      phone: phone || "Not provided",
      company: company || "Not provided",
      product: product || "Not specified",
      message,
    };

    console.log("📧 New Contact Inquiry:", JSON.stringify(inquiry, null, 2));

    // TODO: Send email notification
    // const transporter = nodemailer.createTransporter({ ... });
    // await transporter.sendMail({ to: "info@amaheatexchanger.com", subject: `New Inquiry from ${name}`, ... });

    return NextResponse.json(
      {
        success: true,
        message: "Your inquiry has been received. We will contact you within 24 hours.",
        referenceId: inquiry.id,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Internal server error. Please try again later." },
      { status: 500 }
    );
  }
}
