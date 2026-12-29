import { NextResponse } from "next/server";
import { sendUnifiedEmail } from "@/lib/mailer";
import { db as prisma } from "@/lib/db";
import { sendSlackAlert } from "@/lib/slack";
import { validateLead } from "@/lib/form-guard";

/**
 * Unified Email API Route
 * Handles: Contact Form, Lead Form, Inquiry, etc.
 * Features: DB Logging, Admin Alert, User Auto-Reply
 */
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const invalid = validateLead(body);
    if (invalid) {
      return NextResponse.json({ success: false, error: invalid }, { status: 400 });
    }
    const { name, email, phone, message, subject, formType = "General Inquiry" } = body;

    const leadSource = typeof body.lead_source === "string" ? body.lead_source.slice(0, 1500) : "";

    // 1. Validation
    if (!name || !email) {
      return NextResponse.json(
        { success: false, error: "Name and Email are required." },
        { status: 400 }
      );
    }

    // 2. Save to Database (Logging)
    let inquiryId = null;
    try {
      const inquiry = await prisma.inquiry.create({
        data: {
          name,
          email,
          phone: phone ? String(phone).slice(0, 191) : null,
          subject: String(subject || formType).slice(0, 191),
          message: [message || `Source: ${formType}`, leadSource && `Lead source: ${leadSource}`].filter(Boolean).join("\n\n"),
          status: "NEW",
        },
      });
      inquiryId = inquiry.id;
    } catch (dbError) {
      console.error("❌ DB Logging Error:", dbError);
      // We continue even if DB fails, as email is higher priority
    }

    // 3. Prepare Admin Email
    const adminSubject = `Action Required: New Inquiry from ${name} - ${formType}`;
    
    // Dynamically build data for email (all fields from body)
    const adminData = {
      ...body,
      inquiry_id: inquiryId || "Not logged in DB",
      submitted_at: new Date().toLocaleString(),
      form_type: formType,
    };

    // 4. Send Emails (Unified Parallel Sequence)
    const { adminResult } = await sendUnifiedEmail({
      userEmail: email,
      userName: name,
      adminSubject: adminSubject,
      adminData: adminData,
      userSubject: `Thank you for contacting Growthik Media - We are reviewing your request`,
    });

    // 5. Slack Alert
    await sendSlackAlert({
      title: `🔔 New ${formType} Lead`,
      fields: [
        { label: "Name", value: name },
        { label: "Email", value: email },
        { label: "Phone", value: phone || "N/A" },
        { label: "Form", value: formType },
        { label: "Message", value: message || "N/A" },
        { label: "Business/Website", value: body.businessName || body.website || "N/A" },
      ],
    });

    // 6. Final Status Check
    // The lead must be stored or emailed to the team before we confirm it.
    // A confirmation email to the visitor alone would hide a lost lead.
    if (!adminResult.success && !inquiryId) {
      return NextResponse.json({ 
        success: false, 
        error: "We could not send your request. Please call or WhatsApp us on +91 80557 54054.",
      }, { status: 503 });
    }

    return NextResponse.json({ 
      success: true, 
      message: adminResult.success ? "Enquiry received! Our team will contact you soon." : "Enquiry received, but notification delay occurred.",
      inquiryId
    });

  } catch (error: any) {
    console.error("❌ API Route Error:", error);
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
