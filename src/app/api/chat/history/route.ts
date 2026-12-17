import { NextRequest, NextResponse } from "next/server";
import {
  listConversations,
  upsertConversation,
  type StoredChatMessage,
} from "@/lib/chatbot-history";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const sessionId = searchParams.get("sessionId")?.trim() || "";
    if (!sessionId) {
      return NextResponse.json({ conversations: [], activeDates: [] });
    }

    const startMs = Number(searchParams.get("startMs"));
    const endMs = Number(searchParams.get("endMs"));
    const tzOffset = Number(searchParams.get("tzOffset") ?? 0);

    const safeStart = Number.isFinite(startMs) ? startMs : 0;
    const safeEnd = Number.isFinite(endMs) ? endMs : Date.now() + 86_400_000;
    const safeTz = Number.isFinite(tzOffset) ? tzOffset : 0;

    const result = await listConversations({
      sessionId,
      startMs: safeStart,
      endMs: safeEnd,
      tzOffsetMinutes: safeTz,
    });

    return NextResponse.json(result);
  } catch (err) {
    console.error("[Chatbot History GET Error]:", err);
    return NextResponse.json(
      { error: "Unable to load conversation history." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const id = typeof body?.id === "string" ? body.id.trim() : "";
    const sessionId = typeof body?.sessionId === "string" ? body.sessionId.trim() : "";
    const messages = Array.isArray(body?.messages)
      ? (body.messages as StoredChatMessage[])
      : [];

    if (!id || !sessionId || messages.length === 0) {
      return NextResponse.json(
        { error: "id, sessionId, and messages are required." },
        { status: 400 }
      );
    }

    const record = await upsertConversation({
      id,
      sessionId,
      messages,
      interactionId:
        typeof body?.interactionId === "string" ? body.interactionId : undefined,
      title: typeof body?.title === "string" ? body.title : undefined,
      createdAt: typeof body?.createdAt === "number" ? body.createdAt : undefined,
      updatedAt: typeof body?.updatedAt === "number" ? body.updatedAt : undefined,
    });

    return NextResponse.json({
      conversation: {
        id: record.id,
        title: record.title,
        preview: record.preview,
        createdAt: record.createdAt,
        updatedAt: record.updatedAt,
      },
    });
  } catch (err) {
    console.error("[Chatbot History POST Error]:", err);
    return NextResponse.json(
      { error: "Unable to save conversation history." },
      { status: 500 }
    );
  }
}
