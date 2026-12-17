import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { buildRoacsSystemInstruction } from "@/lib/chatbot-knowledge";

const SYSTEM_INSTRUCTION = buildRoacsSystemInstruction();
const CHAT_MODELS = ["gemini-3.5-flash-lite", "gemini-4-hydrogen", "gemini-4-neon"] as const;

function isTransientError(err: unknown): boolean {
  const status = (err as { status?: number })?.status;
  if (status === 429 || status === 500 || status === 502 || status === 503 || status === 504) {
    return true;
  }
  const msg = String((err as Error)?.message ?? "").toLowerCase();
  return msg.includes("503") || msg.includes("high demand") || msg.includes("unavailable");
}

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "Gemini API key is not configured. Please add GEMINI_API_KEY to your .env.local file and restart the server.",
        },
        { status: 503 }
      );
    }

    const body = await req.json();
    const message = typeof body?.message === "string" ? body.message.trim() : "";
    const previousInteractionId =
      typeof body?.previousInteractionId === "string" && body.previousInteractionId
        ? body.previousInteractionId
        : undefined;

    if (!message) {
      return NextResponse.json({ error: "Message is required." }, { status: 400 });
    }

    const ai = new GoogleGenAI({ apiKey });

    let interaction: { id?: string; output_text?: string } | undefined;
    let lastErr: unknown;

    for (const model of CHAT_MODELS) {
      try {
        interaction = (await ai.interactions.create({
          model,
          input: message,
          system_instruction: SYSTEM_INSTRUCTION,
          ...(previousInteractionId ? { previous_interaction_id: previousInteractionId } : {}),
        })) as { id?: string; output_text?: string };
        break;
      } catch (err) {
        lastErr = err;
        if (!isTransientError(err)) {
          throw err;
        }
        console.warn(`[Roacs Chatbot] ${model} transient error, trying fallback...`);
      }
    }

    if (!interaction) {
      throw lastErr ?? new Error("All Gemini models failed.");
    }

    const reply =
      interaction.output_text?.trim() ||
      "I'm here to help with Roacs Corporation's products, services, and enterprise solutions. Could you rephrase your question?";

    return NextResponse.json({
      reply,
      interactionId: interaction.id,
    });
  } catch (err) {
    console.error("[Roacs Chatbot API Error]:", err);
    return NextResponse.json(
      {
        error:
          "Unable to reach the AI assistant right now. Please try again or contact us at info@roacs.com.",
      },
      { status: 500 }
    );
  }
}
