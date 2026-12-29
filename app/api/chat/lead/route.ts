import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { validateLead } from "@/lib/form-guard";
import { getAdminNotificationHTML, sendEmail, TEAM_EMAILS } from "@/lib/mailer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const invalid = validateLead(body);
    if (invalid) {
      return NextResponse.json({ error: invalid }, { status: 400 });
    }
    const { name, email, initialMessage } = body;
    const phone = String(body.phone ?? "").trim().slice(0, 30);
    if (!phone) {
      return NextResponse.json({ error: "Please enter your contact number." }, { status: 400 });
    }

    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    const INTERNAL_EMAILS = [
      "growthikmedia@gmail.com",
      "amolkadam1274@gmail.com",
    ];

    let session;
    let lead;
    try {
      // 1. Find or Update Lead by Email OR Phone
      const existingLead = await db.chatLead.findFirst({
        where: {
          OR: [{ email: { equals: email, mode: "insensitive" } }, { phone }],
        },
      });

      const isInternal = INTERNAL_EMAILS.includes(email.toLowerCase());
      const initialStatus = isInternal ? "INTERNAL" : "NEW";

      if (existingLead) {
        // Update existing lead info
        lead = await db.chatLead.update({
          where: { id: existingLead.id },
          data: {
            name,
            email,
            phone,
            status:
              existingLead.status === "INTERNAL"
                ? "INTERNAL"
                : existingLead.status,
          },
        });
      } else {
        // Create new lead
        lead = await db.chatLead.create({
          data: {
            name,
            email,
            phone,
            status: initialStatus,
          },
        });
      }

      // 2. Create NEW Session (Every time as per rules)
      session = await db.chatSession.create({
        data: {
          leadId: lead.id,
        },
      });

      // 3. Save initial bot message if provided
      if (initialMessage) {
        await db.chatMessage.create({
          data: {
            sessionId: session.id,
            text: initialMessage,
            sender: "bot",
          },
        });
      }

      return NextResponse.json({
        sessionId: session.id,
        leadId: lead.id,
        isReturning:
          !!lead.createdAt &&
          new Date().getTime() - new Date(lead.createdAt).getTime() > 1000,
        lead: {
          name: lead.name,
          email: lead.email,
          phone: lead.phone,
          createdAt: lead.createdAt || new Date(),
          lastActiveAt: new Date(),
          status: "active",
          messages: initialMessage
            ? [{ text: initialMessage, sender: "bot" }]
            : [],
        },
      });
    } catch (dbError: any) {
      console.warn(
        "Database connection failed. Proceeding in fallback mode:",
        dbError.message,
      );

      // Nothing was stored, so email the team or this lead is lost.
      await sendEmail({
        to: TEAM_EMAILS,
        subject: `New chat lead (not saved in database): ${name}`,
        html: getAdminNotificationHTML({
          name,
          email,
          phone,
          source: "AI Chat",
          inquiry_id: "Not logged in DB",
        }),
        replyTo: email,
      });

      const fallbackId = `fallback-${Date.now()}`;
      return NextResponse.json({
        sessionId: fallbackId,
        leadId: fallbackId,
        isReturning: false,
      });
    }
  } catch (error) {
    console.error("Lead API Error:", error);
    return NextResponse.json({ error: "Failed to save lead" }, { status: 500 });
  }
}
