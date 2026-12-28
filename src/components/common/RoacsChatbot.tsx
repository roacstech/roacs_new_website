"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { RoacsMascot } from "@/components/common/RoacsMascot";
import { useLanguage } from "@/lib/i18n";
import {
  RoacsHistoryPopover,
  formatLocalDateKey,
} from "@/components/common/RoacsHistoryPopover";
import type { HistoryFilter } from "@/lib/chatbot-history";
import {
  ArrowUp,
  ArrowUpRight,
  Calendar,
  CalendarCheck,
  Check,
  CheckCheck,
  Copy,
  Download,
  Maximize2,
  Minimize2,
  Moon,
  MoreHorizontal,
  RefreshCw,
  RotateCcw,
  Sun,
  ThumbsDown,
  ThumbsUp,
  X,
} from "lucide-react";
import "./RoacsChatbot.css";

/* -------------------------------------------------------------------------- */
/*  Types & constants                                                         */
/* -------------------------------------------------------------------------- */

type Feedback = "up" | "down";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  createdAt?: number;
  feedback?: Feedback;
  /** Set on error messages; holds the text to resend. */
  retryText?: string;
  /** True while the reply is still being revealed. Never persisted. */
  fresh?: boolean;
}

export interface RoacsChatbotProps {
  /** Where the consultation card sends people. */
  demoHref?: string;
  supportEmail?: string;
  /** Hook into analytics or your own API to collect answer ratings. */
  onFeedback?: (payload: {
    messageId: string;
    value: Feedback | null;
    text: string;
  }) => void;
}

const STORAGE_KEY = "roacs-chat:v3";
const SESSION_KEY = "roacs-chat:session-id";
const ACTIVE_CONV_KEY = "roacs-chat:active-conv";
const THEME_KEY = "roacs-chat:theme";
const TEASER_KEY = "roacs-chat:teased";
const MAX_LEN = 1000;

const CHATBOT_I18N: Record<
  string,
  {
    teasers: readonly [string, string, string];
    greetings: { morning: string; afternoon: string; evening: string; night: string };
    initialWelcome: string;
    placeholder: string;
    ctaTitle: string;
    ctaSub: string;
    filters: { today: string; yesterday: string; last7: string; last30: string; custom: string };
  }
> = {
  en: {
    teasers: ["Hi, I'm Roxy!", "Questions about Roacs?", "How can I help you today?"],
    greetings: {
      morning: "Good morning, ready to explore Roacs?",
      afternoon: "Good afternoon, how can I help today?",
      evening: "Good evening, what are we building?",
      night: "Good evening, how can I assist you?",
    },
    initialWelcome: "Ask about our platforms, AI solutions, or industries.",
    placeholder: "Write your answer...",
    ctaTitle: "Book an architecture consultation",
    ctaSub: "Speak with a Roacs solutions architect",
    filters: { today: "Today", yesterday: "Yesterday", last7: "Last 7 Days", last30: "Last 30 Days", custom: "Custom" },
  },
  fr: {
    teasers: ["Bonjour, je suis Roxy !", "Des questions sur Roacs ?", "Comment puis-je vous aider ?"],
    greetings: {
      morning: "Bonjour, prêt à découvrir Roacs ?",
      afternoon: "Bon après-midi, comment puis-je vous aider ?",
      evening: "Bonsoir, quel projet construisons-nous ?",
      night: "Bonsoir, comment puis-je vous assister ?",
    },
    initialWelcome: "Posez vos questions sur nos plateformes, solutions IA ou secteurs.",
    placeholder: "Écrivez votre message...",
    ctaTitle: "Réserver une consultation d'architecture",
    ctaSub: "Parlez à un architecte solutions Roacs",
    filters: { today: "Aujourd'hui", yesterday: "Hier", last7: "7 derniers jours", last30: "30 derniers jours", custom: "Personnalisé" },
  },
  es: {
    teasers: ["¡Hola, soy Roxy!", "¿Preguntas sobre Roacs?", "¿Cómo puedo ayudarte hoy?"],
    greetings: {
      morning: "Buenos días, ¿listo para explorar Roacs?",
      afternoon: "Buenas tardes, ¿cómo puedo ayudarte hoy?",
      evening: "Buenas tardes, ¿qué vamos a construir?",
      night: "Buenas noches, ¿en qué puedo ayudarte?",
    },
    initialWelcome: "Pregunta sobre nuestras plataformas, soluciones de IA o industrias.",
    placeholder: "Escribe tu mensaje...",
    ctaTitle: "Reservar una consulta de arquitectura",
    ctaSub: "Habla con un arquitecto de soluciones Roacs",
    filters: { today: "Hoy", yesterday: "Ayer", last7: "Últimos 7 días", last30: "Últimos 30 días", custom: "Personalizado" },
  },
  ar: {
    teasers: ["مرحباً، أنا Roxy!", "هل لديك أسئلة حول Roacs؟", "كيف يمكنني مساعدتك اليوم؟"],
    greetings: {
      morning: "صباح الخير، هل أنت مستعد لاستكشاف Roacs؟",
      afternoon: "مساء الخير، كيف يمكنني مساعدتك اليوم؟",
      evening: "مساء الخير، ما المشروع الذي نبنيه؟",
      night: "مساء الخير، كيف يمكنني خدمتك؟",
    },
    initialWelcome: "اسأل عن منصاتنا أو حلول الذكاء الاصطناعي أو القطاعات التي نخدمها.",
    placeholder: "اكتب رسالتك هنا...",
    ctaTitle: "احجز استشارة معمارية",
    ctaSub: "تحدث مع مهندس حلول في Roacs",
    filters: { today: "اليوم", yesterday: "أمس", last7: "آخر 7 أيام", last30: "آخر 30 يوماً", custom: "مخصص" },
  },
};

