"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock,
  Loader2,
  MessageSquare,
  RefreshCw,
  X,
} from "lucide-react";
import type { ConversationSummary, HistoryFilter } from "@/lib/chatbot-history";

export interface RoacsHistoryPopoverProps {
  sessionId: string;
  activeConversationId: string;
  filter: HistoryFilter;
  customDate: string; // YYYY-MM-DD in local time
  reduceMotion: boolean;
  onFilterChange: (filter: HistoryFilter, customDate?: string) => void;
  onSelectConversation: (conversationId: string) => void;
  onClose: () => void;
}

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export function formatLocalDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getDateRangeForFilter(
  filter: HistoryFilter,
  customDate: string
): { startMs: number; endMs: number } {
  const now = new Date();
  const startOfToday = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    0,
    0,
    0,
    0
  ).getTime();
  const endOfToday = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    23,
    59,
    59,
    999
  ).getTime();

  switch (filter) {
    case "today":
      return { startMs: startOfToday, endMs: endOfToday };
    case "yesterday": {
      const yStart = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() - 1,
        0,
        0,
        0,
        0
      ).getTime();
      const yEnd = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() - 1,
        23,
        59,
        59,
        999
      ).getTime();
      return { startMs: yStart, endMs: yEnd };
    }
    case "last7": {
      const s = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() - 6,
        0,
        0,
        0,
        0
      ).getTime();
      return { startMs: s, endMs: endOfToday };
    }
    case "last30": {
      const s = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate() - 29,
        0,
        0,
        0,
        0
      ).getTime();
      return { startMs: s, endMs: endOfToday };
    }
    case "custom": {
      const [y, m, d] = customDate.split("-").map(Number);
      if (y && m && d) {
        return {
          startMs: new Date(y, m - 1, d, 0, 0, 0, 0).getTime(),
          endMs: new Date(y, m - 1, d, 23, 59, 59, 999).getTime(),
        };
      }
      return { startMs: startOfToday, endMs: endOfToday };
    }
  }
}

