import { NextRequest, NextResponse } from "next/server";
import { sendWhatsAppTemplateMessage } from "@/lib/messaging/whatsapp";



interface SendMeetingWhatsAppRequest {
  meetingLink: string;
  meetingName: string;
  startTime: string;
  customerPhone: string;
  customerName: string;
  lawyerPhone?: string;
  lawyerName?: string;
  duration?: number;
  meetingNotes?: string;
  // Optional Twilio template usage
  customerTemplateSid?: string;
  customerTemplateVariables?: Record<string, string>;
  lawyerTemplateSid?: string;
  lawyerTemplateVariables?: Record<string, string>;
}
export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
): Promise<NextResponse> {
  try {
    // Removed useless assignment to variable 'id'
    const body = (await request.json()) as SendMeetingWhatsAppRequest;

    const {
      meetingLink,
      meetingName,
      startTime,
      customerPhone,
      customerName,
      lawyerPhone,
      lawyerName,
      duration,
    } = body;

    if (!meetingLink || !customerPhone) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 },
      );
    }

    // Prepare message for customer
    const customerMessage = `Hi ${customerName},

Your meeting "${meetingName}" has been scheduled.

📅 Meeting Details:
🔗 Link: ${meetingLink}
⏰ Time: ${startTime}
${duration ? `⏱️ Duration: ${duration} minutes` : ""}

Please join on time. See you there!`;

    // Prepare message for lawyer if provided
    const lawyerMessage = lawyerPhone
      ? `Hi ${lawyerName || "Lawyer"},

A meeting has been scheduled for case.

📅 Meeting Details:
🔗 Link: ${meetingLink}
📝 Meeting Name: ${meetingName}
⏰ Time: ${startTime}
👤 Customer: ${customerName}
${duration ? `⏱️ Duration: ${duration} minutes` : ""}

Please join on time. See you there!`
      : null;

    const results = [];

    try {
      // Send to customer using Twilio template if provided
      const useCustomerTemplate = !!body.customerTemplateSid;
      const customerResult = await sendWhatsAppMessage(
        customerPhone,
        customerMessage,
        useCustomerTemplate
          ? {
              useTemplate: true,
              templateSid: body.customerTemplateSid,
              templateVariables: body.customerTemplateVariables,
            }
          : undefined,
      );
      results.push({
        recipient: "customer",
        phone: customerPhone,
        success: customerResult.success,
        message: customerResult.success
          ? "Message sent to customer"
          : customerResult.error,
      });
    } catch (error) {
      console.error("Error sending to customer:", error);
      results.push({
        recipient: "customer",
        phone: customerPhone,
        success: false,
        message: error instanceof Error ? error.message : "Unknown error",
      });
    }

    // Send to lawyer if phone is provided
    if (lawyerPhone && lawyerMessage) {
      try {
        const useLawyerTemplate = !!body.lawyerTemplateSid;
        const lawyerResult = await sendWhatsAppMessage(
          lawyerPhone,
          lawyerMessage,
          useLawyerTemplate
            ? {
                useTemplate: true,
                templateSid: body.lawyerTemplateSid,
                templateVariables: body.lawyerTemplateVariables,
              }
            : undefined,
        );
        results.push({
          recipient: "lawyer",
          phone: lawyerPhone,
          success: lawyerResult.success,
          message: lawyerResult.success
            ? "Message sent to lawyer"
            : lawyerResult.error,
        });
      } catch (error) {
        console.error("Error sending to lawyer:", error);
        results.push({
          recipient: "lawyer",
          phone: lawyerPhone,
          success: false,
          message: error instanceof Error ? error.message : "Unknown error",
        });
      }
    }

    const allSuccess = results.every((r) => r.success);

    return NextResponse.json({
      success: allSuccess,
      data: {
        results,
        sentCount: results.filter((r) => r.success).length,
        totalCount: results.length,
      },
      message: allSuccess
        ? "Meeting link sent via WhatsApp to all participants"
        : "Some messages failed to send",
    });
  } catch (error) {
    console.error("Error in send-meeting-whatsapp:", error);
    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "Failed to send WhatsApp messages",
      },
      { status: 500 },
    );
  }
}

// Helper function to send WhatsApp message
async function sendWhatsAppMessage(
  phone: string,
  message: string,
  options?: {
    useTemplate?: boolean;
    templateSid?: string;
    templateVariables?: Record<string, string>;
  },
): Promise<{ success: boolean; error?: string }> {
  try {
    // Prefer Meta (WhatsApp Business API) when access token and phone number id are provided
    const whatsappAccessToken = process.env.WHATSAPP_ACCESS_TOKEN;
    const whatsappPhoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID; // numeric id from Meta

    // Normalize phone digits only (Meta expects phone without + or non-digits)
    const cleanPhone = phone.replace(/\D/g, "");

    if (whatsappAccessToken && whatsappPhoneNumberId) {
      // Send via Meta Graph API (WhatsApp Business API)
      const url = `https://graph.facebook.com/v17.0/${whatsappPhoneNumberId}/messages`;
      const payload: any = {
        messaging_product: "whatsapp",
        to: cleanPhone,
      };

      // If caller provided a template-like message (contains placeholder syntax), still send as text here.
      // For production-ready template messages, backend should accept template name & components.
      payload.type = "text";
      payload.text = { body: message };

      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${whatsappAccessToken}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.text();
        console.error("Meta WhatsApp error:", res.status, err);
        return { success: false, error: `Meta WhatsApp error: ${res.status}` };
      }

      return { success: true };
    }

    // Fallback to Twilio WhatsApp API
    const accountSid = process.env.TWILIO_ACCOUNT_SID;
    const authToken = process.env.TWILIO_AUTH_TOKEN;

    if (!accountSid || !authToken) {
      throw new Error("Twilio credentials not configured");
    }

    // Using twilio-node package
    const twilio = require("twilio");
    // Masked debug output - do not print full secrets
    try {
      const sidPreview = accountSid
        ? `${accountSid.slice(0, 4)}...${accountSid.slice(-4)}`
        : "(missing)";
      const tokenLen = authToken ? authToken.length : 0;
      console.log(`Twilio creds present: SID=${sidPreview}, tokenLen=${tokenLen}`);
    } catch (e) {
      // ignore
    }

    const client = twilio(accountSid, authToken);

    const fromNumber =
      process.env.TWILIO_WHATSAPP_FROM || "whatsapp:+14155238886";
    const toNumber = phone.startsWith("whatsapp:")
      ? phone
      : phone.startsWith("+")
        ? `whatsapp:${phone}`
        : `whatsapp:+${phone}`;

    console.log(`Sending via Twilio: from=${fromNumber} to=${toNumber} useTemplate=${!!(options?.useTemplate && options.templateSid)}`);

    // If using Twilio templates (contentSid), send using contentSid + contentVariables
    if (options?.useTemplate && options.templateSid) {
      // Twilio expects contentSid and contentVariables (stringified JSON)
      await client.messages.create({
        from: fromNumber,
        to: toNumber,
        contentSid: options.templateSid,
        contentVariables: options.templateVariables
          ? JSON.stringify(options.templateVariables)
          : undefined,
      });
    } else {
      await client.messages.create({
        from: fromNumber,
        to: toNumber,
        body: message,
      });
    }

    return { success: true };
  } catch (error) {
    console.error("WhatsApp send error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
    };
  }
}