const TEASER_MESSAGES = [
  "Hi, I'm Roxy!",
  "Questions about Roacs?",
  "How can I help you today?",
] as const;

function createUniqueId(prefix: string): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function getFilterButtonLabel(filter: HistoryFilter, customDate: string): string {
  switch (filter) {
    case "today":
      return "Today";
    case "yesterday":
      return "Yesterday";
    case "last7":
      return "Last 7 Days";
    case "last30":
      return "Last 30 Days";
    case "custom": {
      const [y, m, d] = customDate.split("-").map(Number);
      if (y && m && d) {
        return new Date(y, m - 1, d).toLocaleDateString([], {
          month: "short",
          day: "numeric",
        });
      }
      return "Custom";
    }
  }
}

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  text: "Ask about our platforms, AI solutions, or industries.",
};

/* -------------------------------------------------------------------------- */
/*  Lightweight rich text (bold, code, lists, internal route links)           */
/* -------------------------------------------------------------------------- */

// 1 = bold, 2 = code, 3 = leading char, 4 = internal path (e.g. /products/knowledge-ai)
const INLINE_SRC =
  "\\*\\*([^*\\n]+)\\*\\*|`([^`\\n]+)`|(^|[\\s(])(\\/[a-z0-9]+(?:[-/][a-z0-9]+)*)";

const ACRONYMS = new Set(["ai", "ml", "erp", "crm", "api", "iot", "bi"]);

function routeLabel(path: string) {
  const last = path.split("/").filter(Boolean).pop() ?? path;
  return last
    .split("-")
    .map((w) =>
      ACRONYMS.has(w) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1)
    )
    .join(" ");
}

function extractRoutes(text: string): string[] {
  const found = new Set<string>();
  for (const m of text.matchAll(new RegExp(INLINE_SRC, "gi"))) {
    if (m[4]) found.add(m[4]);
  }
  return Array.from(found).slice(0, 3);
}