function formatGroupHeading(dateKey: string): string {
  const now = new Date();
  const todayKey = formatLocalDateKey(now);
  const yesterdayKey = formatLocalDateKey(
    new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1)
  );
  if (dateKey === todayKey) return "Today";
  if (dateKey === yesterdayKey) return "Yesterday";

  const [y, m, d] = dateKey.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString([], {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function RoacsHistoryPopover({
  sessionId,
  activeConversationId,
  filter,
  customDate,
  reduceMotion,
  onFilterChange,
  onSelectConversation,
  onClose,
}: RoacsHistoryPopoverProps) {
  const [showPicker, setShowPicker] = useState(filter === "custom");
  const [pickerYear, setPickerYear] = useState<number>(() => {
    const [y] = customDate.split("-").map(Number);
    return y || new Date().getFullYear();
  });
  const [pickerMonth, setPickerMonth] = useState<number>(() => {
    const [, m] = customDate.split("-").map(Number);
    return m ? m - 1 : new Date().getMonth();
  });

  const [conversations, setConversations] = useState<ConversationSummary[]>([]);
  const [activeDates, setActiveDates] = useState<Set<string>>(() => new Set());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState(0);

  const lastQueryKeyRef = useRef<string>("");

  const fetchHistory = useCallback(
    async (signal: AbortSignal) => {
      if (!sessionId) {
        setConversations([]);
        setLoading(false);
        return;
      }

      const { startMs, endMs } = getDateRangeForFilter(filter, customDate);
      const tzOffset = new Date().getTimezoneOffset();
      const queryKey = `${sessionId}:${filter}:${customDate}:${startMs}:${endMs}:${reloadTick}`;
      if (lastQueryKeyRef.current === queryKey) return;
      lastQueryKeyRef.current = queryKey;

      setLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams({
          sessionId,
          filter,
          startMs: String(startMs),
          endMs: String(endMs),
          tzOffset: String(tzOffset),
        });
        const res = await fetch(`/api/chat/history?${params.toString()}`, {
          signal,
        });
        if (!res.ok) throw new Error("Failed to load history");
        const data = (await res.json()) as {
          conversations?: ConversationSummary[];
          activeDates?: string[];
        };
        if (signal.aborted) return;
        setConversations(Array.isArray(data.conversations) ? data.conversations : []);
        setActiveDates(new Set(Array.isArray(data.activeDates) ? data.activeDates : []));
      } catch (err) {
        if ((err as Error)?.name === "AbortError") return;
        lastQueryKeyRef.current = "";
        setError("Could not load conversation history.");
      } finally {
        if (!signal.aborted) setLoading(false);
      }
    },
    [sessionId, filter, customDate, reloadTick]
  );

  useEffect(() => {
    const controller = new AbortController();
    fetchHistory(controller.signal);
    return () => controller.abort();
  }, [fetchHistory]);

  const grouped = useMemo(() => {
    const map = new Map<string, ConversationSummary[]>();
    for (const c of conversations) {
      const key = formatLocalDateKey(new Date(c.updatedAt));
      const arr = map.get(key) ?? [];
      arr.push(c);
      map.set(key, arr);
    }
    return Array.from(map.entries()).map(([dateKey, items]) => ({
      dateKey,
      label: formatGroupHeading(dateKey),
      items,
    }));
  }, [conversations]);

  const calendarCells = useMemo(() => {
    const firstDay = new Date(pickerYear, pickerMonth, 1).getDay();
    const daysInMonth = new Date(pickerYear, pickerMonth + 1, 0).getDate();
    const cells: Array<{ day: number; key: string } | null> = [];
    for (let i = 0; i < firstDay; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      const key = `${pickerYear}-${String(pickerMonth + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      cells.push({ day: d, key });
    }
    return cells;
  }, [pickerYear, pickerMonth]);

  const todayKey = useMemo(() => formatLocalDateKey(new Date()), []);
  const yearOptions = useMemo(() => {
    const current = new Date().getFullYear();
    return [current - 2, current - 1, current, current + 1];
  }, []);

  const stepMonth = (delta: number) => {
    const d = new Date(pickerYear, pickerMonth + delta, 1);
    setPickerYear(d.getFullYear());
    setPickerMonth(d.getMonth());
  };

  return (
    <motion.div
      className="rcb-history-popover"
      role="dialog"
      aria-label="Conversation History"
      data-lenis-prevent
      onWheel={(e) => e.stopPropagation()}
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Header */}
      <div className="rcb-hist-head">
        <div className="rcb-hist-title-wrap">
          <Calendar size={15} className="rcb-hist-head-icon" />
          <span className="rcb-hist-title">Conversation History</span>
        </div>
        <button
          type="button"
          className="rcb-hist-close"
          onClick={onClose}
          aria-label="Close conversation history"
        >
          <X size={14} />
        </button>
      </div>

      {/* Date Filters */}
      <div className="rcb-hist-filters" role="group" aria-label="Date range filters">
        {(
          [
            { id: "today", label: "Today" },
            { id: "yesterday", label: "Yesterday" },
            { id: "last7", label: "Last 7 Days" },
            { id: "last30", label: "Last 30 Days" },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            className={`rcb-hist-filter-btn${filter === item.id && !showPicker ? " is-active" : ""}`}
            onClick={() => {
              setShowPicker(false);
              onFilterChange(item.id);
            }}
          >
            {item.label}
          </button>
        ))}

        <button
          type="button"
          className={`rcb-hist-filter-btn rcb-hist-custom-btn${
            filter === "custom" || showPicker ? " is-active" : ""
          }`}
          onClick={() => setShowPicker((v) => !v)}
        >
          <CalendarDays size={13} />
          <span>Choose a specific date</span>
        </button>
      </div>

      {/* Inline Custom Date Picker */}
      {showPicker && (
        <div className="rcb-hist-calendar">
          <div className="rcb-cal-nav">
            <button
              type="button"
              className="rcb-cal-nav-btn"
              onClick={() => stepMonth(-1)}
              aria-label="Previous month"
            >
              <ChevronLeft size={14} />
            </button>

            <div className="rcb-cal-selects">
              <select
                aria-label="Select month"
                className="rcb-cal-select"
                value={pickerMonth}
                onChange={(e) => setPickerMonth(Number(e.target.value))}
              >
                {MONTH_NAMES.map((name, idx) => (
                  <option key={name} value={idx}>
                    {name}
                  </option>
                ))}
              </select>
              <select
                aria-label="Select year"
                className="rcb-cal-select"
                value={pickerYear}
                onChange={(e) => setPickerYear(Number(e.target.value))}
              >
                {yearOptions.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              className="rcb-cal-nav-btn"
              onClick={() => stepMonth(1)}
              aria-label="Next month"
            >
              <ChevronRight size={14} />
            </button>
          </div>

          <div className="rcb-cal-weekdays">
            {WEEKDAYS.map((w) => (
              <span key={w}>{w}</span>
            ))}
          </div>

          <div className="rcb-cal-grid">
            {calendarCells.map((cell, idx) => {
              if (!cell) return <span key={`empty-${idx}`} className="rcb-cal-empty" />;
              const isSelected = filter === "custom" && customDate === cell.key;
              const hasHistory = activeDates.has(cell.key);
              const isToday = cell.key === todayKey;

              return (
                <button
                  key={cell.key}
                  type="button"
                  className={`rcb-cal-day${isSelected ? " is-selected" : ""}${
                    hasHistory ? " has-history" : ""
                  }${isToday ? " is-today" : ""}`}
                  onClick={() => onFilterChange("custom", cell.key)}
                  aria-label={`Select ${cell.key}${hasHistory ? " (has conversations)" : ""}`}
                >
                  <span>{cell.day}</span>
                  {hasHistory && <i className="rcb-cal-dot" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Conversation List */}
      <div className="rcb-hist-list" data-lenis-prevent>
        {loading ? (
          <div className="rcb-hist-state">
            <Loader2 size={16} className="rcb-spin" />
            <span>Loading conversations...</span>
          </div>
        ) : error ? (
          <div className="rcb-hist-state is-error">
            <span>{error}</span>
            <button
              type="button"
              className="rcb-hist-retry"
              onClick={() => {
                lastQueryKeyRef.current = "";
                setReloadTick((t) => t + 1);
              }}
            >
              <RefreshCw size={12} />
              Retry
            </button>
          </div>
        ) : grouped.length === 0 ? (
          <div className="rcb-hist-empty">
            <MessageSquare size={18} />
            <p>No conversations found for this date.</p>
          </div>
        ) : (
          grouped.map((group) => (
            <div key={group.dateKey} className="rcb-hist-group">
              <div className="rcb-hist-group-label">{group.label}</div>
              <div className="rcb-hist-items">
                {group.items.map((item) => {
                  const isActive = item.id === activeConversationId;
                  const timeStr = new Date(item.updatedAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  });

                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`rcb-hist-item${isActive ? " is-active" : ""}`}
                      onClick={() => onSelectConversation(item.id)}
                    >
                      <div className="rcb-hist-item-top">
                        <span className="rcb-hist-item-title">{item.title}</span>
                        <span className="rcb-hist-item-time">
                          <Clock size={10} />
                          {timeStr}
                        </span>
                      </div>
                      <p className="rcb-hist-item-preview">{item.preview}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>
    </motion.div>
  );
}
