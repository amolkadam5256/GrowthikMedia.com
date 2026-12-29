import { NextResponse } from "next/server";
import { sendEmail, TEAM_EMAILS } from "@/lib/mailer";
import { sendSlackAlert } from "@/lib/slack";
import { db } from "@/lib/db";
import { escapeHtml, validateLead } from "@/lib/form-guard";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const invalid = validateLead(data, { nameRequired: false });
    if (invalid) {
      return NextResponse.json({ success: false, error: invalid }, { status: 400 });
    }
    const { email, name } = data;

    // Keep subscribers with the other inquiries, so they show in the admin panel.
    let stored = false;
    try {
      await db.inquiry.create({
        data: {
          name: name?.trim() || "Newsletter subscriber",
          email,
          subject: "Newsletter Subscription",
          message: "Source: Newsletter form",
        },
      });
      stored = true;
    } catch (dbError) {
      console.error("Subscribe DB error:", dbError);
    }

    // 1. Notification to Team
    const teamResult = await sendEmail({
      to: TEAM_EMAILS[0],
      subject: `New Blog Subscriber: ${email}`,
      html: `<p>New newsletter subscriber: <strong>${escapeHtml(email)}</strong>${name ? ` (Name: ${escapeHtml(name)})` : ""}</p>`,
    });

    if (!stored && !teamResult.success) {
      return NextResponse.json(
        { success: false, error: "We could not subscribe you right now. Please try again later." },
        { status: 503 },
      );
    }

    // 2. Welcome to User
    const userHtml = `
      <div style="font-family: Arial; padding: 20px; color: #333; max-width: 600px;">
        <h2 style="color: #D90B1C;">Welcome to Growthik Media!</h2>
        <p>Hi ${escapeHtml(name || "there")}, you're now subscribed to the latest digital growth insights from Pune.</p>
        <p><strong>Check out our top guides while you wait:</strong></p>
        <ul>
          <li><a href="https://www.growthikmedia.com/blog/complete-beginner-guide-to-seo-2026/">Complete Beginner Guide to SEO</a></li>
          <li><a href="https://www.growthikmedia.com/blog/website-cost-in-pune/">Website Development Cost in Pune</a></li>
        </ul>
        <hr style="margin-top: 30px; border: 0; border-top: 1px solid #eee;">
        <p style="font-size: 11px; color: #999;">Don't want these emails? <a href="mailto:growthikmedia@gmail.com?subject=Unsubscribe">Unsubscribe</a></p>
      </div>
    `;

    await sendEmail({
      to: email,
      subject: `Welcome to Growthik Media!`,
      html: userHtml,
    });

    // Slack Alert
    await sendSlackAlert({
      title: "📧 New Newsletter Subscriber",
      color: "#2eb886", // Slack Green
      fields: [
        { label: "Email", value: email },
        { label: "Name", value: name || "Not provided" },
      ],
    });

    return NextResponse.json({ success: true, message: "Subscribed!" });
  } catch (error) {
    console.error("❌ Subscribe API Error:", error);
    return NextResponse.json({ success: false, error: "Failed." }, { status: 500 });
  }
}
