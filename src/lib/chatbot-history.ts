import { promises as fs } from "fs";
import path from "path";

export type HistoryFilter = "today" | "yesterday" | "last7" | "last30" | "custom";

export interface StoredChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  createdAt?: number;
  feedback?: "up" | "down";
  retryText?: string;
}

export interface ConversationRecord {
  id: string;
  sessionId: string;
  title: string;
  preview: string;
  messages: StoredChatMessage[];
  interactionId?: string;
  createdAt: number;
  updatedAt: number;
}

export interface ConversationSummary {
  id: string;
  title: string;
  preview: string;
  createdAt: number;
  updatedAt: number;
  messageCount: number;
}

const DATA_DIR = path.join(process.cwd(), "data");
const HISTORY_FILE = path.join(DATA_DIR, "chatbot-history.json");

let writeQueue: Promise<void> = Promise.resolve();

async function readAllRecords(): Promise<ConversationRecord[]> {
  try {
    const raw = await fs.readFile(HISTORY_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ConversationRecord[]) : [];
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === "ENOENT") return [];
    console.error("[Chatbot History Read Error]:", err);
    return [];
  }
}

async function writeAllRecords(records: ConversationRecord[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tmp = `${HISTORY_FILE}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(records, null, 2), "utf-8");
  await fs.rename(tmp, HISTORY_FILE);
}

function enqueueWrite<T>(task: () => Promise<T>): Promise<T> {
  const next = writeQueue.then(task, task);
  writeQueue = next.then(
    () => undefined,
    () => undefined
  );
  return next;
}

export function generateConversationTitle(messages: StoredChatMessage[]): string {
  const firstUser = messages.find((m) => m.role === "user" && m.text.trim());
  if (!firstUser) return "New conversation";

  const clean = firstUser.text.replace(/\s+/g, " ").trim();
  if (clean.length <= 46) return clean;
  return `${clean.slice(0, 43).trimEnd()}...`;
}

export function generateConversationPreview(messages: StoredChatMessage[]): string {
  for (let i = messages.length - 1; i >= 0; i--) {
    const m = messages[i];
    if (m.id === "welcome" || !m.text.trim()) continue;
    const clean = m.text.replace(/[*`#]/g, "").replace(/\s+/g, " ").trim();
    if (clean.length <= 74) return clean;
    return `${clean.slice(0, 71).trimEnd()}...`;
  }
  return "No messages yet";
}

/**
 * Convert an epoch timestamp (ms) to a `YYYY-MM-DD` string in the user's local timezone.
 * `tzOffsetMinutes` follows `Date.prototype.getTimezoneOffset()` (UTC - local, e.g. -330 for IST).
 */
export function toLocalDateKey(ts: number, tzOffsetMinutes: number): string {
  const shifted = new Date(ts - tzOffsetMinutes * 60_000);
  const y = shifted.getUTCFullYear();
  const m = String(shifted.getUTCMonth() + 1).padStart(2, "0");
  const d = String(shifted.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export async function listConversations(params: {
  sessionId: string;
  startMs: number;
  endMs: number;
  tzOffsetMinutes: number;
}): Promise<{ conversations: ConversationSummary[]; activeDates: string[] }> {
  const all = await readAllRecords();
  const mine = all.filter((r) => r.sessionId === params.sessionId && r.messages.length > 1);

  const activeDateSet = new Set<string>();
  for (const r of mine) {
    activeDateSet.add(toLocalDateKey(r.updatedAt, params.tzOffsetMinutes));
  }

  const filtered = mine
    .filter((r) => r.updatedAt >= params.startMs && r.updatedAt <= params.endMs)
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .map<ConversationSummary>((r) => ({
      id: r.id,
      title: r.title,
      preview: r.preview,
      createdAt: r.createdAt,
      updatedAt: r.updatedAt,
      messageCount: r.messages.filter((m) => m.id !== "welcome").length,
    }));

  return {
    conversations: filtered,
    activeDates: Array.from(activeDateSet).sort(),
  };
}

export async function getConversationById(
  id: string,
  sessionId: string
): Promise<ConversationRecord | null> {
  const all = await readAllRecords();
  return all.find((r) => r.id === id && r.sessionId === sessionId) ?? null;
}

export async function upsertConversation(input: {
  id: string;
  sessionId: string;
  messages: StoredChatMessage[];
  interactionId?: string;
  title?: string;
  createdAt?: number;
  updatedAt?: number;
}): Promise<ConversationRecord> {
  return enqueueWrite(async () => {
    const all = await readAllRecords();
    const idx = all.findIndex((r) => r.id === input.id && r.sessionId === input.sessionId);
    const now = Date.now();
    const existing = idx >= 0 ? all[idx] : undefined;

    const record: ConversationRecord = {
      id: input.id,
      sessionId: input.sessionId,
      title:
        (input.title && input.title.trim()) ||
        generateConversationTitle(input.messages),
      preview: generateConversationPreview(input.messages),
      messages: input.messages,
      interactionId: input.interactionId ?? existing?.interactionId,
      createdAt: existing?.createdAt ?? input.createdAt ?? now,
      updatedAt: input.updatedAt ?? now,
    };

    if (idx >= 0) {
      all[idx] = record;
    } else {
      all.push(record);
    }

    // Keep up to 200 most recent conversations per file to avoid unbounded growth
    if (all.length > 200) {
      all.sort((a, b) => b.updatedAt - a.updatedAt);
      all.length = 200;
    }

    await writeAllRecords(all);
    return record;
  });
}
