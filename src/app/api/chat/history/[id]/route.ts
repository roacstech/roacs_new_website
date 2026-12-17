import { NextRequest, NextResponse } from "next/server";
import { getConversationById } from "@/lib/chatbot-history";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const sessionId = req.nextUrl.searchParams.get("sessionId")?.trim() || "";
    if (!id || !sessionId) {
      return NextResponse.json(
        { error: "Conversation id and sessionId are required." },
        { status: 400 }
      );
    }

    const conversation = await getConversationById(id, sessionId);
    if (!conversation) {
      return NextResponse.json(
        { error: "Conversation not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ conversation });
  } catch (err) {
    console.error("[Chatbot History Detail Error]:", err);
    return NextResponse.json(
      { error: "Unable to load conversation." },
      { status: 500 }
    );
  }
}
