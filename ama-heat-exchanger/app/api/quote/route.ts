import { NextRequest, NextResponse } from "next/server";

interface QuotePayload {
  productType: string;
  capacity?: string;
  material?: string;
  application?: string;
  quantity?: string;
  contactName: string;
  contactEmail: string;
  contactPhone?: string;
  additionalDetails?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body: QuotePayload = await req.json();

    if (!body.contactName || !body.contactEmail || !body.productType) {
      return NextResponse.json(
        { error: "Name, email, and product type are required." },
        { status: 400 }
      );
    }

    const quote = {
      id: `QT-${Date.now()}`,
      timestamp: new Date().toISOString(),
      ...body,
    };

    console.log("📋 New Quote Request:", JSON.stringify(quote, null, 2));

    return NextResponse.json(
      {
        success: true,
        quoteId: quote.id,
        message: "Quote request received. Our team will send a detailed quotation within 24-48 hours.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to process quote request." },
      { status: 500 }
    );
  }
}