function renderInline(text: string, onNavigate: () => void): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const re = new RegExp(INLINE_SRC, "gi");
  let last = 0;
  let match: RegExpExecArray | null;
  let i = 0;

  while ((match = re.exec(text)) !== null) {
    if (match.index > last) out.push(text.slice(last, match.index));
    if (match[1] !== undefined) {
      out.push(<strong key={i++}>{match[1]}</strong>);
    } else if (match[2] !== undefined) {
      out.push(
        <code key={i++} className="rcb-code">
          {match[2]}
        </code>
      );
    } else {
      out.push(match[3]);
      out.push(
        <Link
          key={i++}
          href={match[4]}
          className="rcb-inline-link"
          onClick={onNavigate}
        >
          {match[4]}
        </Link>
      );
    }
    last = match.index + match[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

type ParaBlock = { type: "p"; lines: string[] };
type ListBlock = { type: "list"; ordered: boolean; items: string[] };

function parseBlocks(text: string): (ParaBlock | ListBlock)[] {
  const blocks: (ParaBlock | ListBlock)[] = [];
  let para: ParaBlock | null = null;
  let list: ListBlock | null = null;

  for (const raw of text.split("\n")) {
    const line = raw.trimEnd();
    const ul = line.match(/^\s*[-*•]\s+(.*)$/);
    const ol = line.match(/^\s*\d+[.)]\s+(.*)$/);

    if (ul || ol) {
      para = null;
      const ordered = Boolean(ol);
      if (!list || list.ordered !== ordered) {
        list = { type: "list", ordered, items: [] };
        blocks.push(list);
      }
      list.items.push(((ul ?? ol) as RegExpMatchArray)[1]);
    } else if (!line.trim()) {
      para = null;
      list = null;
    } else {
      list = null;
      if (!para) {
        para = { type: "p", lines: [] };
        blocks.push(para);
      }
      para.lines.push(line);
    }
  }
  return blocks;
}

function RichText({ text, onNavigate }: { text: string; onNavigate: () => void }) {
  const blocks = parseBlocks(text);
  return (
    <>
      {blocks.map((b, i) => {
        if (b.type === "p") {
          return (
            <p key={i} className="rcb-p">
              {b.lines.map((line, j) => (
                <React.Fragment key={j}>
                  {j > 0 && <br />}
                  {renderInline(line, onNavigate)}
                </React.Fragment>
              ))}
            </p>
          );
        }
        const Tag = b.ordered ? "ol" : "ul";
        return (
          <Tag key={i} className={`rcb-list${b.ordered ? " is-ordered" : ""}`}>
            {b.items.map((item, j) => (
              <li key={j}>{renderInline(item, onNavigate)}</li>
            ))}
          </Tag>
        );
      })}
    </>
  );
}

/** Reveals a reply progressively. Click the message to skip. */
function Typed({
  text,
  onTick,
  onDone,
  onNavigate,
}: {
  text: string;
  onTick: () => void;
  onDone: () => void;
  onNavigate: () => void;
}) {
  const [count, setCount] = useState(0);
  const tickRef = useRef(onTick);
  const doneRef = useRef(onDone);
  const finished = useRef(false);
  tickRef.current = onTick;
  doneRef.current = onDone;

  useEffect(() => {
    const step = Math.max(4, Math.ceil(text.length / 35));
    const id = window.setInterval(() => {
      setCount((c) => Math.min(text.length, c + step));
    }, 14);
    return () => window.clearInterval(id);
  }, [text]);

  useEffect(() => {
    tickRef.current();
    if (count >= text.length && !finished.current) {
      finished.current = true;
      doneRef.current();
    }
  }, [count, text.length]);

  return <RichText text={text.slice(0, count)} onNavigate={onNavigate} />;
}

/* -------------------------------------------------------------------------- */
/*  Smart follow-ups                                                          */
/* -------------------------------------------------------------------------- */

function getFollowUps(reply: string): string[] {
  const t = reply.toLowerCase();
  const out: string[] = [];
  if (/knowledge ai|platform|product/.test(t))
    out.push("How does it integrate with our existing systems?");
  if (/industr|sector/.test(t))
    out.push("Can you share a use case for my industry?");
  out.push(
    "How can I schedule a demo?",
    "What industries do you serve?",
    "What products does Roacs offer?"
  );
  return Array.from(new Set(out));
}

/* -------------------------------------------------------------------------- */
/*  Component                                                                 */
/* -------------------------------------------------------------------------- */

export function RoacsChatbot({
  demoHref = "/contact",
  supportEmail = "info@roacs.com",
  onFeedback,
}: RoacsChatbotProps) {
  const { locale, isRTL } = useLanguage();
  const ui = CHATBOT_I18N[locale] ?? CHATBOT_I18N.en;
  const reduceMotion = useReducedMotion();

  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [historyFilter, setHistoryFilter] = useState<HistoryFilter>("today");
  const [customDate, setCustomDate] = useState<string>(() => formatLocalDateKey(new Date()));
  const [sessionId, setSessionId] = useState<string>("");
  const [conversationId, setConversationId] = useState<string>("");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [interactionId, setInteractionId] = useState<string | undefined>(undefined);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [teaser, setTeaser] = useState(false);
  const [teaserIndex, setTeaserIndex] = useState(0);
  const [teaserVisible, setTeaserVisible] = useState(true);
  const [teaserOnDarkBg, setTeaserOnDarkBg] = useState(true);
  const [hydrated, setHydrated] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const fabRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const historyBtnRef = useRef<HTMLButtonElement>(null);
  const historyPopoverWrapRef = useRef<HTMLDivElement>(null);
  const lastSavedDigestRef = useRef<string>("");

  /* ---- Restore session & persistent conversation (also marks client as mounted) ---- */
  useEffect(() => {
    let resolvedSessionId = "";
    let resolvedConvId = "";

    try {
      resolvedSessionId = localStorage.getItem(SESSION_KEY) || "";
      if (!resolvedSessionId) {
        resolvedSessionId = createUniqueId("sess");
        localStorage.setItem(SESSION_KEY, resolvedSessionId);
      }

      resolvedConvId = localStorage.getItem(ACTIVE_CONV_KEY) || "";
      if (!resolvedConvId) {
        resolvedConvId = createUniqueId("conv");
        localStorage.setItem(ACTIVE_CONV_KEY, resolvedConvId);
      }

      const raw = localStorage.getItem(STORAGE_KEY) || sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as {
          conversationId?: string;
          messages?: ChatMessage[];
          interactionId?: string;
        };
        if (
          (!saved.conversationId || saved.conversationId === resolvedConvId) &&
          Array.isArray(saved.messages) &&
          saved.messages.length > 0
        ) {
          setMessages(saved.messages.map((m) => ({ ...m, fresh: false })));
          if (saved.interactionId) setInteractionId(saved.interactionId);
        }
      }

      const storedTheme = localStorage.getItem(THEME_KEY);
      if (storedTheme === "dark" || storedTheme === "light") setTheme(storedTheme);
    } catch {
      if (!resolvedSessionId) resolvedSessionId = createUniqueId("sess");
      if (!resolvedConvId) resolvedConvId = createUniqueId("conv");
    }

    setSessionId(resolvedSessionId);
    setConversationId(resolvedConvId);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated || !conversationId) return;
    const cleanMessages = messages.map((m) => ({ ...m, fresh: false }));
    try {
      localStorage.setItem(ACTIVE_CONV_KEY, conversationId);
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          conversationId,
          messages: cleanMessages,
          interactionId,
        })
      );
    } catch {
      /* ignore */
    }

    // Persist non-empty settled conversations to the backend history store
    if (!loading && cleanMessages.length > 1 && sessionId) {
      const hasTyping = messages.some((m) => m.fresh);
      if (hasTyping) return;
      const digest = JSON.stringify({
        id: conversationId,
        len: cleanMessages.length,
        lastId: cleanMessages[cleanMessages.length - 1]?.id,
        feedback: cleanMessages.map((m) => m.feedback).join(","),
        interactionId,
      });
      if (lastSavedDigestRef.current === digest) return;
      lastSavedDigestRef.current = digest;

      const lastMsg = cleanMessages[cleanMessages.length - 1];
      fetch("/api/chat/history", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: conversationId,
          sessionId,
          messages: cleanMessages,
          interactionId,
          updatedAt: lastMsg?.createdAt ?? Date.now(),
        }),
      }).catch(() => {
        /* non-fatal: localStorage still holds the active conversation */
      });
    }
  }, [messages, interactionId, hydrated, loading, conversationId, sessionId]);

  /* ---- Proactive rotating speech-bubble teaser ---- */
  useEffect(() => {
    if (!hydrated) return;
    try {
      if (sessionStorage.getItem(TEASER_KEY)) return;
    } catch {
      return;
    }
    const show = window.setTimeout(() => {
      setTeaser(true);
      setTeaserVisible(true);
      setTeaserIndex(0);
    }, 800);
    return () => window.clearTimeout(show);
  }, [hydrated]);

  useEffect(() => {
    if (!teaser || open) return;
    if (teaserVisible) {
      const holdTimer = window.setTimeout(() => {
        setTeaserVisible(false);
      }, 3000);
      return () => window.clearTimeout(holdTimer);
    }
    const gapTimer = window.setTimeout(() => {
      setTeaserIndex((prev) => (prev + 1) % TEASER_MESSAGES.length);
      setTeaserVisible(true);
    }, 1000);
    return () => window.clearTimeout(gapTimer);
  }, [teaser, open, teaserVisible]);

  /* ---- Adapt speech bubble contrast to dark hero vs light scrolled sections ---- */
  useEffect(() => {
    if (!hydrated || !teaser || open) return;

    const detectBackdrop = () => {
      const x = Math.max(8, window.innerWidth - 64);
      const y = Math.max(8, window.innerHeight - 132);
      const stack = document.elementsFromPoint(x, y);

      for (const el of stack) {
        if (el.closest(".rcb-root")) continue;
        const tag = el.tagName;
        if (tag === "VIDEO" || tag === "CANVAS") {
          setTeaserOnDarkBg(true);
          return;
        }
        const style = window.getComputedStyle(el);
        const bg = style.backgroundColor;
        const m = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
        if (m) {
          const alpha = m[4] !== undefined ? Number(m[4]) : 1;
          if (alpha > 0.25) {
            const luminance = 0.299 * Number(m[1]) + 0.587 * Number(m[2]) + 0.114 * Number(m[3]);
            setTeaserOnDarkBg(luminance < 150);
            return;
          }
        }
        if (tag === "IMG") {
          setTeaserOnDarkBg(window.scrollY < window.innerHeight * 0.85);
          return;
        }
      }

      setTeaserOnDarkBg(window.scrollY < window.innerHeight * 0.75);
    };

    detectBackdrop();
    let raf = 0;
    const onScrollOrResize = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        detectBackdrop();
      });
    };

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [hydrated, teaser, open]);

  /* ---- Open / close ---- */
  const openChat = useCallback(() => {
    setOpen(true);
    setTeaser(false);
    try {
      sessionStorage.setItem(TEASER_KEY, "1");
    } catch {
      /* ignore */
    }
  }, []);

  const closeChat = useCallback(() => {
    setOpen(false);
    setMenuOpen(false);
    setHistoryOpen(false);
    setMessages((prev) =>
      prev.some((m) => m.fresh) ? prev.map((m) => ({ ...m, fresh: false })) : prev
    );
    window.setTimeout(() => fabRef.current?.focus(), 80);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (historyOpen) setHistoryOpen(false);
        else if (menuOpen) setMenuOpen(false);
        else closeChat();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, menuOpen, historyOpen, closeChat]);

  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(() => inputRef.current?.focus(), 150);
    return () => window.clearTimeout(id);
  }, [open]);

  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [menuOpen]);

  useEffect(() => {
    if (!historyOpen) return;
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      const inBtn = historyBtnRef.current?.contains(target);
      const inPopover = historyPopoverWrapRef.current?.contains(target);
      if (!inBtn && !inPopover) {
        setHistoryOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [historyOpen]);

  /* ---- Scrolling ---- */
  const scrollToEnd = useCallback(
    (smooth: boolean) => {
      const el = scrollRef.current;
      if (!el) return;
      el.scrollTo({
        top: el.scrollHeight,
        behavior: smooth && !reduceMotion ? "smooth" : "auto",
      });
    },
    [reduceMotion]
  );

  // Only follow the conversation once there is one; the welcome screen stays at the top.
  useEffect(() => {
    if (open && (messages.length > 1 || loading)) scrollToEnd(true);
  }, [messages.length, loading, open, scrollToEnd]);

  const followTyping = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    if (el.scrollHeight - el.scrollTop - el.clientHeight < 140) scrollToEnd(false);
  }, [scrollToEnd]);

  const finishTyping = useCallback((id: string) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id && m.fresh ? { ...m, fresh: false } : m))
    );
  }, []);

  /* ---- Composer ---- */
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 110)}px`;
  }, [input, open]);

  const sendMessage = useCallback(
    async (raw: string, retryOfId?: string) => {
      const trimmed = raw.trim().slice(0, MAX_LEN);
      if (!trimmed || loading) return;

      const now = Date.now();
      setMessages((prev) =>
        retryOfId
          ? prev.filter((m) => m.id !== retryOfId)
          : [
              ...prev,
              { id: `u-${now}`, role: "user", text: trimmed, createdAt: now },
            ]
      );
      if (!retryOfId) setInput("");
      setLoading(true);

      const fail = (text: string) =>
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            role: "assistant",
            text,
            createdAt: Date.now(),
            retryText: trimmed,
          },
        ]);

      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: trimmed,
            previousInteractionId: interactionId,
          }),
        });
        const data = await res.json();

        if (!res.ok) {
          fail(data.error || "Sorry, something went wrong. Please try again.");
        } else {
          if (data.interactionId) setInteractionId(data.interactionId);
          setMessages((prev) => [
            ...prev,
            {
              id: `a-${Date.now()}`,
              role: "assistant",
              text:
                String(data.reply ?? "").trim() ||
                "I couldn't generate a reply. Please try again.",
              createdAt: Date.now(),
              fresh: !reduceMotion,
            },
          ]);
        }
      } catch {
        fail(
          `We couldn't reach the assistant. Check your connection or email ${supportEmail}.`
        );
      } finally {
        setLoading(false);
      }
    },
    [interactionId, loading, reduceMotion, supportEmail]
  );

  const resetChat = () => {
    const nextConvId = createUniqueId("conv");
    lastSavedDigestRef.current = "";
    setConversationId(nextConvId);
    setMessages([INITIAL_MESSAGE]);
    setInteractionId(undefined);
    setInput("");
    setMenuOpen(false);
    setHistoryOpen(false);
    inputRef.current?.focus();
  };

  const loadConversation = useCallback(
    async (targetId: string) => {
      if (!sessionId || !targetId) return;
      if (targetId === conversationId) {
        setHistoryOpen(false);
        return;
      }
      try {
        const res = await fetch(
          `/api/chat/history/${encodeURIComponent(targetId)}?sessionId=${encodeURIComponent(sessionId)}`
        );
        if (!res.ok) return;
        const data = (await res.json()) as {
          conversation?: {
            id: string;
            messages?: ChatMessage[];
            interactionId?: string;
          };
        };
        const conv = data.conversation;
        if (conv && Array.isArray(conv.messages) && conv.messages.length > 0) {
          const restored = conv.messages.map((m) => ({ ...m, fresh: false }));
          lastSavedDigestRef.current = JSON.stringify({
            id: conv.id,
            len: restored.length,
            lastId: restored[restored.length - 1]?.id,
            feedback: restored.map((m) => m.feedback).join(","),
            interactionId: conv.interactionId,
          });
          setConversationId(conv.id);
          setMessages(restored);
          setInteractionId(conv.interactionId);
          setHistoryOpen(false);
        }
      } catch {
        /* ignore */
      }
    },
    [sessionId, conversationId]
  );

  /* ---- Message actions ---- */
  const copyMessage = async (msg: ChatMessage) => {
    try {
      await navigator.clipboard.writeText(msg.text);
      setCopiedId(msg.id);
      window.setTimeout(() => setCopiedId((c) => (c === msg.id ? null : c)), 1600);
    } catch {
      /* clipboard blocked */
    }
  };

  const rate = (id: string, value: Feedback) => {
    const target = messages.find((m) => m.id === id);
    if (!target) return;
    const next = target.feedback === value ? undefined : value;
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, feedback: next } : m)));
    onFeedback?.({ messageId: id, value: next ?? null, text: target.text });
  };

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* ignore */
    }
    setMenuOpen(false);
  };

  const exportTranscript = () => {
    const body = messages
      .map((m) => {
        const who = m.role === "user" ? "You" : "Roxy";
        const when = m.createdAt ? ` (${new Date(m.createdAt).toLocaleString()})` : "";
        return `${who}${when}:\n${m.text}`;
      })
      .join("\n\n");
    const blob = new Blob([`Roxy conversation\n\n${body}\n`], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `roacs-conversation-${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    setMenuOpen(false);
  };

  /* ---- Derived UI state ---- */
  const lastMessage = messages[messages.length - 1];
  const isEmptyChat = messages.length === 1;

  const followUps = useMemo(() => {
    const last = messages[messages.length - 1];
    if (
      !last ||
      last.role !== "assistant" ||
      last.id === "welcome" ||
      last.fresh ||
      last.retryText ||
      loading
    ) {
      return [];
    }
    const asked = new Set(
      messages.filter((m) => m.role === "user").map((m) => m.text.toLowerCase())
    );
    return getFollowUps(last.text)
      .filter((q) => !asked.has(q.toLowerCase()))
      .slice(0, 3);
  }, [messages, loading]);

  const showCta =
    lastMessage?.role === "assistant" &&
    lastMessage.id !== "welcome" &&
    !lastMessage.fresh &&
    !lastMessage.retryText &&
    /\b(demo|consultation|schedule|book)/i.test(lastMessage.text);

  const nearLimit = input.length > MAX_LEN * 0.8;

  const formatTime = (ts?: number) =>
    ts ? new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "";

  const [localNow, setLocalNow] = useState<Date>(() => new Date());
  useEffect(() => {
    if (!hydrated) return;
    setLocalNow(new Date());
  }, [hydrated, open]);

  const dynamicGreeting = (() => {
    const h = localNow.getHours();
    if (h >= 5 && h < 12) return ui.greetings.morning;
    if (h >= 12 && h < 17) return ui.greetings.afternoon;
    if (h >= 17 && h < 21) return ui.greetings.evening;
    return ui.greetings.night;
  })();
  const localClock = localNow.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });

  /* ---------------------------------------------------------------------- */
  /*  Render (portaled to <body> so page headers can never overlap it)       */
  /* ---------------------------------------------------------------------- */

  if (!hydrated) return null;

  return createPortal(
    <div className={`rcb-root${open ? " is-open" : ""}`} data-theme={theme}>
      <AnimatePresence>
        {open && (
          <motion.div
            className={`rcb-window${expanded ? " is-expanded" : ""}`}
            role="dialog"
            aria-label="Roxy"
            dir={isRTL ? "rtl" : "ltr"}
            data-lenis-prevent
            onWheel={(e) => e.stopPropagation()}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
          >
            {/* Header */}
            <header className="rcb-header">
              <div className="rcb-brand">
                <div className="rcb-title">Roxy</div>
              </div>

              <div className="rcb-header-actions">
                <button
                  ref={historyBtnRef}
                  type="button"
                  className={`rcb-today-pill${historyOpen ? " is-open" : ""}`}
                  onClick={() => {
                    setMenuOpen(false);
                    setHistoryOpen((v) => !v);
                  }}
                  aria-label="Conversation history"
                  aria-haspopup="dialog"
                  aria-expanded={historyOpen}
                >
                  <Calendar size={13} />
                  <span>
                    {historyFilter === "today"
                      ? ui.filters.today
                      : historyFilter === "yesterday"
                        ? ui.filters.yesterday
                        : historyFilter === "last7"
                          ? ui.filters.last7
                          : historyFilter === "last30"
                            ? ui.filters.last30
                            : getFilterButtonLabel(historyFilter, customDate)}
                  </span>
                </button>

                <button
                  type="button"
                  className="rcb-icon-btn rcb-hide-mobile"
                  onClick={() => setExpanded((v) => !v)}
                  title={expanded ? "Compact view" : "Expand"}
                  aria-label={expanded ? "Switch to compact view" : "Expand chat"}
                >
                  {expanded ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
                </button>

                <div className="rcb-menu-wrap" ref={menuRef}>
                  <button
                    type="button"
                    className="rcb-icon-btn"
                    onClick={() => setMenuOpen((v) => !v)}
                    title="More options"
                    aria-label="More options"
                    aria-haspopup="menu"
                    aria-expanded={menuOpen}
                  >
                    <MoreHorizontal size={18} />
                  </button>
                  {menuOpen && (
                    <div className="rcb-menu" role="menu">
                      <button type="button" role="menuitem" onClick={resetChat} disabled={isEmptyChat}>
                        <RotateCcw size={15} />
                        New conversation
                      </button>
                      <button type="button" role="menuitem" onClick={exportTranscript} disabled={isEmptyChat}>
                        <Download size={15} />
                        Download transcript
                      </button>
                      <button type="button" role="menuitem" onClick={toggleTheme}>
                        {theme === "light" ? <Moon size={15} /> : <Sun size={15} />}
                        {theme === "light" ? "Dark theme" : "Light theme"}
                      </button>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  className="rcb-icon-btn"
                  onClick={closeChat}
                  title="Close"
                  aria-label="Close chat"
                >
                  <X size={18} />
                </button>
              </div>
            </header>

            <AnimatePresence>
              {historyOpen && (
                <div ref={historyPopoverWrapRef} className="rcb-history-anchor">
                  <RoacsHistoryPopover
                    sessionId={sessionId}
                    activeConversationId={conversationId}
                    filter={historyFilter}
                    customDate={customDate}
                    reduceMotion={!!reduceMotion}
                    onFilterChange={(nextFilter, nextCustomDate) => {
                      setHistoryFilter(nextFilter);
                      if (nextCustomDate) setCustomDate(nextCustomDate);
                    }}
                    onSelectConversation={loadConversation}
                    onClose={() => setHistoryOpen(false)}
                  />
                </div>
              )}
            </AnimatePresence>

            {/* Conversation */}
            <div
              className="rcb-messages"
              ref={scrollRef}
              role="log"
              aria-live="polite"
              aria-label="Conversation"
              data-lenis-prevent
            >
              {messages.map((msg, idx) => {
                const isBot = msg.role === "assistant";
                const isWelcome = msg.id === "welcome";
                const isError = Boolean(msg.retryText);
                const isLast = idx === messages.length - 1;
                const settled = !msg.fresh;
                const routes =
                  isBot && settled && !isWelcome && !isError ? extractRoutes(msg.text) : [];
                const canRate = isBot && settled && !isWelcome && !isError;

                if (isWelcome) {
                  return (
                    <div key={msg.id} className="rcb-hero">
                      <div className="rcb-hero-orb" aria-hidden="true">
                        <div className="rcb-hero-aura" />
                        <RoacsMascot size={78} reduceMotion={!!reduceMotion} />
                      </div>
                      <p className="rcb-hero-greeting">
                        {dynamicGreeting}
                        <br />
                        <span className="rcb-hero-sub">{msg.text}</span>
                      </p>
                      <div className="rcb-hero-stamp">
                        <span className="rcb-hero-time">{localClock}</span>
                        <span className="rcb-hero-badge" aria-hidden="true">
                          <CheckCheck size={12} />
                        </span>
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={msg.id} className={`rcb-msg ${isBot ? "is-bot" : "is-user"}`}>
                    <div className="rcb-col">
                      {/* Clicking a message that is still revealing skips to the full reply. */}
                      <div
                        className={`rcb-bubble${isError ? " is-error" : ""}`}
                        dir="auto"
                        onClick={msg.fresh ? () => finishTyping(msg.id) : undefined}
                      >
                        {isBot ? (
                          msg.fresh ? (
                            <Typed
                              text={msg.text}
                              onTick={followTyping}
                              onDone={() => finishTyping(msg.id)}
                              onNavigate={closeChat}
                            />
                          ) : (
                            <RichText text={msg.text} onNavigate={closeChat} />
                          )
                        ) : (
                          msg.text
                        )}

                        {isError && msg.retryText && (
                          <button
                            type="button"
                            className="rcb-retry"
                            onClick={() => sendMessage(msg.retryText as string, msg.id)}
                            disabled={loading}
                          >
                            <RefreshCw size={13} />
                            Try again
                          </button>
                        )}
                      </div>

                      {routes.length > 0 && (
                        <div className="rcb-routes">
                          {routes.map((path) => (
                            <Link key={path} href={path} className="rcb-route" onClick={closeChat}>
                              <span className="rcb-route-label">{routeLabel(path)}</span>
                              <span className="rcb-route-path">{path}</span>
                              <ArrowUpRight size={15} />
                            </Link>
                          ))}
                        </div>
                      )}

                      {isLast && showCta && (
                        <Link href={demoHref} className="rcb-cta" onClick={closeChat}>
                          <CalendarCheck size={18} />
                          <span className="rcb-cta-text">
                            <span className="rcb-cta-title">{ui.ctaTitle}</span>
                            <span className="rcb-cta-sub">{ui.ctaSub}</span>
                          </span>
                          <ArrowUpRight size={16} />
                        </Link>
                      )}

                      {(canRate || msg.role === "user") && msg.createdAt && (
                        <div className="rcb-meta">
                          {canRate && (
                            <div className="rcb-actions">
                              <button
                                type="button"
                                className="rcb-action"
                                onClick={() => copyMessage(msg)}
                                aria-label="Copy answer"
                                title="Copy answer"
                              >
                                {copiedId === msg.id ? <Check size={14} /> : <Copy size={14} />}
                              </button>
                              <button
                                type="button"
                                className={`rcb-action${msg.feedback === "up" ? " is-active" : ""}`}
                                onClick={() => rate(msg.id, "up")}
                                aria-label="Helpful answer"
                                aria-pressed={msg.feedback === "up"}
                                title="Helpful"
                              >
                                <ThumbsUp size={14} />
                              </button>
                              <button
                                type="button"
                                className={`rcb-action${msg.feedback === "down" ? " is-active" : ""}`}
                                onClick={() => rate(msg.id, "down")}
                                aria-label="Not helpful"
                                aria-pressed={msg.feedback === "down"}
                                title="Not helpful"
                              >
                                <ThumbsDown size={14} />
                              </button>
                            </div>
                          )}
                          <span className="rcb-time">{formatTime(msg.createdAt)}</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {loading && (
                <div className="rcb-msg is-bot">
                  <div className="rcb-col">
                    <div className="rcb-typing-bubble" role="status" aria-label="Roxy is typing">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                </div>
              )}

              {followUps.length > 0 && (
                <div className="rcb-followups" aria-label="Suggested follow-up questions">
                  {followUps.map((q) => (
                    <button key={q} type="button" className="rcb-chip" onClick={() => sendMessage(q)}>
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Composer */}
            <div className="rcb-composer">
              <form
                className="rcb-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage(input);
                }}
              >
                <textarea
                  ref={inputRef}
                  rows={1}
                  value={input}
                  maxLength={MAX_LEN}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                      e.preventDefault();
                      sendMessage(input);
                    }
                  }}
                  placeholder={ui.placeholder}
                  aria-label="Message Roxy"
                  dir="auto"
                  className="rcb-input"
                  disabled={loading}
                />
                <div className="rcb-form-bar">
                  {nearLimit ? (
                    <span className="rcb-count">
                      {input.length}/{MAX_LEN}
                    </span>
                  ) : (
                    <span className="rcb-form-hint">Roxy AI · {supportEmail}</span>
                  )}
                  <button
                    type="submit"
                    className="rcb-send"
                    disabled={!input.trim() || loading}
                    aria-label="Send message"
                  >
                    <ArrowUp size={16} />
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Teaser speech bubble */}
      <AnimatePresence mode="wait">
        {teaser && !open && teaserVisible && (
          <motion.div
            key={teaserIndex}
            dir={isRTL ? "rtl" : "ltr"}
            className={`rcb-teaser${teaserOnDarkBg ? " is-on-dark" : " is-on-light"}`}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.95 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.97 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <button type="button" className="rcb-teaser-body" onClick={openChat}>
              <span>{ui.teasers[teaserIndex]}</span>
            </button>
            <span className="rcb-teaser-dot-1" aria-hidden="true" />
            <span className="rcb-teaser-dot-2" aria-hidden="true" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Launcher (hidden while the chat is open; the header has the close button) */}
      <AnimatePresence>
        {!open && (
          <motion.button
            key="launcher"
            ref={fabRef}
            type="button"
            className="rcb-fab"
            onClick={openChat}
            aria-label="Open Roxy"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            whileHover={undefined}
            whileTap={reduceMotion ? undefined : { scale: 0.97 }}
          >
            <RoacsMascot size={82} reduceMotion={!!reduceMotion} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>,
    document.body
  );
}