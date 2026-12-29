import { NextRequest, NextResponse } from "next/server";
import { db as prisma } from "@/lib/db";
import { sendEmail, TEAM_EMAILS, getAdminNotificationHTML, getUserAutoReplyHTML } from "@/lib/mailer";
import { validateLead } from "@/lib/form-guard";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    const invalid = validateLead(data);
    if (invalid) return NextResponse.json({ error: invalid }, { status: 400 });
    const { name, email, phone, service } = data;

    // 1. Save to DB
    // A database outage must not stop the email below, or the lead is lost.
    let inquiry = null;
    try {
      inquiry = await prisma.inquiry.create({
        data: {
          name,
          email,
          phone: phone ? String(phone).slice(0, 191) : null,
          message: `Service interest: ${service}`,
          subject: "Progressive Lead Capture",
          status: "NEW",
        },
      });
    } catch (dbError) {
      console.error("Save lead DB error:", dbError);
    }

    // 2. Notifications
    const adminHtml = getAdminNotificationHTML({
      name,
      email,
      phone,
      service,
      source: "Progressive Lead Capture (Legacy Route)",
      inquiry_id: inquiry?.id ?? "Not logged in DB"
    });

    const userHtml = getUserAutoReplyHTML(name);

    // 2. Notifications (Parallel)
    const [adminRes] = await Promise.all([
      sendEmail({
        to: TEAM_EMAILS,
        subject: `🔴 New Lead: ${name} (Progressive)`,
        html: adminHtml,
        replyTo: email,
      }),
      sendEmail({
        to: email,
        subject: `We've received your inquiry | Growthik Media`,
        html: userHtml,
      }),
    ]);

    if (!inquiry && !adminRes.success) {
      return NextResponse.json(
        { error: "We could not save your request. Please call or WhatsApp us on +91 80557 54054." },
        { status: 503 },
      );
    }

    return NextResponse.json({ success: true, inquiry });
  } catch (error) {
    console.error("Save lead error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
