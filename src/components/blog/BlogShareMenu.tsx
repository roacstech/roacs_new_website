"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  Check,
  Copy,
  ExternalLink,
  Link2,
  Mail,
  Share2,
  X,
} from "lucide-react";

interface BlogShareMenuProps {
  url: string;
  title: string;
  summary?: string;
  buttonLabel?: string;
  instagramHint?: string;
  isDraft?: boolean;
  liveHref?: string;
  variant?: "article" | "editor" | "dark";
}

function InstagramLogo() {
  const gradId = useId();
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <radialGradient id={gradId} cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect width="22" height="22" x="1" y="1" rx="6" fill={`url(#${gradId})`} />
      <circle
        cx="12"
        cy="12"
        r="4.2"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.9"
      />
      <rect
        x="4.2"
        y="4.2"
        width="15.6"
        height="15.6"
        rx="4.2"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.7"
      />
      <circle cx="17.2" cy="6.8" r="1.15" fill="#ffffff" />
    </svg>
  );
}

function FacebookLogo() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="#1877F2" />
      <path
        d="M13.3 22v-8.1h2.7l.4-3.1h-3.1V8.8c0-.9.3-1.5 1.5-1.5h1.7V4.5c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2v2.2H7.2v3.1h2.7V22h3.4z"
        fill="#ffffff"
      />
    </svg>
  );
}

function LinkedInLogo() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <rect width="22" height="22" x="1" y="1" rx="4" fill="#0A66C2" />
      <path
        d="M7.6 18.2H5V9.8h2.6v8.4zM6.3 8.7c-.8 0-1.5-.7-1.5-1.5s.7-1.5 1.5-1.5 1.5.7 1.5 1.5-.7 1.5-1.5 1.5zm12.7 9.5h-2.6v-4.1c0-1-.02-2.2-1.4-2.2-1.4 0-1.6 1.1-1.6 2.2v4.1h-2.6V9.8h2.5v1.1h.04c.35-.7 1.2-1.4 2.5-1.4 2.7 0 3.16 1.8 3.16 4.1v4.6z"
        fill="#ffffff"
      />
    </svg>
  );
}

function XOriginalLogo() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <rect width="22" height="22" x="1" y="1" rx="5" fill="#0F1419" />
      <path
        d="M15.9 5.5h2.2l-4.8 5.5 5.6 7.5h-4.4l-3.4-4.5-4 4.5H5l5.1-5.8L4.7 5.5h4.5l3.1 4.1 3.6-4.1zm-.8 11.7h1.2L8.9 6.8H7.6l7.5 10.4z"
        fill="#ffffff"
      />
    </svg>
  );
}

function WhatsAppLogo() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="#25D366" />
      <path
        d="M16.9 14.3c-.3-.1-1.6-.8-1.9-.9-.3-.1-.4-.1-.6.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.2-1.4-.8-.7-1.4-1.6-1.5-1.9-.2-.3 0-.4.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.1-.6-1.5-.8-2-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4 0 1.4 1 2.7 1.2 2.9.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.6-.7 1.9-1.3.2-.7.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3z"
        fill="#ffffff"
      />
    </svg>
  );
}

