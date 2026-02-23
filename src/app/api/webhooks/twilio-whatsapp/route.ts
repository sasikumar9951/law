import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    // In production, validate the Twilio signature here using your auth token
    // Example (server-side): const twilio = require('twilio'); twilio.validateRequest(authToken, signature, url, params)

    const body = await request.text();
    console.log("Twilio WhatsApp Webhook received:", body);

    // Optionally parse urlencoded form data
    try {
      const formData = await request.formData();
      const obj: Record<string, string> = {};
      formData.forEach((v, k) => {
        obj[k] = String(v);
      });
      console.log("Parsed webhook form data:", obj);
    } catch (e) {
      // ignore
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Webhook error:", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
