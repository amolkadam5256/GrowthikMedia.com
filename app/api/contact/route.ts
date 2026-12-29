import { NextResponse } from "next/server";
import { sendUnifiedEmail } from "@/lib/mailer";
import { db as prisma } from "@/lib/db";
import { sendSlackAlert } from "@/lib/slack";
import { validateLead } from "@/lib/form-guard";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const invalid = validateLead(data);
    if (invalid) {
      return NextResponse.json({ success: false, error: invalid }, { status: 400 });
    }
    const { name, email, phone, subject, message, service } = data;
    const finalService = subject || service || "General Inquiry";

    // DB Logging
    let inquiryId = null;
    try {
      const inquiry = await prisma.inquiry.create({
        data: {
          name,
          email,
          phone: phone ? String(phone).slice(0, 191) : null,
          subject: `Contact: ${finalService}`.slice(0, 191),
          message: message || `Service Interested: ${finalService}`,
          status: "NEW",
        },
      });
      inquiryId = inquiry.id;
    } catch (dbError) {
      console.error("❌ DB Logging Error:", dbError);
    }

    const { adminResult } = await sendUnifiedEmail({
      userEmail: email,
      userName: name,
      adminSubject: `New Lead Inquiry: ${name} - ${finalService}`,
      adminData: {
        ...data,
        inquiry_id: inquiryId || "Not logged in DB",
        service: finalService,
        source: "Main Contact Form"
      }
    });

    // Slack Alert
    await sendSlackAlert({
      title: "🔥 New Lead from Contact Form",
      fields: [
        { label: "Name", value: name },
        { label: "Email", value: email },
        { label: "Phone", value: phone || "N/A" },
        { label: "Service", value: finalService },
        { label: "Message", value: message || "N/A" },
      ],
    });

    // The lead must reach us by at least one route before we confirm it.
    if (!inquiryId && !adminResult.success) {
      return NextResponse.json(
        { success: false, error: "We could not send your request. Please call or WhatsApp us on +91 80557 54054." },
        { status: 503 },
      );
    }

    return NextResponse.json({ success: true, message: "Enquiry sent! We'll be in touch." });
  } catch (error) {
    console.error("❌ Contact API Error:", error);
    return NextResponse.json({ success: false, error: "Failed." }, { status: 500 });
  }
}