export function BlogShareMenu({
  url,
  title,
  summary = "",
  buttonLabel = "Share",
  instagramHint = "Link copied — paste in your Instagram post, story or bio.",
  isDraft = false,
  liveHref,
  variant = "article",
}: BlogShareMenuProps) {
  const [open, setOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<"link" | "insta" | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const shareText = summary ? `${title} — ${url}` : `${title} ${url}`;
  const encodedText = encodeURIComponent(shareText);

  async function copyText(text: string, key: "link" | "insta") {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 2600);
  }

  function handleInstagramShare() {
    void copyText(`${title}\n${url}`, "insta");
    window.open("https://www.instagram.com/", "_blank", "noopener,noreferrer");
  }

  async function handleNativeShare() {
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({ title, text: summary || title, url });
        setOpen(false);
      } catch {
        // User canceled native share
      }
    }
  }

  const canNativeShare =
    typeof navigator !== "undefined" && typeof navigator.share === "function";

  const triggerClass =
    variant === "editor"
      ? "roacs-puck-tool-btn"
      : variant === "dark"
        ? "bav-share-btn is-dark"
        : "bav-share-btn";

  return (
    <div ref={wrapRef} className="roacs-share-wrap">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={triggerClass}
        aria-expanded={open}
        aria-haspopup="dialog"
        title="Share article & social links"
      >
        <Share2 size={13} aria-hidden="true" />
        <span>{buttonLabel}</span>
      </button>

      {open ? (
        <div
          className="roacs-share-popover"
          role="dialog"
          aria-label="Share this blog article"
        >
          <div className="roacs-share-head">
            <span className="roacs-share-title">Share Article</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="roacs-share-close"
              aria-label="Close share menu"
            >
              <X size={14} />
            </button>
          </div>

          <div className="roacs-share-body">
            {isDraft ? (
              <div className="roacs-share-note">
                Draft mode: Publish first so public readers can open this link.
              </div>
            ) : null}

            {copiedKey === "insta" ? (
              <div className="roacs-share-toast">{instagramHint}</div>
            ) : null}

            <div className="roacs-share-grid">
              <button
                type="button"
                onClick={() => void copyText(url, "link")}
                className={`roacs-share-item is-primary ${
                  copiedKey === "link" ? "is-copied" : ""
                }`}
              >
                {copiedKey === "link" ? <Check size={14} /> : <Link2 size={14} />}
                <span>{copiedKey === "link" ? "Link Copied!" : "Copy Hyperlink"}</span>
              </button>

              <button
                type="button"
                onClick={handleInstagramShare}
                className="roacs-share-item"
              >
                <InstagramLogo />
                <span>Instagram</span>
              </button>

              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="roacs-share-item"
              >
                <FacebookLogo />
                <span>Facebook</span>
              </a>

              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="roacs-share-item"
              >
                <LinkedInLogo />
                <span>LinkedIn</span>
              </a>

              <a
                href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
                target="_blank"
                rel="noopener noreferrer"
                className="roacs-share-item"
              >
                <XOriginalLogo />
                <span>X (Twitter)</span>
              </a>

              <a
                href={`https://wa.me/?text=${encodedText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="roacs-share-item"
              >
                <WhatsAppLogo />
                <span>WhatsApp</span>
              </a>

              <a
                href={`mailto:?subject=${encodedTitle}&body=${encodedText}`}
                className="roacs-share-item"
              >
                <span className="roacs-share-icon-badge is-email">
                  <Mail size={12} aria-hidden="true" />
                </span>
                <span>Email Link</span>
              </a>

              {canNativeShare ? (
                <button
                  type="button"
                  onClick={() => void handleNativeShare()}
                  className="roacs-share-item"
                >
                  <span className="roacs-share-icon-badge">
                    <Share2 size={12} aria-hidden="true" />
                  </span>
                  <span>More Apps</span>
                </button>
              ) : liveHref && !isDraft ? (
                <a
                  href={liveHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="roacs-share-item"
                >
                  <span className="roacs-share-icon-badge">
                    <ExternalLink size={12} aria-hidden="true" />
                  </span>
                  <span>Open Blog</span>
                </a>
              ) : null}
            </div>

            <div className="roacs-share-url-row">
              <input
                type="text"
                readOnly
                value={url}
                aria-label="Blog link URL"
                className="roacs-share-url-input"
                onClick={(e) => e.currentTarget.select()}
              />
              <button
                type="button"
                onClick={() => void copyText(url, "link")}
                className="roacs-share-copy-mini"
                title="Copy link"
                aria-label="Copy link"
              >
                {copiedKey === "link" ? <Check size={13} /> : <Copy size={13} />}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
